/*!
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

MIT License

Copyright (c) 2016-2026 Arseny Kapoulkine

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sd=0,Rl=1,Ad=2;var ia=1,Ed=2,rr=3,ri=0,Kt=1,ot=2,ai=0,ar=1,Cl=2,Pl=3,Il=4,Td=5;var gs=100,Rd=101,Cd=102,Pd=103,Id=104,Ld=200,Dd=201,Fd=202,Nd=203,Ll=204,Dl=205,kd=206,Ud=207,Od=208,zd=209,Bd=210,Gd=211,Vd=212,Hd=213,Wd=214,to=0,no=1,io=2,Vs=3,so=4,ro=5,ao=6,oo=7,Fl=0,qd=1,Xd=2,qn=0,Nl=1,kl=2,Ul=3,Ol=4,zl=5,Bl=6,Gl=7,gl="attached",jd="detached",Vl=300,Ki=301,vs=302,To=303,Ro=304,sa=306,fn=1e3,In=1001,Vi=1002,St=1003,Co=1004;var xs=1005;var bt=1006,or=1007;var An=1008;var xn=1009,Hl=1010,Wl=1011,Yi=1012,Po=1013,Xn=1014,Bt=1015,jn=1016,Io=1017,Lo=1018,cr=1020,ql=35902,Xl=35899,jl=1021,Kl=1022,Yt=1023,ni=1026,Ji=1027,lr=1028,Do=1029,Zi=1030,Fo=1031;var hr=1033,ra=33776,aa=33777,oa=33778,ca=33779,No=35840,ko=35841,Uo=35842,Oo=35843,zo=36196,Bo=37492,Go=37496,Vo=37488,Ho=37489,la=37490,Wo=37491,qo=37808,Xo=37809,jo=37810,Ko=37811,Yo=37812,Jo=37813,Zo=37814,$o=37815,Qo=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,ac=36494,oc=36495,cc=36283,lc=36284,ha=36285,hc=36286;var ls=2300,hs=2301,$a=2302,vl=2303,xl=2400,bl=2401,yl=2402,Kd=2500;var Yl=0,ua=1,ur=2,Yd=3200;var uc=0,Jd=1,Ti="",Et="srgb",ln="srgb-linear",Fr="linear",ut="srgb";var Qa=7680;var Zd=519,$d=512,Qd=513,ef=514,dc=515,tf=516,nf=517,fc=518,sf=519,Jl=35044,Zl=35048;var $l="300 es",Gn=2e3,Hs=2001;function ug(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){let i=Ws("canvas");return i.style.display="block",i}var zu={},qs=null;function Nr(...i){let e="THREE."+i.shift();qs?qs("log",e,...i):console.log(e,...i)}function af(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=af(i);let e="THREE."+i.shift();if(qs)qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Oe(...i){i=af(i);let e="THREE."+i.shift();if(qs)qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cs(...i){let e=i.join(" ");e in zu||(zu[e]=!0,Pe(...i))}function of(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cf={[to]:no,[io]:ao,[so]:oo,[Vs]:ro,[no]:to,[ao]:io,[oo]:so,[ro]:Vs},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bu=1234567,Lr=Math.PI/180,us=180/Math.PI;function Vn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Ql(i,e){return(i%e+e)%e}function fg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pg(i,e,t){return i!==e?(t-i)/(e-i):0}function Dr(i,e,t){return(1-t)*i+t*e}function mg(i,e,t,n){return Dr(i,e,1-Math.exp(-t*n))}function gg(i,e=1){return e-Math.abs(Ql(i,e*2)-e)}function vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yg(i,e){return i+Math.random()*(e-i)}function _g(i){return i*(.5-Math.random())}function wg(i){i!==void 0&&(Bu=i);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mg(i){return i*Lr}function Sg(i){return i*us}function Ag(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Eg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ct={DEG2RAD:Lr,RAD2DEG:us,generateUUID:Vn,clamp:He,euclideanModulo:Ql,mapLinear:fg,inverseLerp:pg,lerp:Dr,damp:mg,pingpong:gg,smoothstep:vg,smootherstep:xg,randInt:bg,randFloat:yg,randFloatSpread:_g,seededRandom:wg,degToRad:Mg,radToDeg:Sg,isPowerOfTwo:Ag,ceilPowerOfTwo:Eg,floorPowerOfTwo:Tg,setQuaternionFromProperEuler:Rg,normalize:pt,denormalize:Bn},Te=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*v;m<0&&(d=-d,f=-f,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);p=Math.sin(p*y)/M,o=Math.sin(o*y)/M,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+v*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new C,Gu=new Qe,ze=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],M=s[4],x=s[7],_=s[2],w=s[5],E=s[8];return r[0]=a*v+o*y+l*_,r[3]=a*m+o*M+l*w,r[6]=a*p+o*x+l*E,r[1]=c*v+h*y+u*_,r[4]=c*m+h*M+u*w,r[7]=c*p+h*x+u*E,r[2]=d*v+f*y+g*_,r[5]=d*m+f*M+g*w,r[8]=d*p+f*x+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new ze,Vu=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let i={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ln]:{primaries:e,whitePoint:n,transfer:Fr,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var Ye=Cg();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Ws("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pg=0,Xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var Ig=0,Xc=new C,zt=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,s=In,r=bt,a=An,o=Yt,l=xn,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Vn(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fn:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Vi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fn:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Vi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Vl;zt.DEFAULT_ANISOTROPY=1;var qe=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(f+1)/2,_=(p+1)/2,w=(h+d)/4,E=(u+v)/4,b=(g+m)/4;return M>x&&M>_?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=E/n):x>_?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=b/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=E/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new zt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pt=class extends lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var js=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ye=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),a=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,Dg)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ni.crossVectors(n,_n),Ni.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ni.crossVectors(n,_n)),Ni.normalize(),Ta.crossVectors(_n,Ni),s[0]=Ni.x,s[4]=Ta.x,s[8]=_n.x,s[1]=Ni.y,s[5]=Ta.y,s[9]=_n.y,s[2]=Ni.z,s[6]=Ta.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],M=n[7],x=n[11],_=n[15],w=s[0],E=s[4],b=s[8],A=s[12],R=s[1],F=s[5],P=s[9],N=s[13],I=s[2],D=s[6],k=s[10],U=s[14],W=s[3],z=s[7],V=s[11],J=s[15];return r[0]=a*w+o*R+l*I+c*W,r[4]=a*E+o*F+l*D+c*z,r[8]=a*b+o*P+l*k+c*V,r[12]=a*A+o*N+l*U+c*J,r[1]=h*w+u*R+d*I+f*W,r[5]=h*E+u*F+d*D+f*z,r[9]=h*b+u*P+d*k+f*V,r[13]=h*A+u*N+d*U+f*J,r[2]=g*w+v*R+m*I+p*W,r[6]=g*E+v*F+m*D+p*z,r[10]=g*b+v*P+m*k+p*V,r[14]=g*A+v*N+m*U+p*J,r[3]=y*w+M*R+x*I+_*W,r[7]=y*E+M*F+x*D+_*z,r[11]=y*b+M*P+x*k+_*V,r[15]=y*A+M*N+x*U+_*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],y=l*f-c*d,M=o*f-c*u,x=o*d-l*u,_=a*f-c*h,w=a*d-l*h,E=a*u-o*h;return t*(v*y-m*M+p*x)-n*(g*y-m*_+p*w)+s*(g*M-v*_+p*E)-r*(g*x-v*w+m*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=t*o-n*a,M=t*l-s*a,x=t*c-r*a,_=n*l-s*o,w=n*c-r*o,E=s*c-r*l,b=h*v-u*g,A=h*m-d*g,R=h*p-f*g,F=u*m-d*v,P=u*p-f*v,N=d*p-f*m,I=y*N-M*P+x*F+_*R-w*A+E*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=(o*N-l*P+c*F)*D,e[1]=(s*P-n*N-r*F)*D,e[2]=(v*E-m*w+p*_)*D,e[3]=(d*w-u*E-f*_)*D,e[4]=(l*R-a*N-c*A)*D,e[5]=(t*N-s*R+r*A)*D,e[6]=(m*x-g*E-p*M)*D,e[7]=(h*E-d*x+f*M)*D,e[8]=(a*P-o*R+c*b)*D,e[9]=(n*R-t*P-r*b)*D,e[10]=(g*w-v*x+p*y)*D,e[11]=(u*x-h*w-f*y)*D,e[12]=(o*A-a*F-l*b)*D,e[13]=(t*F-n*A+s*b)*D,e[14]=(v*M-g*_-m*y)*D,e[15]=(h*_-u*M+d*y)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,y=l*c,M=l*h,x=l*u,_=n.x,w=n.y,E=n.z;return s[0]=(1-(v+p))*_,s[1]=(f+x)*_,s[2]=(g-M)*_,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+M)*E,s[9]=(m-y)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),l=Rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,u=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Gn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Hs)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Gn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Hs)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rs=new C,Un=new ye,Lg=new C(0,0,0),Dg=new C(1,1,1),Ni=new C,Ta=new C,_n=new C,Wu=new ye,qu=new Qe,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qu.setFromEuler(this),this.setFromQuaternion(qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fg=0,Xu=new C,Cs=new Qe,fi=new ye,Ra=new C,Sr=new C,Ng=new C,kg=new Qe,ju=new C(1,0,0),Ku=new C(0,1,0),Yu=new C(0,0,1),Ju={type:"added"},Ug={type:"removed"},Ps={type:"childadded",child:null},jc={type:"childremoved",child:null},Rt=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Wn,n=new Qe,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ze}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Xu.copy(e).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ra.copy(e):Ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Sr,Ra,this.up):fi.lookAt(Ra,Sr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(fi),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ug),jc.child=e,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new C(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Og={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function Kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=Ql(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Kc(a,r,e+1/3),this.g=Kc(a,r,e),this.b=Kc(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Ye.workingToColorSpace(tn.copy(this),e),Math.round(He(tn.r*255,0,255))*65536+Math.round(He(tn.g*255,0,255))*256+Math.round(He(tn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Et){Ye.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Ca);let n=Dr(ki.h,Ca.h,t),s=Dr(ki.s,Ca.s,t),r=Dr(ki.l,Ca.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ue;Ue.NAMES=lf;var Hi=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new C,pi=new C,Yc=new C,mi=new C,Is=new C,Ls=new C,Zu=new C,Jc=new C,Zc=new C,$c=new C,Qc=new qe,el=new qe,tl=new qe,Gi=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),pi.subVectors(n,t),Yc.subVectors(e,t);let a=On.dot(On),o=On.dot(pi),l=On.dot(Yc),c=pi.dot(pi),h=pi.dot(Yc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Qc.setScalar(0),el.setScalar(0),tl.setScalar(0),Qc.fromBufferAttribute(e,t),el.fromBufferAttribute(e,n),tl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(el,r.y),a.addScaledVector(tl,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),pi.subVectors(e,t),On.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),On.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,n),Ls.subVectors(r,n),Jc.subVectors(e,n);let l=Is.dot(Jc),c=Ls.dot(Jc);if(l<=0&&c<=0)return t.copy(n);Zc.subVectors(e,s);let h=Is.dot(Zc),u=Ls.dot(Zc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Is,a);$c.subVectors(e,r);let f=Is.dot($c),g=Ls.dot($c);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ls,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Zu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Zu,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(Is,a).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),Ia.subVectors(this.max,Ar),Ds.subVectors(e.a,Ar),Fs.subVectors(e.b,Ar),Ns.subVectors(e.c,Ar),Ui.subVectors(Fs,Ds),Oi.subVectors(Ns,Fs),ss.subVectors(Ds,Ns);let t=[0,-Ui.z,Ui.y,0,-Oi.z,Oi.y,0,-ss.z,ss.y,Ui.z,0,-Ui.x,Oi.z,0,-Oi.x,ss.z,0,-ss.x,-Ui.y,Ui.x,0,-Oi.y,Oi.x,0,-ss.y,ss.x,0];return!nl(t,Ds,Fs,Ns,Ia)||(t=[1,0,0,0,1,0,0,0,1],!nl(t,Ds,Fs,Ns,Ia))?!1:(La.crossVectors(Ui,Oi),t=[La.x,La.y,La.z],nl(t,Ds,Fs,Ns,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new C,new C,new C,new C,new C,new C,new C,new C],zn=new C,Pa=new jt,Ds=new C,Fs=new C,Ns=new C,Ui=new C,Oi=new C,ss=new C,Ar=new C,Ia=new C,La=new C,rs=new C;function nl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ut=new C,Da=new Te,zg=0,st=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=Bt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Or=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bg=new jt,Er=new C,il=new C,qt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(il)),this.expandByPoint(Er.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gg=0,Pn=new ye,sl=new Rt,ks=new C,wn=new jt,Tr=new jt,Wt=new C,at=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ug(e)?zr:Or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(wn.min,Tr.min),wn.expandByPoint(Wt),Wt.addVectors(wn.max,Tr.max),wn.expandByPoint(Wt)):(wn.expandByPoint(Tr.min),wn.expandByPoint(Tr.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(e,c),Wt.add(ks)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new st(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let b=0;b<n.count;b++)o[b]=new C,l[b]=new C;let c=new C,h=new C,u=new C,d=new Te,f=new Te,g=new Te,v=new C,m=new C;function p(b,A,R){c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,b),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,R),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(F),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(F),o[b].add(v),o[A].add(v),o[R].add(v),l[b].add(m),l[A].add(m),l[R].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,A=y.length;b<A;++b){let R=y[b],F=R.start,P=R.count;for(let N=F,I=F+P;N<I;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new C,x=new C,_=new C,w=new C;function E(b){_.fromBufferAttribute(s,b),w.copy(_);let A=o[b];M.copy(A),M.sub(_.multiplyScalar(_.dot(A))).normalize(),x.crossVectors(w,A);let F=x.dot(l[b])<0?-1:1;a.setXYZW(b,M.x,M.y,M.z,F)}for(let b=0,A=y.length;b<A;++b){let R=y[b],F=R.start,P=R.count;for(let N=F,I=F+P;N<I;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new st(d,h,u)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jl,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},on=new C,Js=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rl=new C,Vg=new C,Hg=new ze,Mn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rl.subVectors(n,t).cross(Vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(rl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hg.getNormalMatrix(e),s=this.coplanarPoint(rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wg=0,pn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=ar,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vi=new C,al=new C,Fa=new C,Na=new C,yi=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){al.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Na.copy(this.origin).sub(al);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fa),o=Na.dot(this.direction),l=-Na.dot(Fa),c=Na.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(al).addScaledVector(Fa,d),f}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,y=n.y-a.y,M=n.z-a.z,x=Math.abs(l),_=Math.abs(c),w=Math.abs(h),E,b,A,R,F,P,N,I,D,k,U,W;if(x>=_&&x>=w?(A=l,P=u,D=g,W=p,l>=0?(E=c,b=h,R=d,F=f,N=v,I=m,k=y,U=M):(E=h,b=c,R=f,F=d,N=m,I=v,k=M,U=y)):_>=w?(A=c,P=d,D=v,W=y,c>=0?(E=h,b=l,R=f,F=u,N=m,I=g,k=M,U=p):(E=l,b=h,R=u,F=f,N=g,I=m,k=p,U=M)):(A=h,P=f,D=m,W=M,h>=0?(E=l,b=c,R=u,F=d,N=g,I=v,k=p,U=y):(E=c,b=l,R=d,F=u,N=v,I=g,k=y,U=p)),A===0)return null;let z=E/A,V=b/A,J=1/A,ce=R-z*P,ae=F-V*P,se=N-z*D,he=I-V*D,Fe=k-z*W,Y=U-V*W,j=Fe*he-Y*se,re=ce*Y-ae*Fe,xe=se*ae-he*ce;if(s){if(j<0||re<0||xe<0)return null}else if((j<0||re<0||xe<0)&&(j>0||re>0||xe>0))return null;let ie=j+re+xe;if(ie===0)return null;let Se=J*(j*P+re*D+xe*W);return(ie>0?Se<0:Se>0)?null:this.at(Se/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$u=new ye,as=new yi,ka=new qt,Qu=new C,Ua=new C,Oa=new C,za=new C,ol=new C,Ba=new C,ed=new C,Ga=new C,it=class extends Rt{constructor(e=new at,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ol.fromBufferAttribute(u,e),a?Ba.addScaledVector(ol,h):Ba.addScaledVector(ol.sub(t),h))}t.add(Ba)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(ka.containsPoint(as.origin)===!1&&(as.intersectSphere(ka,Qu)===null||as.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&($u.copy(r).invert(),as.copy(e.ray).applyMatrix4($u),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,_=M;x<_;x+=3){let w=o.getX(x),E=o.getX(x+1),b=o.getX(x+2);s=Va(this,p,e,n,c,h,u,w,E,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=Va(this,a,e,n,c,h,u,y,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,_=M;x<_;x+=3){let w=x,E=x+1,b=x+2;s=Va(this,p,e,n,c,h,u,w,E,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=m,M=m+1,x=m+2;s=Va(this,a,e,n,c,h,u,y,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function qg(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ri,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ga);return c<t.near||c>t.far?null:{distance:c,point:Ga.clone(),object:i}}function Va(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ua),i.getVertexPosition(l,Oa),i.getVertexPosition(c,za);let h=qg(i,e,t,n,Ua,Oa,za,ed);if(h){let u=new C;Gi.getBarycoord(ed,Ua,Oa,za,u),s&&(h.uv=Gi.getInterpolatedAttribute(s,o,l,c,u,new Te)),r&&(h.uv1=Gi.getInterpolatedAttribute(r,o,l,c,u,new Te)),a&&(h.normal=Gi.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};Gi.getNormal(Ua,Oa,za,d.normal),h.face=d,h.barycoord=u}return h}var Rr=new qe,td=new qe,nd=new qe,Xg=new qe,id=new ye,Ha=new C,cl=new qt,sd=new ye,ll=new yi,Br=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gl,this.bindMatrix=new ye,this.bindMatrixInverse=new ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ha),this.boundingSphere.expandByPoint(Ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(s),e.ray.intersectsSphere(cl)!==!1&&(sd.copy(s).invert(),ll.copy(e.ray).applyMatrix4(sd),!(this.boundingBox!==null&&ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ll)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qe,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;td.fromBufferAttribute(s.attributes.skinIndex,e),nd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Rr.copy(t),t.set(0,0,0,0)):(Rr.set(...t,1),t.set(0,0,0)),Rr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=nd.getComponent(r);if(a!==0){let o=td.getComponent(r);id.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Xg.copy(Rr).applyMatrix4(id),a)}}return t.isVector4&&(t.w=Rr.w),t.applyMatrix4(this.bindMatrixInverse)}},Zs=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hn=class extends zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=St,h=St,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rd=new ye,jg=new ye,Gr=class i{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jg;rd.multiplyMatrices(o,t[r]),rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hn(t,e,e,Yt,Bt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new Zs),this.bones.push(a),this.boneInverses.push(new ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},nn=class extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new ye,ad=new ye,Wa=[],od=new jt,Kg=new ye,Cr=new it,Pr=new qt,ds=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),od.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Pr.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),ad.multiplyMatrices(n,Us),Cr.matrixWorld=ad,Cr.raycast(e,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,t.push(l)}Wa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hn(new Float32Array(s*this.count),s,this.count,lr,Bt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},os=new qt,Yg=new Te(.5,.5),qa=new C,Ln=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],M=r[13],x=r[14],_=r[15];if(s[0].setComponents(c-a,f-h,p-g,_-y).normalize(),s[1].setComponents(c+a,f+h,p+g,_+y).normalize(),s[2].setComponents(c+o,f+u,p+v,_+M).normalize(),s[3].setComponents(c-o,f-u,p-v,_-M).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,_-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,_-x).normalize(),t===Gn)s[5].setComponents(c+l,f+d,p+m,_+x).normalize();else if(t===Hs)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=Yg.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qa.x=s.normal.x>0?e.max.x:e.min.x,qa.y=s.normal.y>0?e.max.y:e.min.y,qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $s=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ho=new C,uo=new C,cd=new ye,Ir=new yi,Xa=new qt,hl=new C,ld=new C,fs=class extends Rt{constructor(e=new at,t=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ho.fromBufferAttribute(t,s-1),uo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ho.distanceTo(uo);e.setAttribute("lineDistance",new nt(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;cd.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(cd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let p=h.getX(v),y=h.getX(v+1),M=ja(this,e,Ir,l,p,y,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=ja(this,e,Ir,l,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let p=ja(this,e,Ir,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=ja(this,e,Ir,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ja(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ho.fromBufferAttribute(o,s),uo.fromBufferAttribute(o,r),t.distanceSqToSegment(ho,uo,hl,ld)>n)return;hl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hl);if(!(c<e.near||c>e.far))return{distance:c,point:ld.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hd=new C,ud=new C,Vr=class extends fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hd.fromBufferAttribute(t,s),ud.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hd.distanceTo(ud);e.setAttribute("lineDistance",new nt(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hr=class extends fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qs=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dd=new ye,_l=new yi,Ka=new qt,Ya=new C,Wr=class extends Rt{constructor(e=new at,t=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;dd.copy(s).invert(),_l.copy(e.ray).applyMatrix4(dd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);Ya.fromBufferAttribute(u,m),fd(Ya,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Ya.fromBufferAttribute(u,g),fd(Ya,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fd(i,e,t,n,s,r,a){let o=_l.distanceSqToPoint(i);if(o<t){let l=new C;_l.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends zt{constructor(e=[],t=Ki,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Dn=class extends zt{constructor(e,t,n=Xn,s,r,a,o=St,l=St,c,h=ni,u=1){if(h!==ni&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fo=class extends Dn{constructor(e,t=Xn,n=Ki,s,r,a=St,o=St,l,c=ni){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xr=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},er=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function g(v,m,p,y,M,x,_,w,E,b,A){let R=x/E,F=_/b,P=x/2,N=_/2,I=w/2,D=E+1,k=b+1,U=0,W=0,z=new C;for(let V=0;V<k;V++){let J=V*F-N;for(let ce=0;ce<D;ce++){let ae=ce*R-P;z[v]=ae*y,z[m]=J*M,z[p]=I,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[p]=w>0?1:-1,h.push(z.x,z.y,z.z),u.push(ce/E),u.push(1-V/b),U+=1}}for(let V=0;V<b;V++)for(let J=0;J<E;J++){let ce=d+J+D*V,ae=d+J+D*(V+1),se=d+(J+1)+D*(V+1),he=d+(J+1)+D*V;l.push(ce,ae,he),l.push(ae,se,he),W+=6}o.addGroup(f,W,A),f+=W,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var po=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],a=[],o=new C,l=new ye;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(He(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(He(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function eh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var pd=new C,md=new C,ul=new eh,dl=new eh,fl=new eh,jr=class extends po{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(md.subVectors(s[0],s[1]).add(s[0]),c=md);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ul.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),dl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),fl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),dl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),fl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ul.calc(l),dl.calc(l),fl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Kr=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let M=0;M<c;M++){let x=M*u-r;g.push(x,-y,0),v.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let M=y+c*p,x=y+c*(p+1),_=y+1+c*(p+1),w=y+1+c*p;f.push(M,x,w),f.push(x,_,w)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wi=class i extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],M=p/n,x=a+M*o,_=e*Math.cos(x),w=Math.sqrt(e*e-_*_),E=0;p===0&&a===0?E=.5/t:p===n&&l===Math.PI&&(E=-.5/t);for(let b=0;b<=t;b++){let A=b/t,R=s+A*r;u.x=-w*Math.cos(R),u.y=_,u.z=w*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+E,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let M=h[p][y+1],x=h[p][y],_=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(M,x,w),(p!==n-1||l<Math.PI)&&f.push(x,_,w)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gd(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let s in n)e[s]=n[s]}return e}function gd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var hf={clone:bs,merge:sn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=Jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mo=class extends Xe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ps=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends ps{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var go=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Qg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function e0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xo=class extends ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bl:r=e,o=2*t-n;break;case yl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bl:a=e,l=2*n-t;break;case yl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let _=0;_!==o;++_)r[_]=p*a[h+_]+y*a[c+_]+M*a[l+_]+x*a[u+_];return r}},bo=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},yo=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_o=class extends ii{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],p=f*d+g*2,y=u[p],M=u[p+1],x=e*d+g*2,_=h[x],w=h[x+1],E=n0(n,t,y,_,s);r[g]=uf(E,v,M,w,m)}return r}};function uf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function t0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function n0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=uf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=t0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bi(t,this.TimeBufferType),this.values=Bi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bi(e.times,Array),values:Bi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),eo(e.settings)&&(n.settings={inTangents:Bi(e.settings.inTangents,Array),outTangents:Bi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case hs:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break;case vl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return hs;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;eo(this.settings)&&(xd(this.settings.inTangents,e),xd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=hs;var _i=class extends gn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=ls;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Yr.prototype.ValueTypeName="color";var wi=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};wi.prototype.ValueTypeName="number";var wo=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mi=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends gn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=ls;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};qi.prototype.ValueTypeName="vector";var Jr=class{constructor(e="",t=-1,n=[],s=Kd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(s0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Qg(l);l=vd(l,1,h),c=vd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new wi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function i0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return qi;case"color":return Yr;case"quaternion":return Mi;case"bool":case"boolean":return _i;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function s0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=i0(i.type);if(i.times===void 0){let n=[],s=[];e0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),eo(i.settings)&&(t.settings={inTangents:Bi(i.settings.inTangents,Float32Array),outTangents:Bi(i.settings.outTangents,Float32Array)}),t}var ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Mo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new Mo,si=class{constructor(e){this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi={},wl=class extends Error{constructor(e,t){super(e),this.response=t}},tr=class extends si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ti.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(xi[e]!==void 0){xi[e].push({onLoad:t,onProgress:n,onError:s});return}xi[e]=[],xi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=xi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:M,value:x})=>{if(M)p.close();else{v+=x.byteLength;let _=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let w=0,E=h.length;w<E;w++){let b=h[w];b.onProgress&&b.onProgress(_)}p.enqueue(x),y()}},M=>{p.error(M)})}}});return new Response(m)}else throw new wl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ti.add(`file:${e}`,c);let h=xi[e];delete xi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=xi[e];if(h===void 0)throw this.manager.itemError(e),c;delete xi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Os=new WeakMap,So=class extends si{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ti.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Os.get(a);u===void 0&&(u=[],Os.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ws("img");function l(){h(),t&&t(this);let u=Os.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Os.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ti.remove(`image:${e}`);let d=Os.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ti.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var ms=class extends si{constructor(e){super(e)}load(e,t,n,s){let r=new zt,a=new So(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},nr=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var pl=new ye,yd=new C,_d=new C,ir=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ln,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Hs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ja=new C,Za=new Qe,ei=new C,Zr=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ja,Za,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Za,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ja,Za,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Za,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new C,wd=new Te,Md=new Te,Ot=class extends Zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Md),t.subVectors(Md,wd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ml=class extends ir{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},$r=class extends nr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ml}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Sl=class extends ir{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0}},Qr=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vn=class extends Zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Al=class extends ir{constructor(){super(new vn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Al}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ai=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ei=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ml=new WeakMap,ta=class extends si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ti.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{ml.has(a)===!0?(s&&s(ml.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ti.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ml.set(l,c),ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ti.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zs=-90,Bs=1,Ao=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(zs,Bs,e,t);s.layers=this.layers,this.add(s);let r=new Ot(zs,Bs,e,t);r.layers=this.layers,this.add(r);let a=new Ot(zs,Bs,e,t);a.layers=this.layers,this.add(a);let o=new Ot(zs,Bs,e,t);o.layers=this.layers,this.add(o);let l=new Ot(zs,Bs,e,t);l.layers=this.layers,this.add(l);let c=new Ot(zs,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nh="\\[\\]\\.:\\/",r0=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",a0="[^"+nh.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",ih),c0=/(WCOD+)?/.source.replace("WCOD",a0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),u0=new RegExp("^"+o0+c0+l0+h0+"$"),d0=["material","materials","bones","map"],El=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(e){let t=u0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);d0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=El;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a2=new Float32Array(1);var sr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Tl=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var na=class extends Hn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function sh(i,e,t,n){let s=f0(n);switch(t){case jl:return i*e;case lr:return i*e/s.components*s.byteLength;case Do:return i*e/s.components*s.byteLength;case Zi:return i*e*2/s.components*s.byteLength;case Fo:return i*e*2/s.components*s.byteLength;case Kl:return i*e*3/s.components*s.byteLength;case Yt:return i*e*4/s.components*s.byteLength;case hr:return i*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:case Oo:return Math.max(i,16)*Math.max(e,8)/4;case No:case Uo:return Math.max(i,8)*Math.max(e,8)/2;case zo:case Bo:case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Go:case la:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case ac:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ha:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f0(i){switch(i){case xn:case Hl:return{byteLength:1,components:1};case Yi:case Wl:case jn:return{byteLength:2,components:1};case Io:case Lo:return{byteLength:2,components:4};case Xn:case Po:case Bt:return{byteLength:4,components:1};case ql:case Xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ff(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function m0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,s1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,p1=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,m1=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E1=`#if defined( USE_POINTS_UV )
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
#endif`,T1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`#ifdef USE_MORPHTARGETS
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
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tv=`float getShadowMask() {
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
}`,nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,Mv=`#if DEPTH_PACKING == 3200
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
}`,Sv=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Fv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,kv=`#define NORMAL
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
}`,Uv=`#define NORMAL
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
}`,Ov=`#define PHONG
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
}`,zv=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Bv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,Hv=`#define TOON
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
}`,Wv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:g0,alphahash_pars_fragment:v0,alphamap_fragment:x0,alphamap_pars_fragment:b0,alphatest_fragment:y0,alphatest_pars_fragment:_0,aomap_fragment:w0,aomap_pars_fragment:M0,batching_pars_vertex:S0,batching_vertex:A0,begin_vertex:E0,beginnormal_vertex:T0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:P0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:F0,color_fragment:N0,color_pars_fragment:k0,color_pars_vertex:U0,color_vertex:O0,common:z0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:H0,emissivemap_fragment:W0,emissivemap_pars_fragment:q0,colorspace_fragment:X0,colorspace_pars_fragment:j0,envmap_fragment:K0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:J0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:c1,envmap_vertex:$0,fog_vertex:Q0,fog_pars_vertex:e1,fog_fragment:t1,fog_pars_fragment:n1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:s1,lights_lambert_fragment:r1,lights_lambert_pars_fragment:a1,lights_pars_begin:o1,lights_toon_fragment:l1,lights_toon_pars_fragment:h1,lights_phong_fragment:u1,lights_phong_pars_fragment:d1,lights_physical_fragment:f1,lights_physical_pars_fragment:p1,lights_fragment_begin:m1,lights_fragment_maps:g1,lights_fragment_end:v1,lightprobes_pars_fragment:x1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:y1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:w1,map_fragment:M1,map_pars_fragment:S1,map_particle_fragment:A1,map_particle_pars_fragment:E1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:R1,morphinstance_vertex:C1,morphcolor_vertex:P1,morphnormal_vertex:I1,morphtarget_pars_vertex:L1,morphtarget_vertex:D1,normal_fragment_begin:F1,normal_fragment_maps:N1,normal_pars_fragment:k1,normal_pars_vertex:U1,normal_vertex:O1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:G1,clearcoat_pars_fragment:V1,iridescence_pars_fragment:H1,opaque_fragment:W1,packing:q1,premultiplied_alpha_fragment:X1,project_vertex:j1,dithering_fragment:K1,dithering_pars_fragment:Y1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:$1,shadowmap_pars_vertex:Q1,shadowmap_vertex:ev,shadowmask_pars_fragment:tv,skinbase_vertex:nv,skinning_pars_vertex:iv,skinning_vertex:sv,skinnormal_vertex:rv,specularmap_fragment:av,specularmap_pars_fragment:ov,tonemapping_fragment:cv,tonemapping_pars_fragment:lv,transmission_fragment:hv,transmission_pars_fragment:uv,uv_pars_fragment:dv,uv_pars_vertex:fv,uv_vertex:pv,worldpos_vertex:mv,background_vert:gv,background_frag:vv,backgroundCube_vert:xv,backgroundCube_frag:bv,cube_vert:yv,cube_frag:_v,depth_vert:wv,depth_frag:Mv,distance_vert:Sv,distance_frag:Av,equirect_vert:Ev,equirect_frag:Tv,linedashed_vert:Rv,linedashed_frag:Cv,meshbasic_vert:Pv,meshbasic_frag:Iv,meshlambert_vert:Lv,meshlambert_frag:Dv,meshmatcap_vert:Fv,meshmatcap_frag:Nv,meshnormal_vert:kv,meshnormal_frag:Uv,meshphong_vert:Ov,meshphong_frag:zv,meshphysical_vert:Bv,meshphysical_frag:Gv,meshtoon_vert:Vv,meshtoon_frag:Hv,points_vert:Wv,points_frag:qv,shadow_vert:Xv,shadow_frag:jv,sprite_vert:Kv,sprite_frag:Yv},ge={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ci={basic:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:sn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:sn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ue(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:sn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:sn([ge.points,ge.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:sn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:sn([ge.common,ge.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:sn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:sn([ge.sprite,ge.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:sn([ge.common,ge.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:sn([ge.lights,ge.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ci.physical={uniforms:sn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var pc={r:0,b:0,g:0},Jv=new ye,Nf=new ze;Nf.set(-1,0,0,0,1,0,0,0,1);function Zv(i,e,t,n,s,r){let a=new Ue(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let x=y.backgroundBlurriness>0;M=e.get(M,x)}return M}function g(y){let M=!1,x=f(y);x===null?m(a,o):x&&x.isColor&&(m(x,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,M){let x=f(M);x&&(x.isCubeTexture||x.mapping===sa)?(c===void 0&&(c=new it(new er(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:bs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nf),c.material.toneMapped=Ye.getTransfer(x.colorSpace)!==ut,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new it(new Kr(2,2),new Xe({name:"BackgroundMaterial",uniforms:bs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(x.colorSpace)!==ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(pc,th(i)),t.buffers.color.setClear(pc.r,pc.g,pc.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:v,dispose:p}}function $v(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,P,N,I,D){let k=!1,U=u(F,I,N,P);r!==U&&(r=U,c(r.object)),k=f(F,I,N,D),k&&g(F,I,N,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(F,P,N,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,P,N,I){let D=I.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let U=F.isInstancedMesh===!0?F.id:0,W=k[U];W===void 0&&(W={},k[U]=W);let z=W[N.id];z===void 0&&(z={},W[N.id]=z);let V=z[D];return V===void 0&&(V=d(l()),z[D]=V),V}function d(F){let P=[],N=[],I=[];for(let D=0;D<t;D++)P[D]=0,N[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:I,object:F,attributes:{},index:null}}function f(F,P,N,I){let D=r.attributes,k=P.attributes,U=0,W=N.getAttributes();for(let z in W)if(W[z].location>=0){let J=D[z],ce=k[z];if(ce===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(ce=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(ce=F.instanceColor)),J===void 0||J.attribute!==ce||ce&&J.data!==ce.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function g(F,P,N,I){let D={},k=P.attributes,U=0,W=N.getAttributes();for(let z in W)if(W[z].location>=0){let J=k[z];J===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(J=F.instanceColor));let ce={};ce.attribute=J,J&&J.data&&(ce.data=J.data),D[z]=ce,U++}r.attributes=D,r.attributesNum=U,r.index=I}function v(){let F=r.newAttributes;for(let P=0,N=F.length;P<N;P++)F[P]=0}function m(F){p(F,0)}function p(F,P){let N=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;N[F]=1,I[F]===0&&(i.enableVertexAttribArray(F),I[F]=1),D[F]!==P&&(i.vertexAttribDivisor(F,P),D[F]=P)}function y(){let F=r.newAttributes,P=r.enabledAttributes;for(let N=0,I=P.length;N<I;N++)P[N]!==F[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function M(F,P,N,I,D,k,U){U===!0?i.vertexAttribIPointer(F,P,N,D,k):i.vertexAttribPointer(F,P,N,I,D,k)}function x(F,P,N,I){v();let D=I.attributes,k=N.getAttributes(),U=P.defaultAttributeValues;for(let W in k){let z=k[W];if(z.location>=0){let V=D[W];if(V===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(V=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(V=F.instanceColor)),V!==void 0){let J=V.normalized,ce=V.itemSize,ae=e.get(V);if(ae===void 0)continue;let se=ae.buffer,he=ae.type,Fe=ae.bytesPerElement,Y=he===i.INT||he===i.UNSIGNED_INT||V.gpuType===Po;if(V.isInterleavedBufferAttribute){let j=V.data,re=j.stride,xe=V.offset;if(j.isInstancedInterleavedBuffer){for(let ie=0;ie<z.locationSize;ie++)p(z.location+ie,j.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ie=0;ie<z.locationSize;ie++)m(z.location+ie);i.bindBuffer(i.ARRAY_BUFFER,se);for(let ie=0;ie<z.locationSize;ie++)M(z.location+ie,ce/z.locationSize,he,J,re*Fe,(xe+ce/z.locationSize*ie)*Fe,Y)}else{if(V.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)p(z.location+j,V.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<z.locationSize;j++)m(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,se);for(let j=0;j<z.locationSize;j++)M(z.location+j,ce/z.locationSize,he,J,ce*Fe,ce/z.locationSize*j*Fe,Y)}}else if(U!==void 0){let J=U[W];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}y()}function _(){A();for(let F in n){let P=n[F];for(let N in P){let I=P[N];for(let D in I){let k=I[D];for(let U in k)h(k[U].object),delete k[U];delete I[D]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let P=n[F.id];for(let N in P){let I=P[N];for(let D in I){let k=I[D];for(let U in k)h(k[U].object),delete k[U];delete I[D]}}delete n[F.id]}function E(F){for(let P in n){let N=n[P];for(let I in N){let D=N[I];if(D[F.id]===void 0)continue;let k=D[F.id];for(let U in k)h(k[U].object),delete k[U];delete D[F.id]}}}function b(F){for(let P in n){let N=n[P],I=F.isInstancedMesh===!0?F.id:0,D=N[I];if(D!==void 0){for(let k in D){let U=D[k];for(let W in U)h(U[W].object),delete U[W];delete D[k]}delete N[I],Object.keys(N).length===0&&delete n[P]}}}function A(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Qv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ex(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Yt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let b=E===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==xn&&E!==Bt&&!b&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,maxSamples:_,samples:w}}function tx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Mn,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,x=p.clippingState||null;l.value=x,x=h(g,d,M,f);for(let _=0;_!==M;++_)x[_]=t[_];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==v;++M,x+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var fr=4,nx=6,ix=20,sx=256,da=new vn,ff=new Ue,rh=null,ah=0,oh=0,ch=!1,rx=new C,ys=new C,gc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=rx}=r;rh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(rh,ah,oh),this._renderer.xr.enabled=ch,e.scissorTest=!1,dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:jn,format:Yt,colorSpace:ln,depthBuffer:!1},s=pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ax(r)),this._blurMaterial=cx(r,e,t),this._ggxMaterial=ox(r,e,t)}return s}_compileMaterial(e){let t=new it(new at,e);this._renderer.compile(t,da)}_sceneToCubeUV(e,t,n,s,r){let l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ff),u.toneMapping=qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new it(new er,new Sn({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,p=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(ff),p=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let _=this._cubeSize;dr(s,x*_,M>2?_:0,_,_),u.setRenderTarget(s),p&&u.render(v,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ki||e.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;dr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,da)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,f=u*d,{_lodMax:g}=this,v=this._sizeLods[n],m=3*v*(n>g-fr?n-g+fr:0),p=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,dr(r,m,p,3*v,2*v),s.setRenderTarget(r),s.render(o,da),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,dr(e,m,p,3*v,2*v),s.setRenderTarget(e),s.render(o,da)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-fr?s-this._lodMax+fr:0),d=4*(this._cubeSize-h);dr(t,u,d,3*h,2*h),a.setRenderTarget(t),a.render(l,da)}};function ax(i){let e=[],t=[],n=i,s=i-fr+1+nx;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,g=new Float32Array(f*d*u),v=new Float32Array(f*d*u);for(let p=0;p<u;p++){let y=p%3*2/3-1,M=p>2?0:-1,x=[y,M,0,y+2/3,M,0,y+2/3,M+1,0,y,M,0,y+2/3,M+1,0,y,M+1,0];g.set(x,f*d*p);for(let _=0;_<d;_++){let w=h[_*2]*2-1,E=h[_*2+1]*2-1;p===0?ys.set(1,E,w):p===1?ys.set(-w,1,-E):p===2?ys.set(-w,E,1):p===3?ys.set(-1,E,-w):p===4?ys.set(-w,-1,E):ys.set(w,E,-1),ys.toArray(v,(p*d+_)*f)}}let m=new at;m.setAttribute("position",new st(g,f)),m.setAttribute("outputDirection",new st(v,f)),t.push(new it(m,null)),n>fr&&n--}return{lodMeshes:t,sizeLods:e}}function pf(i,e,t){let n=new Pt(i,e,t);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ox(i,e,t){return new Xe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:sx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function cx(i,e,t){return new Xe({name:"SphericalGaussianBlur",defines:{SAMPLES:ix,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:bc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function mf(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function gf(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function bc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var vc=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new er(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:ai});r.uniforms.tEquirect.value=t;let a=new it(s,r),o=t.minFilter;return t.minFilter===An&&(t.minFilter=bt),new Ao(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function lx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===To||f===Ro)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new vc(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let f=d.mapping,g=f===To||f===Ro,v=f===Ki||f===vs;if(g||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new gc(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new gc(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===To?d.mapping=Ki:f===Ro&&(d.mapping=vs),d}function l(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function hx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cs("WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(g===void 0)return;if(f!==null){let y=f.array;v=f.version;for(let M=0,x=y.length;M<x;M+=3){let _=y[M+0],w=y[M+1],E=y[M+2];d.push(_,w,w,E,E,_)}}else{let y=g.array;v=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){let _=M+0,w=M+1,E=M+2;d.push(_,w,w,E,E,_)}}let m=new(g.count>=65535?zr:Or)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function dx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function px(i,e,t){let n=new WeakMap,s=new qe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let A=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*_*4*u),E=new kr(w,x,_,u);E.type=Bt,E.needsUpdate=!0;let b=M*4;for(let R=0;R<u;R++){let F=m[R],P=p[R],N=y[R],I=x*_*4*R;for(let D=0;D<F.count;D++){let k=D*b;f===!0&&(s.fromBufferAttribute(F,D),w[I+k+0]=s.x,w[I+k+1]=s.y,w[I+k+2]=s.z,w[I+k+3]=0),g===!0&&(s.fromBufferAttribute(P,D),w[I+k+4]=s.x,w[I+k+5]=s.y,w[I+k+6]=s.z,w[I+k+7]=0),v===!0&&(s.fromBufferAttribute(N,D),w[I+k+8]=s.x,w[I+k+9]=s.y,w[I+k+10]=s.z,w[I+k+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Te(x,_)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var gx={[Nl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Ul]:"CINEON_TONE_MAPPING",[Ol]:"ACES_FILMIC_TONE_MAPPING",[Bl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[zl]:"CUSTOM_TONE_MAPPING"};function vx(i,e,t,n,s,r){let a=new Pt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new at;c.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new nt([0,2,0,0,2,0],2));let h=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new it(c,h),d=new vn(-1,1,1,-1,0,1),f=null,g=null,v=!1,m,p=null,y=[],M=!1;this.setSize=function(x,_){a.setSize(x,_),o!==null&&o.setSize(x,_),l!==null&&l.setSize(x,_);for(let w=0;w<y.length;w++){let E=y[w];E.setSize&&E.setSize(x,_)}},this.setEffects=function(x){y=x,M=y.length>0&&y[0].isRenderPass===!0;let _=a.width,w=a.height;y.length>0&&o===null&&(o=new Pt(_,w,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new Pt(_,w,{type:jn,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<y.length;E++){let b=y[E];b.setSize&&b.setSize(_,w)}},this.begin=function(x,_){if(v||x.toneMapping===qn&&y.length===0)return!1;if(p=_,_!==null){let w=_.width,E=_.height;(a.width!==w||a.height!==E)&&this.setSize(w,E)}return M===!1&&x.setRenderTarget(a),m=x.toneMapping,x.toneMapping=qn,!0},this.hasRenderPass=function(){return M},this.end=function(x,_){x.toneMapping=m,v=!0;let w=a,E=o;for(let b=0;b<y.length;b++){let A=y[b];A.enabled!==!1&&(A.render(x,E,w,_),A.needsSwap!==!1&&(w=E,E=E===o?l:o))}if(f!==x.outputColorSpace||g!==x.toneMapping){f=x.outputColorSpace,g=x.toneMapping,h.defines={},Ye.getTransfer(f)===ut&&(h.defines.SRGB_TRANSFER="");let b=gx[g];b&&(h.defines[b]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,x.setRenderTarget(p),x.render(u,d),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var kf=new zt,uh=new Dn(1,1),Uf=new kr,Of=new js,zf=new qr,vf=[],xf=[],bf=new Float32Array(16),yf=new Float32Array(9),_f=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yc(i,e){let t=xf[e];t===void 0&&(t=new Int32Array(e),xf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;_f.set(n),i.uniformMatrix2fv(this.addr,!1,_f),Vt(t,n)}}function Mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),Vt(t,n)}}function Sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;bf.set(n),i.uniformMatrix4fv(this.addr,!1,bf),Vt(t,n)}}function Ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uh.compareFunction=t.isReversedDepthBuffer()?fc:dc,r=uh):r=kf,t.setTexture2D(e||r,s)}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Of,s)}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zf,s)}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uf,s)}function Ux(i){switch(i){case 5126:return xx;case 35664:return bx;case 35665:return yx;case 35666:return _x;case 35674:return wx;case 35675:return Mx;case 35676:return Sx;case 5124:case 35670:return Ax;case 35667:case 35671:return Ex;case 35668:case 35672:return Tx;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return kx}}function Ox(i,e){i.uniform1fv(this.addr,e)}function zx(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Bx(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Gx(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Vx(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hx(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wx(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qx(i,e){i.uniform1iv(this.addr,e)}function Xx(i,e){i.uniform2iv(this.addr,e)}function jx(i,e){i.uniform3iv(this.addr,e)}function Kx(i,e){i.uniform4iv(this.addr,e)}function Yx(i,e){i.uniform1uiv(this.addr,e)}function Jx(i,e){i.uniform2uiv(this.addr,e)}function Zx(i,e){i.uniform3uiv(this.addr,e)}function $x(i,e){i.uniform4uiv(this.addr,e)}function Qx(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uh:a=kf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function eb(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Of,r[a])}function tb(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||zf,r[a])}function nb(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uf,r[a])}function ib(i){switch(i){case 5126:return Ox;case 35664:return zx;case 35665:return Bx;case 35666:return Gx;case 35674:return Vx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return qx;case 35667:case 35671:return Xx;case 35668:case 35672:return jx;case 35669:case 35673:return Kx;case 5125:return Yx;case 36294:return Jx;case 36295:return Zx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}var dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ux(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ib(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function wf(i,e){i.seq.push(e),i.map[e.id]=e}function sb(i,e,t){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),a=lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wf(t,c===void 0?new dh(o,i,e):new fh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ph(o),wf(t,u)),t=u}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rb=37297,ab=0;function ob(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Sf=new ze;function cb(i){Ye._getMatrix(Sf,Ye.workingColorSpace,i);let e=`mat3( ${Sf.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Fr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Af(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ob(i.getShaderSource(e),o)}else return r}function lb(i,e){let t=cb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var hb={[Nl]:"Linear",[kl]:"Reinhard",[Ul]:"Cineon",[Ol]:"ACESFilmic",[Bl]:"AgX",[Gl]:"Neutral",[zl]:"Custom"};function ub(i,e){let t=hb[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new C;function db(){Ye.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function pb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function pa(i){return i!==""}function Ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(gb,xb)}var vb=new Map;function xb(i,e){let t=je[e];if(t===void 0){let n=vb.get(e);if(n!==void 0)t=je[n],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return mh(t)}var bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(bb,yb)}function yb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _b={[ia]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function wb(i){return _b[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mb={[Ki]:"ENVMAP_TYPE_CUBE",[vs]:"ENVMAP_TYPE_CUBE",[sa]:"ENVMAP_TYPE_CUBE_UV"};function Sb(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Mb[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ab={[vs]:"ENVMAP_MODE_REFRACTION"};function Eb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ab[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tb={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function Rb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tb[i.combine]||"ENVMAP_BLENDING_NONE"}function Cb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=wb(t),c=Sb(t),h=Eb(t),u=Rb(t),d=Cb(t),f=fb(t),g=pb(r),v=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),p.length>0&&(p+=`
`)):(m=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),p=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?je.tonemapping_pars_fragment:"",t.toneMapping!==qn?ub("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,lb("linearToOutputTexel",t.outputColorSpace),db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),a=mh(a),a=Ef(a,t),a=Tf(a,t),o=mh(o),o=Ef(o,t),o=Tf(o,t),a=Rf(a),o=Rf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+a,x=y+p+o,_=Mf(s,s.VERTEX_SHADER,M),w=Mf(s,s.FRAGMENT_SHADER,x);s.attachShader(v,_),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(F){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(w)||"",D=P.trim(),k=N.trim(),U=I.trim(),W=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,w);else{let V=Af(s,_,"vertex"),J=Af(s,w,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+V+`
`+J)}else D!==""?Pe("WebGLProgram: Program Info Log:",D):(k===""||U==="")&&(z=!1);z&&(F.diagnostics={runnable:W,programLog:D,vertexShader:{log:k,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(_),s.deleteShader(w),b=new pr(s,v),A=mb(s,v)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,rb)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ab++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=w,this}var Ib=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vh(e),t.set(e,n)),n}},vh=class{constructor(e){this.id=Ib++,this.code=e,this.usedTimes=0}};function Lb(i){return i===Zi||i===la||i===ha}function Db(i,e,t,n,s,r){let a=new Ur,o=new gh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function v(b,A,R,F,P,N){let I=F.fog,D=P.geometry,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,W=e.get(b.envMap||k,U),z=W&&W.mapping===sa?W.image.height:null,V=f[b.type];b.precision!==null&&(d=n.getMaxPrecision(b.precision),d!==b.precision&&Pe("WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ce=J!==void 0?J.length:0,ae=0;D.morphAttributes.position!==void 0&&(ae=1),D.morphAttributes.normal!==void 0&&(ae=2),D.morphAttributes.color!==void 0&&(ae=3);let se,he,Fe,Y;if(V){let wt=ci[V];se=wt.vertexShader,he=wt.fragmentShader}else{se=b.vertexShader,he=b.fragmentShader;let wt=o.getVertexShaderStage(b),lt=o.getFragmentShaderStage(b);o.update(b,wt,lt),Fe=wt.id,Y=lt.id}let j=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),xe=P.isInstancedMesh===!0,ie=P.isBatchedMesh===!0,Se=!!b.map,dt=!!b.matcap,Ge=!!W,Ke=!!b.aoMap,Ze=!!b.lightMap,$e=!!b.bumpMap&&b.wireframe===!1,_t=!!b.normalMap,Lt=!!b.displacementMap,dn=!!b.emissiveMap,Tt=!!b.metalnessMap,Nt=!!b.roughnessMap,G=b.anisotropy>0,$t=b.clearcoat>0,ft=b.dispersion>0,L=b.retroreflectivity>0,S=b.iridescence>0,H=b.sheen>0,K=b.transmission>0,$=G&&!!b.anisotropyMap,oe=$t&&!!b.clearcoatMap,le=$t&&!!b.clearcoatNormalMap,Q=$t&&!!b.clearcoatRoughnessMap,te=S&&!!b.iridescenceMap,ue=S&&!!b.iridescenceThicknessMap,Ie=H&&!!b.sheenColorMap,me=H&&!!b.sheenRoughnessMap,de=!!b.specularMap,Le=!!b.specularColorMap,ke=!!b.specularIntensityMap,Ve=K&&!!b.transmissionMap,B=K&&!!b.thicknessMap,fe=!!b.gradientMap,ee=!!b.alphaMap,pe=b.alphaTest>0,_e=!!b.alphaHash,ne=!!b.extensions,De=qn;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(De=i.toneMapping);let Re={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:se,fragmentShader:he,defines:b.defines,customVertexShaderID:Fe,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ie,batchingColor:ie&&P._colorsTexture!==null,instancing:xe,instancingColor:xe&&P.instanceColor!==null,instancingMorph:xe&&P.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:dt,envMap:Ge,envMapMode:Ge&&W.mapping,envMapCubeUVHeight:z,aoMap:Ke,lightMap:Ze,bumpMap:$e,normalMap:_t,displacementMap:Lt,emissiveMap:dn,normalMapObjectSpace:_t&&b.normalMapType===Jd,normalMapTangentSpace:_t&&b.normalMapType===uc,packedNormalMap:_t&&b.normalMapType===uc&&Lb(b.normalMap.format),metalnessMap:Tt,roughnessMap:Nt,anisotropy:G,anisotropyMap:$,clearcoat:$t,clearcoatMap:oe,clearcoatNormalMap:le,clearcoatRoughnessMap:Q,dispersion:ft,retroreflection:L,iridescence:S,iridescenceMap:te,iridescenceThicknessMap:ue,sheen:H,sheenColorMap:Ie,sheenRoughnessMap:me,specularMap:de,specularColorMap:Le,specularIntensityMap:ke,transmission:K,transmissionMap:Ve,thicknessMap:B,gradientMap:fe,opaque:b.transparent===!1&&b.blending===ar&&b.alphaToCoverage===!1,alphaMap:ee,alphaTest:pe,alphaHash:_e,combine:b.combine,mapUv:Se&&g(b.map.channel),aoMapUv:Ke&&g(b.aoMap.channel),lightMapUv:Ze&&g(b.lightMap.channel),bumpMapUv:$e&&g(b.bumpMap.channel),normalMapUv:_t&&g(b.normalMap.channel),displacementMapUv:Lt&&g(b.displacementMap.channel),emissiveMapUv:dn&&g(b.emissiveMap.channel),metalnessMapUv:Tt&&g(b.metalnessMap.channel),roughnessMapUv:Nt&&g(b.roughnessMap.channel),anisotropyMapUv:$&&g(b.anisotropyMap.channel),clearcoatMapUv:oe&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:me&&g(b.sheenRoughnessMap.channel),specularMapUv:de&&g(b.specularMap.channel),specularColorMapUv:Le&&g(b.specularColorMap.channel),specularIntensityMapUv:ke&&g(b.specularIntensityMap.channel),transmissionMapUv:Ve&&g(b.transmissionMap.channel),thicknessMapUv:B&&g(b.thicknessMap.channel),alphaMapUv:ee&&g(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_t||G),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Se||ee),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&_t===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ae,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&Ye.getTransfer(b.map.colorSpace)===ut,decodeVideoTextureEmissive:dn&&b.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(b.emissiveMap.colorSpace)===ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ot,flipSided:b.side===Kt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ne&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&b.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function m(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)A.push(R),A.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(p(A,b),y(A,b),A.push(i.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function p(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numSunLights),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numSunLightShadows),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function y(b,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function M(b){let A=f[b.type],R;if(A){let F=ci[A];R=hf.clone(F.uniforms)}else R=b.uniforms;return R}function x(b,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new Pb(i,A,b,s),c.push(R),h.set(A,R)),R}function _(b){if(--b.usedTimes===0){let A=c.indexOf(b);c[A]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:M,acquireProgram:x,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:E}}function Fb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Nb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function If(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,m,p){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=p),e++,y}function l(d,f,g,v,m,p,y){y.reversedDepth===!0&&(m=-m);let M=o(d,f,g,v,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(d,f,g,v,m,p){let y=o(d,f,g,v,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||Nb),n.length>1&&n.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function kb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new If,i.set(n,[a])):s>=r.length?(a=new If,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ub(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ue};break;case"SpotLight":t={position:new C,direction:new C,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function Ob(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zb=0;function Bb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gb(i){let e=new Ub,t=Ob(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new ye,a=new ye;function o(c){let h=0,u=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,M=0,x=0,_=0,w=0,E=0,b=0,A=0,R=0;c.sort(Bb);for(let P=0,N=c.length;P<N;P++){let I=c[P],D=I.color,k=I.intensity,U=I.distance,W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Zi?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=D.r*k,u+=D.g*k,d+=D.b*k;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],k);R++}else if(I.isSunLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,J=t.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=W;let ce=V.getViewportCount();for(let ae=0;ae<ce;ae++)n.sunShadowMatrix[v+ae]=V.getMatrix(ae),n.sunShadowCascade[v+ae]=V._cascadeData[ae];v+=ce,g++}n.sun[f]=z,f++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,J=t.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=I.shadow.matrix,_++}n.directional[m]=z,m++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(D).multiplyScalar(k),z.distance=U,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[y]=z;let V=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,V.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[y]=V.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=W,E++}y++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(D).multiplyScalar(k),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=z,M++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let V=I.shadow,J=t.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=I.shadow.matrix,w++}n.point[p]=z,p++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(k),z.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[x]=z,x++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==y||F.rectAreaLength!==M||F.hemiLength!==x||F.numSunShadows!==g||F.numDirectionalShadows!==_||F.numPointShadows!==w||F.numSpotShadows!==E||F.numSpotMaps!==b||F.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=y,F.rectAreaLength=M,F.hemiLength=x,F.numSunShadows=g,F.numDirectionalShadows=_,F.numPointShadows=w,F.numSpotShadows=E,F.numSpotMaps=b,F.numLightProbes=R,n.version=zb++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let x=c[y];if(x.isSunLight){let _=n.sun[u];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(x.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let _=n.rectArea[v];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Lf(i){let e=new Gb(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Vb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lf(i),e.set(s,[o])):r>=a.length?(o=new Lf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wb=`uniform sampler2D shadow_pass;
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
}`,qb=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Xb=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Df=new ye,fa=new C,hh=new C;function jb(i,e,t){let n=new Ln,s=new Te,r=new Te,a=new qe,o=new go,l=new vo,c={},h=t.maxTextureSize,u={[ri]:Kt,[Kt]:ri,[ot]:ot},d=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Hb,fragmentShader:Wb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new it(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let p=this.type;this.render=function(w,E,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ed&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ia);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ai),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=p!==this.type;N&&E.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=w.length;I<D;I++){let k=w[I],U=k.shadow;if(U===void 0){Pe("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let W=U.getFrameExtents();s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=z,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===rr){if(k.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Pt(s.x,s.y,{format:Zi,type:jn,minFilter:bt,magFilter:bt,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new Dn(s.x,s.y,Bt),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=ni,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=St,U.map.depthTexture.magFilter=St}else k.isPointLight?(U.map=new vc(s.x),U.map.depthTexture=new fo(s.x,Xn)):(U.map=new Pt(s.x,s.y),U.map.depthTexture=new Dn(s.x,s.y,Xn)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=ni,this.type===ia?(U.map.depthTexture.compareFunction=z?fc:dc,U.map.depthTexture.minFilter=bt,U.map.depthTexture.magFilter=bt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=St,U.map.depthTexture.magFilter=St);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let V=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,b);for(let J=0;J<V;J++){let ce=U.getCamera(J);if(k.isPointLight){let ae=U.camera,se=U.matrix,he=k.distance||ae.far;he!==ae.far&&(ae.far=he,ae.updateProjectionMatrix()),fa.setFromMatrixPosition(k.matrixWorld),ae.position.copy(fa),hh.copy(ae.position),hh.add(qb[J]),ae.up.copy(Xb[J]),ae.lookAt(hh),ae.updateMatrixWorld(),se.makeTranslation(-fa.x,-fa.y,-fa.z),Df.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Df,ae.coordinateSystem,ae.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,J),i.clear();else{J===0&&(i.setRenderTarget(U.map),i.clear());let ae=U.getViewport(J);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),P.viewport(a)}n=U.getFrustum(J),x(E,b,ce,k,this.type)}U.isPointLightShadow!==!0&&this.type===rr&&y(U,b),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,R,F)};function y(w,E){let b=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pt(s.x,s.y,{format:Zi,type:jn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,b,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,b,f,v,null)}function M(w,E,b,A){let R=null,F=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)R=F;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=R.uuid,N=E.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let D=I[N];D===void 0&&(D=R.clone(),I[N]=D,E.addEventListener("dispose",_)),R=D}if(R.visible=E.visible,R.wireframe=E.wireframe,A===rr?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:u[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=i.properties.get(R);P.light=b}return R}function x(w,E,b,A,R){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===rr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let N=e.update(w),I=w.material;if(Array.isArray(I)){let D=N.groups;for(let k=0,U=D.length;k<U;k++){let W=D[k],z=I[W.materialIndex];if(z&&z.visible){let V=M(w,z,A,R);w.onBeforeShadow(i,w,E,b,N,V,W),i.renderBufferDirect(b,null,N,V,w,W),w.onAfterShadow(i,w,E,b,N,V,W)}}}else if(I.visible){let D=M(w,I,A,R);w.onBeforeShadow(i,w,E,b,N,D,null),i.renderBufferDirect(b,null,N,D,w,null),w.onAfterShadow(i,w,E,b,N,D,null)}}let P=w.children;for(let N=0,I=P.length;N<I;N++)x(P[N],E,b,A,R)}function _(w){w.target.removeEventListener("dispose",_);for(let b in c){let A=c[b],R=w.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function Kb(i,e){function t(){let B=!1,fe=new qe,ee=null,pe=new qe(0,0,0,0);return{setMask:function(_e){ee!==_e&&!B&&(i.colorMask(_e,_e,_e,_e),ee=_e)},setLocked:function(_e){B=_e},setClear:function(_e,ne,De,Re,wt){wt===!0&&(_e*=Re,ne*=Re,De*=Re),fe.set(_e,ne,De,Re),pe.equals(fe)===!1&&(i.clearColor(_e,ne,De,Re),pe.copy(fe))},reset:function(){B=!1,ee=null,pe.set(-1,0,0,0)}}}function n(){let B=!1,fe=!1,ee=null,pe=null,_e=null;return{setReversed:function(ne){if(fe!==ne){let De=e.get("EXT_clip_control");ne?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),fe=ne;let Re=_e;_e=null,this.setClear(Re)}},getReversed:function(){return fe},setTest:function(ne){ne?j(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(ne){ee!==ne&&!B&&(i.depthMask(ne),ee=ne)},setFunc:function(ne){if(fe&&(ne=cf[ne]),pe!==ne){switch(ne){case to:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case ao:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=ne}},setLocked:function(ne){B=ne},setClear:function(ne){_e!==ne&&(_e=ne,fe&&(ne=1-ne),i.clearDepth(ne))},reset:function(){B=!1,ee=null,pe=null,_e=null,fe=!1}}}function s(){let B=!1,fe=null,ee=null,pe=null,_e=null,ne=null,De=null,Re=null,wt=null;return{setTest:function(lt){B||(lt?j(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(lt){fe!==lt&&!B&&(i.stencilMask(lt),fe=lt)},setFunc:function(lt,kn,$n){(ee!==lt||pe!==kn||_e!==$n)&&(i.stencilFunc(lt,kn,$n),ee=lt,pe=kn,_e=$n)},setOp:function(lt,kn,$n){(ne!==lt||De!==kn||Re!==$n)&&(i.stencilOp(lt,kn,$n),ne=lt,De=kn,Re=$n)},setLocked:function(lt){B=lt},setClear:function(lt){wt!==lt&&(i.clearStencil(lt),wt=lt)},reset:function(){B=!1,fe=null,ee=null,pe=null,_e=null,ne=null,De=null,Re=null,wt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],v=null,m=!1,p=null,y=null,M=null,x=null,_=null,w=null,E=null,b=new Ue(0,0,0),A=0,R=!1,F=null,P=null,N=null,I=null,D=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=W>=2);let V=null,J={},ce=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),se=new qe().fromArray(ce),he=new qe().fromArray(ae);function Fe(B,fe,ee,pe){let _e=new Uint8Array(4),ne=i.createTexture();i.bindTexture(B,ne),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ee;De++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(fe+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ne}let Y={};Y[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(Vs),$e(!1),_t(Rl),j(i.CULL_FACE),Ke(ai);function j(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function re(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function xe(B,fe){return d[B]!==fe?(i.bindFramebuffer(B,fe),d[B]=fe,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=fe),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function ie(B,fe){let ee=g,pe=!1;if(B){ee=f.get(fe),ee===void 0&&(ee=[],f.set(fe,ee));let _e=B.textures;if(ee.length!==_e.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,De=_e.length;ne<De;ne++)ee[ne]=i.COLOR_ATTACHMENT0+ne;ee.length=_e.length,pe=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ee)}function Se(B){return v!==B?(i.useProgram(B),v=B,!0):!1}let dt={[gs]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Cd]:i.FUNC_REVERSE_SUBTRACT};dt[Pd]=i.MIN,dt[Id]=i.MAX;let Ge={[Ld]:i.ZERO,[Dd]:i.ONE,[Fd]:i.SRC_COLOR,[Ll]:i.SRC_ALPHA,[Bd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[kd]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Vd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Wd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ke(B,fe,ee,pe,_e,ne,De,Re,wt,lt){if(B===ai){m===!0&&(re(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),B!==Td){if(B!==p||lt!==R){if((y!==gs||_!==gs)&&(i.blendEquation(i.FUNC_ADD),y=gs,_=gs),lt)switch(B){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFunc(i.ONE,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Oe("WebGLState: Invalid blending: ",B);break}else switch(B){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pl:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",B);break}M=null,x=null,w=null,E=null,b.set(0,0,0),A=0,p=B,R=lt}return}_e=_e||fe,ne=ne||ee,De=De||pe,(fe!==y||_e!==_)&&(i.blendEquationSeparate(dt[fe],dt[_e]),y=fe,_=_e),(ee!==M||pe!==x||ne!==w||De!==E)&&(i.blendFuncSeparate(Ge[ee],Ge[pe],Ge[ne],Ge[De]),M=ee,x=pe,w=ne,E=De),(Re.equals(b)===!1||wt!==A)&&(i.blendColor(Re.r,Re.g,Re.b,wt),b.copy(Re),A=wt),p=B,R=!1}function Ze(B,fe){B.side===ot?re(i.CULL_FACE):j(i.CULL_FACE);let ee=B.side===Kt;fe&&(ee=!ee),$e(ee),B.blending===ar&&B.transparent===!1?Ke(ai):Ke(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let pe=B.stencilWrite;o.setTest(pe),pe&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),dn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(B){F!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),F=B)}function _t(B){B!==Sd?(j(i.CULL_FACE),B!==P&&(B===Rl?i.cullFace(i.BACK):B===Ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),P=B}function Lt(B){B!==N&&(U&&i.lineWidth(B),N=B)}function dn(B,fe,ee){B?(j(i.POLYGON_OFFSET_FILL),(I!==fe||D!==ee)&&(I=fe,D=ee,a.getReversed()&&(fe=-fe),i.polygonOffset(fe,ee))):re(i.POLYGON_OFFSET_FILL)}function Tt(B){B?j(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Nt(B){B===void 0&&(B=i.TEXTURE0+k-1),V!==B&&(i.activeTexture(B),V=B)}function G(B,fe,ee){ee===void 0&&(V===null?ee=i.TEXTURE0+k-1:ee=V);let pe=J[ee];pe===void 0&&(pe={type:void 0,texture:void 0},J[ee]=pe),(pe.type!==B||pe.texture!==fe)&&(V!==ee&&(i.activeTexture(ee),V=ee),i.bindTexture(B,fe||Y[B]),pe.type=B,pe.texture=fe)}function $t(){let B=J[V];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(B){Oe("WebGLState:",B)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(B){Oe("WebGLState:",B)}}function S(){try{i.texSubImage2D(...arguments)}catch(B){Oe("WebGLState:",B)}}function H(){try{i.texSubImage3D(...arguments)}catch(B){Oe("WebGLState:",B)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Oe("WebGLState:",B)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Oe("WebGLState:",B)}}function oe(){try{i.texStorage2D(...arguments)}catch(B){Oe("WebGLState:",B)}}function le(){try{i.texStorage3D(...arguments)}catch(B){Oe("WebGLState:",B)}}function Q(){try{i.texImage2D(...arguments)}catch(B){Oe("WebGLState:",B)}}function te(){try{i.texImage3D(...arguments)}catch(B){Oe("WebGLState:",B)}}function ue(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function Ie(B,fe){u[B]!==fe&&(i.pixelStorei(B,fe),u[B]=fe)}function me(B){se.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),se.copy(B))}function de(B){he.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),he.copy(B))}function Le(B,fe){let ee=c.get(fe);ee===void 0&&(ee=new WeakMap,c.set(fe,ee));let pe=ee.get(B);pe===void 0&&(pe=i.getUniformBlockIndex(fe,B.name),ee.set(B,pe))}function ke(B,fe){let pe=c.get(fe).get(B);l.get(fe)!==pe&&(i.uniformBlockBinding(fe,pe,B.__bindingPointIndex),l.set(fe,pe))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,J={},d={},f=new WeakMap,g=[],v=null,m=!1,p=null,y=null,M=null,x=null,_=null,w=null,E=null,b=new Ue(0,0,0),A=0,R=!1,F=null,P=null,N=null,I=null,D=null,se.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:re,bindFramebuffer:xe,drawBuffers:ie,useProgram:Se,setBlending:Ke,setMaterial:Ze,setFlipSided:$e,setCullFace:_t,setLineWidth:Lt,setPolygonOffset:dn,setScissorTest:Tt,activeTexture:Nt,bindTexture:G,unbindTexture:$t,compressedTexImage2D:ft,compressedTexImage3D:L,texImage2D:Q,texImage3D:te,pixelStorei:Ie,getParameter:ue,updateUBOMapping:Le,uniformBlockBinding:ke,texStorage2D:oe,texStorage3D:le,texSubImage2D:S,texSubImage3D:H,compressedTexSubImage2D:K,compressedTexSubImage3D:$,scissor:me,viewport:de,reset:Ve}}function Yb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u=new Set,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,S){return g?new OffscreenCanvas(L,S):Ws("canvas")}function m(L,S,H){let K=1,$=ft(L);if(($.width>H||$.height>H)&&(K=H/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let oe=Math.floor(K*$.width),le=Math.floor(K*$.height);d===void 0&&(d=v(oe,le));let Q=S?v(oe,le):d;return Q.width=oe,Q.height=le,Q.getContext("2d").drawImage(L,0,0,oe,le),Pe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+oe+"x"+le+")."),Q}else return"data"in L&&Pe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),L;return L}function p(L){return L.generateMipmaps}function y(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,S,H,K,$,oe=!1){if(L!==null){if(i[L]!==void 0)return i[L];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let le;K&&(le=e.get("EXT_texture_norm16"),le||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8),H===i.UNSIGNED_SHORT&&le&&(Q=le.R16_EXT),H===i.SHORT&&le&&(Q=le.R16_SNORM_EXT)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),S===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8),H===i.UNSIGNED_SHORT&&le&&(Q=le.RG16_EXT),H===i.SHORT&&le&&(Q=le.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_SHORT&&le&&(Q=le.RGB16_EXT),H===i.SHORT&&le&&(Q=le.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),S===i.RGBA){let te=oe?Fr:Ye.getTransfer($);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=te===ut?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&le&&(Q=le.RGBA16_EXT),H===i.SHORT&&le&&(Q=le.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(L,S){let H;return L?S===null||S===Xn||S===cr?H=i.DEPTH24_STENCIL8:S===Bt?H=i.DEPTH32F_STENCIL8:S===Yi&&(H=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xn||S===cr?H=i.DEPTH_COMPONENT24:S===Bt?H=i.DEPTH_COMPONENT32F:S===Yi&&(H=i.DEPTH_COMPONENT16),H}function w(L,S){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==St&&L.minFilter!==bt?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function E(L){let S=L.target;S.removeEventListener("dispose",E),A(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function b(L){let S=L.target;S.removeEventListener("dispose",b),F(S)}function A(L){let S=n.get(L);if(S.__webglInit===void 0)return;let H=L.source,K=f.get(H);if(K){let $=K[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&R(L),Object.keys(K).length===0&&f.delete(H)}n.remove(L)}function R(L){let S=n.get(L);i.deleteTexture(S.__webglTexture);let H=L.source,K=f.get(H);delete K[S.__cacheKey],a.memory.textures--}function F(L){let S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let $=0;$<S.__webglFramebuffer[K].length;$++)i.deleteFramebuffer(S.__webglFramebuffer[K][$]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=L.textures;for(let K=0,$=H.length;K<$;K++){let oe=n.get(H[K]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(H[K])}n.remove(L)}let P=0;function N(){P=0}function I(){return P}function D(L){P=L}function k(){let L=P;return L>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function U(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function W(L,S){let H=n.get(L);if(L.isVideoTexture&&G(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let K=L.image;if(K===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{re(H,L,S);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function z(L,S){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){re(H,L,S);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function V(L,S){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){re(H,L,S);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function J(L,S){let H=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&H.__version!==L.version){xe(H,L,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let ce={[fn]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Vi]:i.MIRRORED_REPEAT},ae={[St]:i.NEAREST,[Co]:i.NEAREST_MIPMAP_NEAREST,[xs]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[or]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},se={[$d]:i.NEVER,[sf]:i.ALWAYS,[Qd]:i.LESS,[dc]:i.LEQUAL,[ef]:i.EQUAL,[fc]:i.GEQUAL,[tf]:i.GREATER,[nf]:i.NOTEQUAL};function he(L,S){if(S.type===Bt&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===bt||S.magFilter===or||S.magFilter===xs||S.magFilter===An||S.minFilter===bt||S.minFilter===or||S.minFilter===xs||S.minFilter===An)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ce[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ce[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ce[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ae[S.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ae[S.minFilter]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,se[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===St||S.minFilter!==xs&&S.minFilter!==An||S.type===Bt&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Fe(L,S){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",E));let K=S.source,$=f.get(K);$===void 0&&($={},f.set(K,$));let oe=U(S);if(oe!==L.__cacheKey){$[oe]===void 0&&($[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),$[oe].usedTimes++;let le=$[L.__cacheKey];le!==void 0&&($[L.__cacheKey].usedTimes--,le.usedTimes===0&&R(S)),L.__cacheKey=oe,L.__webglTexture=$[oe].texture}return H}function Y(L,S,H){return Math.floor(Math.floor(L/H)/S)}function j(L,S,H,K){let oe=L.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,K,S.data);else{oe.sort((Ie,me)=>Ie.start-me.start);let le=0;for(let Ie=1;Ie<oe.length;Ie++){let me=oe[le],de=oe[Ie],Le=me.start+me.count,ke=Y(de.start,S.width,4),Ve=Y(me.start,S.width,4);de.start<=Le+1&&ke===Ve&&Y(de.start+de.count-1,S.width,4)===ke?me.count=Math.max(me.count,de.start+de.count-me.start):(++le,oe[le]=de)}oe.length=le+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ie=0,me=oe.length;Ie<me;Ie++){let de=oe[Ie],Le=Math.floor(de.start/4),ke=Math.ceil(de.count/4),Ve=Le%S.width,B=Math.floor(Le/S.width),fe=ke,ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Ve,B,fe,ee,H,K,S.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function re(L,S,H){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);let $=Fe(L,S),oe=S.source;t.bindTexture(K,L.__webglTexture,i.TEXTURE0+H);let le=n.get(oe);if(oe.version!==le.__version||$===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ee=Ye.getPrimaries(Ye.workingColorSpace),pe=S.colorSpace===Ti?null:Ye.getPrimaries(S.colorSpace),_e=S.colorSpace===Ti||ee===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let te=m(S.image,!1,s.maxTextureSize);te=$t(S,te);let ue=r.convert(S.format,S.colorSpace),Ie=r.convert(S.type),me=x(S.internalFormat,ue,Ie,S.normalized,S.colorSpace,S.isVideoTexture);he(K,S);let de,Le=S.mipmaps,ke=S.isVideoTexture!==!0,Ve=le.__version===void 0||$===!0,B=oe.dataReady,fe=w(S,te);if(S.isDepthTexture)me=_(S.format===Ji,S.type),Ve&&(ke?t.texStorage2D(i.TEXTURE_2D,1,me,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,me,te.width,te.height,0,ue,Ie,null));else if(S.isDataTexture)if(Le.length>0){ke&&Ve&&t.texStorage2D(i.TEXTURE_2D,fe,me,Le[0].width,Le[0].height);for(let ee=0,pe=Le.length;ee<pe;ee++)de=Le[ee],ke?B&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,de.width,de.height,ue,Ie,de.data):t.texImage2D(i.TEXTURE_2D,ee,me,de.width,de.height,0,ue,Ie,de.data);S.generateMipmaps=!1}else ke?(Ve&&t.texStorage2D(i.TEXTURE_2D,fe,me,te.width,te.height),B&&j(S,te,ue,Ie)):t.texImage2D(i.TEXTURE_2D,0,me,te.width,te.height,0,ue,Ie,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ke&&Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,me,Le[0].width,Le[0].height,te.depth);for(let ee=0,pe=Le.length;ee<pe;ee++)if(de=Le[ee],S.format!==Yt)if(ue!==null)if(ke){if(B)if(S.layerUpdates.size>0){let _e=sh(de.width,de.height,S.format,S.type);for(let ne of S.layerUpdates){let De=de.data.subarray(ne*_e/de.data.BYTES_PER_ELEMENT,(ne+1)*_e/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,ne,de.width,de.height,1,ue,De)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,de.width,de.height,te.depth,ue,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,me,de.width,de.height,te.depth,0,de.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,de.width,de.height,te.depth,ue,Ie,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,me,de.width,de.height,te.depth,0,ue,Ie,de.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ke&&Ve&&t.texStorage2D(i.TEXTURE_2D,fe,me,Le[0].width,Le[0].height);for(let ee=0,pe=Le.length;ee<pe;ee++)de=Le[ee],S.format!==Yt?ue!==null?ke?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,de.width,de.height,ue,de.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,me,de.width,de.height,0,de.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?B&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,de.width,de.height,ue,Ie,de.data):t.texImage2D(i.TEXTURE_2D,ee,me,de.width,de.height,0,ue,Ie,de.data)}else if(S.isDataArrayTexture)if(ke){if(Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,me,te.width,te.height,te.depth),B)if(S.layerUpdates.size>0){let ee=sh(te.width,te.height,S.format,S.type);for(let pe of S.layerUpdates){let _e=te.data.subarray(pe*ee/te.data.BYTES_PER_ELEMENT,(pe+1)*ee/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,te.width,te.height,1,ue,Ie,_e)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ue,Ie,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,te.width,te.height,te.depth,0,ue,Ie,te.data);else if(S.isData3DTexture)ke?(Ve&&t.texStorage3D(i.TEXTURE_3D,fe,me,te.width,te.height,te.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ue,Ie,te.data)):t.texImage3D(i.TEXTURE_3D,0,me,te.width,te.height,te.depth,0,ue,Ie,te.data);else if(S.isFramebufferTexture){if(Ve)if(ke)t.texStorage2D(i.TEXTURE_2D,fe,me,te.width,te.height);else{let ee=te.width,pe=te.height;for(let _e=0;_e<fe;_e++)t.texImage2D(i.TEXTURE_2D,_e,me,ee,pe,0,ue,Ie,null),ee>>=1,pe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ee=i.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),te.parentNode!==ee){ee.appendChild(te),u.add(S),ee.onpaint=pe=>{let _e=pe.changedElements;for(let ne of u)_e.includes(ne.image)&&(ne.needsUpdate=!0)},ee.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let _e=i.RGBA,ne=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,_e,ne,De,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(ke&&Ve){let ee=ft(Le[0]);t.texStorage2D(i.TEXTURE_2D,fe,me,ee.width,ee.height)}for(let ee=0,pe=Le.length;ee<pe;ee++)de=Le[ee],ke?B&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ue,Ie,de):t.texImage2D(i.TEXTURE_2D,ee,me,ue,Ie,de);S.generateMipmaps=!1}else if(ke){if(Ve){let ee=ft(te);t.texStorage2D(i.TEXTURE_2D,fe,me,ee.width,ee.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ie,te)}else t.texImage2D(i.TEXTURE_2D,0,me,ue,Ie,te);p(S)&&y(K),le.__version=oe.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function xe(L,S,H){if(S.image.length!==6)return;let K=Fe(L,S),$=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let oe=n.get($);if($.version!==oe.__version||K===!0){t.activeTexture(i.TEXTURE0+H);let le=Ye.getPrimaries(Ye.workingColorSpace),Q=S.colorSpace===Ti?null:Ye.getPrimaries(S.colorSpace),te=S.colorSpace===Ti||le===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ue=S.isCompressedTexture||S.image[0].isCompressedTexture,Ie=S.image[0]&&S.image[0].isDataTexture,me=[];for(let ne=0;ne<6;ne++)!ue&&!Ie?me[ne]=m(S.image[ne],!0,s.maxCubemapSize):me[ne]=Ie?S.image[ne].image:S.image[ne],me[ne]=$t(S,me[ne]);let de=me[0],Le=r.convert(S.format,S.colorSpace),ke=r.convert(S.type),Ve=x(S.internalFormat,Le,ke,S.normalized,S.colorSpace),B=S.isVideoTexture!==!0,fe=oe.__version===void 0||K===!0,ee=$.dataReady,pe=w(S,de);he(i.TEXTURE_CUBE_MAP,S);let _e;if(ue){B&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ve,de.width,de.height);for(let ne=0;ne<6;ne++){_e=me[ne].mipmaps;for(let De=0;De<_e.length;De++){let Re=_e[De];S.format!==Yt?Le!==null?B?ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,0,0,Re.width,Re.height,Le,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,Ve,Re.width,Re.height,0,Re.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,0,0,Re.width,Re.height,Le,ke,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,Ve,Re.width,Re.height,0,Le,ke,Re.data)}}}else{if(_e=S.mipmaps,B&&fe){_e.length>0&&pe++;let ne=ft(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ve,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(Ie){B?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,me[ne].width,me[ne].height,Le,ke,me[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ve,me[ne].width,me[ne].height,0,Le,ke,me[ne].data);for(let De=0;De<_e.length;De++){let wt=_e[De].image[ne].image;B?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,0,0,wt.width,wt.height,Le,ke,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,Ve,wt.width,wt.height,0,Le,ke,wt.data)}}else{B?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Le,ke,me[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ve,Le,ke,me[ne]);for(let De=0;De<_e.length;De++){let Re=_e[De];B?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,0,0,Le,ke,Re.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,Ve,Le,ke,Re.image[ne])}}}p(S)&&y(i.TEXTURE_CUBE_MAP),oe.__version=$.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ie(L,S,H,K,$,oe){let le=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),te=x(H.internalFormat,le,Q,H.normalized,H.colorSpace),ue=n.get(S),Ie=n.get(H);if(Ie.__renderTarget=S,!ue.__hasExternalTextures){let me=Math.max(1,S.width>>oe),de=Math.max(1,S.height>>oe);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,oe,te,me,de,S.depth,0,le,Q,null):t.texImage2D($,oe,te,me,de,0,le,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,$,Ie.__webglTexture,0,Tt(S)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,$,Ie.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(L,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){let K=S.depthTexture,$=K&&K.isDepthTexture?K.type:null,oe=_(S.stencilBuffer,$),le=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(S),oe,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,L)}else{let K=S.textures;for(let $=0;$<K.length;$++){let oe=K[$],le=r.convert(oe.format,oe.colorSpace),Q=r.convert(oe.type),te=x(oe.internalFormat,le,Q,oe.normalized,oe.colorSpace);Nt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(S),te,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(S),te,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,te,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(L,S,H){let K=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(S.depthTexture);if($.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K){if($.__webglInit===void 0&&($.__webglInit=!0,S.depthTexture.addEventListener("dispose",E)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),he(i.TEXTURE_CUBE_MAP,S.depthTexture);let ue=r.convert(S.depthTexture.format),Ie=r.convert(S.depthTexture.type),me;S.depthTexture.format===ni?me=i.DEPTH_COMPONENT24:S.depthTexture.format===Ji&&(me=i.DEPTH24_STENCIL8);for(let de=0;de<6;de++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,me,S.width,S.height,0,ue,Ie,null)}}else W(S.depthTexture,0);let oe=$.__webglTexture,le=Tt(S),Q=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,te=S.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ni)Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Q,oe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,te,Q,oe,0);else if(S.depthTexture.format===Ji)Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Q,oe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,te,Q,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(L){let S=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let K=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=K}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let K=0;K<6;K++)dt(S.__webglFramebuffer[K],L,K);else{let K=L.texture.mipmaps;K&&K.length>0?dt(S.__webglFramebuffer[0],L,0):dt(S.__webglFramebuffer,L,0)}else if(H){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),Se(S.__webglDepthbuffer[K],L,!1);else{let $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,oe)}}else{let K=L.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Se(S.__webglDepthbuffer,L,!1);else{let $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(L,S,H){let K=n.get(L);S!==void 0&&ie(K.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ge(L)}function Ze(L){let S=L.texture,H=n.get(L),K=n.get(S);L.addEventListener("dispose",b);let $=L.textures,oe=L.isWebGLCubeRenderTarget===!0,le=$.length>1;if(le||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,a.memory.textures++),oe){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let te=0;te<S.mipmaps.length;te++)H.__webglFramebuffer[Q][te]=i.createFramebuffer()}else H.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)H.__webglFramebuffer[Q]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(le)for(let Q=0,te=$.length;Q<te;Q++){let ue=n.get($[Q]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Nt(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){let te=$[Q];H.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let ue=r.convert(te.format,te.colorSpace),Ie=r.convert(te.type),me=x(te.internalFormat,ue,Ie,te.normalized,te.colorSpace,L.isXRRenderTarget===!0),de=Tt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,me,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),he(i.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)ie(H.__webglFramebuffer[Q][te],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else ie(H.__webglFramebuffer[Q],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(S)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let Q=0,te=$.length;Q<te;Q++){let ue=$[Q],Ie=n.get(ue),me=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(me=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Ie.__webglTexture),he(me,ue),ie(H.__webglFramebuffer,L,ue,i.COLOR_ATTACHMENT0+Q,me,0),p(ue)&&y(me)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,K.__webglTexture),he(Q,S),S.mipmaps&&S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)ie(H.__webglFramebuffer[te],L,S,i.COLOR_ATTACHMENT0,Q,te);else ie(H.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,Q,0);p(S)&&y(Q),t.unbindTexture()}L.depthBuffer&&Ge(L)}function $e(L){let S=L.textures;for(let H=0,K=S.length;H<K;H++){let $=S[H];if(p($)){let oe=M(L),le=n.get($).__webglTexture;t.bindTexture(oe,le),y(oe),t.unbindTexture()}}}let _t=[],Lt=[];function dn(L){if(L.samples>0){if(Nt(L)===!1){let S=L.textures,H=L.width,K=L.height,$=i.COLOR_BUFFER_BIT,oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(L),Q=S.length>1;if(Q)for(let ue=0;ue<S.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let te=L.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ue]);let Ie=n.get(S[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,$,i.NEAREST),l===!0&&(_t.length=0,Lt.length=0,_t.push(i.COLOR_ATTACHMENT0+ue),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(_t.push(oe),Lt.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ue=0;ue<S.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,le.__webglColorRenderbuffer[ue]);let Ie=n.get(S[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Tt(L){return Math.min(s.maxSamples,L.samples)}function Nt(L){let S=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function G(L){let S=a.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function $t(L,S){let H=L.colorSpace,K=L.format,$=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==ln&&H!==Ti&&(Ye.getTransfer(H)===ut?(K!==Yt||$!==xn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",H)),S}function ft(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.getTextureUnits=I,this.setTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=V,this.setTextureCube=J,this.rebindTextures=Ke,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Jb(i,e){function t(n,s=Ti){let r,a=Ye.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===Yi)return i.UNSIGNED_SHORT;if(n===Po)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===Bt)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===Kl)return i.RGB;if(n===Yt)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===lr)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===hr)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===ca)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===ko||n===Uo||n===Oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zo||n===Bo||n===Go||n===Vo||n===Ho||n===la||n===Wo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zo||n===Bo)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vo)return r.COMPRESSED_R11_EAC;if(n===Ho)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===Wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qo||n===Xo||n===jo||n===Ko||n===Yo||n===Jo||n===Zo||n===$o||n===Qo||n===ec||n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===ac||n===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===lc||n===ha||n===hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$b=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xe({vertexShader:Zb,fragmentShader:$b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Kr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new xh,p={},y=t.getContextAttributes(),M=null,x=null,_=[],w=[],E=new Te,b=null,A=null,R=new Ot;R.viewport=new qe;let F=new Ot;F.viewport=new qe;let P=[R,F],N=new Eo,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=_[Y];return j===void 0&&(j=new Ks,_[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=_[Y];return j===void 0&&(j=new Ks,_[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=_[Y];return j===void 0&&(j=new Ks,_[Y]=j),j.getHandSpace()};function k(Y){let j=w.indexOf(Y.inputSource);if(j===-1)return;let re=_[j];re!==void 0&&(re.update(Y.inputSource,Y.frame,c||a),re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<_.length;Y++){let j=w[Y];j!==null&&(w[Y]=null,_[Y].disconnect(j))}I=null,D=null,m.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,x=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,xe=null,ie=null;y.depth&&(ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?Ji:ni,xe=y.stencil?cr:Xn);let Se={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Pt(d.textureWidth,d.textureHeight,{format:Yt,type:xn,depthTexture:new Dn(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Pt(f.framebufferWidth,f.framebufferHeight,{format:Yt,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Y){for(let j=0;j<Y.removed.length;j++){let re=Y.removed[j],xe=w.indexOf(re);xe>=0&&(w[xe]=null,_[xe].disconnect(re))}for(let j=0;j<Y.added.length;j++){let re=Y.added[j],xe=w.indexOf(re);if(xe===-1){for(let Se=0;Se<_.length;Se++)if(Se>=w.length){w.push(re),xe=Se;break}else if(w[Se]===null){w[Se]=re,xe=Se;break}if(xe===-1)break}let ie=_[xe];ie&&ie.connect(re)}}let z=new C,V=new C;function J(Y,j,re){z.setFromMatrixPosition(j.matrixWorld),V.setFromMatrixPosition(re.matrixWorld);let xe=z.distanceTo(V),ie=j.projectionMatrix.elements,Se=re.projectionMatrix.elements,dt=ie[14]/(ie[10]-1),Ge=ie[14]/(ie[10]+1),Ke=(ie[9]+1)/ie[5],Ze=(ie[9]-1)/ie[5],$e=(ie[8]-1)/ie[0],_t=(Se[8]+1)/Se[0],Lt=dt*$e,dn=dt*_t,Tt=xe/(-$e+_t),Nt=Tt*-$e;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Nt),Y.translateZ(Tt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ie[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let G=dt+Tt,$t=Ge+Tt,ft=Lt-Nt,L=dn+(xe-Nt),S=Ke*Ge/$t*G,H=Ze*Ge/$t*G;Y.projectionMatrix.makePerspective(ft,L,S,H,G,$t),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ce(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,re=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(re=m.depthFar)),N.near=F.near=R.near=j,N.far=F.far=R.far=re,(I!==N.near||D!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,D=N.far),N.layers.mask=Y.layers.mask|6,R.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let xe=Y.parent,ie=N.cameras;ce(N,xe);for(let Se=0;Se<ie.length;Se++)ce(ie[Se],xe);ie.length===2?J(N,R,F):N.projectionMatrix.copy(R.projectionMatrix),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),ae(Y,N,xe)};function ae(Y,j,re){re===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=us*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return p[Y]};let se=null;function he(Y,j){if(h=j.getViewerPose(c||a),g=j,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let xe=!1;re.length!==N.cameras.length&&(N.cameras.length=0,xe=!0);for(let Ge=0;Ge<re.length;Ge++){let Ke=re[Ge],Ze=null;if(f!==null)Ze=f.getViewport(Ke);else{let _t=u.getViewSubImage(d,Ke);Ze=_t.viewport,Ge===0&&(e.setRenderTargetTextures(x,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(x))}let $e=P[Ge];$e===void 0&&($e=new Ot,$e.layers.enable(Ge),$e.viewport=new qe,P[Ge]=$e),$e.matrix.fromArray(Ke.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Ke.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ge===0&&(N.matrix.copy($e.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),xe===!0&&N.cameras.push($e)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ge=u.getDepthInformation(re[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,s.renderState)}if(ie&&ie.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ge=0;Ge<re.length;Ge++){let Ke=re[Ge].camera;if(Ke){let Ze=p[Ke];Ze||(Ze=new Xr,p[Ke]=Ze);let $e=u.getCameraImage(Ke);Ze.sourceTexture=$e}}}}for(let re=0;re<_.length;re++){let xe=w[re],ie=_[re];xe!==null&&ie!==void 0&&ie.update(xe,j,c||a)}se&&se(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Fe=new Ff;Fe.setAnimationLoop(he),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}},Qb=new ye,Bf=new ze;Bf.set(-1,0,0,0,1,0,0,0,1);function ey(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,th(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Qb.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ty(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let w=_.program;n.uniformBlockBinding(x,w)}function c(x,_){let w=s[x.id];w===void 0&&(m(x),w=h(x),s[x.id]=w,x.addEventListener("dispose",y));let E=_.program;n.updateUBOMapping(x,E);let b=e.render.frame;r[x.id]!==b&&(d(x),r[x.id]=b)}function h(x){let _=u();x.__bindingPointIndex=_;let w=i.createBuffer(),E=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,w),w}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return Oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],w=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,A=w.length;b<A;b++){let R=w[b];if(Array.isArray(R))for(let F=0,P=R.length;F<P;F++)f(R[F],b,F,E);else f(R,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,_,w,E){if(v(x,_,w,E)===!0){let b=x.__offset,A=x.value;if(Array.isArray(A)){let R=0;for(let F=0;F<A.length;F++){let P=A[F],N=p(P);g(P,x.__data,R),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(R+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function g(x,_,w){typeof x=="number"||typeof x=="boolean"?_[0]=x:x.isMatrix3?(_[0]=x.elements[0],_[1]=x.elements[1],_[2]=x.elements[2],_[3]=0,_[4]=x.elements[3],_[5]=x.elements[4],_[6]=x.elements[5],_[7]=0,_[8]=x.elements[6],_[9]=x.elements[7],_[10]=x.elements[8],_[11]=0):ArrayBuffer.isView(x)?_.set(new x.constructor(x.buffer,x.byteOffset,_.length)):x.toArray(_,w)}function v(x,_,w,E){let b=x.value,A=_+"_"+w;if(E[A]===void 0)return typeof b=="number"||typeof b=="boolean"?E[A]=b:ArrayBuffer.isView(b)?E[A]=b.slice():E[A]=b.clone(),!0;{let R=E[A];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return E[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function m(x){let _=x.uniforms,w=0,E=16;for(let A=0,R=_.length;A<R;A++){let F=Array.isArray(_[A])?_[A]:[_[A]];for(let P=0,N=F.length;P<N;P++){let I=F[P],D=Array.isArray(I.value)?I.value:[I.value];for(let k=0,U=D.length;k<U;k++){let W=D[k],z=p(W),V=w%E,J=V%z.boundary,ce=V+J;w+=J,ce!==0&&E-ce<z.storage&&(w+=E-ce),I.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=z.storage}}}let b=w%E;return b>0&&(w+=E-b),x.__size=w,x.__cache={},this}function p(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",x),_}function y(x){let _=x.target;_.removeEventListener("dispose",y);let w=a.indexOf(_.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function M(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:M}}var ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function iy(){return oi===null&&(oi=new hn(ny,16,16,Zi,jn),oi.name="DFG_LUT",oi.minFilter=bt,oi.magFilter=bt,oi.wrapS=In,oi.wrapT=In,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var xc=class{constructor(e={}){let{canvas:t=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,m=new Set([hr,Fo,Do]),p=new Set([xn,Xn,Yi,cr,Io,Lo]),y=new Uint32Array(4),M=new Int32Array(4),x=new C,_=null,w=null,E=[],b=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,P=null,N=null,I=null,D=null;this._outputColorSpace=Et;let k=0,U=0,W=null,z=-1,V=null,J=new qe,ce=new qe,ae=null,se=new Ue(0),he=0,Fe=t.width,Y=t.height,j=1,re=null,xe=null,ie=new qe(0,0,Fe,Y),Se=new qe(0,0,Fe,Y),dt=!1,Ge=new Ln,Ke=!1,Ze=!1,$e=new ye,_t=new C,Lt=new qe,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Nt(){return W===null?j:1}let G=n;function $t(T,O){return t.getContext(T,O)}let ft,L,S,H,K,$,oe,le,Q,te,ue,Ie,me,de,Le,ke,Ve,B,fe,ee,pe,_e,ne;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",kn,!1),G===null){let O="webgl2";if(G=$t(O,T),G===null)throw $t(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(T){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",kn,!1),Oe("WebGLRenderer: "+T.message),T}function De(){ft=new hx(G),ft.init(),pe=new Jb(G,ft),L=new ex(G,ft,e,pe),S=new Kb(G,ft),L.reversedDepthBuffer&&d&&S.buffers.depth.setReversed(!0),N=G.createFramebuffer(),I=G.createFramebuffer(),D=G.createFramebuffer(),H=new fx(G),K=new Fb,$=new Yb(G,ft,S,K,L,pe,H),oe=new lx(R),le=new m0(G),_e=new $v(G,le),Q=new ux(G,le,H,_e),te=new mx(G,Q,le,_e,H),B=new px(G,L,$),Le=new tx(K),ue=new Db(R,oe,ft,L,_e,Le),Ie=new ey(R,K),me=new kb,de=new Vb(ft),Ve=new Zv(R,oe,S,te,g,l),ke=new jb(R,te,L),ne=new ty(G,H,L,S),fe=new Qv(G,ft,H),ee=new dx(G,ft,H),H.programs=ue.programs,R.capabilities=L,R.extensions=ft,R.properties=K,R.renderLists=me,R.shadowMap=ke,R.state=S,R.info=H}v!==xn&&(A=new vx(v,t.width,t.height,o,s,r));let Re=new bh(R,G);this.xr=Re,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(T){T!==void 0&&(j=T,this.setSize(Fe,Y,!1))},this.getSize=function(T){return T.set(Fe,Y)},this.setSize=function(T,O,Z=!0){if(Re.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=T,Y=O,t.width=Math.floor(T*j),t.height=Math.floor(O*j),Z===!0&&(t.style.width=T+"px",t.style.height=O+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Fe*j,Y*j).floor()},this.setDrawingBufferSize=function(T,O,Z){Fe=T,Y=O,j=Z,t.width=Math.floor(T*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===xn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(ie)},this.setViewport=function(T,O,Z,q){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,O,Z,q),S.viewport(J.copy(ie).multiplyScalar(j).round())},this.getScissor=function(T){return T.copy(Se)},this.setScissor=function(T,O,Z,q){T.isVector4?Se.set(T.x,T.y,T.z,T.w):Se.set(T,O,Z,q),S.scissor(ce.copy(Se).multiplyScalar(j).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){S.setScissorTest(dt=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){xe=T},this.getClearColor=function(T){return T.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Z=!0){let q=0;if(T){let X=!1;if(W!==null){let be=W.texture.format;X=m.has(be)}if(X){let be=W.texture.type,Me=p.has(be),ve=Ve.getClearColor(),Ae=Ve.getClearAlpha(),Ce=ve.r,We=ve.g,tt=ve.b;Me?(y[0]=Ce,y[1]=We,y[2]=tt,y[3]=Ae,G.clearBufferuiv(G.COLOR,0,y)):(M[0]=Ce,M[1]=We,M[2]=tt,M[3]=Ae,G.clearBufferiv(G.COLOR,0,M))}else q|=G.COLOR_BUFFER_BIT}O&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",kn,!1),Ve.dispose(),me.dispose(),de.dispose(),K.dispose(),oe.dispose(),te.dispose(),_e.dispose(),ne.dispose(),ue.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Pu),Re.removeEventListener("sessionend",Iu),is.stop()};function wt(T){T.preventDefault(),Nr("WebGLRenderer: Context Lost."),F=!0}function lt(){Nr("WebGLRenderer: Context Restored."),F=!1;let T=H.autoReset,O=ke.enabled,Z=ke.autoUpdate,q=ke.needsUpdate,X=ke.type;De(),H.autoReset=T,ke.enabled=O,ke.autoUpdate=Z,ke.needsUpdate=q,ke.type=X}function kn(T){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $n(T){let O=T.target;O.removeEventListener("dispose",$n),sg(O)}function sg(T){rg(T),K.remove(T)}function rg(T){let O=K.get(T).programs;O!==void 0&&(O.forEach(function(Z){ue.releaseProgram(Z)}),T.isShaderMaterial&&ue.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Z,q,X,be){O===null&&(O=dn);let Me=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=cg(T,O,Z,q,X);S.setMaterial(q,Me);let Ae=Z.index,Ce=1;if(q.wireframe===!0){if(Ae=Q.getWireframeAttribute(Z),Ae===void 0)return;Ce=2}let We=Z.drawRange,tt=Z.attributes.position,Ee=We.start*Ce,ht=(We.start+We.count)*Ce;be!==null&&(Ee=Math.max(Ee,be.start*Ce),ht=Math.min(ht,(be.start+be.count)*Ce)),Ae!==null?(Ee=Math.max(Ee,0),ht=Math.min(ht,Ae.count)):tt!=null&&(Ee=Math.max(Ee,0),ht=Math.min(ht,tt.count));let kt=ht-Ee;if(kt<0||kt===1/0)return;_e.setup(X,q,ve,Z,Ae);let At,vt=fe;if(Ae!==null&&(At=le.get(Ae),vt=ee,vt.setIndex(At)),X.isMesh)q.wireframe===!0?(S.setLineWidth(q.wireframeLinewidth*Nt()),vt.setMode(G.LINES)):vt.setMode(G.TRIANGLES);else if(X.isLine){let Qt=q.linewidth;Qt===void 0&&(Qt=1),S.setLineWidth(Qt*Nt()),X.isLineSegments?vt.setMode(G.LINES):X.isLineLoop?vt.setMode(G.LINE_LOOP):vt.setMode(G.LINE_STRIP)}else X.isPoints?vt.setMode(G.POINTS):X.isSprite&&vt.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))vt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Qt=X._multiDrawStarts,we=X._multiDrawCounts,an=X._multiDrawCount,rt=Ae?le.get(Ae).bytesPerElement:1,Cn=K.get(q).currentProgram.getUniforms();for(let Qn=0;Qn<an;Qn++)Cn.setValue(G,"_gl_DrawID",Qn),vt.render(Qt[Qn]/rt,we[Qn])}else if(X.isInstancedMesh)vt.renderInstances(Ee,kt,X.count);else if(Z.isInstancedBufferGeometry){let Qt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,we=Math.min(Z.instanceCount,Qt);vt.renderInstances(Ee,kt,we)}else vt.render(Ee,kt)};function Cu(T,O,Z,q){P!==null&&T.isNodeMaterial&&P.setObject(q,T),Ke===!0&&Le.setState(T,Z,!1),T.transparent===!0&&T.side===ot&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,Ea(T,O,q),T.side=ri,T.needsUpdate=!0,Ea(T,O,q),T.side=ot):Ea(T,O,q)}this.compile=function(T,O,Z=null){Z===null&&(Z=T),P!==null&&P.renderStart(T,O,Z),w=de.get(Z),w.init(O),b.push(w),Z.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),T!==Z&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),Ze=this.localClippingEnabled,Ke=Le.init(this.clippingPlanes,Ze),Ke===!0&&Le.setGlobalState(this.clippingPlanes,O),P!==null&&ke.render(w.state.shadowsArray,Z,O);let q=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let be=X.material;if(be)if(Array.isArray(be))for(let Me=0;Me<be.length;Me++){let ve=be[Me];Cu(ve,Z,O,X),q.add(ve)}else Cu(be,Z,O,X),q.add(be)}),w=b.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(T,O,Z=null){let q=this.compile(T,O,Z);return new Promise(X=>{function be(){if(q.forEach(function(Me){let Ae=K.get(Me).currentProgram;(Ae===void 0||Ae.isReady())&&q.delete(Me)}),q.size===0){X(T);return}setTimeout(be,10)}ft.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Gc=null;function ag(T){Gc&&Gc(T)}function Pu(){is.stop()}function Iu(){is.start()}let is=new Ff;is.setAnimationLoop(ag),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(T){Gc=T,Re.setAnimationLoop(T),T===null?is.stop():is.start()},Re.addEventListener("sessionstart",Pu),Re.addEventListener("sessionend",Iu),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;P!==null&&P.renderStart(T,O);let Z=Re.enabled===!0&&Re.isPresenting===!0,q=A!==null&&(W===null||Z)&&A.begin(R,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(O),O=Re.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,W),w=de.get(T,b.length),w.init(O),w.state.textureUnits=$.getTextureUnits(),b.push(w),$e.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ge.setFromProjectionMatrix($e,Gn,O.reversedDepth),Ze=this.localClippingEnabled,Ke=Le.init(this.clippingPlanes,Ze),_=me.get(T,E.length),_.init(),E.push(_),Re.enabled===!0&&Re.isPresenting===!0){let Me=R.xr.getDepthSensingMesh();Me!==null&&Vc(Me,O,-1/0,R.sortObjects)}Vc(T,O,0,R.sortObjects),_.finish(),P!==null&&P.updateLights(w.state.lightsArray),R.sortObjects===!0&&_.sort(re,xe),Tt=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Tt&&Ve.addToRenderList(_,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ke===!0&&Le.beginShadows();let X=w.state.shadowsArray;if(ke.render(X,T,O),Ke===!0&&Le.endShadows(),(q&&A.hasRenderPass())===!1){let Me=_.opaque,ve=_.transmissive;if(w.setupLights(),O.isArrayCamera){let Ae=O.cameras;if(ve.length>0)for(let Ce=0,We=Ae.length;Ce<We;Ce++){let tt=Ae[Ce];Du(Me,ve,T,tt)}Tt&&Ve.render(T);for(let Ce=0,We=Ae.length;Ce<We;Ce++){let tt=Ae[Ce];Lu(_,T,tt,tt.viewport)}}else ve.length>0&&Du(Me,ve,T,O),Tt&&Ve.render(T),Lu(_,T,O)}W!==null&&U===0&&($.updateMultisampleRenderTarget(W),$.updateRenderTargetMipmap(W)),q&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),_e.resetDefaultState(),z=-1,V=null,b.pop(),b.length>0?(w=b[b.length-1],$.setTextureUnits(w.state.textureUnits),Ke===!0&&Le.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?_=E[E.length-1]:_=null,P!==null&&P.renderEnd()};function Vc(T,O,Z,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLightProbeGrid)w.pushLightProbeGrid(T);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(Ge)){q&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4($e);let Me=te.update(T),ve=T.material;ve.visible&&_.push(T,Me,ve,Z,Lt.z,null,O)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(Ge))){let Me=te.update(T),ve=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Lt.copy(Me.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4($e)),Array.isArray(ve)){let Ae=Me.groups;for(let Ce=0,We=Ae.length;Ce<We;Ce++){let tt=Ae[Ce],Ee=ve[tt.materialIndex];Ee&&Ee.visible&&_.push(T,Me,Ee,Z,Lt.z,tt,O)}}else ve.visible&&_.push(T,Me,ve,Z,Lt.z,null,O)}}let be=T.children;for(let Me=0,ve=be.length;Me<ve;Me++)Vc(be[Me],O,Z,q)}function Lu(T,O,Z,q){let{opaque:X,transmissive:be,transparent:Me}=T;w.setupLightsView(Z),Ke===!0&&Le.setGlobalState(R.clippingPlanes,Z),q&&S.viewport(J.copy(q)),X.length>0&&Aa(X,O,Z),be.length>0&&Aa(be,O,Z),Me.length>0&&Aa(Me,O,Z),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Du(T,O,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ee=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Pt(1,1,{generateMipmaps:!0,type:Ee?jn:xn,minFilter:An,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let be=w.state.transmissionRenderTarget[q.id],Me=q.viewport||J;be.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(se),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),Tt&&Ve.render(Z);let We=R.toneMapping;R.toneMapping=qn;let tt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),Ke===!0&&Le.setGlobalState(R.clippingPlanes,q),Aa(T,Z,q),$.updateMultisampleRenderTarget(be),$.updateRenderTargetMipmap(be),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let ht=0,kt=O.length;ht<kt;ht++){let At=O[ht],{object:vt,geometry:Qt,material:we,group:an}=At;if(we.side===ot&&vt.layers.test(q.layers)){let rt=we.side;we.side=Kt,we.needsUpdate=!0,Fu(vt,Z,q,Qt,we,an),we.side=rt,we.needsUpdate=!0,Ee=!0}}Ee===!0&&($.updateMultisampleRenderTarget(be),$.updateRenderTargetMipmap(be))}R.setRenderTarget(ve,Ae,Ce),R.setClearColor(se,he),tt!==void 0&&(q.viewport=tt),R.toneMapping=We}function Aa(T,O,Z){let q=O.isScene===!0?O.overrideMaterial:null;for(let X=0,be=T.length;X<be;X++){let Me=T[X],{object:ve,geometry:Ae,group:Ce}=Me,We=Me.material;We.allowOverride===!0&&q!==null&&(We=q),ve.layers.test(Z.layers)&&Fu(ve,O,Z,Ae,We,Ce)}}function Fu(T,O,Z,q,X,be){P!==null&&X.isNodeMaterial&&P.setObject(T,X),T.onBeforeRender(R,O,Z,q,X,be),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(R,O,Z,q,T,be),X.transparent===!0&&X.side===ot&&X.forceSinglePass===!1?(X.side=Kt,X.needsUpdate=!0,R.renderBufferDirect(Z,O,q,X,T,be),X.side=ri,X.needsUpdate=!0,R.renderBufferDirect(Z,O,q,X,T,be),X.side=ot):R.renderBufferDirect(Z,O,q,X,T,be),T.onAfterRender(R,O,Z,q,X,be)}function Ea(T,O,Z){O.isScene!==!0&&(O=dn);let q=K.get(T),X=w.state.lights,be=w.state.shadowsArray,Me=X.state.version,ve=ue.getParameters(T,X.state,be,O,Z,w.state.lightProbeGridArray),Ae=ue.getProgramCacheKey(ve),Ce=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let We=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=oe.get(T.envMap||q.environment,We),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ce===void 0&&(T.addEventListener("dispose",$n),Ce=new Map,q.programs=Ce);let tt=Ce.get(Ae);if(tt!==void 0){if(q.currentProgram===tt&&q.lightsStateVersion===Me)return ku(T,ve),tt}else ve.uniforms=ue.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,Z,ve),T.onBeforeCompile(ve,R),tt=ue.acquireProgram(ve,Ae),Ce.set(Ae,tt),q.uniforms=ve.uniforms;let Ee=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ee.clippingPlanes=Le.uniform),ku(T,ve),q.needsLights=hg(T),q.lightsStateVersion=Me,q.needsLights&&(Ee.ambientLightColor.value=X.state.ambient,Ee.lightProbe.value=X.state.probe,Ee.sunLights.value=X.state.sun,Ee.sunLightShadows.value=X.state.sunShadow,Ee.directionalLights.value=X.state.directional,Ee.directionalLightShadows.value=X.state.directionalShadow,Ee.spotLights.value=X.state.spot,Ee.spotLightShadows.value=X.state.spotShadow,Ee.rectAreaLights.value=X.state.rectArea,Ee.ltc_1.value=X.state.rectAreaLTC1,Ee.ltc_2.value=X.state.rectAreaLTC2,Ee.pointLights.value=X.state.point,Ee.pointLightShadows.value=X.state.pointShadow,Ee.hemisphereLights.value=X.state.hemi,Ee.sunShadowMatrix.value=X.state.sunShadowMatrix,Ee.sunShadowCascade.value=X.state.sunShadowCascade,Ee.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ee.spotLightMatrix.value=X.state.spotLightMatrix,Ee.spotLightMap.value=X.state.spotLightMap,Ee.pointShadowMatrix.value=X.state.pointShadowMatrix),q.lightProbeGrid=w.state.lightProbeGridArray.length>0,q.currentProgram=tt,q.uniformsList=null,tt}function Nu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=pr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function ku(T,O){let Z=K.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function og(T,O){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;x.setFromMatrixPosition(O.matrixWorld);for(let Z=0,q=T.length;Z<q;Z++){let X=T[Z];if(X.texture!==null&&X.boundingBox.containsPoint(x))return X}return null}function cg(T,O,Z,q,X){O.isScene!==!0&&(O=dn),$.resetTextureUnits();let be=O.fog,Me=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,ve=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ye.workingColorSpace,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ce=oe.get(q.envMap||Me,Ae),We=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,tt=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ee=!!Z.morphAttributes.position,ht=!!Z.morphAttributes.normal,kt=!!Z.morphAttributes.color,At=qn;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(At=R.toneMapping);let vt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Qt=vt!==void 0?vt.length:0,we=K.get(q),an=w.state.lights;if(Ke===!0&&(Ze===!0||T!==V)){let Mt=T===V&&q.id===z;Le.setState(q,T,Mt)}let rt=!1;q.version===we.__version?(we.needsLights&&we.lightsStateVersion!==an.state.version||we.outputColorSpace!==ve||X.isBatchedMesh&&we.batching===!1||!X.isBatchedMesh&&we.batching===!0||X.isBatchedMesh&&we.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&we.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&we.instancing===!1||!X.isInstancedMesh&&we.instancing===!0||X.isSkinnedMesh&&we.skinning===!1||!X.isSkinnedMesh&&we.skinning===!0||X.isInstancedMesh&&we.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&we.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&we.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&we.instancingMorph===!1&&X.morphTexture!==null||we.envMap!==Ce||q.fog===!0&&we.fog!==be||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Le.numPlanes||we.numIntersection!==Le.numIntersection)||we.vertexAlphas!==We||we.vertexTangents!==tt||we.morphTargets!==Ee||we.morphNormals!==ht||we.morphColors!==kt||we.toneMapping!==At||we.morphTargetsCount!==Qt||!!we.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(rt=!0):(rt=!0,we.__version=q.version);let Cn=we.currentProgram;rt===!0&&(Cn=Ea(q,O,X),P&&q.isNodeMaterial&&P.onUpdateProgram(q,Cn,we));let Qn=!1,Li=!1,As=!1,gt=Cn.getUniforms(),Dt=we.uniforms;if(S.useProgram(Cn.program)&&(Qn=!0,Li=!0,As=!0),q.id!==z&&(z=q.id,Li=!0),we.needsLights){let Mt=og(w.state.lightProbeGridArray,X);we.lightProbeGrid!==Mt&&(we.lightProbeGrid=Mt,Li=!0)}if(Qn||V!==T){S.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(G,"projectionMatrix",T.projectionMatrix),gt.setValue(G,"viewMatrix",T.matrixWorldInverse);let Fi=gt.map.cameraPosition;Fi!==void 0&&Fi.setValue(G,_t.setFromMatrixPosition(T.matrixWorld)),L.logarithmicDepthBuffer&&gt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&gt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),V!==T&&(V=T,Li=!0,As=!0)}if(we.needsLights&&(an.state.sunShadowMap.length>0&&gt.setValue(G,"sunShadowMap",an.state.sunShadowMap,$),an.state.directionalShadowMap.length>0&&gt.setValue(G,"directionalShadowMap",an.state.directionalShadowMap,$),an.state.spotShadowMap.length>0&&gt.setValue(G,"spotShadowMap",an.state.spotShadowMap,$),an.state.pointShadowMap.length>0&&gt.setValue(G,"pointShadowMap",an.state.pointShadowMap,$)),X.isSkinnedMesh){gt.setOptional(G,X,"bindMatrix"),gt.setOptional(G,X,"bindMatrixInverse");let Mt=X.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),gt.setValue(G,"boneTexture",Mt.boneTexture,$))}X.isBatchedMesh&&(gt.setOptional(G,X,"batchingTexture"),gt.setValue(G,"batchingTexture",X._matricesTexture,$),gt.setOptional(G,X,"batchingIdTexture"),gt.setValue(G,"batchingIdTexture",X._indirectTexture,$),gt.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&gt.setValue(G,"batchingColorTexture",X._colorsTexture,$));let Di=Z.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&B.update(X,Z,Cn),(Li||we.receiveShadow!==X.receiveShadow)&&(we.receiveShadow=X.receiveShadow,gt.setValue(G,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Dt.envMapIntensity.value=O.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=iy()),Li){if(gt.setValue(G,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&lg(Dt,As),be&&q.fog===!0&&Ie.refreshFogUniforms(Dt,be),Ie.refreshMaterialUniforms(Dt,q,j,Y,w.state.transmissionRenderTarget[T.id]),we.needsLights&&we.lightProbeGrid){let Mt=we.lightProbeGrid;Dt.probesSH.value=Mt.texture,Dt.probesMin.value.copy(Mt.boundingBox.min),Dt.probesMax.value.copy(Mt.boundingBox.max),Dt.probesResolution.value.copy(Mt.resolution)}pr.upload(G,Nu(we),Dt,$)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(pr.upload(G,Nu(we),Dt,$),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&gt.setValue(G,"center",X.center),gt.setValue(G,"modelViewMatrix",X.modelViewMatrix),gt.setValue(G,"normalMatrix",X.normalMatrix),gt.setValue(G,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let Mt=q.uniformsGroups;for(let Fi=0,Es=Mt.length;Fi<Es;Fi++){let Ou=Mt[Fi];ne.update(Ou,Cn),ne.bind(Ou,Cn)}}return Cn}function lg(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function hg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,O,Z){let q=K.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),K.get(T.texture).__webglTexture=O,K.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Z=K.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Z=0){W=T,k=O,U=Z;let q=null,X=!1,be=!1;if(T){let ve=K.get(T);if(ve.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(G.FRAMEBUFFER,ve.__webglFramebuffer),J.copy(T.viewport),ce.copy(T.scissor),ae=T.scissorTest,S.viewport(J),S.scissor(ce),S.setScissorTest(ae),z=-1;return}else if(ve.__webglFramebuffer===void 0)$.setupRenderTarget(T);else if(ve.__hasExternalTextures)$.rebindTextures(T,K.get(T.texture).__webglTexture,K.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(ve.__boundDepthTexture!==We){if(We!==null&&K.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(T)}}let Ae=T.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(be=!0);let Ce=K.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ce[O])?q=Ce[O][Z]:q=Ce[O],X=!0):T.samples>0&&$.useMultisampledRTT(T)===!1?q=K.get(T).__webglMultisampledFramebuffer:Array.isArray(Ce)?q=Ce[Z]:q=Ce,J.copy(T.viewport),ce.copy(T.scissor),ae=T.scissorTest}else J.copy(ie).multiplyScalar(j).floor(),ce.copy(Se).multiplyScalar(j).floor(),ae=dt;if(Z!==0&&(q=N),S.bindFramebuffer(G.FRAMEBUFFER,q)&&S.drawBuffers(T,q),S.viewport(J),S.scissor(ce),S.setScissorTest(ae),X){let ve=K.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,Z)}else if(be){let ve=O;for(let Ae=0;Ae<T.textures.length;Ae++){let Ce=K.get(T.textures[Ae]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ae,Ce.__webglTexture,Z,ve)}}else if(T!==null&&Z!==0){let ve=K.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ve.__webglTexture,Z)}z=-1};function Uu(T){let O=K.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=L.textureFormatReadable(T.format),O.__typeReadable=L.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Z,q,X,be,Me,ve=0){if(!(T&&T.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=K.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae){S.bindFramebuffer(G.FRAMEBUFFER,Ae);try{let Ce=T.textures[ve],We=Ce.format,tt=Ce.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ve);let Ee=Uu(Ce);if(Ee.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&Z>=0&&Z<=T.height-X&&G.readPixels(O,Z,q,X,pe.convert(We),pe.convert(tt),be)}finally{let Ce=W!==null?K.get(W).__webglFramebuffer:null;S.bindFramebuffer(G.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,q,X,be,Me,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=K.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae)if(O>=0&&O<=T.width-q&&Z>=0&&Z<=T.height-X){S.bindFramebuffer(G.FRAMEBUFFER,Ae);let Ce=T.textures[ve],We=Ce.format,tt=Ce.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ve);let Ee=Uu(Ce);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ht),G.bufferData(G.PIXEL_PACK_BUFFER,be.byteLength,G.STREAM_READ),G.readPixels(O,Z,q,X,pe.convert(We),pe.convert(tt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let kt=W!==null?K.get(W).__webglFramebuffer:null;S.bindFramebuffer(G.FRAMEBUFFER,kt);let At=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await of(G,At,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ht),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,be),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ht),G.deleteSync(At),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Z=0){let q=Math.pow(2,-Z),X=Math.floor(T.image.width*q),be=Math.floor(T.image.height*q),Me=O!==null?O.x:0,ve=O!==null?O.y:0;$.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Me,ve,X,be),S.unbindTexture()},this.copyTextureToTexture=function(T,O,Z=null,q=null,X=0,be=0){let Me,ve,Ae,Ce,We,tt,Ee,ht,kt,At=T.isCompressedTexture?T.mipmaps[be]:T.image;if(Z!==null)Me=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Ce=Z.min.x,We=Z.min.y,tt=Z.isBox3?Z.min.z:0;else{let Dt=Math.pow(2,-X);Me=Math.floor(At.width*Dt),ve=Math.floor(At.height*Dt),T.isDataArrayTexture?Ae=At.depth:T.isData3DTexture?Ae=Math.floor(At.depth*Dt):Ae=1,Ce=0,We=0,tt=0}q!==null?(Ee=q.x,ht=q.y,kt=q.z):(Ee=0,ht=0,kt=0);let vt=pe.convert(O.format),Qt=pe.convert(O.type),we;O.isData3DTexture?($.setTexture3D(O,0),we=G.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?($.setTexture2DArray(O,0),we=G.TEXTURE_2D_ARRAY):($.setTexture2D(O,0),we=G.TEXTURE_2D),S.activeTexture(G.TEXTURE0),S.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,O.flipY),S.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),S.pixelStorei(G.UNPACK_ALIGNMENT,O.unpackAlignment);let an=S.getParameter(G.UNPACK_ROW_LENGTH),rt=S.getParameter(G.UNPACK_IMAGE_HEIGHT),Cn=S.getParameter(G.UNPACK_SKIP_PIXELS),Qn=S.getParameter(G.UNPACK_SKIP_ROWS),Li=S.getParameter(G.UNPACK_SKIP_IMAGES);S.pixelStorei(G.UNPACK_ROW_LENGTH,At.width),S.pixelStorei(G.UNPACK_IMAGE_HEIGHT,At.height),S.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),S.pixelStorei(G.UNPACK_SKIP_ROWS,We),S.pixelStorei(G.UNPACK_SKIP_IMAGES,tt);let As=T.isDataArrayTexture||T.isData3DTexture,gt=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Dt=K.get(T),Di=K.get(O),Mt=K.get(Dt.__renderTarget),Fi=K.get(Di.__renderTarget);S.bindFramebuffer(G.READ_FRAMEBUFFER,Mt.__webglFramebuffer),S.bindFramebuffer(G.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Es=0;Es<Ae;Es++)As&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,K.get(T).__webglTexture,X,tt+Es),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,K.get(O).__webglTexture,be,kt+Es)),G.blitFramebuffer(Ce,We,Me,ve,Ee,ht,Me,ve,G.DEPTH_BUFFER_BIT,G.NEAREST);S.bindFramebuffer(G.READ_FRAMEBUFFER,null),S.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||K.has(T)){let Dt=K.get(T),Di=K.get(O);S.bindFramebuffer(G.READ_FRAMEBUFFER,I),S.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let Mt=0;Mt<Ae;Mt++)As?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.__webglTexture,X,tt+Mt):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Dt.__webglTexture,X),gt?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Di.__webglTexture,be,kt+Mt):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Di.__webglTexture,be),X!==0?G.blitFramebuffer(Ce,We,Me,ve,Ee,ht,Me,ve,G.COLOR_BUFFER_BIT,G.NEAREST):gt?G.copyTexSubImage3D(we,be,Ee,ht,kt+Mt,Ce,We,Me,ve):G.copyTexSubImage2D(we,be,Ee,ht,Ce,We,Me,ve);S.bindFramebuffer(G.READ_FRAMEBUFFER,null),S.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else gt?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(we,be,Ee,ht,kt,Me,ve,Ae,vt,Qt,At.data):O.isCompressedArrayTexture?G.compressedTexSubImage3D(we,be,Ee,ht,kt,Me,ve,Ae,vt,At.data):G.texSubImage3D(we,be,Ee,ht,kt,Me,ve,Ae,vt,Qt,At):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,be,Ee,ht,Me,ve,vt,Qt,At.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,be,Ee,ht,At.width,At.height,vt,At.data):G.texSubImage2D(G.TEXTURE_2D,be,Ee,ht,Me,ve,vt,Qt,At);S.pixelStorei(G.UNPACK_ROW_LENGTH,an),S.pixelStorei(G.UNPACK_IMAGE_HEIGHT,rt),S.pixelStorei(G.UNPACK_SKIP_PIXELS,Cn),S.pixelStorei(G.UNPACK_SKIP_ROWS,Qn),S.pixelStorei(G.UNPACK_SKIP_IMAGES,Li),be===0&&O.generateMipmaps&&G.generateMipmap(we),S.unbindTexture()},this.initRenderTarget=function(T){K.get(T).__webglFramebuffer===void 0&&$.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$.setTextureCube(T,0):T.isData3DTexture?$.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$.setTexture2DArray(T,0):$.setTexture2D(T,0),S.unbindTexture()},this.resetState=function(){k=0,U=0,W=null,S.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var Gf={type:"change"},_h={type:"start"},Hf={type:"end"},_c=new yi,Vf=new Mn,sy=Math.cos(70*ct.DEG2RAD),Ht=new C,bn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yh=1e-6,wc=class extends na{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Qe,this._lastTargetPosition=new C,this._quat=new Qe().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sr,this._sphericalDelta=new sr,this._scale=1,this._panOffset=new C,this._rotateStart=new Te,this._rotateEnd=new Te,this._rotateDelta=new Te,this._panStart=new Te,this._panEnd=new Te,this._panDelta=new Te,this._dollyStart=new Te,this._dollyEnd=new Te,this._dollyDelta=new Te,this._dollyDirection=new C,this._mouse=new Te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ay.bind(this),this._onPointerDown=ry.bind(this),this._onPointerUp=oy.bind(this),this._onContextMenu=py.bind(this),this._onMouseWheel=hy.bind(this),this._onKeyDown=uy.bind(this),this._onTouchStart=dy.bind(this),this._onTouchMove=fy.bind(this),this._onMouseDown=cy.bind(this),this._onMouseMove=ly.bind(this),this._interceptControlDown=my.bind(this),this._interceptControlUp=gy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gf),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Ht.copy(t).sub(this.target),Ht.applyQuaternion(this._quat),this._spherical.setFromVector3(Ht),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=bn:n>Math.PI&&(n-=bn),s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ht.setFromSpherical(this._spherical),Ht.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ht),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ht.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ht.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(_c.origin.copy(this.object.position),_c.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_c.direction))<sy?this.object.lookAt(this.target):(Vf.setFromNormalAndCoplanarPoint(this.object.up,this.target),_c.intersectPlane(Vf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yh||this._lastTargetPosition.distanceToSquared(this.target)>yh?(this.dispatchEvent(Gf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?bn/60*this.autoRotateSpeed*e:bn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ht.setFromMatrixColumn(t,0),Ht.multiplyScalar(-e),this._panOffset.add(Ht)}_panUp(e,t){this.screenSpacePanning===!0?Ht.setFromMatrixColumn(t,1):(Ht.setFromMatrixColumn(t,0),Ht.crossVectors(this.object.up,Ht)),Ht.multiplyScalar(e),this._panOffset.add(Ht)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ht.copy(s).sub(this.target);let r=Ht.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ry(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ay(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function oy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hf),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function cy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case Xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case Xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(_h)}function ly(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function hy(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(_h),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hf))}function uy(i){this.enabled!==!1&&this._handleKeyDown(i)}function dy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(_h)}function fy(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function py(i){this.enabled!==!1&&i.preventDefault()}function my(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new at,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Wf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let g=Wf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Wf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new st(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function wh(i,e){if(e===Yl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ur||e===ua){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ur)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Xf(i){let e=new Map,t=new Map,n=i.clone();return jf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function jf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)jf(i.children[n],e.children[n],t)}var ga=class extends si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Mc(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Mc(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ai.extractUrlBase(e);a=Ai.resolveURL(c,this.path)}else a=Ai.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new tr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$f){try{a[et.KHR_BINARY_GLTF]=new Hh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Jh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new Th;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new Wh(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new qh;break;case et.KHR_MESH_QUANTIZATION:a[u]=new Xh;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function vy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ft(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eh=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ln);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ea(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Qr(h),c.distance=u;break;case"spot":c=new $r(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Th=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Sn}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ln),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}},Rh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ch=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(r,r)}return Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ih=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Et)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],ln),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},kh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],ln),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Et)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Bh=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Gh=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Mc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Vh=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Fn.TRIANGLES&&c.mode!==Fn.TRIANGLE_STRIP&&c.mode!==Fn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let v=new ye,m=new C,p=new Qe,y=new C(1,1,1),M=new ds(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,v.compose(m,p,y));let x=null;for(let _ in l)if(_==="_COLOR_0"){let w=l[_];M.instanceColor=new nn(w.array,w.itemSize,w.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(x===null){let E=M.geometry;x=new at,x.name=E.name;for(let b in E.attributes)x.setAttribute(b,E.attributes[b]);for(let b in E.morphAttributes)x.morphAttributes[b]=E.morphAttributes[b];E.index!==null&&x.setIndex(E.index),x.morphTargetsRelative=E.morphTargetsRelative;for(let b of E.groups)x.addGroup(b.start,b.count,b.materialIndex);E.boundingBox!==null&&(x.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(x.boundingSphere=E.boundingSphere.clone()),x.drawRange.start=E.drawRange.start,x.drawRange.count=E.drawRange.count,x.userData=Object.assign({},E.userData),M.geometry=x}let w=l[_];x.setAttribute(_,new nn(w.array,w.itemSize,w.normalized))}Rt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},$f="glTF",ma=12,Kf={JSON:1313821514,BIN:5130562},Hh=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$f)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ma,r=new DataView(e,ma),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Kf.JSON){let c=new Uint8Array(e,ma+a,o);this.content=n.decode(c)}else if(l===Kf.BIN){let c=ma+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Kh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Kh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=gr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(f)},o,c,ln,d)})})}},qh=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Xh=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},Sc=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,v=g-c,m=-2*f+3*d,p=f-d,y=1-m,M=p-d+u;for(let x=0;x!==o;x++){let _=a[v+x+o],w=a[v+x+l]*h,E=a[g+x+o],b=a[g+x]*h;r[x]=y*_+M*w+m*E+p*b}return r}},xy=new Qe,jh=class extends Sc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return xy.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yf={9728:St,9729:bt,9984:Co,9985:or,9986:xs,9987:An},Jf={33071:In,33648:Vi,10497:fn},Mh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},by={CUBICSPLINE:void 0,LINEAR:hs,STEP:ls},Sh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ps({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),i.DefaultMaterial}function _s(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function li(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _y(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function wy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function My(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ah(t.attributes):e=i.indices+":"+Ah(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ah(i.targets[n]);return e}function Ah(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Yh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Sy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ay=new ye,Jh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new ms(this.options.manager):this.textureLoader=new ta(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new tr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return _s(r,o,s),li(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ai.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Mh[s.type],o=gr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new st(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Mh[s.type],c=gr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(y);M||(v=new c(o,p*f,s.count*f/h),M=new Ys(v,f/h),t.cache.add(y,M)),m=new Js(M,l,d%f/h,g)}else o===null?v=new c(s.count*l):v=new c(o,d,s.count*l),m=new st(v,l,g);if(s.sparse!==void 0){let p=Mh.SCALAR,y=gr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,_=new y(a[1],M,s.sparse.count*p),w=new c(a[2],x,s.sparse.count*l);o!==null&&(m=new st(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,b=_.length;E<b;E++){let A=_[E];if(m.setX(A,w[E*l]),l>=2&&m.setY(A,w[E*l+1]),l>=3&&m.setZ(A,w[E*l+2]),l>=4&&m.setW(A,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Yf[d.magFilter]||bt,h.minFilter=Yf[d.minFilter]||An,h.wrapS=Jf[d.wrapS]||fn,h.wrapT=Jf[d.wrapT]||fn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==St&&h.minFilter!==bt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let m=new zt(v);m.needsUpdate=!0,d(m)}),t.load(Ai.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),li(u,a),u.userData.mimeType=a.mimeType||Sy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Qs,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new $s,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ps}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let u=s[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ln),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Et)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ot);let h=r.alphaMode||Sh.OPAQUE;if(h===Sh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Sh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Sn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Sn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Sn){let u=r.emissiveFactor;o.emissive=new Ue().setRGB(u[0],u[1],u[2],ln)}return r.emissiveTexture!==void 0&&a!==Sn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),li(u,r),t.associations.set(u,{materials:e}),r.extensions&&_s(s,u,r),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Zf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=My(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Zf(new at,c,t),c.mode===Fn.TRIANGLE_STRIP?d=d.then(f=>wh(f,ua)):c.mode===Fn.TRIANGLE_FAN&&(d=d.then(f=>wh(f,ur))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?yy(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=a[f],p,y=c[f];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,x=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&x?new Br(v,y):new it(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Fn.LINES)p=new Vr(v,y);else if(m.mode===Fn.LINE_STRIP)p=new fs(v,y);else if(m.mode===Fn.LINE_LOOP)p=new Hr(v,y);else if(m.mode===Fn.POINTS)p=new Wr(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&wy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),li(p,r),m.extensions&&_s(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&_s(s,u[0],r),u[0];let d=new cn;r.extensions&&_s(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(ct.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new vn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),li(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new ye;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Gr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let M=0,x=d.length;M<x;M++){let _=d[M],w=f[M],E=g[M],b=v[M],A=m[M];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let R=n._createAnimationTracks(_,w,E,b,A);if(R)for(let F=0;F<R.length;F++)p.push(R[F])}let y=new Jr(r,void 0,p);return li(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ay)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new C().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Zs:c.length>1?h=new cn:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),li(h,r),r.extensions&&_s(n,h,r),r.matrix!==void 0){let u=new ye;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new cn;n.name&&(r.name=s.createUniqueName(n.name)),li(r,n),n.extensions&&_s(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Xf(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof pn||d instanceof zt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}$i[r.path]===$i.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch($i[r.path]){case $i.weights:h=wi;break;case $i.rotation:h=Mi;break;case $i.translation:case $i.scale:h=qi;break;default:n.itemSize===1?h=wi:h=qi;break}let u=s.interpolation!==void 0?by[s.interpolation]:hs,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let v=new h(l[f]+"."+$i[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Yh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Mi?jh:Sc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ey(i,e,t){let n=e.attributes,s=new jt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){let h=Yh(gr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=Yh(gr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new qt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Zf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Kh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ye.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),li(i,e),Ey(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_y(i,e.targets,t):i})}var Qf=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),M=0;M<p.length;++M){var x=p.charCodeAt(M);y[M]=x>96?x-97:x>64?x-39:x+4}for(var _=0,M=0;M<p.length;++M)y[_++]=y[M]<60?n[y[M]]:(y[M]-60)*64+y[++M];return y.buffer.slice(0,_)}function l(p,y,M,x,_,w,E){var b=p.exports.sbrk,A=x+3&-4,R=b(A*_),F=b(w.length),P=new Uint8Array(p.exports.memory.buffer);P.set(w,F);var N=y(R,x,_,F,w.length);if(N==0&&E&&E(R,A,_),M.set(P.subarray(R,R+x*_)),b(R-b(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(M){var x=M.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function g(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),M=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(M),_=u.length;_<p;++_)u[_]=f(x);for(var _=p;_<u.length;++_)u[_].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function v(p,y,M,x,_){for(var w=u[0],E=1;E<u.length;++E)u[E].pending<w.pending&&(w=u[E]);return new Promise(function(b,A){var R=new Uint8Array(M),F=++d;w.pending+=p,w.requests[F]={resolve:b,reject:A},w.object.postMessage({id:F,count:p,size:y,source:R,mode:x,filter:_},[R.buffer])})}function m(p){var y=p.data;self.ready.then(function(M){if(!y.id)return self.close();try{var x=new Uint8Array(y.count*y.size);l(M,M.exports[y.mode],x,y.count,y.size,y.source,M.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(_){self.postMessage({id:y.id,count:y.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,M,x,_){l(r,r.exports.meshopt_decodeVertexBuffer,p,y,M,x,r.exports[c[_]])},decodeIndexBuffer:function(p,y,M,x){l(r,r.exports.meshopt_decodeIndexBuffer,p,y,M,x)},decodeIndexSequence:function(p,y,M,x){l(r,r.exports.meshopt_decodeIndexSequence,p,y,M,x)},decodeGltfBuffer:function(p,y,M,x,_,w){l(r,r.exports[h[_]],p,y,M,x,r.exports[c[w]])},decodeGltfBufferAsync:function(p,y,M,x,_){return u.length>0?v(p,y,M,h[x],c[_]):a.then(function(){var w=new Uint8Array(p*y);return l(r,r.exports[h[x]],w,p,y,M,r.exports[c[_]]),w})}}})();var Zh="LAKE_meshopt_delta";function Ty(i,{wordSize:e,steps:t,byteStride:n,count:s},r){let a={1:Uint8Array,2:Uint16Array,4:Uint32Array}[e];if(!a||n%e||!Array.isArray(t)||t.length<1||t.length>3)throw new Error("无效的顶点差分布局");let o=new a(i.buffer,i.byteOffset,i.byteLength/e);for(let l of r?t.slice().reverse():t){if(!Number.isInteger(l)||l<1||l>=s)throw new Error("无效的顶点差分步长");let c=l*n/e;if(r)for(let h=c;h<o.length;h++)o[h]+=o[h-c];else for(let h=o.length-1;h>=c;h--)o[h]-=o[h-c]}return i}function ep(i,e){Ty(i,e,!0)}var hi=document.getElementById("scene-data"),tp=hi.dataset.sky;function Ry(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<t.length;n++)t[n]=e.charCodeAt(n);return t}var $h="shore.js?v=5";async function np(i,e,t){let n=new Worker($h);try{return await new Promise((s,r)=>{n.onmessage=({data:a})=>a.error?r(new Error(a.error)):s(a),n.onerror=a=>r(new Error("无法生成发丝。"+a.message)),n.postMessage({guides:i.filter(([a])=>!!a===e),long:e,high:t})})}finally{n.terminate()}}async function ip(i){if(hi.hasAttribute("data-card"))return Py(i);let e=await Cy(),t=new DataView(e),n=t.getUint32(12,!0),s=28+n;if(t.getUint32(0,!0)!==1179937895||t.getUint32(4,!0)!==2||t.getUint32(8,!0)!==e.byteLength||t.getUint32(16,!0)!==1313821514||t.getUint32(s-4,!0)!==5130562||t.getUint32(s-8,!0)!==e.byteLength-s)throw Error("场景 GLB 分块不完整。");let r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,n))),a=new ga;for(let h of["KHR_meshopt_compression",Zh])a.register(()=>({name:h,loadBufferView(u){let d=r.bufferViews[u].extensions[h];if(!d)return null;let f=new Uint8Array(e,s+d.byteOffset,d.byteLength);return Qf.decodeGltfBufferAsync(d.count,d.byteStride,f,d.mode).then(g=>(h===Zh&&ep(g,d),g.buffer))}}));let o=[a.parseAsync(r,"")];if(hi.dataset.lengths){let h=r.scenes[r.scene].extras.groom;if(!h.length)throw Error("模型缺少发丝导向曲线。");for(let u of[!1,!0])o.push(np(h,u,i))}let[{scene:l},...c]=await Promise.all(o);return c.length&&(l.userData.silk=c),l}async function Cy(){let i;if(hi.hasAttribute("data-src")){if(location.protocol==="file:")throw new Error("请双击上一级的「湖光来信.html」，或将 gallery 文件夹放到静态网站中访问。");let t=hi.dataset.src.split(" ");if(t.length>1)return Iy(t);i=(await rp(t[0])).body}else{let t=Ry(hi.textContent);hi.textContent="",i=new ReadableStream({start(n){n.enqueue(t),n.close()}})}if(!window.DecompressionStream)throw new Error("浏览器不支持场景解压，请使用新版浏览器。");let e=i.pipeThrough(new DecompressionStream("deflate"));return new Response(e).arrayBuffer()}async function Py(i){let e=hi.dataset.src.split(" "),{lengths:t,part:n,controller:s}=sp(e),r=[],a,o,l=e.map(()=>new Worker($h));try{await Promise.all(e.map(async(u,d)=>{let f=l[d],g=new Promise((p,y)=>{f.onerror=M=>y(new Error("三维解码器无法启动。"+M.message)),f.onmessage=({data:M})=>M.error?y(new Error(M.error)):p(M)}),[{doc:v,views:m}]=await Promise.all([g,n(u,d).then(p=>{f.postMessage({input:p,size:t[d],card:!0},[p.buffer])})]);f.terminate();for(let[p,y]of m)r[p]=y;if(v){a=v;let{groom:p}=a.scenes[a.scene].extras;o=await Promise.all([!1,!0].map(y=>np(p,y,i)))}}))}finally{s.abort();for(let u of l)u.terminate()}if(!a||!a.bufferViews.every((u,d)=>u.byteLength===r[d]?.byteLength))throw Error("未能还原完整的湖岸模型。");let c=new ga;c.register(()=>({name:"LAKE_card",loadBufferView:u=>Promise.resolve(r[u])}));let{scene:h}=await c.parseAsync(a,"");return h.userData.silk=o,h}function sp(i){let e=hi.dataset.packed.split(" ").map(Number),t=hi.dataset.lengths.split(" ").map(Number);if([e,t].some(c=>c.length!==i.length||c.some(h=>!Number.isSafeInteger(h)||h<=0)))throw new Error("缺少场景分片大小。");let n=e.reduce((c,h)=>c+h),s=document.getElementById("status"),r=new AbortController,a=0,o=-1;async function l(c,h){let u=await rp(c,r.signal),d=new Uint8Array(e[h]),f=u.body.getReader(),g=0;for(;;){let{value:v,done:m}=await f.read();if(m)break;if(g+v.length>d.length)throw new Error("场景分片大小不符 "+c);d.set(v,g),g+=v.length,a+=v.length;let p=Math.floor(a*100/n);p!==o&&!s.dataset.state&&(o=p,s.textContent=o<100?"载入湖岸　"+o+"%":"正在展开三维场景…")}if(g!==d.length)throw new Error("场景分片不完整 "+c);return d}return{lengths:t,part:l,controller:r}}async function Iy(i){let{lengths:e,part:t,controller:n}=sp(i),s=new Uint8Array(e.reduce((c,h)=>c+h,0)),r=0,a=new Worker($h),o=new Promise((c,h)=>{a.onerror=()=>h(new Error("无法启动场景解码器，请检查 shore.js。")),a.onmessage=({data:u})=>{if(u.error)return h(new Error(u.error));s.set(u.bytes,u.offset),++r===i.length&&c()}});async function l(c,h){let u=await t(c,h),d=e.slice(0,h).reduce((f,g)=>f+g,0);a.postMessage({input:u,offset:d,size:e[h]},[u.buffer])}try{return await Promise.all([o,...i.map(l)]),s.buffer}finally{n.abort(),a.terminate()}}async function rp(i,e){let t=await fetch(i,{signal:e});if(t.ok)return t;let{status:n}=t;if(n===404)throw new Error(`未找到场景文件 ${i}（HTTP 404）。请确认已上传完整的场景目录后重试。`);let s=n===401||n===403?"请检查文件访问权限后重试。":"请检查静态网站服务和文件路径后重试。";throw new Error(`无法加载场景文件 ${i}（HTTP ${n}）。${s}`)}var ap=`
  // Follow the calligraphy of each individual curl. The broken highlight
  // bands follow the strand frame rather than painted screen-space streaks.
  if(hair) {
    vec3 L=normalize(vec3(.339,.798,-.689));
    float back=dot(localN,L);
    float lambert=dot(localN,normalize(vec3(.45,.92,.25)));
    float turn=back*.39+lambert*.61;
    float band=.241*vis+.709*turn;
    #ifdef COMBED
      float a=atan(fibres.y,fibres.x);
      float k=fibres.x;
      float z=fibres.z;
      float span=max(.00006,min(.14,fwidth(k)));
      float footprint=max(.00013,min(.06,fwidth(z)));
      float accent=abs(fibres.w);
      float major=step(.0,fibres.w);
      float seed=accent*241.28;
      float grain=sin(3.*a+7.7*z+seed);
      float width=clamp(.57*value.r+.252*band+.157+.083*lambert,0.,1.);
      // A few distinct orange and red planes. Their boundary is a tapering
      // sweep through the curl, avoiding a round pipe of specular light.
      float edge=.169*k+.12*sin(3.26*z+seed)+.038*sin(5.0*a+3.4*z);
      float luma=width+edge+.042*grain-.067*pow(abs(k),2.);
      float core=smoothstep(.37,.388,luma);
      float halfLight=smoothstep(.58,.603,luma);
      float sun=smoothstep(.774,.796,luma);
      vec3 umber=mix(vec3(.087,.009,.006),vec3(.321,.032,.006),smoothstep(.077,.46,width));
      vec3 auburn=mix(vec3(.351,.032,.009),vec3(.668,.086,.014),smoothstep(.192,.688,width));
      vec3 flaming=mix(vec3(.681,.085,.018),vec3(1.015,.194,.032),smoothstep(.441,.825,width));
      vec3 hue=mix(umber,auburn,core);
      hue=mix(hue,flaming,halfLight);
      hue=mix(hue,vec3(1.063,.265,.049),sun*.648);
      // Parallel curved ink cuts run part-way down a lock. Wider, sparse
      // secondary highlights read at a full-body distance and in close-up.
      float thread=sin(27.*a+3.*z+seed-.27*grain)+.62*cos(14.*a-4.1*z-.53*seed);
      float fine=(1.-smoothstep(.026,.097,span))*smoothstep(.71,1.51,thread);
      float sweeping=sin(8.*a+3.6*z+seed);
      float stroking=sin(19.8*k+1.91*z+seed+1.36*sin(4.6*z));
      float dark=smoothstep(.88,.982,stroking)*smoothstep(-.52,.63,sweeping);
      float backlit=smoothstep(-.243,.433,back+.329*turn);
      hue*=1.-(.119*fine+.238*dark)*(1.-smoothstep(.067,.129,span));
      float t=abs(k+.489+.32*sin(seed+.708*z)-.261*sin(6.3*z+seed));
      float halo=1.-smoothstep(.019,.106+span,t);
      float strand=1.-smoothstep(.006,.023+span,t);
      hue+=vec3(.349,.166,.043)*(halo*.33+strand*.67)*smoothstep(-.031,.614,sweeping);
      // Long knife shapes and short gaps in the reflected sky, registered
      // to individual bangs instead of an unbroken band around the head.
      float turnLight=.013*cos(4.7*k+seed)+.025*k+.016*grain;
      float stripe=accent+turnLight;
      float primary=abs(z-stripe+.055*k);
      float secondary=abs(z-stripe-.34+.039*k+.017*grain)*2.16;
      float near=min(primary,secondary);
      float comb=.36*cos(18.5*k+seed)+.355*sin(12.*a-3.976*z)+.29*cos(7.2*a+.365*seed);
      float serration=.32*cos(26.*a+seed)+.41*thread;
      float reach=1.-smoothstep(-.686,-.28,(riderInverse*vec4(P,1.)).x);
      float nib=abs(fract(5.13*k+.519*grain+seed)-.5)*2.;
      float wedge=max(.001,.0086+.031*comb+.018*serration+.009*reach+.017*nib*nib);
      float feather=1.-smoothstep(.008,.101,near);
      float flash=(1.-smoothstep(wedge-footprint*.72,wedge+footprint*.72,near))
              *smoothstep(-.194,.246,comb+.26*serration);
      float skylight=smoothstep(-.144,.63,turn+.245*comb+.232*vis+.217*reach)*smoothstep(.302,.465,width);
      hue=mix(hue,vec3(1.32,.409,.082),feather*skylight*(.358+.269*major));
      hue=mix(hue,vec3(1.42,.806,.4),min(1.,flash*(.51+.673*major)*skylight));
      float sunset=smoothstep(.524,.957,z)*smoothstep(-.261,.517,turn);
      hue=mix(hue,vec3(1.102,.314,.047),sunset*.413);
      float horizon=smoothstep(.832,.947,abs(k))*(1.-smoothstep(.984,1.,abs(k)));
      float rim=backlit*(.38+.62*sunset);
      hue=mix(hue,vec3(1.27,.769,.291),horizon*.914*rim);
      // Vary reflected streaks across overlapping locks in the backlight.
      // The taper follows the section parameter as the tips lift in the wind.
      float copper=sin(8.4*a+seed+1.98*z+.67*sin(7.4*z+seed));
      float blade=1.-smoothstep(.022,.053+span*.67,abs(k-.59+.26*grain-.22*sin(.67*seed+4.7*z)));
      float taper=smoothstep(-.25,.732,sin(6.24*z+seed)+.41*copper);
      float brush=(1.-smoothstep(.061,.219,span))*taper;
      float glint=blade*brush*smoothstep(.04,.764,.73*lambert+back*.27+.218);
      hue=mix(hue,vec3(1.29,.688,.194),glint*(.22+.506*reach));
      hue*=1.-vec3(.218,.293,.265)*smoothstep(.902,.995,copper)*brush*reach;
      float flint=abs(k+.218+.371*sin(z*5.43+seed));
      float foil=(1.-smoothstep(.016,.044+span*.66,flint))*brush;
      hue=mix(hue,vec3(1.351,.512,.114),.53*foil*smoothstep(-.33,.412,copper));
      float line=1.-smoothstep(.109,.301,view);
      hue=mix(hue,vec3(.283,.028,.004),.837*line*(1.-.726*rim));
      hue*=mix(vec3(.744,.663,.581),vec3(1.01),smoothstep(.033,.197,z));
      return hue;
    #else
      if(style==2 && value.r>.06) return value*vec3(1.04,.817,.567)*(.74+.36*vis);
      return value;
    #endif
  }
`;var op=2*Math.PI/360,Ne=i=>op*Math.round(i/op);function Qh(i,e){let t=i%360,n=Math.max(0,(t-e)/(360-e)),s=Math.round(360/e)*e-360;return(t+s*n*n*(3-2*n))%e}function cp(i,e,t){let n=i.length/360,s=e-Math.ceil(1.4*t.z/n),r=new Float32Array(Math.ceil((e-s+t.z/n+21)*4)+1),a=0;for(let o=0;o<r.length;o++){let{position:l}=i.at(n*(s+o*.25)),c=Math.hypot(l.x-t.x,l.z-t.y),h=1-ct.smoothstep(c/t.z,.42,1);a+=(1-a)*.072*h-.015*(1-h)**2,r[o]=a=Math.max(0,a)}return o=>{let l=4*(o-s);if(l<0||l>=r.length-1)return 0;let c=Math.floor(l);return ct.lerp(r[c],r[c+1],l-c)}}var lp=`
uniform float moisture;
vec3 raincoat(vec3 dye) {
  bool silk = style==2 || style==24 || style==35;
  bool cotton = style==30 || style==27 || style==13;
  bool fabric = cotton || style==14 || style==21 || style==28 || style==31 || style==32;
  if(moisture<.001 || !(silk || fabric))return dye;
  vec3 pos=(riderInverse*vec4(P,1.)).xyz;
  vec3 n=normalize(N);
  vec3 eye=normalize(cameraPosition-P);
  n*=dot(eye,n)<0.?-1.:1.;
  vec3 local=mat3(riderInverse)*n;
  float sky=clamp(local.y*.5+.5,0.,1.);
  vec2 uv=pos.xy+pos.z*vec2(.634,-.48);
  float windward=clamp(dot(local,normalize(vec3(.504,.86,-.12))),0.,1.);
  float patches=.64*noise2(uv*14.)+.23*noise2(uv*39.)+.13*noise2(uv*113.);
  float wick=.17*windward+.14*sky+.64*patches;
  float wet=smoothstep(.82,1.16,moisture+wick*.77)*smoothstep(.01,.33,moisture);
  float edge=1.-smoothstep(.13,.6,dot(n,eye));
  vec3 spec=reflect(-eye,n);
  float sheen=pow(max(0.,dot(n,normalize(eye+riderLight+vec3(0.,.38,0.)))),24.);
  float band=smoothstep(.44,.6,spec.y)*(1.-smoothstep(.63,.85,spec.y));
  vec3 tint=silk ? vec3(.673,.613,.74) : (cotton?vec3(.63,.748,.861):vec3(.613,.584,.73));
  dye*=mix(vec3(1.),tint,wet*(.76+.24*patches));
  dye+=wet*(.56*sheen+.125*edge+.171*band)*vec3(.667,.827,1.);
  // Short beads catch the sky and run off in staggered groups. Suppress
  // subpixel sparkles in the distance. Residual drops slow after the rain.
  vec2 grid=uv*vec2(53.,28.);
  float span=max(.018,length(fwidth(grid))*.43);
  float column=floor(grid.x);
  float pace=.84+.67*dice(vec2(column,4.81));
  float lap=mod(time,${360 .toFixed(1)});
  float tail=max(0.,lap-166.);
  float flow=lap-.84*(tail-4.*(1.-exp(-tail*.25)));
  grid.y+=flow*pace+dice(vec2(column,16.09));
  vec2 cell=floor(grid);
  float r=dice(cell);
  vec2 q=fract(grid)-vec2(.23+.54*r,.27+.45*dice(cell+6.81));
  q.y*=1.16-.5*air.y;
  float radius=.056+.092*dice(cell+3.73);
  float drop=1.-smoothstep(radius-span,radius+span,length(q));
  float sparkle=1.-smoothstep(.0,radius*.73+span,length(q-vec2(-.032,.043)));
  float catchLight=.3+.7*smoothstep(.31,.73,sky+.3*windward);
  float detail=catchLight*smoothstep(.01,.65,wet)*smoothstep(.31,.61,r)*(1.-smoothstep(.14,.56,span));
  dye*=1.-.21*detail*drop;
  return dye+vec3(.746,.909,1.)*detail*(.16*drop+1.02*sparkle)*(.39+.61*sky);
}
`;function Ly(i,e,t,n){let s=i.length-3,r=3,a=s-3;for(let o=0;o<4096;o++){let l=s,c=0;for(let h=r;h<=a;h+=3){let u=i[h]-i[h-3],d=i[h+1]-i[h-2],f=i[h+2]-i[h-1],g=i[h+3]-i[h],v=i[h+4]-i[h+1],m=i[h+5]-i[h+2],p=u*u+d*d+f*f,y=g*g+v*v+m*m,M=1-Math.min(n,.5*Math.min(p,y)/46e-5**2);g*u+v*d+m*f>=M*Math.sqrt(p*y)||(t[h-3]=t[h]=t[h+3]=1,l=Math.min(l,h),c=h)}if(!c)return;r=Math.max(3,l-6),a=Math.min(s-3,c+6),e.set(i);for(let h=r;h<=a;h+=3)if(t[h]){t[h]=0;for(let u=h;u<h+3;u++)i[u]+=.32*(e[u-3]+e[u+3]-2*e[u])}}throw Error("发丝曲线未能平滑")}function Dy(i,e,t,n){let{width:s,data:r}=i,a=s-1,o=s*4,l=Math.ceil(t/16),c=new Uint16Array(o*16*l),h=new Float64Array(3*s),u=h.slice(),d=new Uint8Array(h.length),f=new Float64Array(s),g=M=>Math.min(1,Math.max(M,0)),v=M=>M*M*(3-2*M),m=Float64Array.from(f,(M,x)=>v(g(x/(.16*a)))),p=Float64Array.from(f,(M,x)=>Math.sin(Math.PI*x/a)),y=Float64Array.from(f,(M,x)=>v(g((x/a-.67)/.33)));for(let M=0;M<t;M++){let[x,_,w,E,b,A,,,R,F,P]=e[M],N=x*4*o;for(let I=0;I<s;I++){let D=I/a,k=N+I*4,U=k+o,W=U+o,z=W+o,V=Math.sin(6.9*D+A)+.37*Math.sin(16.28*D-2*A),J=_+E*D+(.034+.111*R)*V,ce=Math.cos(J),ae=Math.sin(J),se=ae*r[k+3]+.044*ae*ae,he=.5+.5*Math.cos(11*_+1.82*V),Fe=w+.018*m[I]*Math.sin(12*D+A)+.024*Math.sin(4*J+1.7*D)+he*.047*p[I]+.024*Math.sin(A+5.72*D),Y=p[I]*(R*(.46+.224*V)+.022*P),j=F*(.13+.87*p[I]+.26*V+.14*Math.sin(31.73*D+b)),re=ce*r[U]+se*r[W],xe=ce*r[U+1]+se*r[W+1],ie=ce*r[U+2]+se*r[W+2],Se=Fe+j/Math.sqrt(re*re+xe*xe+ie*ie),dt=P*.0025*y[I]/Math.sqrt(r[z]**2+r[z+1]**2+r[z+2]**2),Ge=Se*ce+.63*Math.cos(6.87*D-A)*Y,Ke=Se*se+.72*Math.sin(8.1*D+A)*Y;for(let Ze=0;Ze<3;Ze++)h[3*I+Ze]=r[k+Ze]+r[U+Ze]*Ge+r[W+Ze]*Ke+r[z+Ze]*dt}Ly(h,u,d,n?.021:.036);for(let I=1;I<s;I++){let D=3*I;f[I]=f[I-1]+Math.sqrt((h[D]-h[D-3])**2+(h[D+1]-h[D-2])**2+(h[D+2]-h[D-1])**2)}for(let I=0;I<s;I++){let D=M*o+4*I;for(let k=0;k<3;k++){let U=Math.round((h[I*3+k]-r[N+4*I+k])*25e4)+32768;if(!(U>=0&&U<=65535))throw Error("发丝超出导向截面范围 "+x+"/"+M);c[D+k]=U}c[D+3]=Math.round(f[I]*65535/f[a])}}return{data:c,width:s*16,height:l}}function Fy(i,e){let t=e+1,n=new Float32Array(i.length*t*16);for(let s=0;s<i.length;s++){let[,r,a,,o]=i[s];for(let l=0;l<=e;l++){let c=(o.length-1)*l/e,h=Math.min(Math.floor(c),o.length-2),u=c-h,d=o[Math.max(0,h-1)],f=o[h],g=o[h+1],v=o[Math.min(h+2,o.length-1)],m=(s*4*t+l)*4;for(let p=0;p<9;p++){let y=m+4*t*Math.floor(p/3)+p%3;n[y]=f[p]+.5*u*(g[p]-d[p]+u*(2*d[p]-5*f[p]+4*g[p]-v[p]+u*(3*(f[p]-g[p])+v[p]-d[p]))),p<3&&(n[m+12*t+p]=g[p]-d[p]+u*(2*(2*d[p]-5*f[p]+4*g[p]-v[p])+3*u*(3*(f[p]-g[p])+v[p]-d[p])))}n[m+3]=a,n[m+8*t+3]=r}}return{width:t,height:i.length*4,data:n}}function eu(i,e,t){let n=e?33792:81155,s=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=e?t?139:107:t?76:54,a=[];i.forEach(([,h,,u,d],f)=>{let g=Math.max(...d.map(m=>Math.hypot(m[3],m[4],m[5]))),v=Math.round((e?12e3:19100)*g+(u?30:80));for(let m=0;m<v;m++){let y=s()>.971?s()**2:0,M=.984+.104*s()**2+y*.147,x=Math.PI*2*(m+s())/v,_=Math.min(1,[1.06,.811,1.12,.643][h]*(.058+.98*s())),w=(91e-6+263e-6*s()**1.86)*(e?1.38:1)*(u?.82:1),E=(e?.00113:38e-5)*(.176+.824*s())+y*(e?.0071:.0023);a.push([f,x,M,s()*.414-.207,s()*2-1,s()*6.283,w,_,y,E,s()*2-1])}});for(let h=a.length-1;h>0;h--){let u=Math.floor(s()*(h+1));[a[h],a[u]]=[a[u],a[h]]}let o=Fy(i,r),l=Math.floor(a.length*(t?1:e?.32:.49)),c=[];for(let[h,u,d]of[["follicle",0,4],["variation",4,4],["slip",8,3]]){let f=new Float32Array(d*l);for(let g=0;g<l;g++)for(let v=0;v<d;v++)f[g*d+v]=a[g][u+v];c.push({name:h,array:f,size:d})}return{table:o,paths:Dy(o,a,l,e),attributes:c,count:l}}var Ac=1.274,hp=Math.PI*2;function vr(i){if(!Array.isArray(i)||i.length<4||!i.every(o=>Array.isArray(o)&&o.length===3&&o.every(Number.isFinite)))throw new Error("模型中的环湖路线缺少有效的三维坐标");let e=i.map(o=>new C().fromArray(o));if(e.some((o,l)=>o.equals(e[(l+1)%e.length])))throw new Error("环湖路线中有重复的相邻路点");let t=new jr(e,!0);t.arcLengthDivisions=e.length*8;let n=t.getLength(),s=o=>t.getPointAt(o/n-Math.floor(o/n)),r=(o,l)=>s(o+l).sub(s(o-l));function a(o){let l=Ac*.5*Ac/r(o,Ac*.5).length(),c=s(o-l),h=s(o+l),u=c.clone().lerp(h,.724/Ac),d=h.sub(c),f=Math.atan2(-d.z,d.x),g=f+hp*Math.round(o/n-f/hp),v=Math.atan2(d.y,Math.hypot(d.x,d.z)),m=new Qe().setFromEuler(new Wn(0,g,v,"YXZ")),p=r(o-l,.12),y=r(o+l,.12),M=Math.atan2(p.z*y.x-p.x*y.z,p.x*y.x+p.z*y.z)/(2*l);return{position:u,quaternion:m,yaw:g,curvature:M}}return{length:n,at:a}}var Ec=ct.smoothstep;function up(i,e){let t=Ec(i,63,93),n=Ec(i,156,190),s=Ec(i,243,272),r=Ec(i,316,345);return e.set(t-n,n-s,s-r)}var dp=`
uniform vec3 year;
vec3 mountainLight(vec3 c, vec3 ray) {
  float altitude=smoothstep(-.043,.311,ray.y);
  float lum=dot(c,vec3(.216,.668,.116));
  float sunward=pow(max(.0,dot(ray,normalize(vec3(-.36,.092,.81)))),4.);
  float summit=(1.-smoothstep(.082,.306,ray.y))*smoothstep(.093,.251,lum);
  vec3 harvest=c*vec3(1.36,1.048,.79)+vec3(.166,.044,.007)*(1.-altitude);
  harvest+=vec3(.204,.084,.026)*sunward+vec3(.102,.024,.003)*summit;
  vec3 frost=mix(vec3(.039,.119,.287),vec3(1.032,1.064,1.095),lum);
  frost+=vec3(.332,.348,.406)*summit+.057*(1.-altitude);
  vec3 snow=mix(c*vec3(.674,.818,1.02),frost,.82-.46*altitude);
  vec3 spring=c*vec3(1.086,1.025,1.06)+vec3(.103,.017,.051)*(1.-altitude);
  return c+(harvest-c)*year.x+(snow-c)*year.y+(spring-c)*year.z;
}
`,fp=`
vec3 foliage(vec3 c,vec2 uv,float low,float town,float grove) {
  float lum=dot(c,vec3(.28,.61,.11));
  float cloud=noise2(.221*uv);
  float spray=noise2(uv*1.89+7.*cloud);
  float tooth=noise2(uv*12.7);
  float sprig=.49*cloud+.27*spray+.24*tooth;
  float sunlight=smoothstep(.042,.642,lum);
  float haze=smoothstep(33.,344.,length(P-cameraPosition));
  // Group maples in stands, with individual variations on each branch.
  float gold=smoothstep(.353,.673,sprig+.091*sunlight);
  float wine=1.-smoothstep(.209,.393,sprig);
  vec3 cinnabar=mix(vec3(.153,.006,.013),vec3(1.082,.117,.012),sunlight);
  vec3 amber=mix(vec3(.247,.057,.002),vec3(1.35,.697,.037),sunlight);
  vec3 leaves=mix(cinnabar,amber,gold);
  leaves=mix(leaves,vec3(.096,.013,.017)+c*vec3(.74,.226,.152),wine);
  leaves*=.63+.42*spray+.342*tooth;
  leaves+=vec3(.243,.117,.01)*smoothstep(.734,.869,sprig);
  vec3 wheat=mix(vec3(.142,.062,.023),vec3(1.194,.718,.126),sunlight);
  leaves=mix(leaves,mix(wheat,leaves,.26),low);
  float distant=smoothstep(.243,.89,cloud+.24*spray);
  vec3 ledge=c*vec3(.79,.696,.41)+vec3(.081,.008,.018);
  leaves=mix(leaves,ledge,grove*(1.-distant)*.883);
  // Violet shadows under the blossoms; young green in the foothills.
  vec3 blossom=mix(vec3(.352,.055,.116),vec3(1.161,.821,.811),sunlight);
  blossom+=vec3(.182,.223,.229)*smoothstep(.438,.716,sprig);
  blossom=mix(blossom,vec3(1.211,.931,.922),.53*smoothstep(.491,.821,sunlight*tooth));
  vec3 shoots=c*vec3(1.157,1.174,.826)+vec3(.031,.031,.006);
  float cluster=smoothstep(.485,.625,cloud*.79+spray*.21+.086*tooth);
  float buds=mix(.994,cluster*.827,grove);
  buds=mix(buds,cluster*.74,town);
  vec3 cherry=mix(shoots,blossom,buds*(1.-.98*low));
  vec3 conifer=mix(c*vec3(.329,.56,.83),vec3(.091,.165,.318),.48);
  conifer+=vec3(.285,.322,.369)*smoothstep(.37,.64,sprig)*(.47+.76*sunlight);
  vec3 light=c+(leaves-c)*year.x+(conifer-c)*year.y+(cherry-c)*year.z;
  vec3 farColor=vec3(.217,.473,.811)+year.x*vec3(.359,-.103,-.541)+year.z*vec3(.197,.002,-.168);
  return mix(light,farColor,haze*.269);
}
vec3 changingShore(vec3 c) {
  if(dot(year,vec3(1.))<.0001)return c;
  vec2 uv=P.xz+P.y*vec2(-.74,.39);
  float h=(riderInverse*vec4(P,1.)).y;
  if(style==11||style==8||style==18||style==26) {
    float tree=style==26 ? smoothstep(.016,.072,pigment.g-pigment.r)*smoothstep(.009,.054,pigment.g-pigment.b):1.;
    if(tree>.001){
      bool forest=style==18||style==26;
      float low=style==8?1.:(forest?0.:1.-smoothstep(.678,1.494,h));
      vec3 leaves=foliage(c,uv,low,style==26?1.:0.,forest?1.:0.);
      return mix(c,leaves,tree);
    }
  }
  if(style==12) {
    float bright=smoothstep(.073,.821,dot(c,vec3(.27,.63,.1)));
    vec3 marigolds=mix(vec3(.35,.041,.007),vec3(1.224,.683,.161),bright);
    vec3 anemones=mix(vec3(.631,.064,.187),vec3(1.182,.886,.944),bright);
    return c+year.x*(marigolds-c)*.821+year.z*(anemones-c)*.872;
  }
  if(style==7 || style==25) {
    float light=noise2(P.xz*1.49);
    vec3 autumn=c*vec3(1.042,.744,.57)+vec3(.062,.01,.0)*light;
    vec3 spring=c*vec3(1.047,.998,1.202)+vec3(.061,.039,.021)*light;
    return c+(autumn-c)*year.x+(spring-c)*year.z;
  }
  return c*(1.+vec3(.12,-.046,-.164)*year.x+vec3(.068,.011,.053)*year.z);
}
`;var ws=Object.freeze({clear:0,fog:54,autumn:108,rain:149,snow:220,spring:279,summer:0,winter:220}),Qi=`
vec3 lakeLight(vec3 paint,vec3 climate) {
  float light=dot(paint,vec3(.26,.61,.13));
  vec3 fog=paint*vec3(.978,1.008,1.09)+vec3(.004,.009,.021);
  vec3 rain=paint*vec3(.666,.756,.912)+vec3(.008,.014,.027);
  rain+=vec3(.084,.114,.134)*smoothstep(.52,1.08,light);
  vec3 snow=paint*vec3(.897,.969,1.091)+vec3(.013,.022,.045);
  return paint+(fog-paint)*climate.x+(rain-paint)*climate.y+(snow-paint)*climate.z;
}
`,tu=`
uniform vec3 banks[3], air, fronts;
uniform float season;
vec3 groundClimate(vec2 xz) {
  vec3 d = vec3(distance(xz,banks[0].xy),distance(xz,banks[1].xy),distance(xz,banks[2].xy));
  d /= vec3(banks[0].z,banks[1].z,banks[2].z);
  return fronts*(1.-smoothstep(vec3(.35,.42,.48),vec3(1.),d));
}
`,va=`
${tu}
${dp}
uniform sampler2D vapour;
vec2 passingClouds() {
  float arc=season*6.2831853/${360 .toFixed(2)};
  return .038*vec2(sin(arc),cos(arc));
}
vec3 billow(vec2 uv) {
  vec3 a=textureLod(vapour,uv,0.).rgb;
  vec3 b=textureLod(vapour,uv*2.37+.172,0.).bgr;
  vec3 c=textureLod(vapour,uv*6.08,0.).gbr;
  return a*.57+b*.31+c*.12;
}
vec2 column(vec3 eye,vec3 ray,float depth,vec3 bank,float slope) {
  vec3 o=eye-vec3(bank.x,2.,bank.y);
  o.y*=slope;
  vec3 d=ray*vec3(1.,slope,1.);
  float q=1./dot(d,d);
  float mid=-dot(o,d)*q;
  vec3 nearLine=o+mid*d;
  float chord=sqrt(q*max(0.,bank.z*bank.z-dot(nearLine,nearLine)));
  return vec2(max(.0,mid-chord),min(depth,mid+chord));
}
vec3 aerialWash(vec3 c,vec3 eye,vec3 ray,float depth) {
  float above=smoothstep(25.,95.,eye.y);
  for(int i=1;i<3;i++) {
    if(fronts[i]<=0.)continue;
    vec3 bank=banks[i];
    vec2 span=column(eye,ray,depth,bank,2.77);
    float len=span.y-span.x;
    if(len>0.) {
      bool wet=i==1;
      float mid=span.x+.5*len;
      vec3 p=eye+ray*mid;
      vec2 uv=p.xz*.00066+vec2(.28,.075)*p.y*.00065-passingClouds();
      vec3 n=billow(uv);
      float d=length(vec3(p.xz-bank.xy,p.y*2.77))/bank.z+.26*(n.g-.5);
      float density=(1.-smoothstep(.21,1.,d))*(.29+1.04*n.x+.25*n.y);
      float range=distance(eye.xz,bank.xy);
      float farBank=mix(1.-.95*smoothstep(165.,307.,range),1.14,above);
      vec3 tint=wet ? mix(vec3(.062,.108,.208),vec3(.201,.407,.558),n.y) :
                      mix(vec3(.133,.256,.473),vec3(.54,.681,.89),n.y);
      float cloud=smoothstep(.392,.736,n.x+.17*n.g);
      tint=mix(tint,wet?vec3(.549,.627,.735):vec3(.79,.871,.966),above*cloud);
      // Passing curtains of precipitation break up the distant tree line.
      float gust=season*6.2831853/${360 .toFixed(2)};
      vec2 drops=p.xz*.00195+vec2(.00062,-.00033)*p.y;
      drops+=vec2(.026,.013)*sin(gust*9.)+.01*n.xy;
      float sheet=smoothstep(.24,.79,billow(drops).x);
      float tau=fronts[i]*(wet?.021:.017*year.y)*max(.0,len-2.)*density*farBank;
      tau*=.68+.95*sheet;
      tint*=wet?vec3(.48,.61,.73):vec3(.58,.71,.93);
      tint+=vec3(.102,.134,.162)*sheet*sheet;
      c=mix(tint,c,exp(-tau));
    }
  }
  return c;
}
vec3 weatherSky(vec3 c, vec3 eye, vec3 d) {
  c=mountainLight(c,d);
  if(dot(air,vec3(1.))>.0001) {
    vec2 p=eye.xz+d.xz*89./max(.12,d.y+.185);
    vec3 n=billow(p*.000097-passingClouds()*.472);
    float h=smoothstep(.013,.283,d.y);
    float grey=dot(c,vec3(.298,.604,.098));
    float gap=smoothstep(.491,.735,n.r*.77+.23*n.g);
    vec3 light=mix(vec3(1.075,.783,.606),vec3(.346,.716,.951),h);
    c=mix(c,mix(c*vec3(.603,.694,.98),light,.253-.13*grey),air.x);
    vec3 rain=mix(vec3(.067,.119,.274),vec3(.329,.538,.671),n.r);
    rain+=vec3(.208,.218,.206)*gap+vec3(.16,.236,.261)*(1.-h);
    c=mix(c,c*vec3(.192,.233,.284)+rain*.54,air.y);
    vec3 snow=mix(vec3(.966,.765,.744),vec3(.156,.323,.642),h);
    c=mix(c,c*vec3(.486,.517,.656)+snow*.34+gap*.156,air.z);
  }
  return aerialWash(c,eye,d,2200.);
}
`,xp=`
vec3 raindrop(vec2 id,int layer,float ahead,out vec3 random) {
  random=textureLod(vapour,(id+.5)/128.,0.).rgb;
  float t=season*(layer==0?512.:768.)/${360 .toFixed(2)}+random.x;
  vec2 phase=id+floor(t+ahead)*vec2(13.,17.);
  vec2 centre=.314+.372*textureLod(vapour,(phase+.5)/128.,0.).rg;
  return vec3(centre,fract(t+ahead)-ahead);
}
`,nu=`
${xp}
vec3 rainRings(vec2 p,float footprint) {
  vec3 result=vec3(0.);
  for(int i=0;i<2;i++) {
    float scale=i==0?2.73:4.64;
    vec2 xy=p*scale+vec2(.493,-1.62)*float(i);
    vec3 noise;
    vec3 drop=raindrop(floor(xy),i,.0,noise);
    vec2 offset=fract(xy)-drop.xy;
    float r=length(offset);
    float age=drop.z;
    float radius=(.233+.121*noise.b)*sqrt(age);
    float a=scale*footprint;
    float w=.0101+.47*a;
    float crest=r-radius;
    float ring=1.-smoothstep(w,2.81*w,abs(crest));
    float tail=1.-smoothstep(w,2.3*w,abs(crest+.065));
    float sparkle=dot(offset/max(.001,r),vec2(.649,.761));
    float anisotropy=.25+.75*smoothstep(-.4,.83,sparkle);
    float energy=(1.-smoothstep(.02,.125,a))*(1.-smoothstep(.1,.94,age))*(.46+.71*noise.g);
    float shine=1.-smoothstep(.012,.034+w,r);
    result.xy+=offset/max(.001,r)*(ring-.46*tail)*energy;
    result.z+=((.86*ring+.26*tail)*anisotropy+1.98*shine*(1.-smoothstep(.02,.177,age)))*energy;
  }
  return result;
}
`,bp=`
${fp}
uniform sampler2D puddle;
varying float lane;
uniform vec2 pixels;
uniform bool mirrorPass;
${nu}
vec3 puddles(vec3 c,vec2 p,float footprint,float wet) {
  float grit=noise2(p*29.);
  float mud=noise2(p*3.12)*.24+noise2(p*1.28)*.46+noise2(p*.671)*.29;
  float gravelBand=noise2(vec2(lane*7.1+p.x*.64,p.x*1.27-p.y*2.11));
  float pool=smoothstep(.425,.58,.79*mud+.24*gravelBand+.041*grit-.128*(1.-wet)+.005*abs(lane));
  vec3 hits=rainRings(p,footprint);
  vec2 uv=gl_FragCoord.xy/pixels;
  float current=(noise2(p*16.+passingClouds()*957.)-.5)*.0036;
  float edge=.0081*(noise2(p*vec2(7.2,61.)+passingClouds()*923.)-.5);
  vec2 q=uv+hits.xy*.0067+vec2(current,edge);
  vec4 image=textureLod(puddle,q,0.);
  vec3 reflected=mix(vec3(.052,.103,.214),vec3(.478,.679,.762),.23*grit+.77*mud);
  reflected=mix(reflected,image.rgb,image.a);
  vec3 gravel=c*vec3(.194,.295,.494)+vec3(.017,.024,.048);
  vec3 slick=mix(gravel,reflected,.16+.61*pool);
  slick*=.928+.134*grit;
  slick+=vec3(.075,.112,.129)*pow(4.*pool*(1.-pool),3.);
  slick+=vec3(.38,.58,.85)*hits.z*(.362+.74*pool);
  slick+=vec3(.416,.572,.691)*smoothstep(.978,.999,grit)*pool;
  return mix(c,slick,wet);
}
vec3 snowdrift(vec3 c,vec3 p,vec3 n,vec3 v,float vis,float frost,float footprint) {
  vec2 uv=p.xz+p.y*vec2(-.278,.621);
  float drift=noise2(.871*uv)*.52+noise2(4.132*uv)*.34+.14*noise2(22.*uv);
  bool twig=style==11||style==12;
  float side=twig ? abs(n.y) : n.y;
  float shelf=smoothstep(.446,.789,side+1.12*(drift-.5));
  float weight=frost*(.794+.37*drift);
  float snow=clamp(weight*shelf,0.,1.);
  float sunlit=smoothstep(-.32,.62,dot(n,sun))*vis;
  float shine=(.34+.661*sunlit)*(.548+.592*drift);
  vec3 pearl=mix(vec3(.091,.219,.486),vec3(.888,.961,1.073),shine);
  pearl+=vec3(.13,.165,.219)*smoothstep(.51,.613,shine)*.434;
  if(style==7 || style==8 || style==25) {
    snow=frost*smoothstep(.126,.42,drift+abs(n.y)-.72);
    if(style==7) {
      // Diffuse blue from the compacted snow; wheel contact and the hems
      // cast their shadows into the coating rather than the dirt beneath.
      float shoulder=smoothstep(.57,.963,abs(lane)+.327*(drift-.5));
      pearl=mix(vec3(.28,.407,.746),vec3(.866,.93,1.045),.56*vis+.31*drift+.147*shoulder)*contact();
      float grit=noise2(uv*157.);
      float grain=.374*noise2(uv*4.2)+.39*grit+.24*noise2(uv*48.);
      pearl*=.81+.39*grain;
      // A narrow compression line begins at the leading tyre. The road
      // mesh supplies the centreline, so it follows the turn behind it.
      vec3 actor=(riderInverse*vec4(p,1.)).xyz;
      float track=1.-smoothstep(.004,.013+footprint,.994*abs(lane)+.0072*(grit-.5));
      float rolled=(1.-smoothstep(.5,.593,actor.x))*smoothstep(-22.,-5.,actor.x);
      pearl*=1.-vec3(.32,.211,.164)*track*rolled;
      snow*=.811+.169*smoothstep(.298,.577,drift+shoulder*.18);
    }
  }
  if(style==29)snow*=.613;
  if(twig)snow=clamp(snow+.158*weight,0.,1.);
  c=mix(c,vec3(.056,.111,.221)*(.26+.64*vis)+c*vec3(.316,.439,.628),(twig?.817:.904)*frost);
  float spark=noise2(uv*162.+v.xz*11.);
  pearl+=vec3(.602,.871,1.112)*smoothstep(.938,.977,spark)*(1.-smoothstep(.002,.009,footprint));
  return mix(c,pearl,snow);
}
vec3 morning(vec3 c) {
  vec3 skyEye=cameraPosition;
  if(mirrorPass)skyEye.y=-.96-skyEye.y;
  vec3 ray=P-skyEye;
  float range=length(ray);
  vec3 d=ray/max(.001,range);
  vec3 positionClimate=groundClimate(P.xz);
  float footprint=max(length(dFdx(P)),length(dFdy(P)));
  float wet=positionClimate.y;
  float frost=year.y*(.86+.14*positionClimate.z);
  c=changingShore(c);
  if(wet>.001) {
    if(style==7 && !mirrorPass && air.y>.001) c=puddles(c,P.xz,footprint,wet);
    else c=mix(c,c*vec3(.541,.692,.818)+vec3(.012,.032,.059),wet);
  }
  if(frost>.001 && part!=10) {
    vec3 n=normalize(N);
    c=snowdrift(c,P,n,-d,irradiance(n),frost,footprint);
  }
  c=mix(c,c*vec3(.484,.592,.842)+vec3(.012,.015,.046),positionClimate.x);
  return aerialWash(c,skyEye,d,range);
}
`,pp=`
${tu}
uniform mat4 riderInverse;
uniform vec2 pixels;
attribute vec4 seed;
varying vec2 uvDrop;
varying float density,flake;
float faceCover(vec3 center,vec3 eye,vec3 d) {
  vec3 dir=center-eye;
  float shortest=length(dir-d*dot(dir,d));
  return 1.-smoothstep(.142,.317,shortest);
}
void main() {
  vec3 box=vec3(23.,11.5,23.);
  float phase=season/${360 .toFixed(2)};
  float turn=seed.w*6.2831853;
  float arc=phase*6.2831853;
  // A shared gust accelerates the front. Each layer completes whole revolutions.
  float squall=sin(arc*36.+.6*sin(arc*17.));
  float surge=.5+.5*cos(arc*36.+.6*sin(arc*17.));
  float size=fract(257.*seed.x+.51*seed.z);
  #ifdef SNOW
    float sweep=phase*6.2831853*floor(51.+seed.z*48.)+turn;
    float lift=sin(2.*sweep+turn);
    float spin=cos(sweep);
    vec3 rate=vec3(floor(12.+seed.y*21.),-floor(23.+seed.w*32.),-15.);
    vec3 drift=vec3(.54*spin,.21*lift,.48*sin(sweep))+vec3(1.44,.23,-.93)*squall;
    drift+=vec3(.32,-.14,.274)*sin(arc*59.+seed.z*6.28);
  #else
    vec3 rate=vec3(70.,-floor(261.+seed.w*83.),28.);
    vec3 drift=vec3(1.72,0.,.74)*squall+vec3(.33,0.,.104)*sin(arc*53.+turn);
  #endif
  // Wrap only outside the feathered edge of the cell. Centres travel in
  // world space, so camera motion creates parallax instead of dragging rain.
  vec3 delta=(fract(seed.xyz+rate*phase+(drift-cameraPosition)/box+.5)-.5)*box;
  vec3 p=cameraPosition+delta;
  vec3 view=(viewMatrix*vec4(p,1.)).xyz;
  float z=-view.z;
  float edge=max(abs(delta.y)*2.,length(delta.xz));
  float window=(1.-smoothstep(8.4,11.49,edge))*smoothstep(.56,1.84,z);
  vec3 eye=(riderInverse*vec4(cameraPosition,1.)).xyz;
  vec3 ray=normalize(mat3(riderInverse)*delta);
  float guard=max(faceCover(vec3(-.014,1.51,0.),eye,ray),faceCover(vec3(-.81,1.11,.02),eye,ray));
  float front=smoothstep(-.43,.18,length(eye-vec3(-.221,1.2,0.))-z);
  window*=1.-.955*guard*front;
  float nearLens=1.-smoothstep(1.43,4.9,z);
  float pulse=.87+.28*surge;
  float px=max(.000001,2.*z/(pixels.y*projectionMatrix[1][1]));
  vec2 q=position.xy;
  #ifdef SNOW
    float span=mix(.0064,.038,pow(size,2.12));
    float width=max(px*2.1,span*(.98+.19*lift));
    // Bright individual flakes in focus, soft windblown discs by the lens.
    vec2 wind=(mat3(viewMatrix)*vec3(1.+surge,-.78,-.67)).xy;
    vec2 axis=normalize(wind+vec2(.0001));
    view.xy+=width*(q+axis*dot(q,axis)*(.075+.238*surge+.46*nearLens));
    float a=turn+sweep;
    uvDrop=mat2(cos(a),sin(a),-sin(a),cos(a))*q;
    density=window*groundClimate(p.xz).z*smoothstep(.0,.035,air.z)*pulse
            *(.68+.315*seed.y)*min(1.,span/width)*(1.-.53*nearLens);
    flake=smoothstep(.72,.989,size)*smoothstep(2.,6.,span/px)*(1.-nearLens);
  #else
    vec3 velocity=box*rate/${360 .toFixed(2)}+vec3(2.16,0.,.93)*(surge-.5);
    vec2 direction=(mat3(viewMatrix)*velocity).xy;
    vec2 along=normalize(direction+vec2(.00001));
    float span=.00142+.00273*size*size;
    float width=max(px*1.56,span)*(1.+.65*nearLens);
    vec2 axes=vec2(along.y,-along.x);
    float speed=length(direction)*(.0054+.0114*seed.y);
    view.xy+=axes*width*q.x+along*speed*q.y;
    uvDrop=q;
    density=window*groundClimate(p.xz).y*smoothstep(.0,.035,air.y)*pulse
            *(.394+.417*size)*min(1.,1.22*span/width)*(1.-.44*nearLens);
    flake=size;
  #endif
  gl_Position=projectionMatrix*vec4(view,1.);
}
`,mp=`
varying vec2 uvDrop;
varying float density,flake;
void main(){
  vec2 p=uvDrop;
  #ifdef SNOW
    float r=length(p);
    float angle=atan(p.y,p.x);
    float spoke=cos(angle*6.);
    float twig=pow(max(.0,spoke),4.);
    float crystal=1.-smoothstep(.134,.337,r-.473*twig);
    float halo=1.-smoothstep(.1,1.,r);
    float core=1.-smoothstep(.383,.77,r);
    float alpha=mix(.38*halo+.62*core,.41*halo+.59*crystal,flake);
    vec3 ink=mix(vec3(.68,.864,1.08),vec3(1.156,1.174,1.196),core);
  #else
    float head=smoothstep(-1.,.89,p.y);
    float line=1.-smoothstep(.13,.957,abs(p.x)*(.97-.163*head));
    float alpha=line*sqrt(max(.0,head))*(1.-smoothstep(.839,1.,p.y));
    vec3 ink=mix(vec3(.347,.598,.878),vec3(1.18,1.36,1.5),head);
  #endif
  gl_FragColor=vec4(ink,alpha*density);
  #include <colorspace_fragment>
}
`,gp=`
${tu}
uniform mat4 riderInverse;
uniform sampler2D vapour;
uniform vec3 wheels;
uniform vec2 pixels;
attribute vec4 seed;
varying vec2 local;
varying float energy,kind;
${xp}
void main() {
  vec2 quad=position.xy;
  mat3 frame=transpose(mat3(riderInverse));
  vec3 body=frame*(-riderInverse[3].xyz);
  local=quad;
  #ifdef TYRES
    // Eject a small fan from each contact patch. The forward motion of
    // the contact frame is subtracted once from each ballistic trajectory.
    float cycle=season*floor(741.+seed.x*397.)/${360 .toFixed(2)}+seed.y;
    float t=fract(cycle)*.31;
    float size=fract(seed.x*9.714+seed.z);
    float side=seed.z<.5?-1.:1.;
    float water=air.y;
    float lift=.36+1.19*pow(size,2.)+.31*water;
    float lateral=side*(.39+.974*abs(seed.z-.5));
    float along=wheels.z*(.46+.78*seed.x);
    vec3 p=vec3(seed.w<.5?wheels.x:wheels.y,.005,.018*side);
    p+=t*vec3(-along,lift-4.905*t,lateral);
    vec3 view=(viewMatrix*vec4(body+frame*p,1.)).xyz;
    float span=(.0025+.0047*seed.z)*(1.+.77*air.z);
    float px=max(.00001,-2.*view.z/(pixels.y*projectionMatrix[1][1]));
    vec2 dir=normalize((mat3(viewMatrix)*frame*vec3(-along,lift-9.81*t,lateral)).xy+vec2(.0001));
    view.xy+=max(px,span)*(quad.x*vec2(dir.y,-dir.x)+quad.y*dir*(1.4+1.7*water));
    energy=(water+.827*air.z)*min(1.,span/px)*smoothstep(.0,.029,t)*(1.-smoothstep(.03,.181,t))*smoothstep(.0,.023,p.y);
    kind=1.;
  #else
    vec2 cell=vec2(float(gl_InstanceID%56),float(gl_InstanceID/56))-28.;
    vec2 id=floor(cameraPosition.xz*2.73)+cell;
    vec3 rnd;
    vec3 drop=raindrop(id,0,.218,rnd);
    vec2 xz=(id+drop.xy)/2.73;
    vec3 u=(riderInverse*vec4(xz.x,body.y,xz.y,1.)).xyz;
    vec3 f=frame[0];
    bool lake=u.z<-4.;
    float bank=1.-smoothstep(1.287,1.564,abs(u.z));
    float road=bank*(1.-smoothstep(3.1,4.39,abs(u.x)));
    float level=lake?-.48:body.y+f.y*u.x;
    float extent=1.-smoothstep(7.2,9.96,distance(cameraPosition.xz,xz));
    energy=extent*air.y*(lake?1.:road);
    float t=drop.z*${360 .toFixed(2)}/512.;
    vec3 fall=vec3(4.47,-9.64,1.79);
    vec3 p=vec3(xz.x,level+.006,xz.y);
    vec3 view=(viewMatrix*vec4(p,1.)).xyz;
    float px=max(.00001,-2.*view.z/(pixels.y*projectionMatrix[1][1]));
    if(t<0.) {
      float streak=.0093+.0027*rnd.z;
      view+=mat3(viewMatrix)*fall*(t+.5*streak*(quad.y-1.));
      vec2 down=normalize((mat3(viewMatrix)*fall).xy+vec2(.0001));
      view.xy+=vec2(down.y,-down.x)*quad.x*max(px*1.13,.00163);
      energy*=.69*smoothstep(-.146,-.075,t)*min(1.,.00163/px);
      kind=1.;
    } else {
      float age=t/(.064+.031*rnd.y);
      float lift=4.*age*(1.-age);
      view.y+=(.017+.028*rnd.z)*max(.0,lift);
      view.xy+=quad*vec2(.018+.032*age,.032)*(.76+.55*rnd.y);
      energy*=.91*(1.-smoothstep(.31,1.,age));
      kind=2.;
    }
  #endif
  if(energy<.006)gl_Position=vec4(0.,0.,2.,1.);
  else gl_Position=projectionMatrix*vec4(view,1.);
}
`,vp=`
varying vec2 local;
varying float energy,kind;
void main() {
  float r=length(local);
  float shine=1.-smoothstep(.16,.99,r);
  if(kind>1.5) {
    float a=abs(local.x);
    float cusp=abs(a-.382-.354*local.y);
    float spur=(1.-smoothstep(.048,.173,cusp))*(1.-smoothstep(.173,.682,abs(local.y+.16)));
    float spark=1.-smoothstep(.039,.193,length(vec2(a-.732,local.y-.692)));
    shine=clamp(.64*spur+.97*spark+.64*shine,0.,1.);
  }
  vec3 ink=mix(vec3(.233,.626,.971),vec3(1.114,1.194,1.26),shine);
  gl_FragColor=vec4(ink,energy*shine);
  #include <colorspace_fragment>
}
`;function Tc(i,e,t,n,s,r,a){let o=iu(i,e,t,s,r,a),l=Float32Array.from({length:4*t},n);return o.geometry.setAttribute("seed",new nn(l,4)),o}function iu(i,e,t,n,s,r){let a=new Ei;a.setIndex([0,1,2,0,2,3]),a.setAttribute("position",new st(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.instanceCount=t;let o=new Xe({uniforms:e,defines:n,vertexShader:s,fragmentShader:r,transparent:!0,depthWrite:!1}),l=new it(a,o);return l.name=i,l.frustumCulled=!1,l.renderOrder=24,l.visible=!1,l}function yp(i,{road:e,drive:t},n){let s=vr(e);function r(R,F){let{position:P}=s.at(s.length*R/360);return new C(P.x,P.z,F)}let a=[r(ws.fog,129),r(ws.rain,142),r(ws.snow,174)],o=cp(s,ws.rain,a[1]),l={value:0},c=new C,h=new C,u=73031,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296),f=Uint8Array.from({length:16384*4},()=>256*d()),g=new hn(f,128,128);g.wrapS=g.wrapT=fn,g.magFilter=g.minFilter=bt,g.needsUpdate=!0;let v={value:0},m={value:new C},p={season:v,year:m,moisture:l,fronts:{value:h},air:{value:c},banks:{value:a},vapour:{value:g}},y={value:new C(t.hubs[0],t.hubs[1],s.length/360)},M={...p,wheels:y,riderInverse:n.riderInverse,pixels:n.pixels},x=Tc("Northern bay · rain",M,82800,d,{},pp,mp),_=Tc("Western woods · snow",M,95800,d,{SNOW:1},pp,mp),w=Tc("Rain · impacts",M,3136,d,{},gp,vp),E=Tc("Wheel spray",M,489,d,{TYRES:1},gp,vp);i.add(x,_,w,E);let{smoothstep:b}=ct;function A(R,F,P){v.value=P%360,l.value=R==="figure"?0:o(v.value),up(R==="figure"?0:v.value,m.value),h.set(1,b(m.value.x,0,.39),b(m.value.y,0,.42));let N=R==="figure"?0:1-b(F.y,17,64);for(let I=0;I<3;I++){let{x:D,y:k,z:U}=a[I],W=Math.hypot(F.x-D,F.z-k);c.setComponent(I,(1-b(W/U,[.35,.42,.48][I],1))*N)}return c.multiply(h),x.visible=c.y>0,_.visible=c.z>0,w.visible=x.visible,E.visible=x.visible||_.visible,x.visible}return{uniforms:p,update:A}}var yn={shear:.38,lift:.05,first:6.52,second:10.1},su=`
  vec3 trail(vec3 rest, inout vec3 n, float clock, float pedal, float fly) {
    float d=-.053-rest.x;
    float contact=smoothstep(.328,.612,d)*(1.-smoothstep(.873,1.116,d))*(1.-smoothstep(1.404,1.538,rest.y));
    float gain=smoothstep(.063,1.11,d)*(1.-.731*contact);
    vec2 section=mix(vec2(1.46,0.),rest.yz,${yn.shear});
    float delay=-3.94*d+.87*section.x+2.27*section.y+${Ne(2.16).toFixed(9)}*clock;
    float crosswind=.089*(.881+.246*cos(clock*${Ne(.837).toFixed(9)}))*smoothstep(.18,1.344,d)*(1.-.504*contact);
    vec2 drift=crosswind*vec2(.256*cos(delay),sin(delay));
    float a=-${yn.first}*d+6.8*section.y+2.7*section.x+${Ne(4.87).toFixed(9)}*clock+.31*sin(pedal);
    float b=-${yn.second}*d-6.2*section.x+4.1*section.y+${Ne(7.34).toFixed(9)}*clock;
    float lift=${yn.lift}*(.862+.236*sin(clock*${Ne(2.64).toFixed(9)}))*gain;
    n.x-=lift*(n.y*(${yn.first}*cos(a)+.387*${yn.second}*cos(b))+n.z*(.52*${yn.second}*cos(b)-.58*${yn.first}*sin(a)));
    n.x-=3.94*crosswind*(n.z*cos(delay)-.256*n.y*sin(delay));
    rest.yz+=(drift+lift*vec2(sin(a)+.387*sin(b),.58*cos(a)+.52*sin(b)))*(1.+.24*fly);
    return rest;
  }
`,Sp=`
  vec3 tipWind(vec3 p, inout vec3 n, float clock, float anchor) {
    float f=.0163*smoothstep(.006,.196,anchor-p.y);
    float angle=26.*p.y+8.89*p.x+6.12*p.z+clock*${Ne(5.69).toFixed(9)};
    vec2 wave=f*vec2(sin(angle),cos(angle));
    n.y-=14.5*(n.x*wave.y-.631*n.z*wave.x);
    return p+vec3(wave.x,.521*wave.y,.631*wave.y);
  }
`,Ny=`
  uniform highp sampler2D guides;
  uniform highp usampler2D strands3D;
  uniform float seconds,phase;
  uniform vec2 viewport;
  attribute vec4 follicle;
  attribute vec4 variation;
  attribute vec3 slip;
  varying vec3 colour;
  varying float opacity;
  varying float across;
  varying vec3 worldP;
  ${su}
  vec3 wind(vec3 rest,float t,float fly) {
    #if LONG
      vec3 unused=vec3(0.);
      rest=trail(rest,unused,seconds,phase,fly);
    #else
      float flutter=sin(${Ne(7.78).toFixed(9)}*seconds-7.41*t+2.1*variation.y);
      float freeEnd=smoothstep(.38,1.,t)*(.00029+.0014*fly);
      rest+=vec3(-.46*flutter,.47*flutter+.32*sin(12.*t+${Ne(9).toFixed(9)}*seconds),.71*flutter)*freeEnd;
    #endif
    return rest;
  }

  vec3 station(ivec2 address,vec3 origin,float fly) {
    vec4 path=vec4(texelFetch(strands3D,address,0));
    vec3 rest=origin+(path.xyz-32768.)*.000004;
    return wind(rest,path.a/65535.,fly);
  }

  void main(){
    int j=int(position.x);
    int width=textureSize(guides,0).x;
    int row=int(follicle.x)*4;
    float t=position.z;
    vec4 center=texelFetch(guides,ivec2(j,row),0);
    vec4 basisX=texelFetch(guides,ivec2(j,row+1),0);
    vec4 basisY=texelFetch(guides,ivec2(j,row+2),0);
    float fly=slip.x;
    float bend=variation.y;
    float root=smoothstep(.0,.16,t);
    float twine=sin(6.9*t+bend)+.37*sin(16.28*t-2.*bend);
    float a=follicle.y+follicle.w*t+(.034+.111*fly)*twine;
    float sa=sin(a),ca=cos(a);
    vec3 u=basisX.xyz,v=basisY.xyz;
    ivec2 start=ivec2((gl_InstanceID%${16})*width,gl_InstanceID/${16});
    vec3 strand=station(start+ivec2(j,0),center.xyz,fly);
    // Bent wisps do not share the parent tangent. Use the two actual
    // neighbours after wind, clamped at either end of this same strand.
    int lo=max(j-1,0),hi=min(j+1,width-1);
    vec3 before=station(start+ivec2(lo,0),texelFetch(guides,ivec2(lo,row),0).xyz,fly);
    vec3 after=station(start+ivec2(hi,0),texelFetch(guides,ivec2(hi,row),0).xyz,fly);
    vec3 tangent=normalize(after-before);
    vec3 normal=normalize(u*ca*center.a+v*sa);
    normal-=.74*tangent*dot(tangent,normal);
    vec4 world=modelMatrix*vec4(strand,1.);
    worldP=world.xyz;
    vec3 T=normalize(mat3(modelMatrix)*tangent);
    vec3 V=isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(cameraPosition-worldP);
    vec3 N=normalize(mat3(modelMatrix)*normal);
    vec3 edge=cross(T,V);
    edge*=inversesqrt(dot(edge,edge)+.000004);
    vec4 clip=projectionMatrix*viewMatrix*world;
    float px=max(.0000001,clip.w*2./(viewport.y*projectionMatrix[1][1]));
    float taper=(1.-smoothstep(.731,1.,t))*(.38+.62*root);
    float mm=variation.z*taper*(.93+.067*twine);
    float coverage=clamp(mm/px,0.,1.);
    float extent=max(px*.62,mm*.695);
    // Filter a subpixel fibre by area. Interpolate the tonal response over
    // its length to keep fast movement stable even at full-scene distances.
    clip.xy+=projectionMatrix[0][0]*vec2(1.,viewport.x/viewport.y)*
        (mat3(viewMatrix)*edge).xy*position.y*extent;
    gl_Position=clip;
    vec3 L=normalize(mat3(modelMatrix)*vec3(.35,.88,-.56));
    vec3 R=normalize(mat3(modelMatrix)*vec3(-.52,.824,-.71));
    vec3 H=normalize(L+V);
    float facing=max(0.,dot(N,V));
    float diffuse=clamp(.48+.44*dot(N,L),.08,1.);
    float rim=pow(1.-facing,2.15)*smoothstep(-.47,.647,dot(N,R));
    float gleam=pow(1.-abs(dot(normalize(R+V),T)),9.)*smoothstep(-.57,.76,dot(N,R));
    float dotT=dot(H,T);
    float rough=variation.x*.026+.02*twine;
    float gloss=exp(-pow(abs(dotT-.085+rough)*7.,2.));
    float soft=exp(-pow(abs(dotT+.23-rough)*3.67,2.));
    float glow=clamp(.26*soft+.47*gloss+.4*gleam+.53*rim,0.,1.);
    // Neighbouring strands inherit the copper, with occasional dark lines
    // and loose sunlit ends. Keep the pale and auburn fibres distinct.
    float shade=basisY.a;
    float gold=smoothstep(.674,.964,variation.w);
    float red=.57+.43*smoothstep(.025,.34,variation.w);
    vec3 dye=mix(vec3(.078,.006,.003),vec3(.854,.112,.011),variation.w*red);
    dye=mix(dye,vec3(1.14,.414,.047),gold);
    dye*=mix(.796,1.,diffuse)*(1.-.177*step(2.5,shade));
    colour=mix(dye,vec3(1.31,.698,.203),glow*(.068+.58*variation.w+.27*gold));
    colour+=vec3(.42,.22,.029)*fly*(.2+.8*variation.w);
    float contrast=.164+.195*gold+.144*(1.-smoothstep(.066,.314,variation.w));
    opacity=coverage*(contrast+.17*abs(variation.x)+.205*fly)*(.65+.35*facing);
    opacity*=smoothstep(.012,.232,t)*(1.-smoothstep(.87,1.,t));
    across=position.y;
  }
`,ky=`
  varying vec3 colour;
  varying float opacity;
  varying float across;
  varying vec3 worldP;
  uniform vec3 air;
  ${Qi}
  uniform mat4 nearLight;
  uniform sampler2D nearDepth;
  #ifdef SEPARATE_SILK
    uniform sampler2D surfaceDepth;
    uniform float focalDistance;
    layout(location=1) out highp vec4 hairDepth;
  #endif
  void main(){
    float alpha=opacity*(1.-.68*smoothstep(.49,1.,abs(across)));
    if(alpha<.012)discard;
    #ifdef SEPARATE_SILK
      if(gl_FragCoord.z>texelFetch(surfaceDepth,ivec2(gl_FragCoord.xy),0).r)discard;
      // Blend colour and view-space depth with the same coverage. No
      // strand may occlude a later one by writing to the depth buffer.
      float depth=1./(1.+focalDistance*gl_FragCoord.w);
      hairDepth=vec4(vec3(depth),alpha);
    #endif
    vec3 q=(nearLight*vec4(worldP,1.)).xyz*.5+.5;
    vec2 inc=1./vec2(textureSize(nearDepth,0));
    vec3 dz=q.z-vec3(texture2D(nearDepth,q.xy).r,
                    texture2D(nearDepth,q.xy+inc*vec2(1.24,-.97)).r,
                    texture2D(nearDepth,q.xy+inc*vec2(-.87,1.36)).r);
    float shadow=dot(vec3(1./3.),smoothstep(vec3(.000061),vec3(.000393),dz));
    vec3 lit=mix(vec3(1.2,1.154,1.1),vec3(.542,.443,.37),shadow);
    gl_FragColor=vec4(lakeLight(colour*lit,air),alpha);
    #include <colorspace_fragment>
  }
`;function wp({data:i,width:e,height:t},n,s){let r=new hn(i,e,t,n,s);return r.magFilter=r.minFilter=St,r.onUpdate=a=>{a.image.data=null},r.needsUpdate=!0,r}var Rc=5;function Mp(i,{table:e,paths:t,attributes:n,count:s},r,{nearDepth:a,nearLight:o,air:l}){let c=e.width-1,h=[],u=[];for(let m=0;m<=c;m++){h.push(m,-1,m/c,m,1,m/c);let p=2*m;m&&u.push(p-2,p-1,p,p,p-1,p+1)}let d=new Ei;d.setAttribute("position",new st(Float32Array.from(h),3)),d.setIndex(u);for(let{name:m,array:p,size:y}of n)d.setAttribute(m,new nn(p,y));let f={nearDepth:a,nearLight:o,air:l,guides:{value:wp(e,Yt,Bt)},strands3D:{value:wp(t,hr,Yi)},seconds:{value:0},phase:{value:0},viewport:{value:new Te}},g=new Xe({vertexShader:Ny,fragmentShader:ky,defines:{LONG:r?1:0},uniforms:f,transparent:!0,depthTest:!0,depthWrite:!1,side:ot});g.forceSinglePass=!0;let v=new it(d,g);return v.name=r?"Trailing silk":"Parted copper",v.frustumCulled=!1,v.renderOrder=15,v.layers.enable(Rc),i.add(v),d.instanceCount=s,v.onBeforeRender=(m,p,y)=>{let M=m.domElement;f.viewport.value.set(M.width,M.height);let x=y.isOrthographicCamera?1:y.position.distanceTo(i.localToWorld(v.position.clone().set(.06,1.61,0))),_=y.projectionMatrix.elements[5]*M.height/(2*x);d.instanceCount=Math.floor(s*Math.min(1,Math.max(.16,_/(r?1110:1760))))},(m,p,y)=>{v.visible=y!=="lake"&&y!=="water"&&y!=="town",f.seconds.value=m,f.phase.value=p}}function Ap(i,e,t,n){if(!e?.length)throw new Error("没有找到发丝导向曲线，请重新生成模型。");let s=i.get("locks").children[0].material.uniforms,[r,a]=n||[eu(e.filter(([c])=>!c),!1,t),eu(e.filter(([c])=>c),!0,t)],o=Mp(i.get("head"),r,!1,s),l=Mp(i.get("locks"),a,!0,s);return(c,h,u)=>{o(c,h,u),l(c,h,u)}}function Ep(i,e){if(e===1){if(i.startsWith("Pearl lawn"))return 30;if(i==="Sunset faille")return 31;if(i.startsWith("Cacao velvet"))return 32;if(i.startsWith("Lemon gilt"))return 33;if(i.startsWith("Cloisonne"))return 34}if(/Ivory cotton|Lace • vanilla|Tangerine twill/.test(i))return 13;if(/Espresso ribbon|Plum satin|Dark roast silk|Cocoa silk|Cloud silk/.test(i))return 14}var Tp=`
  if(style==34){
    float enamel=dot(localN,normalize(vec3(.755,.581,.39)));
    float golden=smoothstep(-.125,.15,enamel)*(.71+.29*vis);
    return value*mix(vec3(.867,.424,.25),vec3(1.243,1.121,.87),golden)
      +vec3(.158,.142,.063)*pow(1.-view,3.);
  }
  if(style>=30 && style<=33) {
    vec3 lightDir=normalize(vec3(.481,.793,.374));
    float slope=dot(localN,lightDir);
    float shine=dot(localN,normalize(lightDir+mat3(riderInverse)*v));
    float nap=(1.-smoothstep(.063,.268,view))*smoothstep(-.33,.67,localN.y-.55*localN.z);
    float edge=1.-smoothstep(.008,.106,view);
    float bevel=smoothstep(.867,.986,shine);
    if(style==30) {
      vec3 dye=mix(vec3(1.),value,.86);
      vec3 white=mix(vec3(.538,.436,.467),vec3(.851,.771,.749),smoothstep(-.64,-.44,slope));
      white=mix(white,vec3(1.034,.99,.975),smoothstep(.063,.139,slope));
      white=mix(white,vec3(1.091,1.106,1.146),smoothstep(.64,.876,slope));
      vec3 lawn=dye*white*mix(.917,1.,vis)+vec3(.092,.102,.119)*bevel;
      return mix(lawn+nap*vec3(.173,.156,.112),vec3(.36,.181,.122),edge*.64);
    }
    if(style==31) {
      vec3 bias=mix(vec3(.591,.379,.447),vec3(.933,.746,.689),smoothstep(-.23,-.166,slope));
      bias=mix(bias,vec3(1.092,1.033,.941),smoothstep(.368,.459,slope));
      vec3 cloth=value*bias*mix(.846,1.,vis);
      cloth+=value*vec3(.156,.418,.413)*bevel;
      return mix(cloth+vec3(.469,.224,.106)*nap,vec3(.243,.026,.006),edge*.58);
    }
    if(style==32) {
      float glossBand=smoothstep(.826,.96,shine)*(1.-smoothstep(.971,1.,shine));
      vec3 velvet=value*mix(vec3(.54,.416,.485),vec3(1.314,1.011,.807),smoothstep(-.012,.06,slope));
      velvet+=vec3(.065,.028,.014)*(nap+.66*glossBand);
      return velvet*mix(.87,1.,vis)*(1.-.39*edge);
    }
    float satin=dot(mat3(riderInverse)*reflect(-v,n),normalize(vec3(.217,.91,.352)));
    float glint=smoothstep(.509,.77,satin)+.74*(1.-smoothstep(.068,.254,abs(satin+.269)));
    vec3 braid=mix(vec3(.633,.236,.021),vec3(1.214,.672,.098),smoothstep(-.424,.055,slope));
    return mix(braid+glint*vec3(.312,.45,.564),vec3(.472,.119,.009),.396*edge);
  }
  if(style==13 || style==14 || style==27 || style==28){
    vec3 dyn=normalize(vec3(.456,.872,.121));
    float form=dot(localN,dyn);
    float spec=dot(localN,normalize(dyn+mat3(riderInverse)*v));
    float key=.71*form+.184*vis+.171*up;
    vec3 folds=mix(vec3(.461,.305,.316),vec3(.786,.554,.482),smoothstep(-.29,-.234,key));
    folds=mix(folds,vec3(1.075,.99,.929),smoothstep(.273,.301,key));
    folds=mix(folds,vec3(1.13,1.101,1.026),smoothstep(.763,.792,key));
    if(style==27)folds=mix(vec3(.64,.591,.79),vec3(1.19,1.09,1.15),smoothstep(-.041,.067,key));
    if(style==28)folds=mix(vec3(.626,.583,.674),vec3(1.444,1.316,1.269),smoothstep(-.136,-.093,key));
    color=value*folds;
    if(style==13&&value.r<.14&&value.b<.14)color=mix(color,color*vec3(1.45,1.29,1.08),.72);
    float rim=(1.-smoothstep(.094,.288,view))*smoothstep(.047,.52,localN.y-localN.z);
    if(style==14) {
      color*=vec3(1.136,.92,.79);
      color+=vec3(.067,.028,.017)*smoothstep(.922,.931,spec)*smoothstep(.48,.714,vis);
    }
    color+=(style==27||style==28?vec3(.194,.168,.29):vec3(.371,.171,.087))*rim;
    color*=1.-.182*(1.-smoothstep(.104,.693,vis));
  }
`;function Rp(i,e){if(i==="Pacific silk · whale")return 39;if(i.startsWith("Hydrangea"))return 24;if(i==="Filaments · indigo satin")return 35;if(i==="Bows · gentian")return 36;if(i==="Steamed rice · grains"||i==="Shiromai")return 37;if(i==="Rice bowl · white glaze")return 38}var Cp=`
  if(style==24 || style==35){
    float crown=.47+.37*localN.y+.17*nl+.09*key;
    float sky=smoothstep(.18,.83,crown);
    vec3 lacquer=value*(.756+.372*sky);
    if(style==35){
      // Lit individual tubes stay blue even in silhouette, with a sliver of
      // cool light where they lift away from the face or the curl beneath.
      float glint=smoothstep(.48,.92,crown+.135*view);
      float halo=pow(1.-view,2.)*sky;
      return value*(.898+.121*key)+vec3(.074,.104,.217)*(.33+glint+.61*halo);
    }
    #ifdef COMBED
      // A continuous circular coordinate on each individual curl. Small
      // changes of width follow the rolled section instead of world space.
      if(abs(fibres.w)>.01){
        float f=fibres.z, seed=38.49*abs(fibres.w);
        float fringe=step(fibres.w,0.);
        float q=fibres.x+.082*fibres.y;
        float warp=.023*sin(5.91*f+seed)+.017*sin(8.88*f+seed*.43+4.45*q);
        float u=q+warp+.062*sin(3.1*q+seed);
        float group=sin(12.1*u+seed+1.96*f)+.54*sin(23.18*u-2.11*f-seed);
        float g=cos(47.7*u+group+seed+1.98*f);
        float comb=155.*u+1.88*group+seed+1.32*cos(22.91*u+seed-3.1*f);
        comb+=1.14*sin(57.*u+seed*.39-4.25*f)+.47*cos(81.11*u-2.12*f);
        float coverage=1.-smoothstep(.0042,.019,fwidth(u));
        float silk=sin(comb)+.48*cos(1.86*comb+4.33*f);
        float ink=sin(93.*u+.76*group+seed-1.23*f);
        float breaks=smoothstep(.06,.73,cos(9.46*f+7.41*u+seed)+g*.31);
        float glints=.23+.77*smoothstep(-.43,.87,sin(16.15*f+seed+3.1*q)+.38*g);
        float pen=smoothstep(.44,1.29,silk)*coverage*glints;
        float under=smoothstep(.358,1.12,-silk)*coverage*(1.-.57*glints);
        float taper=smoothstep(.015,.19,f)*(1.-smoothstep(.84,.998,f));
        float face=smoothstep(.025,.7,view)*taper;
        float rain=smoothstep(-.733,.92,group+.51*sin(9.21*f+seed+q));
        float tuft=(.102*group+.052*g)*(1.-smoothstep(.011,.064,fwidth(q)));
        float family=.23+.77*rain;
        lacquer*=1.+face*(tuft+family*.166*pen-(.229-.123*rain)*under);
        float split=smoothstep(.74,.99,ink)*coverage*breaks;
        lacquer*=1.-.172*face*split;
        // Vary the width, hue and termination of the painted strands. The
        // few outer filaments that leave each curl are separate geometry.
        float sweep=mix(.12,.69,.5+.5*sin(seed+3.42*u));
        float blade=abs(f-sweep)/(.019+.13*rain);
        float stroke=(1.-smoothstep(.12,.99,blade))*smoothstep(.62,.96,g)*face;
        lacquer+=vec3(.104,.172,.319)*stroke;
        // Spaced slivers within a broader painted reflection. Draw fewer
        // lines on distant or end-on locks so that highlights stay stable.
        float bend=.41+.061*cos(seed+2.61*q)+.029*group;
        float crest=1.-smoothstep(.013,.080,abs(f-bend));
        float rim=pow(1.-view,1.63)*smoothstep(.27,.82,crown);
        float glimmer=smoothstep(.36,.86,sky)*(.53+.47*sin(7.14*f+seed));
        float glint=glimmer*pen*.313*family+crest*(.166*pen+.109*max(g,0.));
        float cut=1.-smoothstep(.003,.029,abs(f-bend+.018*ink));
        float spangle=smoothstep(.29,.846,group+.33*g)*cut*coverage;
        float light=glint+.25*spangle+.053*breaks*smoothstep(.27,.97,g);
        vec3 cool=vec3(.138,.231,.496);
        vec3 warm=vec3(.403,.277,.459);
        lacquer+=mix(cool,warm,.51+.49*sin(seed+4.92*f+q))*(light*face+.203*rim);
        float ends=smoothstep(.44,.972,f)*(.098-.058*fringe)*face;
        lacquer+=vec3(.021,.298,.74)*ends*(1.+.57*group);
        lacquer*=1.-.142*(1.-smoothstep(.05,.31,f))*face;
      }else{
        // The small partings under the lace follow the scalp in head space.
        // Integer harmonics meet on the back seam; fade before subpixeling.
        float q=atan(fibres.z,fibres.x)+.17*fibres.y;
        float cluster=cos(31.*q+.75*sin(13.*q));
        float u=236.*q+1.74*cluster+.93*sin(42.*q);
        float shine=sin(u)+.4*cos(2.*u+fibres.y);
        lacquer*=.938+.068*cluster+.079*shine*(1.-smoothstep(.5,2.3,fwidth(u)));
      }
    #endif
    return mix(lacquer,vec3(.021,.017,.108),.604*(1.-smoothstep(.039,.178,view)));
  }
  if(style==39){
    float keylight=dot(localN,normalize(vec3(.451,.813,.39)));
    vec3 ocean=value*mix(vec3(.69,.62,.821),vec3(1.16,1.088,1.13),smoothstep(-.02,.066,keylight));
    ocean+=vec3(.069,.107,.212)*smoothstep(.802,.897,keylight)*smoothstep(.379,.799,vis);
    float silver=smoothstep(.712,.951,localN.y+.188*localN.x)*(1.-smoothstep(.138,.456,view));
    return mix(ocean+silver*vec3(.19,.367,.433),vec3(.019,.008,.069),.628*(1.-smoothstep(.032,.127,view)));
  }
  if(style==36){
    float satin=dot(localN,normalize(vec3(.52,.73,.52)));
    vec3 c=mix(vec3(.054,.105,.492),vec3(.182,.481,.983),smoothstep(-.055,.12,satin));
    c+=vec3(.142,.192,.22)*smoothstep(.81,.926,satin);
    return mix(c,vec3(.028,.069,.179),.81*(1.-smoothstep(.014,.185,view)));
  }
  if(style==37){
    float lift=smoothstep(-.54,.862,localN.y+.366*localN.z);
    vec3 grain=mix(vec3(.918,.801,.774),vec3(1.026,.992,.941),lift);
    grain*=.83+.17*value;
    return grain+vec3(.133,.12,.117)*smoothstep(.718,.927,nl);
  }
  if(style==38){
    float light=smoothstep(-.908,.317,localN.y);
    vec3 glaze=mix(vec3(.592,.536,.726),vec3(1.06,1.03,1.043),light);
    vec3 reflection=mat3(riderInverse)*reflect(-v,n);
    float beam=1.-smoothstep(.146,.201,abs(reflection.x-.294*reflection.y-.017));
    return glaze+vec3(.117,.116,.134)*beam+.124*pow(1.-view,3.);
  }
`,Pp=`
        float x=clamp((h-87.5)/55.6,-1.,1.);
        float k=max(0.,1.-x*x);
        float mid=375.+4.8*x;
        float seam=379.-3.27*x+12.84*pow(k,.926);
        float top=mix(mid-42.4*pow(k,.666)*(1.-.129*x),seam,shut);
        float bottom=mix(mid+26.2*pow(k,.386)+4.31*pow(k,.78)*x,seam,shut);
        float row=clamp((p.z-top)/max(.001,bottom-top),0.,1.);
        vec3 paper=mix(vec3(1.,.964,.978),vec3(.823,.671,.776),.422*pow(abs(x),4.));
        paper=mix(paper,vec3(.642,.485,.669),.78*(1.-smoothstep(.153,.239,row-.04*x)));
        vec2 q=vec2((p.y-s*77.)/34.8,(p.z-374.8)/39.6)-gaze;
        q.x*=1.-.028*profile;
        float d=length(q);
        float a=atan(q.y,q.x);
        float focus=1.-smoothstep(.051,.181,fwidth(a));
        float shape=q.y+.023*cos(5.*a+2.*d)*smoothstep(.19,.52,d);
        vec3 c=mix(vec3(.004,.003,.033),vec3(.029,.044,.242),smoothstep(-.782,-.244,shape));
        c=mix(c,vec3(.136,.319,.93),smoothstep(-.22,.58,shape));
        // A fan of broken sapphire strokes. Desaturate towards the raised
        // reflection of the water, and keep an inked rim under the eyelid.
        float ray=cos(23.*a+.63*sin(8.*a)-1.7*d)+.57*sin(39.*a+.92*d);
        float jewel=sin(12.*a+1.48*d)*.073+.027*focus*ray;
        float cup=length((q-vec2(.036,.847))*vec2(.864,1.156));
        float fan=smoothstep(.184,.44,d)*(1.-smoothstep(.686,.90,d));
        c*=1.+.163*ray*focus*fan;
        c=mix(c,vec3(.124,.527,1.09),.77*line(cup+jewel,.719));
        c=mix(c,vec3(.272,.738,1.064),.754*line(cup-.41*jewel,.514));
        c+=vec3(.312,.226,.116)*spot(q,vec2(.05,.611),vec2(.38,.202));
        c+=vec3(.27,.34,.26)*line(abs(d-.793-.46*jewel),.026)*smoothstep(.048,.367,q.y);
        c+=vec3(.071,.099,.134)*smoothstep(.39,1.53,ray)*focus*fan*smoothstep(-.16,.09,q.y);
        c=mix(c,mix(vec3(.009,.005,.045),vec3(.036,.065,.295),smoothstep(-.37,.81,q.y)),smoothstep(.842,.983,d));
        vec2 pupil=vec2((q.x-.004)*1.156,q.y+.013);
        c=mix(c,vec3(.006,.003,.041),line(length(pupil),.339));
        c=mix(c,mix(vec3(.009,.009,.063),vec3(.081,.183,.544),smoothstep(-.091,.329,q.y)),line(length(pupil),.289));
        c+=vec3(.095,.126,.232)*spot(q,vec2(.0,.252),vec2(.125,.066));
        c*=.571+.429*smoothstep(.055,.286,row);
        vec2 g=q+.341*gaze+.017*vec2(sin(${Ne(2.58).toFixed(9)}*seconds),cos(${Ne(2.1).toFixed(9)}*seconds));
        vec2 halo=mat2(.915,.403,-.403,.915)*(g-vec2(-.335,-.493));
        c+=vec3(.281,.256,.31)*spot(halo,vec2(.0),vec2(.41,.239));
        c=mix(c,vec3(.346,.459,.988),.447*dotAt(g,vec2(.214,-.554),vec2(.308,.152)));
        c+=vec3(.17,.142,.208)*spot(g,vec2(.26,-.574),vec2(.327,.26));
        float pin=.211+.034*sin(${Ne(3.671).toFixed(9)}*seconds);
        float flare=dotAt(halo,vec2(-.02,-.024),vec2(.228,.186))
            +dotAt(g,vec2(-.086,-.302),vec2(.062,.054))
            +dotAt(g,vec2(.472,-.461),vec2(.066,.042))
            +dotAt(g,vec2(-.69,.368),vec2(.091,.038))
            +dotAt(g,vec2(.72,.378),vec2(.111,.051))
            +star(g,vec2(.581,.425),pin)+star(g,vec2(-.343,.507),.104)
            +star(g,vec2(-.423,-.543),.187);
        c=mix(c,vec3(1.142,1.184,1.21),min(1.,flare));
        c=mix(paper,c,line(d,.986));
        c=mix(c,vec3(.031,.009,.056),smoothstep(.682,.976,shut));
`,Ip=`
          #if ZONE==0
            float h=abs(p.y);
            vec2 face=vec2(h,p.z);
            float edge=1.-smoothstep(18.,119.,p.x);
            float shade=1.-smoothstep(277.,369.,p.z);
            c=mix(vec3(1.012,.891,.853),vec3(1.025,.569,.536),clamp(.52*edge+.513*shade,0.,1.));
            float blush=(1.-edge)*spot(face,vec2(104.,421.),vec2(48.,21.));
            c=mix(c,vec3(1.055,.246,.299),blush*(.418+.101*smile));
            float pos=(h-.39*(p.z-422.)-106.)/8.41;
            float tick=floor(pos+.5);
            float mask=1.-smoothstep(.35,1.,length(vec2(pos/3.96,(p.z-425.+1.88*sin(2.45*tick))/11.)));
            c*=1.-vec3(.0,.185,.144)*blush*mask*line(abs(pos-tick),.083);
            c=mix(c,vec3(.503,.094,.161),.19*(1.-edge)*spot(face,vec2(86.,333.),vec2(44.,13.)));
            c=mix(c,vec3(.653,.216,.196),.383*dotAt(face,vec2(0.,399.),vec2(1.26,.92))*(1.-edge));
            c=mix(c,vec3(1.,.654,.531),smoothstep(494.,508.,p.z)*.56);
          #elif ZONE==2
            c=mix(vec3(.345,.026,.064),c,smoothstep(.061,.309,smile));
          #endif
`;function Lp(i,e,t){let n=t.map(({origin:[a,o,l],angle:c,places:h})=>{let u=e.filter(({userData:{part:m,screened:p}})=>m===8&&p&&Math.abs(a-p[0])<1e-4&&Math.abs(l-p[1])<1e-4);if(!u.length)throw new Error("花田缺少对应的植被模型。");let d=new ye().makeRotationY(-c).multiply(new ye().makeTranslation(-a,-o,-l)),f=h.map(([m,p,y,M,x,_,w])=>({x:m,z:y,matrix:new ye().makeRotationY(M+c).scale(new C(x,_,w)).setPosition(m,p,y)})),g=u.map(m=>{let p=m.material.clone();p.uniforms=m.material.uniforms,p.defines={CLUSTER:1};let y=new ds(m.geometry,p,h.length);y.name="Flowers · "+m.name,y.frustumCulled=!1,i.add(y);let M=new ye().multiplyMatrices(d,m.matrixWorld);return m.geometry.computeBoundingSphere(),{copy:y,anchor:M}}),v=new qt;for(let{copy:m,anchor:p}of g)v.union(m.geometry.boundingSphere.clone().applyMatrix4(p));for(let m of f)m.bounds=v.clone().applyMatrix4(m.matrix),m.bounds.radius+=.06;return{plots:f,siblings:g}}),s=new ye,r=new Ln;return(a,o)=>{let l=o.position;r.setFromProjectionMatrix(s.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));let c=a==="ride"||a==="basket"||a==="face"||a==="water";for(let{plots:h,siblings:u}of n){let d=0;if(c){for(let{x:f,z:g,matrix:v,bounds:m}of h)if(!((l.x-f)**2+(l.z-g)**2>1936||!r.intersectsSphere(m))){for(let{copy:y,anchor:M}of u)s.multiplyMatrices(v,M),y.setMatrixAt(d,s);d++}}for(let{copy:f}of u)f.visible=d>0,f.count=d,d&&(f.instanceMatrix.needsUpdate=!0)}}}function Uy(i,e){let t=[],n=[],s=[];function r(l,c,h,u,d){return t.push(l,c,h),n.push(u,d),t.length/3-1}function a(l,c,h){let u=Math.cos(c),d=Math.sin(c),f;for(let[g,v,m,p,y]of l){let M=t.length/3;for(let x of[-1,0,1]){let _=v*x*h,w=g*h;r(u*_+d*w,u*w-d*_,m+y*x*x+.043*x*_*w,p,x)}if(f!==void 0)for(let x=0;x<2;x++){let _=f+x;s.push(_,_+1,_+3,_+1,_+4,_+3)}f=M}}if(i){let l=[[0,.017,0,.41,0],[.181,.087,.034,.39,-.039],[.439,.171,.025,.56,-.08],[.413,.084,.031,.63,-.069],[.638,.126,.088,.76,-.088],[.605,.064,.078,.67,-.075],[.805,.073,.147,.91,-.079],[.779,.043,.143,.85,-.052],[1,.001,.247,.93,-.002]];for(let c=-3;c<=3;c++)a(l,c*.699,1-c*c*.052);a([[0,.021,0,.12,0],[.37,.016,.03,.09,0],[.706,.007,.011,.08,0]],Math.PI,1)}else{let l=[[0,.019,0,.13,0],[.294,.172,.037,.49,.05],[.604,.341,.084,.72,.099],[.823,.337,.178,.89,.078],[.961,.204,.237,.96,.047],[.914,.002,.226,.98,.035]],c=[[0,.054,0,.47,.01],[.25,.294,.026,.62,.1],[.55,.363,.086,.82,.196],[.801,.321,.229,.92,.156],[.979,.177,.304,.93,.047],[.903,.001,.247,.97,.023]];if(e){for(let u=0;u<5;u++)a(l,u*1.256637,1+.083*Math.sin(4*u));let h=r(0,0,.119,2,0);for(let u=0;u<=9;u++){let d=u*Math.PI*2/9,f=r(.157*Math.cos(d),.157*Math.sin(d),.072,2,0);u&&s.push(h,f-1,f)}}else a(c,0,1)}let o=new Ei;return o.setAttribute("position",new st(Float32Array.from(t),3)),o.setAttribute("tint",new st(Float32Array.from(n),2)),o.setIndex(s),o}var Oy=`
attribute vec2 tint;
attribute vec4 seed;
#ifndef DRIFT
  attribute vec3 home;
#endif
uniform vec3 year, air;
uniform float season;
uniform mat4 riderInverse;
uniform bool mirrorPass;
uniform vec4 mirrorPlane;
varying vec2 dye;
varying vec3 pt;
varying float glow,ratio;
const float tau=6.283185307;
mat2 rot(float a) {
  float s=sin(a),c=cos(a);
  return mat2(c,s,-s,c);
}
float distanceToFace(vec3 p,vec3 eye,vec3 ray,float depth) {
  vec3 h=p-eye;
  float d=max(.0,dot(h,ray));
  return length(h-ray*d)+max(.0,depth-d-.19);
}
void main() {
  float loop=season/${360 .toFixed(1)};
  float cycle=tau*loop;
  vec3 blade=position;
  vec3 place;
  float spin=seed.w*tau;
  float tilt=seed.z*tau;
  float ink=fract(seed.y*227.65+.284*seed.w);
  float size=fract(seed.z*57.6+seed.x*3.91);
  float bulb=fract(seed.y*24.76+seed.w*52.);
  #ifdef MAPLE
    float growth=smoothstep(bulb*.824,bulb*.824+.168,year.x);
    float radius=.029+.044*size;
  #else
    float growth=smoothstep(bulb*.824,bulb*.824+.168,year.z);
    float radius=.023+.021*size;
  #endif
  #ifdef DRIFT
    // Give the large tumbling petals a shorter orbit near the road. The back
    // layer stays small, so the foreground keeps a distinct sense of speed.
    float nearWind=step(.72,fract(seed.x*31.731+seed.w));
    vec3 box=mix(vec3(19.,7.8,19.),vec3(12.,6.6,12.),nearWind);
    radius*=1.+.52*nearWind;
    float wave=cycle*floor(113.+129.*fract(seed.w*33.7))+spin;
    float wobble=cycle*floor(46.+seed.z*79.)+tilt;
    float angle=tau*seed.x;
    // Continuous trajectories in world space. Wrap only outside the
    // feathered cell. Flutter recedes and then falls in the eddy.
    vec3 rate=vec3(floor(14.+seed.w*17.),-floor(21.+15.*seed.y),floor(2.+seed.z*5.));
    #ifdef MAPLE
      rate.y-=6.;
    #endif
    vec3 sway=vec3(.315*sin(wobble)+.13*cos(wave),.168*cos(wobble)+.038*sin(wave),
                   .41*cos(wobble+angle)+.119*sin(wave));
    sway+=vec3(.871,.224,.376)*sin(29.*cycle+seed.z*.87);
    vec3 delta=(fract(seed.xyz+rate*loop+(sway-cameraPosition)/box+.5)-.5)*box;
    place=cameraPosition+delta;
    float depth=length(delta);
    float height=(riderInverse*vec4(place,1.)).y;
    growth*=smoothstep(.09,.32,height)*(1.-smoothstep(.36,.495,max(abs(delta.y)/box.y,length(delta.xz)/box.x)));
    growth*=smoothstep(.75,1.68,depth);
    vec3 eye=(riderInverse*vec4(cameraPosition,1.)).xyz;
    vec3 ray=mat3(riderInverse)*normalize(delta);
    float face=min(distanceToFace(vec3(-.018,1.526,0.),eye,ray,depth),
                   distanceToFace(vec3(-.812,1.126,.03),eye,ray,depth));
    growth*=smoothstep(.151,.28,face);
    growth*=1.-.79*air.y;
    blade.y-=.58;
    blade.xy=rot(spin+cycle*floor(61.+seed.y*229.))*blade.xy;
    blade.yz=rot(.918+.684*cos(wave)+tilt)*blade.yz;
    blade.xz=rot(angle+.54*sin(wobble))*blade.xz;
    glow=.88+.22*cos(wave+.38);
  #else
    place=home;
    float range=distance(cameraPosition,home);
    growth*=1.-smoothstep(12.,18.,range);
    #ifdef BRANCH
      float h=max(.0,home.y);
      float lift=.011*min(1.6,h*h);
      place.x+=lift*(sin(home.x*1.63+home.z*3.6+season*2.2)+.53*cos(home.x*5.3+home.z*7.+season*4.72));
      place.z+=lift*.57*cos(home.x*2.61+home.z*2.73+season*2.65);
      blade.xy=rot(spin)*blade.xy;
      blade.yz=rot(tilt+.18*sin(3.48*season+seed.y*23.))*blade.yz;
      blade.xz=rot(seed.x*tau)*blade.xz;
      radius*=1.48;
      glow=.72+.38*seed.y;
    #else
      blade.xy=rot(spin)*blade.xy;
      blade.z*=.364;
      blade.yz=vec2(blade.z,blade.y);
      glow=.738+.249*seed.y;
    #endif
  #endif
  dye=tint;
  ratio=ink;
  pt=place+blade*radius*growth;
  vec3 where=pt;
  if(mirrorPass)where-=2.*dot(mirrorPlane,vec4(where,1.))*mirrorPlane.xyz;
  gl_Position=growth>.012?projectionMatrix*viewMatrix*vec4(where,1.):vec4(3.,3.,3.,1.);
}
`,zy=`
varying vec2 dye;
varying vec3 pt;
varying float glow,ratio;
uniform vec3 air;
uniform sampler2D nearDepth,farDepth;
uniform mat4 nearLight,farLight;
void main() {
  vec3 n=normalize(cross(dFdx(pt),dFdy(pt)));
  float light=abs(dot(n,normalize(vec3(.5,.87,.4))));
  float edge=smoothstep(.73,1.,abs(dye.y));
  #ifdef MAPLE
    float yellow=smoothstep(.14,.87,ratio);
    vec3 heart=mix(vec3(.314,.001,.004),vec3(.608,.109,.003),yellow);
    vec3 tip=mix(vec3(1.207,.063,.009),vec3(1.317,.814,.057),yellow);
    vec3 c=mix(heart,tip,dye.x);
    c+=vec3(.239,.181,.032)*(1.-smoothstep(.025,.086,abs(dye.y)));
    c*=1.-.29*edge;
  #else
    vec3 rose=mix(vec3(.71,.015,.136),vec3(1.122,.321,.442),ratio);
    vec3 tip=mix(vec3(1.146,.574,.712),vec3(1.259,1.056,1.038),ratio);
    vec3 c=mix(rose,tip,dye.x);
    c+=vec3(.079,.078,.07)*(1.-edge);
    if(dye.x>1.)c=vec3(1.331,.624,.029);
  #endif
  c*=glow*(.758+.419*light);
  c*=1.-air.y*vec3(.414,.277,.125);
  #if !defined(DRIFT)
    vec3 p=(farLight*vec4(pt,1.)).xyz*.5+.5;
    if(all(lessThan(abs(p-.5),vec3(.5))))c*=.71+.29*smoothstep(-.0004,.0,texture2D(farDepth,p.xy).r-p.z);
    vec3 q=(nearLight*vec4(pt,1.)).xyz*.5+.5;
    if(all(lessThan(abs(q-.5),vec3(.5))))c*=.49+.51*smoothstep(-.0008,.0,texture2D(nearDepth,q.xy).r-q.z);
  #endif
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}
`;function By(i,e){let t=new C,n=[];for(let s of i){let r=s.userData.screened;if(!r||r[2]<.46||r[2]>.91||s.material.name!=="Summer garden")continue;let{position:a}=s.geometry.attributes,o=[],l=e(),c=r[2]===.63||r[2]===.67?1280:468;for(let h=0;h<c;h++)if(t.fromBufferAttribute(a,Math.floor((h+l)*a.count/c)).applyMatrix4(s.matrixWorld),!(t.y>3.65&&e()>.27)&&(o.push(t.x,t.y,t.z),t.y<3.8&&e()>.35)){let u=e()*Math.PI*2;o.push(t.x+.041*Math.cos(u),t.y-.032*e(),t.z+.041*Math.sin(u))}o.length&&n.push({x:r[0],z:r[1],coverage:s.material.uniforms.coverage,points:Float32Array.from(o)})}if(!n.length)throw Error("岸边的树冠缺少可供着花的网格。");return n}function Gy(i,e,t){let n=i.find(c=>c.material.name==="Sun-washed sandy path");if(!n)throw Error("找不到供枫叶和花瓣落地的环湖步道。");let s=n.geometry.attributes.position,r=(c,h)=>new C().fromBufferAttribute(s,c+e*h).applyMatrix4(n.matrixWorld),a=[],o,l;for(let c=0;c<e;c++){let h=(c+1)%e,u=r(c,2),d=r(h,2);c%16===0&&(o=[],l={x:u.x,z:u.z,points:o},a.push(l));let f=4+Math.floor(t()*9);for(let g=0;g<f;g++){let v=t(),m=t()<.5?0:4,p=r(c,m).lerp(r(h,m),v),y=.028+.94*(1-t()**2.93),M=u.clone().lerp(d,v).lerp(p,y);o.push(M.x,M.y+.0019+t()*.0017,M.z)}}return a.map(c=>({...c,points:Float32Array.from(c.points)}))}function Vy(i,e,t,n,s){let r=Uy(t,n==="BRANCH"),a=Float32Array.from({length:s*4},()=>e());r.setAttribute("seed",new nn(a,4)),n!=="DRIFT"&&r.setAttribute("home",new nn(new Float32Array(s*3),3)),r.instanceCount=s;let o={[n]:1};t&&(o.MAPLE=1);let l={};for(let u of["year","air","season","riderInverse","mirrorPlane","mirrorPass","farDepth","nearDepth","farLight","nearLight"])l[u]=i[u];let c=new Xe({vertexShader:Oy,fragmentShader:zy,side:ot,defines:o,uniforms:l}),h=new it(r,c);return h.name=(t?"Momiji":"Sakura")+" · "+n,h.frustumCulled=!1,h.visible=!1,h}function Dp(i,e,t,n){let s=918321,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),a=By(e,r),o=Gy(e,t.stations.value,r);for(let c of[...a,...o])c.seeds=Float32Array.from({length:c.points.length/3*4},()=>r());let l=[];for(let c of[!1,!0])for(let h of["BRANCH","DRIFT","GROUND"]){let u=h==="BRANCH"?a:h==="GROUND"?o:null,d=u?u.reduce((g,v)=>g+v.points.length/3,0):c?4600:8520,f=Vy(t,r,c,h,d);h==="BRANCH"&&f.layers.enable(n),l.push({mesh:f,maple:c,records:u}),i.add(f)}return(c,h)=>{let u=t.year.value,d=c!=="figure"&&c!=="lake"&&c!=="town";for(let{mesh:f,maple:g,records:v}of l){if(f.visible=d&&(g?u.x:u.z)>.001,!f.visible||!v)continue;let m=f.geometry,p=m.attributes.home,y=0;for(let M of v)(M.x-h.x)**2+(M.z-h.z)**2>576||M.coverage&&M.coverage.value<.96||(p.array.set(M.points,y),m.attributes.seed.array.set(M.seeds,y/3*4),y+=M.points.length);if(m.instanceCount=y/3,f.visible=y>0,y)for(let M of[p,m.attributes.seed])M.clearUpdateRanges(),M.addUpdateRange(0,m.instanceCount*M.itemSize),M.needsUpdate=!0}}}function Hy(i){let e=i.geometry.getAttribute("position");if(!e||e.count!==4097)throw new Error("湖面模型缺少完整的 4096 段岸线");i.updateWorldMatrix(!0,!1);let t=new C().fromBufferAttribute(e,0).applyMatrix4(i.matrixWorld),n=new C,s=e.count-1,r=new Float64Array(s+1),a=new Float32Array(s*4);for(let l=0;l<s;l++){n.fromBufferAttribute(e,l+1).applyMatrix4(i.matrixWorld).sub(t),a[4*l]=n.x,a[4*l+1]=n.z;let c=Math.atan2(n.x,n.z)/(2*Math.PI);r[l]=c<0?c+1:c}r[s]=1;for(let l=0,c=0;l<s;l++){let h=l/s;for(;r[c+1]<h;)c++;let u=(h-r[c])/(r[c+1]-r[c]);a[4*l+2]=(c+u-l)/s}for(let l=0;l<s;l++){let c=4*l;for(let h=2;h<=7;h++){let u=4*((l+h)%s),d=a[u+1]-a[c+1],f=a[c]-a[u],g=d*a[c]+f*a[c+1];for(let v=1;v<h;v++){let m=4*((l+v)%s),p=(d*a[m]+f*a[m+1])/g-1;a[c+3]=Math.max(a[c+3],p),a[u+3]=Math.max(a[u+3],p)}}}for(let l=0;l<a.length;l+=4){let c=a[l+3];a[l+3]=c*Math.hypot(a[l],a[l+1]),a[l]*=1+c,a[l+1]*=1+c}let o=new hn(a,s,1,Yt,Bt);return o.needsUpdate=!0,{center:t,coast:o}}function Wy(i){let n=new at,s=new st(new Float32Array((1+208*2048)*3),3),r=new Uint32Array(415*2048*3),a=0;for(let o=0;o<208;o++)for(let l=0;l<2048;l++){let c=1+o*2048+l,h=l+1===2048?c+1-2048:c+1;s.setXYZ(c,l/2048-.5,(o+1)/208,0),r[a++]=o?c-2048:0,r[a++]=c,r[a++]=h,o&&(r[a++]=c-2048,r[a++]=h,r[a++]=h-2048)}return n.setAttribute("position",s),n.setIndex(new st(r,1)),n.boundingBox=i.geometry.boundingBox,n.boundingSphere=i.geometry.boundingSphere,n}function qy(){let i=new Uint8Array(262144),e=701;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;let t=new hn(i,256,256);return t.wrapS=t.wrapT=fn,t.minFilter=An,t.magFilter=bt,t.generateMipmaps=!0,t.needsUpdate=!0,t}var Fp=`
uniform float time;
uniform vec3 center;
varying vec3 P;
varying vec3 waterline;
vec3 displacement = vec3(0.);
vec3 dx = vec3(1.,0.,0.);
vec3 dz = vec3(0.,0.,1.);
float spacing;

// Orbital displacement and its analytic tangents. Resolve the silhouette
// at the geometry bandwidth and the reflected light at the pixel bandwidth.
void wind(vec2 p,vec2 dir,float period,float slope,float phase) {
  float k=6.2831853/period;
  float theta=dot(p,dir)*k-sqrt(9.81*k)*time+phase;
  #ifdef PIXEL_WAVES
    slope*=1.-smoothstep(1.13,3.74,fwidth(theta));
  #else
    slope*=1.-smoothstep(.09,.36,spacing/period);
  #endif
  float sn=sin(theta), cs=cos(theta);
  vec2 q=dir*.77;
  displacement+=(slope/k)*vec3(q.x*cs,sn,q.y*cs);
  #ifdef PIXEL_WAVES
    vec3 grad=slope*vec3(-q.x*sn,cs,-q.y*sn);
    dx+=dir.x*grad;
    dz+=dir.y*grad;
  #endif
}
float waves(vec2 p,float bank) {
  float group=1.04+.114*cos(dot(p,vec2(2.59,-.77))+time*.69)
                   +.119*sin(dot(p,vec2(-1.59,1.71))-time*.79);
  wind(p,vec2( .302, .953),1.61,.073, .86);
  wind(p,vec2(-.354, .935),1.19,.053,3.43);
  wind(p,vec2( .716, .698), .94,.054,2.76);
  wind(p,vec2(-.209, .978), .71,.067,4.08);
  wind(p,vec2( .095, .995), .53,.051,1.57);
  wind(p,vec2(-.801, .599), .48,.044, .13);
  wind(p,vec2( .591, .807), .39,.046,5.45);
  wind(p,vec2(-.401,-.916), .34,.036,2.17);
  wind(p,vec2(-.079, .997), .29,.051,6.12);
  wind(p,vec2( .908,-.419), .25,.033,1.39);
  wind(p,vec2( .336, .942), .22,.029,4.61);
  return (group+.42*(1.-smoothstep(.45,1.9,bank)))*smoothstep(-.035,.64,bank);
}
`,Xy=`
${Fp}
uniform sampler2D coast;

vec4 sampleCoast(float t) {
  float u=fract(t)*4096.;
  int i=int(u)&4095;
  vec4 a=texelFetch(coast,ivec2(i,0),0);
  vec4 b=texelFetch(coast,ivec2((i+1)&4095,0),0);
  return mix(a,b,fract(u));
}

void main() {
  vec2 eye=cameraPosition.xz-center.xz;
  float turn=length(eye)>.01 ? atan(eye.x,eye.y)/6.2831853 : 0.;
  float focus=turn+sampleCoast(turn).z;
  float wide=smoothstep(4.,64.,cameraPosition.y-center.y);
  float x=position.x;
  float u=mix(x*(.044+3.824*x*x),x,wide);
  vec4 boundary=sampleCoast(focus+u);
  vec2 rim=boundary.xy;
  float reach=length(rim);
  float logSpan=log(1.+reach/1.18);
  float inset=1.18*(exp(logSpan*(1.-position.y))-1.);
  float r=position.y==0. ? 0. : mix(1.-inset/reach,position.y,wide);
  vec2 p=center.xz+rim*r;
  // Only the submerged edge extends. Keep the shallows and surf in place.
  float bank=(1.-r)*reach-.13-boundary.w;
  waterline=vec3(p,bank);
  P=vec3(p.x,center.y,p.y);
  if(bank<25. && wide<1.) {
    float radial=(1.18+inset)*logSpan/208.;
    float lateral=.91*(.044+11.472*x*x);
    spacing=max(radial,lateral);
    float weight=waves(p,bank)*(1.-smoothstep(11.,25.,bank))*(1.-wide);
    P+=displacement*weight;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}
`,jy=`
#define PIXEL_WAVES
${Fp}
${va}
${nu}
uniform vec4 hulls[FLEET_SIZE];
uniform vec2 pixels;
uniform sampler2D shoreImage, mountains, grain, farDepth, nearDepth;
uniform vec3 sun;
uniform mat4 farLight, nearLight, projectionMatrix;
vec3 swellNormal;
vec4 lake;
vec3 wake;
float compression;
vec2 direction;
float sailPath=0.;

// Keep wave and foam coordinates fixed to each boat in world space, even
// where a distant boat is smaller than a triangle of the underlying surface.
void surface(vec2 p,float bank,vec3 eye) {
  float run=max(.01,length(eye.xz));
  vec2 sight=eye.xz/run;
  float pitch=eye.y/run;
  float steepness=waves(p,bank);
  float nearest=25.;
  vec2 boat=vec2(0.);
  direction=vec2(0.);
  for(int i=0;i<FLEET_SIZE;i++) {
    vec2 offset=p-hulls[i].xy;
    vec2 axis=hulls[i].zw;
    float scale=length(axis);
    float q=dot(offset,offset)*scale*scale;
    // Window the mirrored sail between the real keel and the image of
    // the masthead. Keep equally bright sky reflections a cooler colour.
    float width=abs(dot(offset,vec2(-sight.y,sight.x)))*scale;
    float height=dot(offset,sight)*pitch*scale;
    float path=smoothstep(-.04,.06,height)*(1.-smoothstep(.87,1.32,height));
    sailPath=max(sailPath,path*(1.-smoothstep(.22,.64,width)));
    if(q<nearest) {
      nearest=q;
      direction=axis/scale;
      boat=vec2(dot(offset,axis),dot(offset,vec2(-axis.y,axis.x)));
    }
  }
  float hull=length(vec2(max(abs(boat.x)-.23,0.),1.59*boat.y));
  float bow=1.-smoothstep(16.,25.,nearest);
  float lee=bow*(1.-smoothstep(.19,.77,hull));
  float tail=.46-boat.x;
  float fan=bow*smoothstep(-.04,.25,tail)*(1.-smoothstep(.8,3.75,tail));
  wake=vec3(boat,fan);
  steepness*=1.-.92*lee;
  vec3 tangentArea=cross(dz,dx);
  compression=(1.-tangentArea.y)*steepness;
  swellNormal=normalize(mix(vec3(0.,1.,0.),normalize(tangentArea),steepness));
  lake=vec4(bank,displacement.y,lee,smoothstep(-.035,.64,bank));
}

float square(float x) { return x*x; }
float shade(sampler2D depthMap,mat4 light) {
  vec3 p = (light*vec4(P+vec3(0.,.012,0.),1.)).xyz*.5+.5;
  if(any(greaterThan(abs(p-.5),vec3(.499)))) return 1.;
  vec2 texel = .6/vec2(textureSize(depthMap,0));
  vec4 z = vec4(texture2D(depthMap,p.xy-texel).r,texture2D(depthMap,p.xy+texel).r,
                texture2D(depthMap,p.xy+vec2(texel.x,-texel.y)).r,
                texture2D(depthMap,p.xy+vec2(-texel.x,texel.y)).r);
  return dot(vec4(.25),smoothstep(vec4(-.00024),vec4(.00019),z-p.z));
}

// Gravity-capillary transition. Attenuate frequencies above the local screen bandwidth.
vec2 ripple(vec2 p,vec2 k,float amplitude,float phase) {
  float t = dot(p,k);
  float n = length(k);
  float w = sqrt(n*(9.81+.000074*n*n));
  return (k/n)*amplitude*cos(t-time*w+phase)*(1.-smoothstep(.76,3.5,fwidth(t)));
}
vec3 surfaceNormal(vec2 p,vec2 chop,vec2 breeze) {
  vec2 uv = p+.074*swellNormal.xz+.017*breeze;
  vec2 gradient = ripple(uv,vec2(  6., 35.),.046,3.4)
                + ripple(uv,vec2(-21., 36.),.036,1.2)
                + ripple(uv,vec2( 36., 50.),.041,2.5)
                + ripple(uv,vec2( -6., 69.),.035,3.6)
                + ripple(uv,vec2(-54.,-57.),.029,2.9)
                + ripple(uv,vec2( 48., 94.),.031,5.1)
                + ripple(uv,vec2(-32.,129.),.022,2.9)
                + ripple(uv,vec2(140.,103.),.021,1.3)
                + ripple(uv,vec2( 33.,204.),.017,2.2);
  gradient += chop*vec2(.162,.251);
  gradient += smoothstep(.05,3.,lake.x)*(ripple(uv,vec2(.109,.86),.031,2.54)
            + ripple(uv,vec2(-.67,.203),.019,3.26)
            + ripple(uv,vec2(.846,.51),.027,1.47)
            + ripple(uv,vec2(1.68,2.29),.044,5.84));
  gradient += ripple(uv,vec2( 71.,262.),.026,2.7)
            + ripple(uv,vec2(-191.,131.),.017,4.5);
  gradient *= (.53+.47*lake.w)*(1.-.62*lake.z)*(1.04+.63*breeze.x);
  if (wake.z>0.) {
    float tail = .46-wake.x;
    float d = abs(wake.y)-.34*tail-.031;
    float w = .087+.104*max(0.,tail);
    float h = sin(d*18.+tail*2.7-time*4.2);
    vec2 outward = vec2(-direction.y,direction.x)*sign(wake.y);
    gradient -= .182*exp(-square(d/w))*h*wake.z*(outward+.19*direction);
  }
  return normalize(swellNormal-vec3(gradient.x,0.,gradient.y));
}

// Nearest and second-nearest seeds furnish rounded stones and bright folds of
// refracted sunlight. Their coordinates lie on the bed, below the moving surface.
vec4 cells(vec2 p) {
  vec2 grid = floor(p), f=fract(p);
  vec4 best=vec4(7.,7.,0.,0.);
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) {
    vec2 d=vec2(x,y);
    vec3 seed=textureLod(grain,(grid+d+.5)/256.,0.).rgb;
    vec2 r=d+.08+.84*seed.xy-f;
    float q=dot(r,r);
    if(q<best.x) best=vec4(q,best.x,seed.z,r.x-.68*r.y);
    else best.y=min(best.y,q);
  }
  return best;
}
vec3 shallows(vec2 seabed,vec2 p,float detail,float footprint) {
  vec3 sand=texture2D(grain,seabed*.39).rgb-.5;
  vec4 gravel=cells(seabed*vec2(16.,19.)+.085*sand.xy);
  float radius2=.044+.192*gravel.z;
  float face=gravel.x/radius2;
  float spacing=gravel.y-gravel.x;
  float stoneMask=smoothstep(.0,.07,spacing)*(1.-smoothstep(.65,1.,face));
  float light=.79*sqrt(max(0.,1.-face))+.52*gravel.w/sqrt(radius2);
  vec3 stone=mix(vec3(.052,.059,.057),vec3(.56,.449,.332),fract(gravel.z*9.61));
  stone*=(.24+.97*max(light,0.))*(1.+.67*sand.z);
  float shadow=(gravel.x+.14*gravel.w+.00717)/radius2;
  vec3 silt=vec3(.244,.204,.139)*(1.+.73*sand.y);
  silt*=1.-.63*(1.-smoothstep(.4,1.53,shadow))*smoothstep(.0,.103,spacing);
  silt*=.56+.84*texture2D(grain,seabed*1.89).b;
  vec3 bottom=mix(vec3(.216,.262,.175),mix(silt,stone,stoneMask),detail);
  vec2 warp=texture2D(grain,p*.008+vec2(.00174,-.0016)*time).xy-.5;
  vec2 focus=seabed*4.61+.42*warp;
  focus+=.32*sin(seabed.yx*8.32+time*.94+warp);
  focus+=.16*cos(seabed*12.8-time*1.65+.6*focus.yx);
  vec4 lines=cells(focus);
  float intensity=.87+.41*sin(time*2.1-dot(focus,vec2(.88,1.82)))+.44*warp.y;
  float width=1.+78.*footprint;
  float rays=exp(-25.*(lines.y-lines.x)/width)*intensity/width;
  return bottom*(.91+vec3(7.9,6.,3.7)*rays*detail)+vec3(.336,.197,.079)*rays*detail;
}
vec3 transmission(vec3 v,vec3 n,float light,float footprint) {
  vec3 ray=refract(-v,normalize(mix(swellNormal,n,.59)),.7502);
  float bank=max(0.,lake.x);
  float floorNoise=texture2D(grain,P.xz*.0046).r-.5;
  float depth=max(.009,.018+.218*bank+.051*bank*bank+lake.y*lake.w+bank*.121*floorNoise);
  float path=min(6.,depth/max(.25,-ray.y));
  vec3 scatter=mix(vec3(.007,.382,.324),vec3(.002,.366,.525),smoothstep(.2,3.2,depth));
  scatter=mix(scatter,vec3(.004,.248,.561),smoothstep(2.6,35.,bank));
  float slope=dot(n.xz,vec2(-.28,.96));
  float sheet=smoothstep(-.28,.28,slope);
  scatter*=.428+.642*sheet+.439*smoothstep(-.018,.032,lake.y);
  scatter+=vec3(.005,.051,.022)*smoothstep(.006,.043,lake.y)*sheet;
  vec3 transmitted=scatter;
  if(depth<1.36) {
    vec2 floorPoint=P.xz+ray.xz*path;
    float detail=(1.-smoothstep(.008,.043,footprint))*(1.-smoothstep(.28,.96,depth));
    vec3 bottom=shallows(floorPoint,P.xz,detail,footprint);
    vec3 attenuation=exp(-vec3(3.81,2.35,2.09)*(path+depth*.51));
    transmitted=mix(transmitted,bottom,attenuation*(1.-smoothstep(1.,1.36,depth)));
  }
  return transmitted*mix(vec3(.44,.62,.78),vec3(1.),light);
}

vec3 skyLight(vec3 ray) {
  float angle=atan(ray.x,-ray.z);
  float yaw=angle+.09*sin(2.*angle)+.054*cos(3.*angle);
  float u=.872*fract(.544+(yaw+.394)/1.34639685);
  float h=.154+asin(clamp(ray.y,-1.,1.))*(2.55+.177*ray.z)+.026*ray.x;
  vec3 a=textureLod(mountains,vec2(u,h),3.).rgb;
  vec3 b=textureLod(mountains,vec2(u+.872,h),3.).rgb;
  vec3 env=mix(b,a,smoothstep(0.,.128,u));
  env=mix(env,vec3(.019,.185,.742),smoothstep(.837,.998,h));
  return mix(mountainLight(env,ray),vec3(.211,.324,.476),.68*air.y);
}
vec3 reflection(vec3 v,vec3 n,out vec4 canvas) {
  vec3 ray=reflect(-v,n);
  vec3 sky=skyLight(ray);
  // Reproject the reflected ray into the mirrored scene. Close hulls only
  // travel a short distance along the ray before appearing in the water.
  float reach=mix(.71+.029*length(P-cameraPosition),.89,lake.z+.12*wake.z);
  vec3 p=P+ray*reach;
  p.y=2.*center.y-p.y;
  vec4 clip=projectionMatrix*viewMatrix*vec4(p,1.);
  vec2 uv=.5+.5*clip.xy/max(.001,clip.w);
  float edge=max(abs(uv.x-.5),abs(uv.y-.5));
  vec2 du=clamp(dFdx(uv),vec2(-.028),vec2(.028))*.29;
  vec2 dv=clamp(dFdy(uv),vec2(-.026),vec2(.026))*.29;
  vec4 shore=(texture2D(shoreImage,uv+du+dv)+texture2D(shoreImage,uv-du+dv)
            + texture2D(shoreImage,uv+du-dv)+texture2D(shoreImage,uv-du-dv))*.25;
  float reflected=shore.a*(1.-smoothstep(.45,.5,edge));
  float chalk=smoothstep(.64,.99,min(shore.r,shore.g));
  float linen=sailPath*reflected*smoothstep(.23,.84,shore.r)*(1.-smoothstep(.24,.64,v.y));
  canvas=vec4(shore.rgb*vec3(1.15,.98,.72),linen*(.12+.65*smoothstep(-.045,.193,ray.y)));
  vec3 environment=mix(sky,shore.rgb*(1.+.8*chalk),reflected*.76);
  float horizon=exp(-square((ray.y-.237)*6.1));
  float opening=.58+.27*cos(7.*ray.x-1.8*ray.z)+.15*sin(16.*ray.x+7.2*ray.z);
  return environment*vec3(.95,.93,.82) + vec3(.34,.29,.21)*opening*horizon;
}

// Finite solid angle of the sunlight and the brighter gap between the clouds.
// Slope variance broadens unresolved glints instead of turning them into hot pixels.
float glitter(vec3 n,vec3 v,vec3 l,float variance) {
  vec3 h=normalize(v+l);
  float e=dot(n-h,n-h);
  float m=.0003+variance;
  float halo=pow(max(0.,dot(reflect(-v,n),l)),242.);
  return .00182*exp(-e/m)/m+.118*exp(-e/.005)+.16*halo;
}

// Interpolate through the azimuth seam without a vertical strip of
// over-filtered texels on the reverse shot.
vec3 bandNoise(vec2 p) {
  vec2 a=dFdx(p),b=dFdy(p);
  a.x-=round(a.x);
  b.x-=round(b.x);
  return textureGrad(grain,p,a,b).rgb-.5;
}

// A distant pixel integrates metres of water along the sightline but only
// centimetres across it. Filter in that angular footprint to keep broken
// horizontal facets between the last resolved waves and the opposite bank.
vec3 facets(vec3 v,vec2 drift) {
  float u=atan(v.x,v.z)*.159154943;
  vec2 sky=vec2(u,v.y);
  vec3 bands=bandNoise(sky*vec2(2.,2.36)+drift);
  vec3 lines=bandNoise(sky*vec2(6.,3.72)+drift.yx*1.36+.004*bands.xy);
  vec3 flecks=bandNoise(sky*vec2(14.,5.36)-drift*1.74);
  return .71*bands+.83*lines+.59*flecks;
}

// Slowly changing lanes of wind and cloud shadow are visible in the
// overview. These stay in lake coordinates when the camera turns.
vec3 gusts(vec2 p) {
  p=mat2(.957,.29,-.29,.957)*p;
  vec2 t=vec2(.00017,-.00014)*time;
  vec3 cloud=texture2D(grain,p*.000046+t).xyz-.5;
  vec3 gust=texture2D(grain,p*vec2(.00011,.000224)+.004*cloud.xy+3.1*t).yzx-.5;
  vec3 lanes=texture2D(grain,p*vec2(.00038,.0016)+.003*gust.yz-5.7*t).xyz-.5;
  return .66*cloud+.64*gust+.45*lanes;
}

// Strong reflections bloom into a small four-point star on the brightest
// wavelets. Each patch is fixed in the water, projected at its pixel size.
float flare(vec2 p,float scale,float focus) {
  vec2 coords=p/scale;
  vec4 seed=textureLod(grain,(floor(coords)+.5)/256.,0.);
  vec2 delta=fract(coords)-(.27+.46*seed.xy);
  vec2 a=dFdx(coords),b=dFdy(coords);
  float det=abs(a.x*b.y-b.x*a.y);
  vec2 at=abs(vec2(delta.x*b.y-delta.y*b.x,delta.y*a.x-delta.x*a.y))/max(.0000000001,det);
  at*=720./pixels.y;
  float distance=dot(at,at);
  float core=1.7*exp(-distance*.36)+.22*exp(-distance*.026);
  float spikes=exp(-at.x*.23-at.y*1.69)+exp(-at.y*.31-at.x*1.92);
  float phase=cos(time*(2.+3.5*seed.b)+seed.a*31.4);
  float energy=smoothstep(.87,1.39,seed.b+.64*phase+.28*focus);
  return (core+1.2*spikes)*energy*(1.-smoothstep(.17,.26,length(delta)));
}

void main() {
  vec3 v=normalize(cameraPosition-P);
  vec2 p=P.xz;
  surface(waterline.xy,waterline.z,v);
  float footprint=max(length(dFdx(p)),length(dFdy(p)));
  vec2 breeze=texture2D(grain,p*.0076+vec2(.002,-.001)*time).xy-.5;
  vec2 chop=texture2D(grain,p*vec2(.113,.224)+vec2(.008,-.017)*time+swellNormal.xz*.045).rg-.5;
  vec3 fleck=texture2D(grain,p*vec2(.471,.617)+vec2(.025,.014)*time).rgb-.5;
  chop+=.64*fleck.xy;
  vec3 n=surfaceNormal(p,chop,breeze);
  vec3 local=groundClimate(p);
  vec3 rippling=vec3(0.);
  if(local.y>.001 && footprint<.062)rippling=rainRings(p,footprint)*local.y;
  n.xz+=rippling.xy*.265;
  n.xz+=local.y*(.078*chop+.125*fleck.xy);
  vec2 drift=cameraPosition.xz*vec2(.0025,-.0019)+vec2(.0034,-.0047)*time;
  vec3 chips=facets(v,drift);
  vec3 weather=gusts(p);
  float reach=length(cameraPosition-P);
  float distant=smoothstep(3.,29.,reach)*(1.-smoothstep(.12,.41,v.y));
  float aerial=smoothstep(.11,.39,v.y)*smoothstep(31.,122.,reach);
  vec2 slope=n.xz/max(n.y,.55);
  slope*=1.-.51*distant;
  slope+=chips.xy*vec2(.213,.306)*distant;
  vec3 chopField=texture2D(grain,p*vec2(.000767,.00311)+.003*weather.xy+time*.0014).rgb-.5;
  slope=mix(slope,(weather.xy+.58*chopField.xy)*vec2(.144,.241),.81*aerial);
  n=normalize(vec3(slope.x,1.,slope.y));
  float ndv=clamp(dot(v,n),.024,1.);
  float light=shade(farDepth,farLight)*shade(nearDepth,nearLight);
  vec3 body=transmission(v,n,light,footprint);
  body*=1.+.12*smoothstep(.32,.79,v.y);
  float veil=smoothstep(-.54,.54,weather.z+.53*weather.x);
  body*=1.-(.182-.354*veil)*smoothstep(.0,.7,aerial);
  body+=vec3(.019,.096,.047)*aerial*smoothstep(-.38,.47,weather.y);
  body+=vec3(.254,.318,.357)*aerial*smoothstep(.31,.61,chopField.z+.39*weather.y);
  // Cadmium leaves, cold reflected snow and clear green spring shallows.
  float skyBand=.5+.5*veil;
  vec3 october=body*vec3(.972,.827,.864)+vec3(.127,.018,.002)*skyBand;
  vec3 ice=body*vec3(1.082,.826,.918)+vec3(.061,.099,.172);
  vec3 spring=body*vec3(.894,1.095,.884)+vec3(.029,.038,.033);
  body+=(october-body)*year.x+(ice-body)*year.y+(spring-body)*year.z;
  vec4 canvas;
  vec3 reflected=reflection(v,n,canvas);
  float fresnel=.0204+.9796*pow(1.-ndv,5.);
  float masking=smoothstep(-.19,.06,reflect(-v,n).y);
  vec3 c=mix(body,reflected*vec3(.41,.974,1.),min(.45,.63*fresnel)*(.5+.5*masking)*(1.-.36*distant));
  c*=vec3(1.01,1.117,1.054);
  c=mix(c,canvas.rgb,canvas.a);
  vec3 dn=abs(dFdx(n))+abs(dFdy(n));
  float variance=min(.018,.031*dot(dn,dn));
  float glints=glitter(n,v,sun,variance)+glitter(n,v,normalize(vec3(-.019,.165,-.99)),variance)*1.15;
  float focus=exp(-square((v.x-.019)*14.7))*smoothstep(.28,.94,v.z);
  float lateral=exp(-square((reflect(-v,n).y-.139)*7.1));
  float silver=smoothstep(.392,.607,chips.z-.13*chips.x+.055*focus)*lateral;
  float sweep=1.-smoothstep(.173,.383,v.y);
  float bright=glints/(1.+.43*glints)+silver*(.93+.96*focus)*sweep;
  float stars=flare(p+vec2(.04,-.066)*time,1.28,focus)*smoothstep(4.,8.,reach)*(1.-smoothstep(16.,27.,reach));
  stars+=flare(p.yx+vec2(.12,0.)*time,3.76,focus)*smoothstep(13.,24.,reach)*(1.-smoothstep(36.,58.,reach));
  stars*=1.-smoothstep(.152,.281,v.y);
  vec3 gleam=vec3(1.24,1.09,.87)+vec3(1.247,.119,-.42)*year.x+vec3(-.193,.075,.339)*year.y;
  c+=light*gleam*(bright+stars*1.345)*(1.-.89*air.y-.58*air.x-.44*air.z);
  c*=1.+local.x*vec3(.31,.12,.12)+local.y*vec3(-.231,-.514,-.321)+local.z*year.y*vec3(.32,.084,.271);
  c=mix(c,vec3(.66,.791,.953),local.z*year.y*.23*(.62+.36*breeze.x));
  c+=local.y*vec3(.013,.019,.033)+rippling.z*vec3(.324,.552,.681);

  float tail=.46-wake.x;
  float arm=abs(wake.y)-.34*tail-.031;
  float rim=abs(arm+.024*sin(17.*tail-time*4.2)+.11*chop.x+.051*breeze.y);
  float foamBelt=texture2D(grain,p*vec2(.01,.018)+vec2(.0018,-.0022)*time).b-.5;
  float bubbles=smoothstep(-.31,.23,chop.y+.89*fleck.z+foamBelt*.63);
  float wash=exp(-square(rim/(.036+.063*max(.0,tail))));
  float aft=exp(-square((arm+.22+.04*chop.y)/.071))*smoothstep(.6,1.3,tail);
  float foam=wake.z*(wash+.41*aft)*bubbles*1.4;
  float collar=exp(-square((lake.z-.93)*12.))*smoothstep(-.23,.11,tail);
  // A compressed wave crest breaks into foam as it shoals.
  float breaker=smoothstep(.12,.314,compression)*(1.-smoothstep(.8,2.2,lake.x));
  float spume=texture2D(grain,p*1.45+vec2(.12,-.11)*time).a-.5;
  float whitecap=smoothstep(.014,.037,lake.y)*(.053+.83*breaker)
                *smoothstep(.09,.463,1.17*spume+.27*chop.y+1.06*fleck.z+.26*breeze.y);
  float squall=local.y*smoothstep(.11,.39,lake.y+.11*chop.x)*smoothstep(.17,.481,spume+.53*fleck.r);
  float froth=.58*squall+foam*.89+.46*collar*bubbles+whitecap*lake.w*(1.-lake.z);
  c=mix(c,vec3(.965,1.,.947),clamp(froth,0.,1.));
  gl_FragColor=vec4(aerialWash(c,cameraPosition,-v,reach),1.);
  #include <colorspace_fragment>
}
`;function Np(i,e,t,n){if(!Array.isArray(n)||!n.length)throw new Error("湖面模型缺少帆船位置");let s=n.map(([h,u,d,f])=>{let g=d*Math.PI/180;return new qe(h,-u,Math.cos(g)/f,-Math.sin(g)/f)}),{center:r,coast:a}=Hy(i),o=Wy(i),l=qy(),c=new Xe({name:i.material.name,defines:{FLEET_SIZE:s.length},uniforms:{...e,coverage:{value:1},mountains:{value:t},grain:{value:l},hulls:{value:s},center:{value:r},coast:{value:a}},vertexShader:Xy,fragmentShader:jy});c.addEventListener("dispose",()=>{l.dispose(),a.dispose()}),i.geometry.dispose(),i.material.dispose(),i.geometry=o,i.material=c}var xa=[[31.7,-7.8,.86,5.6,1.82,4.1,1.74,-.4],[34.8,.6,.31,3.2,.86,4.2,1.05,.54],[35.5,-4.3,1.1,4.1,1.78,3.3,2.13,-.37],[39.2,4.1,.84,4.2,1.53,3.2,1.3,-.38],[39.9,-.2,.59,3.5,1.16,5.3,1.65,-.65],[43.6,-5.9,.93,6.4,1.9,5.7,2.42,.6],[44.7,.8,.36,3.1,.66,3.8,1.32,.79],[48.2,1.1,.71,3.78,1.17,3.82,1.21,.53],[49.4,-2.9,.63,5.4,1.28,4.2,1.92,-.37],[52.8,-5.1,1.42,3.81,2.37,3.92,2.01,.34],[53.69,1.1,.37,1.91,.82,3.71,1.49,.44],[54.44,-.15,.63,2.54,1.25,3.62,1.58,-.43],[53.61,-2.7,1.47,2.85,1.98,2.85,2.18,.62],[54.59,-4.6,1.21,3.52,1.68,2.92,2.45,-.51],[55.17,-5.2,1.32,3.62,2.08,4.42,2.29,.68],[59.2,-2.3,.4,5.3,1,4.9,1.52,.53],[60.6,3.4,1.1,4.4,2,3.8,1.14,-.32],[63.1,-5.4,1.2,4.3,1.58,3.7,1.87,-.59],[64.2,.4,.55,3.9,1.12,5.14,1.69,-.46],[68.6,3.6,.68,4.5,1.73,4.1,1.25,.61],[69.8,-2.1,.79,6.1,1.43,4.91,1.89,.71],[74.4,.2,.47,3.1,.96,4.2,1.12,-.51],[75.3,-6.7,.91,4.2,1.71,5.2,1.64,.33],[35.74,-9.4,1.58,4.7,3.2,4.4,2.37,.34],[41.04,-2.8,1.36,3.72,2.93,3.3,2.37,-.31],[47.55,-4.8,1.38,3.96,2.54,4.3,2.62,.71],[52.38,-8.9,1.73,4.53,2.89,3.5,2.76,-.35],[59.45,-4.6,1.21,3.83,2.27,4.2,2.36,-.54],[64.75,-3.2,1.45,2.87,2.28,3.82,2.8,.47],[69.33,-5.8,1.69,5.5,3.31,5.3,2.58,-.31],[75.86,-4.7,1.44,3.44,2.63,3.8,2.35,.43],[37.5,-15,1.16,11,3.2,6.8,2.21,.32],[43.7,13,2.7,16,4.4,8,2.36,-.35],[47.3,-16,1.58,7.6,4.36,7.7,3.34,-.45],[50.5,-16.8,1.42,9,3.11,6.1,2.17,.58],[55.99,-14,.91,5.61,2.71,5.6,2.08,-.42],[58.32,16.4,2.7,14,4.1,8.3,2.2,.35],[60.5,-19,1.28,9.1,3.26,8.2,2.18,.18],[67.5,-21,2.3,10,3.8,9,2.69,-.38],[72.1,12,2.6,13.6,3.6,10,2.1,-.4],[39.7,-44,1.67,21,4.1,9,2.01,-.57],[44.3,-48,1.42,10.4,3.63,7.2,1.73,.49],[56.67,-43,.78,8.8,2.04,6.2,2.07,.28],[61.6,-52,1.51,20.5,4.21,9.1,2.45,-.49],[66.6,-76,1.32,23,3.9,9.4,2.43,-.36],[39.3,-83,1.23,12.6,3.6,8,1.86,.66]];function Ky(){let t=new Float32Array(1048576),n=52713;for(let a of[4,8,16,32]){let o=Float32Array.from({length:a**3*4},()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296-.5)),l=Array.from({length:64},(u,d)=>{let f=d*a/64,g=Math.floor(f),v=f-g;return[g*4,(g+1)%a*4,v*v*(3-2*v)]}),c=Math.pow(4/a,.81),h=0;for(let[u,d,f]of l)for(let[g,v,m]of l){let p=(u*a+g)*a,y=(u*a+v)*a,M=(d*a+g)*a,x=(d*a+v)*a;for(let[_,w,E]of l)for(let b=0;b<4;b++){let A=_+b,R=w+b,F=(o[p+A]*(1-E)+o[p+R]*E)*(1-m)+(o[y+A]*(1-E)+o[y+R]*E)*m,P=(o[M+A]*(1-E)+o[M+R]*E)*(1-m)+(o[x+A]*(1-E)+o[x+R]*E)*m;t[h++]+=c*((1-f)*F+f*P)}}}let s=new Uint8Array(t.length);for(let a=0;a<t.length;a++)s[a]=Math.min(255,Math.max(0,128+t[a]*218));let r=new js(s,64,64,64);return r.wrapS=r.wrapT=r.wrapR=fn,r.magFilter=r.minFilter=bt,r.needsUpdate=!0,r}var ru=117,kp=`
uniform vec4 mistOrigin[${xa.length}],mistShape[${xa.length}],mistWind[${xa.length}];
`,Yy=`
${kp}
varying vec2 local;
varying float flare;
void main(){
  int i=gl_InstanceID/${ru};
  float id=float(gl_InstanceID%${ru});
  vec4 frame=mistWind[i],anchor=mistOrigin[i];
  float seed=anchor.w+2.39996*id;
  float angle=frame.w*6.2831853;
  float phase=seed+angle;
  float radial=.85*sqrt(fract(.36602*id+anchor.w));
  vec3 q=vec3(radial*cos(seed),.87*fract(.58579*id+anchor.w),radial*sin(seed));
  q+=vec3(.125*cos(phase),.073*sin(phase*3.)-.25,.081*sin(phase*2.));
  vec3 r=(q-anchor.xyz)/mistShape[i].xyz;
  vec3 p=mat3(viewMatrix)*vec3(frame.x*r.x+frame.y*r.z,r.y,frame.x*r.z-frame.y*r.x);
  float d=length(p);
  float light=.5+.5*cos(phase*3.+sin(seed+angle*5.));
  flare=smoothstep(1.48,3.3,d)*(1.-smoothstep(8.,20.,d))*(.082+.987*light*light*light);
  local=position.xy;
  p.xy+=local*(.017+.032*light*light);
  gl_Position=projectionMatrix*vec4(p,1.);
}
`,Jy=`
varying vec2 local;
varying float flare;
void main(){
  float r=length(local);
  float core=1.-smoothstep(.042,.211,r);
  float haze=1.-smoothstep(.0,1.,r);
  gl_FragColor=vec4(mix(vec3(1.1,.584,.089),vec3(1.369,1.178,.573),core),flare*(.878*core+.409*haze*haze));
  #include <colorspace_fragment>
}
`;function Up(i,e,t){let n=vr(i),s=xa.map(([g,v,m,p,y,M,x,_],w)=>{let{position:E,yaw:b}=n.at(n.length*g/360),A=new C(0,0,v).applyAxisAngle(new C(0,1,0),b).add(E);return A.y=(v<=-14?-.48:E.y)+m,{home:A,x:p,y,z:M,weight:x,slant:_,s:Math.sin(b),c:Math.cos(b),seed:w*2.39996,sphere:new qt(A.clone(),Math.max(p,y,M))}}),r=new Float32Array(xa.length*4),a=new Float32Array(r.length),o=new Float32Array(r.length),l=new Ln,c=new ye,h=[],u={mistCount:{value:0},mistNoise:{value:Ky()},mistOrigin:{value:r},mistShape:{value:a},mistWind:{value:o},mistWorld:{value:e.matrixWorld},mistProjection:{value:e.projectionMatrixInverse}},d=iu("Bay · pollen",u,0,{},Yy,Jy);t.add(d);function f(g,v){if(u.mistCount.value=0,d.visible=!1,g==="figure")return;l.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),h.length=0;let m=v%360/360;for(let p of s){let{home:y,x:M,y:x,z:_,c:w,s:E,seed:b,sphere:A}=p,R=m*2*Math.PI,F=.19*M*Math.sin(R*13+b),P=.33*_*Math.sin(R*9+b*1.23);A.center.set(y.x+w*F+E*P,y.y+.125*x*Math.sin(R*17+b),y.z-E*F+w*P),l.intersectsSphere(A)&&h.push(p)}h.forEach(({sphere:p,c:y,s:M,x,y:_,z:w,weight:E,slant:b,seed:A},R)=>{let F=p.center,P=e.position,N=P.x-F.x,I=P.z-F.z,D=R*4;r[D]=(y*N-M*I)/x,r[D+1]=(P.y-F.y)/_,r[D+2]=(M*N+y*I)/w,r[D+3]=A,a[D]=1/x,a[D+1]=1/_,a[D+2]=1/w,a[D+3]=E/w*(x>8?1.31:1.66),o[D]=y,o[D+1]=M,o[D+2]=b,o[D+3]=m*(x>7?6:17)}),u.mistCount.value=h.length,d.geometry.instanceCount=h.length*ru,d.visible=h.length>0&&e.position.y<31}return{uniforms:u,update:f,motes:d}}var Op=`
uniform int mistCount;
uniform highp sampler3D mistNoise;
uniform mat4 mistWorld,mistProjection;
${kp}
vec3 throughMist(vec3 color,vec2 uv,float z){
  vec3 p=(mistProjection*vec4(uv*2.-1.,-1.,1.)).xyz;
  vec3 ray=mat3(mistWorld)*(p/-p.z);
  float depth=z*length(ray);
  ray=normalize(ray);
  float thickness=0.,weighted=0.,moment=0.;
  float sun=max(0.,dot(ray,vec3(-.64,.19,-.744)));
  float skyline=smoothstep(38.,140.,mistWorld[3].y);
  for(int i=0;i<mistCount;i++){
    vec4 frame=mistWind[i];
    vec4 scale=mistShape[i];
    vec4 anchor=mistOrigin[i];
    vec3 o=anchor.xyz;
    vec3 d=vec3(dot(ray.xz,vec2(frame.x,-frame.y)),ray.y,dot(ray.xz,frame.yx))*scale.xyz;
    float k=1./dot(d,d);
    float mid=-dot(o,d)*k;
    vec3 closest=o+mid*d;
    float r=1.-dot(closest,closest);
    if(r<=0.)continue;
    float chord=sqrt(k*r);
    float begin=max(0.,mid-chord),end=mid+chord;
    if(begin>=end||depth<=begin)continue;
    // Fixed abscissas within the chord. A moving spoke, hair or ripple
    // truncates the last segment without moving the fog in front of it.
    float stepLength=(end-begin)/float(MIST_STEPS);
    vec3 offset=vec3(.183,.093,.247)*anchor.w+vec3(0.,-frame.w,frame.w);
    float mass=0.,glow=0.,bias=0.;
    for(int j=0;j<MIST_STEPS;j++){
      float start=begin+float(j)*stepLength;
      float span=min(depth-start,stepLength);
      if(span<=0.)break;
      float dist=start+.5*stepLength;
      vec3 q=o+dist*d;
      float edge=1.-dot(q,q);
      vec3 at=q;
      at.x+=frame.z*(q.z*.81+q.y*.68);
      at.y+=.16*at.x*at.x-.086*at.z;
      vec4 air=textureLod(mistNoise,at*vec3(.51,.46,.55)+offset,0.)-.5;
      vec4 drift=textureLod(mistNoise,at*vec3(.96,.97,.72)+air.gba*.34-offset.zxy,0.)-.5;
      // Two thin sheets curl in opposite directions. Gaps in the density
      // expose the far shore and its reflection between the eddies.
      float level=q.y+frame.z*(.6*q.x+.36*q.z)+.83*air.g+.24*drift.r;
      float curl=1.-smoothstep(.052,.454,abs(level-.24+.69*air.b-.17*drift.a));
      float veil=1.-smoothstep(.039,.351,abs(level+.23-.43*air.b));
      float plume=1.17*curl+.95*veil+.22*air.b;
      float humidity=edge-.817+1.72*air.r+.59*air.a+.97*drift.g;
      // Break openings in the upper parts of the clouds. Let low tendrils
      // skim the path even when sunlight cuts through a bank at head height.
      humidity-=.45*smoothstep(.08,.86,q.y)*(.5+air.g);
      float density=smoothstep(-.07,.443,humidity+.31*plume)*smoothstep(.0,.48,edge)*max(.041,plume);
      // The short visible path from the lens to a face catches less haze.
      float nearField=.024+.976*smoothstep(2.91,7.31,dist);
      float w=density*span*nearField;
      // Broken morning light follows a single diagonal through the trees.
      // Project it in world space to keep different eddies under one sun.
      vec3 point=mistWorld[3].xyz+ray*dist;
      vec2 plane=point.xz+point.y*vec2(.92,1.21);
      float windowLight=textureLod(mistNoise,vec3(plane*vec2(.068,.127),.27),0.).b;
      float light=.174+.659*q.y-.21*q.z+.31*drift.b+.26*air.b+.133*sun;
      light+=.642*smoothstep(.317,.676,windowLight);
      float weight=w/(1.+.092*dist);
      mass+=w;
      bias+=weight;
      glow+=weight*light;
    }
    // The first optical moment changes continuously through overlapping
    // patches; there is no centre-distance sorting or order change to pop.
    thickness+=mass*scale.w;
    moment+=glow*scale.w;
    weighted+=bias*scale.w;
  }
  float light=moment/max(.0001,weighted);
  vec3 tint=mix(vec3(.113,.192,.404),vec3(.402,.633,.968),smoothstep(-.072,.566,light));
  tint=mix(tint,vec3(1.18,1.045,.89),smoothstep(.438,1.05,light));
  float opacity=1.-exp(-thickness*mix(1.238,2.27,skyline));
  return mix(color,tint,opacity);
}
`;var Zy=new vn(-1,1,1,-1,0,1),au=class extends at{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}},$y=new au,ba=class{constructor(e){this._mesh=new it($y,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var zp={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Te(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var Qy=`
varying vec2 st;
#if !PARALLEL
${Op}
uniform bool separateSilk;
uniform sampler2D silkTint,silkDistance;
#endif
uniform sampler2D page, zBuffer;
uniform float focus, zNear, zFar, aperture, ink, lensScale, radiusMetres;
float distanceAt(vec2 p) {
  float z=texture2D(zBuffer,p).x;
  #if PARALLEL
    return mix(zNear,zFar,z);
  #else
    return zNear*zFar/(zFar-z*(zFar-zNear));
  #endif
}
float pixelSize(float z) {
  #if PARALLEL
    return 1./lensScale;
  #else
    return z/lensScale;
  #endif
}
// Opposing depth samples cancel the tilt of unoccluded surfaces. The
// kernel is in scene units, giving consistent contact when the lens moves.
float occlusion(vec2 pixel,float z) {
  float range=radiusMetres;
  float extent=clamp(range/pixelSize(z),3.,51.);
  vec2 d=vec2(.717,.697);
  float total=0.;
  for(int i=0;i<AO_TAPS;i++) {
    float u=(float(i)+.414)/float(AO_TAPS);
    float scan=.037+.963*u*u;
    vec2 delta=pixel*d*extent*scan;
    vec2 dz=z-vec2(distanceAt(st+delta),distanceAt(st-delta));
    float m=pixelSize(z)*extent*scan;
    vec2 ratio=dz*inversesqrt(dz*dz+vec2(m*m));
    vec2 fade=1.-smoothstep(vec2(.3),vec2(2.6),abs(dz)/range);
    float cavity=dot(ratio,fade);
    total+=clamp(cavity-.098,0.,1.36);
    d=mat2(-.73737,.67549,-.67549,-.73737)*d;
  }
  return min(.83,total/float(AO_TAPS));
}
void main(){
  vec2 pixel = 1./vec2(textureSize(page,0));
  vec4 sampleInk = texture2D(page,st);
  vec3 original = sampleInk.rgb;
  float portrait=1.-smoothstep(.22,.91,sampleInk.a);
  float z = distanceAt(st);
  #if !PARALLEL
    vec3 fibre=vec3(0.);
    float cover=0.,fibreZ=0.;
    if(separateSilk){
      vec4 silk=texture2D(silkTint,st);
      if(silk.a>0.){
        float mean=texture2D(silkDistance,st).r/silk.a;
        fibreZ=min(z,focus*mean/max(.001,1.-mean));
        fibre=silk.rgb/silk.a;
        // Thin strands resting on a solid lock share its ink and focus.
        // A free end in front of the lake cuts the ray at its own depth.
        cover=silk.a*smoothstep(.12,.61,z-fibreZ);
        original=mix(original,fibre,(silk.a-cover)/max(.001,1.-cover));
      }
    }
  #endif
  float depth = abs(1.-focus/z);
  float radius = min(1.,depth)*aperture;
  if(ink>.8 && z<focus)radius*=1.+4.1*smoothstep(.36,.82,depth);
  vec3 c = original;
  if(radius>.52) {
    vec3 sum = 2.*c;
    float total = 2.;
    vec2 tap = vec2(.792,.610);
    for(int i=0;i<DOF_TAPS;i++){
      float r=sqrt((float(i)+.5)/float(DOF_TAPS));
      vec2 p=st+pixel*tap*r*radius;
      float dist=distanceAt(p);
      float w=smoothstep(.84,.99,dist/z);
      sum += texture2D(page,p).rgb*w;
      total += w;
      tap = mat2(-.73737,.67549,-.67549,-.73737)*tap;
    }
    c = mix(c,sum/total,smoothstep(.52,1.5,radius));
  }
  if(ink>0. && depth<.46) {
    vec2 f=pixel*clamp(.001036/pixel.y,1.,3.9);
    float a=distanceAt(st+vec2(f.x,0.));
    float b=distanceAt(st-vec2(f.x,0.));
    float d=distanceAt(st+vec2(0.,f.y));
    float e=distanceAt(st-vec2(0.,f.y));
    float jump=max(a+b,d+e)-2.*z;
    float footprint=pixelSize(z);
    float hard=smoothstep(1.7,6.8,jump/footprint);
    float bend=smoothstep(.94,4.96,(max(max(a,b),max(d,e))-z)/footprint);
    vec4 delta=(vec4(a,b,d,e)-z)/footprint;
    float covered=dot(vec4(1.),1.-smoothstep(vec4(.31),vec4(3.),delta));
    float width=smoothstep(1.037,2.5,covered);
    float stroke=(.823*hard+.177*bend)*ink*width*(1.-smoothstep(.183,.467,depth));
    vec3 brown=mix(vec3(.052,.009,.003),vec3(.258,.033,.006),smoothstep(.19,.93,c.r));
    float blue=smoothstep(.081,.287,c.b-max(c.g,c.r));
    vec3 outline=mix(min(c*.576,brown),c*vec3(.709,.658,.771),blue);
    if(portrait>0.) {
      // The ridge of the nose can overlap its own cheek at three quarters.
      // Ink only the exposed silhouette, preserving the hand-drawn nose tip.
      vec2 r=f*1.48;
      float outside=max(max(texture2D(page,st+vec2(r.x,0.)).a,texture2D(page,st-vec2(r.x,0.)).a),
                        max(texture2D(page,st+vec2(0.,r.y)).a,texture2D(page,st-vec2(0.,r.y)).a));
      stroke*=mix(1.,mix(.033,1.24,smoothstep(.32,.93,outside)),portrait);
    }
    c=mix(c,outline,min(1.,stroke));
  }
  if(radiusMetres>0. && depth<.52) {
    float shadow=occlusion(pixel,z)*(1.-smoothstep(.237,.518,depth));
    c*=1.-vec3(.221,.278,.329)*shadow*(1.-.81*portrait);
  }
  // Soft halation comes only from bright neighbours, not from a
  // full-screen veil. It is narrow on the faces and larger on glinting water.
  vec3 halo=vec3(0.);
  vec2 wing=vec2(.809,.588);
  float spread=clamp(.0048/pixel.y,2.5,18.);
  for(int i=1;i<=8;i++){
    vec2 delta=pixel*wing*spread*float(i)*.125;
    vec3 b=texture2D(page,st+delta).rgb;
    halo+=b*smoothstep(.724,.99,dot(b,vec3(.3,.57,.13)));
    wing=mat2(-.73737,.67549,-.67549,-.73737)*wing;
  }
  c+=halo*(.0129-.0044*ink)*vec3(1.,.87,.728);
  #if !PARALLEL
    if(mistCount>0)c=throughMist(c,st,z);
    if(cover>0.)c=mix(c,throughMist(fibre,st,fibreZ),cover);
  #endif
  vec2 off=st-.5;
  c=pow(max(vec3(0.),c),vec3(1.037,1.03,1.016));
  c *= vec3(1.023,1.007,.991)*(1.034-.237*dot(off,off));
  // The last pass follows the drawn ink edges in display-referred colour.
  gl_FragColor=sRGBTransferOETF(vec4(c,1.));
}
`;function e_(i,e,t,n){let s=new Pt(1,1,{count:2,depthBuffer:!1}),r=[];return e.traverse(a=>{if(!a.isMesh||!a.layers.isEnabled(Rc))return;let o=a.material,l=new Xe({vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,defines:{...o.defines,SEPARATE_SILK:1},uniforms:{...o.uniforms,surfaceDepth:n.zBuffer,focalDistance:n.focus},transparent:!0,depthTest:!1,depthWrite:!1,side:o.side});l.forceSinglePass=!0,r.push({mesh:a,base:o,fog:l})}),n.silkTint={value:s.textures[0]},n.silkDistance={value:s.textures[1]},n.separateSilk={value:!1},a=>{let o=n.mistCount.value>0&&r.some(({mesh:h})=>h.visible);if(n.separateSilk.value=o,!o){i.setRenderTarget(a),i.render(e,t);return}let l=t.layers.mask,c=i.getClearAlpha();s.setSize(a.width,a.height);try{for(let{mesh:h}of r)h.layers.disable(0);i.setRenderTarget(a),i.render(e,t);for(let{mesh:h,fog:u}of r)h.material=u;t.layers.set(Rc),i.setClearAlpha(0),i.setRenderTarget(s),i.render(e,t)}finally{for(let{mesh:h,base:u}of r)h.layers.enable(0),h.material=u;i.setClearAlpha(c),t.layers.mask=l}}}function ya(i,e,t,n,s,r){let a=t.isOrthographicCamera?null:Up(r,t,e),o=new Pt(1,1,{depthTexture:new Dn(1,1),samples:s?4:2,colorSpace:Et}),l={page:{value:o.texture},zBuffer:{value:o.depthTexture},zNear:{value:t.near},zFar:{value:t.far},focus:{value:1},aperture:{value:0},ink:{value:0},lensScale:{value:0},radiusMetres:{value:0}};a&&Object.assign(l,a.uniforms);let c=a&&e_(i,e,t,l),h=new ba(new Xe({defines:{PARALLEL:t.isOrthographicCamera?1:0,MIST_STEPS:s?13:8,DOF_TAPS:s?31:12,AO_TAPS:s?14:7},uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
      void main() { st=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:Qy})),u=new Pt(1,1,{depthBuffer:!1}),d=new ba(new Xe({...zp,depthTest:!1,depthWrite:!1,uniforms:{tDiffuse:{value:u.texture},resolution:{value:new Te}}}));return(f,g)=>{a&&a.update(f,g);let{width:v,height:m}=i.domElement;o.setSize(v,m),l.zNear.value=t.near,l.zFar.value=t.far,l.focus.value=n.getDistance(),l.lensScale.value=t.projectionMatrix.elements[5]*m*.5,l.radiusMetres.value={ride:.096,front:.074,passenger:.045,face:.041,basket:.047,figure:.092,water:0,town:.73,lake:.26}[f],l.aperture.value=m/900*{ride:1.08,front:4.34,passenger:4.18,face:7.33,basket:5.62,figure:0,water:.84,town:0,lake:0}[f],l.ink.value={ride:.83,front:.867,passenger:.831,face:.773,basket:.67,figure:.812,water:0,town:.25,lake:0}[f],a?(c(o),a.motes.visible=!1):(i.setRenderTarget(o),i.render(e,t));let p=(s||f==="face"||f==="figure"||f==="passenger")&&f!=="town"&&f!=="water"&&f!=="lake";p&&u.setSize(v,m),i.setRenderTarget(p?u:null),h.render(i),p&&(d.material.uniforms.resolution.value.set(1/v,1/m),i.setRenderTarget(null),d.render(i))}}var Cc=new C(.63,1,.47).normalize(),xr=1,Bp=2,Gp=3,Vp=4;function Hp(i,e,t,n,s){let r=n/2,a=n>100?940:20,o=new vn(-r,r,r,-r,.1,2*a);o.layers.set(t);let l={value:new ye},c=new Pt(s,s,{minFilter:St,magFilter:St,depthTexture:new Dn(s,s)}),h=new Sn({colorWrite:!1,side:ot}),u=[];function d(g,v){let m=["head","locks","drop","ribbons","jaw","lid","lower","iris","smile","crease","brow","bowLip","lipGlow"].includes(g.userData.rig),p=v||m?new Xe({vertexShader:qp,fragmentShader:"void main(){gl_FragColor=vec4(0.);}",defines:v?{[v]:1}:{},uniforms:g.material.uniforms,colorWrite:!1,side:ot}):h;m&&(g.portraitDepth=p),u.push({mesh:g,depth:p,surface:null})}function f(g,v){o.position.copy(g).addScaledVector(v,a),o.lookAt(g),o.updateMatrixWorld(),l.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),u.length||(e.overrideMaterial=h);for(let m of u)m.surface=m.mesh.material,m.mesh.material=m.depth;i.setRenderTarget(c),i.render(e,o),i.setRenderTarget(null);for(let m of u)m.mesh.material=m.surface;e.overrideMaterial=null}return{cast:f,include:d,depth:{value:c.depthTexture},matrix:l}}var qp=`
varying vec3 P;
varying vec3 N;
varying vec3 pigment;
#ifdef COMBED
  attribute vec4 _comb;
  varying vec4 fibres;
#endif
uniform vec3 base;
uniform int stations;
varying float lane;
uniform bool mirrorPass;
uniform vec4 mirrorPlane;
uniform int style;
uniform float time;
#if defined(TRAILING_SILK) || defined(BLUE_WIND)
  uniform vec4 silkBounds;
#endif
#ifdef TRAILING_SILK
  uniform float windPhase;
  ${su}
#elif defined(BLUE_WIND)
  uniform float anchorHeight;
  ${Sp}
#endif
void main() {
  mat4 objectFrame=modelMatrix;
  #ifdef USE_INSTANCING
    objectFrame*=instanceMatrix;
  #endif
  vec3 point=position, localNormal=normal;
  #if defined(TRAILING_SILK) || defined(BLUE_WIND)
    vec3 rest=point*silkBounds.w+silkBounds.xyz;
    #ifdef TRAILING_SILK
      point=trail(rest,localNormal,time,windPhase,0.);
    #else
      point=tipWind(rest,localNormal,time,anchorHeight);
    #endif
    point=(point-silkBounds.xyz)/silkBounds.w;
  #endif
  vec4 world=objectFrame*vec4(point,1.);
  #ifdef COMBED
    fibres=_comb;
    if(style==24&&abs(_comb.w)<.01)fibres.xyz=normal;
  #endif
  if(style==11 || style==12) {
    vec2 d=world.xz;
    float h=max(0.,world.y);
    float influence=style==11 ? .011*min(1.6,h*h) : .019*min(.5,h);
    world.x+=influence*(sin(d.x*1.63+d.y*3.6+time*2.2)+.53*cos(d.x*5.3+d.y*7.0+time*4.72));
    world.z+=influence*.57*cos(d.x*2.61+d.y*2.73+time*2.65);
  }
  // Promenade rows correspond to the same 4,096 route stations as the GLB.
  // Perspective-correct interpolation gives a continuous signed lateral UV.
  if(style==7) {
    int band=gl_VertexID/stations-2;
    lane=float(band)*(abs(band)==1?.84:.5);
  } else lane=0.;
  P = world.xyz;
  N = normalize(mat3(objectFrame) * localNormal);
  pigment = base;
  #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
    pigment *= color.rgb;
  #endif
  if(mirrorPass) world.xyz-=2.*dot(mirrorPlane,world)*mirrorPlane.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,t_=`
varying vec3 P;
varying vec3 N;
varying vec3 pigment;
uniform vec3 sun, riderLight;
uniform float time, coverage;
uniform sampler2D nearDepth, farDepth;
#ifdef COMBED
  varying vec4 fibres;
#endif
uniform mat4 nearLight, farLight, riderInverse;
uniform int part;
uniform int style;
uniform int displayMode;
uniform float metal;
uniform float gloss;

float dice(vec2 p) {
  vec3 a = fract(p.xyx * vec3(.1031, .1030, .0973));
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}
float noise2(vec2 p) {
  vec2 f = fract(p), i = floor(p);
  vec2 g = f*f*(3.-2.*f);
  return mix(mix(dice(i), dice(i+vec2(1,0)), g.x),
    mix(dice(i+vec2(0,1)), dice(i+vec2(1,1)), g.x), g.y);
}
float visibility(sampler2D image, vec3 q, float bias) {
  if(any(greaterThan(abs(q-.5), vec3(.499)))) return 1.;
  float illuminated = 0.;
  vec2 unit = 1./vec2(textureSize(image, 0));
  for(int y=-1; y<=1; y++) for(int x=-1; x<=1; x++) {
    float z = texture2D(image, q.xy + vec2(x,y)*unit).r;
    illuminated += smoothstep(-bias, bias, z-q.z+bias);
  }
  return illuminated / 9.;
}
float irradiance(vec3 normal) {
  vec3 projected = (nearLight*vec4(P+normal*.0021,1.)).xyz*.5+.5;
  float litNear = visibility(nearDepth, projected, .000036);
  if(displayMode==1) return litNear;
  vec3 abroad = (farLight*vec4(P+normal*.014,1.)).xyz*.5+.5;
  float wide = visibility(farDepth, abroad, .00016);
  // Soft skylight keeps passing foliage from blacking out the face.
  float canopy = part==3 ? .18 : (part<=6 ? .54 : 1.);
  return litNear * mix(1., wide, canopy);
}

float oval(vec2 p,vec2 extent) {
  vec2 f=p/extent;
  return exp(-dot(f,f));
}
float contact() {
  vec2 road = (riderInverse*vec4(P,1.)).xz;
  vec2 p = vec2(abs(road.x+.087)-.637,road.y);
  return 1.-.69*oval(p,vec2(.088,.029))-.26*oval(p,vec2(.17,.077))
    -.16*oval(road+vec2(.118,.062),vec2(.75,.215));
}

${va}
${bp}
${Qi}
${lp}
vec3 paint() {
  if(style==6) return pigment * 1.32;
  vec3 n = normalize(N);
  vec3 v = normalize(cameraPosition-P);
  if(dot(n,v)<0.) n = -n;
  float view = min(1.,dot(v,n));
  vec3 direct = part<=6 ? riderLight : sun;
  float nl = dot(n,direct);
  float vis = irradiance(n);
  float key = smoothstep(-.236,.325,nl)*vis;
  vec3 localN = mat3(riderInverse)*n;
  if(part==3) {
    float fill = max(0.,dot(localN,normalize(vec3(.658,.76,.67))));
    nl = mix(nl,fill,.76);
    key = .21*key + .79*smoothstep(-.19,.71,fill);
  }
  float up = .5+.5*n.y;
  vec3 value = pigment;
  ${Cp}
  if(style==4) return value * (.99 + .14*key);
  if(style==19){
    vec3 silver=mix(vec3(.247,.139,.108),vec3(.572,.597,.663),smoothstep(-.41,.11,nl));
    float bar=1.-smoothstep(.118,.196,abs(n.y+.051));
    return silver+vec3(.767,.723,.662)*bar*(.796-.657*abs(n.z));
  }
  if(style==20) {
    vec3 glint=reflect(-v,n);
    float lit=clamp(.43*glint.y+.22*abs(glint.z)+.41*max(0.,nl),0.,1.);
    vec3 lacquer=mix(vec3(.003,.078,.075),vec3(.019,.286,.239),smoothstep(.046,.189,lit));
    lacquer*=.86+.32*max(.0,glint.y);
    float band=smoothstep(.49,.556,glint.y)*(1.-smoothstep(.618,.687,glint.y));
    lacquer+=vec3(.447,.692,.579)*(band+.36*pow(1.-view,3.));
    return lacquer*mix(.657,1.02,key);
  }
  if(style==21) {
    vec3 l=normalize(vec3(.336,.752,.396));
    float slope=dot(localN,l);
    float front=smoothstep(-.14,.14,(riderInverse*vec4(P,1.)).z);
    float light=.57*max(.0,slope)+.37*up+.05*key;
    vec3 silk=mix(vec3(.026,.011,.018),vec3(.118,.057,.057),light);
    silk*=mix(.718,1.,front)*mix(.76,1.,vis);
    float grazing=pow(1.-view,3.)*smoothstep(.03,.81,localN.y);
    return silk+vec3(.136,.066,.054)*grazing;
  }
  if(style==22 || style==23) {
    vec3 r=mat3(riderInverse)*reflect(-v,n);
    float latitude=r.y+.081*r.x;
    float horizon=smoothstep(-.097,-.044,latitude);
    float sunspot=dot(r,normalize(vec3(.462,.611,.565)));
    vec3 hull=mix(vec3(.086,.039,.022),vec3(.705,.696,.751),horizon);
    hull+=vec3(.389,.313,.221)*smoothstep(.188,.568,-latitude);
    hull=mix(hull,vec3(.196,.386,.658),.86*smoothstep(.504,.782,latitude));
    hull+=vec3(1.214,1.06,.785)*(1.-smoothstep(.029,.081,abs(latitude-.008)));
    hull+=vec3(.457,.449,.372)*(1.-smoothstep(.011,.058,abs(latitude+.224)));
    float window=(1.-smoothstep(.035,.085,abs(r.x+.344)))*smoothstep(-.32,.476,r.y);
    if(style==22) hull=hull*vec3(1.61,.869,.125)+vec3(.118,.029,.002);
    hull*=.685+.331*key;
    hull+=vec3(1.43,1.215,.931)*(.77*window+smoothstep(.968,.984,sunspot));
    hull+=vec3(.723,.602,.327)*pow(1.-view,4.);
    return hull;
  }
  if(style==10) return value*vec3(1.43,1.16,1.34)+vec3(.028,.004,.008);
  if(style==7) {
    vec2 p=P.xz*11.;
    float sand=noise2(p*.407)*.35+noise2(p*3.2)*.24+noise2(p*11.3)*.4;
    float pebble=noise2(p*8.1+vec2(4.319,.576));
    value*=.947+.121*sand+.094*smoothstep(.662,.728,pebble);
    value+=vec3(.158,.117,.083)*smoothstep(.794,.883,pebble);
    value*=1.-.184*smoothstep(.74,.803,1.-pebble);
    value *= vec3(.85,.86,.92)+sand*vec3(.35,.29,.26);
    vec2 drift = .13*vec2(sin(time*1.4+p.y*.054),cos(time*1.76+p.x*.09));
    float shade = noise2(p*.56+drift)+.40*noise2(p*1.31+drift)+.28*noise2(p*3.1);
    float branch=smoothstep(.326,1.82,abs(P.x+.15)+P.z*.33)*(1.-smoothstep(1.6,4.7,abs(P.z)));
    branch=max(branch,.646*smoothstep(.32,.738,noise2(P.xz*.187)));
    float dapples=smoothstep(.773,.96,shade);
    value *= mix(vec3(1.),vec3(.246,.303,.53),branch*dapples);
    value *= vec3(1.198,1.124,1.215)*contact();
    value *= mix(vec3(.568,.593,.782),vec3(1.),vis);
  } else if(style==8) {
    float fields=noise2(P.xz*.046)*.55+noise2(P.xz*.307)*.32+noise2(P.xz*1.28)*.13;
    float patches=noise2(P.xz*3.)*.59+noise2(P.xz*16.)*.41;
    value *= mix(vec3(.214,.478,.684),vec3(1.69,1.53,1.05),fields*.692+patches*.308);
    value *= .81+.25*noise2(P.xz*67.);
    value *= mix(vec3(.42,.546,.837),vec3(1.),vis);
    float petals=smoothstep(.673,.764,patches)*smoothstep(.36,.61,fields);
    value+=vec3(.23,.167,.047)*petals;
  } else if(style==25 || style==26) {
    // Mineral grain follows the actual wall and disappears below pixel size.
    bool curb=style==25;
    vec2 p=(P.xz+P.y*vec2(-.647,.938))*(curb?7.6:.58);
    float w=length(fwidth(p));
    float chalk=noise2(p*.76)+.61*noise2(p*3.2);
    float fissure=abs(noise2(p*2.4+vec2(.74,2.38))-.522);
    float grit=noise2(p*17.)-.5;
    float mineral=grit*(1.-smoothstep(.016,.093,w))*(curb?.36:.13);
    float lines=(1.-smoothstep(.002,.021+w*.21,fissure))*(1.-smoothstep(.04,.24,w));
    float field=smoothstep(.61,.9,chalk+mineral);
    value*=mix(vec3(.89,.83,.792),vec3(1.09,1.06,1.032),field);
    value*=1.+mineral-.126*lines;
    value+=vec3(.073,.064,.047)*smoothstep(.87,1.21,chalk+1.4*mineral);
    if(!curb) {
      // Distinguish green crowns from the warm plaster in a single street batch.
      float crown=smoothstep(.032,.073,value.g-value.r)*smoothstep(.016,.083,value.g-value.b);
      vec2 spray=(P.xz+P.y*vec2(.616,-.914))*3.33;
      float leaves=.62*noise2(spray)+.38*noise2(spray*3.84);
      float hill=smoothstep(.186,.776,leaves+.22*up-.12);
      vec3 trees=mix(vec3(.57,.723,.893),vec3(1.179,1.29,.87),hill);
      value*=mix(vec3(1.),trees,crown);
      value+=vec3(.189,.23,.032)*smoothstep(.594,.719,leaves)*hill*crown*up;
      value*=mix(vec3(.741,.76,.89),vec3(1.),vis);
    }
    if(curb) {
      float base=1.-smoothstep(.018,.132,P.y+.065*(chalk-.72));
      value*=mix(vec3(1.),vec3(.54,.618,.482),base*field);
    }
  } else if(style==29){
    vec2 b=vec2(P.x-P.z*.43, P.y*.279+P.z*.03);
    float grain=noise2(b*16.1);
    float strip=noise2(b*9.1+grain*.198);
    float tooth=noise2(b*57.)-.5;
    float cuts=smoothstep(.49,.69,strip*.71+grain*.34+tooth*.175);
    value*=mix(vec3(.492,.41,.557),vec3(1.513,1.52,1.381),cuts);
    value*=.886+.33*noise2(b*4.4)+.23*tooth;
  } else if(style==18){
    vec2 p=P.xz+P.y*vec2(.48,1.23);
    float dash=.67*noise2(p*.68)+.33*noise2(p*2.96);
    float brush=.53*noise2(p*.123)+.47*dash;
    value*=mix(vec3(.46,.681,1.28),vec3(1.41,1.26,.77),smoothstep(.19,.74,brush));
    value+=vec3(.186,.216,.04)*smoothstep(.54,.72,dash)*up;
    value+=vec3(.126,.164,.058)*smoothstep(.66,.82,noise2(p*2.73)+.29*dash)*smoothstep(.24,.72,brush);
    value*=mix(vec3(.524,.681,.83),vec3(1.),vis);
  }

  bool skin = style==1;
  bool hair = style==2;
  bool plant = part==8;
  ${ap}
  vec3 ambient = mix(vec3(.47,.312,.36),vec3(.73,.70,.84),up);
  if(plant) ambient *= vec3(.65,.79,.88);
  if(style==2) value*=vec3(.958,.904,.783);
  if(hair) ambient *= vec3(.87,.634,.56);
  if(skin) ambient = mix(vec3(.475,.247,.226),vec3(.731,.609,.632),up);
  vec3 light = vec3(1.06,1.005,.93) * (.91+.22*max(0.,nl));
  if(part>=7) light += vec3(.07,.06,.048);
  vec3 color = value * mix(ambient,light,key);
  vec3 actor=(riderInverse*vec4(P,1.)).xyz;
  if(skin) {
    float plane=dot(localN,normalize(vec3(.681,.705,.412)));
    float form=smoothstep(-.027,.014,plane);
    float under=smoothstep(1.347,1.382,actor.y)*(1.-smoothstep(1.473,1.502,actor.y));
    vec3 tone=mix(vec3(.952,.366,.186),vec3(1.063,.663,.451),.12+.88*form);
    tone*=vec3(1.,.937,.902)+vec3(0.,.049,.058)*vis;
    tone=mix(tone,vec3(.91,.327,.167),under*.8*(1.-.42*vis));
    float edge=1.-smoothstep(.09,.235,view);
    color=mix(tone,vec3(1.111,.829,.544),edge*smoothstep(-.47,.381,localN.y-localN.z));
    color*=mix(vec3(1.),min(vec3(1.03),value/vec3(.96,.624,.418)),.58);
    color+=vec3(.091,.067,.048)*smoothstep(.79,.916,plane)*smoothstep(.658,.884,vis);
  }
  ${Tp}
  if(style==15) {
    float grain=noise2(vec2(actor.x*41.+actor.z*82.,actor.y*1031.+actor.x*61.));
    float knot=noise2((actor.xy+actor.z*.36)*188.);
    float exposure=.5+.5*dot(localN,normalize(vec3(.35,.574,.824)));
    color*=vec3(1.273,1.196,1.028)*(.768+.217*grain+.207*knot)*(.861+.437*exposure);
    color+=vec3(.239,.171,.074)*pow(max(0.,dot(n,normalize(v+direct))),34.)*vis;
  }
  if(style==16) {
    vec3 ref=reflect(-v,n);
    float facet=sin(dot(floor(ref*7.47),vec3(3.19,.587,-2.89)));
    float h=smoothstep(-.16,.82,-ref.y+.327*ref.x);
    color=mix(vec3(.57,.12,.002),vec3(1.08,.686,.012),.08+.91*h)*(.83+.28*facet);
    color+=vec3(1.16,.823,.327)*pow(1.-view,2.5);
    color+=vec3(.242,.211,.026)*smoothstep(.76,.91,abs(facet));
    color+=vec3(.86,.94,1.)*smoothstep(.78,1.,dot(ref,normalize(vec3(.33,.74,.64))));
  }
  if(style==17) {
    float grain=noise2((actor.xy+actor.z)*478.);
    color*=1.102+.112*grain+.268*key;
    color+=vec3(.208,.106,.031)*pow(1.-view,2.31)*vis;
    if(part==2) {
      float petal=smoothstep(.07,.117,dot(localN,normalize(vec3(.67,.74,.37)))+.21*vis);
      color=value*mix(vec3(.967,.689,.388),vec3(1.239,1.072,.769),.283+.717*petal);
      color+=vec3(.113,.126,.026)*pow(1.-view,2.86)*vis;
    }
  }
  if(part<=6 && !skin) {
    float bounce = max(0.,dot(localN,normalize(vec3(-.44,.46,-.79))));
    color += value * vec3(.225,.164,.148)*bounce;
  }
  if(metal>.15) {
    vec3 ref = reflect(-v, n);
    float h = ref.y*.5+.5;
    vec3 city = mix(vec3(.48,.34,.24),vec3(.16,.19,.22),smoothstep(.22,.48,h));
    vec3 reflection = mix(city,mix(vec3(1.75,1.72,1.57),vec3(.37,.75,1.1),h),smoothstep(.46,.55,h));
    float band = smoothstep(.81,.93,sin(h*16.+ref.x*.65))*.5;
    color = mix(color,value*reflection*(1.+band),metal*.82);
  }
  if(gloss>.53 && style!=14 && !skin) {
    float shine = pow(max(0.,dot(n,normalize(v+direct))),mix(38.,152.,gloss));
    color += mix(vec3(1.),value,metal*.65)*gloss*shine*key*1.1;
  }
  float rim = pow(1.-view,3.8)*smoothstep(.04,.68,localN.y-localN.z*.67-localN.x*.38);
  if(part<7 && style!=13 && style!=14 && !skin) color += vec3(.34,.178,.061)*rim;
  if(part<=6) color *= 1.-(1.-smoothstep(.0,.104,view))*.23;
  else if(displayMode==0) {
    float range=length(cameraPosition-P);
    float haze=smoothstep(25.,844.,range)*(1.-smoothstep(85.,410.,cameraPosition.y)*.73);
    color=mix(color,vec3(.213,.513,.838),haze*.516);
  }
  return color;
}

void main() {
  #if defined(SCREENED) && !defined(CLUSTER)
  // Screen-locked coverage keeps all materials of the same tree or house in sync.
  if(coverage<1.) {
    float threshold = fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
    if(threshold>=coverage) discard;
  }
  #endif
  vec3 c=paint();
  if(part>6)c=morning(c);
  else {
    c=raincoat(lakeLight(c,air));
    if(air.y>.0 && (part==2 || style==20 || metal>.31)) {
      vec3 v=normalize(cameraPosition-P);
      float sky=reflect(-v,normalize(N)).y;
      float gleam=smoothstep(.42,.673,sky)*(1.-smoothstep(.72,.93,sky));
      c+=vec3(.103,.175,.231)*gleam*air.y*(part==2?.46:1.);
    }
  }
  float opacity=1.;
  if(part<=6 && mirrorPass)opacity-=smoothstep(.142,1.076,(riderInverse*vec4(P,1.)).y);
  gl_FragColor = vec4(c,opacity);
  #include <colorspace_fragment>
}
`,n_=`
varying vec3 direction;
${va}
uniform sampler2D mountains;
uniform bool mirrorSky;
uniform int displayMode;
uniform mat4 riderInverse;

void main() {
  vec3 d = normalize(direction);
  if(mirrorSky)d.y=-d.y;
  vec3 c;
  if(isOrthographic) {
    c=mix(vec3(.963,.905,.799),vec3(.784,.909,.921),smoothstep(-.8,.8,d.y));
  } else if(displayMode==0) {
    float yaw = atan(d.x,-d.z);
    float vertical = .154 + asin(clamp(d.y,-1.,1.))*(2.55+.177*d.z)+.026*d.x;
    float angle = yaw+.09*sin(2.*yaw)+.054*cos(3.*yaw);
    float u=.872*fract(.544+(angle+.394)/1.34639685);
    vec2 texel=vec2(u,vertical);
    vec2 du=vec2(length(dFdx(d))*.69,0.);
    vec2 dv=vec2(0.,length(dFdy(d))*2.27);
    c=textureGrad(mountains,texel,du,dv).rgb;
    if(u<.128) {
      vec3 edge=textureGrad(mountains,texel+vec2(.872,0.),du,dv).rgb;
      c=mix(edge,c,smoothstep(0.,.128,u));
    }
    c = mix(vec3(.019,.185,.742),c,1.-smoothstep(.837,.998,vertical));
    c = mix(c, vec3(.067,.239,.223), 1.-smoothstep(.003,.149,vertical));
    vec3 eye=cameraPosition;
    if(mirrorSky)eye.y=-.96-eye.y;
    c=weatherSky(c,eye,d);
  } else {
    vec3 origin = (riderInverse*vec4(cameraPosition,1.)).xyz;
    vec3 ray = mat3(riderInverse)*d;
    vec2 p = origin.xz + origin.y*ray.xz/max(.0001,-ray.y);
    vec2 a = (vec2(abs(p.x+.087)-.637,p.y))/vec2(.118,.042);
    vec2 b = (p+vec2(.23,.16))/vec2(1.027,.246);
    float shadow = dot(a,a)>16. ? 0. : .64*exp(-dot(a,a));
    shadow += .25*exp(-dot(b,b));
    c = mix(vec3(.97,.84,.66),vec3(.72,.875,.90),smoothstep(-.23,.24,d.y));
    c = mix(c,vec3(.105,.056,.037),shadow);
  }
  gl_FragColor = vec4(c,1.);
  #include <colorspace_fragment>
}
`;function i_(i,e){if(/Silk skin|Apricot porcelain|^Rose$|Rose opal/.test(i))return 1;let t=Ep(i,e)||Rp(i,e);return t||(/Milk and peaches/.test(i)?4:i==="Cocoa knit"?21:i.startsWith("Brass h")||i.startsWith("Brass p")?22:/Porcelain frills/.test(i)?27:/Midnight · puff|Velvet · pleats|Ink blue · dress/.test(i)?28:/Oiled willow|Wicker/.test(i)?15:i.startsWith("Sun drop")?16:/Marigold petals|Daisy · ivory/.test(i)?17:e===2&&/Kumquat|Copper|Reflected|glints|Filaments/.test(i)?2:i==="Painted woodland"?18:i==="Plane bark"?29:i==="Summer garden"?11:i==="Meadow bloom"?12:/highlight/.test(i)?6:e===3&&/Chestnut/.test(i)?10:e===3&&/Ink ·|Micro hair|Ear ·/.test(i)?4:i==="Aegean glaze"?5:i==="Sun-washed sandy path"?7:i==="Summer turf"?8:i==="Glacial limestone"?25:i==="Painted stucco"?26:i==="Chrome"?e===5?19:23:i==="Lagoon enamel"?20:0)}function Wp(){this.array=null}function s_({index:i,attributes:e}){i.onUpload(Wp);for(let t of Object.values(e))(t.isInterleavedBufferAttribute?t.data:t).onUpload(Wp)}function Xp(i,e,t,n){let s=Hp(i,e,Bp,3.35,2048),r=Hp(i,e,Gp,900,4096),a=new C,o=new C,l=new ye,c={value:0},h=new Pt(1440,864,{colorSpace:Et}),u=new Pt(960,576,{colorSpace:Et}),d=new qe(0,1,0,.48),f={stations:{value:t.userData.road.length},puddle:{value:null},mirrorPlane:{value:d},time:{value:0},riderInverse:{value:l},riderLight:{value:o},mirrorPass:{value:!1},shoreImage:{value:null},pixels:{value:new Te},nearDepth:s.depth,nearLight:s.matrix,farDepth:r.depth,farLight:r.matrix,sun:{value:Cc},displayMode:c},g=yp(e,t.userData,f);Object.assign(f,g.uniforms);let v=[],m=[],p=new Map,y=new ye().makeScale(1,-1,1).setPosition(0,-.96,0),M=new ye,x=new Ln,_=new jt,w;t.updateWorldMatrix(!0,!0),t.traverse(P=>{if(!P.isMesh)return;let{part:N,screened:I}=P.userData;if(!N)throw new Error("模型中缺少分区信息");let D=P.material,k=i_(D.name,N);if(N>6&&v.push(P),k===7&&P.geometry.attributes.position.count!==5*f.stations.value)throw new Error("步道网格与天气区域的环湖坐标不一致");if(k===5){Np(P,f,n,t.userData.fleet),w=P.material.uniforms.hulls;return}(N>6||P.geometry.attributes._comb||D.name.startsWith("Filaments"))&&s_(P.geometry),N<=6?((N===4||N===5||["legs","pedalR","pedalL","skirt","body"].includes(P.userData.rig))&&P.layers.enable(Vp),D.name.startsWith("Filaments")||P.layers.enable(Bp)):(N!==10||!P.userData.rig)&&P.layers.enable(Gp),(N===9||N===10||N===8||k===8)&&(P.layers.enable(xr),P.frustumCulled&&m.push(P));let U={value:1};if(I){let z=I.join(",");p.has(z)||p.set(z,{anchor:I,top:-1/0,part:N,coverage:U});let V=p.get(z);U=V.coverage,V.top=Math.max(V.top,_.setFromObject(P).max.y)}P.material=new Xe({name:D.name,defines:I?{SCREENED:1}:P.geometry.attributes._comb?{COMBED:1}:{},uniforms:{...f,coverage:U,base:{value:D.color},metal:{value:D.isMeshBasicMaterial?0:D.metalness},gloss:{value:D.isMeshBasicMaterial?0:1-D.roughness},part:{value:N},style:{value:k}},side:ot,vertexColors:!!P.geometry.attributes.color,vertexShader:qp,fragmentShader:t_});let W=P.userData.rig==="locks"?"TRAILING_SILK":P.userData.rig==="dsWave"?"BLUE_WIND":"";W&&(P.material.defines[W]=1,P.material.uniforms[W==="TRAILING_SILK"?"windPhase":"anchorHeight"]={value:0},P.material.uniforms.silkBounds={value:new qe(...P.position.toArray(),P.scale.x)},P.frustumCulled=!1),N<=6&&!D.name.startsWith("Filaments")&&s.include(P,W),D.dispose()});let E=Lp(e,v,t.userData.plantings),b=Dp(e,v,f,xr);r.cast(new C(0,0,-208),Cc),n.colorSpace=Et,n.wrapS=Vi;let A=new it(new Wi(1,32,18),new Xe({side:Kt,depthWrite:!1,uniforms:{...g.uniforms,mirrorSky:f.mirrorPass,mountains:{value:n},displayMode:c,riderInverse:f.riderInverse},vertexShader:`
      varying vec3 direction;
      void main(){
        if(isOrthographic){
          direction=vec3(position.xy*1.6,1.);
          gl_Position=vec4(direction,1.);
          return;
        }
        direction=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }
    `,fragmentShader:n_}));A.layers.enable(xr),A.frustumCulled=!1,A.renderOrder=10,e.add(A);let R=new ye,F=new C;return(P,N,I,D,k,U,W)=>{if(P==="water"){if(W){let j=k.position,re=g.uniforms.banks.value.find(xe=>Math.hypot(xe.x-j.x,xe.y-j.z)<xe.z);if(R.identity(),Math.hypot(j.x,j.z)>10){let xe=re?re.x:j.x,ie=re?re.y:j.z,Se=Math.atan2(xe,ie+208);F.set(0,0,re?-26:-44).applyMatrix4(R.makeRotationY(Se)),R.setPosition(F.x+xe,0,F.z+ie)}}N.position.applyMatrix4(R),N.lookAt(I.applyMatrix4(R)),N.updateMatrixWorld()}w.value=U,c.value=P==="figure"?1:0,f.time.value=D;let z=g.update(P,N.position,D);k.updateWorldMatrix(!0,!1),l.copy(k.matrixWorld).invert(),a.set(-.06,.9,0).applyMatrix4(k.matrixWorld),o.copy(Cc).transformDirection(k.matrixWorld).lerp(Cc,.78).normalize(),s.cast(a,o);let V=N.position,J=Math.max(.001,Math.hypot(V.x-I.x,V.z-I.z)),ce=(V.x-I.x)/J,ae=(V.z-I.z)/J,se=k.matrixWorld.elements,he=Math.max(k.matrixWorld.elements[13]+.05,I.y-V.distanceTo(I)/N.projectionMatrix.elements[5]);for(let{anchor:[j,re,xe],top:ie,part:Se,coverage:dt}of p.values()){if(dt.value=1,c.value!==0||P==="water"||P==="lake"||P==="town")continue;let Ge=j-I.x,Ke=re-I.z,Ze=Ge*ce+Ke*ae,$e=Math.abs(Ge*ae-Ke*ce),_t=he+(V.y-he)*ct.clamp((Ze-xe)/J,0,1),Lt=Se===8&&ie-se[13]<.93;dt.value*=1-ct.smoothstep(Ze,.03,.26)*(1-ct.smoothstep($e,xe+(Lt?.128:.451),xe+(Lt?.296:.753)))*(1-ct.smoothstep(Ze-xe,J,J+.4))*ct.smoothstep(ie-_t,-.12,.09)}for(let j of v)j.visible=P!=="figure"&&j.material.uniforms.coverage.value>.001;if(E(P,N),b(P,V),P==="figure")return;let Fe=N.layers.mask,Y=i.getClearAlpha();if(f.pixels.value.set(i.domElement.width,i.domElement.height),f.mirrorPass.value=!0,f.shoreImage.value=null,f.puddle.value=null,i.setClearAlpha(0),z){let j=Math.hypot(se[0],se[2]);d.set(-se[0]*se[1]/j,j,-se[2]*se[1]/j,0),d.w=-(d.x*se[12]+d.y*se[13]+d.z*se[14]),N.layers.set(Vp),i.setRenderTarget(u),i.render(e,N),d.set(0,1,0,.48),f.puddle.value=u.texture}N.layers.set(xr),M.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse).multiply(y),x.setFromProjectionMatrix(M);for(let j of x.planes)j.constant+=.06;for(let j of m)j.visible&&x.intersectsObject(j)?j.layers.enable(xr):j.layers.disable(xr),j.frustumCulled=!1;i.setRenderTarget(h),i.render(e,N),i.setClearAlpha(Y),i.setRenderTarget(null);for(let j of m)j.frustumCulled=!0;N.layers.mask=Fe,f.mirrorPass.value=!1,f.shoreImage.value=h.texture}}var ou=2*Math.PI,Yp=i=>Math.max(0,Math.min(1,i));function _a(i,e,t){let n=Yp((t-i)/(e-i));return n*n*(3-2*n)}function wa(i,e){return Ms(i.children,e)}function cu(i,e){return Ms(i.children,e,!1)}function Ms(i,e,t=!0){let n=i.map(s=>{let r=s.geometry;for(let c of["position","normal"]){let h=r.getAttribute(c),u=new st(new Float32Array(3*h.count),3);for(let d=0;d<h.count;d++)u.setXYZ(d,h.getX(d),h.getY(d),h.getZ(d));(c==="position"||t)&&u.setUsage(Zl),r.setAttribute(c,u)}s.updateMatrix(),r.applyMatrix4(s.matrix),s.position.set(0,0,0),s.scale.set(1,1,1),s.quaternion.identity(),s.updateMatrix(),s.frustumCulled=!1;let{position:a,normal:o}=r.attributes,l=e(a.array,o.array,r);return(c,h,u,d)=>{l(c,h,u,d),a.needsUpdate=!0,t&&(o.needsUpdate=!0)}});return(s,r,a,o)=>{for(let l of n)l(s,r,a,o)}}function r_(i,e){let t=h=>h instanceof ArrayBuffer?h:Uint8Array.from(atob(h),u=>u.charCodeAt(0)).buffer,n=new Int16Array(t(e.positions)),s=new Int8Array(t(e.normals)),{unit:r,posture:a}=e,o=a.length,l=[new Float32Array(3),new Float32Array(3)],c=wa(i,(h,u)=>{let d=h.length;if(d*o!==n.length||n.length!==s.length)throw new Error("腿部采样与网格顶点数量不符");return(f,g,v,m)=>{let p=1-g-v-m,y=(f+o-1)%o*d,M=f*d,x=(f+1)%o*d,_=(f+2)%o*d;for(let w=0;w<d;w++)h[w]=(g*n[y+w]+v*n[M+w]+m*n[x+w]+p*n[_+w])*r,u[w]=(g*s[y+w]+v*s[M+w]+m*s[x+w]+p*s[_+w])/127}});return h=>{let u=(h/ou-Math.floor(h/ou))*o,d=Math.floor(u),f=u-d,g=-.5*f*(1-f)*(1-f),v=1+f*f*(1.5*f-2.5),m=.5*f*(1+f*(4-3*f)),p=.5*f*f*(f-1);c(d,g,v,m);for(let y=0;y<2;y++){let M=y*o/2,x=(M+d)%o,_=a[(x+o-1)%o],w=a[x],E=a[(x+1)%o],b=a[(x+2)%o];for(let A=0;A<3;A++)l[y][A]=g*_[A]+v*w[A]+m*E[A]+p*b[A]-a[M][A]}return l}}function Ic(i,e,t,n,s=t,r=n){let a=Math.cos(e),o=Math.sin(e);i.rotation.z=e,i.position.set(s-a*t+o*n,r-o*t-a*n,0)}function jp(i,e,t){let{crank:[n,s],offset:[r,a],pitch:o}=t,l=e===0?1:-1,c=n+l*r,h=s+l*a,u=Math.cos(o[e]),d=Math.sin(o[e]),f=wa(i,(g,v)=>{let m=g.slice(),p=v.slice(),y=new Float32Array(g.length/3),M=y.slice();for(let x=0,_=0;x<g.length;x+=3,_++){let w=d*(g[x]-c)+u*(g[x+1]-h);if(w<=.092)continue;let E=Yp((w-.039)/.082),b=E*E*(3-2*E);y[_]=(w-.092)*b,M[_]=b+(w-.092)*6*E*(1-E)/.082}return(x,_)=>{for(let w=0,E=0;w<g.length;w+=3,E++){let b=y[E];if(!b)continue;g[w]=m[w]+b*x*u,g[w+1]=m[w+1]-b*x*d,g[w+2]=m[w+2]+b*_;let A=M[E]*((u*p[w]-d*p[w+1])*x+p[w+2]*_);v[w]=p[w]-d*A,v[w+1]=p[w+1]-u*A}}});return(g,v,m)=>{let p=.5*(o[e]-o[1-e])*(1-g);Ic(i,p,c,h,n+l*(r*g+a*v),s+l*(a*g-r*v)),f(m[1],l*m[2])}}function Pc(i,e,t,n,s){let r=_a(-.08,.08,-t),a=_a(1,1.85,((i+.214)/.108)**2+(t/.116)**2),o=a*_a(-.344,-.033,i)*_a(.275,.165,Math.abs(t));n[s]=(1-r)*o*Math.max(0,1.01-e)*4.5,n[s+1]=r*o*Math.max(0,1.033-e)*2.7;let l=.008*a*_a(-.344,-.604,i);n[s+2]=l*Math.cos(17*i-6*t),n[s+3]=l*Math.sin(17*i-6*t)}function a_(i){return wa(i,(e,t)=>{let n=e.slice(),s=t.slice(),r=new Float32Array(e.length/3*16);for(let a=0,o=0;a<e.length;a+=3,o+=16){let l=e[a],c=e[a+1],h=e[a+2];Pc(l,c,h,r,o),Pc(l+5e-4,c,h,r,o+4),Pc(l,c+5e-4,h,r,o+8),Pc(l,c,h+5e-4,r,o+12);for(let u=4;u<16;u++)r[o+u]=(r[o+u]-r[o+u%4])*2e3}return(a,o,l,c)=>{let h=u=>a*r[u]+o*r[u+1]+l*r[u+2]+c*r[u+3];for(let u=0,d=0;u<e.length;u+=3,d+=16){e[u+1]=n[u+1]+h(d);let f=1+h(d+8);t[u]=s[u]*f-s[u+1]*h(d+4),t[u+2]=s[u+2]*f-s[u+1]*h(d+12)}}})}function o_(i,e,t){let n=(e.crank[0]-e.hubs[1])/32,s=(e.crank[1]-e.hubs[2]+i*.048)/32,r=ou*t,a=Math.round(.097*r/Math.hypot(n,s));return{dx:n,dy:s,ratio:i*a/r}}function Kp(i,e,t,n){let{dx:s,dy:r,ratio:a}=o_(e,t,n);return o=>{let l=o*a-Math.round(o*a);i.position.set(s*l,r*l,0)}}function Jp(i,e,t){let[n,s,r]=e.hubs,[a,o]=e.crank,l=i.get("frontWheel"),c=i.get("rearWheel"),h=i.get("crank"),u=Kp(i.get("chainTop"),1,e,t),d=Kp(i.get("chainBottom"),-1,e,t),f=jp(i.get("pedalR"),0,e),g=jp(i.get("pedalL"),1,e),v=r_(i.get("legs"),e),m=a_(i.get("skirt"));return(p,y)=>{Ic(l,-y,n,r),Ic(c,-y,s,r),Ic(h,-p,a,o),u(p),d(p);let M=Math.cos(p),x=Math.sin(p),[_,w]=v(p);f(M,x,_),g(M,x,w),m(_[0],w[0],2*M*x,-2*x*x)}}var{sin:Ri,cos:lu}=Math,{smoothstep:Ma}=ct,Lc=58*Math.PI/180,Ci=(i,e,t)=>new C(i*lu(Lc)+e*Ri(Lc),t,i*Ri(Lc)-e*lu(Lc)),c_=new C(-.785,1.008,.011),hu=Ci(0,1,0),Kn=(i,e,t,n,s)=>Ma(i,e,t)*(1-Ma(i,n,s)),em=[[127.5,128.47,129.39,130.37],[140.7,141.58,142.51],[149.4,150.32,151.23,152.91,153.85,154.78],[163.46,164.38,165.32]],Zp=em.flat();function tm(i){let e=i%360;for(let t of em){let n=Kn(e,t[0]-1.25,t[0]-.55,t.at(-1)+.29,t.at(-1)+1.12);if(!n)continue;let s=t.findIndex(u=>u>e-.38),r=e-t[s<0?t.length-1:s],a=Kn(r,-.39,-.045,.03,.32),o=Kn(r,-.196,-.067,.025,.146),l=Kn(r,.052,.144,.245,.38),c=Kn(r,-.46,-.39,-.3,-.065),h=Kn(r,-1.26,-1.02,-.82,-.52);return{w:n,d:r,lift:a,bite:o,chew:l,look:c,peek:h,shut:Math.max(l*.98,Kn(r,-.088,-.017,.15,.24)),smile:1-Math.max(o,.157*l*(1+Ri(r*45))),nod:.105+.147*c+.063*a+.039*l*Ri(r*41)-.092*h}}}function $p(i,e,[t,n],s){let r=new C().fromArray(t),a=new C().fromArray(n),o=r.clone().lerp(a,.491).add(Ci(.013,.009*s,-.027)),l=o.clone().sub(r),c=a.clone().sub(o),h=l.length(),u=c.length(),d=a.clone().sub(r);d.divideScalar(d.lengthSq());let f=new C,g=wa(i,(p,y)=>{let M=p.slice(),x=y.slice(),_=new Float32Array(p.length/3);for(let w=0;w<p.length;w+=3)_[w/3]=Ma(f.fromArray(p,w).sub(r).dot(d),.32,.69);return w=>{for(let E=0;E<p.length;E+=3){let b=_[E/3];b&&(f.fromArray(M,E).sub(o).applyQuaternion(w).add(o),p[E]=M[E]+b*(f.x-M[E]),p[E+1]=M[E+1]+b*(f.y-M[E+1]),p[E+2]=M[E+2]+b*(f.z-M[E+2]),f.fromArray(x,E).applyQuaternion(w),y[E]=x[E]+b*(f.x-x[E]),y[E+1]=x[E+1]+b*(f.y-x[E+1]),y[E+2]=x[E+2]+b*(f.z-x[E+2]))}}}),v=new Qe,m=new Qe;return(p,y,M)=>{if(!p)return g(v.identity());let x=y.clone().sub(r),_=Math.min(x.length(),h+u-1e-4);x.normalize();let w=(h*h-u*u+_*_)/(2*_),E=Ci(.15,s,-.86).projectOnPlane(x).setLength(Math.sqrt(Math.max(0,h*h-w*w)));E.addScaledVector(x,w),m.copy(i.quaternion).slerp(v.setFromUnitVectors(f.copy(c).normalize(),x.multiplyScalar(_).sub(E).normalize()),p),i.quaternion.slerp(v.setFromUnitVectors(f.copy(l).normalize(),E.normalize()),p),i.position.copy(r).sub(f.copy(r).applyQuaternion(i.quaternion)),g(v.copy(i.quaternion).invert().multiply(m)),e.quaternion.slerp(M,p),e.position.copy(c).applyQuaternion(m).add(f.copy(l).applyQuaternion(i.quaternion)).add(r).sub(f.copy(a).applyQuaternion(e.quaternion))}}function l_(i){let e=[new Wi(.011,16,10).scale(1.29,.82,1)];for(let n=0;n<26;n++){let s=n*2.4,r=2*(n+.5)/26-1,a=.0104*Math.sqrt(1-r*r);e.push(new Wi(.0024,10,6).scale(1.8,1,.93).rotateZ(.51*Ri(4*s)).rotateY(-s+1.57).translate(1.25*a*lu(s),.0088*r,a*Ri(s)))}let t=new it(qf(e),i);return t.visible=!1,t}var Qp=Ci(.022,.008,.002),uu=Ci(-.211,.595,.901).normalize();function h_(i,e){let t=i.children.filter(c=>/^(Bamboo|Brass hardware|Caramel seat|Cedar)/.test(c.material.name)),n=[-1,1].map(c=>e.clone().addScaledVector(hu,.006*c)),s=[-1,1].map(c=>Ci(-.211,.595+.129*c,.901).normalize()),r=[new Qe,new Qe],a=[new C,new C],o=new C,l=Ms(t,(c,h)=>{let u=c.slice(),d=h.slice();return()=>{for(let f=0;f<c.length;f+=3){let g=f<c.length/2?0:1;o.fromArray(u,f).sub(n[g]).applyQuaternion(r[g]).add(a[g]).toArray(c,f),o.fromArray(d,f).applyQuaternion(r[g]).toArray(h,f)}}});return(c,h)=>{for(let u of[0,1]){let d=e.clone().addScaledVector(uu,-.112).addScaledVector(hu,u?h:-h),f=n[u].clone().sub(d),g=f.length();r[u].setFromUnitVectors(s[u],f.normalize()).slerp(new Qe,1-c),a[u].copy(n[u]).addScaledVector(o.copy(s[u]).applyQuaternion(r[u]),c*(.048-g))}l()}}function nm(i,e,t,n){let s=i.get("dsRice"),r=i.get("dsSticks"),a=$p(i.get("dsBowlArm"),s,e[0],-1),o=$p(i.get("dsChopArm"),r,e[1],1),l=new C().fromArray(e[1][1]).add(Qp),c=h_(r,l),h=s.children.filter(y=>/^(Shiromai|Steamed rice)/.test(y.material.name)),u=e[0][1][1]+.089,d=h.map(y=>({mesh:y,y:y.position.y-u,scale:y.scale.y})),f=l_(h.find(y=>y.material.name.startsWith("Shiromai")).material);r.add(f),f.position.copy(l).addScaledVector(uu,-.112);let g=new C(.127,0,-.049).applyMatrix4(t),v=new Qe,m=!1,p=!1;return(y,M)=>{let x=y%360,w=Zp.reduce((V,J)=>V+Ma(x,J-.39,J-.24),0)/Zp.length*(1-Ma(x,178,211)),E=1-.66*w;for(let{mesh:V,y:J,scale:ce}of d)V.position.y=u+J*E,V.scale.y=ce*E;let b=Kn(x,121.1,122.03,170.6,172.38),A;if(b){let V=M?M.lift:0;A=c_.clone().add(Ci(.204,-.092,-.125+.006*Ri(y*9)+.005*V)),a(b,A,v.setFromAxisAngle(hu,.037*Ri(y*6)))}else m&&a(0);if(m=b>0,!M){if(!p)return;p=!1,o(0),c(0,0),f.visible=!1;return}p=!0;let{w:R,d:F,lift:P}=M,N=g.clone().applyQuaternion(n.quaternion).add(n.position),I=1-Kn(F,-.459,-.417,-.3,-.167),k=Ci(.001+.009*Ri(y*3),.008+.029*I,.138-.034*w+.021*I).applyQuaternion(v).add(A).lerp(N,P);k.y+=.015*4*P*(1-P);let U=Ci(.14+.316*P,.85,.41-.37*P-.094*I*(1-P)).normalize();v.setFromUnitVectors(uu,U);let W=k.addScaledVector(U,.112).sub(Qp.clone().applyQuaternion(v));o(R,W,v),c(R,.01-.007*Kn(F,-.458,-.38,.052,.164));let z=R*Kn(F,-.424,-.359,-.043,.075);f.visible=z>.015,f.scale.setScalar(1.22*z)}}var es=[[402,224,238,195,188,179,111,47,-7,-90,-167,-232,-284,-314,-324],[452,219,233,187,181,169,106,49,3,-77,-155,-220,-270,-301,-313],[487,214,237,185,181,181,133,63,10,-68,-141,-205,-254,-283,-294],[522,211,263,233,220,200,155,79,18,-54,-122,-180,-222,-250,-260],[554,204,268,249,238,211,159,90,25,-41,-101,-155,-194,-219,-228],[590,190,261,245,239,213,165,103,39,-18,-70,-114,-149,-171,-179],[628,162,257,246,234,215,174,121,66,26,-18,-53,-78,-92,-99],[661,134,254,248,232,213,181,142,99,72,49,30,16,8,5],[689,102,240,238,229,212,189,155,124,106,91,78,68,63,61],[713,68,232,230,223,211,195,172,151,137,127,117,110,104,103],[726,35,229,227,222,214,204,195,186,177,169,163,159,157,156]],im=210,sm=es.at(-1).slice(2),rm=sm.map((i,e)=>i-70*Math.cos(e*Math.PI/12)),u_=sm.map((i,e)=>(6*im-i-rm[e])/4);es.push([736.5,0,...u_],[726,-35,...rm]);var Sa=es.map(i=>i[0]);Sa.splice(-3,3,729.8,734.8,729.8);function du(i,e,t,n,s){let r=1-s;return(i*r*r*r+e*(4-3*s*s*(2-s))+t*(4-3*r*r*(2-r))+n*s*s*s)/6}function d_(i){let e=1,t=es.length-2;for(let r=0;r<18;r++){let a=(e+t)/2,o=Math.floor(a);du(Sa[o-1],Sa[o],Sa[o+1],Sa[o+2],a-o)<i?e=a:t=a}let n=(e+t)/2,s=Math.floor(n);return es[s].map((r,a)=>du(es[s-1][a],r,es[s+1][a],es[s+2][a],n-s))}function am(i,e){let t=i.attributes.position,n=432;if(t.count!==427*n+2)throw Error("脸部拓扑与下颌控制曲面不一致");let s=new Float32Array(t.count*4),r=new C,a=o=>r.fromBufferAttribute(t,o).applyMatrix4(e).divideScalar(526e-6);for(let o=146;o<427;o++){let l=o*n,c=d_(455-a(l+166).z);for(let h=0;h<n;h++){let u=(h-166)*Math.PI/332;h<332?u-=.092*Math.sin(2*u):u=Math.PI/2+Math.PI*(h-332)/100,u>Math.PI&&(u-=2*Math.PI);let d=Math.abs(u)*12/Math.PI,f=Math.min(Math.floor(d),11)+2,g=du(c[f===2?3:f-1],c[f],c[f+1],c[f===13?13:f+2],d+2-f);a(l+h);let v=(l+h)*4;s[v]=g-r.x,s[v+1]=c[1]*Math.sin(u)-r.y,s[v+2]=455-c[0]-r.z,s[v+3]=1-Math.max(0,Math.min(1,(d-6)/3))}}a(t.count-1),s.set([im-r.x,-r.y,-278-r.z,1],(t.count-1)*4),i.setAttribute("malar",new st(s,4))}var om=`
  #ifdef MALAR
    attribute vec4 malar;
  #endif
  uniform mat4 head;
  varying vec3 p,pigment;
  varying float profile;
  void main(){
    vec3 q=(head*vec4(position,1.)).xyz;
    #ifdef TIDE
      q/=.000684;
      p=vec3(q.x,q.y,375.-q.z);
    #else
      q/=.000526;
      p=vec3(1357.+q.x,q.y,455.-q.z);
    #endif
    vec3 world=(modelMatrix*vec4(position,1.)).xyz;
    // The iris narrows in profile. All parts of the face share the same
    // local frame so a blink or smile follows the cheek through a turn.
    vec3 lateral=normalize(mat3(modelMatrix)*vec3(head[0].y,head[1].y,head[2].y));
    vec3 eye=isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(cameraPosition-world);
    profile=smoothstep(.63,.994,abs(dot(lateral,eye)));
    #ifndef TIDE
      // Blend the three-quarter sculpt on the head's forward axis. Keep the
      // frontal and profile shapes, jaw motion and gaze independent of the lens.
      vec3 forward=normalize(mat3(modelMatrix)*vec3(head[0].x,head[1].x,head[2].x));
      vec3 axis=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
      float angle=abs(dot(lateral,axis));
      float facing=dot(forward,axis);
      float weight=smoothstep(.085,.52,angle)*smoothstep(.355,.718,facing);
      float u=abs(p.y), v=p.z;
      float socket=(u-70.)*.482*smoothstep(21.,62.,u)*(1.-smoothstep(152.,205.,u));
      socket*=smoothstep(326.,422.,v)*(1.-smoothstep(486.,555.,v));
      float bridge=-31.*smoothstep(.485,.745,facing)*(1.-smoothstep(6.,118.,u))*smoothstep(462.,532.,v)*(1.-smoothstep(564.,643.,v));
      float smile=35.*smoothstep(6.,81.,u)*(1.-smoothstep(83.,161.,u));
      smile*=smoothstep(553.,593.,v)*(1.-smoothstep(610.,667.,v));
      float chin=-12.*smoothstep(609.,732.,v)*(1.-smoothstep(20.,132.,u));
      float cheek=smoothstep(85.,160.,u)*smoothstep(468.,544.,v)
                 *(-9.8+15.2*smoothstep(545.,607.,v))*(1.-smoothstep(622.,680.,v));
      float offset=weight*smoothstep(1380.,1465.,p.x)*(socket+bridge+smile+chin+cheek);
      #ifdef MALAR
        // Only the outer cheek and jaw flow into the new sculpt. Protect
        // the lower lash line, nose, lip corners and the original profile.
        float jaw=smoothstep(617.,678.,v);
        float cheekStart=mix(508.,453.,smoothstep(144.,179.,u));
        float blend=smoothstep(cheekStart,cheekStart+49.,v)
          *mix(smoothstep(57.,100.,u),1.,jaw)
          *mix(smoothstep(0.,1.,malar.w),1.,smoothstep(650.,705.,v));
        float turn=smoothstep(.085,.495,angle)*smoothstep(.355,.622,facing);
        offset=mix(offset,turn*malar.x,blend);
        vec3 crown=cross(forward,lateral);
        world+=(lateral*malar.y+crown*malar.z)*(blend*turn*.000526*.774);
      #endif
      world+=forward*(offset*.000526*.774);
    #endif
    pigment=color.rgb;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,cm=`
  varying vec3 p,pigment;
  varying float profile;
  uniform vec3 air;
  ${Qi}
  uniform float shut;
  float sq(float x){return x*x;}
  float spot(vec2 s,vec2 c,vec2 r) {
    vec2 q=(s-c)/r;
    return exp(-dot(q,q));
  }
  float line(float d,float w) {
    float width=max(.001,fwidth(d)*.56);
    return 1.-smoothstep(w-width,w+width,d);
  }
  float dotAt(vec2 uv,vec2 a,vec2 r) {return line(length((uv-a)/r),1.);}
`;function lm(i,e,t,n){return new Xe({name:t?"Lagoon · sapphire":"Mikan · honey",defines:t?{TIDE:1}:{},vertexColors:!0,side:ot,uniforms:{air:n,head:{value:i},gaze:{value:e},shut:{value:0},seconds:{value:0}},vertexShader:om,fragmentShader:cm+`
      uniform vec2 gaze;
      uniform float seconds;
      float star(vec2 p,vec2 c,float r) {
        vec2 q=sqrt(abs((p-c)/r));
        return line(q.x+q.y,1.);
      }
      void main() {
        float s=sign(p.y),h=abs(p.y);
        #ifdef TIDE
  ${Pp}
        #else
        float w=clamp((h-109.6)/54.3,-1.,1.);
        float k=max(0.,1.-w*w);
        float base=471.2+4.1*w;
        float meeting=base+18.1*pow(k,.842);
        float top=mix(base-44.1*pow(k,.884)*(1.+.169*w),meeting,shut);
        float bottom=mix(base+26.18*pow(k,.57)-1.1*w*k,meeting,shut);
        float row=clamp((p.z-top)/max(.001,bottom-top),0.,1.);
        vec3 paper=mix(vec3(1.,.95,.888),vec3(.98,.666,.546),.84*pow(abs(w),4.));
        paper=mix(paper,vec3(.563,.375,.391),1.-smoothstep(.128,.233,row-.062*w));
        paper*=1.-.147*pow(1.-row,1.74);
        paper=mix(paper,vec3(1.,.767,.649),.38*smoothstep(.72,.989,row));
        float center=mix(106.7*s-.44,100.65*s-6.44,profile);
        vec2 q=vec2((p.y-center)/31.16,(p.z-465.7)/34.17)-gaze;
        q.x=(q.x-(.209-.146*s)*profile)*(1.+.188*profile);
        float d=length(q);
        float t=atan(q.y,q.x);
        float layer=q.y+.041*cos(9.*t+2.4*d);
        vec3 c=mix(vec3(.049,.011,.006),vec3(.231,.038,.012),smoothstep(-.76,-.24,q.y));
        c=mix(c,vec3(.628,.089,.002),smoothstep(-.079,.037,layer));
        c=mix(c,vec3(1.078,.292,.005),smoothstep(.082,.589,q.y));
        float rays=sin(29.*t+1.8*d+2.18*sin(12.*t))+.732*cos(48.*t-3.4*d)+.46*sin(67.*t+2.*d);
        float rayMask=(1.-smoothstep(.078,.216,fwidth(t)))*smoothstep(.23,.669,d);
        float shards=rayMask*(.121*rays+.042*sign(rays));
        c*=1.+shards;
        float gem=length((q-vec2(-.012,.525))*vec2(.92,1.36));
        c=mix(c,vec3(1.122,.516,.003),(.91+.081*shards)*line(gem+.036*rays*rayMask,.494));
        c+=vec3(.532,.33,.022)*spot(q,vec2(.004,.584),vec2(.398,.242));
        c=mix(c,vec3(1.27,.578,.013),.377*line(abs(d-.568-.051*rays*rayMask),.055));
        for(int j=0;j<12;j++){
          float a=float(j)*.375-.537;
          vec2 r=vec2(cos(a),sin(a));
          float h=.649+.084*cos(57.62*float(j));
          vec2 u=mat2(r.x,-r.y,r.y,r.x)*q;
          float b=abs((u.x-h)/.157)+abs(u.y)/.089;
          c=mix(c,vec3(1.1,.482,.024),.433*line(b,1.));
        }
        float roll=smoothstep(.817,.983,d);
        c=mix(c,mix(vec3(.049,.007,.003),vec3(.379,.056,.005),smoothstep(-.312,.598,q.y)),roll);
        float pupil=length((q-vec2(.007,.012))*vec2(1.092,.941));
        c=mix(c,vec3(.906,.203,.009),line(pupil,.291));
        c=mix(c,mix(vec3(.037,.006,.002),vec3(.41,.065,.001),smoothstep(-.041,.316,q.y)),line(pupil,.272));
        c=mix(c,vec3(1.,.792,.47),dotAt(q,vec2(-.034,-.042),vec2(.026,.041)));
        c*=1.-(1.-smoothstep(.049,.261,row))*vec3(.451,.519,.563);
        // Sun at the lower iris, the pale sky above it, and two tiny
        // converging glints move at different speeds over the corneal dome.
        vec2 g=q+.432*gaze+vec2(.026*sin(seconds*${Ne(2.87).toFixed(9)}),.017*cos(seconds*${Ne(2.09).toFixed(9)}));
        float fleck=dotAt(g,vec2(.734,.34),vec2(.13,.052))
                   +.8*dotAt(g,vec2(-.713,.341),vec2(.125,.037))
                   +.562*dotAt(g,vec2(.589,-.225),vec2(.134,.065));
        float arc=.493*line(abs(length((g-vec2(.003,.061))*vec2(1.063,1.))-.778),.043)
              *smoothstep(.264,.532,g.y);
        float sheen=.349*dotAt(g,vec2(-.379,-.492),vec2(.424,.201))
                    +.168*dotAt(g,vec2(.045,-.584),vec2(.58,.19));
        c=mix(c,vec3(1.039,.754,.475),min(.98,sheen+arc+fleck));
        float twinkle=.97+.106*sin(seconds*${Ne(3.36).toFixed(9)});
        float pin=dotAt(g,vec2(.089,-.529),vec2(.196,.186))
                +dotAt(g,vec2(-.263,-.438),vec2(.135,.119))
                +dotAt(g,vec2(.538,-.202),vec2(.044,.065))
                +star(g,vec2(.014,.552),.132*twinkle)
                +star(g,vec2(-.334,-.469),.11*twinkle)
                +star(g,vec2(.495,.414),.116*twinkle);
        c=mix(c,vec3(1.24,1.149,1.077),min(1.,pin));
        c=mix(paper,c,line(d,.995));
        float edge=dotAt(g,vec2(-.906,-.191),vec2(.138,.043))
                   +dotAt(g,vec2(-.887,.426),vec2(.172,.047))
                   +dotAt(g,vec2(.882,.315),vec2(.192,.051));
        c=mix(c,vec3(1.16,.985,.895),.854*edge);
        c=mix(c,vec3(.109,.021,.01),smoothstep(.684,1.,shut));
        #endif
        gl_FragColor=vec4(lakeLight(c,air),1.);
        #include <colorspace_fragment>
      }`})}function Dc(i,e,t,n,s){i.updateMatrix();let{name:r,uniforms:{air:a}}=i.material,o=r.startsWith("Silk")?0:r.startsWith("Inner")?2:1,l={ZONE:o};return s?l.TIDE=1:o===0&&(l.MALAR=1,am(i.geometry,e)),i.material.dispose(),i.material=new Xe({name:r,vertexColors:!0,side:ot,defines:l,uniforms:{air:a,head:{value:e.clone().multiply(i.matrix)},shut:t,smile:n},vertexShader:om,fragmentShader:cm+`
      uniform float smile;
      void main(){
        vec3 c=pigment;
        #if defined(TIDE)
  ${Ip}
        #elif ZONE==0
          // Keep clean, continuous portrait tones on both cheeks. The
          // temple, lip and jaw are shaded in the head's own coordinates
          // so a shadow-map texel cannot cut a contour through the face.
          float h=abs(p.y);
          vec2 uvFace=vec2(h,p.z);
          float front=smoothstep(1374.,1512.,p.x);
          float underBangs=1.-smoothstep(318.,422.,p.z);
          float temple=smoothstep(139.,235.,h)*(1.-smoothstep(370.,561.,p.z));
          float rear=1.-smoothstep(1314.,1521.,p.x);
          float jaw=smoothstep(637.,755.,p.z)*(1.-smoothstep(1475.,1600.,p.x));
          float soft=clamp(underBangs*.81+.39*temple+.77*rear+.66*jaw,0.,1.);
          c=mix(vec3(1.036,.640,.447),vec3(.989,.392,.256),soft);
          float fringe=1.-smoothstep(346.,373.,p.z+23.*cos(p.y/78.));
          c=mix(c,vec3(.94,.321,.211),.44*fringe*front);
          float blush=spot(uvFace,vec2(121.,534.),vec2(63.,34.));
          c=mix(c,vec3(1.053,.28,.213),blush*(.48+.144*smile)*front);
          // Fine diagonal rouge strokes follow the cheekbones in object space.
          vec2 stroke=uvFace-vec2(120.,536.);
          float col=(stroke.x-.46*stroke.y)/8.73;
          float ink=1.-smoothstep(.75,1.,length(vec2(col*.232,(stroke.y+1.7*cos(5.3*floor(col+.5)))*.057)));
          float tint=line(abs(fract(col+.5)-.5),.04)*ink*front;
          c*=1.-vec3(.0,.242,.206)*tint*(1.-smoothstep(.26,.66,fwidth(col)));
          float warm=spot(uvFace,vec2(8.,540.),vec2(28.,26.));
          c=mix(c,vec3(1.039,.467,.325),.54*warm*front);
          c+=vec3(.02,.04,.045)*spot(uvFace,vec2(45.,640.),vec2(131.,79.))*front;
          float socket=spot(uvFace,vec2(112.,429.),vec2(68.,28.));
          c=mix(c,vec3(.838,.261,.141),.706*socket*front*(1.-.63*shut));
          float dimple=spot(uvFace,vec2(56.+smile*4.,601.),vec2(7.,5.));
          c*=1.-dimple*front*vec3(.044,.161,.176);
          vec2 mouth=vec2(h,p.z-605.);
          float spread=mix(8.25,42.7,smile);
          float gloss=spot(mouth,vec2(4.,spread-6.),vec2(41.,8.));
          c=mix(c,vec3(1.081,.256,.16),front*gloss*.395);
          c+=vec3(.062,.094,.085)*spot(mouth,vec2(3.,spread+11.),vec2(18.,4.))*front;
          c+=vec3(.202,.312,.31)*dotAt(mouth,vec2(8.,spread+3.),vec2(3.48,.879))*front;
          float philtrum=spot(uvFace,vec2(3.,548.),vec2(8.,14.));
          c=mix(c,vec3(.974,.383,.235),philtrum*.16*front);
        #elif ZONE==2
          float w=clamp(abs(p.y)/mix(56.79,53.56,smile),0.,1.);
          float gap=max(.0,1.-w*w);
          float top=599.07-p.y*.00955+2.61*w*w+mix(10.1*gap,-9.17*pow(gap,.825),smile)-mix(2.85,2.46,smile)*pow(w,6.);
          float height=mix(.43+.69*gap,.73+25.13*gap+24.66*pow(gap,.719),smile);
          float q=(p.z-top)/max(.01,height);
          float glint=(1.-smoothstep(.68,.965,w))*(1.-smoothstep(.731,.882,q+.13*w*w));
          c=mix(c,mix(vec3(.607,.354,.203),vec3(1.,.966,.874),.332+.67*q),glint*(1.-smoothstep(.345,.727,smile)));
          c=mix(vec3(.376,.068,.029),c,smoothstep(.097,.244,smile));
          // Shade the back of the mouth in profile. A narrow crescent of
          // reflected light remains under the upper lip.
          float shade=smoothstep(1604.,1629.,p.x)*profile*smoothstep(.28,.75,smile);
          c*=1.-vec3(.32,.68,.79)*shade*smoothstep(.156,.288,q);
          c=mix(c,vec3(1.,.771,.682),.32*shade*(1.-smoothstep(.15,.21,q)));
        #endif
        // The intermediate render target is opaque. Its alpha marks the
        // complexion so the edge pass can distinguish cheek from silhouette.
        #if ZONE==0 && !defined(TIDE)
          gl_FragColor=vec4(lakeLight(c,air),.05);
        #else
          gl_FragColor=vec4(lakeLight(c,air),1.);
        #endif
        #include <colorspace_fragment>
      }`}),n}var{sin:Je,cos:Jt}=Math,Xt=ct.smoothstep,Fc=new C(0,1,0);function f_(i,e){let t=new C().setFromMatrixColumn(e,0).normalize(),n=new C().setFromMatrixColumn(e,1).normalize(),s=new C().setFromMatrixColumn(e,2).normalize(),r=new Float32Array(i.length),a=new C;for(let o=0;o<i.length;o+=3){a.fromArray(i,o);let l=(.0122*a.dot(s)**2+.0028*a.dot(n)**2)/684e-6;a.copy(t).multiplyScalar(l).toArray(r,o)}return r}function fu(i,e){return cu(i,(t,n,s)=>{let r=s.getAttribute("_fold");if(!r)throw new Error("缺少表情形变数据，请重新导出模型。");let a=t.slice(),o=new Float32Array(t.length),l=t.length,c=0;for(let d=0;d<r.count;d++)o[d*3]=.05*r.getX(d),o[d*3+1]=.05*r.getY(d),o[d*3+2]=.05*r.getZ(d),(o[d*3]||o[d*3+1]||o[d*3+2])&&(l=Math.min(l,3*d),c=3*d+3);let h=e&&f_(o,e),u=s.getAttribute("position");return d=>{for(let f=l;f<c;f++)t[f]=a[f]+d*o[f];if(h){let f=d*(1-d);for(let g=l;g<c;g++)t[g]+=h[g]*f}c>l&&c-l<t.length&&(u.clearUpdateRanges(),u.addUpdateRange(l,c-l))}})}function p_(i){return i.userData.collar=new C,cu(i,e=>{let t=e.slice(),n=new Float32Array(e.length/3);for(let s=0,r=0;s<n.length;s++,r+=3)n[s]=Xt(e[r+1],1.002,1.286)*(1-Xt(e[r],.038,.167));return(s,r,a)=>{i.userData.collar.set(s,r,a);for(let o=0,l=0;o<n.length;o++,l+=3){let c=n[o];e[l]=t[l]+s*c,e[l+1]=t[l+1]+r*c,e[l+2]=t[l+2]+a*c}}})}function hm(i,e){let t=[],n=[];for(let r of i.children){let a=r.material;a.isShaderMaterial&&a.defines.TRAILING_SILK?t.push(a.uniforms.windPhase):n.push(r)}let s=Ms(n,(r,a)=>{let o=r.slice(),l=a.slice(),c=new Float32Array(r.length*2),h=e?14.42:yn.first,u=e?20.92:yn.second;for(let d=0,f=0;d<r.length;d+=3,f+=6){let g=-.053-r[d],v=e?0:Xt(g,.328,.612)*(1-Xt(g,.873,1.116))*(1-Xt(r[d+1],1.404,1.538)),m=Xt(g,.063,e?.365:1.11)*(1-.731*v),p=e?r[d+1]:1.46+(r[d+1]-1.46)*yn.shear,y=e?r[d+2]:r[d+2]*yn.shear,M=-3.94*g+.87*p+2.27*y,x=e?0:Xt(g,.18,1.344)*(1-.504*v),_=-g*h+6.8*y+2.7*p,w=-g*u-6.2*p+4.1*y;c[f]=m*Je(_),c[f+1]=m*Jt(_),c[f+2]=m*Je(w),c[f+3]=m*Jt(w),c[f+4]=x*Je(M),c[f+5]=x*Jt(M)}return(d,f)=>{let g=d*Ne(e?6.33:4.87)+.31*Je(f),v=d*Ne(e?9.56:7.34),m=Jt(g),p=Je(g),y=Jt(v),M=Je(v),x=(e?.026:yn.lift)*(.862+.236*Je(d*Ne(2.64))),_=d*Ne(2.16),w=.089*(.881+.246*Jt(d*Ne(.837))),E=w*Jt(_),b=w*Je(_);for(let A=0,R=0;A<r.length;A+=3,R+=6){let F=c[R]*m+c[R+1]*p,P=c[R+1]*m-c[R]*p,N=c[R+2]*y+c[R+3]*M,I=c[R+3]*y-c[R+2]*M,D=c[R+4]*E+c[R+5]*b,k=c[R+5]*E-c[R+4]*b;r[A+1]=o[A+1]+x*(F+.387*N)+.256*k,r[A+2]=o[A+2]+x*(.58*P+.52*N)+D;let U=x*(h*P+.387*u*I)-.256*3.94*D,W=x*(.52*u*I-.58*h*F)+3.94*k;a[A]=l[A]-l[A+1]*U-l[A+2]*W}}});return(r,a)=>{for(let o of t)o.value=a;s(r,a)}}var m_=[1.516,4.971,8.485,8.817,12.594,16.241,19.53,22.71,26.394];function um(i){for(let e of m_){let t=i-e;if(t>-.084&&t<.151)return Xt(t,-.084,0)*(1-Xt(t,.025,.151))}return 0}function Ct(i,e,t,n,s){let r=i-e;return Xt(r,-t,0)*(1-Xt(r,n,n+s))}function dm(i,e,t){let n=p=>i.get(t?"ds"+p[0].toUpperCase()+p.slice(1):p),s=n("head"),r=new ye().fromArray(e),a=r.clone().invert(),o=new C().setFromMatrixPosition(r),l=new Te;for(let p of["iris","lower","lid","brow","crease","smile","bowLip","lipGlow"])s.add(n(p));let c=lm(a,l,t,n("iris").children[0].material.uniforms.air);for(let p of n("iris").children)p.material.dispose(),p.material=c;let h=["iris","lid","lower","crease"].map(p=>fu(n(p))),u=["smile","bowLip","lipGlow"].map(p=>fu(n(p),t&&r)),d=t?s:n("jaw");t||(s.add(d),u.push(fu(d)));let f=d.children.find(p=>p.isMesh&&p.material.name.startsWith("Silk skin")),g={value:0};Dc(f,a,c.uniforms.shut,g,t);for(let p of["lid","lower","crease","bowLip","lipGlow","smile","brow"])for(let y of n(p).children)(!t||p!=="brow"&&!y.material.name.startsWith("Micro hair"))&&Dc(y,a,c.uniforms.shut,g,t);if(!t)for(let p of s.children)p.isMesh&&p.material.name.startsWith("Ink · cinnamon")&&Dc(p,a,c.uniforms.shut,g,!1);let v=n("brow");function m(p,y,M,x){for(let _ of h)_(y);c.uniforms.shut.value=y,c.uniforms.seconds.value=p,g.value=1-M;for(let _ of u)_(M);v.position.y=x}return{head:s,bind:r,focus:o,gaze:l,expression:m}}function g_(i,e){let t=new C(Math.cos(58*Math.PI/180),0,Math.sin(58*Math.PI/180)),n=new C,s=new Qe,r=e.map(([a,o],l)=>{let c=i.get(l?"dsChopArm":"dsBowlArm"),h=i.get(l?"dsSticks":"dsRice"),u=new C().fromArray(a),d=new C().fromArray(o);return(f,g,v,m=0)=>{c.quaternion.setFromAxisAngle(t,l?f:-f),l&&c.quaternion.premultiply(s.setFromAxisAngle(Fc,m)),c.position.copy(u).sub(n.copy(u).applyQuaternion(c.quaternion)),h.quaternion.setFromAxisAngle(t,l?v:0),l&&h.quaternion.premultiply(s),h.quaternion.premultiply(g),h.position.copy(d).applyQuaternion(c.quaternion).add(c.position),h.position.sub(n.copy(d).applyQuaternion(h.quaternion))}});return(a,o,l,c)=>{r[0](-1.091*(1-l)+.033*Je(o*Ne(3.6))+.013*Jt(c),a,0),r[1](-.516*(1-l)+.072*Je(o*Ne(4.96))+.031*Jt(c),a,-.202*(1-l)+.128*Je(o*Ne(6.94))+.075*Je(o*Ne(3.255)),-.193-.582*(1-l)+.037*Je(c+.29))}}function v_(i,e){let t=i.children.filter(n=>{let{material:s}=n;return!s.isShaderMaterial||!s.defines.BLUE_WIND?!0:(s.uniforms.anchorHeight.value=e.y,!1)});return Ms(t,(n,s)=>{let r=n.slice(),a=s.slice(),o=new Float32Array(n.length/3*2);for(let l=0,c=0;c<n.length;l+=2,c+=3){let h=Xt(e.y-n[c+1],.006,.196),u=26*n[c+1]+8.89*n[c]+6.12*n[c+2];o[l]=h*Jt(u),o[l+1]=h*Je(u)}return l=>{let c=.0163*Je(l*Ne(5.69)),h=.0163*Jt(l*Ne(5.69));for(let u=0,d=0;d<n.length;u+=2,d+=3){let f=c*o[u]+h*o[u+1],g=h*o[u]-c*o[u+1];n[d]=r[d]+f,n[d+1]=r[d+1]+g*.521,n[d+2]=r[d+2]+.631*g,s[d+1]=a[d+1]-14.5*(a[d]*g-.631*a[d+2]*f)}}})}function fm(i,e,t){let{head:n,bind:s,focus:r,gaze:a,expression:o}=dm(i,e,!0),l=i.get("dsWave");n.add(l);let c=v_(l,r),h=g_(i,t),u=i.get("dsTail"),d=new C(-.908,.824,.012),f=new Qe,g=new Qe,v=new C(0,0,1),m=new C,p=new Qe,y=new C(Math.sin(58*Math.PI/180),0,-Math.cos(58*Math.PI/180)),M;return(x,_,w,E)=>{let b=E?null:tm(x),A=Qh(x,23),R=1-Xt(A,1.09,2.26)+Xt(A,21.76,23)+Ct(A,4.31,.824,1.53,.81)+Ct(A,10.26,.61,2.168,.84)+Ct(A,18.51,.68,1.75,.83),F=Ct(A,4.18,.433,1.219,1.02)+Ct(A,10.12,.48,1.29,1.76)+Ct(A,18.6,.43,1.21,.713),P=Ct(A,7.75,.348,.52,.537)+Ct(A,14.54,.52,1.57,.676),N=um((A+1.958)%23),I=1-Xt(A,.81,1.638)+Xt(A,22.31,23)+F;a.set(.039-.094*R+.166*P+.038*Je(x*Ne(3.07)),-.014-.143*P+.026*Jt(x*Ne(2.875)));let D=.82*Ct(A,.415,.112,.079,.102)+.57*Ct(A,.755,.092,.029,.088),k=ct.clamp(.946-.951*I+D+.058*Je(x*Ne(3.677)),0,1),U=N+(1-N)*(.006+.037*F),W=k,z=-.0031*I-63e-5*N;if(b){let{w:V,look:J,bite:ce,peek:ae}=b;a.x+=(-.118-.099*J-a.x)*V,a.y+=(-.165-.114*J+.209*ae-a.y)*V,U+=(b.shut-U)*V,W+=(b.smile-W)*V,z+=(-.0017*ae+.001*J-.0018*ce-z)*V}o(x,U,W,z),h(w,x,I,_),c(x),f.setFromAxisAngle(Fc,-.238*R+.118*P+.018*Je(x*Ne(3.1))),g.setFromAxisAngle(v,.025*Je(x*Ne(3.25))+.056*P-.022*F),b&&f.slerp(p.setFromAxisAngle(Fc,-.138-.128*b.look+.085*b.peek),b.w),n.quaternion.copy(w).multiply(f).multiply(g),b&&n.quaternion.multiply(p.setFromAxisAngle(y,b.nod*b.w)),n.position.copy(r).sub(m.copy(r).applyQuaternion(n.quaternion)),n.position.y+=.00261*Je(2*_+.14)+.00217*Je(x*Ne(2.68))+.00118*F*Je(x*Ne(9.43)),n.position.z+=.00384*Je(_-.72),u.rotation.set(.08*Jt(x*Ne(3.19)),.087*Je(x*Ne(2.68)),(.11+.073*F)*Je(x*Ne(3.19))+.045*Jt(_)),!M&&!E&&x%360>120&&x%360<211&&(M=nm(i,t,s,n)),b&&(n.position.y+=b.w*(.004*b.peek-.006*b.chew),u.rotation.z+=b.w*(.126*Je(x*15)+.029*b.peek)),M&&M(E?0:x,b),u.position.copy(d).sub(m.copy(d).applyQuaternion(u.quaternion))}}var x_=[[7.6,.261,.58],[24.3,-.356,.84],[46.1,.307,.69],[65.6,-.214,.46],[81.2,.244,.71],[103.7,.335,.87],[119.4,-.296,.51],[142.2,.317,.72],[160.6,-.257,.47],[178.8,.239,.68],[196.2,-.366,.91],[219.7,.278,.63],[242.9,.288,.51],[265.4,-.29,.65],[284.2,.342,.74],[303.6,-.309,.59],[324.7,.233,.66],[343.3,-.244,.55]];function pm(i,e){let{head:t,bind:n,focus:s,gaze:r,expression:a}=dm(i,e,!1);t.add(i.get("drop"));let o=hm(i.get("ribbons"),!0),l=hm(i.get("locks"),!1),c=p_(i.get("body")),h=i.get("drop"),u=new C(4e-4,0,-.0782).applyMatrix4(n),d=new Qe,f=new C,g=new C,v=new Qe,m=new C(0,0,1),p=Math.atan2(e[2],e[0]);return(y,M,x,_,w)=>{let E=Qh(y,28),b=um(E),A=.59*(1-Xt(E,1.01,2.117)+Xt(E,26.96,28))+Ct(E,3.01,.65,2.05,1.11)+Ct(E,11,.75,1.08,.77)+Ct(E,17.76,.75,1.55,.61)+Ct(E,24.33,.67,1.92,1),R=0,F=0;for(let[W,z,V]of x_){if(w<W-1||w>W+V+1)continue;let J=z<0?z*.688:z;R=J*Ct(w,W,.69,V,.8),F=J*Ct(w,W-.35,.48,V+.23,.53)}r.set(.033+1.09*_+.39*F+.485*(F-R)+.012*Je(y*Ne(2.11))+.008*Je(y*Ne(.636)),.052+.012*Je(y*Ne(3.58))+.011*Jt(y*Ne(1.2))-.231*F-.361*Math.min(F,0));let P=Ct(w,152.39,.5,.66,.95),N=.041+.016*Je(y*Ne(2.935))+.066*A+.115*P,I=b+(1-b)*N,D=Ct(E,2.998,.37,.55,.828)+Ct(E,17.96,.585,1.34,.425)+Ct(E,24.76,.54,.88,.665),k=Ct(E,5.86,.83,3.62,1.25)+Ct(E,13.58,.94,2.21,1.02)+Ct(E,20.65,.913,2.24,.98),U=ct.lerp(.83-.215*A-.472*D-.026*Je(y*Ne(2.35)),.994,k);a(y,I,ct.lerp(U,.285,P),9e-4*A+55e-5*P-56e-5*b+13e-5*Jt(y*Ne(1.97))),g.set(.0036*Jt(2*M-.31),.0049*Je(2*M+.23)+.0038*Je(y*Ne(1.83)),.0115*Je(M-.55)),c(g.x,g.y,g.z),g.y*=.66,g.z*=.75,d.setFromAxisAngle(Fc,p+_+R+.009*Je(y*Ne(2.918))+.006*Je(y*Ne(1.49))),d.multiply(v.setFromAxisAngle(m,-.008+.007*Je(M*2+.38)+.064*R)),t.quaternion.copy(x).multiply(d),t.position.copy(s).sub(f.copy(s).applyQuaternion(t.quaternion)).add(g),h.rotation.z=.076*Je(M*2-.3)+.075*Je(y*Ne(6.35)),h.position.copy(u).sub(f.copy(u).applyQuaternion(h.quaternion));for(let W of["locks","ribbons"]){let z=i.get(W);z.quaternion.identity().slerp(t.quaternion,W==="locks"?.052:.823),z.position.copy(s).sub(f.copy(s).applyQuaternion(z.quaternion)).add(g)}return l(y,M),o(y,M),g}}var mm=new C(0,1,0),gm=new C(1,0,0),b_=new C(.598,.872,0);function y_(i){let e=[],t=[],n=new Qe,s=new Qe,r=new C(0,0,1),a=new C,o=i.userData.fleet.map(([c,h,u,d,f],g)=>{let v=u*Math.PI/180,m=new C(c,-.48,-h),p=1.064+.056*g,y=new cn;y.name="sail"+g,e.push(y);let M=new qe;return t.push(M),x=>{let _=2*Math.PI*x*Math.sign(f)/360,w=v+_,E=R=>x*Ne(p*R)+g*2.406*R,b=c+f*(Math.sin(w)-Math.sin(v)),A=-h+f*(Math.cos(w)-Math.cos(v));M.set(b,A,Math.cos(w)/d,-Math.sin(w)/d),y.quaternion.setFromAxisAngle(mm,_),y.quaternion.multiply(n.setFromAxisAngle(r,-.011*Math.sin(E(1)+.38))),y.quaternion.multiply(s.setFromAxisAngle(gm,.031*Math.sin(E(.791))+.017*Math.cos(E(1.83)))),y.position.set(b,-.48+.034*Math.sin(E(1.412))+.022*Math.cos(E(.69)),A).sub(a.copy(m).applyQuaternion(y.quaternion))}}),l=[];i.traverse(c=>{c.isMesh&&c.userData.part===10&&c.userData.rig&&l.push(c)});for(let c of l)e[Number(c.userData.rig.slice(4))].add(c);if(e.some(c=>c.children.length===0))throw new Error("缺少帆船网格分组");return i.add(...e),{groups:e,hulls:t,step(c){for(let h of o)h(c)}}}function vm(i,e){let{road:t,drive:n,portrait:s}=i.userData;if(!t||!n||!s)throw new Error("模型缺少路线、脚踏或脸部数据，请同步更新网站资源。");let r=vr(t),a=new cn,o=new Map,l=[];i.traverse(D=>{D.isMesh&&D.userData.part<=6&&l.push(D)}),i.add(a);for(let D of l){let{rig:k}=D.userData;if(!k)throw new Error("骑行部件缺少运动分组 "+D.name);if(!o.has(k)){let U=new cn;U.name=k,a.add(U),o.set(k,U)}o.get(k).add(D)}let c=Math.round(r.length/(n.hubs[2]*2*Math.PI)),h=Math.round(c*18/38),u=Jp(o,n,h),d=pm(o,s),f=new C().fromArray(s,12),{passenger:g,picnic:v}=i.userData;if(!g||!v)throw Error("模型缺少大肥鱼和用餐动作数据，请同步更新湖光来信。");let m=fm(o,g,v),p=y_(i),y=Ap(o,i.userData.groom,e.highQuality,i.userData.silk);delete i.userData.silk;let M=["head","dsHead"].flatMap(D=>o.get(D).children.filter(k=>k.isMesh&&!/^(Silk skin|Ear ·|Apricot porcelain|Milk and peaches|Ink · cinnamon)/.test(k.material.name))),x=!1,_,w=new Qe,E=new Qe,b=new Qe,A=new C,R=new C,F=r.length/360;function P(D,k){let U=D*F,W=D*2*Math.PI/360,z=W*c,V=W*h;u(V,z),p.step(D);let J=0;if(k==="figure")a.position.set(0,0,0),a.quaternion.identity(),b.identity();else{let ae=r.at(U),se=r.at(U+F*1.8);J=Math.max(-.072,Math.min(.072,(se.yaw-ae.yaw)*.5));let he=-.36*Math.atan(F*F*ae.curvature/9.81)+.005*Math.sin(V);a.position.copy(ae.position),a.quaternion.copy(ae.quaternion).multiply(E.setFromAxisAngle(gm,he)),b.setFromAxisAngle(mm,ae.yaw)}w.copy(a.quaternion).invert().multiply(b);let ce=d(D,V,w,J,D%360);if(m(D,V,w,k==="figure"),x||y(D,V,k),A.copy(a.position),k==="face"||k==="basket"){let ae=k==="face"?f:b_;R.copy(ae),k==="face"&&R.addScaledVector(ce,.6),A.add(R.applyQuaternion(a.quaternion)).sub(R.copy(ae).applyQuaternion(b))}return _&&(_.seat(),a.updateMatrixWorld(!0),_.update()),a}function N(D,k,U,W){return k.position.copy(U),R.copy(W),D!=="lake"&&D!=="figure"&&D!=="water"&&D!=="town"&&(k.position.applyQuaternion(b).add(A),R.applyQuaternion(b).add(A)),k.lookAt(R),k.updateMatrixWorld(),R}function I(D,k=!1){x=k,_&&_.recipe(!1,!k);for(let[U,W]of o)W.visible=x?U===D||W.parent===o.get(D)&&U!=="drop"&&U!=="dsWave":!D||U.startsWith("ds")===(D==="dsHead");for(let U of M)U.visible=!x}return e.sculpt&&(_=e.sculpt(P(3.14,"figure"),i.userData)),{step:P,frame:N,boats:p,isolate:I,cranks:h,fitting:_}}function Nc(i){if(!Object.hasOwn(ws,i))throw new Error("未知四季路段 "+i);return ws[i]}function xm(i,e,t,n,s,r){let a=0,o=0,l,c=!1,h=!0,u=!1,d=e.querySelector(".lap"),f=document.getElementById("progress"),g=document.getElementById("position"),v=f.parentElement,m=document.getElementById("bank"),p=document.querySelector('[data-action="sound"]'),y=document.getElementById("music"),M=!1;function x(k){M=k,p.title=k?"关闭配乐和大肥鱼配音":"开启配乐和大肥鱼配音",p.setAttribute("aria-label",p.title),p.setAttribute("aria-pressed",String(k)),w()}function _(){M&&(x(!1),r("配乐未能播放，点扬声器可重试。"))}function w(){if(!M||!c||!h||document.hidden){y.pause();return}(!y.hasAttribute("src")||y.error)&&(y.src=y.dataset.track),y.currentTime=a%360,y.paused&&y.play().catch(k=>{k.name!=="AbortError"&&_()})}p.onclick=()=>{x(!M),!c&&!document.body.classList.contains("postcard")&&r(M?"配乐和大肥鱼配音已开启。":"声音已关闭。")},y.onerror=_,y.onloadedmetadata=()=>{M&&(y.currentTime=a%360)};function E(k){return Math.floor(k/60)+":"+String(Math.floor(k%60)).padStart(2,"0")}let b=Array.from(m.querySelectorAll("option:enabled"),k=>{let U=Nc(k.value),W=k.textContent;k.textContent=W+"　"+E(U);let z=document.createElement("i");return z.dataset.stop=k.value,z.style.setProperty("--at",U/360),z.setAttribute("aria-hidden","true"),v.append(z),{name:W,seconds:U}});f.max=360,f.oninput=()=>I(f.valueAsNumber),f.disabled=!1;function A(k=!1){t(a,k);let U=a>0&&a%360===0?360:a%360;d.setAttribute("stroke-dashoffset",1-U/360),f.value=U,v.style.setProperty("--played",U/360*100+"%");let W=!m.hidden&&b.find(V=>Math.abs((U>358?U-360:U)-V.seconds)<2),z=(W?W.name+"　":"")+E(U)+" / "+E(360);g.textContent!==z&&(g.textContent=z,f.setAttribute("aria-valuetext",z))}function R(){!o&&!u&&h&&!document.hidden&&(o=requestAnimationFrame(F))}function F(k){if(o=0,c&&l!==void 0){if(!M)a+=Math.min(.15,Math.max(0,k-l)/1e3);else if(!y.paused&&!y.seeking&&y.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA){let U=y.currentTime;a=U+Math.round((a-U)/360)*360}}l=k,A(),c&&R()}function P(){o&&cancelAnimationFrame(o),o=0,l=void 0}function N(k){if(u)return;c=k;let U=c?"暂停骑行":"继续骑行";e.title=U+"（空格）",e.setAttribute("aria-label",U),e.classList.toggle("paused",!c),l=void 0,w(),R()}function I(k,U){if(!Number.isFinite(k)||k<0)throw new RangeError("请使用非负秒数");if(u)throw new Error("三维上下文已中断");U&&n(U),P(),a=k,A(!0),c&&(w(),R())}function D(){w(),h&&!document.hidden?R():P()}return e.onclick=()=>N(!c),window.addEventListener("keydown",k=>{k.code!=="Space"||k.target.matches("button,select")||k.altKey||k.ctrlKey||k.metaKey||(k.preventDefault(),k.repeat||N(!c))}),i.addEventListener("webglcontextlost",()=>{u=!0,c=!1,w(),P()}),document.addEventListener("visibilitychange",D),document.body.classList.contains("postcard")||new IntersectionObserver(k=>{h=k.at(-1).isIntersecting,D()}).observe(i),N(s),I(0),window.lakeRide=Object.freeze({play:()=>N(!0),pause:()=>N(!1),seek:I,get time(){return a},get playing(){return c},lapSeconds:360}),R}var It={left:{view:"ride",eye:[.409,1.534,-2.943],aim:[-.07,1.534,0],height:.34,width:.3289},cheek:{view:"ride",eye:[.657,1.464,-3.1],aim:[-.0276,1.464,0],height:.158,width:.1252},profile:{view:"ride",eye:[-.076,1.52,-2.943],aim:[-.076,1.52,0],height:.343,width:.3318},jaw:{view:"ride",eye:[.54,1.5,-3.1],aim:[-.002,1.457,0],height:.183,width:.177},silhouette:{view:"figure",eye:[-.045,1.173,6.41],aim:[-.045,1.173,0],height:1.134,width:1.097},shoulders:{view:"figure",eye:[6.43,1.173,.039],aim:[-.052,1.173,0],height:1.134,width:1.097},smile:{view:"face",eye:[3.45,1.529,.57],aim:[-.031,1.51,0],height:.401,width:.49},course:{view:"ride",eye:[5.261,2.584,.636],aim:[.165,.959,-.061],height:1.733,width:.998},together:{view:"front",eye:[3.02615,1.536,2.28677],aim:[-.29,1.263,.05],height:.976,width:1.412},breeze:{view:"front",eye:[3.27403,1.536,1.86596],aim:[-.29,1.263,.05],height:.976,width:1.33},lunch:{view:"figure",eye:[-.084,1.134,2.667],aim:[-.804,1.096,.005],height:.58,width:.95},eye:{view:"face",eye:[4.162,1.506,.46],aim:[.022,1.508,0],height:.139,width:.222},sunny:{view:"face",eye:[1.49,1.805,3.6],aim:[-.0241,1.5367,0],height:.3112,width:.35071746},cheekTurn:{view:"face",eye:[3.452,1.538,1.518],aim:[.023,1.493,0],height:.26,width:.26},grace:{view:"face",eye:[3.452,1.538,1.518],aim:[-.015,1.504,0],height:.478,width:.514},sunlight:{view:"ride",eye:[.148,1.533,3.25],aim:[-.06,1.521,0],height:.406,width:.47096},lashes:{view:"face",eye:[2.944,1.496,.969],aim:[.035,1.505,.042],height:.121,width:.1694},breezeSide:{view:"face",eye:[.15,1.568,2.768],aim:[-.161,1.547,.002],height:.549,width:.74664},wave:{view:"ride",eye:[.423,1.914,2.811],aim:[-.13,1.464,0],height:.587,width:.79832},nape:{view:"figure",eye:[-2.46,1.68,1.49],aim:[-.172,1.455,0],height:.593,width:.819},blouse:{view:"figure",eye:[2.48,1.416,.262],aim:[-.071,1.236,0],height:.426,width:.5964},cuff:{view:"figure",eye:[1.721,1.403,2.11],aim:[-.093,1.22,.04],height:.463,width:.6019},brooch:{view:"figure",eye:[2.918,1.519,.063],aim:[-.025,1.291,.024],height:.168,width:.22008},dress:{view:"figure",eye:[.339664698,.9667,2.467291313],aim:[-.209,.942,.059],height:.58,width:.7656},pleats:{view:"figure",eye:[-1.528,1.314,2.674],aim:[-.264,.964,.025],height:.506,width:.62744},stitch:{view:"figure",eye:[-.29,1.213,2.82],aim:[-.228,.913,.093],height:.356,width:.5518},knee:{view:"figure",eye:[2.076,1.481,.764],aim:[-.132,.978,.042],height:.64,width:.8064},sash:{view:"figure",eye:[.841,1.294,2.114],aim:[-.199,1.02,.06],height:.552,width:.7728},whale:{view:"figure",eye:[-1.828,.943,1.895],aim:[-1.04,.942,.064],height:.454,width:.591},vista:{view:"ride",eye:[3.72,1.594,6.236],aim:[-.096,1.506,-.3],height:4.51,width:6.0885},pools:{view:"ride",eye:[1.75,1.69,3.019],aim:[-.06,.041,0],height:1.49,width:2.1903},ripples:{view:"water",eye:[.12,.173,-3.21],aim:[-.176,-.469,-4.702],height:.97,width:1.18},meal:{view:"figure",eye:[-.622,1.351,1.952],aim:[-.961,1.16,.225],height:.309,width:.44},apron:{view:"figure",eye:[-.204,1.871,.774],aim:[-.741,.914,.026],height:.35,width:.47},friends:{view:"ride",eye:[.64,1.455,2.269],aim:[-.336,1.247,0],height:1.087,width:1.66},wide:{view:"ride",eye:[1.578,1.256,4.985],aim:[-.073,1.053,-.149],height:2.57,width:3.97},crown:{view:"ride",eye:[1.148,3.343,-.041],aim:[-.077,1.499,-.056],height:.435,width:.530242},following:{view:"ride",eye:[-3.161,2.723,-.209],aim:[-.451,1.123,-.032],height:1.473,width:1.149559},overhead:{view:"figure",eye:[-.742,4.492,.026],aim:[-.74,1.27,0],height:1.868,width:2.93266},quarter:{view:"ride",eye:[-2.9,1.924,2.73],aim:[-.431,1.144,-.013],height:1.589,width:2.35162},airstream:{view:"ride",eye:[.297,1.45,4.819],aim:[-.737,1.357,-.23],height:1.073,width:1.64159},ribbons:{view:"ride",eye:[-2.119,1.247,1.816],aim:[-.626,1.285,.06],height:1.027,width:1.48905},blueSide:{view:"passenger",eye:[-2.390917,1.612,2.555012],aim:[-.757,1.155,.039],height:.355,width:.4544},blueSmile:{view:"passenger",eye:[-1.527614,1.6185,3.082923],aim:[-.752231,1.146,.029846],height:.324,width:.4212},blueEyes:{view:"passenger",eye:[-1.119592,1.39884,2.205602],aim:[-.764351,1.169,.02434],height:.245,width:.3479},bangs:{view:"passenger",eye:[.381247,1.6688,2.562801],aim:[-.791,1.19,.02],height:.123,width:.1845},temple:{view:"passenger",eye:[-2.435841,1.1544,1.627817],aim:[-.774404,1.136,.037337],height:.118,width:.169448},curls:{view:"passenger",eye:[-2.16,.87,-2.81],aim:[-.787,1.013,.013],height:.187,width:.2431},copperEnds:{view:"ride",eye:[-2.52,1.52,2.43],aim:[-1.212,1.454,.038],height:.41,width:.56088},copperWind:{view:"ride",eye:[-1.15,1.76,2.83],aim:[-.573,1.566,.092],height:.252,width:.363384},mistPath:{view:"ride",eye:[-4.6,1.62,1.02],aim:[.67,1.08,-.135],height:3.27,width:4.251},mistBay:{view:"ride",eye:[-5.6,2.346,4.511],aim:[.44,1.444,-.325],height:4.25,width:5.678},mistBend:{view:"ride",eye:[-6.34,1.65,3.52],aim:[.53,1.144,-1.6],height:3.94,width:5.4766},mistFront:{view:"ride",eye:[6.23,1.1,4.7],aim:[-1.42,1.09,.06],height:3.2,width:4.656}};var En={"claude-front":{seconds:3.14,rider:"head",angle:0,offset:-.019},"claude-right30":{seconds:3.14,rider:"head",angle:30,offset:-.017},"claude-right60":{seconds:3.14,rider:"head",angle:60,offset:-.014},"claude-side":{seconds:3.14,rider:"head",angle:90,offset:-.011},"claude-left30":{seconds:3.14,rider:"head",angle:-30,offset:-.011},"claude-left60":{seconds:3.14,rider:"head",angle:-60,offset:.004},"claude-left":{seconds:3.14,rider:"head",angle:-90,offset:.011},"ds-front":{seconds:2.29,rider:"dsHead",angle:0,offset:-.027},"ds-turn":{seconds:2.29,rider:"dsHead",angle:45,offset:-.021},"ds-side":{seconds:2.29,rider:"dsHead",angle:90,offset:-.012},"claude-eye":{seconds:3.14,rider:"head",lens:It.lashes},"claude-hair":{seconds:0,rider:"head",lens:It.breezeSide},"claude-back":{seconds:0,rider:"head",lens:It.nape},shirt:{seconds:0,rider:"head",lens:It.blouse},pin:{seconds:0,rider:"head",lens:It.brooch},skirt:{seconds:.37,rider:"head",lens:It.dress},hem:{seconds:.21,rider:"head",lens:It.stitch},"claude-tips":{seconds:0,rider:"head",lens:It.copperEnds},"ds-fringe":{seconds:2.29,rider:"dsHead",lens:It.bangs},"ds-temple":{seconds:2.29,rider:"dsHead",lens:It.temple},"ds-curls":{seconds:2.29,rider:"dsHead",lens:It.curls},"ds-tail":{seconds:0,rider:"dsHead",lens:It.whale},"ds-bowl":{seconds:0,rider:"dsHead",lens:It.meal},"ds-lace":{seconds:0,rider:"dsHead",lens:It.apron}};for(let i of["claude","ds"]){let{seconds:e,rider:t}=En[i+"-front"],n=i==="ds",s={seconds:e,rider:t,offset:0,lift:n?.041:.017,height:n?.582:.45};En[i+"-axes"]={actor:i,rider:t,seconds:e},En[i+"-top"]={...s,angle:0,pitch:60},En[i+"-rear"]={...s,angle:180},En[i+"-form"]={...s,angle:45,form:!0,height:n?.366:.338}}function bm(i){let e=/^(claude|ds)-(form|hair):(-?\d{1,3}):(-?\d{1,2})$/.exec(i);if(!e||Math.abs(e[3])>360||Math.abs(e[4])>90)throw Error("未知转面角度 "+i);let[,t,n,s,r]=e,a=t+(n==="form"?"-form":"-rear");return{...En[a],preset:a,angle:Number(s),pitch:Number(r)}}function pu(i,e,t){if(t.lens)return t.lens;let{seconds:n,rider:s,angle:r,offset:a,pitch:o=0}=t,l=s==="dsHead",c=i.step(n,"figure");c.updateMatrixWorld();let h=new ye().fromArray(l?e.passenger:e.portrait);h.premultiply(c.getObjectByName(s).matrixWorld);let u=new C().setFromMatrixPosition(h),d=new C().setFromMatrixColumn(h,0).setY(0).normalize();d.applyAxisAngle(new C(0,1,0),-r*Math.PI/180),u.addScaledVector(new C(d.z,0,-d.x),a),u.y+=t.lift??(l?.00889:.01025);let f=o*Math.PI/180;d.multiplyScalar(Math.max(1e-8,Math.cos(f))).setY(Math.sin(f));let g=u.clone().addScaledVector(d,5.4),v=t.height??(l?.517:.368);return{eye:g.toArray(),aim:u.toArray(),height:v,width:v}}var mu=[[118,-71,-121,-38,49,0,47],[101,0,-38,-38,-38,0,47],[118,71,45,-38,-125,0,47],[151,139,117,-35,-218,0,47],[215,191,191,-27,-295,0,47],[280,215,224,-19,-327,0,47],[326,223,235,-14,-333,0,47],[362,226,237,-12,-334,1,47],[392,225,231,-10,-330,6,43],[423,222,219,-4,-322,17,39],[450,218.8,214,2,-315,18,36],[472,215.4,218,8,-304,16,35],[491,211.5,225,11,-292,18,34],[507,209.35,232,14,-281,26,32],[521,206.85,240,16,-268,44,30],[531,204.75,245,18,-256,55,32],[540,202.75,249,20,-246,50,34],[555,198.85,254,24,-226,37,39],[574,191.65,255,30,-204,32,44],[592,183.45,254,38,-177,26,49],[610,172.6,252,50,-141,18,50],[631,157.84,250,68,-89,10,53],[653,139.85,247,86,-23,10,54],[674,118.2,246,103,31,8,53],[695,92.86,243,128,79,5,50],[712,66.1,238,154,116,2,41],[726,35,231,175,146,0,35],[736.5,0,208.75,215.5,208.75,0,35],[726,-35,146,175,231,0,35]];function w_(i,e,t,n,s){let r=1-s;return(i*r*r*r+e*(4-3*s*s*(2-s))+t*(4-3*r*r*(2-r))+n*s*s*s)/6}function br(i){let e=(s,r)=>{let a=Math.floor(s),o=l=>mu[a+l][r];return w_(o(-1),o(0),o(1),o(2),s-a)},t=1,n=mu.length-2;for(let s=0;s<24;s++){let r=(t+n)/2;e(r,0)<i?t=r:n=r}return mu[0].map((s,r)=>e((t+n)/2,r))}var rn=i=>Math.exp(-i*i),M_=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function ym(i,e,t){let[n,s,r,a,o,l,c]=i,h=a+.5*(r-o)*t+(.5*(r+o)-a)*t*t;if(t>0){let u=1.75*rn((e-94)/81)*rn((n-371)/47),d=17.26*rn((e-161)/53)*rn((n-447)/65),f=2.1*rn((e-125)/52)*rn((n-488)/29),g=4*rn((e-127)/67)*rn((n-544)/49),m=4*t*t*(1-t*t)*(3.84*rn((n-589)/45)-7.5*rn((n-704)/47)+2*rn((n-670)/30)-1.1*rn((n-548)/20)),p=(l+3.46*rn((n-532)/6.4))*rn(e/c),y=2.6*rn((e-24)/13)*rn((n-543)/10);h+=M_(0,.55,t)*(p+y+u+d+f+g+m)}return h}function _m(i,e){let t=e.clone().invert(),n=new C,s=i.geometry,r=s.attributes.position,a=new Float32Array(r.count*3),o=(v,m,p,y)=>{a[v*3]=1357+ym(m,Math.abs(p)*m[1],y),a[v*3+1]=m[1]*p,a[v*3+2]=m[0]},l=432,c=427,h=Array.from({length:l},(v,m)=>{let p=(m-166)*Math.PI/332;return m<332?p-=.092*Math.sin(2*p):p=Math.PI/2+(m-332)*Math.PI/100,[Math.sin(p),Math.cos(p)]});for(let v=0;v<c;v++){let m=v*l,p=v===0?106.71:v<342?455-n.fromBufferAttribute(r,m+166).applyMatrix4(t).z:v<400?645+(v-342)*1.035:733-27.97*Math.pow((427-v)/27,1.65),y=br(p);for(let M=0;M<l;M++)o(m+M,y,...h[M])}a.set([1319,0,101+17/3,1559,0,733],a.length-6),s.setAttribute("oval",new st(a,3));let u=461,d=801,f=new Float32Array(u*d);for(let v=0;v<d;v++){let m=br(300+v*.5);for(let p=0;p<u;p++){let y=Math.sqrt(Math.max(0,1-(p*.5/m[1])**2));f[v*u+p]=1357+ym(m,.5*p,y)}}let g=new hn(f,u,d,lr,Bt);return g.needsUpdate=!0,g}var Tn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},wm=i=>{let e=Math.max(0,Math.min(1,(i-580)/139));return e*e*e*(10+e*(-15+6*e))},Mm=Array.from({length:1465},(i,e)=>br(550+e*.125));function gu(i,e){let t=0,n=Mm.length-1;function s(o){let[,l,c,h,u]=Mm[o],d=-Math.sqrt(Math.max(0,1-(e/l)**2));return h+.5*(c-u)*d+(.5*(c+u)-h)*d*d-i}for(;n-t>1;){let o=t+n>>1;s(o)>0?n=o:t=o}let r=s(t),a=s(n);if(a<0||r>0)throw Error("颈部落点超出下颌");return 550+(t-r/(a-r))*.125}function Sm(){let i=[],e=[],t=[],n=[];for(let l=0;l<288;l++){let c=2*Math.PI*l/288,h=Math.cos(c),u=Math.sin(c),d=140-9*h,f=122,g=9+d*h,v=f*u,m=gu(g,v),p=Tn(.14,1,h),y=42+2*p,M=(gu(g-h*1.2,v-u*1.2)-m)/1.2,x=[g,v,m],_=[g-y*h,v-y*u,m+M*y],w=[-4+86*h+p*15,73.8*u,676+31*p],E=[-73+107*h,100*u,876-10*h];for(let b=0;b<=136;b++){let A=b/136,R=1-A,F=Math.abs(c-Math.PI),P=(ie,Se)=>Math.exp(-((ie/Se)**2)),N=F-(1.17+1.29*A),I=P(N,.206+.126*A),D=Math.sin(Math.PI*A)**2,k=D*(6.1*I-1.64*P(N-.39,.2)),U=P(F-Math.PI,.31)*P(A-.592,.207),W=P(F-.66,.28)*D,z=x.map((ie,Se)=>ie*R*R*R+3*R*R*A*_[Se]+3*R*A*A*w[Se]+A*A*A*E[Se]);z[0]+=(k+2.04*U+1.42*W)*h,z[1]+=(k+1.42*W)*u;let V=Tn(.035,.317,A),J=A>=.317?m:gu(z[0],z[1]);z[2]=z[2]*V+(J-.045)*(1-V),i.push(z[0],z[1],455-z[2]);let ce=Tn(.18,.95,A),ae=.526+.175*Tn(615,709,m),se=.075+.155*(1-h)+.018*p,he=.23+.33*Tn(-.61,1,h)+.184*(1-Math.sqrt(1-h+.001)),Fe=Tn(he+.014,he-.014,A),Y=ae+(se-ae)*Tn(0,.56,A)+.616*Fe*Tn(.075,.4,A);e.push(Y+.186*Tn(.73,1,A),.19*k+.13*U+.17*Tn(.21,.76,A),ce);let j=wm(m)*Tn(4,168,g)*(1-Tn(0,.725,A));if(t.push((1-V)*wm(J)*Tn(4,168,z[0])+V*j,A),b===136)continue;let re=l*137+b,xe=(l+1)%288*137+b;n.push(re,re+1,xe,xe,re+1,xe+1)}}let a=i.length/3;i.push(-80,0,-421),e.push(.72,0,1),t.push(0,1);for(let l=0;l<288;l++)n.push(a,(l+1)%288*137+136,l*137+136);let o=new at;return o.setAttribute("position",new nt(i,3)),o.setAttribute("color",new nt(e,3)),o.setAttribute("jawAttach",new nt(t,2)),o.setIndex(n),o.computeVertexNormals(),o}var S_=Math.PI,kc=i=>Math.exp(-i*i),Nn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function xu(i,e,t=!1){let n=i.length,s=Math.floor(e),r=e-s,a=1-r,o=d=>i[t?(d+n)%n:Math.max(0,Math.min(n-1,d))],l=o(s-1),c=o(s),h=o(s+1),u=o(s+2);return l.map((d,f)=>(d*a*a*a+c[f]*(4-3*r*r*(2-r))+h[f]*(4-3*a*a*(2-a))+u[f]*r*r*r)/6)}function Yn(i){let e=i[0],t=[],n=Math.ceil(30/Math.min(...i.map(s=>s[2])))+4;for(let s=1;s<=i.length*n;s++){let r=xu(i,s/n),a=Math.hypot(r[0]-e[0],r[1]-e[1]),o=(r[2]+e[2])/2;t.push([(r[0]+e[0])/2,(r[1]+e[1])/2,1/(o*o),a*(r[3]+e[3])/(2*o*Math.sqrt(S_))]),e=r}return(s,r)=>{let a=0;for(let o=0;o<t.length;o++){let l=t[o],c=s-l[0],h=r-l[1],u=(c*c+h*h)*l[2];u<14&&(a+=l[3]*Math.exp(-u))}return a}}var Am=[-12.5,591],Em=[[-51,-130],[-28,-129],[-10,-118],[0,-101],[2,-84],[-2,-66],[1,-51],[9,-39],[22,-28],[24,-9],[23,5],[15,14],[3,16],[-11,13],[-25,5],[-44,-8],[-60,-24],[-74,-45],[-82,-66],[-84,-91],[-79,-111],[-68,-125]],ts=[[0,0,0,0],[.17,0,.17,0],[.35,0,.35,.1],[.51,-.7,.51,0],[.63,-3.9,.63,-.2],[.716,-5.7,.71,-.6],[.763,-3.7,.77,-.9],[.77,.3,.81,-1.3],[.716,4.3,.84,-1.7],[.681,9.5,.865,-2.1],[.748,14.8,.9,-3],[.868,15,.943,-4.7],[.965,10.9,.98,-7.5],[1.008,4.4,1,-10.7],[.998,-1.4,.995,-14.7],[.96,-6.8,.97,-18],[.856,-10.5,.92,-20.5],[.72,-12.5,.78,-23.3],[.59,-15.2,.62,-25],[.38,-21,.39,-25.5],[.18,-26,.18,-26],[0,-26,0,-26]],A_=Yn([[-17,-13,5,0],[-35,-23,6.3,5.5],[-51,-39,7.4,10.7],[-58,-61,7.2,10.5],[-56,-75,6.3,9.4],[-49,-94,6,5.4],[-39,-103,5,0]]),E_=Yn([[-57,-55,5,0],[-52,-71,5.3,5.1],[-35,-81,5.9,8.9],[-18,-86,4.2,0]]),T_=Yn([[-4,-96,6.7,.5],[-8,-79,6.5,6.2],[-13,-66,6.4,10.3],[-27,-67,4.8,5.9],[-38,-72,3.8,0]]),R_=Yn([[0,-64,6.1,0],[1,-54,6.7,5.2],[-11,-42,7.2,15.7],[-5,-36,7.1,13.4],[7,-26,6.6,0]]),C_=Yn([[-43,-27,5,0],[-34,-26,5.1,5.5],[-23,-21,5.9,11.9],[-15,-18,5.6,4.2],[-7,-15,4,0]]),P_=Yn([[-9,-50,4.1,0],[-19,-39,4,3],[-16,-33,4.4,3.5],[-10,-28,4.3,6.1],[2,-24,5.1,0]]),I_=Yn([[-18,-16,1,0],[-42,-29,1.3,.63],[-51,-49,1.25,.74],[-46,-66,1.2,.85],[-27,-73,1.5,.8],[-20,-70,1,0]]),L_=Yn([[-38,-70,1.3,0],[-19,-61,1.3,.72],[-12,-63,1.3,1.14],[-7,-76,1.1,0]]),D_=Yn([[-1,-60,1.5,0],[-8,-50,1.3,.44],[-16,-42,1.3,1.21],[-13,-36,1.5,1.31],[-3,-30,1.2,1],[4,-23,1,0]]),F_=Yn([[-51,-100,1,0],[-49,-85,1,.62],[-43,-79,1,.16],[-28,-84,1.15,0]]),N_=Yn([[-40,-27,1.1,0],[-31,-23,1.1,.67],[-16,-25,1.35,1.04],[-5,-23,1.42,.91],[9,-16,1,0]]),Tm=Array.from({length:176},(i,e)=>br(450+e));function k_(i,e){let t=e-450,n=Math.floor(t);function s(r){let[,a,o,l,c]=r,h=.5*(o-c),u=.5*(o+c)-l,d=2*(i-l)/(h+Math.sqrt(h*h+4*u*(i-l)));return a*Math.sqrt(Math.max(0,1-d*d))}return s(Tm[n])*(1-t+n)+s(Tm[n+1])*(t-n)}function Rm(i){let e=[],t=[],n=[],r=(ts.length-1)*12,a=Array.from({length:300},(c,h)=>{let[u,d]=xu(Em,Em.length*h/300,!0),f=Nn(8,-43,d)*(1-Nn(-35,-1,u)*Nn(-122,-61,d));return{u,w:d,curl:f}});function o(c,h,u){let{u:d,w:f,curl:g}=c,[v,m,p,y]=u,M=p+(v-p)*g,x=-34+(d+34)*M,_=-54+(f+54)*M,w=Am[0]+x,E=Am[1]+_,b=k_(w,E),A=Nn(-45,-2,_),R=Nn(-10,20,x)*Nn(-110,-42,_)*(1-.5*A),F=Nn(4,-80,x)*(1-A),P=b+12.2+13.8*F-11.8*R,N=P+(194.25-.157*_-.065*x-P)*A-1.9*Nn(6,24,x)*A,I=y+(m-y)*g,D=.092,k=0;if(h<14){let W=(re,xe,ie,Se)=>kc((x-re)/ie)*kc((_-xe)/Se),z=W(-27,-46,18.6,20.3),V=W(-17,-47,10.4,11),J=W(-39,-89,11,12.3),ce=A_(x,_)+E_(x,_)+T_(x,_),ae=R_(x,_)+C_(x,_),se=P_(x,_),he=(1-Nn(4.05,6.4,h)*g)*(1-Nn(10,14,h));I+=he*(ce*1.09+ae*1.21-se-8.11*z-1.45*V-4.05*J);let Fe=I_(x,_)+L_(x,_)+D_(x,_)+F_(x,_)+N_(x,_),Y=kc((h-6)/2.6)*g,j=kc((h-10.35)/2.5)*g;D+=.565*Y-.1*j+he*(.172*z+.058*V+.022*se+.13*J-.015*(ce+ae)+.74*Fe),k=.79*j+he*(.057*ce+.055*ae)+A*.19}else D+=.23*Nn(14,16,h);let U=N+I;e.push(w,i*U,455-E),t.push(Math.max(0,D),k,Nn(0,6,U-b))}o(a[0],0,ts[0]);for(let c=1;c<r;c++){let h=c/12,u=xu(ts,h);h<1&&(u[0]=u[2]=.17*h),h>ts.length-2&&(u[0]=u[2]=.18*(ts.length-1-h));for(let d=0;d<300;d++){o(a[d],h,u);let f=1+(c-1)*300+d,g=1+(c-1)*300+(d+1)%300;c===1&&n.push(0,f,g),c===r-1?n.push(g,f,1+(r-1)*300):n.push(f,f+300,g,g,f+300,g+300)}}o(a[0],ts.length-1,ts[ts.length-1]),i<0&&n.reverse();let l=new at;return l.setAttribute("position",new nt(e,3)),l.setAttribute("color",new nt(t,3)),l.setIndex(n),l.computeVertexNormals(),l}var U_=`
  varying vec3 pigment;
  varying vec3 localNormal;
  #ifdef NAPE
    uniform mat4 shoulders;
    uniform float openSmile;
    attribute vec2 jawAttach;
    varying vec3 seam;
  #endif
  void main(){
    pigment=color.rgb;
    localNormal=normal;
    vec3 pose=position;
    #ifdef NAPE
      pose+=vec3(3.23,0.,12.5)*jawAttach.x*(1.-openSmile);
      seam=vec3(1357.+pose.x,455.-pose.z,jawAttach.y);
    #endif
    vec3 world=reshape((modelMatrix*vec4(pose,1.)).xyz);
    #ifdef NAPE
      world=mix(world,(shoulders*vec4(position,1.)).xyz,pigment.z);
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,O_=`
  uniform vec3 air;
  varying vec3 pigment;
  varying vec3 localNormal;
  ${Qi}
  #ifdef NAPE
    varying vec3 seam;
  #endif
  void main(){
    vec3 n=normalize(localNormal);
    float dotLight=dot(vec3(n.x,abs(n.y),n.z),normalize(vec3(.31,.45,.84)));
    #ifdef NAPE
      vec3 c=mix(vec3(1.032,.598,.421),vec3(.926,.316,.206),clamp(pigment.x,0.,1.));
      c+=vec3(.022,.047,.043)*pigment.y;
      // Continue the jaw's pigment through the tangent zone before
      // introducing the softer occlusion from the chin and the collar.
      float rear=1.-smoothstep(1314.,1521.,seam.x);
      float jaw=smoothstep(637.,755.,seam.y)*(1.-smoothstep(1475.,1600.,seam.x));
      float shade=clamp(.77*rear+.66*jaw,0.,1.);
      vec3 complexion=mix(vec3(1.036,.640,.447),vec3(.989,.392,.256),shade);
      c=mix(complexion,c,smoothstep(.109,.543,seam.z));
    #else
      float warm=clamp(pigment.x+.14*(.48-dotLight)+.065*(1.-smoothstep(-.21,.25,dotLight)),0.,1.);
      vec3 c=mix(vec3(1.031,.571,.386),vec3(.717,.193,.109),smoothstep(.01,.76,warm));
      c=mix(c,vec3(.428,.099,.041),smoothstep(.58,.94,warm));
      c+=vec3(.037,.117,.109)*pigment.y*(.8+.44*dotLight);
      c=mix(vec3(.993,.407,.265),c,pigment.z);
    #endif
    #ifdef AURICLE
      gl_FragColor=vec4(lakeLight(c,air),.86);
    #else
      gl_FragColor=vec4(lakeLight(c,air),.53);
    #endif
    #include <colorspace_fragment>
  }
`;function vu(i,e,t,n,s,r={}){let a=new Xe({name:i,side:ot,vertexColors:!0,defines:s,uniforms:{air:n,...r},vertexShader:U_,fragmentShader:O_}),o=new it(e,a);return o.name=i,o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.matrix.copy(t),o}function Cm(i,e,t){return[vu("Auricle · right",Rm(-1),i,e,{AURICLE:1}),vu("Auricle · left",Rm(1),i,e,{AURICLE:1}),vu("Nape · silk",Sm(),i,e,{NAPE:1},{shoulders:t})]}var{sin:Pi,cos:Ss,PI:yr,sqrt:z_,exp:B_,abs:G_}=Math,Pm=Ss(.678),Im=Pi(.678),Lm=Ss(.136),Dm=Pi(.136),yt=i=>B_(-i*i),un=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function V_([i,e,t],n){let s=e*Lm-t*Dm;return[.228+.001*(Pm*i+Im*s),.951+.001*(e*Dm+t*Lm),-n*(.277+.001*(Im*i-Pm*s))]}function Om(i,e){let t=[];for(let n=0;n<i;n++)t.push([n,0]);for(let n=0;n<e;n++)t.push([i,n]);for(let n=i;n>0;n--)t.push([n,e]);for(let n=e;n>0;n--)t.push([0,n]);return t}var bu=Om(8,4),Fm=Om(2,4);function yu({points:i,faces:e}){let t=i.length,n=new Map,s=[],r=[],a=new Uint8Array(t);for(let o=0;o<t;o++)s.push([0,0,0,0]);for(let o of e){let l=[0,0,0,0],c=s.push(l)-1;for(let u of o)for(let d=0;d<4;d++)l[d]+=i[u][d]/o.length;let h=[];for(let u=0;u<o.length;u++){let d=o[u],f=o[(u+1)%o.length],g=Math.min(d,f)*t+Math.max(d,f),v=n.get(g);v===void 0&&(v=s.push(i[d].map((m,p)=>(m+i[f][p])*.25))-1,n.set(g,v)),a[d]++;for(let m=0;m<4;m++)s[v][m]+=l[m]*.25,s[d][m]+=l[m]+i[f][m];h.push(v)}for(let u=0;u<o.length;u++)r.push([o[u],h[u],c,h[(u+o.length-1)%o.length]])}for(let o=0;o<t;o++){let l=a[o];for(let c=0;c<4;c++)s[o][c]=s[o][c]/(l*l)+i[o][c]*(1-2/l)}return{points:s,faces:r}}function Nm(i){let e=[],t=[],n=[],s=(x,_,w,E)=>e.push([x,_,w,E])-1,r=(x,_,w=!1)=>{for(let E=0;E<x.length;E++){if(w&&E>=7&&E<11)continue;let b=(E+1)%x.length;t.push([x[E],x[b],_[b],_[E]])}},a=i<0?[-371.88,-61.28,365]:[-341.79,-37.27,361.72],o=i<0?[-230.8,-31.95,181]:[-202.76,-9.85,175.96],l=[-62,-1.5,40.3],c=(x,_,w)=>x.map((E,b)=>E+(_[b]-E)*w),h=[[a,42,43],[c(a,o,.47),37,38],[c(a,o,.76),31.5,32.5],[c(a,o,.91),28.3,29],[o,27.8,28.63],[c(o,l,.12),28.4,29.1],[c(o,l,.28),29.6,29.3],[c(o,l,.51),26.2,24.9],[c(o,l,.74),21.8,18.8],[c(o,l,.92),19.6,15.7],[l,20.1,15.1],[[-53,-1.2,34.8],22.1,15.6]],u;h.forEach(([x,_,w],E)=>{let b=h[Math.max(0,E-1)][0],A=h[Math.min(E+1,h.length-1)][0],R=new C(...A).sub(new C(...b)).normalize(),F=new C(-R.z,0,R.x).normalize(),P=F.clone().cross(R),N=bu.map(([I,D])=>{let k=Math.atan2((D-2)/2,(I-4)/4),U=_*Ss(k),W=w*Pi(k),z=new C(...x).addScaledVector(P,U).addScaledVector(F,W);return s(z.x,z.y,z.z,.126*yt((E-4)/1.21)+.065*yt((E-10)/1.2))});u?r(u,N):t.push([...N].reverse()),u=N});let d=[[-43.5,26.7,12.7,45.5,.379,-.5],[-34,30.9,8.1,44.5,.239,.2],[-24.6,33.1,6.3,43.1,.126,.4],[-13.1,35.25,11.5,42,.052,.69],[-7.5,35.5,15.62,41.4,.013,.79]],f=[];d.forEach(([x,_,w,E,b,A],R)=>{let F=bu.map(([P,N],I)=>{if((R===1||R===2)&&I>7&&I<11)return-1;let D=(P-4)/4,k=(N-2)/2,U=un(0,4,R),W=1-.147*k*k*(1-.75*U),z=(w+E)*.5,V=yt((D-.61)/.39)*yt((x+32)/14),J=yt((D+.03)/.46)*yt((x+26)/17),ce=z+.5*(E-w)*k*(1-(.37-.26*U)*D*D);return ce-=(2.62*V-1.67*J)*(1-k)*.5,ce+=Math.max(0,k)*(1.25*yt((D-.24)/.42)-1.28*D*D+.64*U*(P%2)),s(x+b*(ce-z)-1.8*D*D*U,A+_*D*W,ce,.046+.082*V+.024*U)});r(u,F,R>=1&&R<=3),f.push(F),u=F});let g=[...f[0].slice(7,12),f[1][11],f[2][11],...f[3].slice(7,12).reverse(),f[2][7],f[1][7]],v=[];function m(x){let _=Array.from({length:14},(w,E)=>{let b=yr-(E-2)*2*yr/14;return s(...x(Ss(b),Pi(b)))});r(g,_),g=_,v.push(_.map(w=>e[w]))}m((x,_)=>[-30.7+13.99*x,35.35+10.8*_,17.78+9.2*_+1.4*x,.113]),m((x,_)=>[-29.15+11.84*x,36.51+11.29*_,10.1+4.02*_+1.25*x,.134]);for(let[x,_,w,E]of[[1.378,35.9,10.6,10.8],[1.53,36.7,10.1,10.5],[1.69,36.8,9.5,9.98],[1.84,36.8,9,9.61],[1.987,36.6,9.17,9.73],[2.087,36.2,9.31,9.62],[2.18,35.9,8.81,9.28],[2.273,35.5,8.11,9.22],[2.372,35.2,7.82,9.14],[2.476,34.8,7.59,8.98],[2.562,34.5,7.17,8.54],[2.65,34.1,6.33,7.65],[2.717,33.8,4.63,5.79],[2.772,33.6,2.7,3.21]]){let b=yt((x-2.03)/.134);m((A,R)=>{let F=yt((x-2.147)/.055)+yt((x-1.93)/.056),P=17.17+.942*Math.max(7.19,w)-w*A+(.53*b-.43*F)*Math.max(0,-A);return[-P*Pi(x),_+R*E,P*Ss(x),.062+.166*b+.165*F*Math.max(0,R)+.115*un(2.4,2.8,x)]})}t.push(g),n.push([v,4.34,1.85,7.93,13.71]);let p=new Map,y=[-35.7,-28.1,-20.45,-11.48,-2.26,7.23,16.82,26.51,35.85];for(let x=0;x<=8;x++)for(let _=0;_<=4;_++){if(_!==0&&_!==4&&x%2)continue;let w=y[x],E=(_-2)*.5,b=w/36,A=_===4?x%2*2.72:0;p.set(x*5+_,s(4.4-5.1*b*b+1.71*b,w,28.41+E*11.14-1.14*b*b+A,.085+.095*(x%2)))}r(u,bu.map(([x,_])=>p.get(x*5+_)));let M=Fm.map((x,_)=>[Ss((_-4)*yr/6),Pi((_-4)*yr/6)]);for(let x=0;x<4;x++){let _=Fm.map(([A,R])=>p.get((x*2+A)*5+R)),w=[],E=[.82,.935,1,.961][x],b=[.78,.942,1,.938][x];for(let[A,R]of[[.446,10.05],[.688,9.12],[.914,9.15],[1.052,9.82],[1.138,10.1],[1.215,9.66],[1.334,8.99],[1.55,8.29],[1.796,8.27],[1.94,8.72],[2.026,8.88],[2.102,8.51],[2.212,7.79],[2.346,7.66],[2.48,7.53],[2.608,7.21],[2.714,6.8],[2.79,5.77],[2.86,4.53],[2.915,2.31]]){let F=A*b,P=R*E,N=y[x*2+1]+(.72+.174*(x-1.5))*F,I=yt((A-1.122)/.145),D=yt((A-2.011)/.114),k=17.18+.936*Math.max(6.86*E,P)+.59*yt((A-.55)/.42),U=M.map(([W,z])=>{let V=(I+.58*D)*Math.max(0,z),J=yt((A-1.034)/.058)+.87*yt((A-1.214)/.048)+.85*yt((A-2.08)/.048),ce=k+z*P+V*.722-.38*J*Math.max(0,z),ae=N+W*P*(.895+.077*un(.42,.91,A));return s(ce*Pi(F),ae,ce*Ss(F),.056+.135*(I+.75*D)+.125*un(2.31,2.86,A)+.145*J*Math.max(0,z))});r(_,U),w.push(U.map(W=>e[W])),_=U}t.push(_),n.push([w,7,1.42,11.78,17.8])}return{points:e,faces:t,plates:n}}function km(i){let e=[],t=[];function n(s){let r=s-Math.floor(s),a=1-r;return[a**3/6,(4-3*r*r*(2-r))/6,(4-3*a*a*(2-a))/6,r**3/6]}for(let[s,r,a,o,l]of i){let h=function(g,v){let m=n(g),p=n(v),y=new C;for(let M=0;M<4;M++)for(let x=0;x<4;x++){let _=s[Math.floor(g)+M-1][(Math.floor(v)+x-1+c)%c],w=m[M]*p[x];y.x+=_[0]*w,y.y+=_[1]*w,y.z+=_[2]*w}return y},c=s[0].length,u=32,d=28,f=e.length;for(let g=0;g<=d;g++)for(let v=0;v<=u;v++){let m=v/u,p=2*g/d-1,y=o+(l-o)*(.121*p*p+m*(1-.22*p*p)),M=r+a*p*(.779+.183*Pi(yr*m)+.074*m),x=h(y,M),_=h(y,M+.003).sub(x).cross(h(y+.003,M).sub(x)).normalize(),w=Math.min(m*2,(1-m)*2,1-G_(p)),E=-.194+.323*un(0,.141,w)+.34*Pi(.92*yr*m)*(1-p*p)+.105*un(.73,.94,m);x.addScaledVector(_,E);let b=.22+.08*un(0,.19,w)+.264*(1-p*p),A=1-un(.075,.24,m+.191*p*p),R=un(.79,.848,m-.058*p*p),F=yt((p+.46)/.094)*yt((m-.46)/.228)+.84*yt((p+.225)/.095)*yt((m-.329)/.077),P=b+.29*A+.49*R+.41*F;if(e.push([x.x,x.y,x.z,P]),v<u&&g<d){let N=f+g*(u+1)+v;t.push([N,N+u+1,N+u+2,N+1])}}}return{points:e,faces:t}}function Um(i,e,t=!1){let n=[],s=[],r=[];for(let o of[-1,1]){let{points:l,faces:c}=o<0?i:e,h=n.length/3;for(let u of l){let[d,f,g,v]=u;if(t)s.push(.71+.284*v,.118+.782*v,.089+.703*v);else{let m=un(32,42,g)*yt((d+25)/24),p=.68+.32*un(-47,2,d);for(let w of[-27,-11,7,25]){let E=yt((f-w*p)/3.3)*m;g+=.68*E,v-=.066*E}let y=yt((d+18)/8)*yt((f-28)/6)*un(21,31,g);g-=1.17*y,v+=.118*y;let M=yt((d+12)/10)*yt((f-31)/9)*yt((g-13)/9);d+=1.89*M,g-=2.64*M;let x=Math.hypot(d,g);if(x<18.65){let w=17.48+.5*(x-17.48+z_((x-17.48)**2+.019));d*=w/x,g*=w/x}let _=1-un(17.5,21,x);s.push(1-.225*v-.097*_,.636-.51*v-.102*_,.429-.338*v-.077*_)}n.push(...V_([d,f,g],o))}for(let u of c){let[d,f,g,v]=u;o>0&&([f,v]=[v,f]),r.push(h+d,h+f,h+g,h+d,h+g,h+v)}}let a=new at;return a.setAttribute("position",new nt(n,3)),a.setAttribute("color",new nt(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function H_(){let i=Nm(-1),e=Nm(1),t=Um(km(i.plates),km(e.plates),!0),n=s=>yu(yu(yu(s)));return[Um(n(i),n(e)),t]}function zm(i){let e=i.getObjectByName("body"),t=["Apricot porcelain · hands","Rose opal · nails"].map(u=>e.children.find(d=>d.material.name===u)),n=t.map(u=>u.geometry),s=H_(),r=t[1].material,a=t[0].material,o={value:0};a.uniforms.grasp=o,a.fragmentShader=`uniform float grasp;
`+a.fragmentShader.replace("float form=smoothstep(-.027,.014,plane);",`
      float wrap=smoothstep(.087,.188,actor.x)*grasp;
      float form=mix(smoothstep(-.027,.014,plane),
                     .56*smoothstep(-.103,.072,plane)+.44*smoothstep(-.72,.837,plane),wrap);`).replace("color+=vec3(.091,.067,.048)",`
      float arch=1.-smoothstep(.06,.37,view);
      float backLight=clamp(dot(localN,normalize(vec3(-.61,.52,-.28))),0.,1.);
      color+=wrap*vec3(.025,.083,.068)*(backLight+.45*arch);
      color*=1.-wrap*vec3(.032,.132,.109)*(1.-key)*(.43+.57*(1.-up));
      color+=vec3(.091,.067,.048)`),a.needsUpdate=!0,r.uniforms.glaze=o,r.fragmentShader=`uniform float glaze;
`+r.fragmentShader.replace("float rim = pow(1.-view",`
    if(glaze>.5) {
      float spec=pow(max(0.,dot(n,normalize(v+direct))),112.);
      float moon=smoothstep(.309,.439,value.g);
      color=mix(color,vec3(.998,.523,.43)*(.74+.31*key),.34);
      color+=vec3(.12,.21,.17)*moon+spec*vec3(.51,.36,.32);
    }
    float rim = pow(1.-view`),r.needsUpdate=!0;let l=s[0].attributes.position,c=l.array.slice(),h=new Float32Array(l.count);for(let u=0;u<l.count;u++)h[u]=un(1.002,1.286,l.getY(u))*(1-un(.038,.167,l.getX(u)));return u=>{o.value=u;let d=u?s:n;for(let m=0;m<t.length;m++)t[m].geometry=d[m];if(!u)return;let{x:f,y:g,z:v}=e.userData.collar;for(let m=0;m<h.length;m++){let p=h[m];if(p===0)continue;let y=m*3;l.setXYZ(m,c[y]+f*p,c[y+1]+g*p,c[y+2]+v*p)}l.needsUpdate=!0}}var Bm=`
uniform sampler2D supportAtlas;
#ifdef SILK_FACE
  attribute vec3 oval;
#endif
// Bilinear fetch in portrait space. This also works without floating point
// texture filtering extensions on phones.
float depthAt(float h,float v){
  vec2 st=clamp(vec2(h,v-300.)*2.,vec2(0.),vec2(459.999,799.999));
  ivec2 p=ivec2(floor(st));
  vec2 f=fract(st);
  float a=texelFetch(supportAtlas,p,0).x;
  float b=texelFetchOffset(supportAtlas,p,0,ivec2(1,0)).x;
  float c=texelFetchOffset(supportAtlas,p,0,ivec2(0,1)).x;
  float d=texelFetchOffset(supportAtlas,p,0,ivec2(1,1)).x;
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}

float orbit(float h,float v){
  float x=depthAt(h,v);
  vec2 local=vec2(h,v)-centerOfEye.yz;
  float r2=dot(local,local);
  float cap=sqrt(globeRadius*globeRadius-min(r2,68.*68.));
  float tangent=centerOfEye.x+cap-.5*max(r2-68.*68.,0.)/cap;
  float optical=length(vec2(h-108.,v-465.));
  float thickness=1.63+4.29*bell(optical/29.);
  float safety=tangent+thickness;
  float plate=.5*(x+safety+sqrt((x-safety)*(x-safety)+8.));
  float d=h-109.6;
  float w=clamp(d/54.3,-1.,1.);
  vec3 e=margin(w);
  float a=e.x-v, b=v-e.y;
  float radial=length(vec2(d/55.7,(v-463.6-4.1*d/54.3)/36.9));
  float reach=max(0.,radial-.93);
  // Carry the curvature from the corneal dome onto both lids, then
  // let it fall away into the cheek. The fold travels with the blink.
  float influence=bell(reach*1.89);
  float fan=smoothstep(.0,.57,e.z);
  float roll=fan*(1.86*bell((a-4.1)/6.7)-.98*bell((a-15.7-4.*lidPose)/6.2)
                +1.17*bell((b-3.7)/6.6)-.24*bell((b-13.)/7.6));
  float reachWeight=mix(.75,.685,revised)-mix(.57,.503,revised)*smoothstep(18.,55.,d);
  float flesh=mix(plate,safety+.92,reachWeight*influence);
  return flesh+roll*influence;
}
float expressionAt(float h,float y,float v){
  float w=clamp(h/mix(56.79,53.56,openSmile),0.,1.);
  float k=1.-w*w;
  float seam=599.07-y*.00955+2.61*w*w+mix(10.1*k,-9.17*pow(k,.825),openSmile)-mix(2.85,2.46,openSmile)*pow(w,6.);
  float lower=seam+mix(.43+.69*k,.73+25.13*k+24.66*pow(k,.719),openSmile);
  float height=1.14*bell((v-seam+5.6)/5.3)+.94*bell((v-lower-4.6)/6.7)-.83*bell((v-seam)/3.21);
  float hollow=2.3*bell((h-55.)/19.)*bell((v-602.)/13.);
  float rise=1.-openSmile;
  float centre=rise*(-1.61*bell((v-606.)/8.6)+1.21*bell((v-588.)/12.1))+
             openSmile*(-6.54*bell((v-623.)/19.)+1.85*bell((v-590.)/10.));
  return height*k+centre*bell(h/44.)-hollow;
}
float posture(float v){
  if(revised<.5)return smoothstep(606.,686.,v)*(1.-openSmile);
  float t=clamp((v-580.)/139.,0.,1.);
  return t*t*t*(10.+t*(-15.+6.*t))*(1.-openSmile);
}
float mouthAt(float h,float y,float v){
  float row=v;
  for(int j=0;j<5;j++)row=v+12.5*posture(row);
  return depthAt(h,row)+3.23*posture(row)+expressionAt(h,y,v);
}
#ifdef SILK_FACE
vec3 classicHead(){
  vec3 p=oval;
  float h=abs(p.y),v=p.z;
  if(v>314. && v<595. && p.x>1378. && h<213.){
    float r=orbitRadius(h,v);
    float mask=(1.-smoothstep(1.045,1.378,r))*smoothstep(1378.,1431.,p.x);
    p.x=mix(p.x,orbit(h,v),mask);
  }
  float lift=posture(v)*smoothstep(4.,168.,p.x-1357.);
  p.x+=3.23*lift;
  p.z-=12.5*lift;
  if(p.z>540.&&p.x>1480.)p.x+=expressionAt(h,p.y,p.z);
  return p;
}
#endif
`;var ui={x:1466.6,y:87,z:451.9,radius:85},Gm=String.raw`
uniform float anatomyOn;
uniform float tailored;
uniform float lidPose;
uniform float openSmile;
uniform vec2 lookPoint;
#if defined(LASH_TOP)||defined(LASH_BOTTOM)||defined(LID_FOLD)
  attribute vec2 clearance;
  #ifdef SILK_LASH
    attribute vec3 openRoot,closedRoot;
  #endif
#endif

float bell(float x) { return exp(-x*x); }
float orbitRadius(float h, float v) {
  float w=(h-109.6)/73.;
  float r=v-471.2-4.1*w;
  return length(vec2(w,r/(r<0.?73.:60.)));
}
// The iris rotates in a tangent frame of the sphere. Keep a rigid
// mounting frame and let only the skin and lids change shape.
const vec3 axisOrigin=vec3(${ui.x.toFixed(3)},${ui.y.toFixed(3)},${ui.z.toFixed(3)});
#define centerOfEye (axisOrigin+tailored*vec3(1.94,0.,6.12))
const float globeRadius=${ui.radius.toFixed(3)};
float scleraFront(float h,float v) {
  vec2 q=vec2(h,v)-centerOfEye.yz;
  return centerOfEye.x+sqrt(max(0.,globeRadius*globeRadius-dot(q,q)));
}
float seatWeight(vec3 a){
  #if defined(GLOBE) || defined(HONEY_LENS)
    return 1.;
  #else
    float h=abs(a.y);
    return anatomyOn*(1.-smoothstep(.812,1.53,orbitRadius(h,a.z)))*smoothstep(12.,50.,h)*smoothstep(1340.,1450.,a.x);
  #endif
}
vec3 margin(float w) {
  float k=max(0.,1.-w*w);
  float base=471.2+4.1*w;
  float meeting=base+18.1*pow(k,.842);
  float top=mix(base-44.1*pow(k,.884)*(1.+.169*w),meeting,lidPose);
  float lower=mix(base+26.18*pow(k,.57)-1.1*w*k,meeting,lidPose);
  return vec3(top,lower,k);
}
${Bm}
float envelope(float h,float v) {
  if(tailored>.5)return orbit(h,v);
  float d=h-109.6, e=v-462.;
  float r=orbitRadius(h,v);
  float outer=1552.5-.559*d-.00536*d*d+.022*e-.00386*e*e;
  outer+=20.1*smoothstep(23.,95.,-e)+55.6*smoothstep(26.,88.,e);
  outer+=29.2*smoothstep(3.,68.,-d)*smoothstep(13.,68.,e);
  float temple=smoothstep(34.,79.,d);
  outer+=17.8*temple*(1.-smoothstep(37.,89.,abs(e+12.)));
  outer+=7.3*temple*bell((e+52.)/32.);
  outer+=4.85*bell((d-37.)/40.)*bell((e-43.)/19.);
  outer+=10.6*bell((d-55.)/19.)*bell((e+2.)/44.);
  outer-=3.5*bell((d-28.)/17.)*bell((e+15.)/24.);
  // Wrap the tarsal plate and the softer lower roll over a stationary globe.
  // The fold follows the eyelid, so the blink has thickness in profile.
  float w=clamp(d/54.3,-1.,1.);
  vec3 edge=margin(w);
  float up=edge.x-v, low=v-edge.y;
  float fan=smoothstep(.02,.53,edge.z)*(1.-smoothstep(.76,.975,r));
  float pad=2.19*bell((up-4.3)/6.45)-1.8*bell((up-16.6-6.*lidPose)/5.1);
  pad+=1.32*bell((low-2.9)/5.55)-.43*bell((low-11.7)/5.91);
  // The tarsal plate always clears the convex lens, including while the
  // double fold travels across the iris during a half blink.
  float cushion=length(max(abs(vec2(h-107.,v-468.))-vec2(7.,4.),vec2(0.)));
  vec2 loc=vec2(h,v)-centerOfEye.yz;
  float radialSquared=dot(loc,loc);
  // Continue the globe tangent into the bone. Following the hidden
  // hemisphere would make a deep groove at the outer corner.
  float apex=sqrt(globeRadius*globeRadius-min(radialSquared,58.*58.));
  float support=centerOfEye.x+apex-.5*max(0.,radialSquared-58.*58.)/apex;
  float height=1.25+4.62*bell(cushion/25.);
  float safe=support+height;
  float skin=outer+fan*pad;
  float rim=.5*(skin+safe+sqrt((skin-safe)*(skin-safe)+4.));
  // Use the actual moving aperture, so both folds land on the cornea.
  float away=length(vec2(max(0.,abs(d)-54.3),max(0.,max(up,low))));
  float scleral=sqrt(globeRadius*globeRadius-min(radialSquared,77.*77.));
  float natural=centerOfEye.x+scleral-.5*max(0.,radialSquared-77.*77.)/scleral;
  float edgeFit=natural+height+1.02+fan*(1.31*bell((up-4.)/5.62)+.61*bell((low-2.)/3.9));
  float mixSkin=smoothstep(.0,20.+8.*smoothstep(2.,51.,-d),away);
  float seat=mix(.78,.39,smoothstep(29.,54.,d));
  seat-=.103*smoothstep(32.,54.,-d);
  return mix(rim,edgeFit,seat*(1.-mixSkin));
}
float orbitCoverage(vec3 a) {
  float h=abs(a.y), r=orbitRadius(h,a.z);
  return (1.-smoothstep(1.01,1.72,r))*smoothstep(4.,34.,h)*smoothstep(1360.,1443.,a.x);
}

// A rounded longitudinal contour through the lower lip and chin. The closed
// profile keeps the lip roll next to the seam as the jaw rises. No displaced
// lower-lip crest is left behind in the middle of the chin.
float profileSpline(vec4 p,float t) {
  float s=1.-t;
  return dot(p,vec4(s*s*s,4.-3.*t*t*(2.-t),4.-3.*s*s*(2.-s),t*t*t))/6.;
}
float labialProfile(float v){
  float x=clamp((v-560.)*.05,0.,7.99999);
  int i=int(floor(x));
  // Control points every 20 portrait units, starting at row 540.
  const float rest[11]=float[11](1655.,1647.3,1643.6,1636.,1629.7,1623.6,1615.2,1607.4,1603.,1597.1,1582.);
  const float open[11]=float[11](1655.,1647.3,1644.9,1638.4,1620.,1618.2,1616.,1608.8,1602.,1599.,1590.);
  vec4 p=vec4(rest[i],rest[i+1],rest[i+2],rest[i+3]);
  vec4 q=vec4(open[i],open[i+1],open[i+2],open[i+3]);
  float lip=1.37*bell((v-586.)/10.6)+.72*bell((v-618.)/11.0)-3.24*bell((v-606.)/8.7);
  return profileSpline(mix(p,q,openSmile),fract(x))+lip*(1.-openSmile);
}
float lipsAndChin(vec3 a, float gapToSkin) {
  float h=abs(a.y), v=a.z;
  float closed=1.-openSmile;
  float limit=v+12.5*closed*smoothstep(609.,680.,v);
  if(v<534.||a.x<1410.)return a.x;
  // Remove the static smile crease on the original cheek before drawing
  // the new mouth. Otherwise the groove stays behind after the jaw lifts.
  float cushion=34.4*bell((h-66.)/61.)*bell((limit-605.)/38.);
  float base=a.x+cushion*smoothstep(3.,68.,h)*smoothstep(1390.,1524.,a.x)*smoothstep(534.,578.,v);
  float taper=1.-smoothstep(34.,116.-48.*smoothstep(622.,694.,limit),h);
  float fade=smoothstep(540.,582.,v)*(1.-smoothstep(669.,707.,limit));
  float mask=fade*taper*smoothstep(1410.,1524.,a.x);
  if(mask<=0.)return base;
  float chin=max(0.,limit-603.);
  float cheek=1604.7-.065*(limit-546.)-.00133*chin*chin;
  float slope=.00158+.00185*smoothstep(591.,672.,limit);
  float crest=labialProfile(v);
  float muzzle=cheek-slope*h*h+(crest-cheek)*bell(h/51.);
  muzzle-=2.2*bell((h-55.)/23.)*bell((v-602.)/14.);
  float w=clamp(h/mix(56.79,53.56,openSmile),0.,1.);
  float k=1.-w*w;
  float top=599.07-a.y*.00955+2.61*w*w+mix(10.1*k,-9.17*pow(k,.825),openSmile)-mix(2.85,2.46,openSmile)*pow(w,6.);
  float bottom=top+mix(.43+.69*k,.73+25.13*k+24.66*pow(k,.719),openSmile);
  muzzle+=k*(.94*bell((v-top+4.3)/5.4)+1.06*bell((v-bottom-4.4)/6.4));
  muzzle-=k*.68*bell((v-top)/3.65);
  return mix(base,muzzle,mask)+gapToSkin;
}

#if defined(LASH_TOP) || defined(LASH_BOTTOM) || defined(LID_FOLD)
float lashHeight(){
  float h=mix(clearance.x,clearance.y,lidPose);
  #ifdef INK_EDGE
    return .64+.11*h;
  #elif defined(LASH_TOP)
    return .5+.85*max(.48,h-(4.75-1.65*lidPose));
  #else
    return .28+.58*max(.58,h-3.75);
  #endif
}
#endif

vec3 eyeOrLip(vec3 a, vec2 lattice) {
  if(anatomyOn<.5)return a;
  float h=abs(a.y), side=sign(a.y), v=a.z;
  #if defined(GLOBE)
    return a+centerOfEye-axisOrigin;
  #elif defined(HONEY_LENS)
    vec3 origin=centerOfEye*vec3(1.,side,1.);
    vec2 target=vec2(side*106.7-.44,461.3)+lookPoint*vec2(31.16,34.17)-origin.yz;
    float r2=globeRadius*globeRadius;
    vec3 axis=vec3(sqrt(r2-dot(target,target)),target)/globeRadius;
    vec3 horizontal=normalize(vec3(-axis.y,axis.x,0.));
    vec3 vertical=cross(axis,horizontal);
    vec2 plane=lattice*vec2(33.52,35.34);
    vec3 shell=axis*sqrt(r2-dot(plane,plane))+horizontal*plane.x+vertical*plane.y;
    float r=length(lattice);
    float rise=.24+4.08*pow(max(0.,1.-r*r),1.71);
    rise-=.83*(1.-smoothstep(.198,.302,r));
    rise+=.28*bell((r-.827)/.103);
    return origin+shell*(1.+rise/globeRadius);
  #elif defined(LID_VOLUME)
    float w=cos(lattice.x), z=sin(lattice.x);
    float t=lattice.y;
    vec3 edge=margin(w);
    float opening=z<0.?edge.x:edge.y;
    float ring=471.2+4.1*w+z*(z<0.?73.:60.);
    // The first loops turn inwards and land below the tear film. The
    // remaining loops run over the globe and join the fixed orbital rim.
    float outward=max(0.,(t-.125)/.875);
    float roll=.016*(1.-smoothstep(0.,.083,t))+.012*smoothstep(.075,.168,t);
    float rr=outward+roll*(1.-outward)*(1.-lidPose);
    h=109.6+w*mix(54.3,73.,rr);
    v=mix(opening,ring,rr)-sign(z)*edge.z*.33*smoothstep(.92,1.,lidPose)*(1.-outward);
    float bulge=envelope(h,v)-.94*smoothstep(.81,1.,rr);
    // Roll the lid into the canthus instead of exposing a square end wall.
    float ends=smoothstep(.79,1.,abs(w))*(1.-smoothstep(.07,.38,rr));
    bulge=mix(bulge,scleraFront(h,v)+2.94,ends*.15);
    float wet=scleraFront(h,v)-.83;
    a=vec3(mix(wet,bulge,smoothstep(0.,.138,t)),side*h,v);
    return a;
  #elif defined(SILK_FACE)
    if(tailored>.5)return classicHead();
    if(v>321. && v<575. && h<223. && a.x>1360.) {
      a.x=mix(a.x,envelope(h,v),orbitCoverage(a));
      // A continuous nasal side wall supports the inner corner through
      // the 60–75° turn without moving the point of the nose in profile.
      float root=1591.1-.00461*h*h+.0042*(v-453.)*(v-453.);
      float c=smoothstep(1.,15.,h)*(1.-smoothstep(21.,39.,h));
      c*=smoothstep(386.,429.,v)*(1.-smoothstep(469.,516.,v))*smoothstep(1494.,1547.,a.x);
      a.x=mix(a.x,root,c);
    }
    a.x=lipsAndChin(a,0.);
  #elif defined(LASH_TOP) || defined(LASH_BOTTOM) || defined(LID_FOLD) || defined(PORTRAIT_BROW)
    #ifdef PORTRAIT_BROW
      if(tailored>.5)return vec3(depthAt(h,v)+.57,a.y,v);
      float lift=5.9;
    #else
      float lift=lashHeight();
    #endif
    float bed=envelope(h,v);
    #ifdef SILK_LASH
    if(openRoot.x>0.){
      vec3 root=mix(openRoot,closedRoot,lidPose);
      float start=abs(root.y);
      float slope=.12-.63*smoothstep(64.,165.,start);
      float reach=a.x-root.x+slope*(h-start)+.12*(v-root.z);
      float lash=envelope(start,root.z)+1.57+reach;
      a.x=max(bed+.39,lash);
      return a;
    }
    #endif
    a.x=mix(a.x,bed+lift,max(tailored,orbitCoverage(a)));
    #if defined(LASH_TOP) && !defined(INK_EDGE)
      // The brush tips leave the lid on its tangent. Projecting them
      // back to the temple would slice their outline as the face turns.
      float root=envelope(154.,v);
      float stem=root-.68*(h-154.)+lift-14.3*smoothstep(179.,201.,h);
      a.y+=side*4.8*smoothstep(162.,203.,h);
      float guard=envelope(abs(a.y),v)+.85;
      a.x=mix(a.x,max(stem,guard),smoothstep(155.,182.,h));
    #endif
  #elif defined(MOUTH)
    a.x=tailored>.5?mouthAt(h,a.y,v)+.218:lipsAndChin(a,.196);
  #elif defined(LIP_INK)
    a.x=tailored>.5?mouthAt(h,a.y,v)+.416:lipsAndChin(a,.384);
  #elif defined(NOSE_LINE)
    if(tailored>.5)a.x=depthAt(h,v)+.39;
  #endif
  return a;
}
`;var Vm=109.6,Uc=(i,e,t)=>[i-1357,e,455-t];function _u(i,e){return ui.x+Math.sqrt(Math.max(0,ui.radius**2-(i-ui.y)**2-(e-ui.z)**2))}function W_(i){let e=[],t=[];function r(o,l,c){let{x:h,y:u,z:d,radius:f}=ui;e.push(...Uc(h+f*c,i*(u+f*o),d+f*l))}r(0,-1,0);for(let o=1;o<128;o++){let l=Math.PI*o/128;for(let c=0;c<192;c++){let h=2*Math.PI*c/192;r(Math.sin(l)*Math.cos(h),-Math.cos(l),Math.sin(l)*Math.sin(h));let u=1+(o-1)*192+c,d=1+(o-1)*192+(c+1)%192;o===1&&t.push(0,d,u),o===127?t.push(u,d,24385):t.push(u,d,d+192,u,d+192,u+192)}}r(0,1,0);let a=new at;return a.setAttribute("position",new nt(e,3)),i<0&&t.reverse(),a.setIndex(t),a.computeVertexNormals(),a}function Hm(i,e,t,n,s=!1){let r=[],a=[],o=[];for(let c=0;c<=e;c++)for(let h=0;h<i;h++){let[u,d,f,g,v]=t(2*Math.PI*h/i,c/e);if(r.push(u,d,f),a.push(g,v),c===e)continue;let m=i*c+h,p=i*c+(h+1)%i;o.push(m,p,p+i,m,p+i,m+i)}if(n){let c=r.length/3;r.push(...n),a.push(0,0);for(let h=0;h<i;h++)o.push(c,(h+1)%i,h)}let l=new at;return l.setAttribute("position",new nt(r,3)),s&&o.reverse(),l.setAttribute("uv",new nt(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function q_(i){return Hm(192,76,(e,t)=>{let n=.003+1.013*t,s=Math.cos(e)*n*1.63,r=Math.sin(e)*n,a=i*106.7-.44+31.16*s,o=465.7+34.17*r;return[...Uc(_u(Math.abs(a),o)+.35+3.58*(1-n*n)**2,a,o),s,r]},Uc(_u(Math.abs(i*106.7-.44),465.7)+3.38,i*106.7-.44,465.7))}function X_(i){return Hm(320,76,(e,t)=>{let n=Math.cos(e),s=Math.sin(e),r=Math.max(0,1-n*n),a=471.2+4.1*n,o=a+(s<0?-44.1*r**.884*(1+.169*n):26.18*r**.57-1.1*n*r),l=Math.max(0,(t-.125)/.875),c=Vm+n*(54.3+18.7*l),h=o+(a+s*(s<0?73:60)-o)*l,u=_u(c,h)-.83+7.2*Math.min(1,t/.125);return[...Uc(u,i*c,h),e,t]},null,i<0)}function j_(i,e){let t=new at;for(let[c,h]of Object.entries(i.attributes))t.setAttribute(c,h);let n=t.attributes.position,s=new Uint8Array(n.count),r=new C,a=e.clone().invert();for(let c=0;c<n.count;c++){r.fromBufferAttribute(n,c).applyMatrix4(a);let h=(Math.abs(r.y)-Vm)/73,u=455-r.z-471.2-4.1*h;r.x>50&&Math.hypot(h,u/(u<0?73:60))<.888&&(s[c]=1)}let o=i.index.array,l=[];for(let c=0;c<o.length;c+=3)s[o[c]]&&s[o[c+1]]&&s[o[c+2]]||l.push(o[c],o[c+1],o[c+2]);if(l.length===o.length)throw Error("没有切出眼眶");return t.setIndex(l),t}function K_(i,e,t,n){let s=t.clone().invert(),r=new C,a=new C,o=e.geometry.attributes.position,l=[];for(let u=68;u<=244;u++){let d=[],f=[];for(let g=166;g<=332;g++)r.fromBufferAttribute(o,432*u+g).applyMatrix4(s),d.push(r.x),f.push(r.y);l.push([455-r.z,f,d])}function c(u,d){let[,f,g]=u,v=0,m=f.length-1;for(;m-v>1;){let y=v+m>>1;f[y]<d?v=y:m=y}let p=(Math.min(f[m],d)-f[v])/(f[m]-f[v]);return g[v]+(g[m]-g[v])*p}function h(u){let d=Math.abs(u.y),f=455-u.z,g=0,v=l.length-1;for(;v-g>1;){let p=g+v>>1;l[p][0]<f?g=p:v=p}let m=(f-l[g][0])/(l[v][0]-l[g][0]);return u.x-(1-m)*c(l[g],d)-m*c(l[v],d)}for(let u of["lid","lower","crease"])for(let d of i.getObjectByName(u).children){let{position:f,_fold:g}=d.geometry.attributes,v=new Float32Array(f.count*2);for(let M=0;M<f.count;M++){a.fromBufferAttribute(g,M).multiplyScalar(.05);for(let x=0;x<2;x++){r.fromBufferAttribute(f,M).addScaledVector(a,x-n).applyMatrix4(s);let _=h(r);v[2*M+x]=Math.max(.68,Math.min(28,_))}}if(d.geometry.setAttribute("clearance",new nt(v,2)),!d.material.name.startsWith("Micro hair"))continue;let m=(u==="lid"?10:6)*34*6,p=u==="lid"?57:20,y=m+p*17*7;if(f.count!==y*2)throw Error("睫毛环数与当前模型不符");for(let M=0;M<2;M++){let x=new Float32Array(f.count*3),_=new C;for(let w=0;w<2;w++)for(let E=0;E<p;E++){let b=w*y+m+119*E;_.set(0,0,0);for(let A=b;A<b+7;A++)a.fromBufferAttribute(g,A).multiplyScalar(.05),_.add(r.fromBufferAttribute(f,A).addScaledVector(a,M-n));_.multiplyScalar(1/7).applyMatrix4(s),_.set(_.x+1357,_.y,455-_.z);for(let A=b;A<b+119;A++)_.toArray(x,A*3)}d.geometry.setAttribute(M?"closedRoot":"openRoot",new nt(x,3))}}}function Wm(i,e,t){let n=i.getObjectByName("iris").children.slice(),s=n[0].material,r=e.material;K_(i,e,t,s.uniforms.shut.value);let a=e.geometry,o=j_(a,t),l=[];for(let[c,h]of[["GLOBE",W_],["HONEY_LENS",q_],["LID_VOLUME",X_]]){let u=c==="LID_VOLUME",d=u?r:s,f=d.fragmentShader;if(u||(f=f.replace("1.-smoothstep(.128,.233,row-.062*w)"," .54*(1.-smoothstep(.0,6.2,p.z-top))").replace("paper*=1.-.147","paper*=1.-.042").replace("smoothstep(.049,.261,row))*vec3(.451,.519,.563)","smoothstep(.0,.124,row))*vec3(.24,.29,.32)")),c==="GLOBE"){let v=f.indexOf("float center=mix(106.7"),m=f.indexOf("#endif",v);if(v<0||m<0)throw Error("无法装配巩膜材质");f=f.slice(0,v)+`vec3 c=paper;
`+f.slice(m)}if(c==="HONEY_LENS"){let v=f.indexOf("float center=mix(106.7"),m=f.indexOf("float d=length(q);",v);f=f.slice(0,v)+`vec2 q=pigment.xy;
        float glass=smoothstep(.44,.994,profile)*smoothstep(.07,.98,profile);
        float distal=smoothstep(.15,.56,pigment.z);
        glass*=1.-distal;
        q.x=(q.x-.318*s*glass)/(1.+.286*glass+.115*distal);
        if(length(q)>1.012)discard;
        `+f.slice(m),f=f.replace("c=mix(c,vec3(.109,.021,.01),smoothstep(.684,1.,shut));","")}u&&(f=f.replace("float dimple=spot(",`
          float seam=1.-smoothstep(.078,.147,pigment.y);
          float lower=smoothstep(-.18,.18,pigment.x);
          c=mix(c,mix(vec3(.382,.084,.052),vec3(1.,.383,.237),lower),seam*.43);
          float rolled=smoothstep(.091,.124,pigment.y)*(1.-smoothstep(.128,.16,pigment.y));
          c=mix(c,mix(vec3(.089,.019,.006),vec3(.478,.143,.081),lower),rolled*(.7-.34*lower));
          c+=vec3(.014,.064,.07)*lower*exp(-sq((pigment.y-.162)/.019));
          float dimple=spot(`));let g=new Xe({name:c,side:ot,vertexColors:!0,defines:{[c]:1,ZONE:0},uniforms:{...d.uniforms},vertexShader:d.vertexShader,fragmentShader:f});for(let v of[-1,1]){let m=h(v).applyMatrix4(t),p=new it(m,g);p.name=c+(v===1?"_L":"_R"),p.frustumCulled=!1,p.userData.rig="anatomy",i.add(p),l.push(p)}}return{parts:l,eye:s,oldEyes:n,opening:o,intact:a,set(c){e.geometry=c?o:a;for(let h of l)h.visible=c;for(let h of n)h.visible=!c}}}var Y_={vault:[27,-.006,3,2],face:[-.014,.026,3,6],edges:[5,4,2,.77]},J_=`
uniform vec4 vault, lowerFace, rim;
uniform float revised;
uniform mat4 localPortrait;
uniform mat3 worldPortrait;
vec3 reshape(vec3 world) {
  if(vault.x==0.)return world;
  vec3 q=(localPortrait*vec4(world,1.)).xyz;
  float x=q.x, u=abs(q.y), v=455.-q.z;
  #ifdef TEMPLE_LOCK
    // Comb the short curl behind the free edge of the helix. The same
    // displacement acts on the lock, flyaways, and shadow geometry.
    float slide=smoothstep(-179.,-82.,x)*(1.-smoothstep(-65.,18.,x));
    slide*=smoothstep(380.,509.,v)*(1.-smoothstep(561.,699.,v))*smoothstep(170.,222.,u);
    world-=worldPortrait[0]*(revised*slide*28.);
  #endif
  float cover=smoothstep(-854.,-402.,x)*(1.-smoothstep(730.,855.,v));
  float back=.5*(sqrt((x-104.)*(x-104.)+5200.)-x+104.)/439.;
  float occiput=smoothstep(200.,680.,v);
  float fore=smoothstep(498.,681.,v);
  float arch=smoothstep(398.,555.,v)*(1.-smoothstep(555.,716.,v));
  float lower=smoothstep(557.,722.,v);
  float center=1.-smoothstep(0.,126.,u);
  float nose=smoothstep(457.,532.,v)*(1.-smoothstep(532.,591.,v))*center;
  float lips=smoothstep(538.,593.,v)*(1.-smoothstep(612.,692.,v));
  float jaw=smoothstep(561.,724.,v);
  float bridge=smoothstep(87.,232.,x);
  float mandible=smoothstep(354.,610.,v)*(1.-smoothstep(591.,770.,v));
  float rearJaw=1.-smoothstep(34.,206.,x);
  // Pull the occipital pole forward, then bring volume back under the
  // occiput instead of merely scaling the head along one axis.
  float dx=vault.x*back*(1.-.075*occiput);
  dx-=bridge*(rim.x*nose+rim.y*lips+lowerFace.w*jaw);
  dx-=vault.x*.185*smoothstep(55.,239.,x)*(1.-smoothstep(381.,573.,v));
  dx-=vault.x*.13*smoothstep(65.,213.,x)*smoothstep(459.,579.,v);
  dx-=vault.x*.067*smoothstep(69.,177.,u)*arch;
  float dv=vault.w*(1.-smoothstep(103.,348.,v));
  dv+=vault.z*back*occiput;
  dv+=rim.z*mandible*rearJaw;
  dv-=lowerFace.z*smoothstep(467.,734.,v);
  float broad=vault.y*(1.-fore)*(.56+.44*smoothstep(99.,223.,u));
  broad+=lowerFace.x*arch*smoothstep(32.,188.,u);
  broad+=lowerFace.y*lower;
  vec3 d=vec3(dx,q.y*broad,-dv);
  return world+worldPortrait*(d*cover);
}
`,qm={brow:"PORTRAIT_BROW",lid:"LASH_TOP",lower:"LASH_BOTTOM",crease:"LID_FOLD",smile:"MOUTH",lipGlow:"LIP_INK",bowLip:"LIP_INK"};function Z_(i,e,t,n,s){let r=n==="brow",a=i.vertexShader;if(!(i.defines.AURICLE||i.defines.NAPE))if(a.includes("pigment=color.rgb;"))t&&(i.defines.SILK_FACE=1),i.name.startsWith("Ink · cinnamon")&&(i.defines.NOSE_LINE=1),qm[n]&&(i.defines[qm[n]]=1),(n==="lid"||n==="lower")&&i.name.startsWith("Lid ink")&&(i.defines.INK_EDGE=1),(n==="lid"||n==="lower")&&i.name.startsWith("Micro hair")&&(i.defines.SILK_LASH=1),a=Gm+a.replace("vec3 world=(modelMatrix*vec4(position,1.)).xyz;",`
      vec3 world=(modelMatrix*vec4(position,1.)).xyz;
      #ifdef PORTRAIT_BROW
        if(tailored>.5)p.z=455.-(localPortrait*vec4(world,1.)).z;
      #endif
      vec3 sculpted=eyeOrLip(p,uv);
      float correctedDepth=sculpted.x-p.x;
      world+=worldPortrait*((sculpted-p)*vec3(1.,1.,-1.));
      p=sculpted;
      float mount=seatWeight(p);
      vec3 anchor=world+worldPortrait*vec3(1550.-p.x,sign(p.y)*109.6-p.y,p.z-462.);`),a=a.replace("float angle=abs(dot(lateral,axis));","if(tailored<.5){ float angle=abs(dot(lateral,axis));").replace("pigment=color.rgb;","} pigment=color.rgb;"),a=a.replace("float bridge=-31.",`
      if(anatomyOn>.5){
        float fit=29.*bell((v-449.)/46.);
        socket-=fit*smoothstep(12.,92.,u)*(1.-smoothstep(162.,207.,u));
      }
      float bridge=-31.`).replace("float chin=-12.",`
      if(anatomyOn>.5)smile*=.184;
      float chin=-12.`),a=a.replace(`#ifdef MALAR
        // Only`,`offset*=1.-mount;
      #ifdef MALAR
        // Only`),(n==="lid"||n==="lower")&&(a=a.replace("world+=forward*(offset*.000526*.774);",`
      float depth=lashHeight();
      float otherSide=smoothstep(.425,.833,-sign(p.y)*dot(lateral,axis));
      float seat=max(.0,depth-.54)*.57;
      offset-=anatomyOn*otherSide*seat;
      world+=forward*(offset*.000526*.774);`)),r&&(a=a.replace("world+=forward*(offset*.000526*.774);",`
      float farSide = -sign(p.y)*dot(lateral,axis);
      // At grazing angles the brow ribbon has to sit against the brow bone.
      float seat=smoothstep(.16,.56,farSide)*(4.35+6.1*smoothstep(.82,.951,farSide));
      if(vault.x>0.)offset-=seat;
      world+=forward*(offset*.000526*.774);`)),t&&(a=a.replace("offset=mix(offset,turn*malar.x,blend);",`
        if(anatomyOn>.5)blend*=smoothstep(.969,1.29,orbitRadius(u,v));
        float foundation=rim.w*smoothstep(489.,567.,v)*smoothstep(43.,136.,u);
        turn=mix(turn,1.,foundation);
        if(anatomyOn>.5){
          float cap=smoothstep(655.,714.,v+12.5*(1.-openSmile));
          turn=mix(turn,1.,cap);
          blend=mix(blend,1.,cap);
        }
        offset=mix(offset,turn*(malar.x-correctedDepth),blend);`)),a=a.replace("pigment=color.rgb;","world=mix(reshape(world),world+(reshape(anchor)-anchor),mount); pigment=color.rgb;"),i.defines.HONEY_LENS&&(a=a.replace("pigment=color.rgb;","pigment=vec3(uv,-sign(p.y)*dot(lateral,eye));")),i.defines.LID_VOLUME&&(a=a.replace("pigment=color.rgb;","pigment=vec3(sin(uv.x),uv.y,0.);"));else if(a.includes("worldP=world.xyz;"))i.defines.LONG===0&&(i.defines.TEMPLE_LOCK=1),a=a.replace("worldP=world.xyz;","world.xyz=reshape(world.xyz); worldP=world.xyz;");else if(a.includes("P = world.xyz;"))n==="head"&&/^(Filaments · ginger silk|Kumquat · spun copper|Copper roots)/.test(s)&&(i.defines.TEMPLE_LOCK=1),a=a.replace("P = world.xyz;","world.xyz=reshape(world.xyz); P = world.xyz;");else throw Error("未识别的头部材质 "+i.name);t&&(i.fragmentShader=`uniform float anatomyOn;
`+i.fragmentShader.replace("vec3(.202,.312,.31)*dotAt","vec3(.202,.312,.31)*(1.-.93*profile*anatomyOn)*dotAt")),(n==="drop"||n==="head"&&/^(Brass hardware|Brass piping|Eyes • highlight)/.test(i.name))&&(a=`uniform float tailored;
`+a.replace("world.xyz=reshape(world.xyz);",`
      vec3 pin=(localPortrait*world).xyz;
      world.xyz=reshape(world.xyz+worldPortrait*mix(vec3(0.,sign(pin.y)*13.5,2.5),vec3(-13.4,sign(pin.y)*12.8,12.5),revised)*tailored);`)),Object.assign(i.uniforms,e),i.vertexShader=J_+a,i.needsUpdate=!0}function Xm(i,e,t){let n=new ye().fromArray(e.portrait).multiply(new ye().makeScale(526e-6,526e-6,526e-6)),s={vault:{value:new qe},lowerFace:{value:new qe},rim:{value:new qe}},r=i.getObjectByName("head"),a=r.getObjectByName("jaw").children.find(w=>w.material?.name.startsWith("Silk skin")),o=a.material.uniforms.air,l=i.getObjectByName("body"),c={value:new ye},h=[{ovalHead:_m,extensions:Cm}];t&&h.push(t);let u=h.map(w=>{let E=w.ovalHead(a,n),b=w.extensions(n,o,c);return{atlas:E,oval:a.geometry.attributes.oval,parts:b}});s.supportAtlas={value:u[0].atlas},s.tailored={value:1},s.revised={value:1};let d=Wm(r,a,n);for(let w of r.children)w.isMesh&&/^(Ear ·|Apricot porcelain)/.test(w.material.name)&&(w.visible=!1);l.children.find(w=>w.material.name==="Apricot porcelain").visible=!1;let f=u.flatMap(w=>w.parts);r.add(...f),s.anatomyOn={value:1},s.lidPose=d.eye.uniforms.shut,s.openSmile=a.material.uniforms.smile,s.lookPoint=d.eye.uniforms.gaze;function g(w,E){let b=u[w?1:0];s.revised.value=w?0:1,s.supportAtlas.value=b.atlas,a.geometry.setAttribute("oval",b.oval);for(let A of u){let[R,F,P]=A.parts;R.visible=F.visible=A===b,P.visible=A===b&&E}}let v=Y_;s.vault.value.fromArray(v.vault),s.lowerFace.value.fromArray(v.face),s.rim.value.fromArray(v.edges),d.set(!0),g(!1,!0);let m=new Set,p=[];for(let w of["head","locks","ribbons"]){let E=i.getObjectByName(w),b=new ye,A=new ye,R=new ze,F={...s,worldPortrait:{value:R},localPortrait:{value:A}};p.push(()=>{b.multiplyMatrices(E.matrixWorld,n),A.copy(b).invert(),R.setFromMatrix4(b)}),E.traverse(P=>{if(P.isMesh)for(let N of[P.material,P.portraitDepth])!N||m.has(N)||(m.add(N),Z_(N,F,P===a,P.userData.rig,P.material.name))})}let y=zm(i),M=l.children.filter(w=>/^(Apricot porcelain · hands|Rose opal · nails)$/.test(w.material.name)),x=["head","locks","ribbons"].map(w=>i.getObjectByName(w));function _(){if(y(s.revised.value),s.revised.value)for(let w of x)w.position.y+=.0088}return{skin:a,eyes:d,head:r,contour:f,hands:M,uniforms:s,recipe:g,seat:_,update(){for(let w of p)w();c.value.makeTranslation(l.userData.collar).multiply(n).premultiply(l.matrixWorld)}}}function jm(i,e){let t=new Map,n=i.head.getObjectByName("smile").children,s=[i.skin,...i.eyes.parts,...n,...i.contour,...i.hands],r=s.map(a=>{let o=a.material;if(!t.has(o)){let c=i.hands.includes(a),h=o.name.startsWith("Rose opal")?.887:o.defines.GLOBE?1.055:o.defines.HONEY_LENS?.79:o.defines.MOUTH?.53:1,u=new Xe({name:"Porcelain · "+o.name,side:ot,vertexColors:!0,uniforms:{...o.uniforms,albedo:{value:h}},defines:{...o.defines},vertexShader:c?`
          varying vec3 bisque;
          varying vec3 pigment;
          void main(){
            pigment=vec3(0.);
            bisque=(modelViewMatrix*vec4(position,1.)).xyz;
            gl_Position=projectionMatrix*vec4(bisque,1.);
          }`:`varying vec3 bisque;
`+o.vertexShader.replace("gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);","bisque=(viewMatrix*vec4(world,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);"),fragmentShader:` varying vec3 bisque;
        uniform float albedo;
        varying vec3 pigment;
        void main(){
          #ifdef HONEY_LENS
            if(length(pigment.xy)>1.008)discard;
          #endif
          vec3 n=normalize(cross(dFdx(bisque),dFdy(bisque)));
          float a=dot(n,normalize(vec3(-.52,.73,.61)));
          float b=dot(n,normalize(vec3(1.,.23,.23)));
          float r=pow(max(0.,1.-abs(n.z)),2.);
          vec3 c=mix(vec3(.15,.23,.265),vec3(.972,.877,.739),smoothstep(-.86,1.16,a));
          c+=vec3(.096,.088,.081)*max(b,0.)+vec3(.17,.156,.14)*r;
          gl_FragColor=vec4(c*albedo,1.);
          #include <colorspace_fragment>
        }`});t.set(o,u)}let l=new it(a.geometry,t.get(o));return l.frustumCulled=!1,l.matrixAutoUpdate=!1,e.add(l),l});return a=>{for(let o=0;o<r.length;o++){let l=r[o],c=s[o];l.geometry=c.geometry,l.visible=a===i.hands.includes(c)&&c.visible&&(!c.material.defines.MOUTH||i.uniforms.anatomyOn.value>0),l.matrix.copy(c.matrixWorld),l.matrixWorldNeedsUpdate=!0}}}var wu=i=>Math.round(i*1e5)/100,$_=new Xe({side:ot,vertexShader:`varying vec3 N;
    void main() {
      N=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec3 N;
    void main(){
      vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
      float key=dot(n,normalize(vec3(-.73,.83,.54)));
      float fill=dot(n,normalize(vec3(.88,.15,.35)));
      float edge=1.-clamp(n.z,0.,1.);
      vec3 light=mix(vec3(.115,.183,.206),vec3(.995,.948,.837),smoothstep(-.63,1.21,key));
      light+=vec3(.085,.087,.094)*max(fill,0.)+vec3(.17,.151,.133)*edge*edge;
      gl_FragColor=vec4(light,1.);
      #include <colorspace_fragment>
    }`});function Q_(i,e,t){let n=t==="ds",s=i.getObjectByName(n?"dsHead":"head"),r=new ye().fromArray(n?e.passenger:e.portrait).premultiply(s.matrixWorld),a=[0,1,2].map(b=>new C().setFromMatrixColumn(r,b).normalize()),o=new ye().makeBasis(...a).copyPosition(r);if(Math.abs(1-o.determinant())>1e-6)throw Error(t+" 的头部坐标轴不正交");let c=(n?s:s.getObjectByName("jaw")).children.find(b=>b.isMesh&&b.material.name.startsWith("Silk skin")),h=o.clone().invert().multiply(c.matrixWorld),u=new C,d=new jt,f=c.geometry.attributes.position;for(let b=0;b<f.count;b++)d.expandByPoint(u.fromBufferAttribute(f,b).applyMatrix4(h));let g=d.getCenter(new C).applyMatrix4(o),v=d.getSize(new C),[m,p,y]=a,M=m.clone().negate(),x=p.clone().negate(),_=y.clone().negate(),w={front:[m,y],back:[M,y],"side-left":[p,y],"side-right":[x,y],top:[y,M],bottom:[_,m]},E={material:c.material.name,vertices:f.count,triangles:c.geometry.index.count/3,depth:wu(v.x),width:wu(v.y),height:wu(v.z),center:g.toArray(),basis:a.map(b=>b.toArray())};return{center:g,directions:w,skin:c,stats:E}}var Mu=5.4;function Km(i,e,t,n,s,r){let a=new vn(-1,1,1,-1,.5,11),o=ya(i,e,a,{getDistance:()=>Mu},r),l=new Hi;i.getClearAlpha()&&(l.background=new Ue(15921129));let c=new ye,h=new ye,u=new C,d=new Hi;d.background=l.background;let f=jm(t.fitting,d),g,v,m,p,y;function M(_,w,E){let{actor:b,rider:A,seconds:R}=_,F={shell:.352,form:.352,hair:.58,flow:b==="ds"?1.02:3.55}[w];if(!F)throw Error("未知头部图层 "+w);p=w,y=b==="claude",t.isolate(A,w==="shell"||w==="form"),y&&t.fitting.recipe(!1,!1);let P=t.step(R,"figure"),N=b==="ds"?["dsHead"]:["head","locks","ribbons"];for(let U of P.children)U.visible=U.visible&&N.includes(U.name);if(P.updateMatrixWorld(!0),v=Q_(P,s,b),g=P.getObjectByName(A),!Object.hasOwn(v.directions,E))throw Error("未知头部方向 "+E);let[I,D]=v.directions[E],k=new C().crossVectors(D,I);return c.makeBasis(k,D,I).setPosition(v.center).premultiply(g.matrixWorld.clone().invert()),l.clear(),m=new it(v.skin.geometry,$_),m.matrixAutoUpdate=!1,m.frustumCulled=!1,l.add(m),{eye:[0,0,Mu],aim:[0,0,0],height:F,width:F,stats:v.stats}}function x(_,w,E,b,A,R){return _.updateMatrixWorld(!0),h.multiplyMatrices(g.matrixWorld,c),u.copy(b).applyMatrix4(h),a.position.copy(E).sub(b).transformDirection(h).multiplyScalar(Mu).add(u),a.up.set(0,1,0).transformDirection(h),a.lookAt(u),a.left=-(a.right=A*R/2),a.bottom=-(a.top=A/2),a.updateProjectionMatrix(),a.updateMatrixWorld(),p==="shell"&&y?(f(!1),i.render(d,a)):p==="shell"?(m.matrix.copy(v.skin.matrixWorld),m.matrixWorldNeedsUpdate=!0,i.render(l,a)):(n("figure",a,u,w,_,t.boats.hulls,!0),o("figure")),a}return{select:M,draw:x}}var e2=location.protocol==="file:"?"*":location.origin;function di(i,e={}){parent.postMessage({postcard:i,...e},e2)}function Ym(i){addEventListener("message",e=>{e.source!==parent||e.origin!==location.origin||e.data?.postcard!=="status"||(i.dataset.state==="error"?di("error",{message:i.firstElementChild.textContent}):window.lakeRide?di("ready"):di("loading",{message:i.textContent}))}),di("loading"),new MutationObserver(()=>{i.dataset.state==="error"?di("error",{message:i.firstElementChild.textContent}):i.hidden||di("loading",{message:i.textContent})}).observe(i,{childList:!0})}function Jm(i,e,t,n){let s=ct.smootherstep(i,148.2,149.55)*(1-ct.smootherstep(i,154.85,157)),r=ct.smootherstep(i,149.05,155.77),a=(o,l)=>ct.lerp(o,l,s);return t.set(a(e.eye[0],-.393+.476*r),a(e.eye[1],1.253+.042*r),a(e.eye[2],2.583-.29*r)),n.set(a(e.aim[0],-.808+.023*r),a(e.aim[1],1.082+.04*r),a(e.aim[2],.016)),a(e.height,.718-.096*r)}function Zm({action:i,toggleInterface:e,fit:t,reveal:n}){let s=window.lakeRide,r=i("sound"),a=i("fullscreen"),o=!1,l=!0,c=!1;a.hidden=!1,a.setAttribute("aria-pressed","true"),a.setAttribute("aria-label","返回小窗"),a.title="返回小窗（Esc）",a.onclick=()=>di("exit"),document.addEventListener("keydown",f=>{f.key==="Escape"&&c&&di("exit")});let h=!1;function u(){h&&(c||s.time>=157)&&(h=!1,c||t(!1)),di("position",{seconds:Math.floor(s.time%s.lapSeconds),playing:o?s.playing:l,audible:r.getAttribute("aria-pressed")==="true"})}let d=new MutationObserver(u);d.observe(document.getElementById("position"),{childList:!0}),d.observe(i("play"),{attributes:!0,attributeFilter:["class"]}),d.observe(r,{attributes:!0,attributeFilter:["aria-pressed"]}),addEventListener("message",f=>{if(f.source!==parent||f.origin!==location.origin&&!(location.protocol==="file:"&&f.origin==="null"))return;let g=f.data;switch(g?.postcard){case"display":{let v=!c&&g.expanded;c!==g.expanded&&(c=g.expanded,document.body.classList.remove("arriving"),document.body.classList.toggle("embedded",!c),document.body.classList.contains("ui-hidden")===c&&e(),t(c,h)),o&&!g.visible?(l=s.playing,s.pause()):g.visible&&(v||!o&&l)&&s.play(),o=g.visible;break}case"reveal":c&&Number.isFinite(g.progress)&&(document.body.classList.toggle("arriving",g.progress<.75),n(ct.clamp(g.progress,0,1)));return;case"season":if(!Number.isFinite(g.seconds)||g.seconds<0||g.seconds>=s.lapSeconds)return;h=g.rice===!0,s.seek(g.seconds,h?"passenger":"ride"),h&&(o&&!s.playing&&s.play(),l=!0);break;case"play":o?i("play").click():l=!l;break;case"sound":r.click();break;default:return}u()}),di("ready")}var Rn=document.getElementById("scene"),Tu=document.getElementById("poster"),Zn=document.getElementById("status"),_r=document.getElementById("locate"),Ru=document.getElementById("study"),Jn=document.getElementById("pose"),Ii=document.getElementById("axes"),Su=document.getElementById("head-layer"),Au=Array.from(Ii.querySelectorAll("button")),Qm=document.getElementById("bank"),Eu=document.getElementById("region"),zc=Array.from(document.querySelectorAll("button")),eg=zc.filter(i=>i.dataset.view),ns=i=>document.querySelector('[data-action="'+i+'"]'),Zt=new URLSearchParams(location.search),Mr=window!==parent&&Zt.get("card")==="1",t2=matchMedia("(prefers-reduced-motion: reduce)"),wr={ride:{eye:[.932,.994,4.766],aim:[-.134,.862,0],height:1.9,width:2.901},front:{eye:[4.28,1.491,2.877],aim:[-.149,1.166,.018],height:1.218,width:1.399},passenger:{eye:[-.322,1.236,2.734],aim:[-.814,.967,.014],height:.937,width:.952},face:{eye:[1.853,1.538,.809],aim:[-.01,1.509,.002],height:.441,width:.512},basket:{eye:[1.455,1.36,1.91],aim:[.513,.902,.028],height:.606,width:.765},figure:{eye:[1.395,1.22,5.27],aim:[-.176,.851,0],height:1.899,width:2.605},water:{eye:[0,.02,-3.24],aim:[-.22,-.38,-5.41],height:1.48,width:1.86},town:{eye:[40,12,-293],aim:[24,20,-465],height:78,width:126},lake:{eye:[163,617,536],aim:[0,0,-208],height:540,width:714}},n2={ride:{eye:[3.36,1.306,2.516],aim:[-.102,.892,.041],height:2.016,width:1.785},figure:{eye:[3.37,1.64,4.55],aim:[-.07,.94,0],height:2.04,width:1.955},front:{eye:[4.481,1.526,2.81],aim:[-.189,1.022,.031],height:1.765,width:1.479},passenger:{eye:[-.056,1.231,2.637],aim:[-.799,.966,.031],height:.938,width:.867},face:{eye:[2.07,1.516,.907],aim:[-.031,1.507,.005],height:.606,width:.448},basket:{eye:[1.36,1.29,2.06],aim:[.52,.89,.032],height:.649,width:.671},water:{eye:[-.28,.33,-3.37],aim:[-.42,-.48,-4.06],height:1.24,width:.72},town:{eye:[37,12,-289],aim:[23,20,-465],height:88,width:68},lake:{eye:[718,766,8],aim:[0,0,-208],height:680,width:460}},tg=(i,e,t)=>{i.setAttribute("aria-pressed",String(e)),i.title=t,i.setAttribute("aria-label",t)},$m;function ng(i){Zn.dataset.state!=="error"&&(clearTimeout($m),Zn.textContent=i,Zn.hidden=!1,$m=setTimeout(()=>{Zn.dataset.state||(Zn.hidden=!0)},3e3))}function Bc(){let i=document.body.classList.toggle("ui-hidden");tg(ns("hide"),i,i?"显示控件":"隐藏控件")}function ig(i){Tu.hidden=!1,Zn.dataset.state="error",document.getElementById("progress").disabled=!0,_r.hidden=!0,Ii.hidden=Ru.hidden=Qm.hidden=!0,Zn.hidden=!1;let e=document.createElement("span");e.textContent=i;let t=document.createElement("button");t.textContent="重试",t.onclick=()=>location.reload(),Zn.replaceChildren(e,t),zc.forEach(n=>n.disabled=!0)}function i2(i,e,t,n){if(typeof i=="string"){if(Object.hasOwn(En,i))return e("figure",i);if(i.includes(":")){let l=bm(i);return e("figure",l.preset,pu(t,n,l))}if(Object.hasOwn(It,i))return e(It[i].view,"",It[i]);if(!Object.hasOwn(wr,i))throw new Error("未知镜头 "+i);return e(i)}let{eye:s,aim:r,height:a,view:o}=i;if(!Object.hasOwn(wr,o)||![s,r].every(l=>Array.isArray(l)&&l.length===3&&l.every(Number.isFinite))||!Number.isFinite(a)||a<=0||s.every((l,c)=>l===r[c]))throw new Error("镜头参数不完整");e(o,"",{custom:!0,eye:[...s],aim:[...r],height:a})}function Oc(i){window.lakeRide.pause(),window.lakeRide.seek(En[i].seconds,i)}function s2(i,e,t,n){let s=a=>{i.position.sub(e.target).multiplyScalar(a).add(e.target),e.update()};for(let a of eg)a.onclick=()=>t(a.dataset.view);if(_r.onclick=()=>t("ride"),ns("in").onclick=()=>s(.82),ns("out").onclick=()=>s(1/.82),ns("reset").onclick=n,ns("hide").onclick=Bc,!Mr){let a=ns("fullscreen");a.hidden=!document.fullscreenEnabled,a.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(o){if(!(o instanceof TypeError))throw o;ng("当前页面未获全屏权限。")}},document.addEventListener("fullscreenchange",()=>{tg(a,!!document.fullscreenElement,document.fullscreenElement?"退出全屏":"全屏")})}let r={0:n,"=":()=>s(.82),"+":()=>s(.82),"-":()=>s(1/.82),h:Bc,ArrowLeft:()=>e.rotateLeft(.14),ArrowRight:()=>e.rotateLeft(-.14),ArrowUp:()=>e.rotateUp(.102),ArrowDown:()=>e.rotateUp(-.102)};window.addEventListener("keydown",a=>{!e.enabled||a.target instanceof HTMLSelectElement||a.target instanceof HTMLInputElement&&a.key!=="h"||a.altKey||a.ctrlKey||a.metaKey||!Object.hasOwn(r,a.key)||(a.preventDefault(),r[a.key](),a.key.startsWith("Arrow")&&e.update())})}async function r2(){zc.forEach(se=>se.disabled=!0);let i=Rn.getContext("webgl2",{antialias:!1,alpha:!1,preserveDrawingBuffer:!1});if(!i)throw new Error("请使用已开启硬件加速、支持 WebGL 2 的浏览器。");let e=new xc({canvas:Rn,context:i});e.debug.onShaderError=(se,he,Fe,Y)=>{throw console.error(se.getShaderInfoLog(Fe),se.getShaderInfoLog(Y),se.getProgramInfoLog(he)),new Error("显卡无法编译场景的光影效果。")};let t=Zt.get("quality")==="high",n=t||Zt.get("quality")!=="balanced"&&matchMedia("(pointer:fine)").matches,s=document.getElementById("alps"),r=s?s.decode().then(()=>{let se=new zt(s);return se.needsUpdate=!0,se}):new ms().loadAsync(tp),[a,o]=await Promise.all([ip(n),r.catch(()=>{throw new Error("无法读取雪山背景。请检查场景图片后重试。")})]);if(Zn.dataset.state==="error"||i.isContextLost())return;let l=new Hi,c=new Ot(24,1,.025,3200),h=c.clone(),u=new wc(c,Rn);u.rotateSpeed=.55,u.zoomSpeed=1.25,u.panSpeed=.65,l.add(a);let d=Xp(e,l,a,o),f=vm(a,{highQuality:n,sculpt:Xm}),g=ya(e,l,h,u,n,a.userData.road),v,m=Zt.get("axis")??"front";Zt.has("layer")&&(Su.value=Zt.get("layer"));let p=new C,y=new C,M=new C,x=1,_=!1;function w(se,he){let Fe=f.step(se,b),Y=b==="water"&&(he||!_);if(_=b==="water",!Ii.hidden){let Se=2*u.getDistance()/c.projectionMatrix.elements[5];v.draw(Fe,se,c.position,u.target,Se,c.aspect);return}if(h.copy(c,!1),Mr&&b==="passenger"&&document.body.classList.contains("embedded")&&!t2.matches){let Se=Jm(se,wr.ride,c.position,u.target);h.fov=360/Math.PI*Math.atan(Se/(2*u.getDistance()))}let j=c.position,re=u.target;if(x<1&&b==="ride"){let Se=wr.ride;j=y.fromArray(Se.eye).lerp(j,x),re=M.fromArray(Se.aim).lerp(re,x);let dt=Se.height*Math.max(1,1.6/c.aspect),Ge=2*u.getDistance()/c.projectionMatrix.elements[5],Ke=dt+(Ge-dt)*x;h.fov=360/Math.PI*Math.atan(Ke/(2*j.distanceTo(re))),h.view.offsetY*=x}let xe=f.frame(b,h,j,re),ie=u.getDistance();h.near=b==="lake"||b==="town"?Math.max(.1,.154*ie):b==="water"?.093:Math.max(.032,Math.min(3,ie*.225)),h.updateProjectionMatrix(),d(b,h,xe,se,Fe,f.boats.hulls,Y),g(b,se),b==="lake"&&(p.copy(Fe.position).project(h),_r.hidden=Math.abs(p.x)>.955||Math.abs(p.y)>.94||Math.abs(p.z)>1,_r.style.left=50+p.x*50+"%",_r.style.top=50-p.y*50+"%")}let E,b="ride",A,R,F;function P(se,he){let Fe=se/he;if(c.aspect=Fe,R.custom){c.clearViewOffset();return}let Y=Math.hypot(...R.eye.map((Se,dt)=>Se-R.aim[dt])),j=!!Jn.value,re=(he>460?103:76)+(se<410?40:0)+(j?he>460?64:38:0)+(!Ii.hidden&&se<=960?48:0),xe=document.body.classList.contains("embedded")?0:Math.min(he*.36,re),ie=Math.max(R.height/(1-xe/he),R.width/Fe);c.fov=360/Math.PI*Math.atan(ie/(2*Y)),c.setViewOffset(se,he,0,xe*(j?.058:.325),se,he)}function N(se,he="",Fe=null){F=Fe,b=se,Jn.value=he,Ru.hidden=b!=="figure",Qm.hidden=!Ru.hidden;let Y=En[he];Ii.hidden=!Y?.actor,Ii.hidden&&f.isolate(Y?.rider,Y?.form),_r.hidden=!0;let j=Math.max(Rn.clientWidth,1),re=Math.max(Rn.clientHeight,1);if(A=j/re<1,Ii.hidden)R=F||(Y?pu(f,a.userData,Y):A?n2[b]:wr[b]);else{v??=Km(e,l,f,d,a.userData,n),R=v.select(Y,Su.value,m);for(let ie of Au)ie.setAttribute("aria-pressed",String(ie.dataset.axis===m))}u.minPolarAngle=.02,u.maxPolarAngle=Math.PI*(b==="lake"?.475:b==="water"?.448:.496),u.minDistance=b==="lake"?18:b==="town"?10:b==="face"||b==="passenger"?.532:b==="water"?.375:1.25,u.maxDistance=b==="lake"?2400:b==="town"?460:b==="face"||b==="passenger"||b==="basket"?8:10,Ii.hidden||(u.minDistance=.31,u.maxDistance=46),u.target.fromArray(R.aim),u.cursor.copy(u.target),u.maxTargetRadius=b==="lake"?462:b==="town"?145:b==="water"?.5:.94,c.position.fromArray(R.eye);let xe=F||he;if(xe){let ie=u.getDistance();u.minPolarAngle=0,u.maxPolarAngle=Math.PI,u.minDistance=Math.min(u.minDistance,ie),u.maxDistance=Math.max(u.maxDistance,ie),R.custom&&(c.fov=360/Math.PI*Math.atan(R.height/(2*ie))),c.lookAt(u.target)}P(j,re),xe||u.update();for(let ie of eg)ie.setAttribute("aria-pressed",String(ie.dataset.view===b));Tu.hidden&&E()}let I=0,D=0;function k(){let se=Rn.clientWidth,he=Rn.clientHeight;if(!se||!he||se===I&&he===D)return;I=se,D=he;let Fe=t?9e6:n?494e4:218e4,Y=Math.min(Math.max(t?2:n?1.56:1.24,devicePixelRatio),2,Math.sqrt(Fe/(se*he)));e.setDrawingBufferSize(se,he,Y),R&&(!R.custom&&se/he<1!==A?N(b,Jn.value,F):(P(se,he),E()))}k();let U=Zt.get("view"),W=Zt.get("pose");if((Zt.has("axis")||Zt.has("layer"))&&!En[W]?.actor)throw Error("请用 pose=claude-axes 或 pose=ds-axes 指定六向角色。");if(W&&!Object.hasOwn(En,W))throw new Error("未知定妆角度 "+W);if(U&&!Object.hasOwn(wr,U))throw new Error("未知镜头 "+U);let z=Zt.get("region");if(z!==null&&(W||Zt.has("t")))throw new Error("四季路段 region 不能与定妆角度 pose 或起始时间 t 同时使用。");let V=z===null?Zt.get("t"):String(Nc(z));if(V!==null&&(!V.trim()||!Number.isFinite(Number(V))||Number(V)<0))throw new Error("起始时间 t 需要填写非负秒数");let J=Zt.get("shot");if(J&&!Object.hasOwn(It,J))throw new Error("未知对照机位 "+J);W?N("figure"):J?N(It[J].view,"",It[J]):N(U||"ride");let ce=se=>i2(se,N,f,a.userData);E=xm(Rn,ns("play"),w,ce,!Mr&&Zt.get("autoplay")!=="0"&&!W,ng),Jn.onchange=()=>Jn.value?Oc(Jn.value):N("figure");for(let se of Au)se.onclick=()=>{m=se.dataset.axis,Oc(Jn.value)};Su.onchange=()=>Oc(Jn.value),Eu.onchange=()=>{window.lakeRide.seek(Nc(Eu.value),b==="town"||b==="lake"?"ride":void 0),Eu.value=""},W?(window.lakeRide.seek(V===null?En[W].seconds:Number(V),W),Zt.get("autoplay")==="1"&&window.lakeRide.play()):Number(V)>0&&window.lakeRide.seek(Number(V)),new ResizeObserver(k).observe(Rn),u.addEventListener("change",()=>{if(!Ii.hidden){let se=c.position.z>u.target.z&&Math.hypot(c.position.x-u.target.x,c.position.y-u.target.y)<1e-6;for(let he of Au)he.setAttribute("aria-pressed",String(se&&he.dataset.axis===m))}E()}),Rn.addEventListener("webglcontextlost",()=>{u.enabled=!1,delete window.lakeRide}),s2(c,u,N,()=>Jn.value&&!F?Oc(Jn.value):N(b,Jn.value,F)),zc.forEach(se=>se.disabled=!1),Tu.hidden=!0,Zn.hidden=!0,Mr&&Zm({action:ns,toggleInterface:Bc,reveal(se){x=se,E()},fit(se,he){x=1,se?he?N("passenger"):(P(Rn.clientWidth,Rn.clientHeight),E()):N("ride")}}),window.dispatchEvent(new Event("lake-ready"))}Rn.addEventListener("webglcontextlost",i=>{i.preventDefault(),ig("浏览器释放了显卡资源，请重新载入作品。")});Mr&&(document.body.classList.add("postcard"),Ym(Zn));(Mr||Zt.get("ui")==="0")&&(document.body.classList.add("embedded"),Bc());document.body.classList.add("ready");r2().catch(i=>{console.error(i),ig(i.message||"三维场景暂时无法显示。请检查场景文件和浏览器设置后重试。")});})();
