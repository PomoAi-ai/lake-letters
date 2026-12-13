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
 */var Ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wu=0,il=1,qu=2;var kr=1,Xu=2,Bs=3,Zn=0,qt=1,Mt=2,$n=0,Gs=1,sl=2,rl=3,al=4,ju=5;var $i=100,Ku=101,Yu=102,Ju=103,Zu=104,$u=200,Qu=201,ed=202,td=203,ol=204,cl=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,cd=212,ld=213,hd=214,Da=0,La=1,Fa=2,Ss=3,Na=4,Ua=5,ka=6,Oa=7,ll=0,ud=1,dd=2,On=0,hl=1,ul=2,dl=3,fl=4,pl=5,ml=6,gl=7,qc="attached",fd="detached",vl=300,Li=301,Qi=302,io=303,so=304,Or=306,hn=1e3,Tn=1001,Ci=1002,dt=1003,ro=1004;var es=1005;var mt=1006,Vs=1007;var Mn=1008;var mn=1009,xl=1010,bl=1011,Fi=1012,ao=1013,zn=1014,Xt=1015,Bn=1016,oo=1017,co=1018,Hs=1020,yl=35902,_l=35899,Ml=1021,Sl=1022,jt=1023,jn=1026,Ni=1027,lo=1028,ho=1029,Ui=1030,uo=1031;var Ws=1033,zr=33776,Br=33777,Gr=33778,Vr=33779,fo=35840,po=35841,mo=35842,go=35843,vo=36196,xo=37492,bo=37496,yo=37488,_o=37489,Hr=37490,Mo=37491,So=37808,wo=37809,Ao=37810,To=37811,Eo=37812,Ro=37813,Co=37814,Po=37815,Io=37816,Do=37817,Lo=37818,Fo=37819,No=37820,Uo=37821,ko=36492,Oo=36494,zo=36495,Bo=36283,Go=36284,Wr=36285,Vo=36286;var Wi=2300,qi=2301,Ca=2302,Xc=2303,jc=2400,Kc=2401,Yc=2402,pd=2500;var wl=0,qr=1,qs=2,md=3200;var Ho=0,gd=1,vi="",_t="srgb",on="srgb-linear",fr="linear",rt="srgb";var Pa=7680;var vd=519,xd=512,bd=513,yd=514,Wo=515,_d=516,Md=517,qo=518,Sd=519,Al=35044,Tl=35048;var El="300 es",Fn=2e3,ws=2001;function Np(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=As("canvas");return i.style.display="block",i}var ru={},Ts=null;function pr(...i){let e="THREE."+i.shift();Ts?Ts("log",e,...i):console.log(e,...i)}function Ad(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=Ad(i);let e="THREE."+i.shift();if(Ts)Ts("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=Ad(i);let e="THREE."+i.shift();if(Ts)Ts("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hi(...i){let e=i.join(" ");e in ru||(ru[e]=!0,Ee(...i))}function Td(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ed={[Da]:La,[Fa]:ka,[Na]:Oa,[Ss]:Ua,[La]:Da,[ka]:Fa,[Oa]:Na,[Ua]:Ss},Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],au=1234567,ur=Math.PI/180,Xi=180/Math.PI;function Nn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Rl(i,e){return(i%e+e)%e}function kp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Op(i,e,t){return i!==e?(t-i)/(e-i):0}function dr(i,e,t){return(1-t)*i+t*e}function zp(i,e,t,n){return dr(i,e,1-Math.exp(-t*n))}function Bp(i,e=1){return e-Math.abs(Rl(i,e*2)-e)}function Gp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wp(i,e){return i+Math.random()*(e-i)}function qp(i){return i*(.5-Math.random())}function Xp(i){i!==void 0&&(au=i);let e=au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jp(i){return i*ur}function Kp(i){return i*Xi}function Yp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $p(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var kt={DEG2RAD:ur,RAD2DEG:Xi,generateUUID:Nn,clamp:He,euclideanModulo:Rl,mapLinear:kp,inverseLerp:Op,lerp:dr,damp:zp,pingpong:Bp,smoothstep:Gp,smootherstep:Vp,randInt:Hp,randFloat:Wp,randFloatSpread:qp,seededRandom:Xp,degToRad:jp,radToDeg:Kp,isPowerOfTwo:Yp,ceilPowerOfTwo:Jp,floorPowerOfTwo:Zp,setQuaternionFromProperEuler:$p,normalize:ct,denormalize:Ln},Se=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],b=r[a+3];if(d!==b||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*b;m<0&&(u=-u,f=-f,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+b*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+b*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xc.copy(this).projectOnVector(e),this.sub(xc)}reflect(e){return this.sub(xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new P,ou=new at,Be=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],b=s[0],m=s[3],p=s[6],x=s[1],_=s[4],v=s[7],M=s[2],w=s[5],E=s[8];return r[0]=a*b+o*x+l*M,r[3]=a*m+o*_+l*w,r[6]=a*p+o*v+l*E,r[1]=c*b+h*x+d*M,r[4]=c*m+h*_+d*w,r[7]=c*p+h*v+d*E,r[2]=u*b+f*x+g*M,r[5]=u*m+f*_+g*w,r[8]=u*p+f*v+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=d*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(e,t)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bc=new Be,cu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let i={enabled:!0,workingColorSpace:on,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[on]:{primaries:e,whitePoint:n,transfer:fr,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var Xe=Qp();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cs===void 0&&(cs=As("canvas")),cs.width=e.width,cs.height=e.height;let s=cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},em=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var tm=0,_c=new P,Vt=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=mt,a=Mn,o=jt,l=mn,c=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Nn(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ee(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ee(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Ci:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Ci:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=vl;Vt.DEFAULT_ANISOTROPY=1;var Ze=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(f+1)/2,M=(p+1)/2,w=(h+u)/4,E=(d+b)/4,y=(g+m)/4;return _>v&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=E/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=y/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=E/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-b)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Vt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends Ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rs=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ye=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,b,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),a=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,b=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,b=c*d;t[0]=u+b*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,b=c*d;t[0]=u-b*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,b=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+b,t[1]=l*d,t[5]=b*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=b-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+b,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nm,e,im)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Mi.crossVectors(n,xn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Mi.crossVectors(n,xn)),Mi.normalize(),sa.crossVectors(xn,Mi),s[0]=Mi.x,s[4]=sa.x,s[8]=xn.x,s[1]=Mi.y,s[5]=sa.y,s[9]=xn.y,s[2]=Mi.z,s[6]=sa.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],_=n[7],v=n[11],M=n[15],w=s[0],E=s[4],y=s[8],T=s[12],R=s[1],N=s[5],L=s[9],U=s[13],I=s[2],D=s[6],F=s[10],G=s[14],Y=s[3],O=s[7],H=s[11],Z=s[15];return r[0]=a*w+o*R+l*I+c*Y,r[4]=a*E+o*N+l*D+c*O,r[8]=a*y+o*L+l*F+c*H,r[12]=a*T+o*U+l*G+c*Z,r[1]=h*w+d*R+u*I+f*Y,r[5]=h*E+d*N+u*D+f*O,r[9]=h*y+d*L+u*F+f*H,r[13]=h*T+d*U+u*G+f*Z,r[2]=g*w+b*R+m*I+p*Y,r[6]=g*E+b*N+m*D+p*O,r[10]=g*y+b*L+m*F+p*H,r[14]=g*T+b*U+m*G+p*Z,r[3]=x*w+_*R+v*I+M*Y,r[7]=x*E+_*N+v*D+M*O,r[11]=x*y+_*L+v*F+M*H,r[15]=x*T+_*U+v*G+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15],x=l*f-c*u,_=o*f-c*d,v=o*u-l*d,M=a*f-c*h,w=a*u-l*h,E=a*d-o*h;return t*(b*x-m*_+p*v)-n*(g*x-m*M+p*w)+s*(g*_-b*M+p*E)-r*(g*v-b*w+m*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=t*o-n*a,_=t*l-s*a,v=t*c-r*a,M=n*l-s*o,w=n*c-r*o,E=s*c-r*l,y=h*b-d*g,T=h*m-u*g,R=h*p-f*g,N=d*m-u*b,L=d*p-f*b,U=u*p-f*m,I=x*U-_*L+v*N+M*R-w*T+E*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=(o*U-l*L+c*N)*D,e[1]=(s*L-n*U-r*N)*D,e[2]=(b*E-m*w+p*M)*D,e[3]=(u*w-d*E-f*M)*D,e[4]=(l*R-a*U-c*T)*D,e[5]=(t*U-s*R+r*T)*D,e[6]=(m*v-g*E-p*_)*D,e[7]=(h*E-u*v+f*_)*D,e[8]=(a*L-o*R+c*y)*D,e[9]=(n*R-t*L-r*y)*D,e[10]=(g*w-b*v+p*x)*D,e[11]=(d*v-h*w-f*x)*D,e[12]=(o*T-a*N-l*y)*D,e[13]=(t*N-n*T+s*y)*D,e[14]=(b*_-g*M-m*x)*D,e[15]=(h*M-d*_+u*x)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,b=a*h,m=a*d,p=o*d,x=l*c,_=l*h,v=l*d,M=n.x,w=n.y,E=n.z;return s[0]=(1-(b+p))*M,s[1]=(f+v)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(u+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+_)*E,s[9]=(m-x)*E,s[10]=(1-(u+b))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/o,d=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,t.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===Fn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ws)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===Fn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===ws)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new P,Pn=new ye,nm=new P(0,0,0),im=new P(1,1,1),Mi=new P,sa=new P,xn=new P,hu=new ye,uu=new at,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uu.setFromEuler(this),this.setFromQuaternion(uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sm=0,du=new P,hs=new at,ii=new ye,ra=new P,ir=new P,rm=new P,am=new at,fu=new P(1,0,0),pu=new P(0,1,0),mu=new P(0,0,1),gu={type:"added"},om={type:"removed"},us={type:"childadded",child:null},Mc={type:"childremoved",child:null},wt=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new kn,n=new at,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Be}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(fu,e)}rotateY(e){return this.rotateOnAxis(pu,e)}rotateZ(e){return this.rotateOnAxis(mu,e)}translateOnAxis(e,t){return du.copy(e).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fu,e)}translateY(e){return this.translateOnAxis(pu,e)}translateZ(e){return this.translateOnAxis(mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(ir,ra,this.up):ii.lookAt(ra,ir,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ii),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gu),us.child=e,this.dispatchEvent(us),us.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(om),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gu),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wt.DEFAULT_UP=new P(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Sc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=Rl(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sc(a,r,e+1/3),this.g=Sc(a,r,e),this.b=Sc(a,r,e-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ee("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ee("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ee("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Xe.workingToColorSpace(Qt.copy(this),e),Math.round(He(Qt.r*255,0,255))*65536+Math.round(He(Qt.g*255,0,255))*256+Math.round(He(Qt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=_t){Xe.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(aa);let n=dr(Si.h,aa.h,t),s=dr(Si.s,aa.s,t),r=dr(Si.l,aa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Fe;Fe.NAMES=Rd;var ji=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new P,si=new P,wc=new P,ri=new P,ds=new P,fs=new P,vu=new P,Ac=new P,Tc=new P,Ec=new P,Rc=new Ze,Cc=new Ze,Pc=new Ze,Ri=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),si.subVectors(n,t),wc.subVectors(e,t);let a=In.dot(In),o=In.dot(si),l=In.dot(wc),c=si.dot(si),h=si.dot(wc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Rc.setScalar(0),Cc.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,n),Pc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Rc,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),si.subVectors(e,t),In.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),si.subVectors(this.a,this.b),In.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),fs.subVectors(r,n),Ac.subVectors(e,n);let l=ds.dot(Ac),c=fs.dot(Ac);if(l<=0&&c<=0)return t.copy(n);Tc.subVectors(e,s);let h=ds.dot(Tc),d=fs.dot(Tc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ds,a);Ec.subVectors(e,r);let f=ds.dot(Ec),g=fs.dot(Ec);if(g>=0&&f<=g)return t.copy(r);let b=f*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(fs,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return vu.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(vu,o);let p=1/(m+b+u);return a=b*p,o=u*p,t.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),ca.subVectors(this.max,sr),ps.subVectors(e.a,sr),ms.subVectors(e.b,sr),gs.subVectors(e.c,sr),wi.subVectors(ms,ps),Ai.subVectors(gs,ms),zi.subVectors(ps,gs);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-zi.z,zi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,zi.z,0,-zi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-zi.y,zi.x,0];return!Ic(t,ps,ms,gs,ca)||(t=[1,0,0,0,1,0,0,0,1],!Ic(t,ps,ms,gs,ca))?!1:(la.crossVectors(wi,Ai),t=[la.x,la.y,la.z],Ic(t,ps,ms,gs,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new P,new P,new P,new P,new P,new P,new P,new P],Dn=new P,oa=new Wt,ps=new P,ms=new P,gs=new P,wi=new P,Ai=new P,zi=new P,sr=new P,ca=new P,la=new P,Bi=new P;function Ic(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bi.fromArray(i,r);let o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Nt=new P,ha=new Se,lm=0,nt=class extends Un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=Xt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var vr=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},hm=new Wt,rr=new P,Dc=new P,en=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(Dc)),this.expandByPoint(rr.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},um=0,An=new ye,Lc=new wt,vs=new P,bn=new Wt,ar=new Wt,Gt=new P,Tt=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Np(e)?xr:vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(bn.min,ar.min),bn.expandByPoint(Gt),Gt.addVectors(bn.max,ar.max),bn.expandByPoint(Gt)):(bn.expandByPoint(ar.min),bn.expandByPoint(ar.max))}bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gt.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Gt.add(vs)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new P,l[y]=new P;let c=new P,h=new P,d=new P,u=new Se,f=new Se,g=new Se,b=new P,m=new P;function p(y,T,R){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,R),u.fromBufferAttribute(r,y),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,R),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(N),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(N),o[y].add(b),o[T].add(b),o[R].add(b),l[y].add(m),l[T].add(m),l[R].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let y=0,T=x.length;y<T;++y){let R=x[y],N=R.start,L=R.count;for(let U=N,I=N+L;U<I;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new P,v=new P,M=new P,w=new P;function E(y){M.fromBufferAttribute(s,y),w.copy(M);let T=o[y];_.copy(T),_.sub(M.multiplyScalar(M.dot(T))).normalize(),v.crossVectors(w,T);let N=v.dot(l[y])<0?-1:1;a.setXYZW(y,_.x,_.y,_.z,N)}for(let y=0,T=x.length;y<T;++y){let R=x[y],N=R.start,L=R.count;for(let U=N,I=N+L;U<I;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new nt(u,h,d)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},rn=new P,Is=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fc=new P,dm=new P,fm=new Be,yn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fc.subVectors(n,t).cross(dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fm.getNormalMatrix(e),s=this.coplanarPoint(Fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pm=0,un=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Gs,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=cl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ee(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ee(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new P,Nc=new P,ua=new P,da=new P,hi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nc.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),da.copy(this.origin).sub(Nc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ua),o=da.dot(this.direction),l=-da.dot(ua),c=da.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nc).addScaledVector(ua,u),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,_=n.z-a.z,v=Math.abs(l),M=Math.abs(c),w=Math.abs(h),E,y,T,R,N,L,U,I,D,F,G,Y;if(v>=M&&v>=w?(T=l,L=d,D=g,Y=p,l>=0?(E=c,y=h,R=u,N=f,U=b,I=m,F=x,G=_):(E=h,y=c,R=f,N=u,U=m,I=b,F=_,G=x)):M>=w?(T=c,L=u,D=b,Y=x,c>=0?(E=h,y=l,R=f,N=d,U=m,I=g,F=_,G=p):(E=l,y=h,R=d,N=f,U=g,I=m,F=p,G=_)):(T=h,L=f,D=m,Y=_,h>=0?(E=l,y=c,R=d,N=u,U=g,I=b,F=p,G=x):(E=c,y=l,R=u,N=d,U=b,I=g,F=x,G=p)),T===0)return null;let O=E/T,H=y/T,Z=1/T,se=R-O*L,fe=N-H*L,De=U-O*D,Ne=I-H*D,ke=F-O*Y,J=G-H*Y,K=ke*Ne-J*De,pe=se*J-fe*ke,Ae=De*fe-Ne*se;if(s){if(K<0||pe<0||Ae<0)return null}else if((K<0||pe<0||Ae<0)&&(K>0||pe>0||Ae>0))return null;let he=K+pe+Ae;if(he===0)return null;let ze=Z*(K*L+pe*D+Ae*Y);return(he>0?ze<0:ze>0)?null:this.at(ze/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xu=new ye,Gi=new hi,fa=new en,bu=new P,pa=new P,ma=new P,ga=new P,Uc=new P,va=new P,yu=new P,xa=new P,lt=class extends wt{constructor(e=new Tt,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Uc.fromBufferAttribute(d,e),a?va.addScaledVector(Uc,h):va.addScaledVector(Uc.sub(t),h))}t.add(va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(fa.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(fa,bu)===null||Gi.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(xu.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(xu),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,M=_;v<M;v+=3){let w=o.getX(v),E=o.getX(v+1),y=o.getX(v+2);s=ba(this,p,e,n,c,h,d,w,E,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=ba(this,a,e,n,c,h,d,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,M=_;v<M;v+=3){let w=v,E=v+1,y=v+2;s=ba(this,p,e,n,c,h,d,w,E,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let x=m,_=m+1,v=m+2;s=ba(this,a,e,n,c,h,d,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function mm(i,e,t,n,s,r,a,o){let l;if(e.side===qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Zn,o),l===null)return null;xa.copy(o),xa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:i}}function ba(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,pa),i.getVertexPosition(l,ma),i.getVertexPosition(c,ga);let h=mm(i,e,t,n,pa,ma,ga,yu);if(h){let d=new P;Ri.getBarycoord(yu,pa,ma,ga,d),s&&(h.uv=Ri.getInterpolatedAttribute(s,o,l,c,d,new Se)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,l,c,d,new Se)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,l,c,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Ri.getNormal(pa,ma,ga,u.normal),h.face=u,h.barycoord=d}return h}var or=new Ze,_u=new Ze,Mu=new Ze,gm=new Ze,Su=new ye,ya=new P,kc=new en,wu=new ye,Oc=new hi,br=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qc,this.bindMatrix=new ye,this.bindMatrixInverse=new ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ya),this.boundingBox.expandByPoint(ya)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new en),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ya),this.boundingSphere.expandByPoint(ya)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kc.copy(this.boundingSphere),kc.applyMatrix4(s),e.ray.intersectsSphere(kc)!==!1&&(wu.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(wu),!(this.boundingBox!==null&&Oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;_u.fromBufferAttribute(s.attributes.skinIndex,e),Mu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(or.copy(t),t.set(0,0,0,0)):(or.set(...t,1),t.set(0,0,0)),or.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Mu.getComponent(r);if(a!==0){let o=_u.getComponent(r);Su.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(gm.copy(or).applyMatrix4(Su),a)}}return t.isVector4&&(t.w=or.w),t.applyMatrix4(this.bindMatrixInverse)}},Ds=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},cn=class extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=dt,h=dt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Au=new ye,vm=new ye,yr=class i{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:vm;Au.multiplyMatrices(o,t[r]),Au.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new cn(t,e,e,jt,Xt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ee("Skeleton: No bone found with UUID:",r),a=new Ds),this.bones.push(a),this.boneInverses.push(new ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},tn=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new ye,Tu=new ye,_a=[],Eu=new Wt,xm=new ye,cr=new lt,lr=new en,Ki=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),Eu.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(Eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),lr.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Tu.multiplyMatrices(n,xs),cr.matrixWorld=Tu,cr.raycast(e,_a);for(let a=0,o=_a.length;a<o;a++){let l=_a[a];l.instanceId=r,l.object=this,t.push(l)}_a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cn(new Float32Array(s*this.count),s,this.count,lo,Xt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vi=new en,bm=new Se(.5,.5),Ma=new P,Kn=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],b=r[9],m=r[10],p=r[11],x=r[12],_=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-a,f-h,p-g,M-x).normalize(),s[1].setComponents(c+a,f+h,p+g,M+x).normalize(),s[2].setComponents(c+o,f+d,p+b,M+_).normalize(),s[3].setComponents(c-o,f-d,p-b,M-_).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,f-u,p-m,M-v).normalize();else if(s[4].setComponents(c-l,f-u,p-m,M-v).normalize(),t===Fn)s[5].setComponents(c+l,f+u,p+m,M+v).normalize();else if(t===ws)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);let t=bm.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ls=class extends un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new P,Va=new P,Ru=new ye,hr=new hi,Sa=new en,zc=new P,Cu=new P,Yi=class extends wt{constructor(e=new Tt,t=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ga.fromBufferAttribute(t,s-1),Va.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Va);e.setAttribute("lineDistance",new It(n,1))}else Ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;Ru.copy(s).invert(),hr.copy(e.ray).applyMatrix4(Ru);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=c){let p=h.getX(b),x=h.getX(b+1),_=wa(this,e,hr,l,p,x,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(f),p=wa(this,e,hr,l,b,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=c){let p=wa(this,e,hr,l,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=wa(this,e,hr,l,g-1,f,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ga.fromBufferAttribute(o,s),Va.fromBufferAttribute(o,r),t.distanceSqToSegment(Ga,Va,zc,Cu)>n)return;zc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zc);if(!(c<e.near||c>e.far))return{distance:c,point:Cu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Pu=new P,Iu=new P,_r=class extends Yi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pu.fromBufferAttribute(t,s),Iu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pu.distanceTo(Iu);e.setAttribute("lineDistance",new It(n,1))}else Ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mr=class extends Yi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fs=class extends un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Du=new ye,Jc=new hi,Aa=new en,Ta=new P,Sr=class extends wt{constructor(e=new Tt,t=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;Du.copy(s).invert(),Jc.copy(e.ray).applyMatrix4(Du);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,b=f;g<b;g++){let m=c.getX(g);Ta.fromBufferAttribute(d,m),Lu(Ta,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,b=f;g<b;g++)Ta.fromBufferAttribute(d,g),Lu(Ta,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lu(i,e,t,n,s,r,a){let o=Jc.distanceSqToPoint(i);if(o<t){let l=new P;Jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wr=class extends Vt{constructor(e=[],t=Li,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var En=class extends Vt{constructor(e,t,n=zn,s,r,a,o=dt,l=dt,c,h=jn,d=1){if(h!==jn&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ha=class extends En{constructor(e,t=zn,n=Li,s,r,a=dt,o=dt,l,c=jn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ar=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ns=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(d,2));function g(b,m,p,x,_,v,M,w,E,y,T){let R=v/E,N=M/y,L=v/2,U=M/2,I=w/2,D=E+1,F=y+1,G=0,Y=0,O=new P;for(let H=0;H<F;H++){let Z=H*N-U;for(let se=0;se<D;se++){let fe=se*R-L;O[b]=fe*x,O[m]=Z*_,O[p]=I,c.push(O.x,O.y,O.z),O[b]=0,O[m]=0,O[p]=w>0?1:-1,h.push(O.x,O.y,O.z),d.push(se/E),d.push(1-H/y),G+=1}}for(let H=0;H<y;H++)for(let Z=0;Z<E;Z++){let se=u+Z+D*H,fe=u+Z+D*(H+1),De=u+(Z+1)+D*(H+1),Ne=u+(Z+1)+D*H;l.push(se,fe,Ne),l.push(fe,De,Ne),Y+=6}o.addGroup(f,Y,T),f+=Y,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new ye;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(He(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(He(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Cl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Fu=new P,Nu=new P,Bc=new Cl,Gc=new Cl,Vc=new Cl,Tr=class extends Wa{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nu.subVectors(s[0],s[1]).add(s[0]),c=Nu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Bc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,b,m),Gc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,b,m),Vc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Gc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Vc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Bc.calc(l),Gc.calc(l),Vc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Er=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let x=p*u-a;for(let _=0;_<c;_++){let v=_*d-r;g.push(v,-x,0),b.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,v=x+c*(p+1),M=x+1+c*(p+1),w=x+1+c*p;f.push(_,v,w),f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(b,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rr=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,f=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,v=a+_*o,M=e*Math.cos(v),w=Math.sqrt(e*e-M*M),E=0;p===0&&a===0?E=.5/t:p===n&&l===Math.PI&&(E=-.5/t);for(let y=0;y<=t;y++){let T=y/t,R=s+T*r;d.x=-w*Math.cos(R),d.y=M,d.z=w*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),m.push(T+E,1-_),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let _=h[p][x+1],v=h[p][x],M=h[p+1][x],w=h[p+1][x+1];(p!==0||a>0)&&f.push(_,v,w),(p!==n-1||l<Math.PI)&&f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(b,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Uu(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=ts(i[t]);for(let s in n)e[s]=n[s]}return e}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ym(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Cd={clone:ts,merge:nn},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qa=class extends Qe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ji=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends Ji{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xa=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ei(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Sm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ku(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function wm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Yn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends Yn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=e,o=2*t-n;break;case Yc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:a=e,l=2*n-t;break;case Yc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-u*m+2*u*b-u*g,x=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,_=(-1-f)*m+(1.5+f)*b+.5*g,v=f*m-f*b;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+x*a[c+M]+_*a[l+M]+v*a[d+M];return r}},Ya=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ja=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Za=class extends Yn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),b=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let b=a[c+g],m=a[l+g],p=f*u+g*2,x=d[p],_=d[p+1],v=e*u+g*2,M=h[v],w=h[v+1],E=Tm(n,t,x,M,s);r[g]=Pd(E,b,_,w,m)}return r}};function Pd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Am(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Tm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Pd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Am(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ei(t,this.TimeBufferType),this.values=Ei(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ei(e.times,Array),values:Ei(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ia(e.settings)&&(n.settings={inTangents:Ei(e.settings.inTangents,Array),outTangents:Ei(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wi:t=this.InterpolantFactoryMethodDiscrete;break;case qi:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case Xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wi;case this.InterpolantFactoryMethodLinear:return qi;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ia(this.settings)&&(Ou(this.settings.inTangents,e),Ou(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Up(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let b=t[d+g];if(b!==t[u+g]||b!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=qi;var ui=class extends fn{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Wi;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Cr.prototype.ValueTypeName="color";var di=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};di.prototype.ValueTypeName="number";var $a=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)at.slerpFlat(r,0,a,c-o,a,c,l);return r}},fi=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends fn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Wi;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Pi.prototype.ValueTypeName="vector";var Pr=class{constructor(e="",t=-1,n=[],s=pd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Rm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Sm(l);l=ku(l,1,h),c=ku(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new di(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Em(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return di;case"vector":case"vector2":case"vector3":case"vector4":return Pi;case"color":return Cr;case"quaternion":return fi;case"bool":case"boolean":return ui;case"string":return pi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Rm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Em(i.type);if(i.times===void 0){let n=[],s=[];wm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ia(i.settings)&&(t.settings={inTangents:Ei(i.settings.inTangents,Float32Array),outTangents:Ei(i.settings.outTangents,Float32Array)}),t}var Xn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Qa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new Qa,Jn=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ci={},Zc=class extends Error{constructor(e,t){super(e),this.response=t}},Us=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Xn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:n,onError:s});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ee("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ci[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,b=0,m=new ReadableStream({start(p){x();function x(){d.read().then(({done:_,value:v})=>{if(_)p.close();else{b+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let w=0,E=h.length;w<E;w++){let y=h[w];y.onProgress&&y.onProgress(M)}p.enqueue(v),x()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Zc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Xn.add(`file:${e}`,c);let h=ci[e];delete ci[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete ci[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var bs=new WeakMap,eo=class extends Jn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Xn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=bs.get(a);d===void 0&&(d=[],bs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=As("img");function l(){h(),t&&t(this);let d=bs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}bs.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Xn.remove(`image:${e}`);let u=bs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Zi=class extends Jn{constructor(e){super(e)}load(e,t,n,s){let r=new Vt,a=new eo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ks=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Hc=new ye,Bu=new P,Gu=new P,Os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kn,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ea=new P,Ra=new at,qn=new P,Ir=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ea,Ra,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ra,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ea,Ra,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ra,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new P,Vu=new Se,Hu=new Se,Ut=class extends Ir{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Vu,Hu),t.subVectors(Hu,Vu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$c=class extends Os{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Xi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Dr=class extends ks{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new $c}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qc=class extends Os{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0}},Lr=class extends ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pn=class extends Ir{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},el=class extends Os{constructor(){super(new pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new el}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},gi=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wc=new WeakMap,Nr=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ee("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ee("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Xn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Wc.has(a)===!0?(s&&s(Wc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Xn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Wc.set(l,c),Xn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Xn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ys=-90,_s=1,to=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(ys,_s,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ys,_s,e,t);r.layers=this.layers,this.add(r);let a=new Ut(ys,_s,e,t);a.layers=this.layers,this.add(a);let o=new Ut(ys,_s,e,t);o.layers=this.layers,this.add(o);let l=new Ut(ys,_s,e,t);l.layers=this.layers,this.add(l);let c=new Ut(ys,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},no=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Il="\\[\\]\\.:\\/",Cm=new RegExp("["+Il+"]","g"),Dl="[^"+Il+"]",Pm="[^"+Il.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",Dl),Dm=/(WCOD+)?/.source.replace("WCOD",Pm),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),Nm=new RegExp("^"+Im+Dm+Lm+Fm+"$"),Um=["material","materials","bones","map"],tl=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(e){let t=Nm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=tl;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qy=new Float32Array(1);var zs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nl=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Ur=class extends Un{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ll(i,e,t,n){let s=km(n);switch(t){case Ml:return i*e;case lo:return i*e/s.components*s.byteLength;case ho:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case uo:return i*e*2/s.components*s.byteLength;case Sl:return i*e*3/s.components*s.byteLength;case jt:return i*e*4/s.components*s.byteLength;case Ws:return i*e*4/s.components*s.byteLength;case zr:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(e,8)/2;case vo:case xo:case yo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case Hr:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ko:case Oo:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bo:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wr:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function km(i){switch(i){case mn:case xl:return{byteLength:1,components:1};case Fi:case bl:case Bn:return{byteLength:2,components:1};case oo:case co:return{byteLength:2,components:4};case zn:case ao:case Xt:return{byteLength:4,components:1};case yl:case _l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zm(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],b=d[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,d[u]=b)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let b=d[f];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Og=`uniform sampler2D dfgLUT;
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
}`,zg=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,Y0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,ov=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,uv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,fv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,xv=`uniform float rotation;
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
}`,bv=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Bm,alphahash_pars_fragment:Gm,alphamap_fragment:Vm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:qm,aomap_fragment:Xm,aomap_pars_fragment:jm,batching_pars_vertex:Km,batching_vertex:Ym,begin_vertex:Jm,beginnormal_vertex:Zm,bsdfs:$m,iridescence_fragment:Qm,bumpmap_pars_fragment:eg,clipping_planes_fragment:tg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:ag,color_pars_vertex:og,color_vertex:cg,common:lg,cube_uv_reflection_fragment:hg,defaultnormal_vertex:ug,displacementmap_pars_vertex:dg,displacementmap_vertex:fg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:vg,envmap_fragment:xg,envmap_common_pars_fragment:bg,envmap_pars_fragment:yg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Dg,envmap_vertex:Mg,fog_vertex:Sg,fog_pars_vertex:wg,fog_fragment:Ag,fog_pars_fragment:Tg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Rg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Pg,lights_pars_begin:Ig,lights_toon_fragment:Lg,lights_toon_pars_fragment:Fg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:kg,lights_physical_pars_fragment:Og,lights_fragment_begin:zg,lights_fragment_maps:Bg,lights_fragment_end:Gg,lightprobes_pars_fragment:Vg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Xg,map_fragment:jg,map_pars_fragment:Kg,map_particle_fragment:Yg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Qg,morphcolor_vertex:e0,morphnormal_vertex:t0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:a0,normal_pars_vertex:o0,normal_vertex:c0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:f0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:v0,dithering_fragment:x0,dithering_pars_fragment:b0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:S0,shadowmap_vertex:w0,shadowmask_pars_fragment:A0,skinbase_vertex:T0,skinning_pars_vertex:E0,skinning_vertex:R0,skinnormal_vertex:C0,specularmap_fragment:P0,specularmap_pars_fragment:I0,tonemapping_fragment:D0,tonemapping_pars_fragment:L0,transmission_fragment:F0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:k0,uv_vertex:O0,worldpos_vertex:z0,background_vert:B0,background_frag:G0,backgroundCube_vert:V0,backgroundCube_frag:H0,cube_vert:W0,cube_frag:q0,depth_vert:X0,depth_frag:j0,distance_vert:K0,distance_frag:Y0,equirect_vert:J0,equirect_frag:Z0,linedashed_vert:$0,linedashed_frag:Q0,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:av,meshnormal_frag:ov,meshphong_vert:cv,meshphong_frag:lv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:dv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:vv,sprite_vert:xv,sprite_frag:bv},de={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ei={basic:{uniforms:nn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:nn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:nn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:nn([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:nn([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Fe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:nn([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:nn([de.points,de.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:nn([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:nn([de.common,de.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:nn([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:nn([de.sprite,de.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:nn([de.common,de.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:nn([de.lights,de.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ei.physical={uniforms:nn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Xo={r:0,b:0,g:0},yv=new ye,ef=new Be;ef.set(-1,0,0,0,1,0,0,0,1);function _v(i,e,t,n,s,r){let a=new Fe(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let v=x.backgroundBlurriness>0;_=e.get(_,v)}return _}function g(x){let _=!1,v=f(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(x,_){let v=f(_);v&&(v.isCubeTexture||v.mapping===Or)?(c===void 0&&(c=new lt(new Ns(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:ts(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ef),c.material.toneMapped=Xe.getTransfer(v.colorSpace)!==rt,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new lt(new Er(2,2),new Qe({name:"BackgroundMaterial",uniforms:ts(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(v.colorSpace)!==rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(Xo,Pl(i)),t.buffers.color.setClear(Xo.r,Xo.g,Xo.b,_,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:b,dispose:p}}function Mv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,L,U,I,D){let F=!1,G=d(N,I,U,L);r!==G&&(r=G,c(r.object)),F=f(N,I,U,D),F&&g(N,I,U,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,v(N,L,U,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,L,U,I){let D=I.wireframe===!0,F=n[L.id];F===void 0&&(F={},n[L.id]=F);let G=N.isInstancedMesh===!0?N.id:0,Y=F[G];Y===void 0&&(Y={},F[G]=Y);let O=Y[U.id];O===void 0&&(O={},Y[U.id]=O);let H=O[D];return H===void 0&&(H=u(l()),O[D]=H),H}function u(N){let L=[],U=[],I=[];for(let D=0;D<t;D++)L[D]=0,U[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,L,U,I){let D=r.attributes,F=L.attributes,G=0,Y=U.getAttributes();for(let O in Y)if(Y[O].location>=0){let Z=D[O],se=F[O];if(se===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),Z===void 0||Z.attribute!==se||se&&Z.data!==se.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function g(N,L,U,I){let D={},F=L.attributes,G=0,Y=U.getAttributes();for(let O in Y)if(Y[O].location>=0){let Z=F[O];Z===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor));let se={};se.attribute=Z,Z&&Z.data&&(se.data=Z.data),D[O]=se,G++}r.attributes=D,r.attributesNum=G,r.index=I}function b(){let N=r.newAttributes;for(let L=0,U=N.length;L<U;L++)N[L]=0}function m(N){p(N,0)}function p(N,L){let U=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;U[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),D[N]!==L&&(i.vertexAttribDivisor(N,L),D[N]=L)}function x(){let N=r.newAttributes,L=r.enabledAttributes;for(let U=0,I=L.length;U<I;U++)L[U]!==N[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function _(N,L,U,I,D,F,G){G===!0?i.vertexAttribIPointer(N,L,U,D,F):i.vertexAttribPointer(N,L,U,I,D,F)}function v(N,L,U,I){b();let D=I.attributes,F=U.getAttributes(),G=L.defaultAttributeValues;for(let Y in F){let O=F[Y];if(O.location>=0){let H=D[Y];if(H===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(H=N.instanceColor)),H!==void 0){let Z=H.normalized,se=H.itemSize,fe=e.get(H);if(fe===void 0)continue;let De=fe.buffer,Ne=fe.type,ke=fe.bytesPerElement,J=Ne===i.INT||Ne===i.UNSIGNED_INT||H.gpuType===ao;if(H.isInterleavedBufferAttribute){let K=H.data,pe=K.stride,Ae=H.offset;if(K.isInstancedInterleavedBuffer){for(let he=0;he<O.locationSize;he++)p(O.location+he,K.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<O.locationSize;he++)m(O.location+he);i.bindBuffer(i.ARRAY_BUFFER,De);for(let he=0;he<O.locationSize;he++)_(O.location+he,se/O.locationSize,Ne,Z,pe*ke,(Ae+se/O.locationSize*he)*ke,J)}else{if(H.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,H.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let K=0;K<O.locationSize;K++)m(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,De);for(let K=0;K<O.locationSize;K++)_(O.location+K,se/O.locationSize,Ne,Z,se*ke,se/O.locationSize*K*ke,J)}}else if(G!==void 0){let Z=G[Y];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(O.location,Z);break;case 3:i.vertexAttrib3fv(O.location,Z);break;case 4:i.vertexAttrib4fv(O.location,Z);break;default:i.vertexAttrib1fv(O.location,Z)}}}}x()}function M(){T();for(let N in n){let L=n[N];for(let U in L){let I=L[U];for(let D in I){let F=I[D];for(let G in F)h(F[G].object),delete F[G];delete I[D]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let L=n[N.id];for(let U in L){let I=L[U];for(let D in I){let F=I[D];for(let G in F)h(F[G].object),delete F[G];delete I[D]}}delete n[N.id]}function E(N){for(let L in n){let U=n[L];for(let I in U){let D=U[I];if(D[N.id]===void 0)continue;let F=D[N.id];for(let G in F)h(F[G].object),delete F[G];delete D[N.id]}}}function y(N){for(let L in n){let U=n[L],I=N.isInstancedMesh===!0?N.id:0,D=U[I];if(D!==void 0){for(let F in D){let G=D[F];for(let Y in G)h(G[Y].object),delete G[Y];delete D[F]}delete U[I],Object.keys(U).length===0&&delete n[L]}}}function T(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function Sv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==jt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let y=E===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==mn&&E!==Xt&&!y&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,maxSamples:M,samples:w}}function Av(i){let e=this,t=null,n=0,s=!1,r=!1,a=new yn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,_=x*4,v=p.clippingState||null;l.value=v,v=h(g,u,_,f);for(let M=0;M!==_;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let p=f+b*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==b;++_,v+=4)a.copy(d[_]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var js=4,Tv=6,Ev=20,Rv=256,Xr=new pn,Dd=new Fe,Fl=null,Nl=0,Ul=0,kl=!1,Cv=new P,ns=new P,Ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Cv}=r;Fl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,Nl,Ul),this._renderer.xr.enabled=kl,e.scissorTest=!1,Xs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mt,minFilter:mt,generateMipmaps:!1,type:Bn,format:jt,colorSpace:on,depthBuffer:!1},s=Ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Pv(r)),this._blurMaterial=Dv(r,e,t),this._ggxMaterial=Iv(r,e,t)}return s}_compileMaterial(e){let t=new lt(new Tt,e);this._renderer.compile(t,Xr)}_sceneToCubeUV(e,t,n,s,r){let l=new Ut(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Dd),d.toneMapping=On,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new lt(new Ns,new _n({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,m=b.material,p=!1,x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,p=!0):(m.color.copy(Dd),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;Xs(s,v*M,_>2?M:0,M,M),d.setRenderTarget(s),p&&d.render(b,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Li||e.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Xs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Xr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,b=this._sizeLods[n],m=3*b*(n>g-js?n-g+js:0),p=4*(this._cubeSize-b);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Xs(r,m,p,3*b,2*b),s.setRenderTarget(r),s.render(o,Xr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Xs(e,m,p,3*b,2*b),s.setRenderTarget(e),s.render(o,Xr)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-js?s-this._lodMax+js:0),u=4*(this._cubeSize-h);Xs(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(l,Xr)}};function Pv(i){let e=[],t=[],n=i,s=i-js+1+Tv;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),b=new Float32Array(f*u*d);for(let p=0;p<d;p++){let x=p%3*2/3-1,_=p>2?0:-1,v=[x,_,0,x+2/3,_,0,x+2/3,_+1,0,x,_,0,x+2/3,_+1,0,x,_+1,0];g.set(v,f*u*p);for(let M=0;M<u;M++){let w=h[M*2]*2-1,E=h[M*2+1]*2-1;p===0?ns.set(1,E,w):p===1?ns.set(-w,1,-E):p===2?ns.set(-w,E,1):p===3?ns.set(-1,E,-w):p===4?ns.set(-w,-1,E):ns.set(w,E,-1),ns.toArray(b,(p*u+M)*f)}}let m=new Tt;m.setAttribute("position",new nt(g,f)),m.setAttribute("outputDirection",new nt(b,f)),t.push(new lt(m,null)),n>js&&n--}return{lodMeshes:t,sizeLods:e}}function Ld(i,e,t){let n=new At(i,e,t);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Iv(i,e,t){return new Qe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Rv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Dv(i,e,t){return new Qe({name:"SphericalGaussianBlur",defines:{SAMPLES:Ev,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Fd(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Nd(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Zo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Yo=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:$n});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===Mn&&(t.minFilter=mt),new to(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Lv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===io||f===so)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let b=new Yo(g.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,g=f===io||f===so,b=f===Li||f===Qi;if(g||b){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ko(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new Ko(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===io?u.mapping=Li:f===so&&(u.mapping=Qi),u}function l(u){let f=0,g=6;for(let b=0;b<g;b++)u[b]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Fv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hi("WebGLRenderer: "+n+" extension not supported."),s}}}function Nv(i,e,t,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,b=0;if(g===void 0)return;if(f!==null){let x=f.array;b=f.version;for(let _=0,v=x.length;_<v;_+=3){let M=x[_+0],w=x[_+1],E=x[_+2];u.push(M,w,w,E,E,M)}}else{let x=g.array;b=g.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let M=_+0,w=_+1,E=_+2;u.push(M,w,w,E,E,M)}}let m=new(g.count>=65535?xr:vr)(u,1);m.version=b;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Uv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let b=0;for(let m=0;m<f;m++)b+=u[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ov(i,e,t){let n=new WeakMap,s=new Ze;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let T=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let v=o.attributes.position.count*_,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*M*4*d),E=new mr(w,v,M,d);E.type=Xt,E.needsUpdate=!0;let y=_*4;for(let R=0;R<d;R++){let N=m[R],L=p[R],U=x[R],I=v*M*4*R;for(let D=0;D<N.count;D++){let F=D*y;f===!0&&(s.fromBufferAttribute(N,D),w[I+F+0]=s.x,w[I+F+1]=s.y,w[I+F+2]=s.z,w[I+F+3]=0),g===!0&&(s.fromBufferAttribute(L,D),w[I+F+4]=s.x,w[I+F+5]=s.y,w[I+F+6]=s.z,w[I+F+7]=0),b===!0&&(s.fromBufferAttribute(U,D),w[I+F+8]=s.x,w[I+F+9]=s.y,w[I+F+10]=s.z,w[I+F+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:E,size:new Se(v,M)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function zv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Bv={[hl]:"LINEAR_TONE_MAPPING",[ul]:"REINHARD_TONE_MAPPING",[dl]:"CINEON_TONE_MAPPING",[fl]:"ACES_FILMIC_TONE_MAPPING",[ml]:"AGX_TONE_MAPPING",[gl]:"NEUTRAL_TONE_MAPPING",[pl]:"CUSTOM_TONE_MAPPING"};function Gv(i,e,t,n,s,r){let a=new At(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Tt;c.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new It([0,2,0,0,2,0],2));let h=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new lt(c,h),u=new pn(-1,1,1,-1,0,1),f=null,g=null,b=!1,m,p=null,x=[],_=!1;this.setSize=function(v,M){a.setSize(v,M),o!==null&&o.setSize(v,M),l!==null&&l.setSize(v,M);for(let w=0;w<x.length;w++){let E=x[w];E.setSize&&E.setSize(v,M)}},this.setEffects=function(v){x=v,_=x.length>0&&x[0].isRenderPass===!0;let M=a.width,w=a.height;x.length>0&&o===null&&(o=new At(M,w,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new At(M,w,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<x.length;E++){let y=x[E];y.setSize&&y.setSize(M,w)}},this.begin=function(v,M){if(b||v.toneMapping===On&&x.length===0)return!1;if(p=M,M!==null){let w=M.width,E=M.height;(a.width!==w||a.height!==E)&&this.setSize(w,E)}return _===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=On,!0},this.hasRenderPass=function(){return _},this.end=function(v,M){v.toneMapping=m,b=!0;let w=a,E=o;for(let y=0;y<x.length;y++){let T=x[y];T.enabled!==!1&&(T.render(v,E,w,M),T.needsSwap!==!1&&(w=E,E=E===o?l:o))}if(f!==v.outputColorSpace||g!==v.toneMapping){f=v.outputColorSpace,g=v.toneMapping,h.defines={},Xe.getTransfer(f)===rt&&(h.defines.SRGB_TRANSFER="");let y=Bv[g];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,v.setRenderTarget(p),v.render(d,u),p=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var tf=new Vt,Bl=new En(1,1),nf=new mr,sf=new Rs,rf=new wr,Ud=[],kd=[],Od=new Float32Array(16),zd=new Float32Array(9),Bd=new Float32Array(4);function Ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $o(i,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Bd.set(n),i.uniformMatrix2fv(this.addr,!1,Bd),zt(t,n)}}function jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),zt(t,n)}}function Kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),zt(t,n)}}function Yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bl.compareFunction=t.isReversedDepthBuffer()?qo:Wo,r=Bl):r=tf,t.setTexture2D(e||r,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sf,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rf,s)}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nf,s)}function ox(i){switch(i){case 5126:return Vv;case 35664:return Hv;case 35665:return Wv;case 35666:return qv;case 35674:return Xv;case 35675:return jv;case 35676:return Kv;case 5124:case 35670:return Yv;case 35667:case 35671:return Jv;case 35668:case 35672:return Zv;case 35669:case 35673:return $v;case 5125:return Qv;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}function cx(i,e){i.uniform1fv(this.addr,e)}function lx(i,e){let t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function hx(i,e){let t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function ux(i,e){let t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function dx(i,e){let t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fx(i,e){let t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function px(i,e){let t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mx(i,e){i.uniform1iv(this.addr,e)}function gx(i,e){i.uniform2iv(this.addr,e)}function vx(i,e){i.uniform3iv(this.addr,e)}function xx(i,e){i.uniform4iv(this.addr,e)}function bx(i,e){i.uniform1uiv(this.addr,e)}function yx(i,e){i.uniform2uiv(this.addr,e)}function _x(i,e){i.uniform3uiv(this.addr,e)}function Mx(i,e){i.uniform4uiv(this.addr,e)}function Sx(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bl:a=tf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function wx(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sf,r[a])}function Ax(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||rf,r[a])}function Tx(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nf,r[a])}function Ex(i){switch(i){case 5126:return cx;case 35664:return lx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return vx;case 35669:case 35673:return xx;case 5125:return bx;case 36294:return yx;case 36295:return _x;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Tx}}var Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}},Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ex(t.type)}},Hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function Gd(i,e){i.seq.push(e),i.map[e.id]=e}function Rx(i,e,t){let n=i.name,s=n.length;for(Ol.lastIndex=0;;){let r=Ol.exec(n),a=Ol.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gd(t,c===void 0?new Gl(o,i,e):new Vl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Hl(o),Gd(t,d)),t=d}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Rx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Vd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cx=37297,Px=0;function Ix(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Hd=new Be;function Dx(i){Xe._getMatrix(Hd,Xe.workingColorSpace,i);let e=`mat3( ${Hd.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case fr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ix(i.getShaderSource(e),o)}else return r}function Lx(i,e){let t=Dx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Fx={[hl]:"Linear",[ul]:"Reinhard",[dl]:"Cineon",[fl]:"ACESFilmic",[ml]:"AgX",[gl]:"Neutral",[pl]:"Custom"};function Nx(i,e){let t=Fx[e];return t===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jo=new P;function Ux(){Xe.getLuminanceCoefficients(jo);let i=jo.x.toFixed(4),e=jo.y.toFixed(4),t=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Ox(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Kr(i){return i!==""}function qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(Bx,Vx)}var Gx=new Map;function Vx(i,e){let t=qe[e];if(t===void 0){let n=Gx.get(e);if(n!==void 0)t=qe[n],Ee('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Wl(t)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(Hx,Wx)}function Wx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qx={[kr]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function Xx(i){return qx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jx={[Li]:"ENVMAP_TYPE_CUBE",[Qi]:"ENVMAP_TYPE_CUBE",[Or]:"ENVMAP_TYPE_CUBE_UV"};function Kx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":jx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Yx={[Qi]:"ENVMAP_MODE_REFRACTION"};function Jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zx={[ll]:"ENVMAP_BLENDING_MULTIPLY",[ud]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function $x(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zx[i.combine]||"ENVMAP_BLENDING_NONE"}function Qx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function eb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Xx(t),c=Kx(t),h=Jx(t),d=$x(t),u=Qx(t),f=kx(t),g=Ox(r),b=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Kr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Kr).join(`
`),p.length>0&&(p+=`
`)):(m=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),p=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?qe.tonemapping_pars_fragment:"",t.toneMapping!==On?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=Wl(a),a=qd(a,t),a=Xd(a,t),o=Wl(o),o=qd(o,t),o=Xd(o,t),a=jd(a),o=jd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+a,v=x+p+o,M=Vd(s,s.VERTEX_SHADER,_),w=Vd(s,s.FRAGMENT_SHADER,v);s.attachShader(b,M),s.attachShader(b,w),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function E(N){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(b)||"",U=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(w)||"",D=L.trim(),F=U.trim(),G=I.trim(),Y=!0,O=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,M,w);else{let H=Wd(s,M,"vertex"),Z=Wd(s,w,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+D+`
`+H+`
`+Z)}else D!==""?Ee("WebGLProgram: Program Info Log:",D):(F===""||G==="")&&(O=!1);O&&(N.diagnostics={runnable:Y,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(M),s.deleteShader(w),y=new Ks(s,b),T=zx(s,b)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(b,Cx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=w,this}var tb=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xl(e),t.set(e,n)),n}},Xl=class{constructor(e){this.id=tb++,this.code=e,this.usedTimes=0}};function nb(i){return i===Ui||i===Hr||i===Wr}function ib(i,e,t,n,s,r){let a=new gr,o=new ql,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function b(y,T,R,N,L,U){let I=N.fog,D=L.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=e.get(y.envMap||F,G),O=Y&&Y.mapping===Or?Y.image.height:null,H=f[y.type];y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&Ee("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=Z!==void 0?Z.length:0,fe=0;D.morphAttributes.position!==void 0&&(fe=1),D.morphAttributes.normal!==void 0&&(fe=2),D.morphAttributes.color!==void 0&&(fe=3);let De,Ne,ke,J;if(H){let vt=ei[H];De=vt.vertexShader,Ne=vt.fragmentShader}else{De=y.vertexShader,Ne=y.fragmentShader;let vt=o.getVertexShaderStage(y),it=o.getFragmentShaderStage(y);o.update(y,vt,it),ke=vt.id,J=it.id}let K=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ae=L.isInstancedMesh===!0,he=L.isBatchedMesh===!0,ze=!!y.map,bt=!!y.matcap,Ge=!!Y,Ye=!!y.aoMap,tt=!!y.lightMap,Oe=!!y.bumpMap&&y.wireframe===!1,gt=!!y.normalMap,Ct=!!y.displacementMap,ln=!!y.emissiveMap,St=!!y.metalnessMap,Lt=!!y.roughnessMap,B=y.anisotropy>0,Jt=y.clearcoat>0,ot=y.dispersion>0,C=y.retroreflectivity>0,S=y.iridescence>0,V=y.sheen>0,X=y.transmission>0,$=B&&!!y.anisotropyMap,ie=Jt&&!!y.clearcoatMap,re=Jt&&!!y.clearcoatNormalMap,Q=Jt&&!!y.clearcoatRoughnessMap,te=S&&!!y.iridescenceMap,ae=S&&!!y.iridescenceThicknessMap,Re=V&&!!y.sheenColorMap,ue=V&&!!y.sheenRoughnessMap,oe=!!y.specularMap,Ce=!!y.specularColorMap,Le=!!y.specularIntensityMap,Ve=X&&!!y.transmissionMap,z=X&&!!y.thicknessMap,ce=!!y.gradientMap,ee=!!y.alphaMap,le=y.alphaTest>0,ve=!!y.alphaHash,ne=!!y.extensions,Pe=On;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let we={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:De,fragmentShader:Ne,defines:y.defines,customVertexShaderID:ke,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:he,batchingColor:he&&L._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&L.instanceColor!==null,instancingMorph:Ae&&L.morphTexture!==null,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ze,matcap:bt,envMap:Ge,envMapMode:Ge&&Y.mapping,envMapCubeUVHeight:O,aoMap:Ye,lightMap:tt,bumpMap:Oe,normalMap:gt,displacementMap:Ct,emissiveMap:ln,normalMapObjectSpace:gt&&y.normalMapType===gd,normalMapTangentSpace:gt&&y.normalMapType===Ho,packedNormalMap:gt&&y.normalMapType===Ho&&nb(y.normalMap.format),metalnessMap:St,roughnessMap:Lt,anisotropy:B,anisotropyMap:$,clearcoat:Jt,clearcoatMap:ie,clearcoatNormalMap:re,clearcoatRoughnessMap:Q,dispersion:ot,retroreflection:C,iridescence:S,iridescenceMap:te,iridescenceThicknessMap:ae,sheen:V,sheenColorMap:Re,sheenRoughnessMap:ue,specularMap:oe,specularColorMap:Ce,specularIntensityMap:Le,transmission:X,transmissionMap:Ve,thicknessMap:z,gradientMap:ce,opaque:y.transparent===!1&&y.blending===Gs&&y.alphaToCoverage===!1,alphaMap:ee,alphaTest:le,alphaHash:ve,combine:y.combine,mapUv:ze&&g(y.map.channel),aoMapUv:Ye&&g(y.aoMap.channel),lightMapUv:tt&&g(y.lightMap.channel),bumpMapUv:Oe&&g(y.bumpMap.channel),normalMapUv:gt&&g(y.normalMap.channel),displacementMapUv:Ct&&g(y.displacementMap.channel),emissiveMapUv:ln&&g(y.emissiveMap.channel),metalnessMapUv:St&&g(y.metalnessMap.channel),roughnessMapUv:Lt&&g(y.roughnessMap.channel),anisotropyMapUv:$&&g(y.anisotropyMap.channel),clearcoatMapUv:ie&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:re&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(y.sheenRoughnessMap.channel),specularMapUv:oe&&g(y.specularMap.channel),specularColorMapUv:Ce&&g(y.specularColorMap.channel),specularIntensityMapUv:Le&&g(y.specularIntensityMap.channel),transmissionMapUv:Ve&&g(y.transmissionMap.channel),thicknessMapUv:z&&g(y.thicknessMap.channel),alphaMapUv:ee&&g(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(gt||B),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(ze||ee),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&gt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:fe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&Xe.getTransfer(y.map.colorSpace)===rt,decodeVideoTextureEmissive:ln&&y.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(y.emissiveMap.colorSpace)===rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Mt,flipSided:y.side===qt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ne&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&y.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function m(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)T.push(R),T.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(p(T,y),x(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function p(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function x(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let T=f[y.type],R;if(T){let N=ei[T];R=Cd.clone(N.uniforms)}else R=y.uniforms;return R}function v(y,T){let R=h.get(T);return R!==void 0?++R.usedTimes:(R=new eb(i,T,y,s),c.push(R),h.set(T,R)),R}function M(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function E(){o.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function sb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,b,m,p){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:p},i[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=g,x.materialVariant=a(u),x.groupOrder=b,x.renderOrder=u.renderOrder,x.z=m,x.group=p),e++,x}function l(u,f,g,b,m,p,x){x.reversedDepth===!0&&(m=-m);let _=o(u,f,g,b,m,p);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(u,f,g,b,m,p){let x=o(u,f,g,b,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||rb),n.length>1&&n.sort(f||Yd),s.length>1&&s.sort(f||Yd)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ab(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Jd,i.set(n,[a])):s>=r.length?(a=new Jd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ob(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Fe};break;case"SpotLight":t={position:new P,direction:new P,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function cb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lb=0;function hb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ub(i){let e=new ob,t=cb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new ye,a=new ye;function o(c){let h=0,d=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,x=0,_=0,v=0,M=0,w=0,E=0,y=0,T=0,R=0;c.sort(hb);for(let L=0,U=c.length;L<U;L++){let I=c[L],D=I.color,F=I.intensity,G=I.distance,Y=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ui?Y=I.shadow.map.texture:Y=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=D.r*F,d+=D.g*F,u+=D.b*F;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],F);R++}else if(I.isSunLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,Z=t.get(I);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=Y;let se=H.getViewportCount();for(let fe=0;fe<se;fe++)n.sunShadowMatrix[b+fe]=H.getMatrix(fe),n.sunShadowCascade[b+fe]=H._cascadeData[fe];b+=se,g++}n.sun[f]=O,f++}else if(I.isDirectionalLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,Z=t.get(I);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=I.shadow.matrix,M++}n.directional[m]=O,m++}else if(I.isSpotLight){let O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(D).multiplyScalar(F),O.distance=G,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[x]=O;let H=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,H.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=H.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=Y,E++}x++}else if(I.isRectAreaLight){let O=e.get(I);O.color.copy(D).multiplyScalar(F),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=O,_++}else if(I.isPointLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let H=I.shadow,Z=t.get(I);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=I.shadow.matrix,w++}n.point[p]=O,p++}else if(I.isHemisphereLight){let O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(F),O.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[v]=O,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==x||N.rectAreaLength!==_||N.hemiLength!==v||N.numSunShadows!==g||N.numDirectionalShadows!==M||N.numPointShadows!==w||N.numSpotShadows!==E||N.numSpotMaps!==y||N.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=_,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+y-T,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=x,N.rectAreaLength=_,N.hemiLength=v,N.numSunShadows=g,N.numDirectionalShadows=M,N.numPointShadows=w,N.numSpotShadows=E,N.numSpotMaps=y,N.numLightProbes=R,n.version=lb++)}function l(c,h){let d=0,u=0,f=0,g=0,b=0,m=0,p=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let v=c[x];if(v.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(v.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let M=n.rectArea[b];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Zd(i){let e=new ub(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function db(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Zd(i),e.set(s,[o])):r>=a.length?(o=new Zd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pb=`uniform sampler2D shadow_pass;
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
}`,mb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],gb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],$d=new ye,jr=new P,zl=new P;function vb(i,e,t){let n=new Kn,s=new Se,r=new Se,a=new Ze,o=new Xa,l=new ja,c={},h=t.maxTextureSize,d={[Zn]:qt,[qt]:Zn,[Mt]:Mt},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:fb,fragmentShader:pb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new lt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let p=this.type;this.render=function(w,E,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Xu&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let T=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),L=i.state;L.setBlending($n),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==this.type;U&&E.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=w.length;I<D;I++){let F=w[I],G=F.shadow;if(G===void 0){Ee("WebGLShadowMap:",F,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Y=G.getFrameExtents();s.multiply(Y),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,G.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=O,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Bs){if(F.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new At(s.x,s.y,{format:Ui,type:Bn,minFilter:mt,magFilter:mt,generateMipmaps:!1}),G.map.texture.name=F.name+".shadowMap",G.map.depthTexture=new En(s.x,s.y,Xt),G.map.depthTexture.name=F.name+".shadowMapDepth",G.map.depthTexture.format=jn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=dt,G.map.depthTexture.magFilter=dt}else F.isPointLight?(G.map=new Yo(s.x),G.map.depthTexture=new Ha(s.x,zn)):(G.map=new At(s.x,s.y),G.map.depthTexture=new En(s.x,s.y,zn)),G.map.depthTexture.name=F.name+".shadowMap",G.map.depthTexture.format=jn,this.type===kr?(G.map.depthTexture.compareFunction=O?qo:Wo,G.map.depthTexture.minFilter=mt,G.map.depthTexture.magFilter=mt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=dt,G.map.depthTexture.magFilter=dt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let H=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();F.isPointLight!==!0&&G.updateMatrices(F,y);for(let Z=0;Z<H;Z++){let se=G.getCamera(Z);if(F.isPointLight){let fe=G.camera,De=G.matrix,Ne=F.distance||fe.far;Ne!==fe.far&&(fe.far=Ne,fe.updateProjectionMatrix()),jr.setFromMatrixPosition(F.matrixWorld),fe.position.copy(jr),zl.copy(fe.position),zl.add(mb[Z]),fe.up.copy(gb[Z]),fe.lookAt(zl),fe.updateMatrixWorld(),De.makeTranslation(-jr.x,-jr.y,-jr.z),$d.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),G._frustum.setFromProjectionMatrix($d,fe.coordinateSystem,fe.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(G.map),i.clear());let fe=G.getViewport(Z);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),L.viewport(a)}n=G.getFrustum(Z),v(E,y,se,F,this.type)}G.isPointLightShadow!==!0&&this.type===Bs&&x(G,y),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,R,N)};function x(w,E){let y=e.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new At(s.x,s.y,{format:Ui,type:Bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,y,u,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,y,f,b,null)}function _(w,E,y,T){let R=null,N=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=R.uuid,U=E.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let D=I[U];D===void 0&&(D=R.clone(),I[U]=D,E.addEventListener("dispose",M)),R=D}if(R.visible=E.visible,R.wireframe=E.wireframe,T===Bs?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:d[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=y}return R}function v(w,E,y,T,R){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Bs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let U=e.update(w),I=w.material;if(Array.isArray(I)){let D=U.groups;for(let F=0,G=D.length;F<G;F++){let Y=D[F],O=I[Y.materialIndex];if(O&&O.visible){let H=_(w,O,T,R);w.onBeforeShadow(i,w,E,y,U,H,Y),i.renderBufferDirect(y,null,U,H,w,Y),w.onAfterShadow(i,w,E,y,U,H,Y)}}}else if(I.visible){let D=_(w,I,T,R);w.onBeforeShadow(i,w,E,y,U,D,null),i.renderBufferDirect(y,null,U,D,w,null),w.onAfterShadow(i,w,E,y,U,D,null)}}let L=w.children;for(let U=0,I=L.length;U<I;U++)v(L[U],E,y,T,R)}function M(w){w.target.removeEventListener("dispose",M);for(let y in c){let T=c[y],R=w.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function xb(i,e){function t(){let z=!1,ce=new Ze,ee=null,le=new Ze(0,0,0,0);return{setMask:function(ve){ee!==ve&&!z&&(i.colorMask(ve,ve,ve,ve),ee=ve)},setLocked:function(ve){z=ve},setClear:function(ve,ne,Pe,we,vt){vt===!0&&(ve*=we,ne*=we,Pe*=we),ce.set(ve,ne,Pe,we),le.equals(ce)===!1&&(i.clearColor(ve,ne,Pe,we),le.copy(ce))},reset:function(){z=!1,ee=null,le.set(-1,0,0,0)}}}function n(){let z=!1,ce=!1,ee=null,le=null,ve=null;return{setReversed:function(ne){if(ce!==ne){let Pe=e.get("EXT_clip_control");ne?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ce=ne;let we=ve;ve=null,this.setClear(we)}},getReversed:function(){return ce},setTest:function(ne){ne?K(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(ne){ee!==ne&&!z&&(i.depthMask(ne),ee=ne)},setFunc:function(ne){if(ce&&(ne=Ed[ne]),le!==ne){switch(ne){case Da:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=ne}},setLocked:function(ne){z=ne},setClear:function(ne){ve!==ne&&(ve=ne,ce&&(ne=1-ne),i.clearDepth(ne))},reset:function(){z=!1,ee=null,le=null,ve=null,ce=!1}}}function s(){let z=!1,ce=null,ee=null,le=null,ve=null,ne=null,Pe=null,we=null,vt=null;return{setTest:function(it){z||(it?K(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(it){ce!==it&&!z&&(i.stencilMask(it),ce=it)},setFunc:function(it,Cn,Hn){(ee!==it||le!==Cn||ve!==Hn)&&(i.stencilFunc(it,Cn,Hn),ee=it,le=Cn,ve=Hn)},setOp:function(it,Cn,Hn){(ne!==it||Pe!==Cn||we!==Hn)&&(i.stencilOp(it,Cn,Hn),ne=it,Pe=Cn,we=Hn)},setLocked:function(it){z=it},setClear:function(it){vt!==it&&(i.clearStencil(it),vt=it)},reset:function(){z=!1,ce=null,ee=null,le=null,ve=null,ne=null,Pe=null,we=null,vt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],b=null,m=!1,p=null,x=null,_=null,v=null,M=null,w=null,E=null,y=new Fe(0,0,0),T=0,R=!1,N=null,L=null,U=null,I=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Y=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=Y>=2);let H=null,Z={},se=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),De=new Ze().fromArray(se),Ne=new Ze().fromArray(fe);function ke(z,ce,ee,le){let ve=new Uint8Array(4),ne=i.createTexture();i.bindTexture(z,ne),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ee;Pe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ce+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ne}let J={};J[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Ss),Oe(!1),gt(il),K(i.CULL_FACE),Ye($n);function K(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function pe(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ae(z,ce){return u[z]!==ce?(i.bindFramebuffer(z,ce),u[z]=ce,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ce),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function he(z,ce){let ee=g,le=!1;if(z){ee=f.get(ce),ee===void 0&&(ee=[],f.set(ce,ee));let ve=z.textures;if(ee.length!==ve.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Pe=ve.length;ne<Pe;ne++)ee[ne]=i.COLOR_ATTACHMENT0+ne;ee.length=ve.length,le=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,le=!0);le&&i.drawBuffers(ee)}function ze(z){return b!==z?(i.useProgram(z),b=z,!0):!1}let bt={[$i]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};bt[Ju]=i.MIN,bt[Zu]=i.MAX;let Ge={[$u]:i.ZERO,[Qu]:i.ONE,[ed]:i.SRC_COLOR,[ol]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ye(z,ce,ee,le,ve,ne,Pe,we,vt,it){if(z===$n){m===!0&&(pe(i.BLEND),m=!1);return}if(m===!1&&(K(i.BLEND),m=!0),z!==ju){if(z!==p||it!==R){if((x!==$i||M!==$i)&&(i.blendEquation(i.FUNC_ADD),x=$i,M=$i),it)switch(z){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sl:i.blendFunc(i.ONE,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",z);break}else switch(z){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rl:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case al:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",z);break}_=null,v=null,w=null,E=null,y.set(0,0,0),T=0,p=z,R=it}return}ve=ve||ce,ne=ne||ee,Pe=Pe||le,(ce!==x||ve!==M)&&(i.blendEquationSeparate(bt[ce],bt[ve]),x=ce,M=ve),(ee!==_||le!==v||ne!==w||Pe!==E)&&(i.blendFuncSeparate(Ge[ee],Ge[le],Ge[ne],Ge[Pe]),_=ee,v=le,w=ne,E=Pe),(we.equals(y)===!1||vt!==T)&&(i.blendColor(we.r,we.g,we.b,vt),y.copy(we),T=vt),p=z,R=!1}function tt(z,ce){z.side===Mt?pe(i.CULL_FACE):K(i.CULL_FACE);let ee=z.side===qt;ce&&(ee=!ee),Oe(ee),z.blending===Gs&&z.transparent===!1?Ye($n):Ye(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let le=z.stencilWrite;o.setTest(le),le&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ln(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(z){N!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),N=z)}function gt(z){z!==Wu?(K(i.CULL_FACE),z!==L&&(z===il?i.cullFace(i.BACK):z===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),L=z}function Ct(z){z!==U&&(G&&i.lineWidth(z),U=z)}function ln(z,ce,ee){z?(K(i.POLYGON_OFFSET_FILL),(I!==ce||D!==ee)&&(I=ce,D=ee,a.getReversed()&&(ce=-ce),i.polygonOffset(ce,ee))):pe(i.POLYGON_OFFSET_FILL)}function St(z){z?K(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function Lt(z){z===void 0&&(z=i.TEXTURE0+F-1),H!==z&&(i.activeTexture(z),H=z)}function B(z,ce,ee){ee===void 0&&(H===null?ee=i.TEXTURE0+F-1:ee=H);let le=Z[ee];le===void 0&&(le={type:void 0,texture:void 0},Z[ee]=le),(le.type!==z||le.texture!==ce)&&(H!==ee&&(i.activeTexture(ee),H=ee),i.bindTexture(z,ce||J[z]),le.type=z,le.texture=ce)}function Jt(){let z=Z[H];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function S(){try{i.texSubImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function V(){try{i.texSubImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function ie(){try{i.texStorage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function re(){try{i.texStorage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function Q(){try{i.texImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function te(){try{i.texImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function ae(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function Re(z,ce){d[z]!==ce&&(i.pixelStorei(z,ce),d[z]=ce)}function ue(z){De.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),De.copy(z))}function oe(z){Ne.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ne.copy(z))}function Ce(z,ce){let ee=c.get(ce);ee===void 0&&(ee=new WeakMap,c.set(ce,ee));let le=ee.get(z);le===void 0&&(le=i.getUniformBlockIndex(ce,z.name),ee.set(z,le))}function Le(z,ce){let le=c.get(ce).get(z);l.get(ce)!==le&&(i.uniformBlockBinding(ce,le,z.__bindingPointIndex),l.set(ce,le))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},H=null,Z={},u={},f=new WeakMap,g=[],b=null,m=!1,p=null,x=null,_=null,v=null,M=null,w=null,E=null,y=new Fe(0,0,0),T=0,R=!1,N=null,L=null,U=null,I=null,D=null,De.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:pe,bindFramebuffer:Ae,drawBuffers:he,useProgram:ze,setBlending:Ye,setMaterial:tt,setFlipSided:Oe,setCullFace:gt,setLineWidth:Ct,setPolygonOffset:ln,setScissorTest:St,activeTexture:Lt,bindTexture:B,unbindTexture:Jt,compressedTexImage2D:ot,compressedTexImage3D:C,texImage2D:Q,texImage3D:te,pixelStorei:Re,getParameter:ae,updateUBOMapping:Ce,uniformBlockBinding:Le,texStorage2D:ie,texStorage3D:re,texSubImage2D:S,texSubImage3D:V,compressedTexSubImage2D:X,compressedTexSubImage3D:$,scissor:ue,viewport:oe,reset:Ve}}function bb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(C,S){return g?new OffscreenCanvas(C,S):As("canvas")}function m(C,S,V){let X=1,$=ot(C);if(($.width>V||$.height>V)&&(X=V/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ie=Math.floor(X*$.width),re=Math.floor(X*$.height);u===void 0&&(u=b(ie,re));let Q=S?b(ie,re):u;return Q.width=ie,Q.height=re,Q.getContext("2d").drawImage(C,0,0,ie,re),Ee("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ie+"x"+re+")."),Q}else return"data"in C&&Ee("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function p(C){return C.generateMipmaps}function x(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,S,V,X,$,ie=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let re;X&&(re=e.get("EXT_texture_norm16"),re||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8),V===i.UNSIGNED_SHORT&&re&&(Q=re.R16_EXT),V===i.SHORT&&re&&(Q=re.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),S===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8),V===i.UNSIGNED_SHORT&&re&&(Q=re.RG16_EXT),V===i.SHORT&&re&&(Q=re.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&re&&(Q=re.RGB16_EXT),V===i.SHORT&&re&&(Q=re.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),S===i.RGBA){let te=ie?fr:Xe.getTransfer($);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=te===rt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&re&&(Q=re.RGBA16_EXT),V===i.SHORT&&re&&(Q=re.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function M(C,S){let V;return C?S===null||S===zn||S===Hs?V=i.DEPTH24_STENCIL8:S===Xt?V=i.DEPTH32F_STENCIL8:S===Fi&&(V=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zn||S===Hs?V=i.DEPTH_COMPONENT24:S===Xt?V=i.DEPTH_COMPONENT32F:S===Fi&&(V=i.DEPTH_COMPONENT16),V}function w(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==dt&&C.minFilter!==mt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),T(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&d.delete(S)}function y(C){let S=C.target;S.removeEventListener("dispose",y),N(S)}function T(C){let S=n.get(C);if(S.__webglInit===void 0)return;let V=C.source,X=f.get(V);if(X){let $=X[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&R(C),Object.keys(X).length===0&&f.delete(V)}n.remove(C)}function R(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let V=C.source,X=f.get(V);delete X[S.__cacheKey],a.memory.textures--}function N(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(S.__webglFramebuffer[X]))for(let $=0;$<S.__webglFramebuffer[X].length;$++)i.deleteFramebuffer(S.__webglFramebuffer[X][$]);else i.deleteFramebuffer(S.__webglFramebuffer[X]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[X])}else{if(Array.isArray(S.__webglFramebuffer))for(let X=0;X<S.__webglFramebuffer.length;X++)i.deleteFramebuffer(S.__webglFramebuffer[X]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let X=0;X<S.__webglColorRenderbuffer.length;X++)S.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[X]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=C.textures;for(let X=0,$=V.length;X<$;X++){let ie=n.get(V[X]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(V[X])}n.remove(C)}let L=0;function U(){L=0}function I(){return L}function D(C){L=C}function F(){let C=L;return C>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function G(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Y(C,S){let V=n.get(C);if(C.isVideoTexture&&B(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let X=C.image;if(X===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(V,C,S);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function O(C,S){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){pe(V,C,S);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function H(C,S){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){pe(V,C,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function Z(C,S){let V=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){Ae(V,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let se={[hn]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Ci]:i.MIRRORED_REPEAT},fe={[dt]:i.NEAREST,[ro]:i.NEAREST_MIPMAP_NEAREST,[es]:i.NEAREST_MIPMAP_LINEAR,[mt]:i.LINEAR,[Vs]:i.LINEAR_MIPMAP_NEAREST,[Mn]:i.LINEAR_MIPMAP_LINEAR},De={[xd]:i.NEVER,[Sd]:i.ALWAYS,[bd]:i.LESS,[Wo]:i.LEQUAL,[yd]:i.EQUAL,[qo]:i.GEQUAL,[_d]:i.GREATER,[Md]:i.NOTEQUAL};function Ne(C,S){if(S.type===Xt&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===mt||S.magFilter===Vs||S.magFilter===es||S.magFilter===Mn||S.minFilter===mt||S.minFilter===Vs||S.minFilter===es||S.minFilter===Mn)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,se[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,se[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,se[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,fe[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,fe[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,De[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===dt||S.minFilter!==es&&S.minFilter!==Mn||S.type===Xt&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ke(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let X=S.source,$=f.get(X);$===void 0&&($={},f.set(X,$));let ie=G(S);if(ie!==C.__cacheKey){$[ie]===void 0&&($[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),$[ie].usedTimes++;let re=$[C.__cacheKey];re!==void 0&&($[C.__cacheKey].usedTimes--,re.usedTimes===0&&R(S)),C.__cacheKey=ie,C.__webglTexture=$[ie].texture}return V}function J(C,S,V){return Math.floor(Math.floor(C/V)/S)}function K(C,S,V,X){let ie=C.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,X,S.data);else{ie.sort((Re,ue)=>Re.start-ue.start);let re=0;for(let Re=1;Re<ie.length;Re++){let ue=ie[re],oe=ie[Re],Ce=ue.start+ue.count,Le=J(oe.start,S.width,4),Ve=J(ue.start,S.width,4);oe.start<=Ce+1&&Le===Ve&&J(oe.start+oe.count-1,S.width,4)===Le?ue.count=Math.max(ue.count,oe.start+oe.count-ue.start):(++re,ie[re]=oe)}ie.length=re+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Re=0,ue=ie.length;Re<ue;Re++){let oe=ie[Re],Ce=Math.floor(oe.start/4),Le=Math.ceil(oe.count/4),Ve=Ce%S.width,z=Math.floor(Ce/S.width),ce=Le,ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Ve,z,ce,ee,V,X,S.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function pe(C,S,V){let X=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(X=i.TEXTURE_3D);let $=ke(C,S),ie=S.source;t.bindTexture(X,C.__webglTexture,i.TEXTURE0+V);let re=n.get(ie);if(ie.version!==re.__version||$===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ee=Xe.getPrimaries(Xe.workingColorSpace),le=S.colorSpace===vi?null:Xe.getPrimaries(S.colorSpace),ve=S.colorSpace===vi||ee===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let te=m(S.image,!1,s.maxTextureSize);te=Jt(S,te);let ae=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),ue=v(S.internalFormat,ae,Re,S.normalized,S.colorSpace,S.isVideoTexture);Ne(X,S);let oe,Ce=S.mipmaps,Le=S.isVideoTexture!==!0,Ve=re.__version===void 0||$===!0,z=ie.dataReady,ce=w(S,te);if(S.isDepthTexture)ue=M(S.format===Ni,S.type),Ve&&(Le?t.texStorage2D(i.TEXTURE_2D,1,ue,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ue,te.width,te.height,0,ae,Re,null));else if(S.isDataTexture)if(Ce.length>0){Le&&Ve&&t.texStorage2D(i.TEXTURE_2D,ce,ue,Ce[0].width,Ce[0].height);for(let ee=0,le=Ce.length;ee<le;ee++)oe=Ce[ee],Le?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,oe.width,oe.height,ae,Re,oe.data):t.texImage2D(i.TEXTURE_2D,ee,ue,oe.width,oe.height,0,ae,Re,oe.data);S.generateMipmaps=!1}else Le?(Ve&&t.texStorage2D(i.TEXTURE_2D,ce,ue,te.width,te.height),z&&K(S,te,ae,Re)):t.texImage2D(i.TEXTURE_2D,0,ue,te.width,te.height,0,ae,Re,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Le&&Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,ue,Ce[0].width,Ce[0].height,te.depth);for(let ee=0,le=Ce.length;ee<le;ee++)if(oe=Ce[ee],S.format!==jt)if(ae!==null)if(Le){if(z)if(S.layerUpdates.size>0){let ve=Ll(oe.width,oe.height,S.format,S.type);for(let ne of S.layerUpdates){let Pe=oe.data.subarray(ne*ve/oe.data.BYTES_PER_ELEMENT,(ne+1)*ve/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,ne,oe.width,oe.height,1,ae,Pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,oe.width,oe.height,te.depth,ae,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,ue,oe.width,oe.height,te.depth,0,oe.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,oe.width,oe.height,te.depth,ae,Re,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,ue,oe.width,oe.height,te.depth,0,ae,Re,oe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Le&&Ve&&t.texStorage2D(i.TEXTURE_2D,ce,ue,Ce[0].width,Ce[0].height);for(let ee=0,le=Ce.length;ee<le;ee++)oe=Ce[ee],S.format!==jt?ae!==null?Le?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,oe.width,oe.height,ae,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,ue,oe.width,oe.height,0,oe.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,oe.width,oe.height,ae,Re,oe.data):t.texImage2D(i.TEXTURE_2D,ee,ue,oe.width,oe.height,0,ae,Re,oe.data)}else if(S.isDataArrayTexture)if(Le){if(Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,ue,te.width,te.height,te.depth),z)if(S.layerUpdates.size>0){let ee=Ll(te.width,te.height,S.format,S.type);for(let le of S.layerUpdates){let ve=te.data.subarray(le*ee/te.data.BYTES_PER_ELEMENT,(le+1)*ee/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,te.width,te.height,1,ae,Re,ve)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ae,Re,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,te.width,te.height,te.depth,0,ae,Re,te.data);else if(S.isData3DTexture)Le?(Ve&&t.texStorage3D(i.TEXTURE_3D,ce,ue,te.width,te.height,te.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ae,Re,te.data)):t.texImage3D(i.TEXTURE_3D,0,ue,te.width,te.height,te.depth,0,ae,Re,te.data);else if(S.isFramebufferTexture){if(Ve)if(Le)t.texStorage2D(i.TEXTURE_2D,ce,ue,te.width,te.height);else{let ee=te.width,le=te.height;for(let ve=0;ve<ce;ve++)t.texImage2D(i.TEXTURE_2D,ve,ue,ee,le,0,ae,Re,null),ee>>=1,le>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ee=i.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),te.parentNode!==ee){ee.appendChild(te),d.add(S),ee.onpaint=le=>{let ve=le.changedElements;for(let ne of d)ve.includes(ne.image)&&(ne.needsUpdate=!0)},ee.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let ve=i.RGBA,ne=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ve,ne,Pe,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Le&&Ve){let ee=ot(Ce[0]);t.texStorage2D(i.TEXTURE_2D,ce,ue,ee.width,ee.height)}for(let ee=0,le=Ce.length;ee<le;ee++)oe=Ce[ee],Le?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ae,Re,oe):t.texImage2D(i.TEXTURE_2D,ee,ue,ae,Re,oe);S.generateMipmaps=!1}else if(Le){if(Ve){let ee=ot(te);t.texStorage2D(i.TEXTURE_2D,ce,ue,ee.width,ee.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,Re,te)}else t.texImage2D(i.TEXTURE_2D,0,ue,ae,Re,te);p(S)&&x(X),re.__version=ie.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ae(C,S,V){if(S.image.length!==6)return;let X=ke(C,S),$=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let ie=n.get($);if($.version!==ie.__version||X===!0){t.activeTexture(i.TEXTURE0+V);let re=Xe.getPrimaries(Xe.workingColorSpace),Q=S.colorSpace===vi?null:Xe.getPrimaries(S.colorSpace),te=S.colorSpace===vi||re===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ae=S.isCompressedTexture||S.image[0].isCompressedTexture,Re=S.image[0]&&S.image[0].isDataTexture,ue=[];for(let ne=0;ne<6;ne++)!ae&&!Re?ue[ne]=m(S.image[ne],!0,s.maxCubemapSize):ue[ne]=Re?S.image[ne].image:S.image[ne],ue[ne]=Jt(S,ue[ne]);let oe=ue[0],Ce=r.convert(S.format,S.colorSpace),Le=r.convert(S.type),Ve=v(S.internalFormat,Ce,Le,S.normalized,S.colorSpace),z=S.isVideoTexture!==!0,ce=ie.__version===void 0||X===!0,ee=$.dataReady,le=w(S,oe);Ne(i.TEXTURE_CUBE_MAP,S);let ve;if(ae){z&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,Ve,oe.width,oe.height);for(let ne=0;ne<6;ne++){ve=ue[ne].mipmaps;for(let Pe=0;Pe<ve.length;Pe++){let we=ve[Pe];S.format!==jt?Ce!==null?z?ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,0,0,we.width,we.height,Ce,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,Ve,we.width,we.height,0,we.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,0,0,we.width,we.height,Ce,Le,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,Ve,we.width,we.height,0,Ce,Le,we.data)}}}else{if(ve=S.mipmaps,z&&ce){ve.length>0&&le++;let ne=ot(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,Ve,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(Re){z?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ue[ne].width,ue[ne].height,Ce,Le,ue[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ve,ue[ne].width,ue[ne].height,0,Ce,Le,ue[ne].data);for(let Pe=0;Pe<ve.length;Pe++){let vt=ve[Pe].image[ne].image;z?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,0,0,vt.width,vt.height,Ce,Le,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,Ve,vt.width,vt.height,0,Ce,Le,vt.data)}}else{z?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ce,Le,ue[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ve,Ce,Le,ue[ne]);for(let Pe=0;Pe<ve.length;Pe++){let we=ve[Pe];z?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,0,0,Ce,Le,we.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,Ve,Ce,Le,we.image[ne])}}}p(S)&&x(i.TEXTURE_CUBE_MAP),ie.__version=$.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function he(C,S,V,X,$,ie){let re=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),te=v(V.internalFormat,re,Q,V.normalized,V.colorSpace),ae=n.get(S),Re=n.get(V);if(Re.__renderTarget=S,!ae.__hasExternalTextures){let ue=Math.max(1,S.width>>ie),oe=Math.max(1,S.height>>ie);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ie,te,ue,oe,S.depth,0,re,Q,null):t.texImage2D($,ie,te,ue,oe,0,re,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Lt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,$,Re.__webglTexture,0,St(S)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,$,Re.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(C,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let X=S.depthTexture,$=X&&X.isDepthTexture?X.type:null,ie=M(S.stencilBuffer,$),re=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(S),ie,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(S),ie,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ie,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,C)}else{let X=S.textures;for(let $=0;$<X.length;$++){let ie=X[$],re=r.convert(ie.format,ie.colorSpace),Q=r.convert(ie.type),te=v(ie.internalFormat,re,Q,ie.normalized,ie.colorSpace);Lt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(S),te,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(S),te,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,te,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(C,S,V){let X=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(S.depthTexture);if($.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X){if($.__webglInit===void 0&&($.__webglInit=!0,S.depthTexture.addEventListener("dispose",E)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,S.depthTexture);let ae=r.convert(S.depthTexture.format),Re=r.convert(S.depthTexture.type),ue;S.depthTexture.format===jn?ue=i.DEPTH_COMPONENT24:S.depthTexture.format===Ni&&(ue=i.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ue,S.width,S.height,0,ae,Re,null)}}else Y(S.depthTexture,0);let ie=$.__webglTexture,re=St(S),Q=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,te=S.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===jn)Lt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Q,ie,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,te,Q,ie,0);else if(S.depthTexture.format===Ni)Lt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Q,ie,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,te,Q,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(C){let S=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let X=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),X){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=X}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let X=0;X<6;X++)bt(S.__webglFramebuffer[X],C,X);else{let X=C.texture.mipmaps;X&&X.length>0?bt(S.__webglFramebuffer[0],C,0):bt(S.__webglFramebuffer,C,0)}else if(V){S.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[X]),S.__webglDepthbuffer[X]===void 0)S.__webglDepthbuffer[X]=i.createRenderbuffer(),ze(S.__webglDepthbuffer[X],C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ie)}}else{let X=C.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ze(S.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(C,S,V){let X=n.get(C);S!==void 0&&he(X.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ge(C)}function tt(C){let S=C.texture,V=n.get(C),X=n.get(S);C.addEventListener("dispose",y);let $=C.textures,ie=C.isWebGLCubeRenderTarget===!0,re=$.length>1;if(re||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=S.version,a.memory.textures++),ie){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let te=0;te<S.mipmaps.length;te++)V.__webglFramebuffer[Q][te]=i.createFramebuffer()}else V.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)V.__webglFramebuffer[Q]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(re)for(let Q=0,te=$.length;Q<te;Q++){let ae=n.get($[Q]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Lt(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){let te=$[Q];V.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let ae=r.convert(te.format,te.colorSpace),Re=r.convert(te.type),ue=v(te.internalFormat,ae,Re,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),oe=St(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ue,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)he(V.__webglFramebuffer[Q][te],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else he(V.__webglFramebuffer[Q],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(S)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let Q=0,te=$.length;Q<te;Q++){let ae=$[Q],Re=n.get(ae),ue=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Re.__webglTexture),Ne(ue,ae),he(V.__webglFramebuffer,C,ae,i.COLOR_ATTACHMENT0+Q,ue,0),p(ae)&&x(ue)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,X.__webglTexture),Ne(Q,S),S.mipmaps&&S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)he(V.__webglFramebuffer[te],C,S,i.COLOR_ATTACHMENT0,Q,te);else he(V.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,Q,0);p(S)&&x(Q),t.unbindTexture()}C.depthBuffer&&Ge(C)}function Oe(C){let S=C.textures;for(let V=0,X=S.length;V<X;V++){let $=S[V];if(p($)){let ie=_(C),re=n.get($).__webglTexture;t.bindTexture(ie,re),x(ie),t.unbindTexture()}}}let gt=[],Ct=[];function ln(C){if(C.samples>0){if(Lt(C)===!1){let S=C.textures,V=C.width,X=C.height,$=i.COLOR_BUFFER_BIT,ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(C),Q=S.length>1;if(Q)for(let ae=0;ae<S.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer);let te=C.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ae=0;ae<S.length;ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[ae]);let Re=n.get(S[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,V,X,0,0,V,X,$,i.NEAREST),l===!0&&(gt.length=0,Ct.length=0,gt.push(i.COLOR_ATTACHMENT0+ae),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(gt.push(ie),Ct.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ae=0;ae<S.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,re.__webglColorRenderbuffer[ae]);let Re=n.get(S[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function St(C){return Math.min(s.maxSamples,C.samples)}function Lt(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function B(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Jt(C,S){let V=C.colorSpace,X=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==on&&V!==vi&&(Xe.getTransfer(V)===rt?(X!==jt||$!==mn)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",V)),S}function ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.getTextureUnits=I,this.setTextureUnits=D,this.setTexture2D=Y,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=Z,this.rebindTextures=Ye,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Lt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function yb(i,e){function t(n,s=vi){let r,a=Xe.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xl)return i.BYTE;if(n===bl)return i.SHORT;if(n===Fi)return i.UNSIGNED_SHORT;if(n===ao)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Xt)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===Sl)return i.RGB;if(n===jt)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===lo)return i.RED;if(n===ho)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===uo)return i.RG_INTEGER;if(n===Ws)return i.RGBA_INTEGER;if(n===zr||n===Br||n===Gr||n===Vr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===xo||n===bo||n===yo||n===_o||n===Hr||n===Mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===xo)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yo)return r.COMPRESSED_R11_EAC;if(n===_o)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hr)return r.COMPRESSED_RG11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===So||n===wo||n===Ao||n===To||n===Eo||n===Ro||n===Co||n===Po||n===Io||n===Do||n===Lo||n===Fo||n===No||n===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===No)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Oo||n===zo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bo||n===Go||n===Wr||n===Vo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mb=`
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

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qe({vertexShader:_b,fragmentShader:Mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends Un{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,b=typeof XRWebGLBinding<"u",m=new jl,p={},x=t.getContextAttributes(),_=null,v=null,M=[],w=[],E=new Se,y=null,T=null,R=new Ut;R.viewport=new Ze;let N=new Ut;N.viewport=new Ze;let L=[R,N],U=new no,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let K=M[J];return K===void 0&&(K=new Cs,M[J]=K),K.getTargetRaySpace()},this.getControllerGrip=function(J){let K=M[J];return K===void 0&&(K=new Cs,M[J]=K),K.getGripSpace()},this.getHand=function(J){let K=M[J];return K===void 0&&(K=new Cs,M[J]=K),K.getHandSpace()};function F(J){let K=w.indexOf(J.inputSource);if(K===-1)return;let pe=M[K];pe!==void 0&&(pe.update(J.inputSource,J.frame,c||a),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<M.length;J++){let K=w[J];K!==null&&(w[J]=null,M[J].disconnect(K))}I=null,D=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(_),f=null,u=null,d=null,s=null,v=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(E.width,E.height,!1),T!==null){let J=T.camera;J.fov=T.fov,J.zoom=T.zoom,J.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(E),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ae=null,he=null;x.depth&&(he=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=x.stencil?Ni:jn,Ae=x.stencil?Hs:zn);let ze={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new At(u.textureWidth,u.textureHeight,{format:jt,type:mn,depthTexture:new En(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new At(f.framebufferWidth,f.framebufferHeight,{format:jt,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let K=0;K<J.removed.length;K++){let pe=J.removed[K],Ae=w.indexOf(pe);Ae>=0&&(w[Ae]=null,M[Ae].disconnect(pe))}for(let K=0;K<J.added.length;K++){let pe=J.added[K],Ae=w.indexOf(pe);if(Ae===-1){for(let ze=0;ze<M.length;ze++)if(ze>=w.length){w.push(pe),Ae=ze;break}else if(w[ze]===null){w[ze]=pe,Ae=ze;break}if(Ae===-1)break}let he=M[Ae];he&&he.connect(pe)}}let O=new P,H=new P;function Z(J,K,pe){O.setFromMatrixPosition(K.matrixWorld),H.setFromMatrixPosition(pe.matrixWorld);let Ae=O.distanceTo(H),he=K.projectionMatrix.elements,ze=pe.projectionMatrix.elements,bt=he[14]/(he[10]-1),Ge=he[14]/(he[10]+1),Ye=(he[9]+1)/he[5],tt=(he[9]-1)/he[5],Oe=(he[8]-1)/he[0],gt=(ze[8]+1)/ze[0],Ct=bt*Oe,ln=bt*gt,St=Ae/(-Oe+gt),Lt=St*-Oe;if(K.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Lt),J.translateZ(St),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),he[10]===-1)J.projectionMatrix.copy(K.projectionMatrix),J.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let B=bt+St,Jt=Ge+St,ot=Ct-Lt,C=ln+(Ae-Lt),S=Ye*Ge/Jt*B,V=tt*Ge/Jt*B;J.projectionMatrix.makePerspective(ot,C,S,V,B,Jt),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function se(J,K){K===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(K.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let K=J.near,pe=J.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),U.near=N.near=R.near=K,U.far=N.far=R.far=pe,(I!==U.near||D!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,D=U.far),U.layers.mask=J.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Ae=J.parent,he=U.cameras;se(U,Ae);for(let ze=0;ze<he.length;ze++)se(he[ze],Ae);he.length===2?Z(U,R,N):U.projectionMatrix.copy(R.projectionMatrix),T===null&&J.isPerspectiveCamera&&(T={camera:J,fov:J.fov,zoom:J.zoom}),fe(J,U,Ae)};function fe(J,K,pe){pe===null?J.matrix.copy(K.matrixWorld):(J.matrix.copy(pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(K.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(K.projectionMatrix),J.projectionMatrixInverse.copy(K.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Xi*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(J){return p[J]};let De=null;function Ne(J,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ae=!1;pe.length!==U.cameras.length&&(U.cameras.length=0,Ae=!0);for(let Ge=0;Ge<pe.length;Ge++){let Ye=pe[Ge],tt=null;if(f!==null)tt=f.getViewport(Ye);else{let gt=d.getViewSubImage(u,Ye);tt=gt.viewport,Ge===0&&(e.setRenderTargetTextures(v,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(v))}let Oe=L[Ge];Oe===void 0&&(Oe=new Ut,Oe.layers.enable(Ge),Oe.viewport=new Ze,L[Ge]=Oe),Oe.matrix.fromArray(Ye.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ye.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(tt.x,tt.y,tt.width,tt.height),Ge===0&&(U.matrix.copy(Oe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ae===!0&&U.cameras.push(Oe)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let Ge=d.getDepthInformation(pe[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,s.renderState)}if(he&&he.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let Ge=0;Ge<pe.length;Ge++){let Ye=pe[Ge].camera;if(Ye){let tt=p[Ye];tt||(tt=new Ar,p[Ye]=tt);let Oe=d.getCameraImage(Ye);tt.sourceTexture=Oe}}}}for(let pe=0;pe<M.length;pe++){let Ae=w[pe],he=M[pe];Ae!==null&&he!==void 0&&he.update(Ae,K,c||a)}De&&De(J,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let ke=new Qd;ke.setAnimationLoop(Ne),this.setAnimationLoop=function(J){De=J},this.dispose=function(){}}},Sb=new ye,af=new Be;af.set(-1,0,0,0,1,0,0,0,1);function wb(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(af),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ab(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let w=M.program;n.uniformBlockBinding(v,w)}function c(v,M){let w=s[v.id];w===void 0&&(m(v),w=h(v),s[v.id]=w,v.addEventListener("dispose",x));let E=M.program;n.updateUBOMapping(v,E);let y=e.render.frame;r[v.id]!==y&&(u(v),r[v.id]=y)}function h(v){let M=d();v.__bindingPointIndex=M;let w=i.createBuffer(),E=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,E,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,w),w}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let M=s[v.id],w=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,T=w.length;y<T;y++){let R=w[y];if(Array.isArray(R))for(let N=0,L=R.length;N<L;N++)f(R[N],y,N,E);else f(R,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,M,w,E){if(b(v,M,w,E)===!0){let y=v.__offset,T=v.value;if(Array.isArray(T)){let R=0;for(let N=0;N<T.length;N++){let L=T[N],U=p(L);g(L,v.__data,R),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(R+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function g(v,M,w){typeof v=="number"||typeof v=="boolean"?M[0]=v:v.isMatrix3?(M[0]=v.elements[0],M[1]=v.elements[1],M[2]=v.elements[2],M[3]=0,M[4]=v.elements[3],M[5]=v.elements[4],M[6]=v.elements[5],M[7]=0,M[8]=v.elements[6],M[9]=v.elements[7],M[10]=v.elements[8],M[11]=0):ArrayBuffer.isView(v)?M.set(new v.constructor(v.buffer,v.byteOffset,M.length)):v.toArray(M,w)}function b(v,M,w,E){let y=v.value,T=M+"_"+w;if(E[T]===void 0)return typeof y=="number"||typeof y=="boolean"?E[T]=y:ArrayBuffer.isView(y)?E[T]=y.slice():E[T]=y.clone(),!0;{let R=E[T];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return E[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function m(v){let M=v.uniforms,w=0,E=16;for(let T=0,R=M.length;T<R;T++){let N=Array.isArray(M[T])?M[T]:[M[T]];for(let L=0,U=N.length;L<U;L++){let I=N[L],D=Array.isArray(I.value)?I.value:[I.value];for(let F=0,G=D.length;F<G;F++){let Y=D[F],O=p(Y),H=w%E,Z=H%O.boundary,se=H+Z;w+=Z,se!==0&&E-se<O.storage&&(w+=E-se),I.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=O.storage}}}let y=w%E;return y>0&&(w+=E-y),v.__size=w,v.__cache={},this}function p(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",v),M}function x(v){let M=v.target;M.removeEventListener("dispose",x);let w=a.indexOf(M.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function _(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:_}}var Tb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function Eb(){return Qn===null&&(Qn=new cn(Tb,16,16,Ui,Bn),Qn.name="DFG_LUT",Qn.minFilter=mt,Qn.magFilter=mt,Qn.wrapS=Tn,Qn.wrapT=Tn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Jo=class{constructor(e={}){let{canvas:t=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=f,m=new Set([Ws,uo,ho]),p=new Set([mn,zn,Fi,Hs,oo,co]),x=new Uint32Array(4),_=new Int32Array(4),v=new P,M=null,w=null,E=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,L=null,U=null,I=null,D=null;this._outputColorSpace=_t;let F=0,G=0,Y=null,O=-1,H=null,Z=new Ze,se=new Ze,fe=null,De=new Fe(0),Ne=0,ke=t.width,J=t.height,K=1,pe=null,Ae=null,he=new Ze(0,0,ke,J),ze=new Ze(0,0,ke,J),bt=!1,Ge=new Kn,Ye=!1,tt=!1,Oe=new ye,gt=new P,Ct=new Ze,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Lt(){return Y===null?K:1}let B=n;function Jt(A,k){return t.getContext(A,k)}let ot,C,S,V,X,$,ie,re,Q,te,ae,Re,ue,oe,Ce,Le,Ve,z,ce,ee,le,ve,ne;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Cn,!1),B===null){let k="webgl2";if(B=Jt(k,A),B===null)throw Jt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(A){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Cn,!1),Ue("WebGLRenderer: "+A.message),A}function Pe(){ot=new Fv(B),ot.init(),le=new yb(B,ot),C=new wv(B,ot,e,le),S=new xb(B,ot),C.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),U=B.createFramebuffer(),I=B.createFramebuffer(),D=B.createFramebuffer(),V=new kv(B),X=new sb,$=new bb(B,ot,S,X,C,le,V),ie=new Lv(R),re=new zm(B),ve=new Mv(B,re),Q=new Nv(B,re,V,ve),te=new zv(B,Q,re,ve,V),z=new Ov(B,C,$),Ce=new Av(X),ae=new ib(R,ie,ot,C,ve,Ce),Re=new wb(R,X),ue=new ab,oe=new db(ot),Ve=new _v(R,ie,S,te,g,l),Le=new vb(R,te,C),ne=new Ab(B,V,C,S),ce=new Sv(B,ot,V),ee=new Uv(B,ot,V),V.programs=ae.programs,R.capabilities=C,R.extensions=ot,R.properties=X,R.renderLists=ue,R.shadowMap=Le,R.state=S,R.info=V}b!==mn&&(T=new Gv(b,t.width,t.height,o,s,r));let we=new Kl(R,B);this.xr=we,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A!==void 0&&(K=A,this.setSize(ke,J,!1))},this.getSize=function(A){return A.set(ke,J)},this.setSize=function(A,k,j=!0){if(we.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=A,J=k,t.width=Math.floor(A*K),t.height=Math.floor(k*K),j===!0&&(t.style.width=A+"px",t.style.height=k+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(ke*K,J*K).floor()},this.setDrawingBufferSize=function(A,k,j){ke=A,J=k,K=j,t.width=Math.floor(A*j),t.height=Math.floor(k*j),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(b===mn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,k,j,W){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,k,j,W),S.viewport(Z.copy(he).multiplyScalar(K).round())},this.getScissor=function(A){return A.copy(ze)},this.setScissor=function(A,k,j,W){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,k,j,W),S.scissor(se.copy(ze).multiplyScalar(K).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(A){S.setScissorTest(bt=A)},this.setOpaqueSort=function(A){pe=A},this.setTransparentSort=function(A){Ae=A},this.getClearColor=function(A){return A.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,j=!0){let W=0;if(A){let q=!1;if(Y!==null){let ge=Y.texture.format;q=m.has(ge)}if(q){let ge=Y.texture.type,be=p.has(ge),me=Ve.getClearColor(),_e=Ve.getClearAlpha(),Te=me.r,We=me.g,Je=me.b;be?(x[0]=Te,x[1]=We,x[2]=Je,x[3]=_e,B.clearBufferuiv(B.COLOR,0,x)):(_[0]=Te,_[1]=We,_[2]=Je,_[3]=_e,B.clearBufferiv(B.COLOR,0,_))}else W|=B.COLOR_BUFFER_BIT}k&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Cn,!1),Ve.dispose(),ue.dispose(),oe.dispose(),X.dispose(),ie.dispose(),te.dispose(),ve.dispose(),ne.dispose(),ae.dispose(),we.dispose(),we.removeEventListener("sessionstart",Jh),we.removeEventListener("sessionend",Zh),Oi.stop()};function vt(A){A.preventDefault(),pr("WebGLRenderer: Context Lost."),N=!0}function it(){pr("WebGLRenderer: Context Restored."),N=!1;let A=V.autoReset,k=Le.enabled,j=Le.autoUpdate,W=Le.needsUpdate,q=Le.type;Pe(),V.autoReset=A,Le.enabled=k,Le.autoUpdate=j,Le.needsUpdate=W,Le.type=q}function Cn(A){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Hn(A){let k=A.target;k.removeEventListener("dispose",Hn),Rp(k)}function Rp(A){Cp(A),X.remove(A)}function Cp(A){let k=X.get(A).programs;k!==void 0&&(k.forEach(function(j){ae.releaseProgram(j)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,j,W,q,ge){k===null&&(k=ln);let be=q.isMesh&&q.matrixWorld.determinantAffine()<0,me=Dp(A,k,j,W,q);S.setMaterial(W,be);let _e=j.index,Te=1;if(W.wireframe===!0){if(_e=Q.getWireframeAttribute(j),_e===void 0)return;Te=2}let We=j.drawRange,Je=j.attributes.position,Me=We.start*Te,st=(We.start+We.count)*Te;ge!==null&&(Me=Math.max(Me,ge.start*Te),st=Math.min(st,(ge.start+ge.count)*Te)),_e!==null?(Me=Math.max(Me,0),st=Math.min(st,_e.count)):Je!=null&&(Me=Math.max(Me,0),st=Math.min(st,Je.count));let Ft=st-Me;if(Ft<0||Ft===1/0)return;ve.setup(q,W,me,j,_e);let yt,ft=ce;if(_e!==null&&(yt=re.get(_e),ft=ee,ft.setIndex(yt)),q.isMesh)W.wireframe===!0?(S.setLineWidth(W.wireframeLinewidth*Lt()),ft.setMode(B.LINES)):ft.setMode(B.TRIANGLES);else if(q.isLine){let Zt=W.linewidth;Zt===void 0&&(Zt=1),S.setLineWidth(Zt*Lt()),q.isLineSegments?ft.setMode(B.LINES):q.isLineLoop?ft.setMode(B.LINE_LOOP):ft.setMode(B.LINE_STRIP)}else q.isPoints?ft.setMode(B.POINTS):q.isSprite&&ft.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))ft.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Zt=q._multiDrawStarts,xe=q._multiDrawCounts,sn=q._multiDrawCount,et=_e?re.get(_e).bytesPerElement:1,wn=X.get(W).currentProgram.getUniforms();for(let Wn=0;Wn<sn;Wn++)wn.setValue(B,"_gl_DrawID",Wn),ft.render(Zt[Wn]/et,xe[Wn])}else if(q.isInstancedMesh)ft.renderInstances(Me,Ft,q.count);else if(j.isInstancedBufferGeometry){let Zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,xe=Math.min(j.instanceCount,Zt);ft.renderInstances(Me,Ft,xe)}else ft.render(Me,Ft)};function Yh(A,k,j,W){L!==null&&A.isNodeMaterial&&L.setObject(W,A),Ye===!0&&Ce.setState(A,j,!1),A.transparent===!0&&A.side===Mt&&A.forceSinglePass===!1?(A.side=qt,A.needsUpdate=!0,ia(A,k,W),A.side=Zn,A.needsUpdate=!0,ia(A,k,W),A.side=Mt):ia(A,k,W)}this.compile=function(A,k,j=null){j===null&&(j=A),L!==null&&L.renderStart(A,k,j),w=oe.get(j),w.init(k),y.push(w),j.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),A!==j&&A.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),tt=this.localClippingEnabled,Ye=Ce.init(this.clippingPlanes,tt),Ye===!0&&Ce.setGlobalState(this.clippingPlanes,k),L!==null&&Le.render(w.state.shadowsArray,j,k);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ge=q.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){let me=ge[be];Yh(me,j,k,q),W.add(me)}else Yh(ge,j,k,q),W.add(ge)}),w=y.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(A,k,j=null){let W=this.compile(A,k,j);return new Promise(q=>{function ge(){if(W.forEach(function(be){let _e=X.get(be).currentProgram;(_e===void 0||_e.isReady())&&W.delete(be)}),W.size===0){q(A);return}setTimeout(ge,10)}ot.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let gc=null;function Pp(A){gc&&gc(A)}function Jh(){Oi.stop()}function Zh(){Oi.start()}let Oi=new Qd;Oi.setAnimationLoop(Pp),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(A){gc=A,we.setAnimationLoop(A),A===null?Oi.stop():Oi.start()},we.addEventListener("sessionstart",Jh),we.addEventListener("sessionend",Zh),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(A,k);let j=we.enabled===!0&&we.isPresenting===!0,W=T!==null&&(Y===null||j)&&T.begin(R,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(k),k=we.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,Y),w=oe.get(A,y.length),w.init(k),w.state.textureUnits=$.getTextureUnits(),y.push(w),Oe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ge.setFromProjectionMatrix(Oe,Fn,k.reversedDepth),tt=this.localClippingEnabled,Ye=Ce.init(this.clippingPlanes,tt),M=ue.get(A,E.length),M.init(),E.push(M),we.enabled===!0&&we.isPresenting===!0){let be=R.xr.getDepthSensingMesh();be!==null&&vc(be,k,-1/0,R.sortObjects)}vc(A,k,0,R.sortObjects),M.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort(pe,Ae),St=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,St&&Ve.addToRenderList(M,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ye===!0&&Ce.beginShadows();let q=w.state.shadowsArray;if(Le.render(q,A,k),Ye===!0&&Ce.endShadows(),(W&&T.hasRenderPass())===!1){let be=M.opaque,me=M.transmissive;if(w.setupLights(),k.isArrayCamera){let _e=k.cameras;if(me.length>0)for(let Te=0,We=_e.length;Te<We;Te++){let Je=_e[Te];Qh(be,me,A,Je)}St&&Ve.render(A);for(let Te=0,We=_e.length;Te<We;Te++){let Je=_e[Te];$h(M,A,Je,Je.viewport)}}else me.length>0&&Qh(be,me,A,k),St&&Ve.render(A),$h(M,A,k)}Y!==null&&G===0&&($.updateMultisampleRenderTarget(Y),$.updateRenderTargetMipmap(Y)),W&&T.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),ve.resetDefaultState(),O=-1,H=null,y.pop(),y.length>0?(w=y[y.length-1],$.setTextureUnits(w.state.textureUnits),Ye===!0&&Ce.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?M=E[E.length-1]:M=null,L!==null&&L.renderEnd()};function vc(A,k,j,W){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLightProbeGrid)w.pushLightProbeGrid(A);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(Ge)){W&&Ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Oe);let be=te.update(A),me=A.material;me.visible&&M.push(A,be,me,j,Ct.z,null,k)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(Ge))){let be=te.update(A),me=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ct.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ct.copy(be.boundingSphere.center)),Ct.applyMatrix4(A.matrixWorld).applyMatrix4(Oe)),Array.isArray(me)){let _e=be.groups;for(let Te=0,We=_e.length;Te<We;Te++){let Je=_e[Te],Me=me[Je.materialIndex];Me&&Me.visible&&M.push(A,be,Me,j,Ct.z,Je,k)}}else me.visible&&M.push(A,be,me,j,Ct.z,null,k)}}let ge=A.children;for(let be=0,me=ge.length;be<me;be++)vc(ge[be],k,j,W)}function $h(A,k,j,W){let{opaque:q,transmissive:ge,transparent:be}=A;w.setupLightsView(j),Ye===!0&&Ce.setGlobalState(R.clippingPlanes,j),W&&S.viewport(Z.copy(W)),q.length>0&&na(q,k,j),ge.length>0&&na(ge,k,j),be.length>0&&na(be,k,j),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Qh(A,k,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Me=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new At(1,1,{generateMipmaps:!0,type:Me?Bn:mn,minFilter:Mn,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let ge=w.state.transmissionRenderTarget[W.id],be=W.viewport||Z;ge.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);let me=R.getRenderTarget(),_e=R.getActiveCubeFace(),Te=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(De),Ne=R.getClearAlpha(),Ne<1&&R.setClearColor(16777215,.5),R.clear(),St&&Ve.render(j);let We=R.toneMapping;R.toneMapping=On;let Je=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Ye===!0&&Ce.setGlobalState(R.clippingPlanes,W),na(A,j,W),$.updateMultisampleRenderTarget(ge),$.updateRenderTargetMipmap(ge),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let st=0,Ft=k.length;st<Ft;st++){let yt=k[st],{object:ft,geometry:Zt,material:xe,group:sn}=yt;if(xe.side===Mt&&ft.layers.test(W.layers)){let et=xe.side;xe.side=qt,xe.needsUpdate=!0,eu(ft,j,W,Zt,xe,sn),xe.side=et,xe.needsUpdate=!0,Me=!0}}Me===!0&&($.updateMultisampleRenderTarget(ge),$.updateRenderTargetMipmap(ge))}R.setRenderTarget(me,_e,Te),R.setClearColor(De,Ne),Je!==void 0&&(W.viewport=Je),R.toneMapping=We}function na(A,k,j){let W=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ge=A.length;q<ge;q++){let be=A[q],{object:me,geometry:_e,group:Te}=be,We=be.material;We.allowOverride===!0&&W!==null&&(We=W),me.layers.test(j.layers)&&eu(me,k,j,_e,We,Te)}}function eu(A,k,j,W,q,ge){L!==null&&q.isNodeMaterial&&L.setObject(A,q),A.onBeforeRender(R,k,j,W,q,ge),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(R,k,j,W,A,ge),q.transparent===!0&&q.side===Mt&&q.forceSinglePass===!1?(q.side=qt,q.needsUpdate=!0,R.renderBufferDirect(j,k,W,q,A,ge),q.side=Zn,q.needsUpdate=!0,R.renderBufferDirect(j,k,W,q,A,ge),q.side=Mt):R.renderBufferDirect(j,k,W,q,A,ge),A.onAfterRender(R,k,j,W,q,ge)}function ia(A,k,j){k.isScene!==!0&&(k=ln);let W=X.get(A),q=w.state.lights,ge=w.state.shadowsArray,be=q.state.version,me=ae.getParameters(A,q.state,ge,k,j,w.state.lightProbeGridArray),_e=ae.getProgramCacheKey(me),Te=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let We=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=ie.get(A.envMap||W.environment,We),W.envMapRotation=W.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Te===void 0&&(A.addEventListener("dispose",Hn),Te=new Map,W.programs=Te);let Je=Te.get(_e);if(Je!==void 0){if(W.currentProgram===Je&&W.lightsStateVersion===be)return nu(A,me),Je}else me.uniforms=ae.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,j,me),A.onBeforeCompile(me,R),Je=ae.acquireProgram(me,_e),Te.set(_e,Je),W.uniforms=me.uniforms;let Me=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Me.clippingPlanes=Ce.uniform),nu(A,me),W.needsLights=Fp(A),W.lightsStateVersion=be,W.needsLights&&(Me.ambientLightColor.value=q.state.ambient,Me.lightProbe.value=q.state.probe,Me.sunLights.value=q.state.sun,Me.sunLightShadows.value=q.state.sunShadow,Me.directionalLights.value=q.state.directional,Me.directionalLightShadows.value=q.state.directionalShadow,Me.spotLights.value=q.state.spot,Me.spotLightShadows.value=q.state.spotShadow,Me.rectAreaLights.value=q.state.rectArea,Me.ltc_1.value=q.state.rectAreaLTC1,Me.ltc_2.value=q.state.rectAreaLTC2,Me.pointLights.value=q.state.point,Me.pointLightShadows.value=q.state.pointShadow,Me.hemisphereLights.value=q.state.hemi,Me.sunShadowMatrix.value=q.state.sunShadowMatrix,Me.sunShadowCascade.value=q.state.sunShadowCascade,Me.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Me.spotLightMatrix.value=q.state.spotLightMatrix,Me.spotLightMap.value=q.state.spotLightMap,Me.pointShadowMatrix.value=q.state.pointShadowMatrix),W.lightProbeGrid=w.state.lightProbeGridArray.length>0,W.currentProgram=Je,W.uniformsList=null,Je}function tu(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Ks.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function nu(A,k){let j=X.get(A);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Ip(A,k){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;v.setFromMatrixPosition(k.matrixWorld);for(let j=0,W=A.length;j<W;j++){let q=A[j];if(q.texture!==null&&q.boundingBox.containsPoint(v))return q}return null}function Dp(A,k,j,W,q){k.isScene!==!0&&(k=ln),$.resetTextureUnits();let ge=k.fog,be=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,me=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Xe.workingColorSpace,_e=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Te=ie.get(W.envMap||be,_e),We=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Je=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Me=!!j.morphAttributes.position,st=!!j.morphAttributes.normal,Ft=!!j.morphAttributes.color,yt=On;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(yt=R.toneMapping);let ft=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Zt=ft!==void 0?ft.length:0,xe=X.get(W),sn=w.state.lights;if(Ye===!0&&(tt===!0||A!==H)){let xt=A===H&&W.id===O;Ce.setState(W,A,xt)}let et=!1;W.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==sn.state.version||xe.outputColorSpace!==me||q.isBatchedMesh&&xe.batching===!1||!q.isBatchedMesh&&xe.batching===!0||q.isBatchedMesh&&xe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&xe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&xe.instancing===!1||!q.isInstancedMesh&&xe.instancing===!0||q.isSkinnedMesh&&xe.skinning===!1||!q.isSkinnedMesh&&xe.skinning===!0||q.isInstancedMesh&&xe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&xe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&xe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&xe.instancingMorph===!1&&q.morphTexture!==null||xe.envMap!==Te||W.fog===!0&&xe.fog!==ge||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==Ce.numPlanes||xe.numIntersection!==Ce.numIntersection)||xe.vertexAlphas!==We||xe.vertexTangents!==Je||xe.morphTargets!==Me||xe.morphNormals!==st||xe.morphColors!==Ft||xe.toneMapping!==yt||xe.morphTargetsCount!==Zt||!!xe.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(et=!0):(et=!0,xe.__version=W.version);let wn=xe.currentProgram;et===!0&&(wn=ia(W,k,q),L&&W.isNodeMaterial&&L.onUpdateProgram(W,wn,xe));let Wn=!1,bi=!1,as=!1,ut=wn.getUniforms(),Pt=xe.uniforms;if(S.useProgram(wn.program)&&(Wn=!0,bi=!0,as=!0),W.id!==O&&(O=W.id,bi=!0),xe.needsLights){let xt=Ip(w.state.lightProbeGridArray,q);xe.lightProbeGrid!==xt&&(xe.lightProbeGrid=xt,bi=!0)}if(Wn||H!==A){S.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ut.setValue(B,"projectionMatrix",A.projectionMatrix),ut.setValue(B,"viewMatrix",A.matrixWorldInverse);let _i=ut.map.cameraPosition;_i!==void 0&&_i.setValue(B,gt.setFromMatrixPosition(A.matrixWorld)),C.logarithmicDepthBuffer&&ut.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ut.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,bi=!0,as=!0)}if(xe.needsLights&&(sn.state.sunShadowMap.length>0&&ut.setValue(B,"sunShadowMap",sn.state.sunShadowMap,$),sn.state.directionalShadowMap.length>0&&ut.setValue(B,"directionalShadowMap",sn.state.directionalShadowMap,$),sn.state.spotShadowMap.length>0&&ut.setValue(B,"spotShadowMap",sn.state.spotShadowMap,$),sn.state.pointShadowMap.length>0&&ut.setValue(B,"pointShadowMap",sn.state.pointShadowMap,$)),q.isSkinnedMesh){ut.setOptional(B,q,"bindMatrix"),ut.setOptional(B,q,"bindMatrixInverse");let xt=q.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),ut.setValue(B,"boneTexture",xt.boneTexture,$))}q.isBatchedMesh&&(ut.setOptional(B,q,"batchingTexture"),ut.setValue(B,"batchingTexture",q._matricesTexture,$),ut.setOptional(B,q,"batchingIdTexture"),ut.setValue(B,"batchingIdTexture",q._indirectTexture,$),ut.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&ut.setValue(B,"batchingColorTexture",q._colorsTexture,$));let yi=j.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&z.update(q,j,wn),(bi||xe.receiveShadow!==q.receiveShadow)&&(xe.receiveShadow=q.receiveShadow,ut.setValue(B,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(Pt.envMapIntensity.value=k.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=Eb()),bi){if(ut.setValue(B,"toneMappingExposure",R.toneMappingExposure),xe.needsLights&&Lp(Pt,as),ge&&W.fog===!0&&Re.refreshFogUniforms(Pt,ge),Re.refreshMaterialUniforms(Pt,W,K,J,w.state.transmissionRenderTarget[A.id]),xe.needsLights&&xe.lightProbeGrid){let xt=xe.lightProbeGrid;Pt.probesSH.value=xt.texture,Pt.probesMin.value.copy(xt.boundingBox.min),Pt.probesMax.value.copy(xt.boundingBox.max),Pt.probesResolution.value.copy(xt.resolution)}Ks.upload(B,tu(xe),Pt,$)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ks.upload(B,tu(xe),Pt,$),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ut.setValue(B,"center",q.center),ut.setValue(B,"modelViewMatrix",q.modelViewMatrix),ut.setValue(B,"normalMatrix",q.normalMatrix),ut.setValue(B,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let xt=W.uniformsGroups;for(let _i=0,os=xt.length;_i<os;_i++){let su=xt[_i];ne.update(su,wn),ne.bind(su,wn)}}return wn}function Lp(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Fp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,k,j){let W=X.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),X.get(A.texture).__webglTexture=k,X.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let j=X.get(A);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,j=0){Y=A,F=k,G=j;let W=null,q=!1,ge=!1;if(A){let me=X.get(A);if(me.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(B.FRAMEBUFFER,me.__webglFramebuffer),Z.copy(A.viewport),se.copy(A.scissor),fe=A.scissorTest,S.viewport(Z),S.scissor(se),S.setScissorTest(fe),O=-1;return}else if(me.__webglFramebuffer===void 0)$.setupRenderTarget(A);else if(me.__hasExternalTextures)$.rebindTextures(A,X.get(A.texture).__webglTexture,X.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let We=A.depthTexture;if(me.__boundDepthTexture!==We){if(We!==null&&X.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(A)}}let _e=A.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ge=!0);let Te=X.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Te[k])?W=Te[k][j]:W=Te[k],q=!0):A.samples>0&&$.useMultisampledRTT(A)===!1?W=X.get(A).__webglMultisampledFramebuffer:Array.isArray(Te)?W=Te[j]:W=Te,Z.copy(A.viewport),se.copy(A.scissor),fe=A.scissorTest}else Z.copy(he).multiplyScalar(K).floor(),se.copy(ze).multiplyScalar(K).floor(),fe=bt;if(j!==0&&(W=U),S.bindFramebuffer(B.FRAMEBUFFER,W)&&S.drawBuffers(A,W),S.viewport(Z),S.scissor(se),S.setScissorTest(fe),q){let me=X.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,me.__webglTexture,j)}else if(ge){let me=k;for(let _e=0;_e<A.textures.length;_e++){let Te=X.get(A.textures[_e]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+_e,Te.__webglTexture,j,me)}}else if(A!==null&&j!==0){let me=X.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,me.__webglTexture,j)}O=-1};function iu(A){let k=X.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=C.textureFormatReadable(A.format),k.__typeReadable=C.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,j,W,q,ge,be,me=0){if(!(A&&A.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(_e=_e[be]),_e){S.bindFramebuffer(B.FRAMEBUFFER,_e);try{let Te=A.textures[me],We=Te.format,Je=Te.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);let Me=iu(Te);if(Me.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-W&&j>=0&&j<=A.height-q&&B.readPixels(k,j,W,q,le.convert(We),le.convert(Je),ge)}finally{let Te=Y!==null?X.get(Y).__webglFramebuffer:null;S.bindFramebuffer(B.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(A,k,j,W,q,ge,be,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(_e=_e[be]),_e)if(k>=0&&k<=A.width-W&&j>=0&&j<=A.height-q){S.bindFramebuffer(B.FRAMEBUFFER,_e);let Te=A.textures[me],We=Te.format,Je=Te.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);let Me=iu(Te);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.bufferData(B.PIXEL_PACK_BUFFER,ge.byteLength,B.STREAM_READ),B.readPixels(k,j,W,q,le.convert(We),le.convert(Je),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ft=Y!==null?X.get(Y).__webglFramebuffer:null;S.bindFramebuffer(B.FRAMEBUFFER,Ft);let yt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Td(B,yt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ge),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(st),B.deleteSync(yt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,j=0){let W=Math.pow(2,-j),q=Math.floor(A.image.width*W),ge=Math.floor(A.image.height*W),be=k!==null?k.x:0,me=k!==null?k.y:0;$.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,be,me,q,ge),S.unbindTexture()},this.copyTextureToTexture=function(A,k,j=null,W=null,q=0,ge=0){let be,me,_e,Te,We,Je,Me,st,Ft,yt=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(j!==null)be=j.max.x-j.min.x,me=j.max.y-j.min.y,_e=j.isBox3?j.max.z-j.min.z:1,Te=j.min.x,We=j.min.y,Je=j.isBox3?j.min.z:0;else{let Pt=Math.pow(2,-q);be=Math.floor(yt.width*Pt),me=Math.floor(yt.height*Pt),A.isDataArrayTexture?_e=yt.depth:A.isData3DTexture?_e=Math.floor(yt.depth*Pt):_e=1,Te=0,We=0,Je=0}W!==null?(Me=W.x,st=W.y,Ft=W.z):(Me=0,st=0,Ft=0);let ft=le.convert(k.format),Zt=le.convert(k.type),xe;k.isData3DTexture?($.setTexture3D(k,0),xe=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($.setTexture2DArray(k,0),xe=B.TEXTURE_2D_ARRAY):($.setTexture2D(k,0),xe=B.TEXTURE_2D),S.activeTexture(B.TEXTURE0),S.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),S.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),S.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let sn=S.getParameter(B.UNPACK_ROW_LENGTH),et=S.getParameter(B.UNPACK_IMAGE_HEIGHT),wn=S.getParameter(B.UNPACK_SKIP_PIXELS),Wn=S.getParameter(B.UNPACK_SKIP_ROWS),bi=S.getParameter(B.UNPACK_SKIP_IMAGES);S.pixelStorei(B.UNPACK_ROW_LENGTH,yt.width),S.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt.height),S.pixelStorei(B.UNPACK_SKIP_PIXELS,Te),S.pixelStorei(B.UNPACK_SKIP_ROWS,We),S.pixelStorei(B.UNPACK_SKIP_IMAGES,Je);let as=A.isDataArrayTexture||A.isData3DTexture,ut=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let Pt=X.get(A),yi=X.get(k),xt=X.get(Pt.__renderTarget),_i=X.get(yi.__renderTarget);S.bindFramebuffer(B.READ_FRAMEBUFFER,xt.__webglFramebuffer),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let os=0;os<_e;os++)as&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,X.get(A).__webglTexture,q,Je+os),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,X.get(k).__webglTexture,ge,Ft+os)),B.blitFramebuffer(Te,We,be,me,Me,st,be,me,B.DEPTH_BUFFER_BIT,B.NEAREST);S.bindFramebuffer(B.READ_FRAMEBUFFER,null),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||X.has(A)){let Pt=X.get(A),yi=X.get(k);S.bindFramebuffer(B.READ_FRAMEBUFFER,I),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let xt=0;xt<_e;xt++)as?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.__webglTexture,q,Je+xt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pt.__webglTexture,q),ut?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yi.__webglTexture,ge,Ft+xt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yi.__webglTexture,ge),q!==0?B.blitFramebuffer(Te,We,be,me,Me,st,be,me,B.COLOR_BUFFER_BIT,B.NEAREST):ut?B.copyTexSubImage3D(xe,ge,Me,st,Ft+xt,Te,We,be,me):B.copyTexSubImage2D(xe,ge,Me,st,Te,We,be,me);S.bindFramebuffer(B.READ_FRAMEBUFFER,null),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ut?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(xe,ge,Me,st,Ft,be,me,_e,ft,Zt,yt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(xe,ge,Me,st,Ft,be,me,_e,ft,yt.data):B.texSubImage3D(xe,ge,Me,st,Ft,be,me,_e,ft,Zt,yt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ge,Me,st,be,me,ft,Zt,yt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ge,Me,st,yt.width,yt.height,ft,yt.data):B.texSubImage2D(B.TEXTURE_2D,ge,Me,st,be,me,ft,Zt,yt);S.pixelStorei(B.UNPACK_ROW_LENGTH,sn),S.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et),S.pixelStorei(B.UNPACK_SKIP_PIXELS,wn),S.pixelStorei(B.UNPACK_SKIP_ROWS,Wn),S.pixelStorei(B.UNPACK_SKIP_IMAGES,bi),ge===0&&k.generateMipmaps&&B.generateMipmap(xe),S.unbindTexture()},this.initRenderTarget=function(A){X.get(A).__webglFramebuffer===void 0&&$.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$.setTextureCube(A,0):A.isData3DTexture?$.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$.setTexture2DArray(A,0):$.setTexture2D(A,0),S.unbindTexture()},this.resetState=function(){F=0,G=0,Y=null,S.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var of={type:"change"},Jl={type:"start"},lf={type:"end"},Qo=new hi,cf=new yn,Rb=Math.cos(70*kt.DEG2RAD),Bt=new P,gn=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yl=1e-6,ec=class extends Ur{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new at,this._lastTargetPosition=new P,this._quat=new at().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zs,this._sphericalDelta=new zs,this._scale=1,this._panOffset=new P,this._rotateStart=new Se,this._rotateEnd=new Se,this._rotateDelta=new Se,this._panStart=new Se,this._panEnd=new Se,this._panDelta=new Se,this._dollyStart=new Se,this._dollyEnd=new Se,this._dollyDelta=new Se,this._dollyDirection=new P,this._mouse=new Se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Pb.bind(this),this._onPointerDown=Cb.bind(this),this._onPointerUp=Ib.bind(this),this._onContextMenu=Ob.bind(this),this._onMouseWheel=Fb.bind(this),this._onKeyDown=Nb.bind(this),this._onTouchStart=Ub.bind(this),this._onTouchMove=kb.bind(this),this._onMouseDown=Db.bind(this),this._onMouseMove=Lb.bind(this),this._interceptControlDown=zb.bind(this),this._interceptControlUp=Bb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ht.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(of),this.update(),this.state=ht.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=gn:n>Math.PI&&(n-=gn),s<-Math.PI?s+=gn:s>Math.PI&&(s-=gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Bt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Qo.origin.copy(this.object.position),Qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qo.direction))<Rb?this.object.lookAt(this.target):(cf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qo.intersectPlane(cf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yl||this._lastTargetPosition.distanceToSquared(this.target)>Yl?(this.dispatchEvent(of),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?gn/60*this.autoRotateSpeed*e:gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Bt.copy(s).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Cb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Pb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ib(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lf),this.state=ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Db(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ht.DOLLY;break;case Ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}break;case Ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Jl)}function Lb(i){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Fb(i){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(i.preventDefault(),this.dispatchEvent(Jl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(lf))}function Nb(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ub(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ht.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ht.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Jl)}function kb(i){switch(this._trackPointer(i),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ht.NONE}}function Ob(i){this.enabled!==!1&&i.preventDefault()}function zb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zl(i,e){if(e===wl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===qs||e===qr){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===qs)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function hf(i){let e=new Map,t=new Map,n=i.clone();return uf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function uf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)uf(i.children[n],e.children[n],t)}var tc=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nc(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new nc(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new vh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=mi.extractUrlBase(e);a=mi.resolveURL(c,this.path)}else a=mi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Us(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===gf){try{a[je.KHR_BINARY_GLTF]=new xh(e)}catch(d){s&&s(d);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ah(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case je.KHR_MATERIALS_UNLIT:a[d]=new nh;break;case je.KHR_DRACO_MESH_COMPRESSION:a[d]=new bh(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[d]=new yh;break;case je.KHR_MESH_QUANTIZATION:a[d]=new _h;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Gb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},th=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],on);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Fr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Lr(h),c.distance=d;break;case"spot":c=new Dr(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},nh=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return _n}extendParams(e,t,n){let s=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],on),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,_t))}return Promise.all(s)}},ih=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(r,r)}return Promise.all(s)}},rh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ah=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},oh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],on)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,_t)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ch=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(r[0],r[1],r[2],on),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},uh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(r[0],r[1],r[2],on),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,_t)),Promise.all(s)}},dh=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},mh=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},gh=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},nc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},vh=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Rn.TRIANGLES&&c.mode!==Rn.TRIANGLE_STRIP&&c.mode!==Rn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(let g of d){let b=new ye,m=new P,p=new at,x=new P(1,1,1),_=new Ki(g.geometry,g.material,u);for(let M=0;M<u;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,b.compose(m,p,x));let v=null;for(let M in l)if(M==="_COLOR_0"){let w=l[M];_.instanceColor=new tn(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(v===null){let E=_.geometry;v=new Tt,v.name=E.name;for(let y in E.attributes)v.setAttribute(y,E.attributes[y]);for(let y in E.morphAttributes)v.morphAttributes[y]=E.morphAttributes[y];E.index!==null&&v.setIndex(E.index),v.morphTargetsRelative=E.morphTargetsRelative;for(let y of E.groups)v.addGroup(y.start,y.count,y.materialIndex);E.boundingBox!==null&&(v.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(v.boundingSphere=E.boundingSphere.clone()),v.drawRange.start=E.drawRange.start,v.drawRange.count=E.drawRange.count,v.userData=Object.assign({},E.userData),_.geometry=v}let w=l[M];v.setAttribute(M,new tn(w.array,w.itemSize,w.normalized))}wt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},gf="glTF",Yr=12,df={JSON:1313821514,BIN:5130562},xh=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Yr,r=new DataView(e,Yr),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===df.JSON){let c=new Uint8Array(e,Yr+a,o);this.content=n.decode(c)}else if(l===df.BIN){let c=Yr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=Sh[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=Sh[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=Js[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let b=f.attributes[g],m=l[g];m!==void 0&&(b.normalized=m)}d(f)},o,c,on,u)})})}},yh=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},_h=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},ic=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,g=e*c,b=g-c,m=-2*f+3*u,p=f-u,x=1-m,_=p-u+d;for(let v=0;v!==o;v++){let M=a[b+v+o],w=a[b+v+l]*h,E=a[g+v+o],y=a[g+v]*h;r[v]=x*M+_*w+m*E+p*y}return r}},Vb=new at,Mh=class extends ic{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Vb.fromArray(r).normalize().toArray(r),r}},Rn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ff={9728:dt,9729:mt,9984:ro,9985:Vs,9986:es,9987:Mn},pf={33071:Tn,33648:Ci,10497:hn},$l={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Sh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hb={CUBICSPLINE:void 0,LINEAR:qi,STEP:Wi},Ql={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Wb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ji({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),i.DefaultMaterial}function is(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Xb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jb(i){let e,t=i.extensions&&i.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eh(t.attributes):e=i.indices+":"+eh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+eh(i.targets[n]);return e}function eh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Yb=new ye,Ah=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Gb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Zi(this.options.manager):this.textureLoader=new Nr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Us(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return is(r,o,s),ti(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(mi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=$l[s.type],o=Js[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new nt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=$l[s.type],c=Js[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(f&&f!==d){let p=Math.floor(u/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(x);_||(b=new c(o,p*f,s.count*f/h),_=new Ps(b,f/h),t.cache.add(x,_)),m=new Is(_,l,u%f/h,g)}else o===null?b=new c(s.count*l):b=new c(o,u,s.count*l),m=new nt(b,l,g);if(s.sparse!==void 0){let p=$l.SCALAR,x=Js[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,M=new x(a[1],_,s.sparse.count*p),w=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,y=M.length;E<y;E++){let T=M[E];if(m.setX(T,w[E*l]),l>=2&&m.setY(T,w[E*l+1]),l>=3&&m.setZ(T,w[E*l+2]),l>=4&&m.setW(T,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=ff[u.magFilter]||mt,h.minFilter=ff[u.minFilter]||Mn,h.wrapS=pf[u.wrapS]||hn,h.wrapT=pf[u.wrapT]||hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==dt&&h.minFilter!==mt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let u=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Vt(b);m.needsUpdate=!0,u(m)}),t.load(mi.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),ti(d,a),d.userData.mimeType=a.mimeType||Kb(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Fs,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ls,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ji}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){let d=s[je.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],on),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,_t)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Mt);let h=r.alphaMode||Ql.OPAQUE;if(h===Ql.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ql.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==_n&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==_n&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==_n){let d=r.emissiveFactor;o.emissive=new Fe().setRGB(d[0],d[1],d[2],on)}return r.emissiveTexture!==void 0&&a!==_n&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,_t)),Promise.all(c).then(function(){let d=new a(o);return r.name&&(d.name=r.name),ti(d,r),t.associations.set(d,{materials:e}),r.extensions&&is(s,d,r),d})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return mf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=jb(c),d=s[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=mf(new Tt,c,t),c.mode===Rn.TRIANGLE_STRIP?u=u.then(f=>Zl(f,qr)):c.mode===Rn.TRIANGLE_FAN&&(u=u.then(f=>Zl(f,qs))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Wb(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,g=h.length;f<g;f++){let b=h[f],m=a[f],p,x=c[f];if(m.mode===Rn.TRIANGLES||m.mode===Rn.TRIANGLE_STRIP||m.mode===Rn.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,v=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=_&&v?new br(b,x):new lt(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Rn.LINES)p=new _r(b,x);else if(m.mode===Rn.LINE_STRIP)p=new Yi(b,x);else if(m.mode===Rn.LINE_LOOP)p=new Mr(b,x);else if(m.mode===Rn.POINTS)p=new Sr(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Xb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ti(p,r),m.extensions&&is(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&is(s,d[0],r),d[0];let u=new an;r.extensions&&is(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(kt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new pn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let u=new ye;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new yr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],g=s.samplers[f.sampler],b=f.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],g=d[2],b=d[3],m=d[4],p=[];for(let _=0,v=u.length;_<v;_++){let M=u[_],w=f[_],E=g[_],y=b[_],T=m[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=n._createAnimationTracks(M,w,E,y,T);if(R)for(let N=0;N<R.length;N++)p.push(R[N])}let x=new Pr(r,void 0,p);return ti(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Yb)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,g=d[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ds:c.length>1?h=new an:c.length===1?h=c[0]:h=new wt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),ti(h,r),r.extensions&&is(n,h,r),r.matrix!==void 0){let d=new ye;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new an;n.name&&(r.name=s.createUniqueName(n.name)),ti(r,n),n.extensions&&is(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){let u=l[h];u.parent!==null?r.add(hf(u)):r.add(u)}let c=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof un||u instanceof Vt)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ki[r.path]===ki.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ki[r.path]){case ki.weights:h=di;break;case ki.rotation:h=fi;break;case ki.translation:case ki.scale:h=Pi;break;default:n.itemSize===1?h=di:h=Pi;break}let d=s.interpolation!==void 0?Hb[s.interpolation]:qi,u=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let b=new h(l[f]+"."+ki[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof fi?Mh:ic;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Jb(i,e,t){let n=e.attributes,s=new Wt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=wh(Js[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){let b=wh(Js[u.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new en;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function mf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Sh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Xe.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),ti(i,e),Jb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?qb(i,e.targets,t):i})}var Th=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),_=0;_<p.length;++_){var v=p.charCodeAt(_);x[_]=v>96?v-97:v>64?v-39:v+4}for(var M=0,_=0;_<p.length;++_)x[M++]=x[_]<60?n[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,M)}function l(p,x,_,v,M,w,E){var y=p.exports.sbrk,T=v+3&-4,R=y(T*M),N=y(w.length),L=new Uint8Array(p.exports.memory.buffer);L.set(w,N);var U=x(R,v,M,N,w.length);if(U==0&&E&&E(R,T,M),_.set(L.subarray(R,R+v*M)),y(R-y(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(_){var v=_.data;x.pending-=v.count,x.requests[v.id][v.action](v.value),delete x.requests[v.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([x],{type:"text/javascript"}),v=URL.createObjectURL(_),M=d.length;M<p;++M)d[M]=f(v);for(var M=p;M<d.length;++M)d[M].object.postMessage({});d.length=p,URL.revokeObjectURL(v)}function b(p,x,_,v,M){for(var w=d[0],E=1;E<d.length;++E)d[E].pending<w.pending&&(w=d[E]);return new Promise(function(y,T){var R=new Uint8Array(_),N=++u;w.pending+=p,w.requests[N]={resolve:y,reject:T},w.object.postMessage({id:N,count:p,size:x,source:R,mode:v,filter:M},[R.buffer])})}function m(p){var x=p.data;self.ready.then(function(_){if(!x.id)return self.close();try{var v=new Uint8Array(x.count*x.size);l(_,_.exports[x.mode],v,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(M){self.postMessage({id:x.id,count:x.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,_,v,M){l(r,r.exports.meshopt_decodeVertexBuffer,p,x,_,v,r.exports[c[M]])},decodeIndexBuffer:function(p,x,_,v){l(r,r.exports.meshopt_decodeIndexBuffer,p,x,_,v)},decodeIndexSequence:function(p,x,_,v){l(r,r.exports.meshopt_decodeIndexSequence,p,x,_,v)},decodeGltfBuffer:function(p,x,_,v,M,w){l(r,r.exports[h[M]],p,x,_,v,r.exports[c[w]])},decodeGltfBufferAsync:function(p,x,_,v,M){return d.length>0?b(p,x,_,h[v],c[M]):a.then(function(){var w=new Uint8Array(p*x);return l(r,r.exports[h[v]],w,p,x,_,r.exports[c[M]]),w})}}})();var Eh="LAKE_meshopt_delta";function Zb(i,{wordSize:e,steps:t,byteStride:n,count:s},r){let a={1:Uint8Array,2:Uint16Array,4:Uint32Array}[e];if(!a||n%e||!Array.isArray(t)||t.length<1||t.length>3)throw new Error("无效的顶点差分布局");let o=new a(i.buffer,i.byteOffset,i.byteLength/e);for(let l of r?t.slice().reverse():t){if(!Number.isInteger(l)||l<1||l>=s)throw new Error("无效的顶点差分步长");let c=l*n/e;if(r)for(let h=c;h<o.length;h++)o[h]+=o[h-c];else for(let h=o.length-1;h>=c;h--)o[h]-=o[h-c]}return i}function vf(i,e){Zb(i,e,!0)}var ss=document.getElementById("scene-data"),xf=ss.dataset.sky;function $b(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<t.length;n++)t[n]=e.charCodeAt(n);return t}function Qb(i){return{name:Eh,loadBufferView(e){let t=i.json.bufferViews[e].extensions?.[Eh];return t?i.getDependency("buffer",t.buffer).then(async n=>{let s=new Uint8Array(n,t.byteOffset,t.byteLength),r=await Th.decodeGltfBufferAsync(t.count,t.byteStride,s,t.mode);return vf(r,t),r.buffer}):null}}}async function bf(){let i=await ey(),{scene:e}=await new tc().setMeshoptDecoder(Th).register(Qb).parseAsync(i,"");return e}async function ey(){let i;if(ss.hasAttribute("data-src")){if(location.protocol==="file:")throw new Error("请双击上一级的「湖光来信.html」，或将 gallery 文件夹放到静态网站中访问。");let t=ss.dataset.src.split(" ");if(t.length>1)return ty(t);i=(await yf(t[0])).body}else{let t=$b(ss.textContent);ss.textContent="",i=new ReadableStream({start(n){n.enqueue(t),n.close()}})}if(!window.DecompressionStream)throw new Error("浏览器不支持场景解压，请使用新版浏览器。");let e=i.pipeThrough(new DecompressionStream("deflate"));return new Response(e).arrayBuffer()}async function ty(i){let e=Number(ss.dataset.bytes),t=ss.dataset.packed.split(" ").map(Number);if(!Number.isSafeInteger(e)||e<=0||t.length!==i.length||t.some(g=>!Number.isSafeInteger(g)||g<=0))throw new Error("缺少场景分片大小。");let n=new Uint8Array(e),s=Math.ceil(e/i.length),r=t.reduce((g,b)=>g+b),a=document.getElementById("status"),o=new AbortController,l=new Worker("shore.js"),c=0,h=-1,d=0,u=new Promise((g,b)=>{l.onerror=()=>b(new Error("无法启动场景解码器，请检查 shore.js。")),l.onmessage=({data:m})=>{if(m.error)return b(new Error(m.error));n.set(m.bytes,m.offset),++d===i.length&&g()}});async function f(g,b){let m=await yf(g,o.signal),p=new Uint8Array(t[b]),x=m.body.getReader(),_=0;for(;;){let{value:M,done:w}=await x.read();if(w)break;if(_+M.length>p.length)throw new Error("场景分片大小不符 "+g);p.set(M,_),_+=M.length,c+=M.length;let E=Math.floor(c*100/r);E!==h&&!a.dataset.state&&(h=E,a.textContent=h<100?"载入湖岸　"+h+"%":"正在展开三维场景…")}if(_!==p.length)throw new Error("场景分片不完整 "+g);let v=s*b;l.postMessage({input:p,offset:v,size:Math.min(s,e-v)},[p.buffer])}try{return await Promise.all([u,...i.map(f)]),n.buffer}finally{o.abort(),l.terminate()}}async function yf(i,e){let t=await fetch(i,{signal:e});if(t.ok)return t;let{status:n}=t;if(n===404)throw new Error(`未找到场景文件 ${i}（HTTP 404）。请确认已上传完整的场景目录后重试。`);let s=n===401||n===403?"请检查文件访问权限后重试。":"请检查静态网站服务和文件路径后重试。";throw new Error(`无法加载场景文件 ${i}（HTTP ${n}）。${s}`)}var _f=`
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
`;var Zs=16;function ny(i,e,t,n){let s=i.length-3;for(let r=0;r<4096;r++){let a=!0;for(let o=3;o<s;o+=3){let l=i[o]-i[o-3],c=i[o+1]-i[o-2],h=i[o+2]-i[o-1],d=i[o+3]-i[o],u=i[o+4]-i[o+1],f=i[o+5]-i[o+2],g=l*l+c*c+h*h,b=d*d+u*u+f*f,m=1-Math.min(n,.5*Math.min(g,b)/46e-5**2);d*l+u*c+f*h>=m*Math.sqrt(g*b)||(t[o-3]=t[o]=t[o+3]=1,a=!1)}if(a)return;e.set(i);for(let o=3;o<s;o+=3)if(t[o]){t[o]=0;for(let l=o;l<o+3;l++)i[l]+=.32*(e[l-3]+e[l+3]-2*e[l])}}throw Error("发丝曲线未能平滑")}function Mf(i,e,t,n){let{width:s,data:r}=i.image,a=s-1,o=s*4,l=Math.ceil(t/Zs),c=new Uint16Array(o*Zs*l),h=new Float64Array(3*s),d=h.slice(),u=new Uint8Array(h.length),f=new Float64Array(s),g=v=>Math.min(1,Math.max(v,0)),b=v=>v*v*(3-2*v),m=Float64Array.from(f,(v,M)=>b(g(M/(.16*a)))),p=Float64Array.from(f,(v,M)=>Math.sin(Math.PI*M/a)),x=Float64Array.from(f,(v,M)=>b(g((M/a-.67)/.33)));for(let v=0;v<t;v++){let[M,w,E,y,T,R,,,N,L,U]=e[v],I=M*4*o;for(let D=0;D<s;D++){let F=D/a,G=I+D*4,Y=G+o,O=Y+o,H=O+o,Z=Math.sin(6.9*F+R)+.37*Math.sin(16.28*F-2*R),se=w+y*F+(.034+.111*N)*Z,fe=Math.cos(se),De=Math.sin(se),Ne=De*r[G+3]+.044*De*De,ke=.5+.5*Math.cos(11*w+1.82*Z),J=E+.018*m[D]*Math.sin(12*F+R)+.024*Math.sin(4*se+1.7*F)+ke*.047*p[D]+.024*Math.sin(R+5.72*F),K=p[D]*(N*(.46+.224*Z)+.022*U),pe=L*(.13+.87*p[D]+.26*Z+.14*Math.sin(31.73*F+T)),Ae=fe*r[Y]+Ne*r[O],he=fe*r[Y+1]+Ne*r[O+1],ze=fe*r[Y+2]+Ne*r[O+2],bt=J+pe/Math.sqrt(Ae*Ae+he*he+ze*ze),Ge=U*.0025*x[D]/Math.sqrt(r[H]**2+r[H+1]**2+r[H+2]**2),Ye=bt*fe+.63*Math.cos(6.87*F-R)*K,tt=bt*Ne+.72*Math.sin(8.1*F+R)*K;for(let Oe=0;Oe<3;Oe++)h[3*D+Oe]=r[G+Oe]+r[Y+Oe]*Ye+r[O+Oe]*tt+r[H+Oe]*Ge}ny(h,d,u,n?.021:.036);for(let D=1;D<s;D++){let F=3*D;f[D]=f[D-1]+Math.sqrt((h[F]-h[F-3])**2+(h[F+1]-h[F-2])**2+(h[F+2]-h[F-1])**2)}for(let D=0;D<s;D++){let F=v*o+4*D;for(let G=0;G<3;G++){let Y=Math.round((h[D*3+G]-r[I+4*D+G])*25e4)+32768;if(!(Y>=0&&Y<=65535))throw Error("发丝超出导向截面范围 "+M+"/"+v);c[F+G]=Y}c[F+3]=Math.round(f[D]*65535/f[a])}}let _=new cn(c,s*Zs,l,Ws,Fi);return _.magFilter=_.minFilter=dt,_.needsUpdate=!0,_}var sc=1.274,Sf=Math.PI*2;function $s(i){if(!Array.isArray(i)||i.length<4||!i.every(o=>Array.isArray(o)&&o.length===3&&o.every(Number.isFinite)))throw new Error("模型中的环湖路线缺少有效的三维坐标");let e=i.map(o=>new P().fromArray(o));if(e.some((o,l)=>o.equals(e[(l+1)%e.length])))throw new Error("环湖路线中有重复的相邻路点");let t=new Tr(e,!0);t.arcLengthDivisions=e.length*8;let n=t.getLength(),s=o=>t.getPointAt(o/n-Math.floor(o/n)),r=(o,l)=>s(o+l).sub(s(o-l));function a(o){let l=sc*.5*sc/r(o,sc*.5).length(),c=s(o-l),h=s(o+l),d=c.clone().lerp(h,.724/sc),u=h.sub(c),f=Math.atan2(-u.z,u.x),g=f+Sf*Math.round(o/n-f/Sf),b=Math.atan2(u.y,Math.hypot(u.x,u.z)),m=new at().setFromEuler(new kn(0,g,b,"YXZ")),p=r(o-l,.12),x=r(o+l,.12),_=Math.atan2(p.z*x.x-p.x*x.z,p.x*x.x+p.z*x.z)/(2*l);return{position:d,quaternion:m,yaw:g,curvature:_}}return{length:n,at:a}}var wf=2*Math.PI/360,Ie=i=>wf*Math.round(i/wf);function Rh(i,e){let t=i%360,n=Math.max(0,(t-e)/(360-e)),s=Math.round(360/e)*e-360;return(t+s*n*n*(3-2*n))%e}var rc=kt.smoothstep;function Af(i,e){let t=rc(i,63,93),n=rc(i,156,190),s=rc(i,243,272),r=rc(i,316,345);return e.set(t-n,n-s,s-r)}var Tf=`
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
`,Ef=`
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
`;var Qs=Object.freeze({clear:0,fog:54,autumn:108,rain:149,snow:220,spring:279,summer:0,winter:220}),er=`
vec3 lakeLight(vec3 paint,vec3 climate) {
  float light=dot(paint,vec3(.26,.61,.13));
  vec3 fog=paint*vec3(.978,1.008,1.09)+vec3(.004,.009,.021);
  vec3 rain=paint*vec3(.666,.756,.912)+vec3(.008,.014,.027);
  rain+=vec3(.084,.114,.134)*smoothstep(.52,1.08,light);
  vec3 snow=paint*vec3(.897,.969,1.091)+vec3(.013,.022,.045);
  return paint+(fog-paint)*climate.x+(rain-paint)*climate.y+(snow-paint)*climate.z;
}
`,Ch=`
uniform vec3 banks[3], air, fronts;
uniform float season;
vec3 groundClimate(vec2 xz) {
  vec3 d = vec3(distance(xz,banks[0].xy),distance(xz,banks[1].xy),distance(xz,banks[2].xy));
  d /= vec3(banks[0].z,banks[1].z,banks[2].z);
  return fronts*(1.-smoothstep(vec3(.35),vec3(1.),d));
}
`,Jr=`
${Ch}
${Tf}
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
      float tau=fronts[i]*(wet?.0106:.0091*year.y)*max(.0,len-2.)*density*farBank;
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
    c=mix(c,c*vec3(.25,.281,.303)+rain*.74,air.y);
    vec3 snow=mix(vec3(.966,.765,.744),vec3(.156,.323,.642),h);
    c=mix(c,c*vec3(.683,.661,.733)+snow*.407+gap*.113,air.z);
  }
  return aerialWash(c,eye,d,2200.);
}
`,Df=`
vec3 raindrop(vec2 id,int layer,float ahead,out vec3 random) {
  random=textureLod(vapour,(id+.5)/128.,0.).rgb;
  float t=season*(layer==0?512.:768.)/${360 .toFixed(2)}+random.x;
  vec2 phase=id+floor(t+ahead)*vec2(13.,17.);
  vec2 centre=.314+.372*textureLod(vapour,(phase+.5)/128.,0.).rg;
  return vec3(centre,fract(t+ahead)-ahead);
}
`,Ph=`
${Df}
vec3 rainRings(vec2 p,float footprint) {
  vec3 result=vec3(0.);
  for(int i=0;i<2;i++) {
    float scale=i==0?1.91:3.48;
    vec2 xy=p*scale+vec2(.493,-1.62)*float(i);
    vec3 noise;
    vec3 drop=raindrop(floor(xy),i,.0,noise);
    vec2 offset=fract(xy)-drop.xy;
    float r=length(offset);
    float age=drop.z;
    float radius=(.191+.131*noise.b)*sqrt(age);
    float a=scale*footprint;
    float w=.0051+.39*a;
    float crest=r-radius;
    float ring=1.-smoothstep(w,2.81*w,abs(crest));
    float tail=1.-smoothstep(w,2.3*w,abs(crest+.065));
    float sparkle=dot(offset/max(.001,r),vec2(.649,.761));
    float anisotropy=.25+.75*smoothstep(-.4,.83,sparkle);
    float energy=(1.-smoothstep(.013,.092,a))*(1.-smoothstep(.1,.94,age))*(.46+.71*noise.g);
    float shine=1.-smoothstep(.012,.034+w,r);
    result.xy+=offset/max(.001,r)*(ring-.46*tail)*energy;
    result.z+=((.86*ring+.26*tail)*anisotropy+1.98*shine*(1.-smoothstep(.02,.177,age)))*energy;
  }
  return result;
}
`,Lf=`
${Ef}
uniform sampler2D puddle;
varying float lane;
uniform vec2 pixels;
uniform bool mirrorPass;
${Ph}
vec3 puddles(vec3 c,vec2 p,float footprint,float wet) {
  float grit=noise2(p*29.);
  float mud=noise2(p*3.12)*.24+noise2(p*1.28)*.46+noise2(p*.671)*.29;
  float gravelBand=noise2(vec2(lane*7.1+p.x*.64,p.x*1.27-p.y*2.11));
  float pool=smoothstep(.485,.604,.79*mud+.24*gravelBand+.041*grit-.128*(1.-wet)+.005*abs(lane));
  vec3 hits=rainRings(p,footprint);
  vec2 uv=gl_FragCoord.xy/pixels;
  float current=(noise2(p*16.+passingClouds()*957.)-.5)*.0036;
  float edge=.0081*(noise2(p*vec2(7.2,61.)+passingClouds()*923.)-.5);
  vec2 q=uv+hits.xy*.0067+vec2(current,edge);
  vec4 image=textureLod(puddle,q,0.);
  vec3 reflected=mix(vec3(.052,.103,.214),vec3(.478,.679,.762),.23*grit+.77*mud);
  reflected=mix(reflected,image.rgb,image.a);
  vec3 gravel=c*vec3(.194,.295,.494)+vec3(.017,.024,.048);
  vec3 slick=mix(gravel,reflected,.129+.63*pool);
  slick*=.928+.134*grit;
  slick+=vec3(.075,.112,.129)*pow(4.*pool*(1.-pool),3.);
  slick+=vec3(.217,.338,.602)*hits.z*(.183+.69*pool);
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
  if(twig)snow=clamp(snow+.099*weight,0.,1.);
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
  float frost=year.y*(.877+.123*positionClimate.z);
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
`,Rf=`
${Ch}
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
  vec3 box=vec3(28.,14.,28.);
  float phase=season/${360 .toFixed(2)};
  float turn=seed.w*6.2831853;
  float size=fract(257.*seed.x+.51*seed.z);
  #ifdef SNOW
    float sweep=phase*6.2831853*floor(51.+seed.z*48.)+turn;
    float lift=sin(2.*sweep+turn);
    float spin=cos(sweep);
    vec3 rate=vec3(8.,-floor(14.+seed.w*23.),5.);
    vec3 drift=vec3(.31*spin,.075*lift,.45*sin(sweep))+vec3(.49,.02,.256)*sin(31.415927*phase+6.*seed.y);
  #else
    vec3 rate=vec3(35.,-floor(198.+seed.w*73.),11.);
    vec3 drift=vec3(.23,0.,.114)*sin(37.699112*phase+turn);
  #endif
  // Wrap only outside the feathered edge of the cell. Centres travel in
  // world space, so camera motion creates parallax instead of dragging rain.
  vec3 delta=(fract(seed.xyz+rate*phase+(drift-cameraPosition)/box+.5)-.5)*box;
  vec3 p=cameraPosition+delta;
  vec3 view=(viewMatrix*vec4(p,1.)).xyz;
  float z=-view.z;
  float edge=max(abs(delta.y)*2.,length(delta.xz));
  float window=(1.-smoothstep(9.,13.9,edge))*smoothstep(.41,1.52,z);
  vec3 eye=(riderInverse*vec4(cameraPosition,1.)).xyz;
  vec3 ray=normalize(mat3(riderInverse)*delta);
  float guard=max(faceCover(vec3(-.014,1.51,0.),eye,ray),faceCover(vec3(-.81,1.11,.02),eye,ray));
  float front=smoothstep(-.43,.18,length(eye-vec3(-.221,1.2,0.))-z);
  window*=1.-.936*guard*front;
  float px=max(.000001,2.*z/(pixels.y*projectionMatrix[1][1]));
  vec2 q=position.xy;
  #ifdef SNOW
    float span=mix(.0041,.027,pow(size,2.68));
    float width=max(px*1.32,span*(.86+.14*lift));
    view.xy+=q*width;
    float a=turn+sweep;
    uvDrop=mat2(cos(a),sin(a),-sin(a),cos(a))*q;
    density=window*groundClimate(p.xz).z*smoothstep(.0,.035,air.z)*(.627+.371*seed.y)*min(1.,span/width);
    flake=smoothstep(.824,.973,size)*smoothstep(2.,5.,span/px);
  #else
    vec2 along=normalize((mat3(viewMatrix)*(box*rate)).xy+vec2(.00001));
    float span=.00081+.0016*size;
    float width=max(px*1.1,span);
    vec2 axes=vec2(along.y,-along.x);
    view.xy+=axes*width*q.x+along*(.056+.061*seed.y)*q.y;
    uvDrop=q;
    density=window*groundClimate(p.xz).y*smoothstep(.0,.035,air.y)*(.256+.35*size)*min(1.,span/width);
    flake=size;
  #endif
  gl_Position=projectionMatrix*vec4(view,1.);
}
`,Cf=`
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
    float alpha=mix(.192*halo+.808*core,.374*halo+.626*crystal,flake);
    vec3 ink=mix(vec3(.439,.716,1.),vec3(1.156,1.174,1.196),core);
  #else
    float head=smoothstep(-1.,.89,p.y);
    float line=1.-smoothstep(.13,.957,abs(p.x)*(.97-.163*head));
    float alpha=line*sqrt(max(.0,head))*(1.-smoothstep(.839,1.,p.y));
    vec3 ink=mix(vec3(.334,.661,.837),vec3(.871,1.101,1.24),head);
  #endif
  gl_FragColor=vec4(ink,alpha*density);
  #include <colorspace_fragment>
}
`,Pf=`
${Ch}
uniform mat4 riderInverse;
uniform sampler2D vapour;
uniform vec3 wheels;
uniform vec2 pixels;
attribute vec4 seed;
varying vec2 local;
varying float energy,kind;
${Df}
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
    float lift=.26+.97*pow(size,2.)+.24*water;
    float lateral=side*(.39+.974*abs(seed.z-.5));
    float along=wheels.z*(.46+.78*seed.x);
    vec3 p=vec3(seed.w<.5?wheels.x:wheels.y,.005,.018*side);
    p+=t*vec3(-along,lift-4.905*t,lateral);
    vec3 view=(viewMatrix*vec4(body+frame*p,1.)).xyz;
    float span=(.0013+.0033*seed.z)*(1.+.77*air.z);
    float px=max(.00001,-2.*view.z/(pixels.y*projectionMatrix[1][1]));
    vec2 dir=normalize((mat3(viewMatrix)*frame*vec3(-along,lift-9.81*t,lateral)).xy+vec2(.0001));
    view.xy+=max(px,span)*(quad.x*vec2(dir.y,-dir.x)+quad.y*dir*(1.4+1.7*water));
    energy=(water+.827*air.z)*min(1.,span/px)*smoothstep(.0,.029,t)*(1.-smoothstep(.03,.181,t))*smoothstep(.0,.023,p.y);
    kind=1.;
  #else
    vec2 cell=vec2(float(gl_InstanceID%40),float(gl_InstanceID/40))-20.;
    vec2 id=floor(cameraPosition.xz*1.91)+cell;
    vec3 rnd;
    vec3 drop=raindrop(id,0,.218,rnd);
    vec2 xz=(id+drop.xy)/1.91;
    vec3 u=(riderInverse*vec4(xz.x,body.y,xz.y,1.)).xyz;
    vec3 f=frame[0];
    bool lake=u.z<-4.;
    float bank=1.-smoothstep(1.287,1.564,abs(u.z));
    float road=bank*(1.-smoothstep(3.1,4.39,abs(u.x)));
    float level=lake?-.48:body.y+f.y*u.x;
    float extent=1.-smoothstep(7.2,9.96,distance(cameraPosition.xz,xz));
    energy=extent*air.y*(lake?1.:road);
    float t=drop.z*${360 .toFixed(2)}/512.;
    vec3 fall=vec3(2.53,-9.23,.713);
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
      view.y+=(.013+.019*rnd.z)*max(.0,lift);
      view.xy+=quad*vec2(.014+.027*age,.025)*(.76+.55*rnd.y);
      energy*=.91*(1.-smoothstep(.31,1.,age));
      kind=2.;
    }
  #endif
  if(energy<.006)gl_Position=vec4(0.,0.,2.,1.);
  else gl_Position=projectionMatrix*vec4(view,1.);
}
`,If=`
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
`;function ac(i,e,t,n,s,r,a){let o=Ih(i,e,t,s,r,a),l=Float32Array.from({length:4*t},n);return o.geometry.setAttribute("seed",new tn(l,4)),o}function Ih(i,e,t,n,s,r){let a=new gi;a.setIndex([0,1,2,0,2,3]),a.setAttribute("position",new nt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.instanceCount=t;let o=new Qe({uniforms:e,defines:n,vertexShader:s,fragmentShader:r,transparent:!0,depthWrite:!1}),l=new lt(a,o);return l.name=i,l.frustumCulled=!1,l.renderOrder=24,l.visible=!1,l}function Ff(i,{road:e,drive:t},n){let s=$s(e);function r(y,T){let{position:R}=s.at(s.length*y/360);return new P(R.x,R.z,T)}let a=[r(Qs.fog,128),r(Qs.rain,116),r(Qs.snow,131)],o=new P,l=new P,c=73031,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296),d=Uint8Array.from({length:16384*4},()=>256*h()),u=new cn(d,128,128);u.wrapS=u.wrapT=hn,u.magFilter=u.minFilter=mt,u.needsUpdate=!0;let f={value:0},g={value:new P},b={season:f,year:g,fronts:{value:l},air:{value:o},banks:{value:a},vapour:{value:u}},m={value:new P(t.hubs[0],t.hubs[1],s.length/360)},p={...b,wheels:m,riderInverse:n.riderInverse,pixels:n.pixels},x=ac("Northern bay · rain",p,48190,h,{},Rf,Cf),_=ac("Western woods · snow",p,71200,h,{SNOW:1},Rf,Cf),v=ac("Rain · impacts",p,1600,h,{},Pf,If),M=ac("Wheel spray",p,257,h,{TYRES:1},Pf,If);i.add(x,_,v,M);let{smoothstep:w}=kt;function E(y,T,R){f.value=R%360,Af(y==="figure"?0:f.value,g.value),l.set(1,w(g.value.x,0,.39),w(g.value.y,0,.42));let N=y==="figure"?0:1-w(T.y,17,64);for(let L=0;L<3;L++){let{x:U,y:I,z:D}=a[L],F=Math.hypot(T.x-U,T.z-I);o.setComponent(L,(1-w(F/D,.35,1))*N)}return o.multiply(l),x.visible=o.y>0,_.visible=o.z>0,v.visible=x.visible,M.visible=x.visible||_.visible,x.visible}return{uniforms:b,update:E}}var vn={shear:.38,lift:.05,first:6.52,second:10.1},Dh=`
  vec3 trail(vec3 rest, inout vec3 n, float clock, float pedal, float fly) {
    float d=-.053-rest.x;
    float contact=smoothstep(.328,.612,d)*(1.-smoothstep(.873,1.116,d))*(1.-smoothstep(1.404,1.538,rest.y));
    float gain=smoothstep(.063,1.11,d)*(1.-.731*contact);
    vec2 section=mix(vec2(1.46,0.),rest.yz,${vn.shear});
    float delay=-3.94*d+.87*section.x+2.27*section.y+${Ie(2.16).toFixed(9)}*clock;
    float crosswind=.089*(.881+.246*cos(clock*${Ie(.837).toFixed(9)}))*smoothstep(.18,1.344,d)*(1.-.504*contact);
    vec2 drift=crosswind*vec2(.256*cos(delay),sin(delay));
    float a=-${vn.first}*d+6.8*section.y+2.7*section.x+${Ie(4.87).toFixed(9)}*clock+.31*sin(pedal);
    float b=-${vn.second}*d-6.2*section.x+4.1*section.y+${Ie(7.34).toFixed(9)}*clock;
    float lift=${vn.lift}*(.862+.236*sin(clock*${Ie(2.64).toFixed(9)}))*gain;
    n.x-=lift*(n.y*(${vn.first}*cos(a)+.387*${vn.second}*cos(b))+n.z*(.52*${vn.second}*cos(b)-.58*${vn.first}*sin(a)));
    n.x-=3.94*crosswind*(n.z*cos(delay)-.256*n.y*sin(delay));
    rest.yz+=(drift+lift*vec2(sin(a)+.387*sin(b),.58*cos(a)+.52*sin(b)))*(1.+.24*fly);
    return rest;
  }
`,Uf=`
  vec3 tipWind(vec3 p, inout vec3 n, float clock, float anchor) {
    float f=.0163*smoothstep(.006,.196,anchor-p.y);
    float angle=26.*p.y+8.89*p.x+6.12*p.z+clock*${Ie(5.69).toFixed(9)};
    vec2 wave=f*vec2(sin(angle),cos(angle));
    n.y-=14.5*(n.x*wave.y-.631*n.z*wave.x);
    return p+vec3(wave.x,.521*wave.y,.631*wave.y);
  }
`,iy=`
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
  ${Dh}
  vec3 wind(vec3 rest,float t,float fly) {
    #if LONG
      vec3 unused=vec3(0.);
      rest=trail(rest,unused,seconds,phase,fly);
    #else
      float flutter=sin(${Ie(7.78).toFixed(9)}*seconds-7.41*t+2.1*variation.y);
      float freeEnd=smoothstep(.38,1.,t)*(.00029+.0014*fly);
      rest+=vec3(-.46*flutter,.47*flutter+.32*sin(12.*t+${Ie(9).toFixed(9)}*seconds),.71*flutter)*freeEnd;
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
    ivec2 start=ivec2((gl_InstanceID%${Zs})*width,gl_InstanceID/${Zs});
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
`,sy=`
  varying vec3 colour;
  varying float opacity;
  varying float across;
  varying vec3 worldP;
  uniform vec3 air;
  ${er}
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
`;function ry(i,e){let t=e+1,n=new Float32Array(i.length*t*16);for(let r=0;r<i.length;r++){let[,a,o,,l]=i[r];for(let c=0;c<=e;c++){let h=(l.length-1)*c/e,d=Math.min(Math.floor(h),l.length-2),u=h-d,f=l[Math.max(0,d-1)],g=l[d],b=l[d+1],m=l[Math.min(d+2,l.length-1)],p=(r*4*t+c)*4;for(let x=0;x<9;x++){let _=p+4*t*Math.floor(x/3)+x%3;n[_]=g[x]+.5*u*(b[x]-f[x]+u*(2*f[x]-5*g[x]+4*b[x]-m[x]+u*(3*(g[x]-b[x])+m[x]-f[x]))),x<3&&(n[p+12*t+x]=b[x]-f[x]+u*(2*(2*f[x]-5*g[x]+4*b[x]-m[x])+3*u*(3*(g[x]-b[x])+m[x]-f[x])))}n[p+3]=o,n[p+8*t+3]=a}}let s=new cn(n,t,i.length*4,jt,Xt);return s.magFilter=s.minFilter=dt,s.needsUpdate=!0,s}var oc=5;function Nf(i,e,t,n,{nearDepth:s,nearLight:r,air:a}){let o=t?33792:81155,l=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,c=t?n?139:107:n?76:54,h=[],d=[],u=[];for(let _=0;_<=c;_++){h.push(_,-1,_/c,_,1,_/c);let v=2*_;_&&d.push(v-2,v-1,v,v,v-1,v+1)}let f=new gi;f.setAttribute("position",new nt(Float32Array.from(h),3)),f.setIndex(d),e.forEach(([,_,,v,M],w)=>{let E=Math.max(...M.map(T=>Math.hypot(T[3],T[4],T[5]))),y=Math.round((t?12e3:19100)*E+(v?30:80));for(let T=0;T<y;T++){let N=l()>.971?l()**2:0,L=.984+.104*l()**2+N*.147,U=Math.PI*2*(T+l())/y,I=Math.min(1,[1.06,.811,1.12,.643][_]*(.058+.98*l())),D=(91e-6+263e-6*l()**1.86)*(t?1.38:1)*(v?.82:1),F=(t?.00113:38e-5)*(.176+.824*l())+N*(t?.0071:.0023);u.push([w,U,L,l()*.414-.207,l()*2-1,l()*6.283,D,I,N,F,l()*2-1])}});for(let _=u.length-1;_>0;_--){let v=Math.floor(l()*(_+1));[u[_],u[v]]=[u[v],u[_]]}for(let[_,v,M]of[["follicle",0,4],["variation",4,4],["slip",8,3]])f.setAttribute(_,new tn(Float32Array.from(u.flatMap(w=>w.slice(v,v+M))),M));let g=ry(e,c),b=Math.floor(u.length*(n?1:t?.32:.49)),m={nearDepth:s,nearLight:r,air:a,guides:{value:g},strands3D:{value:Mf(g,u,b,t)},seconds:{value:0},phase:{value:0},viewport:{value:new Se}},p=new Qe({vertexShader:iy,fragmentShader:sy,defines:{LONG:t?1:0},uniforms:m,transparent:!0,depthTest:!0,depthWrite:!1,side:Mt});p.forceSinglePass=!0;let x=new lt(f,p);return x.name=t?"Trailing silk":"Parted copper",x.frustumCulled=!1,x.renderOrder=15,x.layers.enable(oc),i.add(x),f.instanceCount=b,x.onBeforeRender=(_,v,M)=>{let w=_.domElement;m.viewport.value.set(w.width,w.height);let E=M.isOrthographicCamera?1:M.position.distanceTo(i.localToWorld(x.position.clone().set(.06,1.61,0))),y=M.projectionMatrix.elements[5]*w.height/(2*E);f.instanceCount=Math.floor(b*Math.min(1,Math.max(.16,y/(t?1110:1760))))},(_,v,M)=>{x.visible=M!=="lake"&&M!=="water"&&M!=="town",m.seconds.value=_,m.phase.value=v}}function kf(i,e,t){if(!e?.length)throw new Error("没有找到发丝导向曲线，请重新生成模型。");let n=i.get("locks").children[0].material.uniforms,s=Nf(i.get("head"),e.filter(([a])=>!a),!1,t,n),r=Nf(i.get("locks"),e.filter(([a])=>a),!0,t,n);return(a,o,l)=>{s(a,o,l),r(a,o,l)}}function Of(i,e){if(e===1){if(i.startsWith("Pearl lawn"))return 30;if(i==="Sunset faille")return 31;if(i.startsWith("Cacao velvet"))return 32;if(i.startsWith("Lemon gilt"))return 33;if(i.startsWith("Cloisonne"))return 34}if(/Ivory cotton|Lace • vanilla|Tangerine twill/.test(i))return 13;if(/Espresso ribbon|Plum satin|Dark roast silk|Cocoa silk|Cloud silk/.test(i))return 14}var zf=`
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
`;function Bf(i,e){if(i==="Pacific silk · whale")return 39;if(i.startsWith("Hydrangea"))return 24;if(i==="Filaments · indigo satin")return 35;if(i==="Bows · gentian")return 36;if(i==="Steamed rice · grains"||i==="Shiromai")return 37;if(i==="Rice bowl · white glaze")return 38}var Gf=`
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
`,Vf=`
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
        vec2 g=q+.341*gaze+.017*vec2(sin(${Ie(2.58).toFixed(9)}*seconds),cos(${Ie(2.1).toFixed(9)}*seconds));
        vec2 halo=mat2(.915,.403,-.403,.915)*(g-vec2(-.335,-.493));
        c+=vec3(.281,.256,.31)*spot(halo,vec2(.0),vec2(.41,.239));
        c=mix(c,vec3(.346,.459,.988),.447*dotAt(g,vec2(.214,-.554),vec2(.308,.152)));
        c+=vec3(.17,.142,.208)*spot(g,vec2(.26,-.574),vec2(.327,.26));
        float pin=.211+.034*sin(${Ie(3.671).toFixed(9)}*seconds);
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
`,Hf=`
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
`;function Wf(i,e,t){let n=t.map(({origin:[r,a,o],angle:l,places:c})=>{let h=e.filter(({userData:{part:g,screened:b}})=>g===8&&b&&Math.abs(r-b[0])<1e-4&&Math.abs(o-b[1])<1e-4);if(!h.length)throw new Error("花田缺少对应的植被模型。");let d=new ye().makeRotationY(-l).multiply(new ye().makeTranslation(-r,-a,-o)),u=c.map(([g,b,m,p,x,_,v])=>({x:g,z:m,matrix:new ye().makeRotationY(p+l).scale(new P(x,_,v)).setPosition(g,b,m)})),f=h.map(g=>{let b=g.material.clone();b.uniforms=g.material.uniforms,b.defines={CLUSTER:1};let m=new Ki(g.geometry,b,c.length);return m.name="Flowers · "+g.name,m.frustumCulled=!1,i.add(m),{copy:m,anchor:new ye().multiplyMatrices(d,g.matrixWorld)}});return{plots:u,siblings:f}}),s=new ye;return(r,a)=>{let o=r==="ride"||r==="basket"||r==="face"||r==="water";for(let{plots:l,siblings:c}of n){let h=0;if(o){for(let{x:d,z:u,matrix:f}of l)if(!((a.x-d)**2+(a.z-u)**2>1936)){for(let{copy:b,anchor:m}of c)s.multiplyMatrices(f,m),b.setMatrixAt(h,s);h++}}for(let{copy:d}of c)d.visible=h>0,d.count=h,h&&(d.instanceMatrix.needsUpdate=!0)}}}function ay(i,e){let t=[],n=[],s=[];function r(l,c,h,d,u){return t.push(l,c,h),n.push(d,u),t.length/3-1}function a(l,c,h){let d=Math.cos(c),u=Math.sin(c),f;for(let[g,b,m,p,x]of l){let _=t.length/3;for(let v of[-1,0,1]){let M=b*v*h,w=g*h;r(d*M+u*w,d*w-u*M,m+x*v*v+.043*v*M*w,p,v)}if(f!==void 0)for(let v=0;v<2;v++){let M=f+v;s.push(M,M+1,M+3,M+1,M+4,M+3)}f=_}}if(i){let l=[[0,.017,0,.41,0],[.181,.087,.034,.39,-.039],[.439,.171,.025,.56,-.08],[.413,.084,.031,.63,-.069],[.638,.126,.088,.76,-.088],[.605,.064,.078,.67,-.075],[.805,.073,.147,.91,-.079],[.779,.043,.143,.85,-.052],[1,.001,.247,.93,-.002]];for(let c=-3;c<=3;c++)a(l,c*.699,1-c*c*.052);a([[0,.021,0,.12,0],[.37,.016,.03,.09,0],[.706,.007,.011,.08,0]],Math.PI,1)}else{let l=[[0,.019,0,.13,0],[.294,.172,.037,.49,.05],[.604,.341,.084,.72,.099],[.823,.337,.178,.89,.078],[.961,.204,.237,.96,.047],[.914,.002,.226,.98,.035]],c=[[0,.054,0,.47,.01],[.25,.294,.026,.62,.1],[.55,.363,.086,.82,.196],[.801,.321,.229,.92,.156],[.979,.177,.304,.93,.047],[.903,.001,.247,.97,.023]];if(e){for(let d=0;d<5;d++)a(l,d*1.256637,1+.083*Math.sin(4*d));let h=r(0,0,.119,2,0);for(let d=0;d<=9;d++){let u=d*Math.PI*2/9,f=r(.157*Math.cos(u),.157*Math.sin(u),.072,2,0);d&&s.push(h,f-1,f)}}else a(c,0,1)}let o=new gi;return o.setAttribute("position",new nt(Float32Array.from(t),3)),o.setAttribute("tint",new nt(Float32Array.from(n),2)),o.setIndex(s),o}var oy=`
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
  float d=clamp(dot(h,ray),.0,depth);
  return length(h-ray*d);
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
    float radius=.024+.034*size;
  #else
    float growth=smoothstep(bulb*.824,bulb*.824+.168,year.z);
    float radius=.017+.017*size;
  #endif
  #ifdef DRIFT
    vec3 box=vec3(21.,8.4,21.);
    float id=fract(seed.w*33.7);
    float wave=cycle*floor(113.+129.*id)+spin;
    float wobble=cycle*floor(46.+seed.z*79.)+tilt;
    float angle=tau*seed.x;
    // Continuous trajectories in world space. Wrap only outside the
    // feathered cell. Flutter recedes and then falls in the eddy.
    vec3 rate=vec3(floor(6.+seed.w*8.),-floor(17.+12.*seed.y),floor(2.+seed.z*5.));
    #ifdef MAPLE
      rate.y-=6.;
    #endif
    vec3 sway=vec3(.315*sin(wobble)+.13*cos(wave),.168*cos(wobble)+.038*sin(wave),
                   .41*cos(wobble+angle)+.119*sin(wave));
    vec3 delta=(fract(seed.xyz+rate*loop+(sway-cameraPosition)/box+.5)-.5)*box;
    place=cameraPosition+delta;
    float depth=length(delta);
    float height=(riderInverse*vec4(place,1.)).y;
    growth*=smoothstep(.09,.32,height)*(1.-smoothstep(7.6,10.3,max(2.5*abs(delta.y),length(delta.xz))));
    growth*=smoothstep(.85,1.93,depth);
    vec3 eye=(riderInverse*vec4(cameraPosition,1.)).xyz;
    vec3 ray=mat3(riderInverse)*normalize(delta);
    float face=min(distanceToFace(vec3(-.018,1.526,0.),eye,ray,depth),
                   distanceToFace(vec3(-.812,1.126,.03),eye,ray,depth));
    growth*=smoothstep(.187,.345,face);
    growth*=1.-.86*air.y;
    blade.y-=.58;
    blade.xy=rot(spin+cycle*floor(61.+seed.y*229.))*blade.xy;
    blade.yz=rot(.918+.684*cos(wave)+tilt)*blade.yz;
    blade.xz=rot(angle+.54*sin(wobble))*blade.xz;
    glow=.84+.16*cos(wave+.38);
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
`,cy=`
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
`;function ly(i,e){let t=new P,n=[];for(let s of i){let r=s.userData.screened;if(!r||r[2]<.46||r[2]>.91||s.material.name!=="Summer garden")continue;let{position:a}=s.geometry.attributes,o=[],l=e(),c=r[2]===.63||r[2]===.67?1280:468;for(let h=0;h<c;h++)if(t.fromBufferAttribute(a,Math.floor((h+l)*a.count/c)).applyMatrix4(s.matrixWorld),!(t.y>3.65&&e()>.27)&&(o.push(t.x,t.y,t.z),t.y<3.8&&e()>.35)){let d=e()*Math.PI*2;o.push(t.x+.041*Math.cos(d),t.y-.032*e(),t.z+.041*Math.sin(d))}o.length&&n.push({x:r[0],z:r[1],coverage:s.material.uniforms.coverage,points:Float32Array.from(o)})}if(!n.length)throw Error("岸边的树冠缺少可供着花的网格。");return n}function hy(i,e,t){let n=i.find(c=>c.material.name==="Sun-washed sandy path");if(!n)throw Error("找不到供枫叶和花瓣落地的环湖步道。");let s=n.geometry.attributes.position,r=(c,h)=>new P().fromBufferAttribute(s,c+e*h).applyMatrix4(n.matrixWorld),a=[],o,l;for(let c=0;c<e;c++){let h=(c+1)%e,d=r(c,2),u=r(h,2);c%16===0&&(o=[],l={x:d.x,z:d.z,points:o},a.push(l));let f=4+Math.floor(t()*9);for(let g=0;g<f;g++){let b=t(),m=t()<.5?0:4,p=r(c,m).lerp(r(h,m),b),x=.028+.94*(1-t()**2.93),_=d.clone().lerp(u,b).lerp(p,x);o.push(_.x,_.y+.0019+t()*.0017,_.z)}}return a.map(c=>({...c,points:Float32Array.from(c.points)}))}function uy(i,e,t,n,s){let r=ay(t,n==="BRANCH"),a=Float32Array.from({length:s*4},()=>e());r.setAttribute("seed",new tn(a,4)),n!=="DRIFT"&&r.setAttribute("home",new tn(new Float32Array(s*3),3)),r.instanceCount=s;let o={[n]:1};t&&(o.MAPLE=1);let l={};for(let d of["year","air","season","riderInverse","mirrorPlane","mirrorPass","farDepth","nearDepth","farLight","nearLight"])l[d]=i[d];let c=new Qe({vertexShader:oy,fragmentShader:cy,side:Mt,defines:o,uniforms:l}),h=new lt(r,c);return h.name=(t?"Momiji":"Sakura")+" · "+n,h.frustumCulled=!1,h.visible=!1,h}function qf(i,e,t,n){let s=918321,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),a=ly(e,r),o=hy(e,t.stations.value,r);for(let c of[...a,...o])c.seeds=Float32Array.from({length:c.points.length/3*4},()=>r());let l=[];for(let c of[!1,!0])for(let h of["BRANCH","DRIFT","GROUND"]){let d=h==="BRANCH"?a:h==="GROUND"?o:null,u=d?d.reduce((g,b)=>g+b.points.length/3,0):c?1410:2710,f=uy(t,r,c,h,u);h==="BRANCH"&&f.layers.enable(n),l.push({mesh:f,maple:c,records:d}),i.add(f)}return(c,h)=>{let d=t.year.value,u=c!=="figure"&&c!=="lake"&&c!=="town";for(let{mesh:f,maple:g,records:b}of l){if(f.visible=u&&(g?d.x:d.z)>.001,!f.visible||!b)continue;let m=f.geometry,p=m.attributes.home,x=0;for(let _ of b)(_.x-h.x)**2+(_.z-h.z)**2>576||_.coverage&&_.coverage.value<.96||(p.array.set(_.points,x),m.attributes.seed.array.set(_.seeds,x/3*4),x+=_.points.length);if(m.instanceCount=x/3,f.visible=x>0,x)for(let _ of[p,m.attributes.seed])_.clearUpdateRanges(),_.addUpdateRange(0,m.instanceCount*_.itemSize),_.needsUpdate=!0}}}function dy(i){let e=i.geometry.getAttribute("position");if(!e||e.count!==4097)throw new Error("湖面模型缺少完整的 4096 段岸线");i.updateWorldMatrix(!0,!1);let t=new P().fromBufferAttribute(e,0).applyMatrix4(i.matrixWorld),n=new P,s=e.count-1,r=new Float64Array(s+1),a=new Float32Array(s*4);for(let l=0;l<s;l++){n.fromBufferAttribute(e,l+1).applyMatrix4(i.matrixWorld).sub(t),a[4*l]=n.x,a[4*l+1]=n.z;let c=Math.atan2(n.x,n.z)/(2*Math.PI);r[l]=c<0?c+1:c}r[s]=1;for(let l=0,c=0;l<s;l++){let h=l/s;for(;r[c+1]<h;)c++;let d=(h-r[c])/(r[c+1]-r[c]);a[4*l+2]=(c+d-l)/s}for(let l=0;l<s;l++){let c=4*l;for(let h=2;h<=7;h++){let d=4*((l+h)%s),u=a[d+1]-a[c+1],f=a[c]-a[d],g=u*a[c]+f*a[c+1];for(let b=1;b<h;b++){let m=4*((l+b)%s),p=(u*a[m]+f*a[m+1])/g-1;a[c+3]=Math.max(a[c+3],p),a[d+3]=Math.max(a[d+3],p)}}}for(let l=0;l<a.length;l+=4){let c=a[l+3];a[l+3]=c*Math.hypot(a[l],a[l+1]),a[l]*=1+c,a[l+1]*=1+c}let o=new cn(a,s,1,jt,Xt);return o.needsUpdate=!0,{center:t,coast:o}}function fy(i){let n=new Tt,s=new nt(new Float32Array((1+208*2048)*3),3),r=new Uint32Array(415*2048*3),a=0;for(let o=0;o<208;o++)for(let l=0;l<2048;l++){let c=1+o*2048+l,h=l+1===2048?c+1-2048:c+1;s.setXYZ(c,l/2048-.5,(o+1)/208,0),r[a++]=o?c-2048:0,r[a++]=c,r[a++]=h,o&&(r[a++]=c-2048,r[a++]=h,r[a++]=h-2048)}return n.setAttribute("position",s),n.setIndex(new nt(r,1)),n.boundingBox=i.geometry.boundingBox,n.boundingSphere=i.geometry.boundingSphere,n}function py(){let i=new Uint8Array(262144),e=701;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;let t=new cn(i,256,256);return t.wrapS=t.wrapT=hn,t.minFilter=Mn,t.magFilter=mt,t.generateMipmaps=!0,t.needsUpdate=!0,t}var Xf=`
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
`,my=`
${Xf}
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
`,gy=`
#define PIXEL_WAVES
${Xf}
${Jr}
${Ph}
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
  n.xz+=rippling.xy*.18;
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
  c+=local.y*vec3(.036,.038,.056)+rippling.z*vec3(.231,.439,.552);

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
  float froth=foam*.89+.46*collar*bubbles+whitecap*lake.w*(1.-lake.z);
  c=mix(c,vec3(.965,1.,.947),clamp(froth,0.,1.));
  gl_FragColor=vec4(aerialWash(c,cameraPosition,-v,reach),1.);
  #include <colorspace_fragment>
}
`;function jf(i,e,t,n){if(!Array.isArray(n)||!n.length)throw new Error("湖面模型缺少帆船位置");let s=n.map(([h,d,u,f])=>{let g=u*Math.PI/180;return new Ze(h,-d,Math.cos(g)/f,-Math.sin(g)/f)}),{center:r,coast:a}=dy(i),o=fy(i),l=py(),c=new Qe({name:i.material.name,defines:{FLEET_SIZE:s.length},uniforms:{...e,coverage:{value:1},mountains:{value:t},grain:{value:l},hulls:{value:s},center:{value:r},coast:{value:a}},vertexShader:my,fragmentShader:gy});c.addEventListener("dispose",()=>{l.dispose(),a.dispose()}),i.geometry.dispose(),i.material.dispose(),i.geometry=o,i.material=c}var Zr=[[31.7,-7.8,.86,5.6,1.82,4.1,1.74,-.4],[34.8,.6,.31,3.2,.86,4.2,1.05,.54],[35.5,-4.3,1.1,4.1,1.78,3.3,2.13,-.37],[39.2,4.1,.84,4.2,1.53,3.2,1.3,-.38],[39.9,-.2,.59,3.5,1.16,5.3,1.65,-.65],[43.6,-5.9,.93,6.4,1.9,5.7,2.42,.6],[44.7,.8,.36,3.1,.66,3.8,1.32,.79],[48.2,1.1,.71,3.78,1.17,3.82,1.21,.53],[49.4,-2.9,.63,5.4,1.28,4.2,1.92,-.37],[52.8,-5.1,1.42,3.81,2.37,3.92,2.01,.34],[53.69,1.1,.37,1.91,.82,3.71,1.49,.44],[54.44,-.15,.63,2.54,1.25,3.62,1.58,-.43],[55.17,-5.2,1.32,3.62,2.08,4.42,2.29,.68],[59.2,-2.3,.4,5.3,1,4.9,1.52,.53],[60.6,3.4,1.1,4.4,2,3.8,1.14,-.32],[63.1,-5.4,1.2,4.3,1.58,3.7,1.87,-.59],[64.2,.4,.55,3.9,1.12,5.14,1.69,-.46],[68.6,3.6,.68,4.5,1.73,4.1,1.25,.61],[69.8,-2.1,.79,6.1,1.43,4.91,1.89,.71],[74.4,.2,.47,3.1,.96,4.2,1.12,-.51],[75.3,-6.7,.91,4.2,1.71,5.2,1.64,.33],[37.5,-15,1.16,11,3.2,6.8,2.21,.32],[43.7,13,2.7,16,4.4,8,2.36,-.35],[47.3,-16,1.58,7.6,4.36,7.7,3.34,-.45],[50.5,-16.8,1.42,9,3.11,6.1,2.17,.58],[55.99,-14,.91,5.61,2.71,5.6,2.08,-.42],[58.32,16.4,2.7,14,4.1,8.3,2.2,.35],[60.5,-19,1.28,9.1,3.26,8.2,2.18,.18],[67.5,-21,2.3,10,3.8,9,2.69,-.38],[72.1,12,2.6,13.6,3.6,10,2.1,-.4],[39.7,-44,1.67,21,4.1,9,2.01,-.57],[44.3,-48,1.42,10.4,3.63,7.2,1.73,.49],[56.67,-43,.78,8.8,2.04,6.2,2.07,.28],[61.6,-52,1.51,20.5,4.21,9.1,2.45,-.49],[66.6,-76,1.32,23,3.9,9.4,2.43,-.36],[39.3,-83,1.23,12.6,3.6,8,1.86,.66]];function vy(){let t=new Float32Array(1048576),n=52713;for(let a of[4,8,16,32]){let o=Float32Array.from({length:a**3*4},()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296-.5)),l=Array.from({length:64},(d,u)=>{let f=u*a/64,g=Math.floor(f),b=f-g;return[g*4,(g+1)%a*4,b*b*(3-2*b)]}),c=Math.pow(4/a,.81),h=0;for(let[d,u,f]of l)for(let[g,b,m]of l){let p=(d*a+g)*a,x=(d*a+b)*a,_=(u*a+g)*a,v=(u*a+b)*a;for(let[M,w,E]of l)for(let y=0;y<4;y++){let T=M+y,R=w+y,N=(o[p+T]*(1-E)+o[p+R]*E)*(1-m)+(o[x+T]*(1-E)+o[x+R]*E)*m,L=(o[_+T]*(1-E)+o[_+R]*E)*(1-m)+(o[v+T]*(1-E)+o[v+R]*E)*m;t[h++]+=c*((1-f)*N+f*L)}}}let s=Uint8Array.from(t,a=>Math.min(255,Math.max(0,128+a*218))),r=new Rs(s,64,64,64);return r.wrapS=r.wrapT=r.wrapR=hn,r.magFilter=r.minFilter=mt,r.needsUpdate=!0,r}var Lh=87,Kf=`
uniform vec4 mistOrigin[${Zr.length}],mistShape[${Zr.length}],mistWind[${Zr.length}];
`,xy=`
${Kf}
varying vec2 local;
varying float flare;
void main(){
  int i=gl_InstanceID/${Lh};
  float id=float(gl_InstanceID%${Lh});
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
`,by=`
varying vec2 local;
varying float flare;
void main(){
  float r=length(local);
  float core=1.-smoothstep(.042,.211,r);
  float haze=1.-smoothstep(.0,1.,r);
  gl_FragColor=vec4(mix(vec3(1.1,.584,.089),vec3(1.369,1.178,.573),core),flare*(.878*core+.409*haze*haze));
  #include <colorspace_fragment>
}
`;function Yf(i,e,t){let n=$s(i),s=Zr.map(([g,b,m,p,x,_,v,M],w)=>{let{position:E,yaw:y}=n.at(n.length*g/360),T=new P(0,0,b).applyAxisAngle(new P(0,1,0),y).add(E);return T.y=(b<=-14?-.48:E.y)+m,{home:T,x:p,y:x,z:_,weight:v,slant:M,s:Math.sin(y),c:Math.cos(y),seed:w*2.39996,sphere:new en(T.clone(),Math.max(p,x,_))}}),r=new Float32Array(Zr.length*4),a=new Float32Array(r.length),o=new Float32Array(r.length),l=new Kn,c=new ye,h=[],d={mistCount:{value:0},mistNoise:{value:vy()},mistOrigin:{value:r},mistShape:{value:a},mistWind:{value:o},mistWorld:{value:e.matrixWorld},mistProjection:{value:e.projectionMatrixInverse}},u=Ih("Bay · pollen",d,0,{},xy,by);t.add(u);function f(g,b){if(d.mistCount.value=0,g==="figure")return;l.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),h.length=0;let m=b%360/360;for(let p of s){let{home:x,x:_,y:v,z:M,c:w,s:E,seed:y,sphere:T}=p,R=m*2*Math.PI,N=.19*_*Math.sin(R*13+y),L=.33*M*Math.sin(R*9+y*1.23);T.center.set(x.x+w*N+E*L,x.y+.125*v*Math.sin(R*17+y),x.z-E*N+w*L),l.intersectsSphere(T)&&h.push(p)}h.forEach(({sphere:p,c:x,s:_,x:v,y:M,z:w,weight:E,slant:y,seed:T},R)=>{let N=p.center,L=e.position,U=L.x-N.x,I=L.z-N.z,D=R*4;r[D]=(x*U-_*I)/v,r[D+1]=(L.y-N.y)/M,r[D+2]=(_*U+x*I)/w,r[D+3]=T,a[D]=1/v,a[D+1]=1/M,a[D+2]=1/w,a[D+3]=E/w,o[D]=x,o[D+1]=_,o[D+2]=y,o[D+3]=m*(v>7?6:17)}),d.mistCount.value=h.length,u.geometry.instanceCount=h.length*Lh,u.visible=h.length>0&&e.position.y<31}return{uniforms:d,update:f,motes:u}}var Jf=`
uniform int mistCount;
uniform highp sampler3D mistNoise;
uniform mat4 mistWorld,mistProjection;
${Kf}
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
      float plume=1.03*curl+.68*veil+.17*air.b;
      float humidity=edge-.83+1.4*air.r+.44*air.a+.73*drift.g;
      float density=smoothstep(-.23,.54,humidity+.27*plume)*smoothstep(.0,.52,edge)*max(.04,plume);
      // The short visible path from the lens to a face catches less haze.
      float nearField=.035+.965*smoothstep(2.28,8.648,dist);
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
  vec3 tint=mix(vec3(.142,.207,.445),vec3(.387,.628,.906),smoothstep(-.072,.566,light));
  tint=mix(tint,vec3(1.142,1.01,.888),smoothstep(.459,.969,light));
  float opacity=1.-exp(-thickness*mix(1.238,2.27,skyline));
  return mix(color,tint,opacity);
}
`;var yy=new pn(-1,1,1,-1,0,1),Fh=class extends Tt{constructor(){super(),this.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new It([0,2,0,0,2,0],2))}},_y=new Fh,$r=class{constructor(e){this._mesh=new lt(_y,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Zf={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Se(1/1024,1/512)}},vertexShader:`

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

		}`};var My=`
varying vec2 st;
#if !PARALLEL
${Jf}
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
`;function Sy(i,e,t,n){let s=new At(1,1,{count:2,depthBuffer:!1}),r=[];return e.traverse(a=>{if(!a.isMesh||!a.layers.isEnabled(oc))return;let o=a.material,l=new Qe({vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,defines:{...o.defines,SEPARATE_SILK:1},uniforms:{...o.uniforms,surfaceDepth:n.zBuffer,focalDistance:n.focus},transparent:!0,depthTest:!1,depthWrite:!1,side:o.side});l.forceSinglePass=!0,r.push({mesh:a,base:o,fog:l})}),n.silkTint={value:s.textures[0]},n.silkDistance={value:s.textures[1]},n.separateSilk={value:!1},a=>{let o=n.mistCount.value>0&&r.some(({mesh:h})=>h.visible);if(n.separateSilk.value=o,!o){i.setRenderTarget(a),i.render(e,t);return}let l=t.layers.mask,c=i.getClearAlpha();s.setSize(a.width,a.height);try{for(let{mesh:h}of r)h.layers.disable(0);i.setRenderTarget(a),i.render(e,t);for(let{mesh:h,fog:d}of r)h.material=d;t.layers.set(oc),i.setClearAlpha(0),i.setRenderTarget(s),i.render(e,t)}finally{for(let{mesh:h,base:d}of r)h.layers.enable(0),h.material=d;i.setClearAlpha(c),t.layers.mask=l}}}function Qr(i,e,t,n,s,r){let a=t.isOrthographicCamera?null:Yf(r,t,e),o=new At(1,1,{depthTexture:new En(1,1),samples:s?4:2,colorSpace:_t}),l={page:{value:o.texture},zBuffer:{value:o.depthTexture},zNear:{value:t.near},zFar:{value:t.far},focus:{value:1},aperture:{value:0},ink:{value:0},lensScale:{value:0},radiusMetres:{value:0}};a&&Object.assign(l,a.uniforms);let c=a&&Sy(i,e,t,l),h=new $r(new Qe({defines:{PARALLEL:t.isOrthographicCamera?1:0,MIST_STEPS:s?13:8,DOF_TAPS:s?31:12,AO_TAPS:s?14:7},uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
      void main() { st=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:My})),d=new At(1,1,{depthBuffer:!1}),u=new $r(new Qe({...Zf,depthTest:!1,depthWrite:!1,uniforms:{tDiffuse:{value:d.texture},resolution:{value:new Se}}}));return(f,g)=>{a&&a.update(f,g);let{width:b,height:m}=i.domElement;o.setSize(b,m),l.zNear.value=t.near,l.zFar.value=t.far,l.focus.value=n.getDistance(),l.lensScale.value=t.projectionMatrix.elements[5]*m*.5,l.radiusMetres.value={ride:.096,front:.074,passenger:.045,face:.041,basket:.047,figure:.092,water:0,town:.73,lake:.26}[f],l.aperture.value=m/900*{ride:1.08,front:4.34,passenger:4.18,face:7.33,basket:5.62,figure:0,water:.84,town:0,lake:0}[f],l.ink.value={ride:.83,front:.867,passenger:.831,face:.773,basket:.67,figure:.812,water:0,town:.25,lake:0}[f],a?(c(o),a.motes.visible=!1):(i.setRenderTarget(o),i.render(e,t));let p=(s||f==="face"||f==="figure"||f==="passenger")&&f!=="town"&&f!=="water"&&f!=="lake";p&&d.setSize(b,m),i.setRenderTarget(p?d:null),h.render(i),p&&(u.material.uniforms.resolution.value.set(1/b,1/m),i.setRenderTarget(null),u.render(i))}}var cc=new P(.63,1,.47).normalize(),tr=1,$f=2,Qf=3,ep=4;function tp(i,e,t,n,s){let r=n/2,a=n>100?940:20,o=new pn(-r,r,r,-r,.1,2*a);o.layers.set(t);let l={value:new ye},c=new At(s,s,{minFilter:dt,magFilter:dt,depthTexture:new En(s,s)}),h=new _n({colorWrite:!1,side:Mt}),d=[];function u(g,b){let m=b?new Qe({vertexShader:np,fragmentShader:"void main(){gl_FragColor=vec4(0.);}",defines:{[b]:1},uniforms:g.material.uniforms,colorWrite:!1,side:Mt}):h;d.push({mesh:g,depth:m,surface:null})}function f(g,b){o.position.copy(g).addScaledVector(b,a),o.lookAt(g),o.updateMatrixWorld(),l.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),d.length||(e.overrideMaterial=h);for(let m of d)m.surface=m.mesh.material,m.mesh.material=m.depth;i.setRenderTarget(c),i.render(e,o),i.setRenderTarget(null);for(let m of d)m.mesh.material=m.surface;e.overrideMaterial=null}return{cast:f,include:u,depth:{value:c.depthTexture},matrix:l}}var np=`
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
  ${Dh}
#elif defined(BLUE_WIND)
  uniform float anchorHeight;
  ${Uf}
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
`,wy=`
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

${Jr}
${Lf}
${er}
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
  ${Gf}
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
  ${_f}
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
  ${zf}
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
    c=lakeLight(c,air);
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
`,Ay=`
varying vec3 direction;
${Jr}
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
`;function Ty(i,e){if(/Silk skin|Apricot porcelain|^Rose$|Rose opal/.test(i))return 1;let t=Of(i,e)||Bf(i,e);return t||(/Milk and peaches/.test(i)?4:i==="Cocoa knit"?21:i.startsWith("Brass h")||i.startsWith("Brass p")?22:/Porcelain frills/.test(i)?27:/Midnight · puff|Velvet · pleats|Ink blue · dress/.test(i)?28:/Oiled willow|Wicker/.test(i)?15:i.startsWith("Sun drop")?16:/Marigold petals|Daisy · ivory/.test(i)?17:e===2&&/Kumquat|Copper|Reflected|glints|Filaments/.test(i)?2:i==="Painted woodland"?18:i==="Plane bark"?29:i==="Summer garden"?11:i==="Meadow bloom"?12:/highlight/.test(i)?6:e===3&&/Chestnut/.test(i)?10:e===3&&/Ink ·|Micro hair|Ear ·/.test(i)?4:i==="Aegean glaze"?5:i==="Sun-washed sandy path"?7:i==="Summer turf"?8:i==="Glacial limestone"?25:i==="Painted stucco"?26:i==="Chrome"?e===5?19:23:i==="Lagoon enamel"?20:0)}function ip(i,e,t,n){let s=tp(i,e,$f,3.35,2048),r=tp(i,e,Qf,900,4096),a=new P,o=new P,l=new ye,c={value:0},h=new At(1440,864,{colorSpace:_t}),d=new At(960,576,{colorSpace:_t}),u=new Ze(0,1,0,.48),f={stations:{value:t.userData.road.length},puddle:{value:null},mirrorPlane:{value:u},time:{value:0},riderInverse:{value:l},riderLight:{value:o},mirrorPass:{value:!1},shoreImage:{value:null},pixels:{value:new Se},nearDepth:s.depth,nearLight:s.matrix,farDepth:r.depth,farLight:r.matrix,sun:{value:cc},displayMode:c},g=Ff(e,t.userData,f);Object.assign(f,g.uniforms);let b=[],m=[],p=new Map,x=new ye().makeScale(1,-1,1).setPosition(0,-.96,0),_=new ye,v=new Kn,M=new Wt,w;t.updateWorldMatrix(!0,!0),t.traverse(L=>{if(!L.isMesh)return;let{part:U,screened:I}=L.userData;if(!U)throw new Error("模型中缺少分区信息");let D=L.material,F=Ty(D.name,U);if(U>6&&b.push(L),F===7&&L.geometry.attributes.position.count!==5*f.stations.value)throw new Error("步道网格与天气区域的环湖坐标不一致");if(F===5){jf(L,f,n,t.userData.fleet),w=L.material.uniforms.hulls;return}U<=6?((U===4||U===5||["legs","pedalR","pedalL","skirt","body"].includes(L.userData.rig))&&L.layers.enable(ep),D.name.startsWith("Filaments")||L.layers.enable($f)):(U!==10||!L.userData.rig)&&L.layers.enable(Qf),(U===9||U===10||U===8||F===8)&&(L.layers.enable(tr),L.frustumCulled&&m.push(L));let G={value:1};if(I){let O=I.join(",");p.has(O)||p.set(O,{anchor:I,top:-1/0,part:U,coverage:G});let H=p.get(O);G=H.coverage,H.top=Math.max(H.top,M.setFromObject(L).max.y)}L.material=new Qe({name:D.name,defines:I?{SCREENED:1}:L.geometry.attributes._comb?{COMBED:1}:{},uniforms:{...f,coverage:G,base:{value:D.color},metal:{value:D.isMeshBasicMaterial?0:D.metalness},gloss:{value:D.isMeshBasicMaterial?0:1-D.roughness},part:{value:U},style:{value:F}},side:Mt,vertexColors:!!L.geometry.attributes.color,vertexShader:np,fragmentShader:wy});let Y=L.userData.rig==="locks"?"TRAILING_SILK":L.userData.rig==="dsWave"?"BLUE_WIND":"";Y&&(L.material.defines[Y]=1,L.material.uniforms[Y==="TRAILING_SILK"?"windPhase":"anchorHeight"]={value:0},L.material.uniforms.silkBounds={value:new Ze(...L.position.toArray(),L.scale.x)},L.frustumCulled=!1),U<=6&&!D.name.startsWith("Filaments")&&s.include(L,Y),D.dispose()});let E=Wf(e,b,t.userData.plantings),y=qf(e,b,f,tr);r.cast(new P(0,0,-208),cc),n.colorSpace=_t,n.wrapS=Ci;let T=new lt(new Rr(1,32,18),new Qe({side:qt,depthWrite:!1,uniforms:{...g.uniforms,mirrorSky:f.mirrorPass,mountains:{value:n},displayMode:c,riderInverse:f.riderInverse},vertexShader:`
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
    `,fragmentShader:Ay}));T.layers.enable(tr),T.frustumCulled=!1,T.renderOrder=10,e.add(T);let R=new ye,N=new P;return(L,U,I,D,F,G,Y)=>{if(L==="water"){if(Y){let K=F.position,pe=g.uniforms.banks.value.find(Ae=>Math.hypot(Ae.x-K.x,Ae.y-K.z)<Ae.z);if(R.identity(),Math.hypot(K.x,K.z)>10){let Ae=pe?pe.x:K.x,he=pe?pe.y:K.z,ze=Math.atan2(Ae,he+208);N.set(0,0,pe?-26:-44).applyMatrix4(R.makeRotationY(ze)),R.setPosition(N.x+Ae,0,N.z+he)}}U.position.applyMatrix4(R),U.lookAt(I.applyMatrix4(R)),U.updateMatrixWorld()}w.value=G,c.value=L==="figure"?1:0,f.time.value=D;let O=g.update(L,U.position,D);F.updateWorldMatrix(!0,!1),l.copy(F.matrixWorld).invert(),a.set(-.06,.9,0).applyMatrix4(F.matrixWorld),o.copy(cc).transformDirection(F.matrixWorld).lerp(cc,.78).normalize(),s.cast(a,o);let H=U.position,Z=Math.max(.001,Math.hypot(H.x-I.x,H.z-I.z)),se=(H.x-I.x)/Z,fe=(H.z-I.z)/Z,De=F.matrixWorld.elements,Ne=Math.max(F.matrixWorld.elements[13]+.05,I.y-H.distanceTo(I)/U.projectionMatrix.elements[5]);for(let{anchor:[K,pe,Ae],top:he,part:ze,coverage:bt}of p.values()){if(bt.value=1,c.value!==0||L==="water"||L==="lake"||L==="town")continue;let Ge=K-I.x,Ye=pe-I.z,tt=Ge*se+Ye*fe,Oe=Math.abs(Ge*fe-Ye*se),gt=Ne+(H.y-Ne)*kt.clamp((tt-Ae)/Z,0,1),Ct=ze===8&&he-De[13]<.93;bt.value*=1-kt.smoothstep(tt,.03,.26)*(1-kt.smoothstep(Oe,Ae+(Ct?.128:.451),Ae+(Ct?.296:.753)))*(1-kt.smoothstep(tt-Ae,Z,Z+.4))*kt.smoothstep(he-gt,-.12,.09)}for(let K of b)K.visible=L!=="figure"&&K.material.uniforms.coverage.value>.001;if(E(L,H),y(L,H),L==="figure")return;let ke=U.layers.mask,J=i.getClearAlpha();if(f.pixels.value.set(i.domElement.width,i.domElement.height),f.mirrorPass.value=!0,f.shoreImage.value=null,f.puddle.value=null,i.setClearAlpha(0),O){let K=Math.hypot(De[0],De[2]);u.set(-De[0]*De[1]/K,K,-De[2]*De[1]/K,0),u.w=-(u.x*De[12]+u.y*De[13]+u.z*De[14]),U.layers.set(ep),i.setRenderTarget(d),i.render(e,U),u.set(0,1,0,.48),f.puddle.value=d.texture}U.layers.set(tr),_.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse).multiply(x),v.setFromProjectionMatrix(_);for(let K of v.planes)K.constant+=.06;for(let K of m)K.visible&&v.intersectsObject(K)?K.layers.enable(tr):K.layers.disable(tr),K.frustumCulled=!1;i.setRenderTarget(h),i.render(e,U),i.setClearAlpha(J),i.setRenderTarget(null);for(let K of m)K.frustumCulled=!0;U.layers.mask=ke,f.mirrorPass.value=!1,f.shoreImage.value=h.texture}}var Nh=2*Math.PI,ap=i=>Math.max(0,Math.min(1,i));function ea(i,e,t){let n=ap((t-i)/(e-i));return n*n*(3-2*n)}function Uh(i,e){return ta(i.children,e)}function kh(i,e){return ta(i.children,e,!1)}function ta(i,e,t=!0){let n=i.map(s=>{let r=s.geometry;for(let c of["position","normal"]){let h=r.getAttribute(c),d=new nt(new Float32Array(3*h.count),3);for(let u=0;u<h.count;u++)d.setXYZ(u,h.getX(u),h.getY(u),h.getZ(u));(c==="position"||t)&&d.setUsage(Tl),r.setAttribute(c,d)}s.updateMatrix(),r.applyMatrix4(s.matrix),s.position.set(0,0,0),s.scale.set(1,1,1),s.quaternion.identity(),s.updateMatrix(),s.frustumCulled=!1;let{position:a,normal:o}=r.attributes,l=e(a.array,o.array,r);return(c,h,d,u)=>{l(c,h,d,u),a.needsUpdate=!0,t&&(o.needsUpdate=!0)}});return(s,r,a,o)=>{for(let l of n)l(s,r,a,o)}}function Ey(i,e){let t=h=>Uint8Array.from(atob(h),d=>d.charCodeAt(0)).buffer,n=new Int16Array(t(e.positions)),s=new Int8Array(t(e.normals)),{unit:r,posture:a}=e,o=a.length,l=[new Float32Array(3),new Float32Array(3)],c=Uh(i,(h,d)=>{let u=h.length;if(u*o!==n.length||n.length!==s.length)throw new Error("腿部采样与网格顶点数量不符");return(f,g,b,m)=>{let p=1-g-b-m,x=(f+o-1)%o*u,_=f*u,v=(f+1)%o*u,M=(f+2)%o*u;for(let w=0;w<u;w++)h[w]=(g*n[x+w]+b*n[_+w]+m*n[v+w]+p*n[M+w])*r,d[w]=(g*s[x+w]+b*s[_+w]+m*s[v+w]+p*s[M+w])/127}});return h=>{let d=(h/Nh-Math.floor(h/Nh))*o,u=Math.floor(d),f=d-u,g=-.5*f*(1-f)*(1-f),b=1+f*f*(1.5*f-2.5),m=.5*f*(1+f*(4-3*f)),p=.5*f*f*(f-1);c(u,g,b,m);for(let x=0;x<2;x++){let _=x*o/2,v=(_+u)%o,M=a[(v+o-1)%o],w=a[v],E=a[(v+1)%o],y=a[(v+2)%o];for(let T=0;T<3;T++)l[x][T]=g*M[T]+b*w[T]+m*E[T]+p*y[T]-a[_][T]}return l}}function hc(i,e,t,n,s=t,r=n){let a=Math.cos(e),o=Math.sin(e);i.rotation.z=e,i.position.set(s-a*t+o*n,r-o*t-a*n,0)}function sp(i,e,t){let{crank:[n,s],offset:[r,a],pitch:o}=t,l=e===0?1:-1,c=n+l*r,h=s+l*a,d=Math.cos(o[e]),u=Math.sin(o[e]),f=Uh(i,(g,b)=>{let m=g.slice(),p=b.slice(),x=new Float32Array(g.length/3),_=x.slice();for(let v=0,M=0;v<g.length;v+=3,M++){let w=u*(g[v]-c)+d*(g[v+1]-h);if(w<=.092)continue;let E=ap((w-.039)/.082),y=E*E*(3-2*E);x[M]=(w-.092)*y,_[M]=y+(w-.092)*6*E*(1-E)/.082}return(v,M)=>{for(let w=0,E=0;w<g.length;w+=3,E++){let y=x[E];if(!y)continue;g[w]=m[w]+y*v*d,g[w+1]=m[w+1]-y*v*u,g[w+2]=m[w+2]+y*M;let T=_[E]*((d*p[w]-u*p[w+1])*v+p[w+2]*M);b[w]=p[w]-u*T,b[w+1]=p[w+1]-d*T}}});return(g,b,m)=>{let p=.5*(o[e]-o[1-e])*(1-g);hc(i,p,c,h,n+l*(r*g+a*b),s+l*(a*g-r*b)),f(m[1],l*m[2])}}function lc(i,e,t,n,s){let r=ea(-.08,.08,-t),a=ea(1,1.85,((i+.214)/.108)**2+(t/.116)**2),o=a*ea(-.344,-.033,i)*ea(.275,.165,Math.abs(t));n[s]=(1-r)*o*Math.max(0,1.01-e)*4.5,n[s+1]=r*o*Math.max(0,1.033-e)*2.7;let l=.008*a*ea(-.344,-.604,i);n[s+2]=l*Math.cos(17*i-6*t),n[s+3]=l*Math.sin(17*i-6*t)}function Ry(i){return Uh(i,(e,t)=>{let n=e.slice(),s=t.slice(),r=new Float32Array(e.length/3*16);for(let a=0,o=0;a<e.length;a+=3,o+=16){let l=e[a],c=e[a+1],h=e[a+2];lc(l,c,h,r,o),lc(l+5e-4,c,h,r,o+4),lc(l,c+5e-4,h,r,o+8),lc(l,c,h+5e-4,r,o+12);for(let d=4;d<16;d++)r[o+d]=(r[o+d]-r[o+d%4])*2e3}return(a,o,l,c)=>{let h=d=>a*r[d]+o*r[d+1]+l*r[d+2]+c*r[d+3];for(let d=0,u=0;d<e.length;d+=3,u+=16){e[d+1]=n[d+1]+h(u);let f=1+h(u+8);t[d]=s[d]*f-s[d+1]*h(u+4),t[d+2]=s[d+2]*f-s[d+1]*h(u+12)}}})}function Cy(i,e,t){let n=(e.crank[0]-e.hubs[1])/32,s=(e.crank[1]-e.hubs[2]+i*.048)/32,r=Nh*t,a=Math.round(.097*r/Math.hypot(n,s));return{dx:n,dy:s,ratio:i*a/r}}function rp(i,e,t,n){let{dx:s,dy:r,ratio:a}=Cy(e,t,n);return o=>{let l=o*a-Math.round(o*a);i.position.set(s*l,r*l,0)}}function op(i,e,t){let[n,s,r]=e.hubs,[a,o]=e.crank,l=i.get("frontWheel"),c=i.get("rearWheel"),h=i.get("crank"),d=rp(i.get("chainTop"),1,e,t),u=rp(i.get("chainBottom"),-1,e,t),f=sp(i.get("pedalR"),0,e),g=sp(i.get("pedalL"),1,e),b=Ey(i.get("legs"),e),m=Ry(i.get("skirt"));return(p,x)=>{hc(l,-x,n,r),hc(c,-x,s,r),hc(h,-p,a,o),d(p),u(p);let _=Math.cos(p),v=Math.sin(p),[M,w]=b(p);f(_,v,M),g(_,v,w),m(M[0],w[0],2*_*v,-2*v*v)}}var cp=`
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
      world+=forward*(offset*.000526*.774);
    #endif
    pigment=color.rgb;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,lp=`
  varying vec3 p,pigment;
  varying float profile;
  uniform vec3 air;
  ${er}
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
`;function hp(i,e,t,n){return new Qe({name:t?"Lagoon · sapphire":"Mikan · honey",defines:t?{TIDE:1}:{},vertexColors:!0,side:Mt,uniforms:{air:n,head:{value:i},gaze:{value:e},shut:{value:0},seconds:{value:0}},vertexShader:cp,fragmentShader:lp+`
      uniform vec2 gaze;
      uniform float seconds;
      float star(vec2 p,vec2 c,float r) {
        vec2 q=sqrt(abs((p-c)/r));
        return line(q.x+q.y,1.);
      }
      void main() {
        float s=sign(p.y),h=abs(p.y);
        #ifdef TIDE
  ${Vf}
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
        vec2 g=q+.432*gaze+vec2(.026*sin(seconds*${Ie(2.87).toFixed(9)}),.017*cos(seconds*${Ie(2.09).toFixed(9)}));
        float fleck=dotAt(g,vec2(.734,.34),vec2(.13,.052))
                   +.8*dotAt(g,vec2(-.713,.341),vec2(.125,.037))
                   +.562*dotAt(g,vec2(.589,-.225),vec2(.134,.065));
        float arc=.493*line(abs(length((g-vec2(.003,.061))*vec2(1.063,1.))-.778),.043)
              *smoothstep(.264,.532,g.y);
        float sheen=.349*dotAt(g,vec2(-.379,-.492),vec2(.424,.201))
                    +.168*dotAt(g,vec2(.045,-.584),vec2(.58,.19));
        c=mix(c,vec3(1.039,.754,.475),min(.98,sheen+arc+fleck));
        float twinkle=.97+.106*sin(seconds*${Ie(3.36).toFixed(9)});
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
      }`})}function uc(i,e,t,n,s){i.updateMatrix();let{name:r,uniforms:{air:a}}=i.material,o=r.startsWith("Silk")?0:r.startsWith("Inner")?2:1;return i.material.dispose(),i.material=new Qe({name:r,vertexColors:!0,side:Mt,defines:s?{ZONE:o,TIDE:1}:{ZONE:o},uniforms:{air:a,head:{value:e.clone().multiply(i.matrix)},shut:t,smile:n},vertexShader:cp,fragmentShader:lp+`
      uniform float smile;
      void main(){
        vec3 c=pigment;
        #if defined(TIDE)
  ${Hf}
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
      }`}),n}var{sin:Ke,cos:Kt}=Math,Ht=kt.smoothstep,zh=new P(0,1,0);function Py(i,e){let t=new P().setFromMatrixColumn(e,0).normalize(),n=new P().setFromMatrixColumn(e,1).normalize(),s=new P().setFromMatrixColumn(e,2).normalize(),r=new Float32Array(i.length),a=new P;for(let o=0;o<i.length;o+=3){a.fromArray(i,o);let l=(.0122*a.dot(s)**2+.0028*a.dot(n)**2)/684e-6;a.copy(t).multiplyScalar(l).toArray(r,o)}return r}function Oh(i,e){return kh(i,(t,n,s)=>{let r=s.getAttribute("_fold");if(!r)throw new Error("缺少表情形变数据，请重新导出模型。");let a=t.slice(),o=new Float32Array(t.length),l=t.length,c=0;for(let u=0;u<r.count;u++)o[u*3]=.05*r.getX(u),o[u*3+1]=.05*r.getY(u),o[u*3+2]=.05*r.getZ(u),(o[u*3]||o[u*3+1]||o[u*3+2])&&(l=Math.min(l,3*u),c=3*u+3);let h=e&&Py(o,e),d=s.getAttribute("position");return u=>{for(let f=l;f<c;f++)t[f]=a[f]+u*o[f];if(h){let f=u*(1-u);for(let g=l;g<c;g++)t[g]+=h[g]*f}c>l&&c-l<t.length&&(d.clearUpdateRanges(),d.addUpdateRange(l,c-l))}})}function Iy(i){return kh(i,e=>{let t=e.slice(),n=new Float32Array(e.length/3);for(let s=0,r=0;s<n.length;s++,r+=3)n[s]=Ht(e[r+1],1.002,1.286)*(1-Ht(e[r],.038,.167));return(s,r,a)=>{for(let o=0,l=0;o<n.length;o++,l+=3){let c=n[o];e[l]=t[l]+s*c,e[l+1]=t[l+1]+r*c,e[l+2]=t[l+2]+a*c}}})}function up(i,e){let t=[],n=[];for(let r of i.children){let a=r.material;a.isShaderMaterial&&a.defines.TRAILING_SILK?t.push(a.uniforms.windPhase):n.push(r)}let s=ta(n,(r,a)=>{let o=r.slice(),l=a.slice(),c=new Float32Array(r.length*2),h=e?14.42:vn.first,d=e?20.92:vn.second;for(let u=0,f=0;u<r.length;u+=3,f+=6){let g=-.053-r[u],b=e?0:Ht(g,.328,.612)*(1-Ht(g,.873,1.116))*(1-Ht(r[u+1],1.404,1.538)),m=Ht(g,.063,e?.365:1.11)*(1-.731*b),p=e?r[u+1]:1.46+(r[u+1]-1.46)*vn.shear,x=e?r[u+2]:r[u+2]*vn.shear,_=-3.94*g+.87*p+2.27*x,v=e?0:Ht(g,.18,1.344)*(1-.504*b),M=-g*h+6.8*x+2.7*p,w=-g*d-6.2*p+4.1*x;c[f]=m*Ke(M),c[f+1]=m*Kt(M),c[f+2]=m*Ke(w),c[f+3]=m*Kt(w),c[f+4]=v*Ke(_),c[f+5]=v*Kt(_)}return(u,f)=>{let g=u*Ie(e?6.33:4.87)+.31*Ke(f),b=u*Ie(e?9.56:7.34),m=Kt(g),p=Ke(g),x=Kt(b),_=Ke(b),v=(e?.026:vn.lift)*(.862+.236*Ke(u*Ie(2.64))),M=u*Ie(2.16),w=.089*(.881+.246*Kt(u*Ie(.837))),E=w*Kt(M),y=w*Ke(M);for(let T=0,R=0;T<r.length;T+=3,R+=6){let N=c[R]*m+c[R+1]*p,L=c[R+1]*m-c[R]*p,U=c[R+2]*x+c[R+3]*_,I=c[R+3]*x-c[R+2]*_,D=c[R+4]*E+c[R+5]*y,F=c[R+5]*E-c[R+4]*y;r[T+1]=o[T+1]+v*(N+.387*U)+.256*F,r[T+2]=o[T+2]+v*(.58*L+.52*U)+D;let G=v*(h*L+.387*d*I)-.256*3.94*D,Y=v*(.52*d*I-.58*h*N)+3.94*F;a[T]=l[T]-l[T+1]*G-l[T+2]*Y}}});return(r,a)=>{for(let o of t)o.value=a;s(r,a)}}var Dy=[1.516,4.971,8.485,8.817,12.594,16.241,19.53,22.71,26.394];function dp(i){for(let e of Dy){let t=i-e;if(t>-.084&&t<.151)return Ht(t,-.084,0)*(1-Ht(t,.025,.151))}return 0}function Et(i,e,t,n,s){let r=i-e;return Ht(r,-t,0)*(1-Ht(r,n,n+s))}function fp(i,e,t){let n=p=>i.get(t?"ds"+p[0].toUpperCase()+p.slice(1):p),s=n("head"),r=new ye().fromArray(e),a=r.clone().invert(),o=new P().setFromMatrixPosition(r),l=new Se;for(let p of["iris","lower","lid","brow","crease","smile","bowLip","lipGlow"])s.add(n(p));let c=hp(a,l,t,n("iris").children[0].material.uniforms.air);for(let p of n("iris").children)p.material.dispose(),p.material=c;let h=["iris","lid","lower","crease"].map(p=>Oh(n(p))),d=["smile","bowLip","lipGlow"].map(p=>Oh(n(p),t&&r)),u=t?s:n("jaw");t||(s.add(u),d.push(Oh(u)));let f=u.children.find(p=>p.isMesh&&p.material.name.startsWith("Silk skin")),g={value:0};uc(f,a,c.uniforms.shut,g,t);for(let p of["lid","lower","crease","bowLip","lipGlow","smile","brow"])for(let x of n(p).children)(!t||p!=="brow"&&!x.material.name.startsWith("Micro hair"))&&uc(x,a,c.uniforms.shut,g,t);if(!t)for(let p of s.children)p.isMesh&&p.material.name.startsWith("Ink · cinnamon")&&uc(p,a,c.uniforms.shut,g,!1);let b=n("brow");function m(p,x,_,v){for(let M of h)M(x);c.uniforms.shut.value=x,c.uniforms.seconds.value=p,g.value=1-_;for(let M of d)M(_);b.position.y=v}return{head:s,bind:r,focus:o,gaze:l,expression:m}}function Ly(i,e){let t=new P(Math.cos(58*Math.PI/180),0,Math.sin(58*Math.PI/180)),n=new P,s=new at,r=e.map(([a,o],l)=>{let c=i.get(l?"dsChopArm":"dsBowlArm"),h=i.get(l?"dsSticks":"dsRice"),d=new P().fromArray(a),u=new P().fromArray(o);return(f,g,b,m=0)=>{c.quaternion.setFromAxisAngle(t,l?f:-f),l&&c.quaternion.premultiply(s.setFromAxisAngle(zh,m)),c.position.copy(d).sub(n.copy(d).applyQuaternion(c.quaternion)),h.quaternion.setFromAxisAngle(t,l?b:0),l&&h.quaternion.premultiply(s),h.quaternion.premultiply(g),h.position.copy(u).applyQuaternion(c.quaternion).add(c.position),h.position.sub(n.copy(u).applyQuaternion(h.quaternion))}});return(a,o,l,c)=>{r[0](-1.091*(1-l)+.033*Ke(o*Ie(3.6))+.013*Kt(c),a,0),r[1](-.516*(1-l)+.072*Ke(o*Ie(4.96))+.031*Kt(c),a,-.202*(1-l)+.128*Ke(o*Ie(6.94))+.075*Ke(o*Ie(3.255)),-.193-.582*(1-l)+.037*Ke(c+.29))}}function Fy(i,e){let t=i.children.filter(n=>{let{material:s}=n;return!s.isShaderMaterial||!s.defines.BLUE_WIND?!0:(s.uniforms.anchorHeight.value=e.y,!1)});return ta(t,(n,s)=>{let r=n.slice(),a=s.slice(),o=new Float32Array(n.length/3*2);for(let l=0,c=0;c<n.length;l+=2,c+=3){let h=Ht(e.y-n[c+1],.006,.196),d=26*n[c+1]+8.89*n[c]+6.12*n[c+2];o[l]=h*Kt(d),o[l+1]=h*Ke(d)}return l=>{let c=.0163*Ke(l*Ie(5.69)),h=.0163*Kt(l*Ie(5.69));for(let d=0,u=0;u<n.length;d+=2,u+=3){let f=c*o[d]+h*o[d+1],g=h*o[d]-c*o[d+1];n[u]=r[u]+f,n[u+1]=r[u+1]+g*.521,n[u+2]=r[u+2]+.631*g,s[u+1]=a[u+1]-14.5*(a[u]*g-.631*a[u+2]*f)}}})}function pp(i,e,t){let{head:n,focus:s,gaze:r,expression:a}=fp(i,e,!0),o=i.get("dsWave");n.add(o);let l=Fy(o,s),c=Ly(i,t),h=i.get("dsTail"),d=new P(-.908,.824,.012),u=new at,f=new at,g=new P(0,0,1),b=new P;return(m,p,x)=>{let _=Rh(m,23),v=1-Ht(_,1.09,2.26)+Ht(_,21.76,23)+Et(_,4.31,.824,1.53,.81)+Et(_,10.26,.61,2.168,.84)+Et(_,18.51,.68,1.75,.83),M=Et(_,4.18,.433,1.219,1.02)+Et(_,10.12,.48,1.29,1.76)+Et(_,18.6,.43,1.21,.713),w=Et(_,7.75,.348,.52,.537)+Et(_,14.54,.52,1.57,.676),E=dp((_+1.958)%23),y=1-Ht(_,.81,1.638)+Ht(_,22.31,23)+M;r.set(.039-.094*v+.166*w+.038*Ke(m*Ie(3.07)),-.014-.143*w+.026*Kt(m*Ie(2.875)));let T=.82*Et(_,.415,.112,.079,.102)+.57*Et(_,.755,.092,.029,.088),R=kt.clamp(.946-.951*y+T+.058*Ke(m*Ie(3.677)),0,1);a(m,E+(1-E)*(.006+.037*M),R,-.0031*y-63e-5*E),c(x,m,y,p),l(m),u.setFromAxisAngle(zh,-.238*v+.118*w+.018*Ke(m*Ie(3.1))),f.setFromAxisAngle(g,.025*Ke(m*Ie(3.25))+.056*w-.022*M),n.quaternion.copy(x).multiply(u).multiply(f),n.position.copy(s).sub(b.copy(s).applyQuaternion(n.quaternion)),n.position.y+=.00261*Ke(2*p+.14)+.00217*Ke(m*Ie(2.68))+.00118*M*Ke(m*Ie(9.43)),n.position.z+=.00384*Ke(p-.72),h.rotation.set(.08*Kt(m*Ie(3.19)),.087*Ke(m*Ie(2.68)),(.11+.073*M)*Ke(m*Ie(3.19))+.045*Kt(p)),h.position.copy(d).sub(b.copy(d).applyQuaternion(h.quaternion))}}var Ny=[[7.6,.261,.58],[24.3,-.356,.84],[46.1,.307,.69],[65.6,-.214,.46],[81.2,.244,.71],[103.7,.335,.87],[119.4,-.296,.51],[142.2,.317,.72],[160.6,-.257,.47],[178.8,.239,.68],[196.2,-.366,.91],[219.7,.278,.63],[242.9,.288,.51],[265.4,-.29,.65],[284.2,.342,.74],[303.6,-.309,.59],[324.7,.233,.66],[343.3,-.244,.55]];function mp(i,e){let{head:t,bind:n,focus:s,gaze:r,expression:a}=fp(i,e,!1);t.add(i.get("drop"));let o=up(i.get("ribbons"),!0),l=up(i.get("locks"),!1),c=Iy(i.get("body")),h=i.get("drop"),d=new P(4e-4,0,-.0782).applyMatrix4(n),u=new at,f=new P,g=new P,b=new at,m=new P(0,0,1),p=Math.atan2(e[2],e[0]);return(x,_,v,M,w)=>{let E=Rh(x,28),y=dp(E),T=.59*(1-Ht(E,1.01,2.117)+Ht(E,26.96,28))+Et(E,3.01,.65,2.05,1.11)+Et(E,11,.75,1.08,.77)+Et(E,17.76,.75,1.55,.61)+Et(E,24.33,.67,1.92,1),R=0,N=0;for(let[G,Y,O]of Ny){if(w<G-1||w>G+O+1)continue;let H=Y<0?Y*.688:Y;R=H*Et(w,G,.69,O,.8),N=H*Et(w,G-.35,.48,O+.23,.53)}r.set(.033+1.09*M+.39*N+.485*(N-R)+.012*Ke(x*Ie(2.11))+.008*Ke(x*Ie(.636)),.052+.012*Ke(x*Ie(3.58))+.011*Kt(x*Ie(1.2))-.231*N-.361*Math.min(N,0));let L=.041+.016*Ke(x*Ie(2.935))+.066*T,U=y+(1-y)*L,I=Et(E,2.998,.37,.55,.828)+Et(E,17.96,.585,1.34,.425)+Et(E,24.76,.54,.88,.665),D=Et(E,5.86,.83,3.62,1.25)+Et(E,13.58,.94,2.21,1.02)+Et(E,20.65,.913,2.24,.98),F=kt.lerp(.83-.215*T-.472*I-.026*Ke(x*Ie(2.35)),.994,D);a(x,U,F,9e-4*T-56e-5*y+13e-5*Kt(x*Ie(1.97))),g.set(.0036*Kt(2*_-.31),.0049*Ke(2*_+.23)+.0038*Ke(x*Ie(1.83)),.0115*Ke(_-.55)),c(g.x,g.y,g.z),g.y*=.66,g.z*=.75,u.setFromAxisAngle(zh,p+M+R+.009*Ke(x*Ie(2.918))+.006*Ke(x*Ie(1.49))),u.multiply(b.setFromAxisAngle(m,-.008+.007*Ke(_*2+.38)+.064*R)),t.quaternion.copy(v).multiply(u),t.position.copy(s).sub(f.copy(s).applyQuaternion(t.quaternion)).add(g),h.rotation.z=.076*Ke(_*2-.3)+.075*Ke(x*Ie(6.35)),h.position.copy(d).sub(f.copy(d).applyQuaternion(h.quaternion));for(let G of["locks","ribbons"]){let Y=i.get(G);Y.quaternion.identity().slerp(t.quaternion,G==="locks"?.052:.823),Y.position.copy(s).sub(f.copy(s).applyQuaternion(Y.quaternion)).add(g)}return l(x,_),o(x,_),g}}var gp=new P(0,1,0),vp=new P(1,0,0),Uy=new P(.598,.872,0);function ky(i){let e=[],t=[],n=new at,s=new at,r=new P(0,0,1),a=new P,o=i.userData.fleet.map(([c,h,d,u,f],g)=>{let b=d*Math.PI/180,m=new P(c,-.48,-h),p=1.064+.056*g,x=new an;x.name="sail"+g,e.push(x);let _=new Ze;return t.push(_),v=>{let M=2*Math.PI*v*Math.sign(f)/360,w=b+M,E=R=>v*Ie(p*R)+g*2.406*R,y=c+f*(Math.sin(w)-Math.sin(b)),T=-h+f*(Math.cos(w)-Math.cos(b));_.set(y,T,Math.cos(w)/u,-Math.sin(w)/u),x.quaternion.setFromAxisAngle(gp,M),x.quaternion.multiply(n.setFromAxisAngle(r,-.011*Math.sin(E(1)+.38))),x.quaternion.multiply(s.setFromAxisAngle(vp,.031*Math.sin(E(.791))+.017*Math.cos(E(1.83)))),x.position.set(y,-.48+.034*Math.sin(E(1.412))+.022*Math.cos(E(.69)),T).sub(a.copy(m).applyQuaternion(x.quaternion))}}),l=[];i.traverse(c=>{c.isMesh&&c.userData.part===10&&c.userData.rig&&l.push(c)});for(let c of l)e[Number(c.userData.rig.slice(4))].add(c);if(e.some(c=>c.children.length===0))throw new Error("缺少帆船网格分组");return i.add(...e),{groups:e,hulls:t,step(c){for(let h of o)h(c)}}}function xp(i,e){let{road:t,drive:n,portrait:s}=i.userData;if(!t||!n||!s)throw new Error("模型缺少路线、脚踏或脸部数据，请同步更新网站资源。");let r=$s(t),a=new an,o=new Map,l=[];i.traverse(I=>{I.isMesh&&I.userData.part<=6&&l.push(I)}),i.add(a);for(let I of l){let{rig:D}=I.userData;if(!D)throw new Error("骑行部件缺少运动分组 "+I.name);if(!o.has(D)){let F=new an;F.name=D,a.add(F),o.set(D,F)}o.get(D).add(I)}let c=Math.round(r.length/(n.hubs[2]*2*Math.PI)),h=Math.round(c*18/38),d=op(o,n,h),u=mp(o,s),f=new P().fromArray(s,12),{passenger:g,picnic:b}=i.userData;if(!g||!b)throw Error("模型缺少大肥鱼和用餐动作数据，请同步更新湖光来信。");let m=pp(o,g,b),p=ky(i),x=kf(o,i.userData.groom,e.highQuality),_=["head","dsHead"].flatMap(I=>o.get(I).children.filter(D=>D.isMesh&&!/^(Silk skin|Ear ·|Apricot porcelain|Milk and peaches|Ink · cinnamon)/.test(D.material.name))),v=!1,M=new at,w=new at,E=new at,y=new P,T=new P,R=r.length/360;function N(I,D){let F=I*R,G=I*2*Math.PI/360,Y=G*c,O=G*h;d(O,Y),p.step(I);let H=0;if(D==="figure")a.position.set(0,0,0),a.quaternion.identity(),E.identity();else{let se=r.at(F),fe=r.at(F+R*1.8);H=Math.max(-.072,Math.min(.072,(fe.yaw-se.yaw)*.5));let De=-.36*Math.atan(R*R*se.curvature/9.81)+.005*Math.sin(O);a.position.copy(se.position),a.quaternion.copy(se.quaternion).multiply(w.setFromAxisAngle(vp,De)),E.setFromAxisAngle(gp,se.yaw)}M.copy(a.quaternion).invert().multiply(E);let Z=u(I,O,M,H,I%360);if(m(I,O,M),v||x(I,O,D),y.copy(a.position),D==="face"||D==="basket"){let se=D==="face"?f:Uy;T.copy(se),D==="face"&&T.addScaledVector(Z,.6),y.add(T.applyQuaternion(a.quaternion)).sub(T.copy(se).applyQuaternion(E))}return a}function L(I,D,F,G){return D.position.copy(F),T.copy(G),I!=="lake"&&I!=="figure"&&I!=="water"&&I!=="town"&&(D.position.applyQuaternion(E).add(y),T.applyQuaternion(E).add(y)),D.lookAt(T),D.updateMatrixWorld(),T}function U(I,D=!1){v=D;for(let[F,G]of o)G.visible=v?F===I||G.parent===o.get(I)&&F!=="drop"&&F!=="dsWave":!I||F.startsWith("ds")===(I==="dsHead");for(let F of _)F.visible=!v}return{step:N,frame:L,boats:p,isolate:U,cranks:h}}function dc(i){if(!Object.hasOwn(Qs,i))throw new Error("未知四季路段 "+i);return Qs[i]}function bp(i,e,t,n,s,r){let a=0,o=0,l,c=!1,h=!0,d=!1,u=e.querySelector(".lap"),f=document.getElementById("progress"),g=document.getElementById("position"),b=f.parentElement,m=document.getElementById("bank"),p=document.querySelector('[data-action="sound"]'),x=document.getElementById("music"),_=!1;function v(F){_=F,p.title=F?"关闭配乐和鲸鲸声":"开启配乐和鲸鲸声",p.setAttribute("aria-label",p.title),p.setAttribute("aria-pressed",String(F)),w()}function M(){_&&(v(!1),r("配乐未能播放，点扬声器可重试。"))}function w(){if(!_||!c||!h||document.hidden){x.pause();return}(!x.hasAttribute("src")||x.error)&&(x.src=x.dataset.track),x.currentTime=a%360,x.paused&&x.play().catch(F=>{F.name!=="AbortError"&&M()})}p.onclick=()=>{v(!_),c||r(_?"配乐和鲸鲸声已开启。":"声音已关闭。")},x.onerror=M,x.onloadedmetadata=()=>{_&&(x.currentTime=a%360)};function E(F){return Math.floor(F/60)+":"+String(Math.floor(F%60)).padStart(2,"0")}let y=Array.from(m.querySelectorAll("option:enabled"),F=>{let G=dc(F.value),Y=F.textContent;F.textContent=Y+"　"+E(G);let O=document.createElement("i");return O.dataset.stop=F.value,O.style.setProperty("--at",G/360),O.setAttribute("aria-hidden","true"),b.append(O),{name:Y,seconds:G}});f.max=360,f.oninput=()=>I(f.valueAsNumber),f.disabled=!1;function T(F=!1){t(a,F);let G=a>0&&a%360===0?360:a%360;u.setAttribute("stroke-dashoffset",1-G/360),f.value=G,b.style.setProperty("--played",G/360*100+"%");let Y=!m.hidden&&y.find(H=>Math.abs((G>358?G-360:G)-H.seconds)<2),O=(Y?Y.name+"　":"")+E(G)+" / "+E(360);g.textContent!==O&&(g.textContent=O,f.setAttribute("aria-valuetext",O))}function R(){!o&&!d&&h&&!document.hidden&&(o=requestAnimationFrame(N))}function N(F){if(o=0,c&&l!==void 0)if(_&&!x.paused&&x.readyState>=HTMLMediaElement.HAVE_METADATA){let G=x.currentTime;a=G+Math.round((a-G)/360)*360}else a+=Math.min(.15,Math.max(0,F-l)/1e3);l=F,T(),c&&R()}function L(){o&&cancelAnimationFrame(o),o=0,l=void 0}function U(F){if(d)return;c=F;let G=c?"暂停骑行":"继续骑行";e.title=G+"（空格）",e.setAttribute("aria-label",G),e.classList.toggle("paused",!c),l=void 0,w(),R()}function I(F,G){if(!Number.isFinite(F)||F<0)throw new RangeError("请使用非负秒数");if(d)throw new Error("三维上下文已中断");G&&n(G),L(),a=F,T(!0),c&&(w(),R())}function D(){w(),h&&!document.hidden?R():L()}return e.onclick=()=>U(!c),window.addEventListener("keydown",F=>{F.code!=="Space"||F.target.matches("button,select")||F.altKey||F.ctrlKey||F.metaKey||(F.preventDefault(),F.repeat||U(!c))}),i.addEventListener("webglcontextlost",()=>{d=!0,c=!1,w(),L()}),document.addEventListener("visibilitychange",D),new IntersectionObserver(([F])=>{h=F.isIntersecting,D()}).observe(i),U(s),I(0),window.lakeRide=Object.freeze({play:()=>U(!0),pause:()=>U(!1),seek:I,get time(){return a},get playing(){return c},lapSeconds:360}),R}var Rt={left:{view:"ride",eye:[.409,1.534,-2.943],aim:[-.07,1.534,0],height:.34,width:.3289},cheek:{view:"ride",eye:[.657,1.464,-3.1],aim:[-.0276,1.464,0],height:.158,width:.1252},profile:{view:"ride",eye:[-.076,1.52,-2.943],aim:[-.076,1.52,0],height:.343,width:.3318},jaw:{view:"ride",eye:[.54,1.5,-3.1],aim:[-.002,1.457,0],height:.183,width:.177},silhouette:{view:"figure",eye:[-.045,1.173,6.41],aim:[-.045,1.173,0],height:1.134,width:1.097},shoulders:{view:"figure",eye:[6.43,1.173,.039],aim:[-.052,1.173,0],height:1.134,width:1.097},smile:{view:"face",eye:[3.45,1.529,.57],aim:[-.031,1.51,0],height:.401,width:.49},course:{view:"ride",eye:[5.261,2.584,.636],aim:[.165,.959,-.061],height:1.733,width:.998},together:{view:"front",eye:[3.02615,1.536,2.28677],aim:[-.29,1.263,.05],height:.976,width:1.412},breeze:{view:"front",eye:[3.27403,1.536,1.86596],aim:[-.29,1.263,.05],height:.976,width:1.33},lunch:{view:"figure",eye:[-.084,1.134,2.667],aim:[-.804,1.096,.005],height:.58,width:.95},eye:{view:"face",eye:[4.162,1.506,.46],aim:[.022,1.508,0],height:.139,width:.222},sunny:{view:"face",eye:[1.49,1.805,3.6],aim:[-.0241,1.5367,0],height:.3112,width:.35071746},grace:{view:"face",eye:[3.452,1.538,1.518],aim:[-.015,1.504,0],height:.478,width:.514},sunlight:{view:"ride",eye:[.148,1.533,3.25],aim:[-.06,1.521,0],height:.406,width:.47096},lashes:{view:"face",eye:[2.944,1.496,.969],aim:[.035,1.505,.042],height:.121,width:.1694},breezeSide:{view:"face",eye:[.15,1.568,2.768],aim:[-.161,1.547,.002],height:.549,width:.74664},wave:{view:"ride",eye:[.423,1.914,2.811],aim:[-.13,1.464,0],height:.587,width:.79832},nape:{view:"figure",eye:[-2.46,1.68,1.49],aim:[-.172,1.455,0],height:.593,width:.819},blouse:{view:"figure",eye:[2.48,1.416,.262],aim:[-.071,1.236,0],height:.426,width:.5964},cuff:{view:"figure",eye:[1.721,1.403,2.11],aim:[-.093,1.22,.04],height:.463,width:.6019},brooch:{view:"figure",eye:[2.918,1.519,.063],aim:[-.025,1.291,.024],height:.168,width:.22008},dress:{view:"figure",eye:[.339664698,.9667,2.467291313],aim:[-.209,.942,.059],height:.58,width:.7656},pleats:{view:"figure",eye:[-1.528,1.314,2.674],aim:[-.264,.964,.025],height:.506,width:.62744},stitch:{view:"figure",eye:[-.29,1.213,2.82],aim:[-.228,.913,.093],height:.356,width:.5518},knee:{view:"figure",eye:[2.076,1.481,.764],aim:[-.132,.978,.042],height:.64,width:.8064},sash:{view:"figure",eye:[.841,1.294,2.114],aim:[-.199,1.02,.06],height:.552,width:.7728},whale:{view:"figure",eye:[-1.828,.943,1.895],aim:[-1.04,.942,.064],height:.454,width:.591},vista:{view:"ride",eye:[3.72,1.594,6.236],aim:[-.096,1.506,-.3],height:4.51,width:6.0885},pools:{view:"ride",eye:[1.75,1.69,3.019],aim:[-.06,.041,0],height:1.49,width:2.1903},ripples:{view:"water",eye:[.12,.173,-3.21],aim:[-.176,-.469,-4.702],height:.97,width:1.18},meal:{view:"figure",eye:[-.622,1.351,1.952],aim:[-.961,1.16,.225],height:.309,width:.44},apron:{view:"figure",eye:[-.204,1.871,.774],aim:[-.741,.914,.026],height:.35,width:.47},friends:{view:"ride",eye:[.64,1.455,2.269],aim:[-.336,1.247,0],height:1.087,width:1.66},wide:{view:"ride",eye:[1.578,1.256,4.985],aim:[-.073,1.053,-.149],height:2.57,width:3.97},crown:{view:"ride",eye:[1.148,3.343,-.041],aim:[-.077,1.499,-.056],height:.435,width:.530242},following:{view:"ride",eye:[-3.161,2.723,-.209],aim:[-.451,1.123,-.032],height:1.473,width:1.149559},overhead:{view:"figure",eye:[-.742,4.492,.026],aim:[-.74,1.27,0],height:1.868,width:2.93266},quarter:{view:"ride",eye:[-2.9,1.924,2.73],aim:[-.431,1.144,-.013],height:1.589,width:2.35162},airstream:{view:"ride",eye:[.297,1.45,4.819],aim:[-.737,1.357,-.23],height:1.073,width:1.64159},ribbons:{view:"ride",eye:[-2.119,1.247,1.816],aim:[-.626,1.285,.06],height:1.027,width:1.48905},blueSide:{view:"passenger",eye:[-2.390917,1.612,2.555012],aim:[-.757,1.155,.039],height:.355,width:.4544},blueSmile:{view:"passenger",eye:[-1.527614,1.6185,3.082923],aim:[-.752231,1.146,.029846],height:.324,width:.4212},blueEyes:{view:"passenger",eye:[-1.119592,1.39884,2.205602],aim:[-.764351,1.169,.02434],height:.245,width:.3479},bangs:{view:"passenger",eye:[.381247,1.6688,2.562801],aim:[-.791,1.19,.02],height:.123,width:.1845},temple:{view:"passenger",eye:[-2.435841,1.1544,1.627817],aim:[-.774404,1.136,.037337],height:.118,width:.169448},curls:{view:"passenger",eye:[-2.16,.87,-2.81],aim:[-.787,1.013,.013],height:.187,width:.2431},copperEnds:{view:"ride",eye:[-2.52,1.52,2.43],aim:[-1.212,1.454,.038],height:.41,width:.56088},copperWind:{view:"ride",eye:[-1.15,1.76,2.83],aim:[-.573,1.566,.092],height:.252,width:.363384},mistPath:{view:"ride",eye:[-4.6,1.62,1.02],aim:[.67,1.08,-.135],height:3.27,width:4.251},mistBay:{view:"ride",eye:[-5.6,2.346,4.511],aim:[.44,1.444,-.325],height:4.25,width:5.678},mistBend:{view:"ride",eye:[-6.34,1.65,3.52],aim:[.53,1.144,-1.6],height:3.94,width:5.4766},mistFront:{view:"ride",eye:[6.23,1.1,4.7],aim:[-1.42,1.09,.06],height:3.2,width:4.656}};var Sn={"claude-front":{seconds:3.14,rider:"head",angle:0,offset:-.019},"claude-right30":{seconds:3.14,rider:"head",angle:30,offset:-.017},"claude-right60":{seconds:3.14,rider:"head",angle:60,offset:-.014},"claude-side":{seconds:3.14,rider:"head",angle:90,offset:-.011},"claude-left30":{seconds:3.14,rider:"head",angle:-30,offset:-.011},"claude-left60":{seconds:3.14,rider:"head",angle:-60,offset:.004},"claude-left":{seconds:3.14,rider:"head",angle:-90,offset:.011},"ds-front":{seconds:2.29,rider:"dsHead",angle:0,offset:-.027},"ds-turn":{seconds:2.29,rider:"dsHead",angle:45,offset:-.021},"ds-side":{seconds:2.29,rider:"dsHead",angle:90,offset:-.012},"claude-eye":{seconds:3.14,rider:"head",lens:Rt.lashes},"claude-hair":{seconds:0,rider:"head",lens:Rt.breezeSide},"claude-back":{seconds:0,rider:"head",lens:Rt.nape},shirt:{seconds:0,rider:"head",lens:Rt.blouse},pin:{seconds:0,rider:"head",lens:Rt.brooch},skirt:{seconds:.37,rider:"head",lens:Rt.dress},hem:{seconds:.21,rider:"head",lens:Rt.stitch},"claude-tips":{seconds:0,rider:"head",lens:Rt.copperEnds},"ds-fringe":{seconds:2.29,rider:"dsHead",lens:Rt.bangs},"ds-temple":{seconds:2.29,rider:"dsHead",lens:Rt.temple},"ds-curls":{seconds:2.29,rider:"dsHead",lens:Rt.curls},"ds-tail":{seconds:0,rider:"dsHead",lens:Rt.whale},"ds-bowl":{seconds:0,rider:"dsHead",lens:Rt.meal},"ds-lace":{seconds:0,rider:"dsHead",lens:Rt.apron}};for(let i of["claude","ds"]){let{seconds:e,rider:t}=Sn[i+"-front"],n=i==="ds",s={seconds:e,rider:t,offset:0,lift:n?.041:.017,height:n?.582:.45};Sn[i+"-axes"]={actor:i,rider:t,seconds:e},Sn[i+"-top"]={...s,angle:0,pitch:60},Sn[i+"-rear"]={...s,angle:180},Sn[i+"-form"]={...s,angle:45,form:!0,height:n?.366:.338}}function yp(i){let e=/^(claude|ds)-(form|hair):(-?\d{1,3}):(-?\d{1,2})$/.exec(i);if(!e||Math.abs(e[3])>360||Math.abs(e[4])>90)throw Error("未知转面角度 "+i);let[,t,n,s,r]=e,a=t+(n==="form"?"-form":"-rear");return{...Sn[a],preset:a,angle:Number(s),pitch:Number(r)}}function Bh(i,e,t){if(t.lens)return t.lens;let{seconds:n,rider:s,angle:r,offset:a,pitch:o=0}=t,l=s==="dsHead",c=i.step(n,"figure");c.updateMatrixWorld();let h=new ye().fromArray(l?e.passenger:e.portrait);h.premultiply(c.getObjectByName(s).matrixWorld);let d=new P().setFromMatrixPosition(h),u=new P().setFromMatrixColumn(h,0).setY(0).normalize();u.applyAxisAngle(new P(0,1,0),-r*Math.PI/180),d.addScaledVector(new P(u.z,0,-u.x),a),d.y+=t.lift??(l?.00889:.01025);let f=o*Math.PI/180;u.multiplyScalar(Math.max(1e-8,Math.cos(f))).setY(Math.sin(f));let g=d.clone().addScaledVector(u,5.4),b=t.height??(l?.517:.368);return{eye:g.toArray(),aim:d.toArray(),height:b,width:b}}var Gh=i=>Math.round(i*1e5)/100,zy=new Qe({side:Mt,vertexShader:`varying vec3 N;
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
    }`});function By(i,e,t){let n=t==="ds",s=i.getObjectByName(n?"dsHead":"head"),r=new ye().fromArray(n?e.passenger:e.portrait).premultiply(s.matrixWorld),a=[0,1,2].map(y=>new P().setFromMatrixColumn(r,y).normalize()),o=new ye().makeBasis(...a).copyPosition(r);if(Math.abs(1-o.determinant())>1e-6)throw Error(t+" 的头部坐标轴不正交");let c=(n?s:s.getObjectByName("jaw")).children.find(y=>y.isMesh&&y.material.name.startsWith("Silk skin")),h=o.clone().invert().multiply(c.matrixWorld),d=new P,u=new Wt,f=c.geometry.attributes.position;for(let y=0;y<f.count;y++)u.expandByPoint(d.fromBufferAttribute(f,y).applyMatrix4(h));let g=u.getCenter(new P).applyMatrix4(o),b=u.getSize(new P),[m,p,x]=a,_=m.clone().negate(),v=p.clone().negate(),M=x.clone().negate(),w={front:[m,x],back:[_,x],"side-left":[p,x],"side-right":[v,x],top:[x,_],bottom:[M,m]},E={material:c.material.name,vertices:f.count,triangles:c.geometry.index.count/3,depth:Gh(b.x),width:Gh(b.y),height:Gh(b.z),center:g.toArray(),basis:a.map(y=>y.toArray())};return{center:g,directions:w,skin:c,stats:E}}var Vh=5.4;function _p(i,e,t,n,s,r){let a=new pn(-1,1,1,-1,.5,11),o=Qr(i,e,a,{getDistance:()=>Vh},r),l=new ji;i.getClearAlpha()&&(l.background=new Fe(15921129));let c=new ye,h=new ye,d=new P,u,f,g,b;function m(x,_,v){let{actor:M,rider:w,seconds:E}=x,y={shell:.352,form:.352,hair:.58,flow:M==="ds"?1.02:3.55}[_];if(!y)throw Error("未知头部图层 "+_);b=_,t.isolate(w,_==="shell"||_==="form");let T=t.step(E,"figure"),R=M==="ds"?["dsHead"]:["head","locks","ribbons"];for(let I of T.children)I.visible=I.visible&&R.includes(I.name);if(T.updateMatrixWorld(!0),f=By(T,s,M),u=T.getObjectByName(w),!Object.hasOwn(f.directions,v))throw Error("未知头部方向 "+v);let[N,L]=f.directions[v],U=new P().crossVectors(L,N);return c.makeBasis(U,L,N).setPosition(f.center).premultiply(u.matrixWorld.clone().invert()),l.clear(),g=new lt(f.skin.geometry,zy),g.matrixAutoUpdate=!1,g.frustumCulled=!1,l.add(g),{eye:[0,0,Vh],aim:[0,0,0],height:y,width:y,stats:f.stats}}function p(x,_,v,M,w,E){return x.updateMatrixWorld(!0),h.multiplyMatrices(u.matrixWorld,c),d.copy(M).applyMatrix4(h),a.position.copy(v).sub(M).transformDirection(h).multiplyScalar(Vh).add(d),a.up.set(0,1,0).transformDirection(h),a.lookAt(d),a.left=-(a.right=w*E/2),a.bottom=-(a.top=w/2),a.updateProjectionMatrix(),a.updateMatrixWorld(),b==="shell"?(g.matrix.copy(f.skin.matrixWorld),g.matrixWorldNeedsUpdate=!0,i.render(l,a)):(n("figure",a,d,_,x,t.boats.hulls,!0),o("figure")),a}return{select:m,draw:p}}var Vn=document.getElementById("scene"),Xh=document.getElementById("poster"),ni=document.getElementById("status"),nr=document.getElementById("locate"),jh=document.getElementById("study"),Gn=document.getElementById("pose"),xi=document.getElementById("axes"),Hh=document.getElementById("head-layer"),Wh=Array.from(xi.querySelectorAll("button")),Sp=document.getElementById("bank"),qh=document.getElementById("region"),pc=Array.from(document.querySelectorAll("button")),wp=pc.filter(i=>i.dataset.view),rs=i=>document.querySelector('[data-action="'+i+'"]'),Yt=new URLSearchParams(location.search),mc={ride:{eye:[.932,.994,4.766],aim:[-.134,.862,0],height:1.9,width:2.901},front:{eye:[4.28,1.491,2.877],aim:[-.149,1.166,.018],height:1.218,width:1.399},passenger:{eye:[-.322,1.236,2.734],aim:[-.814,.967,.014],height:.937,width:.952},face:{eye:[1.853,1.538,.809],aim:[-.01,1.509,.002],height:.441,width:.512},basket:{eye:[1.455,1.36,1.91],aim:[.513,.902,.028],height:.606,width:.765},figure:{eye:[1.395,1.22,5.27],aim:[-.176,.851,0],height:1.899,width:2.605},water:{eye:[0,.02,-3.24],aim:[-.22,-.38,-5.41],height:1.48,width:1.86},town:{eye:[40,12,-293],aim:[24,20,-465],height:78,width:126},lake:{eye:[163,617,536],aim:[0,0,-208],height:540,width:714}},Gy={ride:{eye:[3.36,1.306,2.516],aim:[-.102,.892,.041],height:2.016,width:1.785},figure:{eye:[3.37,1.64,4.55],aim:[-.07,.94,0],height:2.04,width:1.955},front:{eye:[4.481,1.526,2.81],aim:[-.189,1.022,.031],height:1.765,width:1.479},passenger:{eye:[-.056,1.231,2.637],aim:[-.799,.966,.031],height:.938,width:.867},face:{eye:[2.07,1.516,.907],aim:[-.031,1.507,.005],height:.606,width:.448},basket:{eye:[1.36,1.29,2.06],aim:[.52,.89,.032],height:.649,width:.671},water:{eye:[-.28,.33,-3.37],aim:[-.42,-.48,-4.06],height:1.24,width:.72},town:{eye:[37,12,-289],aim:[23,20,-465],height:88,width:68},lake:{eye:[718,766,8],aim:[0,0,-208],height:680,width:460}},Ap=(i,e,t)=>{i.setAttribute("aria-pressed",String(e)),i.title=t,i.setAttribute("aria-label",t)},Mp;function Tp(i){ni.dataset.state!=="error"&&(clearTimeout(Mp),ni.textContent=i,ni.hidden=!1,Mp=setTimeout(()=>{ni.dataset.state||(ni.hidden=!0)},3e3))}function Kh(){let i=document.body.classList.toggle("ui-hidden");Ap(rs("hide"),i,i?"显示控件":"隐藏控件")}function Ep(i){Xh.hidden=!1,ni.dataset.state="error",document.getElementById("progress").disabled=!0,nr.hidden=!0,xi.hidden=jh.hidden=Sp.hidden=!0,ni.hidden=!1;let e=document.createElement("span");e.textContent=i;let t=document.createElement("button");t.textContent="重试",t.onclick=()=>location.reload(),ni.replaceChildren(e,t),pc.forEach(n=>n.disabled=!0)}function Vy(i,e,t,n){if(typeof i=="string"){if(Object.hasOwn(Sn,i))return e("figure",i);if(i.includes(":")){let l=yp(i);return e("figure",l.preset,Bh(t,n,l))}if(Object.hasOwn(Rt,i))return e(Rt[i].view,"",Rt[i]);if(!Object.hasOwn(mc,i))throw new Error("未知镜头 "+i);return e(i)}let{eye:s,aim:r,height:a,view:o}=i;if(!Object.hasOwn(mc,o)||![s,r].every(l=>Array.isArray(l)&&l.length===3&&l.every(Number.isFinite))||!Number.isFinite(a)||a<=0||s.every((l,c)=>l===r[c]))throw new Error("镜头参数不完整");e(o,"",{custom:!0,eye:[...s],aim:[...r],height:a})}function fc(i){window.lakeRide.pause(),window.lakeRide.seek(Sn[i].seconds,i)}function Hy(i,e,t,n){let s=o=>{i.position.sub(e.target).multiplyScalar(o).add(e.target),e.update()};for(let o of wp)o.onclick=()=>t(o.dataset.view);nr.onclick=()=>t("ride"),rs("in").onclick=()=>s(.82),rs("out").onclick=()=>s(1/.82),rs("reset").onclick=n,rs("hide").onclick=Kh;let r=rs("fullscreen");r.hidden=!document.fullscreenEnabled,r.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(o){if(!(o instanceof TypeError))throw o;Tp("当前页面未获全屏权限。")}},document.addEventListener("fullscreenchange",()=>{Ap(r,!!document.fullscreenElement,document.fullscreenElement?"退出全屏":"全屏")});let a={0:n,"=":()=>s(.82),"+":()=>s(.82),"-":()=>s(1/.82),h:Kh,ArrowLeft:()=>e.rotateLeft(.14),ArrowRight:()=>e.rotateLeft(-.14),ArrowUp:()=>e.rotateUp(.102),ArrowDown:()=>e.rotateUp(-.102)};window.addEventListener("keydown",o=>{!e.enabled||o.target instanceof HTMLSelectElement||o.target instanceof HTMLInputElement&&o.key!=="h"||o.altKey||o.ctrlKey||o.metaKey||!Object.hasOwn(a,o.key)||(o.preventDefault(),a[o.key](),o.key.startsWith("Arrow")&&e.update())})}async function Wy(){pc.forEach(O=>O.disabled=!0);let i=Vn.getContext("webgl2",{antialias:!1,alpha:!1,preserveDrawingBuffer:!1});if(!i)throw new Error("请使用已开启硬件加速、支持 WebGL 2 的浏览器。");let e=new Jo({canvas:Vn,context:i});e.debug.onShaderError=(O,H,Z,se)=>{throw console.error(O.getShaderInfoLog(Z),O.getShaderInfoLog(se),O.getProgramInfoLog(H)),new Error("显卡无法编译场景的光影效果。")};let[t,n]=await Promise.all([bf(),new Zi().loadAsync(xf).catch(()=>{throw new Error("无法读取雪山背景。请检查 alps.webp 是否完整后重试。")})]);if(ni.dataset.state==="error"||i.isContextLost())return;let s=new ji,r=new Ut(24,1,.025,3200),a=r.clone(),o=Yt.get("quality")==="high",l=o||Yt.get("quality")!=="balanced"&&matchMedia("(pointer:fine)").matches,c=new ec(r,Vn);c.rotateSpeed=.55,c.zoomSpeed=1.25,c.panSpeed=.65,s.add(t);let h=ip(e,s,t,n),d=xp(t,{highQuality:l}),u=Qr(e,s,a,c,l,t.userData.road),f,g=Yt.get("axis")??"front";Yt.has("layer")&&(Hh.value=Yt.get("layer"));let b=new P,m=!1;function p(O,H){let Z=d.step(O,_),se=_==="water"&&(H||!m);if(m=_==="water",!xi.hidden){let Ne=2*c.getDistance()/r.projectionMatrix.elements[5];f.draw(Z,O,r.position,c.target,Ne,r.aspect);return}a.copy(r,!1);let fe=d.frame(_,a,r.position,c.target),De=c.getDistance();a.near=_==="lake"||_==="town"?Math.max(.1,.154*De):_==="water"?.093:Math.max(.032,Math.min(3,De*.225)),a.updateProjectionMatrix(),h(_,a,fe,O,Z,d.boats.hulls,se),u(_,O),_==="lake"&&(b.copy(Z.position).project(a),nr.hidden=Math.abs(b.x)>.955||Math.abs(b.y)>.94||Math.abs(b.z)>1,nr.style.left=50+b.x*50+"%",nr.style.top=50-b.y*50+"%")}let x,_="ride",v,M,w;function E(O,H){let Z=O/H;if(r.aspect=Z,M.custom){r.clearViewOffset();return}let se=Math.hypot(...M.eye.map((J,K)=>J-M.aim[K])),fe=!!Gn.value,De=(H>460?103:76)+(O<410?40:0)+(fe?H>460?64:38:0)+(!xi.hidden&&O<=960?48:0),Ne=Yt.get("ui")==="0"?0:Math.min(H*.36,De),ke=Math.max(M.height/(1-Ne/H),M.width/Z);r.fov=360/Math.PI*Math.atan(ke/(2*se)),r.setViewOffset(O,H,0,Ne*(fe?.058:.325),O,H)}function y(O,H="",Z=null){w=Z,_=O,Gn.value=H,jh.hidden=_!=="figure",Sp.hidden=!jh.hidden;let se=Sn[H];xi.hidden=!se?.actor,xi.hidden&&d.isolate(se?.rider,se?.form),nr.hidden=!0;let fe=Math.max(Vn.clientWidth,1),De=Math.max(Vn.clientHeight,1);if(v=fe/De<1,xi.hidden)M=w||(se?Bh(d,t.userData,se):v?Gy[_]:mc[_]);else{f??=_p(e,s,d,h,t.userData,l),M=f.select(se,Hh.value,g);for(let ke of Wh)ke.setAttribute("aria-pressed",String(ke.dataset.axis===g))}c.minPolarAngle=.02,c.maxPolarAngle=Math.PI*(_==="lake"?.475:_==="water"?.448:.496),c.minDistance=_==="lake"?18:_==="town"?10:_==="face"||_==="passenger"?.532:_==="water"?.375:1.25,c.maxDistance=_==="lake"?2400:_==="town"?460:_==="face"||_==="passenger"||_==="basket"?8:10,xi.hidden||(c.minDistance=.31,c.maxDistance=46),c.target.fromArray(M.aim),c.cursor.copy(c.target),c.maxTargetRadius=_==="lake"?462:_==="town"?145:_==="water"?.5:.94,r.position.fromArray(M.eye);let Ne=w||H;if(Ne){let ke=c.getDistance();c.minPolarAngle=0,c.maxPolarAngle=Math.PI,c.minDistance=Math.min(c.minDistance,ke),c.maxDistance=Math.max(c.maxDistance,ke),M.custom&&(r.fov=360/Math.PI*Math.atan(M.height/(2*ke))),r.lookAt(c.target)}E(fe,De),Ne||c.update();for(let ke of wp)ke.setAttribute("aria-pressed",String(ke.dataset.view===_));Xh.hidden&&x()}let T=0,R=0;function N(){let O=Vn.clientWidth,H=Vn.clientHeight;if(!O||!H||O===T&&H===R)return;T=O,R=H;let Z=o?9e6:l?494e4:218e4,se=Math.min(Math.max(o?2:l?1.56:1.24,devicePixelRatio),2,Math.sqrt(Z/(O*H)));e.setDrawingBufferSize(O,H,se),M&&(!M.custom&&O/H<1!==v?y(_,Gn.value,w):(E(O,H),x()))}N();let L=Yt.get("view"),U=Yt.get("pose");if((Yt.has("axis")||Yt.has("layer"))&&!Sn[U]?.actor)throw Error("请用 pose=claude-axes 或 pose=ds-axes 指定六向角色。");if(U&&!Object.hasOwn(Sn,U))throw new Error("未知定妆角度 "+U);if(L&&!Object.hasOwn(mc,L))throw new Error("未知镜头 "+L);let I=Yt.get("region");if(I!==null&&(U||Yt.has("t")))throw new Error("四季路段 region 不能与定妆角度 pose 或起始时间 t 同时使用。");let D=I===null?Yt.get("t"):String(dc(I));if(D!==null&&(!D.trim()||!Number.isFinite(Number(D))||Number(D)<0))throw new Error("起始时间 t 需要填写非负秒数");let F=Yt.get("shot");if(F&&!Object.hasOwn(Rt,F))throw new Error("未知对照机位 "+F);U?y("figure"):F?y(Rt[F].view,"",Rt[F]):y(L||"ride");let G=O=>Vy(O,y,d,t.userData);x=bp(Vn,rs("play"),p,G,Yt.get("autoplay")!=="0"&&!U,Tp),Gn.onchange=()=>Gn.value?fc(Gn.value):y("figure");for(let O of Wh)O.onclick=()=>{g=O.dataset.axis,fc(Gn.value)};Hh.onchange=()=>fc(Gn.value),qh.onchange=()=>{window.lakeRide.seek(dc(qh.value),_==="town"||_==="lake"?"ride":void 0),qh.value=""},U?(window.lakeRide.seek(D===null?Sn[U].seconds:Number(D),U),Yt.get("autoplay")==="1"&&window.lakeRide.play()):D!==null&&window.lakeRide.seek(Number(D)),new ResizeObserver(N).observe(Vn),c.addEventListener("change",()=>{if(!xi.hidden){let O=r.position.z>c.target.z&&Math.hypot(r.position.x-c.target.x,r.position.y-c.target.y)<1e-6;for(let H of Wh)H.setAttribute("aria-pressed",String(O&&H.dataset.axis===g))}x()}),Vn.addEventListener("webglcontextlost",()=>{c.enabled=!1,delete window.lakeRide}),Hy(r,c,y,()=>Gn.value&&!w?fc(Gn.value):y(_,Gn.value,w)),pc.forEach(O=>O.disabled=!1),Xh.hidden=!0,ni.hidden=!0,window.dispatchEvent(new Event("lake-ready"))}Vn.addEventListener("webglcontextlost",i=>{i.preventDefault(),Ep("浏览器释放了显卡资源，请重新载入作品。")});Yt.get("ui")==="0"&&(document.body.classList.add("embedded"),Kh());document.body.classList.add("ready");Wy().catch(i=>{console.error(i),Ep(i.message||"三维场景暂时无法显示。请检查场景文件和浏览器设置后重试。")});})();
