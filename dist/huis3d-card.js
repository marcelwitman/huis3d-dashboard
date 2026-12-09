var Vl="170",Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qd=0,Pc=1,tu=2;var Oh=1,Gl=2,Dn=3,ti=0,De=1,Oe=2,Kn=0,ns=1,Wr=2,Ic=3,Lc=4,eu=5,vi=100,nu=101,iu=102,su=103,ru=104,au=200,ou=201,lu=202,cu=203,vo=204,bo=205,hu=206,du=207,uu=208,fu=209,pu=210,mu=211,gu=212,xu=213,_u=214,Mo=0,wo=1,So=2,as=3,Eo=4,To=5,Ao=6,Ro=7,zh=0,yu=1,vu=2,Qn=0,bu=1,Mu=2,wu=3,$l=4,Su=5,Eu=6,Tu=7;var Bh=300,os=301,ls=302,Co=303,Po=304,ba=306,qe=1e3,Mi=1001,Io=1002,hn=1003,Au=1004;var ur=1005;var yn=1006,za=1007;var wi=1008;var Fn=1009,Hh=1010,Vh=1011,$s=1012,Wl=1013,Si=1014,Nn=1015,nr=1016,Xl=1017,ql=1018,cs=1020,Gh=35902,$h=1021,Wh=1022,cn=1023,Xh=1024,qh=1025,is=1026,hs=1027,Yh=1028,Yl=1029,Zh=1030,Zl=1031;var jl=1033,Br=33776,Hr=33777,Vr=33778,Gr=33779,Lo=35840,Do=35841,No=35842,ko=35843,Uo=36196,Fo=37492,Oo=37496,zo=37808,Bo=37809,Ho=37810,Vo=37811,Go=37812,$o=37813,Wo=37814,Xo=37815,qo=37816,Yo=37817,Zo=37818,jo=37819,Jo=37820,Ko=37821,$r=36492,Qo=36494,tl=36495,jh=36283,el=36284,nl=36285,il=36286;var Xr=2300,sl=2301,Ba=2302,Dc=2400,Nc=2401,kc=2402;var Ru=3200,Cu=3201;var Jh=0,Pu=1,jn="",fe="srgb",gs="srgb-linear",Ma="linear",ae="srgb";var Ui=7680;var Uc=519,Iu=512,Lu=513,Du=514,Kh=515,Nu=516,ku=517,Uu=518,Fu=519,rl=35044;var Fc="300 es",kn=2e3,qr=2001,On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oc=1234567,Os=Math.PI/180,Ws=180/Math.PI;function vn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[s&255]+Pe[s>>8&255]+Pe[s>>16&255]+Pe[s>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Ce(s,t,e){return Math.max(t,Math.min(e,s))}function Jl(s,t){return(s%t+t)%t}function Ou(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function zu(s,t,e){return s!==t?(e-s)/(t-s):0}function zs(s,t,e){return(1-e)*s+e*t}function Bu(s,t,e,n){return zs(s,t,1-Math.exp(-e*n))}function Hu(s,t=1){return t-Math.abs(Jl(s,t*2)-t)}function Vu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Gu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function $u(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Wu(s,t){return s+Math.random()*(t-s)}function Xu(s){return s*(.5-Math.random())}function qu(s){s!==void 0&&(Oc=s);let t=Oc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yu(s){return s*Os}function Zu(s){return s*Ws}function ju(s){return(s&s-1)===0&&s!==0}function Ju(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ku(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qu(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function se(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Qh={DEG2RAD:Os,RAD2DEG:Ws,generateUUID:vn,clamp:Ce,euclideanModulo:Jl,mapLinear:Ou,inverseLerp:zu,lerp:zs,damp:Bu,pingpong:Hu,smoothstep:Vu,smootherstep:Gu,randInt:$u,randFloat:Wu,randFloatSpread:Xu,seededRandom:qu,degToRad:Yu,radToDeg:Zu,isPowerOfTwo:ju,ceilPowerOfTwo:Ju,floorPowerOfTwo:Ku,setQuaternionFromProperEuler:Qu,normalize:se,denormalize:ln},rt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],S=i[1],M=i[4],y=i[7],C=i[2],T=i[5],P=i[8];return r[0]=a*x+o*S+l*C,r[3]=a*g+o*M+l*T,r[6]=a*m+o*y+l*P,r[1]=c*x+h*S+d*C,r[4]=c*g+h*M+d*T,r[7]=c*m+h*y+d*P,r[2]=u*x+f*S+p*C,r[5]=u*g+f*M+p*T,r[8]=u*m+f*y+p*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new Wt;function td(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tf(){let s=Yr("canvas");return s.style.display="block",s}var zc={};function Us(s){s in zc||(zc[s]=!0,console.warn(s))}function ef(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function nf(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sf(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Un(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Bc=[.64,.33,.3,.6,.15,.06],Hc=[.2126,.7152,.0722],Vc=[.3127,.329],Gc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[gs]:{primaries:Bc,whitePoint:Vc,transfer:Ma,toXYZ:Gc,fromXYZ:$c,luminanceCoefficients:Hc,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:Bc,whitePoint:Vc,transfer:ae,toXYZ:Gc,fromXYZ:$c,luminanceCoefficients:Hc,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}});var Fi,al=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fi===void 0&&(Fi=Yr("canvas")),Fi.width=t.width,Fi.height=t.height;let n=Fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rf=0,Zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Va(i[a].image)):r.push(Va(i[a]))}else r=Va(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Va(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?al.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var af=0,Ye=class s extends On{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Mi,i=Mi,r=yn,a=wi,o=cn,l=Fn,c=s.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=vn(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qe:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qe:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Bh;Ye.DEFAULT_ANISOTROPY=1;var oe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,C=(m+1)/2,T=(h+u)/4,P=(d+x)/4,D=(p+g)/4;return M>y&&M>C?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=P/n):y>C?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=D/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=P/r,i=D/r),this.set(n,i,r,e),this}let S=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(d-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends On{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ye(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Zr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==p){let g=1-o,m=l*u+c*f+h*p+d*x,S=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let C=Math.sqrt(M),T=Math.atan2(C,m*S);g=Math.sin(g*T)/C,o=Math.sin(o*T)/C}let y=o*S;if(l=l*g+u*y,c=c*g+f*y,h=h*g+p*y,d=d*g+x*y,g===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ga=new I,Wc=new dn,Ei=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),pr.subVectors(this.max,Rs),Oi.subVectors(t.a,Rs),zi.subVectors(t.b,Rs),Bi.subVectors(t.c,Rs),$n.subVectors(zi,Oi),Wn.subVectors(Bi,zi),fi.subVectors(Oi,Bi);let e=[0,-$n.z,$n.y,0,-Wn.z,Wn.y,0,-fi.z,fi.y,$n.z,0,-$n.x,Wn.z,0,-Wn.x,fi.z,0,-fi.x,-$n.y,$n.x,0,-Wn.y,Wn.x,0,-fi.y,fi.x,0];return!$a(e,Oi,zi,Bi,pr)||(e=[1,0,0,0,1,0,0,0,1],!$a(e,Oi,zi,Bi,pr))?!1:(mr.crossVectors($n,Wn),e=[mr.x,mr.y,mr.z],$a(e,Oi,zi,Bi,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rn=[new I,new I,new I,new I,new I,new I,new I,new I],sn=new I,fr=new Ei,Oi=new I,zi=new I,Bi=new I,$n=new I,Wn=new I,fi=new I,Rs=new I,pr=new I,mr=new I,pi=new I;function $a(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){pi.fromArray(s,r);let o=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var of=new Ei,Cs=new I,Wa=new I,Xs=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):of.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);let e=Cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(Wa)),this.expandByPoint(Cs.copy(t.center).sub(Wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new I,Xa=new I,gr=new I,Xn=new I,qa=new I,xr=new I,Ya=new I,qs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xa.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Xa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(gr),o=Xn.dot(this.direction),l=-Xn.dot(gr),c=Xn.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Xa).addScaledVector(gr,u),f}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);let n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,i,r){qa.subVectors(e,t),xr.subVectors(n,t),Ya.crossVectors(qa,xr);let a=this.direction.dot(Ya),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,t);let l=o*this.direction.dot(xr.crossVectors(Xn,xr));if(l<0)return null;let c=o*this.direction.dot(qa.cross(Xn));if(c<0||l+c>a)return null;let h=-o*Xn.dot(Ya);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class s{constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,p,x,g)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),a=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lf,t,cf)}lookAt(t,e,n){let i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),qn.crossVectors(n,$e),qn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),qn.crossVectors(n,$e)),qn.normalize(),_r.crossVectors($e,qn),i[0]=qn.x,i[4]=_r.x,i[8]=$e.x,i[1]=qn.y,i[5]=_r.y,i[9]=$e.y,i[2]=qn.z,i[6]=_r.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],S=n[3],M=n[7],y=n[11],C=n[15],T=i[0],P=i[4],D=i[8],w=i[12],b=i[1],R=i[5],$=i[9],G=i[13],W=i[2],it=i[6],J=i[10],ht=i[14],j=i[3],gt=i[7],bt=i[11],Tt=i[15];return r[0]=a*T+o*b+l*W+c*j,r[4]=a*P+o*R+l*it+c*gt,r[8]=a*D+o*$+l*J+c*bt,r[12]=a*w+o*G+l*ht+c*Tt,r[1]=h*T+d*b+u*W+f*j,r[5]=h*P+d*R+u*it+f*gt,r[9]=h*D+d*$+u*J+f*bt,r[13]=h*w+d*G+u*ht+f*Tt,r[2]=p*T+x*b+g*W+m*j,r[6]=p*P+x*R+g*it+m*gt,r[10]=p*D+x*$+g*J+m*bt,r[14]=p*w+x*G+g*ht+m*Tt,r[3]=S*T+M*b+y*W+C*j,r[7]=S*P+M*R+y*it+C*gt,r[11]=S*D+M*$+y*J+C*bt,r[15]=S*w+M*G+y*ht+C*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*f-n*l*f)+x*(+e*l*f-e*c*u+r*a*u-i*a*f+i*c*h-r*l*h)+g*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+m*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],S=d*g*c-x*u*c+x*l*f-o*g*f-d*l*m+o*u*m,M=p*u*c-h*g*c-p*l*f+a*g*f+h*l*m-a*u*m,y=h*x*c-p*d*c+p*o*f-a*x*f-h*o*m+a*d*m,C=p*d*l-h*x*l-p*o*u+a*x*u+h*o*g-a*d*g,T=e*S+n*M+i*y+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=S*P,t[1]=(x*u*r-d*g*r-x*i*f+n*g*f+d*i*m-n*u*m)*P,t[2]=(o*g*r-x*l*r+x*i*c-n*g*c-o*i*m+n*l*m)*P,t[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*f-n*l*f)*P,t[4]=M*P,t[5]=(h*g*r-p*u*r+p*i*f-e*g*f-h*i*m+e*u*m)*P,t[6]=(p*l*r-a*g*r-p*i*c+e*g*c+a*i*m-e*l*m)*P,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*f+e*l*f)*P,t[8]=y*P,t[9]=(p*d*r-h*x*r-p*n*f+e*x*f+h*n*m-e*d*m)*P,t[10]=(a*x*r-p*o*r+p*n*c-e*x*c-a*n*m+e*o*m)*P,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*f-e*o*f)*P,t[12]=C*P,t[13]=(h*x*i-p*d*i+p*n*u-e*x*u-h*n*g+e*d*g)*P,t[14]=(p*o*i-a*x*i-p*n*l+e*x*l+a*n*g-e*o*g)*P,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,g=a*d,m=o*d,S=l*c,M=l*h,y=l*d,C=n.x,T=n.y,P=n.z;return i[0]=(1-(x+m))*C,i[1]=(f+y)*C,i[2]=(p-M)*C,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(u+m))*T,i[6]=(g+S)*T,i[7]=0,i[8]=(p+M)*P,i[9]=(g-S)*P,i[10]=(1-(u+x))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Hi.set(i[0],i[1],i[2]).length(),a=Hi.set(i[4],i[5],i[6]).length(),o=Hi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],rn.copy(this);let c=1/r,h=1/a,d=1/o;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=d,rn.elements[9]*=d,rn.elements[10]*=d,e.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=kn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,p;if(o===kn)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===qr)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=kn){let l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-r),u=(e+t)*c,f=(n+i)*h,p,x;if(o===kn)p=(a+r)*d,x=-2*d;else if(o===qr)p=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hi=new I,rn=new ge,lf=new I(0,0,0),cf=new I(1,1,1),qn=new I,_r=new I,$e=new I,Xc=new ge,qc=new dn,bn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hf=0,Yc=new I,Vi=new dn,Pn=new ge,yr=new I,Ps=new I,df=new I,uf=new dn,Zc=new I(1,0,0),jc=new I(0,1,0),Jc=new I(0,0,1),Kc={type:"added"},ff={type:"removed"},Gi={type:"childadded",child:null},Za={type:"childremoved",child:null},Ne=class s extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new bn,n=new dn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new Wt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Ps,yr,this.up):Pn.lookAt(yr,Ps,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ff),Za.child=t,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ne.DEFAULT_UP=new I(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new I,In=new I,ja=new I,Ln=new I,$i=new I,Wi=new I,Qc=new I,Ja=new I,Ka=new I,Qa=new I,to=new oe,eo=new oe,no=new oe,Jn=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),an.subVectors(t,e),i.cross(an);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){an.subVectors(i,e),In.subVectors(n,e),ja.subVectors(t,e);let a=an.dot(an),o=an.dot(In),l=an.dot(ja),c=In.dot(In),h=In.dot(ja),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return to.setScalar(0),eo.setScalar(0),no.setScalar(0),to.fromBufferAttribute(t,e),eo.fromBufferAttribute(t,n),no.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(to,r.x),a.addScaledVector(eo,r.y),a.addScaledVector(no,r.z),a}static isFrontFacing(t,e,n,i){return an.subVectors(n,e),In.subVectors(t,e),an.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),In.subVectors(this.a,this.b),an.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;$i.subVectors(i,n),Wi.subVectors(r,n),Ja.subVectors(t,n);let l=$i.dot(Ja),c=Wi.dot(Ja);if(l<=0&&c<=0)return e.copy(n);Ka.subVectors(t,i);let h=$i.dot(Ka),d=Wi.dot(Ka);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector($i,a);Qa.subVectors(t,r);let f=$i.dot(Qa),p=Wi.dot(Qa);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Wi,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Qc.subVectors(r,i),o=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Qc,o);let m=1/(g+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector($i,a).addScaledVector(Wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},vr={h:0,s:0,l:0};function io(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=Jl(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=io(a,r,t+1/3),this.g=io(a,r,t),this.b=io(a,r,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){let n=ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return Qt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ce(Ie.r*255,0,255))*65536+Math.round(Ce(Ie.g*255,0,255))*256+Math.round(Ce(Ie.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Ie.copy(this),e);let n=Ie.r,i=Ie.g,r=Ie.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=fe){Qt.fromWorkingColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,i=Ie.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(vr);let n=zs(Yn.h,vr.h,e),i=zs(Yn.s,vr.s,e),r=zs(Yn.l,vr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new Kt;Kt.NAMES=ed;var pf=0,ei=class extends On{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=vn(),this.name="",this.blending=ns,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vo,this.blendDst=bo,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vo&&(n.blendSrc=this.blendSrc),this.blendDst!==bo&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends ei{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new I,br=new rt,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rl&&(t.usage=this.usage),t}};var Kr=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},mf=0,Je=new ge,so=new Ne,Xi=new I,We=new Ei,Is=new Ei,Re=new I,ze=class s extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?Qr:Kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return so.lookAt(t),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(We.min,Is.min),We.expandByPoint(Re),Re.addVectors(We.max,Is.max),We.expandByPoint(Re)):(We.expandByPoint(Is.min),We.expandByPoint(Is.max))}We.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(t,c),Re.add(Xi)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new I,l[D]=new I;let c=new I,h=new I,d=new I,u=new rt,f=new rt,p=new rt,x=new I,g=new I;function m(D,w,b){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,b),u.fromBufferAttribute(r,D),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(R),o[D].add(x),o[w].add(x),o[b].add(x),l[D].add(g),l[w].add(g),l[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,w=S.length;D<w;++D){let b=S[D],R=b.start,$=b.count;for(let G=R,W=R+$;G<W;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new I,y=new I,C=new I,T=new I;function P(D){C.fromBufferAttribute(i,D),T.copy(C);let w=o[D];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),y.crossVectors(T,w);let R=y.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,R)}for(let D=0,w=S.length;D<w;++D){let b=S[D],R=b.start,$=b.count;for(let G=R,W=R+$;G<W;G+=3)P(t.getX(G+0)),P(t.getX(G+1)),P(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new ge,mi=new qs,Mr=new Xs,eh=new I,wr=new I,Sr=new I,Er=new I,ro=new I,Tr=new I,nh=new I,Ar=new I,wt=class extends Ne{constructor(t=new ze,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ro.fromBufferAttribute(d,t),a?Tr.addScaledVector(ro,h):Tr.addScaledVector(ro.sub(e),h))}e.add(Tr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(Mr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Mr,eh)===null||mi.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(r).invert(),mi.copy(t.ray).applyMatrix4(th),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,C=M;y<C;y+=3){let T=o.getX(y),P=o.getX(y+1),D=o.getX(y+2);i=Rr(this,m,t,n,c,h,d,T,P,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);i=Rr(this,a,t,n,c,h,d,S,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,C=M;y<C;y+=3){let T=y,P=y+1,D=y+2;i=Rr(this,m,t,n,c,h,d,T,P,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=g,M=g+1,y=g+2;i=Rr(this,a,t,n,c,h,d,S,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function gf(s,t,e,n,i,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ti,o),l===null)return null;Ar.copy(o),Ar.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ar);return c<e.near||c>e.far?null:{distance:c,point:Ar.clone(),object:s}}function Rr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,wr),s.getVertexPosition(l,Sr),s.getVertexPosition(c,Er);let h=gf(s,t,e,n,wr,Sr,Er,nh);if(h){let d=new I;Jn.getBarycoord(nh,wr,Sr,Er,d),i&&(h.uv=Jn.getInterpolatedAttribute(i,o,l,c,d,new rt)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,o,l,c,d,new rt)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Jn.getNormal(wr,Sr,Er,u.normal),h.face=u,h.barycoord=d}return h}var Ze=class s extends ze{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function p(x,g,m,S,M,y,C,T,P,D,w){let b=y/P,R=C/D,$=y/2,G=C/2,W=T/2,it=P+1,J=D+1,ht=0,j=0,gt=new I;for(let bt=0;bt<J;bt++){let Tt=bt*R-G;for(let Ht=0;Ht<it;Ht++){let te=Ht*b-$;gt[x]=te*S,gt[g]=Tt*M,gt[m]=W,c.push(gt.x,gt.y,gt.z),gt[x]=0,gt[g]=0,gt[m]=T>0?1:-1,h.push(gt.x,gt.y,gt.z),d.push(Ht/P),d.push(1-bt/D),ht+=1}}for(let bt=0;bt<D;bt++)for(let Tt=0;Tt<P;Tt++){let Ht=u+Tt+it*bt,te=u+Tt+it*(bt+1),V=u+(Tt+1)+it*(bt+1),ut=u+(Tt+1)+it*bt;l.push(Ht,te,ut),l.push(te,V,ut),j+=6}o.addGroup(f,j,w),f+=j,u+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Fe(s){let t={};for(let e=0;e<s.length;e++){let n=ds(s[e]);for(let i in n)t[i]=n[i]}return t}function xf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var _f={clone:ds,merge:Fe},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends ei{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ta=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new I,ih=new rt,sh=new rt,Le=class extends ta{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,ih,sh),e.subVectors(sh,ih)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Os*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qi=-90,Yi=1,cl=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Le(qi,Yi,t,e);i.layers=this.layers,this.add(i);let r=new Le(qi,Yi,t,e);r.layers=this.layers,this.add(r);let a=new Le(qi,Yi,t,e);a.layers=this.layers,this.add(a);let o=new Le(qi,Yi,t,e);o.layers=this.layers,this.add(o);let l=new Le(qi,Yi,t,e);l.layers=this.layers,this.add(l);let c=new Le(qi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ea=class extends Ye{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:os,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hl=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ea(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ze(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Kn});r.uniforms.tEquirect.value=e;let a=new wt(i,r),o=e.minFilter;return e.minFilter===wi&&(e.minFilter=yn),new cl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ao=new I,bf=new I,Mf=new Wt,on=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ao.subVectors(n,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ao),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mf.getNormalMatrix(t),i=this.coplanarPoint(ao).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Xs,Cr=new I,Ys=class{constructor(t=new on,e=new on,n=new on,i=new on,r=new on,a=new on){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],p=i[9],x=i[10],g=i[11],m=i[12],S=i[13],M=i[14],y=i[15];if(n[0].setComponents(l-r,u-c,g-f,y-m).normalize(),n[1].setComponents(l+r,u+c,g+f,y+m).normalize(),n[2].setComponents(l+a,u+h,g+p,y+S).normalize(),n[3].setComponents(l-a,u-h,g-p,y-S).normalize(),n[4].setComponents(l-o,u-d,g-x,y-M).normalize(),e===kn)n[5].setComponents(l+o,u+d,g+x,y+M).normalize();else if(e===qr)n[5].setComponents(o,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Cr.x=i.normal.x>0?t.max.x:t.min.x,Cr.y=i.normal.y>0?t.max.y:t.min.y,Cr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function id(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wf(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Sn=class s extends ze{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let S=m*u-a;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-S,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let M=S+c*m,y=S+c*(m+1),C=S+1+c*(m+1),T=S+1+c*m;f.push(M,y,T),f.push(y,C,T)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lf=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,Yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bp=`PhysicalMaterial material;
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
#endif`,Mp=`struct PhysicalMaterial {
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
}`,wp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Im=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,jm=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 color;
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
}`,e0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Sf,alphahash_pars_fragment:Ef,alphamap_fragment:Tf,alphamap_pars_fragment:Af,alphatest_fragment:Rf,alphatest_pars_fragment:Cf,aomap_fragment:Pf,aomap_pars_fragment:If,batching_pars_vertex:Lf,batching_vertex:Df,begin_vertex:Nf,beginnormal_vertex:kf,bsdfs:Uf,iridescence_fragment:Ff,bumpmap_pars_fragment:Of,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Vf,color_fragment:Gf,color_pars_fragment:$f,color_pars_vertex:Wf,color_vertex:Xf,common:qf,cube_uv_reflection_fragment:Yf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:jf,displacementmap_vertex:Jf,emissivemap_fragment:Kf,emissivemap_pars_fragment:Qf,colorspace_fragment:tp,colorspace_pars_fragment:ep,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:ap,fog_vertex:op,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:dp,lightmap_pars_fragment:up,lights_lambert_fragment:fp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:xp,lights_toon_pars_fragment:_p,lights_phong_fragment:yp,lights_phong_pars_fragment:vp,lights_physical_fragment:bp,lights_physical_pars_fragment:Mp,lights_fragment_begin:wp,lights_fragment_maps:Sp,lights_fragment_end:Ep,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Cp,map_fragment:Pp,map_pars_fragment:Ip,map_particle_fragment:Lp,map_particle_pars_fragment:Dp,metalnessmap_fragment:Np,metalnessmap_pars_fragment:kp,morphinstance_vertex:Up,morphcolor_vertex:Fp,morphnormal_vertex:Op,morphtarget_pars_vertex:zp,morphtarget_vertex:Bp,normal_fragment_begin:Hp,normal_fragment_maps:Vp,normal_pars_fragment:Gp,normal_pars_vertex:$p,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:jp,opaque_fragment:Jp,packing:Kp,premultiplied_alpha_fragment:Qp,project_vertex:tm,dithering_fragment:em,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:dm,skinnormal_vertex:um,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:xm,transmission_pars_fragment:_m,uv_pars_fragment:ym,uv_pars_vertex:vm,uv_vertex:bm,worldpos_vertex:Mm,background_vert:wm,background_frag:Sm,backgroundCube_vert:Em,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distanceRGBA_vert:Im,distanceRGBA_frag:Lm,equirect_vert:Dm,equirect_frag:Nm,linedashed_vert:km,linedashed_frag:Um,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:zm,meshlambert_frag:Bm,meshmatcap_vert:Hm,meshmatcap_frag:Vm,meshnormal_vert:Gm,meshnormal_frag:$m,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:jm,points_vert:Jm,points_frag:Km,shadow_vert:Qm,shadow_frag:t0,sprite_vert:e0,sprite_frag:n0},xt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},_n={basic:{uniforms:Fe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Fe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Fe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Fe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Fe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Fe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Fe([xt.points,xt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Fe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Fe([xt.common,xt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Fe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Fe([xt.sprite,xt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Fe([xt.common,xt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Fe([xt.lights,xt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};_n.physical={uniforms:Fe([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Pr={r:0,b:0,g:0},xi=new bn,i0=new ge;function s0(s,t,e,n,i,r,a){let o=new Kt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function p(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function x(S){let M=!1,y=p(S);y===null?m(o,l):y&&y.isColor&&(m(y,1),M=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,M){let y=p(M);y&&(y.isCubeTexture||y.mapping===ba)?(h===void 0&&(h=new wt(new Ze(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:ds(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),xi.copy(M.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(xi)),h.material.toneMapped=Qt.getTransfer(y.colorSpace)!==ae,(d!==y||u!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new wt(new Sn(2,2),new wn({name:"BackgroundMaterial",uniforms:ds(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(y.colorSpace)!==ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,M){S.getRGB(Pr,nd(s)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(o,l)},render:x,addToRenderList:g}}function r0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(b,R,$,G,W){let it=!1,J=d(G,$,R);r!==J&&(r=J,c(r.object)),it=f(b,G,$,W),it&&p(b,G,$,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,y(b,R,$,G),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function d(b,R,$){let G=$.wireframe===!0,W=n[b.id];W===void 0&&(W={},n[b.id]=W);let it=W[R.id];it===void 0&&(it={},W[R.id]=it);let J=it[G];return J===void 0&&(J=u(l()),it[G]=J),J}function u(b){let R=[],$=[],G=[];for(let W=0;W<e;W++)R[W]=0,$[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:$,attributeDivisors:G,object:b,attributes:{},index:null}}function f(b,R,$,G){let W=r.attributes,it=R.attributes,J=0,ht=$.getAttributes();for(let j in ht)if(ht[j].location>=0){let bt=W[j],Tt=it[j];if(Tt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(Tt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(Tt=b.instanceColor)),bt===void 0||bt.attribute!==Tt||Tt&&bt.data!==Tt.data)return!0;J++}return r.attributesNum!==J||r.index!==G}function p(b,R,$,G){let W={},it=R.attributes,J=0,ht=$.getAttributes();for(let j in ht)if(ht[j].location>=0){let bt=it[j];bt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor));let Tt={};Tt.attribute=bt,bt&&bt.data&&(Tt.data=bt.data),W[j]=Tt,J++}r.attributes=W,r.attributesNum=J,r.index=G}function x(){let b=r.newAttributes;for(let R=0,$=b.length;R<$;R++)b[R]=0}function g(b){m(b,0)}function m(b,R){let $=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;$[b]=1,G[b]===0&&(s.enableVertexAttribArray(b),G[b]=1),W[b]!==R&&(s.vertexAttribDivisor(b,R),W[b]=R)}function S(){let b=r.newAttributes,R=r.enabledAttributes;for(let $=0,G=R.length;$<G;$++)R[$]!==b[$]&&(s.disableVertexAttribArray($),R[$]=0)}function M(b,R,$,G,W,it,J){J===!0?s.vertexAttribIPointer(b,R,$,W,it):s.vertexAttribPointer(b,R,$,G,W,it)}function y(b,R,$,G){x();let W=G.attributes,it=$.getAttributes(),J=R.defaultAttributeValues;for(let ht in it){let j=it[ht];if(j.location>=0){let gt=W[ht];if(gt===void 0&&(ht==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),ht==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor)),gt!==void 0){let bt=gt.normalized,Tt=gt.itemSize,Ht=t.get(gt);if(Ht===void 0)continue;let te=Ht.buffer,V=Ht.type,ut=Ht.bytesPerElement,At=V===s.INT||V===s.UNSIGNED_INT||gt.gpuType===Wl;if(gt.isInterleavedBufferAttribute){let ct=gt.data,Ut=ct.stride,zt=gt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ft=0;Ft<j.locationSize;Ft++)m(j.location+Ft,ct.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ft=0;Ft<j.locationSize;Ft++)g(j.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,te);for(let Ft=0;Ft<j.locationSize;Ft++)M(j.location+Ft,Tt/j.locationSize,V,bt,Ut*ut,(zt+Tt/j.locationSize*Ft)*ut,At)}else{if(gt.isInstancedBufferAttribute){for(let ct=0;ct<j.locationSize;ct++)m(j.location+ct,gt.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let ct=0;ct<j.locationSize;ct++)g(j.location+ct);s.bindBuffer(s.ARRAY_BUFFER,te);for(let ct=0;ct<j.locationSize;ct++)M(j.location+ct,Tt/j.locationSize,V,bt,Tt*ut,Tt/j.locationSize*ct*ut,At)}}else if(J!==void 0){let bt=J[ht];if(bt!==void 0)switch(bt.length){case 2:s.vertexAttrib2fv(j.location,bt);break;case 3:s.vertexAttrib3fv(j.location,bt);break;case 4:s.vertexAttrib4fv(j.location,bt);break;default:s.vertexAttrib1fv(j.location,bt)}}}}S()}function C(){D();for(let b in n){let R=n[b];for(let $ in R){let G=R[$];for(let W in G)h(G[W].object),delete G[W];delete R[$]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let $ in R){let G=R[$];for(let W in G)h(G[W].object),delete G[W];delete R[$]}delete n[b.id]}function P(b){for(let R in n){let $=n[R];if($[b.id]===void 0)continue;let G=$[b.id];for(let W in G)h(G[W].object),delete G[W];delete $[b.id]}}function D(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function a0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function o0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==cn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let D=P===nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Fn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Nn&&!D)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:C,maxSamples:T}}function l0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new on,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,M=S*4,y=m.clippingState||null;l.value=y,y=h(p,u,M,f);for(let C=0;C!==M;++C)y[C]=e[C];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=f;M!==x;++M,y+=4)a.copy(d[M]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function c0(s){let t=new WeakMap;function e(a,o){return o===Co?a.mapping=os:o===Po&&(a.mapping=ls),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Co||o===Po)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new hl(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var na=class extends ta{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ts=4,rh=[.125,.215,.35,.446,.526,.582],bi=20,oo=new na,ah=new Kt,lo=null,co=0,ho=0,uo=!1,yi=(1+Math.sqrt(5))/2,Zi=1/yi,oh=[new I(-yi,Zi,0),new I(yi,Zi,0),new I(-Zi,0,yi),new I(Zi,0,yi),new I(0,yi,-Zi),new I(0,yi,Zi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],us=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lo,co,ho),this._renderer.xr.enabled=uo,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:nr,format:cn,colorSpace:gs,depthBuffer:!1},i=lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h0(r)),this._blurMaterial=d0(r,t,e)}return i}_compileMaterial(t){let e=new wt(this._lodPlanes[0],t);this._renderer.compile(e,oo)}_sceneToCubeUV(t,e,n,i){let o=new Le(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(ah),h.toneMapping=Qn,h.autoClear=!1;let f=new Mn({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),p=new wt(new Ze,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(ah),x=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):S===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let M=this._cubeSize;Ir(i,S*M,m>2?M:0,M,M),h.setRenderTarget(i),x&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===os||t.mapping===ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new wt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,oo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=oh[(i-r-1)%oh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new wt(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bi-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):bi;g>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bi}`);let m=[],S=0;for(let P=0;P<bi;++P){let D=P/x,w=Math.exp(-D*D/2);m.push(w),P===0?S+=w:P<g&&(S+=2*w)}for(let P=0;P<m.length;P++)m[P]=m[P]/S;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let y=this._sizeLods[i],C=3*y*(i>M-ts?i-M+ts:0),T=4*(this._cubeSize-y);Ir(e,C,T,3*y,2*y),l.setRenderTarget(e),l.render(d,oo)}};function h0(s){let t=[],e=[],n=[],i=s,r=s-ts+1+rh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-ts?l=rh[a-s+ts-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,g=2,m=1,S=new Float32Array(x*p*f),M=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let T=0;T<f;T++){let P=T%3*2/3-1,D=T>2?0:-1,w=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];S.set(w,x*p*T),M.set(u,g*p*T);let b=[T,T,T,T,T,T];y.set(b,m*p*T)}let C=new ze;C.setAttribute("position",new Xe(S,x)),C.setAttribute("uv",new Xe(M,g)),C.setAttribute("faceIndex",new Xe(y,m)),t.push(C),i>ts&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lh(s,t,e){let n=new zn(s,t,e);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function d0(s,t,e){let n=new Float32Array(bi),i=new I(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function ch(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function hh(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function u0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Co||l===Po,h=l===os||l===ls;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new us(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new us(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function f0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function p0(s,t,e,n){let i={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}u.removeEventListener("dispose",a),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let M=0,y=S.length;M<y;M+=3){let C=S[M+0],T=S[M+1],P=S[M+2];u.push(C,T,T,P,P,C)}}else if(p!==void 0){let S=p.array;x=p.version;for(let M=0,y=S.length/3-1;M<y;M+=3){let C=M+0,T=M+1,P=M+2;u.push(C,T,T,P,P,C)}}else return;let g=new(td(u)?Qr:Kr)(u,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function m0(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/a,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,p);let m=0;for(let S=0;S<p;S++)m+=f[S]*x[S];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function g0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function x0(s,t,e){let n=new WeakMap,i=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let w=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*C*4*d),P=new jr(T,y,C,d);P.type=Nn,P.needsUpdate=!0;let D=M*4;for(let b=0;b<d;b++){let R=g[b],$=m[b],G=S[b],W=y*C*4*b;for(let it=0;it<R.count;it++){let J=it*D;f===!0&&(i.fromBufferAttribute(R,it),T[W+J+0]=i.x,T[W+J+1]=i.y,T[W+J+2]=i.z,T[W+J+3]=0),p===!0&&(i.fromBufferAttribute($,it),T[W+J+4]=i.x,T[W+J+5]=i.y,T[W+J+6]=i.z,T[W+J+7]=0),x===!0&&(i.fromBufferAttribute(G,it),T[W+J+8]=i.x,T[W+J+9]=i.y,T[W+J+10]=i.z,T[W+J+11]=G.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new rt(y,C)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function _0(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ia=class extends Ye{constructor(t,e,n,i,r,a,o,l,c,h=is){if(h!==is&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===is&&(n=Si),n===void 0&&h===hs&&(n=cs),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sd=new Ye,dh=new ia(1,1),rd=new jr,ad=new ll,od=new ea,uh=[],fh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function xs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=uh[i];if(r===void 0&&(r=new Float32Array(i),uh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ee(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wa(s,t){let e=fh[t];e===void 0&&(e=new Int32Array(t),fh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function y0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function v0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function b0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function M0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function w0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;gh.set(n),s.uniformMatrix2fv(this.addr,!1,gh),Te(e,n)}}function S0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;mh.set(n),s.uniformMatrix3fv(this.addr,!1,mh),Te(e,n)}}function E0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ph.set(n),s.uniformMatrix4fv(this.addr,!1,ph),Te(e,n)}}function T0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function A0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function R0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function C0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function P0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function I0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function L0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function D0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function N0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(dh.compareFunction=Kh,r=dh):r=sd,e.setTexture2D(t||r,i)}function k0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ad,i)}function U0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||od,i)}function F0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||rd,i)}function O0(s){switch(s){case 5126:return y0;case 35664:return v0;case 35665:return b0;case 35666:return M0;case 35674:return w0;case 35675:return S0;case 35676:return E0;case 5124:case 35670:return T0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return I0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return F0}}function z0(s,t){s.uniform1fv(this.addr,t)}function B0(s,t){let e=xs(t,this.size,2);s.uniform2fv(this.addr,e)}function H0(s,t){let e=xs(t,this.size,3);s.uniform3fv(this.addr,e)}function V0(s,t){let e=xs(t,this.size,4);s.uniform4fv(this.addr,e)}function G0(s,t){let e=xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $0(s,t){let e=xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function W0(s,t){let e=xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function X0(s,t){s.uniform1iv(this.addr,t)}function q0(s,t){s.uniform2iv(this.addr,t)}function Y0(s,t){s.uniform3iv(this.addr,t)}function Z0(s,t){s.uniform4iv(this.addr,t)}function j0(s,t){s.uniform1uiv(this.addr,t)}function J0(s,t){s.uniform2uiv(this.addr,t)}function K0(s,t){s.uniform3uiv(this.addr,t)}function Q0(s,t){s.uniform4uiv(this.addr,t)}function tg(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||sd,r[a])}function eg(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ad,r[a])}function ng(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||od,r[a])}function ig(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||rd,r[a])}function sg(s){switch(s){case 5126:return z0;case 35664:return B0;case 35665:return H0;case 35666:return V0;case 35674:return G0;case 35675:return $0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return Z0;case 5125:return j0;case 36294:return J0;case 36295:return K0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}var dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O0(e.type)}},ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}},fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},fo=/(\w+)(\])?(\[|\.)?/g;function xh(s,t){s.seq.push(t),s.map[t.id]=t}function rg(s,t,e){let n=s.name,i=n.length;for(fo.lastIndex=0;;){let r=fo.exec(n),a=fo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){xh(e,c===void 0?new dl(o,s,t):new ul(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new fl(o),xh(e,d)),e=d}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);rg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function _h(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var ag=37297,og=0;function lg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yh=new Wt;function cg(s){Qt._getMatrix(yh,Qt.workingColorSpace,s);let t=`mat3( ${yh.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case Ma:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+lg(s.getShaderSource(t),a)}else return i}function hg(s,t){let e=cg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dg(s,t){let e;switch(t){case bu:e="Linear";break;case Mu:e="Reinhard";break;case wu:e="Cineon";break;case $l:e="ACESFilmic";break;case Eu:e="AgX";break;case Tu:e="Neutral";break;case Su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lr=new I;function ug(){Qt.getLuminanceCoefficients(Lr);let s=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function pg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Fs(s){return s!==""}function bh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(s){return s.replace(gg,_g)}var xg=new Map;function _g(s,t){let e=Xt[t];if(e===void 0){let n=xg.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(s){return s.replace(yg,vg)}function vg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function bg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Gl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case os:case ls:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ls:t="ENVMAP_MODE_REFRACTION";break}return t}function Sg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case zh:t="ENVMAP_BLENDING_MULTIPLY";break;case yu:t="ENVMAP_BLENDING_MIX";break;case vu:t="ENVMAP_BLENDING_ADD";break}return t}function Eg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Tg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=bg(e),c=Mg(e),h=wg(e),d=Sg(e),u=Eg(e),f=fg(e),p=pg(r),x=i.createProgram(),g,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fs).join(`
`),m.length>0&&(m+=`
`)):(g=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),m=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,hg("linearToOutputTexel",e.outputColorSpace),ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),a=pl(a),a=bh(a,e),a=Mh(a,e),o=pl(o),o=bh(o,e),o=Mh(o,e),a=wh(a),o=wh(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=S+g+a,y=S+m+o,C=_h(i,i.VERTEX_SHADER,M),T=_h(i,i.FRAGMENT_SHADER,y);i.attachShader(x,C),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function P(R){if(s.debug.checkShaderErrors){let $=i.getProgramInfoLog(x).trim(),G=i.getShaderInfoLog(C).trim(),W=i.getShaderInfoLog(T).trim(),it=!0,J=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(it=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,C,T);else{let ht=vh(i,C,"vertex"),j=vh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+$+`
`+ht+`
`+j)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(G===""||W==="")&&(J=!1);J&&(R.diagnostics={runnable:it,programLog:$,vertexShader:{log:G,prefix:g},fragmentShader:{log:W,prefix:m}})}i.deleteShader(C),i.deleteShader(T),D=new rs(i,x),w=mg(i,x)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,ag)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=og++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var Ag=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gl(t),e.set(t,n)),n}},gl=class{constructor(t){this.id=Ag++,this.code=t,this.usedTimes=0}};function Rg(s,t,e,n,i,r,a){let o=new Jr,l=new ml,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,R,$,G){let W=$.fog,it=G.geometry,J=w.isMeshStandardMaterial?$.environment:null,ht=(w.isMeshStandardMaterial?e:t).get(w.envMap||J),j=ht&&ht.mapping===ba?ht.image.height:null,gt=p[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let bt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Tt=bt!==void 0?bt.length:0,Ht=0;it.morphAttributes.position!==void 0&&(Ht=1),it.morphAttributes.normal!==void 0&&(Ht=2),it.morphAttributes.color!==void 0&&(Ht=3);let te,V,ut,At;if(gt){let Yt=_n[gt];te=Yt.vertexShader,V=Yt.fragmentShader}else te=w.vertexShader,V=w.fragmentShader,l.update(w),ut=l.getVertexShaderID(w),At=l.getFragmentShaderID(w);let ct=s.getRenderTarget(),Ut=s.state.buffers.depth.getReversed(),zt=G.isInstancedMesh===!0,Ft=G.isBatchedMesh===!0,Zt=!!w.map,st=!!w.matcap,dt=!!ht,L=!!w.aoMap,Rt=!!w.lightMap,at=!!w.bumpMap,St=!!w.normalMap,pt=!!w.displacementMap,F=!!w.emissiveMap,k=!!w.metalnessMap,v=!!w.roughnessMap,_=w.anisotropy>0,A=w.clearcoat>0,N=w.dispersion>0,U=w.iridescence>0,H=w.sheen>0,tt=w.transmission>0,Q=_&&!!w.anisotropyMap,nt=A&&!!w.clearcoatMap,_t=A&&!!w.clearcoatNormalMap,K=A&&!!w.clearcoatRoughnessMap,ot=U&&!!w.iridescenceMap,Ct=U&&!!w.iridescenceThicknessMap,Ot=H&&!!w.sheenColorMap,Et=H&&!!w.sheenRoughnessMap,qt=!!w.specularMap,Vt=!!w.specularColorMap,jt=!!w.specularIntensityMap,O=tt&&!!w.transmissionMap,mt=tt&&!!w.thicknessMap,Z=!!w.gradientMap,et=!!w.alphaMap,vt=w.alphaTest>0,yt=!!w.alphaHash,Bt=!!w.extensions,Jt=Qn;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Jt=s.toneMapping);let be={shaderID:gt,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:V,defines:w.defines,customVertexShaderID:ut,customFragmentShaderID:At,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&G._colorsTexture!==null,instancing:zt,instancingColor:zt&&G.instanceColor!==null,instancingMorph:zt&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?s.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:gs,alphaToCoverage:!!w.alphaToCoverage,map:Zt,matcap:st,envMap:dt,envMapMode:dt&&ht.mapping,envMapCubeUVHeight:j,aoMap:L,lightMap:Rt,bumpMap:at,normalMap:St,displacementMap:u&&pt,emissiveMap:F,normalMapObjectSpace:St&&w.normalMapType===Pu,normalMapTangentSpace:St&&w.normalMapType===Jh,metalnessMap:k,roughnessMap:v,anisotropy:_,anisotropyMap:Q,clearcoat:A,clearcoatMap:nt,clearcoatNormalMap:_t,clearcoatRoughnessMap:K,dispersion:N,iridescence:U,iridescenceMap:ot,iridescenceThicknessMap:Ct,sheen:H,sheenColorMap:Ot,sheenRoughnessMap:Et,specularMap:qt,specularColorMap:Vt,specularIntensityMap:jt,transmission:tt,transmissionMap:O,thicknessMap:mt,gradientMap:Z,opaque:w.transparent===!1&&w.blending===ns&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:vt,alphaHash:yt,combine:w.combine,mapUv:Zt&&x(w.map.channel),aoMapUv:L&&x(w.aoMap.channel),lightMapUv:Rt&&x(w.lightMap.channel),bumpMapUv:at&&x(w.bumpMap.channel),normalMapUv:St&&x(w.normalMap.channel),displacementMapUv:pt&&x(w.displacementMap.channel),emissiveMapUv:F&&x(w.emissiveMap.channel),metalnessMapUv:k&&x(w.metalnessMap.channel),roughnessMapUv:v&&x(w.roughnessMap.channel),anisotropyMapUv:Q&&x(w.anisotropyMap.channel),clearcoatMapUv:nt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:_t&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(w.sheenRoughnessMap.channel),specularMapUv:qt&&x(w.specularMap.channel),specularColorMapUv:Vt&&x(w.specularColorMap.channel),specularIntensityMapUv:jt&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:mt&&x(w.thicknessMap.channel),alphaMapUv:et&&x(w.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(St||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!it.attributes.uv&&(Zt||et),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ut,skinning:G.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ht,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Jt,decodeVideoTexture:Zt&&w.map.isVideoTexture===!0&&Qt.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:F&&w.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Oe,flipSided:w.side===De,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function m(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)b.push(R),b.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(S(b,w),M(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function S(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let b=p[w.type],R;if(b){let $=_n[b];R=_f.clone($.uniforms)}else R=w.uniforms;return R}function C(w,b){let R;for(let $=0,G=h.length;$<G;$++){let W=h[$];if(W.cacheKey===b){R=W,++R.usedTimes;break}}return R===void 0&&(R=new Tg(s,b,w,r),h.push(R)),R}function T(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:C,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:D}}function Cg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Pg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Eh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Th(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,p,x,g){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},s[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function o(d,u,f,p,x,g){let m=a(d,u,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(d,u,f,p,x,g){let m=a(d,u,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||Pg),n.length>1&&n.sort(u||Eh),i.length>1&&i.sort(u||Eh)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Ig(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Th,s.set(n,[a])):i>=r.length?(a=new Th,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Lg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Kt};break;case"SpotLight":e={position:new I,direction:new I,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Dg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ng=0;function kg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ug(s){let t=new Lg,e=Dg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new ge,a=new ge;function o(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,S=0,M=0,y=0,C=0,T=0,P=0;c.sort(kg);for(let w=0,b=c.length;w<b;w++){let R=c[w],$=R.color,G=R.intensity,W=R.distance,it=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=$.r*G,d+=$.g*G,u+=$.b*G;else if(R.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(R.sh.coefficients[J],G);P++}else if(R.isDirectionalLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ht=R.shadow,j=e.get(R);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=it,n.directionalShadowMatrix[f]=R.shadow.matrix,S++}n.directional[f]=J,f++}else if(R.isSpotLight){let J=t.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy($).multiplyScalar(G),J.distance=W,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,n.spot[x]=J;let ht=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,ht.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=ht.matrix,R.castShadow){let j=e.get(R);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=it,y++}x++}else if(R.isRectAreaLight){let J=t.get(R);J.color.copy($).multiplyScalar(G),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=J,g++}else if(R.isPointLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let ht=R.shadow,j=e.get(R);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,j.shadowCameraNear=ht.camera.near,j.shadowCameraFar=ht.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=it,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=J,p++}else if(R.isHemisphereLight){let J=t.get(R);J.skyColor.copy(R.color).multiplyScalar(G),J.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[m]=J,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==f||D.pointLength!==p||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==m||D.numDirectionalShadows!==S||D.numPointShadows!==M||D.numSpotShadows!==y||D.numSpotMaps!==C||D.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,D.directionalLength=f,D.pointLength=p,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=m,D.numDirectionalShadows=S,D.numPointShadows=M,D.numSpotShadows=y,D.numSpotMaps=C,D.numLightProbes=P,n.version=Ng++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let M=c[m];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Ah(s){let t=new Ug(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Fg(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Ah(s),t.set(i,[o])):r>=a.length?(o=new Ah(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xl=class extends ei{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends ei{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`;function Bg(s,t,e){let n=new Ys,i=new rt,r=new rt,a=new oe,o=new xl({depthPacking:Cu}),l=new _l,c={},h=e.maxTextureSize,d={[ti]:De,[De]:ti,[Oe]:Oe},u=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Og,fragmentShader:zg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ze;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let m=this.type;this.render=function(T,P,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),$=s.state;$.setBlending(Kn),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let G=m!==Dn&&this.type===Dn,W=m===Dn&&this.type!==Dn;for(let it=0,J=T.length;it<J;it++){let ht=T[it],j=ht.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);let gt=j.getFrameExtents();if(i.multiply(gt),r.copy(j.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/gt.x),i.x=r.x*gt.x,j.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/gt.y),i.y=r.y*gt.y,j.mapSize.y=r.y)),j.map===null||G===!0||W===!0){let Tt=this.type!==Dn?{minFilter:hn,magFilter:hn}:{};j.map!==null&&j.map.dispose(),j.map=new zn(i.x,i.y,Tt),j.map.texture.name=ht.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();let bt=j.getViewportCount();for(let Tt=0;Tt<bt;Tt++){let Ht=j.getViewport(Tt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),$.viewport(a),j.updateMatrices(ht,Tt),n=j.getFrustum(),y(P,D,j.camera,ht,this.type)}j.isPointLightShadow!==!0&&this.type===Dn&&S(j,D),j.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,b,R)};function S(T,P){let D=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new zn(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(P,null,D,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(P,null,D,f,x,null)}function M(T,P,D,w){let b=null,R=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=D.isPointLight===!0?l:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let $=b.uuid,G=P.uuid,W=c[$];W===void 0&&(W={},c[$]=W);let it=W[G];it===void 0&&(it=b.clone(),W[G]=it,P.addEventListener("dispose",C)),b=it}if(b.visible=P.visible,b.wireframe=P.wireframe,w===Dn?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:d[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let $=s.properties.get(b);$.light=D}return b}function y(T,P,D,w,b){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Dn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let G=t.update(T),W=T.material;if(Array.isArray(W)){let it=G.groups;for(let J=0,ht=it.length;J<ht;J++){let j=it[J],gt=W[j.materialIndex];if(gt&&gt.visible){let bt=M(T,gt,w,b);T.onBeforeShadow(s,T,P,D,G,bt,j),s.renderBufferDirect(D,null,G,bt,T,j),T.onAfterShadow(s,T,P,D,G,bt,j)}}}else if(W.visible){let it=M(T,W,w,b);T.onBeforeShadow(s,T,P,D,G,it,null),s.renderBufferDirect(D,null,G,it,T,null),T.onAfterShadow(s,T,P,D,G,it,null)}}let $=T.children;for(let G=0,W=$.length;G<W;G++)y($[G],P,D,w,b)}function C(T){T.target.removeEventListener("dispose",C);for(let D in c){let w=c[D],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Hg={[Mo]:wo,[So]:Ao,[Eo]:Ro,[as]:To,[wo]:Mo,[Ao]:So,[Ro]:Eo,[To]:as};function Vg(s,t){function e(){let O=!1,mt=new oe,Z=null,et=new oe(0,0,0,0);return{setMask:function(vt){Z!==vt&&!O&&(s.colorMask(vt,vt,vt,vt),Z=vt)},setLocked:function(vt){O=vt},setClear:function(vt,yt,Bt,Jt,be){be===!0&&(vt*=Jt,yt*=Jt,Bt*=Jt),mt.set(vt,yt,Bt,Jt),et.equals(mt)===!1&&(s.clearColor(vt,yt,Bt,Jt),et.copy(mt))},reset:function(){O=!1,Z=null,et.set(-1,0,0,0)}}}function n(){let O=!1,mt=!1,Z=null,et=null,vt=null;return{setReversed:function(yt){if(mt!==yt){let Bt=t.get("EXT_clip_control");mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Jt=vt;vt=null,this.setClear(Jt)}mt=yt},getReversed:function(){return mt},setTest:function(yt){yt?ct(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(yt){Z!==yt&&!O&&(s.depthMask(yt),Z=yt)},setFunc:function(yt){if(mt&&(yt=Hg[yt]),et!==yt){switch(yt){case Mo:s.depthFunc(s.NEVER);break;case wo:s.depthFunc(s.ALWAYS);break;case So:s.depthFunc(s.LESS);break;case as:s.depthFunc(s.LEQUAL);break;case Eo:s.depthFunc(s.EQUAL);break;case To:s.depthFunc(s.GEQUAL);break;case Ao:s.depthFunc(s.GREATER);break;case Ro:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=yt}},setLocked:function(yt){O=yt},setClear:function(yt){vt!==yt&&(mt&&(yt=1-yt),s.clearDepth(yt),vt=yt)},reset:function(){O=!1,Z=null,et=null,vt=null,mt=!1}}}function i(){let O=!1,mt=null,Z=null,et=null,vt=null,yt=null,Bt=null,Jt=null,be=null;return{setTest:function(Yt){O||(Yt?ct(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Yt){mt!==Yt&&!O&&(s.stencilMask(Yt),mt=Yt)},setFunc:function(Yt,Ve,Tn){(Z!==Yt||et!==Ve||vt!==Tn)&&(s.stencilFunc(Yt,Ve,Tn),Z=Yt,et=Ve,vt=Tn)},setOp:function(Yt,Ve,Tn){(yt!==Yt||Bt!==Ve||Jt!==Tn)&&(s.stencilOp(Yt,Ve,Tn),yt=Yt,Bt=Ve,Jt=Tn)},setLocked:function(Yt){O=Yt},setClear:function(Yt){be!==Yt&&(s.clearStencil(Yt),be=Yt)},reset:function(){O=!1,mt=null,Z=null,et=null,vt=null,yt=null,Bt=null,Jt=null,be=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,S=null,M=null,y=null,C=null,T=null,P=new Kt(0,0,0),D=0,w=!1,b=null,R=null,$=null,G=null,W=null,it=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ht=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=ht>=1):j.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=ht>=2);let gt=null,bt={},Tt=s.getParameter(s.SCISSOR_BOX),Ht=s.getParameter(s.VIEWPORT),te=new oe().fromArray(Tt),V=new oe().fromArray(Ht);function ut(O,mt,Z,et){let vt=new Uint8Array(4),yt=s.createTexture();s.bindTexture(O,yt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<Z;Bt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(mt+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return yt}let At={};At[s.TEXTURE_2D]=ut(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),a.setFunc(as),at(!1),St(Pc),ct(s.CULL_FACE),L(Kn);function ct(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Ut(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function zt(O,mt){return d[O]!==mt?(s.bindFramebuffer(O,mt),d[O]=mt,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=mt),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ft(O,mt){let Z=f,et=!1;if(O){Z=u.get(mt),Z===void 0&&(Z=[],u.set(mt,Z));let vt=O.textures;if(Z.length!==vt.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,Bt=vt.length;yt<Bt;yt++)Z[yt]=s.COLOR_ATTACHMENT0+yt;Z.length=vt.length,et=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,et=!0);et&&s.drawBuffers(Z)}function Zt(O){return p!==O?(s.useProgram(O),p=O,!0):!1}let st={[vi]:s.FUNC_ADD,[nu]:s.FUNC_SUBTRACT,[iu]:s.FUNC_REVERSE_SUBTRACT};st[su]=s.MIN,st[ru]=s.MAX;let dt={[au]:s.ZERO,[ou]:s.ONE,[lu]:s.SRC_COLOR,[vo]:s.SRC_ALPHA,[pu]:s.SRC_ALPHA_SATURATE,[uu]:s.DST_COLOR,[hu]:s.DST_ALPHA,[cu]:s.ONE_MINUS_SRC_COLOR,[bo]:s.ONE_MINUS_SRC_ALPHA,[fu]:s.ONE_MINUS_DST_COLOR,[du]:s.ONE_MINUS_DST_ALPHA,[mu]:s.CONSTANT_COLOR,[gu]:s.ONE_MINUS_CONSTANT_COLOR,[xu]:s.CONSTANT_ALPHA,[_u]:s.ONE_MINUS_CONSTANT_ALPHA};function L(O,mt,Z,et,vt,yt,Bt,Jt,be,Yt){if(O===Kn){x===!0&&(Ut(s.BLEND),x=!1);return}if(x===!1&&(ct(s.BLEND),x=!0),O!==eu){if(O!==g||Yt!==w){if((m!==vi||y!==vi)&&(s.blendEquation(s.FUNC_ADD),m=vi,y=vi),Yt)switch(O){case ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wr:s.blendFunc(s.ONE,s.ONE);break;case Ic:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ic:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,M=null,C=null,T=null,P.set(0,0,0),D=0,g=O,w=Yt}return}vt=vt||mt,yt=yt||Z,Bt=Bt||et,(mt!==m||vt!==y)&&(s.blendEquationSeparate(st[mt],st[vt]),m=mt,y=vt),(Z!==S||et!==M||yt!==C||Bt!==T)&&(s.blendFuncSeparate(dt[Z],dt[et],dt[yt],dt[Bt]),S=Z,M=et,C=yt,T=Bt),(Jt.equals(P)===!1||be!==D)&&(s.blendColor(Jt.r,Jt.g,Jt.b,be),P.copy(Jt),D=be),g=O,w=!1}function Rt(O,mt){O.side===Oe?Ut(s.CULL_FACE):ct(s.CULL_FACE);let Z=O.side===De;mt&&(Z=!Z),at(Z),O.blending===ns&&O.transparent===!1?L(Kn):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let et=O.stencilWrite;o.setTest(et),et&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),F(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(O){b!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),b=O)}function St(O){O!==Qd?(ct(s.CULL_FACE),O!==R&&(O===Pc?s.cullFace(s.BACK):O===tu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),R=O}function pt(O){O!==$&&(J&&s.lineWidth(O),$=O)}function F(O,mt,Z){O?(ct(s.POLYGON_OFFSET_FILL),(G!==mt||W!==Z)&&(s.polygonOffset(mt,Z),G=mt,W=Z)):Ut(s.POLYGON_OFFSET_FILL)}function k(O){O?ct(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function v(O){O===void 0&&(O=s.TEXTURE0+it-1),gt!==O&&(s.activeTexture(O),gt=O)}function _(O,mt,Z){Z===void 0&&(gt===null?Z=s.TEXTURE0+it-1:Z=gt);let et=bt[Z];et===void 0&&(et={type:void 0,texture:void 0},bt[Z]=et),(et.type!==O||et.texture!==mt)&&(gt!==Z&&(s.activeTexture(Z),gt=Z),s.bindTexture(O,mt||At[O]),et.type=O,et.texture=mt)}function A(){let O=bt[gt];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function N(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function U(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(O){te.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),te.copy(O))}function Et(O){V.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),V.copy(O))}function qt(O,mt){let Z=c.get(mt);Z===void 0&&(Z=new WeakMap,c.set(mt,Z));let et=Z.get(O);et===void 0&&(et=s.getUniformBlockIndex(mt,O.name),Z.set(O,et))}function Vt(O,mt){let et=c.get(mt).get(O);l.get(mt)!==et&&(s.uniformBlockBinding(mt,et,O.__bindingPointIndex),l.set(mt,et))}function jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},gt=null,bt={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,S=null,M=null,y=null,C=null,T=null,P=new Kt(0,0,0),D=0,w=!1,b=null,R=null,$=null,G=null,W=null,te.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Ut,bindFramebuffer:zt,drawBuffers:Ft,useProgram:Zt,setBlending:L,setMaterial:Rt,setFlipSided:at,setCullFace:St,setLineWidth:pt,setPolygonOffset:F,setScissorTest:k,activeTexture:v,bindTexture:_,unbindTexture:A,compressedTexImage2D:N,compressedTexImage3D:U,texImage2D:ot,texImage3D:Ct,updateUBOMapping:qt,uniformBlockBinding:Vt,texStorage2D:_t,texStorage3D:K,texSubImage2D:H,texSubImage3D:tt,compressedTexSubImage2D:Q,compressedTexSubImage3D:nt,scissor:Ot,viewport:Et,reset:jt}}function Rh(s,t,e,n){let i=Gg(n);switch(e){case $h:return s*t;case Xh:return s*t;case qh:return s*t*2;case Yh:return s*t/i.components*i.byteLength;case Yl:return s*t/i.components*i.byteLength;case Zh:return s*t*2/i.components*i.byteLength;case Zl:return s*t*2/i.components*i.byteLength;case Wh:return s*t*3/i.components*i.byteLength;case cn:return s*t*4/i.components*i.byteLength;case jl:return s*t*4/i.components*i.byteLength;case Br:case Hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Do:case ko:return Math.max(s,16)*Math.max(t,8)/4;case Lo:case No:return Math.max(s,8)*Math.max(t,8)/2;case Uo:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $r:case Qo:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case jh:case el:return Math.ceil(s/4)*Math.ceil(t/4)*8;case nl:case il:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gg(s){switch(s){case Fn:case Hh:return{byteLength:1,components:1};case $s:case Vh:case nr:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Si:case Wl:case Nn:return{byteLength:4,components:1};case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function $g(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(v,_){return f?new OffscreenCanvas(v,_):Yr("canvas")}function x(v,_,A){let N=1,U=k(v);if((U.width>A||U.height>A)&&(N=A/Math.max(U.width,U.height)),N<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let H=Math.floor(N*U.width),tt=Math.floor(N*U.height);d===void 0&&(d=p(H,tt));let Q=_?p(H,tt):d;return Q.width=H,Q.height=tt,Q.getContext("2d").drawImage(v,0,0,H,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+H+"x"+tt+")."),Q}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),v;return v}function g(v){return v.generateMipmaps}function m(v){s.generateMipmap(v)}function S(v){return v.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?s.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(v,_,A,N,U=!1){if(v!==null){if(s[v]!==void 0)return s[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let H=_;if(_===s.RED&&(A===s.FLOAT&&(H=s.R32F),A===s.HALF_FLOAT&&(H=s.R16F),A===s.UNSIGNED_BYTE&&(H=s.R8)),_===s.RED_INTEGER&&(A===s.UNSIGNED_BYTE&&(H=s.R8UI),A===s.UNSIGNED_SHORT&&(H=s.R16UI),A===s.UNSIGNED_INT&&(H=s.R32UI),A===s.BYTE&&(H=s.R8I),A===s.SHORT&&(H=s.R16I),A===s.INT&&(H=s.R32I)),_===s.RG&&(A===s.FLOAT&&(H=s.RG32F),A===s.HALF_FLOAT&&(H=s.RG16F),A===s.UNSIGNED_BYTE&&(H=s.RG8)),_===s.RG_INTEGER&&(A===s.UNSIGNED_BYTE&&(H=s.RG8UI),A===s.UNSIGNED_SHORT&&(H=s.RG16UI),A===s.UNSIGNED_INT&&(H=s.RG32UI),A===s.BYTE&&(H=s.RG8I),A===s.SHORT&&(H=s.RG16I),A===s.INT&&(H=s.RG32I)),_===s.RGB_INTEGER&&(A===s.UNSIGNED_BYTE&&(H=s.RGB8UI),A===s.UNSIGNED_SHORT&&(H=s.RGB16UI),A===s.UNSIGNED_INT&&(H=s.RGB32UI),A===s.BYTE&&(H=s.RGB8I),A===s.SHORT&&(H=s.RGB16I),A===s.INT&&(H=s.RGB32I)),_===s.RGBA_INTEGER&&(A===s.UNSIGNED_BYTE&&(H=s.RGBA8UI),A===s.UNSIGNED_SHORT&&(H=s.RGBA16UI),A===s.UNSIGNED_INT&&(H=s.RGBA32UI),A===s.BYTE&&(H=s.RGBA8I),A===s.SHORT&&(H=s.RGBA16I),A===s.INT&&(H=s.RGBA32I)),_===s.RGB&&A===s.UNSIGNED_INT_5_9_9_9_REV&&(H=s.RGB9_E5),_===s.RGBA){let tt=U?Ma:Qt.getTransfer(N);A===s.FLOAT&&(H=s.RGBA32F),A===s.HALF_FLOAT&&(H=s.RGBA16F),A===s.UNSIGNED_BYTE&&(H=tt===ae?s.SRGB8_ALPHA8:s.RGBA8),A===s.UNSIGNED_SHORT_4_4_4_4&&(H=s.RGBA4),A===s.UNSIGNED_SHORT_5_5_5_1&&(H=s.RGB5_A1)}return(H===s.R16F||H===s.R32F||H===s.RG16F||H===s.RG32F||H===s.RGBA16F||H===s.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function y(v,_){let A;return v?_===null||_===Si||_===cs?A=s.DEPTH24_STENCIL8:_===Nn?A=s.DEPTH32F_STENCIL8:_===$s&&(A=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Si||_===cs?A=s.DEPTH_COMPONENT24:_===Nn?A=s.DEPTH_COMPONENT32F:_===$s&&(A=s.DEPTH_COMPONENT16),A}function C(v,_){return g(v)===!0||v.isFramebufferTexture&&v.minFilter!==hn&&v.minFilter!==yn?Math.log2(Math.max(_.width,_.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?_.mipmaps.length:1}function T(v){let _=v.target;_.removeEventListener("dispose",T),D(_),_.isVideoTexture&&h.delete(_)}function P(v){let _=v.target;_.removeEventListener("dispose",P),b(_)}function D(v){let _=n.get(v);if(_.__webglInit===void 0)return;let A=v.source,N=u.get(A);if(N){let U=N[_.__cacheKey];U.usedTimes--,U.usedTimes===0&&w(v),Object.keys(N).length===0&&u.delete(A)}n.remove(v)}function w(v){let _=n.get(v);s.deleteTexture(_.__webglTexture);let A=v.source,N=u.get(A);delete N[_.__cacheKey],a.memory.textures--}function b(v){let _=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(_.__webglFramebuffer[N]))for(let U=0;U<_.__webglFramebuffer[N].length;U++)s.deleteFramebuffer(_.__webglFramebuffer[N][U]);else s.deleteFramebuffer(_.__webglFramebuffer[N]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[N])}else{if(Array.isArray(_.__webglFramebuffer))for(let N=0;N<_.__webglFramebuffer.length;N++)s.deleteFramebuffer(_.__webglFramebuffer[N]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let N=0;N<_.__webglColorRenderbuffer.length;N++)_.__webglColorRenderbuffer[N]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[N]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let A=v.textures;for(let N=0,U=A.length;N<U;N++){let H=n.get(A[N]);H.__webglTexture&&(s.deleteTexture(H.__webglTexture),a.memory.textures--),n.remove(A[N])}n.remove(v)}let R=0;function $(){R=0}function G(){let v=R;return v>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+i.maxTextures),R+=1,v}function W(v){let _=[];return _.push(v.wrapS),_.push(v.wrapT),_.push(v.wrapR||0),_.push(v.magFilter),_.push(v.minFilter),_.push(v.anisotropy),_.push(v.internalFormat),_.push(v.format),_.push(v.type),_.push(v.generateMipmaps),_.push(v.premultiplyAlpha),_.push(v.flipY),_.push(v.unpackAlignment),_.push(v.colorSpace),_.join()}function it(v,_){let A=n.get(v);if(v.isVideoTexture&&pt(v),v.isRenderTargetTexture===!1&&v.version>0&&A.__version!==v.version){let N=v.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(A,v,_);return}}e.bindTexture(s.TEXTURE_2D,A.__webglTexture,s.TEXTURE0+_)}function J(v,_){let A=n.get(v);if(v.version>0&&A.__version!==v.version){V(A,v,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,A.__webglTexture,s.TEXTURE0+_)}function ht(v,_){let A=n.get(v);if(v.version>0&&A.__version!==v.version){V(A,v,_);return}e.bindTexture(s.TEXTURE_3D,A.__webglTexture,s.TEXTURE0+_)}function j(v,_){let A=n.get(v);if(v.version>0&&A.__version!==v.version){ut(A,v,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+_)}let gt={[qe]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[Io]:s.MIRRORED_REPEAT},bt={[hn]:s.NEAREST,[Au]:s.NEAREST_MIPMAP_NEAREST,[ur]:s.NEAREST_MIPMAP_LINEAR,[yn]:s.LINEAR,[za]:s.LINEAR_MIPMAP_NEAREST,[wi]:s.LINEAR_MIPMAP_LINEAR},Tt={[Iu]:s.NEVER,[Fu]:s.ALWAYS,[Lu]:s.LESS,[Kh]:s.LEQUAL,[Du]:s.EQUAL,[Uu]:s.GEQUAL,[Nu]:s.GREATER,[ku]:s.NOTEQUAL};function Ht(v,_){if(_.type===Nn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===yn||_.magFilter===za||_.magFilter===ur||_.magFilter===wi||_.minFilter===yn||_.minFilter===za||_.minFilter===ur||_.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(v,s.TEXTURE_WRAP_S,gt[_.wrapS]),s.texParameteri(v,s.TEXTURE_WRAP_T,gt[_.wrapT]),(v===s.TEXTURE_3D||v===s.TEXTURE_2D_ARRAY)&&s.texParameteri(v,s.TEXTURE_WRAP_R,gt[_.wrapR]),s.texParameteri(v,s.TEXTURE_MAG_FILTER,bt[_.magFilter]),s.texParameteri(v,s.TEXTURE_MIN_FILTER,bt[_.minFilter]),_.compareFunction&&(s.texParameteri(v,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(v,s.TEXTURE_COMPARE_FUNC,Tt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===hn||_.minFilter!==ur&&_.minFilter!==wi||_.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let A=t.get("EXT_texture_filter_anisotropic");s.texParameterf(v,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function te(v,_){let A=!1;v.__webglInit===void 0&&(v.__webglInit=!0,_.addEventListener("dispose",T));let N=_.source,U=u.get(N);U===void 0&&(U={},u.set(N,U));let H=W(_);if(H!==v.__cacheKey){U[H]===void 0&&(U[H]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,A=!0),U[H].usedTimes++;let tt=U[v.__cacheKey];tt!==void 0&&(U[v.__cacheKey].usedTimes--,tt.usedTimes===0&&w(_)),v.__cacheKey=H,v.__webglTexture=U[H].texture}return A}function V(v,_,A){let N=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(N=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(N=s.TEXTURE_3D);let U=te(v,_),H=_.source;e.bindTexture(N,v.__webglTexture,s.TEXTURE0+A);let tt=n.get(H);if(H.version!==tt.__version||U===!0){e.activeTexture(s.TEXTURE0+A);let Q=Qt.getPrimaries(Qt.workingColorSpace),nt=_.colorSpace===jn?null:Qt.getPrimaries(_.colorSpace),_t=_.colorSpace===jn||Q===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let K=x(_.image,!1,i.maxTextureSize);K=F(_,K);let ot=r.convert(_.format,_.colorSpace),Ct=r.convert(_.type),Ot=M(_.internalFormat,ot,Ct,_.colorSpace,_.isVideoTexture);Ht(N,_);let Et,qt=_.mipmaps,Vt=_.isVideoTexture!==!0,jt=tt.__version===void 0||U===!0,O=H.dataReady,mt=C(_,K);if(_.isDepthTexture)Ot=y(_.format===hs,_.type),jt&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Ot,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,Ot,K.width,K.height,0,ot,Ct,null));else if(_.isDataTexture)if(qt.length>0){Vt&&jt&&e.texStorage2D(s.TEXTURE_2D,mt,Ot,qt[0].width,qt[0].height);for(let Z=0,et=qt.length;Z<et;Z++)Et=qt[Z],Vt?O&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Et.width,Et.height,ot,Ct,Et.data):e.texImage2D(s.TEXTURE_2D,Z,Ot,Et.width,Et.height,0,ot,Ct,Et.data);_.generateMipmaps=!1}else Vt?(jt&&e.texStorage2D(s.TEXTURE_2D,mt,Ot,K.width,K.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,K.width,K.height,ot,Ct,K.data)):e.texImage2D(s.TEXTURE_2D,0,Ot,K.width,K.height,0,ot,Ct,K.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Vt&&jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,Ot,qt[0].width,qt[0].height,K.depth);for(let Z=0,et=qt.length;Z<et;Z++)if(Et=qt[Z],_.format!==cn)if(ot!==null)if(Vt){if(O)if(_.layerUpdates.size>0){let vt=Rh(Et.width,Et.height,_.format,_.type);for(let yt of _.layerUpdates){let Bt=Et.data.subarray(yt*vt/Et.data.BYTES_PER_ELEMENT,(yt+1)*vt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,yt,Et.width,Et.height,1,ot,Bt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Et.width,Et.height,K.depth,ot,Et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Ot,Et.width,Et.height,K.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Et.width,Et.height,K.depth,ot,Ct,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,Ot,Et.width,Et.height,K.depth,0,ot,Ct,Et.data)}else{Vt&&jt&&e.texStorage2D(s.TEXTURE_2D,mt,Ot,qt[0].width,qt[0].height);for(let Z=0,et=qt.length;Z<et;Z++)Et=qt[Z],_.format!==cn?ot!==null?Vt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Et.width,Et.height,ot,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,Ot,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?O&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Et.width,Et.height,ot,Ct,Et.data):e.texImage2D(s.TEXTURE_2D,Z,Ot,Et.width,Et.height,0,ot,Ct,Et.data)}else if(_.isDataArrayTexture)if(Vt){if(jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,Ot,K.width,K.height,K.depth),O)if(_.layerUpdates.size>0){let Z=Rh(K.width,K.height,_.format,_.type);for(let et of _.layerUpdates){let vt=K.data.subarray(et*Z/K.data.BYTES_PER_ELEMENT,(et+1)*Z/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,K.width,K.height,1,ot,Ct,vt)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ot,Ct,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ot,K.width,K.height,K.depth,0,ot,Ct,K.data);else if(_.isData3DTexture)Vt?(jt&&e.texStorage3D(s.TEXTURE_3D,mt,Ot,K.width,K.height,K.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ot,Ct,K.data)):e.texImage3D(s.TEXTURE_3D,0,Ot,K.width,K.height,K.depth,0,ot,Ct,K.data);else if(_.isFramebufferTexture){if(jt)if(Vt)e.texStorage2D(s.TEXTURE_2D,mt,Ot,K.width,K.height);else{let Z=K.width,et=K.height;for(let vt=0;vt<mt;vt++)e.texImage2D(s.TEXTURE_2D,vt,Ot,Z,et,0,ot,Ct,null),Z>>=1,et>>=1}}else if(qt.length>0){if(Vt&&jt){let Z=k(qt[0]);e.texStorage2D(s.TEXTURE_2D,mt,Ot,Z.width,Z.height)}for(let Z=0,et=qt.length;Z<et;Z++)Et=qt[Z],Vt?O&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,ot,Ct,Et):e.texImage2D(s.TEXTURE_2D,Z,Ot,ot,Ct,Et);_.generateMipmaps=!1}else if(Vt){if(jt){let Z=k(K);e.texStorage2D(s.TEXTURE_2D,mt,Ot,Z.width,Z.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,Ct,K)}else e.texImage2D(s.TEXTURE_2D,0,Ot,ot,Ct,K);g(_)&&m(N),tt.__version=H.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function ut(v,_,A){if(_.image.length!==6)return;let N=te(v,_),U=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,v.__webglTexture,s.TEXTURE0+A);let H=n.get(U);if(U.version!==H.__version||N===!0){e.activeTexture(s.TEXTURE0+A);let tt=Qt.getPrimaries(Qt.workingColorSpace),Q=_.colorSpace===jn?null:Qt.getPrimaries(_.colorSpace),nt=_.colorSpace===jn||tt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let _t=_.isCompressedTexture||_.image[0].isCompressedTexture,K=_.image[0]&&_.image[0].isDataTexture,ot=[];for(let et=0;et<6;et++)!_t&&!K?ot[et]=x(_.image[et],!0,i.maxCubemapSize):ot[et]=K?_.image[et].image:_.image[et],ot[et]=F(_,ot[et]);let Ct=ot[0],Ot=r.convert(_.format,_.colorSpace),Et=r.convert(_.type),qt=M(_.internalFormat,Ot,Et,_.colorSpace),Vt=_.isVideoTexture!==!0,jt=H.__version===void 0||N===!0,O=U.dataReady,mt=C(_,Ct);Ht(s.TEXTURE_CUBE_MAP,_);let Z;if(_t){Vt&&jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,qt,Ct.width,Ct.height);for(let et=0;et<6;et++){Z=ot[et].mipmaps;for(let vt=0;vt<Z.length;vt++){let yt=Z[vt];_.format!==cn?Ot!==null?Vt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,yt.width,yt.height,Ot,yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,qt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,yt.width,yt.height,Ot,Et,yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,qt,yt.width,yt.height,0,Ot,Et,yt.data)}}}else{if(Z=_.mipmaps,Vt&&jt){Z.length>0&&mt++;let et=k(ot[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,qt,et.width,et.height)}for(let et=0;et<6;et++)if(K){Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ot[et].width,ot[et].height,Ot,Et,ot[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,qt,ot[et].width,ot[et].height,0,Ot,Et,ot[et].data);for(let vt=0;vt<Z.length;vt++){let Bt=Z[vt].image[et].image;Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Bt.width,Bt.height,Ot,Et,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,qt,Bt.width,Bt.height,0,Ot,Et,Bt.data)}}else{Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ot,Et,ot[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,qt,Ot,Et,ot[et]);for(let vt=0;vt<Z.length;vt++){let yt=Z[vt];Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Ot,Et,yt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,qt,Ot,Et,yt.image[et])}}}g(_)&&m(s.TEXTURE_CUBE_MAP),H.__version=U.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function At(v,_,A,N,U,H){let tt=r.convert(A.format,A.colorSpace),Q=r.convert(A.type),nt=M(A.internalFormat,tt,Q,A.colorSpace),_t=n.get(_),K=n.get(A);if(K.__renderTarget=_,!_t.__hasExternalTextures){let ot=Math.max(1,_.width>>H),Ct=Math.max(1,_.height>>H);U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?e.texImage3D(U,H,nt,ot,Ct,_.depth,0,tt,Q,null):e.texImage2D(U,H,nt,ot,Ct,0,tt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,v),St(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,N,U,K.__webglTexture,0,at(_)):(U===s.TEXTURE_2D||U>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,N,U,K.__webglTexture,H),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(v,_,A){if(s.bindRenderbuffer(s.RENDERBUFFER,v),_.depthBuffer){let N=_.depthTexture,U=N&&N.isDepthTexture?N.type:null,H=y(_.stencilBuffer,U),tt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=at(_);St(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,H,_.width,_.height):A?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,H,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,H,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,v)}else{let N=_.textures;for(let U=0;U<N.length;U++){let H=N[U],tt=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),nt=M(H.internalFormat,tt,Q,H.colorSpace),_t=at(_);A&&St(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,nt,_.width,_.height):St(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,nt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,nt,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(v,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,v),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(_.depthTexture);N.__renderTarget=_,(!N.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),it(_.depthTexture,0);let U=N.__webglTexture,H=at(_);if(_.depthTexture.format===is)St(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,U,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,U,0);else if(_.depthTexture.format===hs)St(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,U,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function zt(v){let _=n.get(v),A=v.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==v.depthTexture){let N=v.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),N){let U=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,N.removeEventListener("dispose",U)};N.addEventListener("dispose",U),_.__depthDisposeCallback=U}_.__boundDepthTexture=N}if(v.depthTexture&&!_.__autoAllocateDepthBuffer){if(A)throw new Error("target.depthTexture not supported in Cube render targets");Ut(_.__webglFramebuffer,v)}else if(A){_.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[N]),_.__webglDepthbuffer[N]===void 0)_.__webglDepthbuffer[N]=s.createRenderbuffer(),ct(_.__webglDepthbuffer[N],v,!1);else{let U=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[N];s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,U,s.RENDERBUFFER,H)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),ct(_.__webglDepthbuffer,v,!1);else{let N=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,U=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,U),s.framebufferRenderbuffer(s.FRAMEBUFFER,N,s.RENDERBUFFER,U)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(v,_,A){let N=n.get(v);_!==void 0&&At(N.__webglFramebuffer,v,v.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),A!==void 0&&zt(v)}function Zt(v){let _=v.texture,A=n.get(v),N=n.get(_);v.addEventListener("dispose",P);let U=v.textures,H=v.isWebGLCubeRenderTarget===!0,tt=U.length>1;if(tt||(N.__webglTexture===void 0&&(N.__webglTexture=s.createTexture()),N.__version=_.version,a.memory.textures++),H){A.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps&&_.mipmaps.length>0){A.__webglFramebuffer[Q]=[];for(let nt=0;nt<_.mipmaps.length;nt++)A.__webglFramebuffer[Q][nt]=s.createFramebuffer()}else A.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){A.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)A.__webglFramebuffer[Q]=s.createFramebuffer()}else A.__webglFramebuffer=s.createFramebuffer();if(tt)for(let Q=0,nt=U.length;Q<nt;Q++){let _t=n.get(U[Q]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),a.memory.textures++)}if(v.samples>0&&St(v)===!1){A.__webglMultisampledFramebuffer=s.createFramebuffer(),A.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let Q=0;Q<U.length;Q++){let nt=U[Q];A.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,A.__webglColorRenderbuffer[Q]);let _t=r.convert(nt.format,nt.colorSpace),K=r.convert(nt.type),ot=M(nt.internalFormat,_t,K,nt.colorSpace,v.isXRRenderTarget===!0),Ct=at(v);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,ot,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,A.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),v.depthBuffer&&(A.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(A.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(H){e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps&&_.mipmaps.length>0)for(let nt=0;nt<_.mipmaps.length;nt++)At(A.__webglFramebuffer[Q][nt],v,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else At(A.__webglFramebuffer[Q],v,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(_)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){for(let Q=0,nt=U.length;Q<nt;Q++){let _t=U[Q],K=n.get(_t);e.bindTexture(s.TEXTURE_2D,K.__webglTexture),Ht(s.TEXTURE_2D,_t),At(A.__webglFramebuffer,v,_t,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,0),g(_t)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(Q=v.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,N.__webglTexture),Ht(Q,_),_.mipmaps&&_.mipmaps.length>0)for(let nt=0;nt<_.mipmaps.length;nt++)At(A.__webglFramebuffer[nt],v,_,s.COLOR_ATTACHMENT0,Q,nt);else At(A.__webglFramebuffer,v,_,s.COLOR_ATTACHMENT0,Q,0);g(_)&&m(Q),e.unbindTexture()}v.depthBuffer&&zt(v)}function st(v){let _=v.textures;for(let A=0,N=_.length;A<N;A++){let U=_[A];if(g(U)){let H=S(v),tt=n.get(U).__webglTexture;e.bindTexture(H,tt),m(H),e.unbindTexture()}}}let dt=[],L=[];function Rt(v){if(v.samples>0){if(St(v)===!1){let _=v.textures,A=v.width,N=v.height,U=s.COLOR_BUFFER_BIT,H=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=n.get(v),Q=_.length>1;if(Q)for(let nt=0;nt<_.length;nt++)e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let nt=0;nt<_.length;nt++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(U|=s.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(U|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,tt.__webglColorRenderbuffer[nt]);let _t=n.get(_[nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_t,0)}s.blitFramebuffer(0,0,A,N,0,0,A,N,U,s.NEAREST),l===!0&&(dt.length=0,L.length=0,dt.push(s.COLOR_ATTACHMENT0+nt),v.depthBuffer&&v.resolveDepthBuffer===!1&&(dt.push(H),L.push(H),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let nt=0;nt<_.length;nt++){e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,tt.__webglColorRenderbuffer[nt]);let _t=n.get(_[nt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,_t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&l){let _=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function at(v){return Math.min(i.maxSamples,v.samples)}function St(v){let _=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function pt(v){let _=a.render.frame;h.get(v)!==_&&(h.set(v,_),v.update())}function F(v,_){let A=v.colorSpace,N=v.format,U=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||A!==gs&&A!==jn&&(Qt.getTransfer(A)===ae?(N!==cn||U!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",A)),_}function k(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(c.width=v.naturalWidth||v.width,c.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(c.width=v.displayWidth,c.height=v.displayHeight):(c.width=v.width,c.height=v.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=$,this.setTexture2D=it,this.setTexture2DArray=J,this.setTexture3D=ht,this.setTextureCube=j,this.rebindTextures=Ft,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=St}function Wg(s,t){function e(n,i=jn){let r,a=Qt.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===Xl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return s.BYTE;if(n===Vh)return s.SHORT;if(n===$s)return s.UNSIGNED_SHORT;if(n===Wl)return s.INT;if(n===Si)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===nr)return s.HALF_FLOAT;if(n===$h)return s.ALPHA;if(n===Wh)return s.RGB;if(n===cn)return s.RGBA;if(n===Xh)return s.LUMINANCE;if(n===qh)return s.LUMINANCE_ALPHA;if(n===is)return s.DEPTH_COMPONENT;if(n===hs)return s.DEPTH_STENCIL;if(n===Yh)return s.RED;if(n===Yl)return s.RED_INTEGER;if(n===Zh)return s.RG;if(n===Zl)return s.RG_INTEGER;if(n===jl)return s.RGBA_INTEGER;if(n===Br||n===Hr||n===Vr||n===Gr)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Do||n===No||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===Fo||n===Oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uo||n===Fo)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zo||n===Bo||n===Ho||n===Vo||n===Go||n===$o||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===jo||n===Jo||n===Ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$r||n===Qo||n===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$r)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jh||n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var yl=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Me=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qg=`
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

}`,vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ye,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:qg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends On{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=new vl,g=e.getContextAttributes(),m=null,S=null,M=[],y=[],C=new rt,T=null,P=new Le;P.viewport=new oe;let D=new Le;D.viewport=new oe;let w=[P,D],b=new yl,R=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ut=M[V];return ut===void 0&&(ut=new Bs,M[V]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(V){let ut=M[V];return ut===void 0&&(ut=new Bs,M[V]=ut),ut.getGripSpace()},this.getHand=function(V){let ut=M[V];return ut===void 0&&(ut=new Bs,M[V]=ut),ut.getHandSpace()};function G(V){let ut=y.indexOf(V.inputSource);if(ut===-1)return;let At=M[ut];At!==void 0&&(At.update(V.inputSource,V.frame,c||a),At.dispatchEvent({type:V.type,data:V.inputSource}))}function W(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",it);for(let V=0;V<M.length;V++){let ut=y[V];ut!==null&&(y[V]=null,M[V].disconnect(ut))}R=null,$=null,x.reset(),t.setRenderTarget(m),f=null,u=null,d=null,i=null,S=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",W),i.addEventListener("inputsourceschange",it),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){let ut={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ut),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new zn(f.framebufferWidth,f.framebufferHeight,{format:cn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ut=null,At=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=g.stencil?hs:is,At=g.stencil?cs:Si);let Ut={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Ut),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new zn(u.textureWidth,u.textureHeight,{format:cn,type:Fn,depthTexture:new ia(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function it(V){for(let ut=0;ut<V.removed.length;ut++){let At=V.removed[ut],ct=y.indexOf(At);ct>=0&&(y[ct]=null,M[ct].disconnect(At))}for(let ut=0;ut<V.added.length;ut++){let At=V.added[ut],ct=y.indexOf(At);if(ct===-1){for(let zt=0;zt<M.length;zt++)if(zt>=y.length){y.push(At),ct=zt;break}else if(y[zt]===null){y[zt]=At,ct=zt;break}if(ct===-1)break}let Ut=M[ct];Ut&&Ut.connect(At)}}let J=new I,ht=new I;function j(V,ut,At){J.setFromMatrixPosition(ut.matrixWorld),ht.setFromMatrixPosition(At.matrixWorld);let ct=J.distanceTo(ht),Ut=ut.projectionMatrix.elements,zt=At.projectionMatrix.elements,Ft=Ut[14]/(Ut[10]-1),Zt=Ut[14]/(Ut[10]+1),st=(Ut[9]+1)/Ut[5],dt=(Ut[9]-1)/Ut[5],L=(Ut[8]-1)/Ut[0],Rt=(zt[8]+1)/zt[0],at=Ft*L,St=Ft*Rt,pt=ct/(-L+Rt),F=pt*-L;if(ut.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(F),V.translateZ(pt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ut[10]===-1)V.projectionMatrix.copy(ut.projectionMatrix),V.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let k=Ft+pt,v=Zt+pt,_=at-F,A=St+(ct-F),N=st*Zt/v*k,U=dt*Zt/v*k;V.projectionMatrix.makePerspective(_,A,N,U,k,v),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function gt(V,ut){ut===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ut.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let ut=V.near,At=V.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(At=x.depthFar)),b.near=D.near=P.near=ut,b.far=D.far=P.far=At,(R!==b.near||$!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,$=b.far),P.layers.mask=V.layers.mask|2,D.layers.mask=V.layers.mask|4,b.layers.mask=P.layers.mask|D.layers.mask;let ct=V.parent,Ut=b.cameras;gt(b,ct);for(let zt=0;zt<Ut.length;zt++)gt(Ut[zt],ct);Ut.length===2?j(b,P,D):b.projectionMatrix.copy(P.projectionMatrix),bt(V,b,ct)};function bt(V,ut,At){At===null?V.matrix.copy(ut.matrixWorld):(V.matrix.copy(At.matrixWorld),V.matrix.invert(),V.matrix.multiply(ut.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ut.projectionMatrix),V.projectionMatrixInverse.copy(ut.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ws*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Tt=null;function Ht(V,ut){if(h=ut.getViewerPose(c||a),p=ut,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ct=!1;At.length!==b.cameras.length&&(b.cameras.length=0,ct=!0);for(let zt=0;zt<At.length;zt++){let Ft=At[zt],Zt=null;if(f!==null)Zt=f.getViewport(Ft);else{let dt=d.getViewSubImage(u,Ft);Zt=dt.viewport,zt===0&&(t.setRenderTargetTextures(S,dt.colorTexture,u.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(S))}let st=w[zt];st===void 0&&(st=new Le,st.layers.enable(zt),st.viewport=new oe,w[zt]=st),st.matrix.fromArray(Ft.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Ft.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),zt===0&&(b.matrix.copy(st.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ct===!0&&b.cameras.push(st)}let Ut=i.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let zt=d.getDepthInformation(At[0]);zt&&zt.isValid&&zt.texture&&x.init(t,zt,i.renderState)}}for(let At=0;At<M.length;At++){let ct=y[At],Ut=M[At];ct!==null&&Ut!==void 0&&Ut.update(ct,ut,c||a)}Tt&&Tt(V,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let te=new id;te.setAnimationLoop(Ht),this.setAnimationLoop=function(V){Tt=V},this.dispose=function(){}}},_i=new bn,Zg=new ge;function jg(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,nd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,S,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===De&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===De&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m),M=S.envMap,y=S.envMapRotation;M&&(g.envMap.value=M,_i.copy(y),_i.x*=-1,_i.y*=-1,_i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),g.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(_i)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===De&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jg(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let y=M.program;n.uniformBlockBinding(S,y)}function c(S,M){let y=i[S.id];y===void 0&&(p(S),y=h(S),i[S.id]=y,S.addEventListener("dispose",g));let C=M.program;n.updateUBOMapping(S,C);let T=t.render.frame;r[S.id]!==T&&(u(S),r[S.id]=T)}function h(S){let M=d();S.__bindingPointIndex=M;let y=s.createBuffer(),C=S.__size,T=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,C,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let M=i[S.id],y=S.uniforms,C=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,P=y.length;T<P;T++){let D=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,b=D.length;w<b;w++){let R=D[w];if(f(R,T,w,C)===!0){let $=R.__offset,G=Array.isArray(R.value)?R.value:[R.value],W=0;for(let it=0;it<G.length;it++){let J=G[it],ht=x(J);typeof J=="number"||typeof J=="boolean"?(R.__data[0]=J,s.bufferSubData(s.UNIFORM_BUFFER,$+W,R.__data)):J.isMatrix3?(R.__data[0]=J.elements[0],R.__data[1]=J.elements[1],R.__data[2]=J.elements[2],R.__data[3]=0,R.__data[4]=J.elements[3],R.__data[5]=J.elements[4],R.__data[6]=J.elements[5],R.__data[7]=0,R.__data[8]=J.elements[6],R.__data[9]=J.elements[7],R.__data[10]=J.elements[8],R.__data[11]=0):(J.toArray(R.__data,W),W+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,$,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,M,y,C){let T=S.value,P=M+"_"+y;if(C[P]===void 0)return typeof T=="number"||typeof T=="boolean"?C[P]=T:C[P]=T.clone(),!0;{let D=C[P];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return C[P]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function p(S){let M=S.uniforms,y=0,C=16;for(let P=0,D=M.length;P<D;P++){let w=Array.isArray(M[P])?M[P]:[M[P]];for(let b=0,R=w.length;b<R;b++){let $=w[b],G=Array.isArray($.value)?$.value:[$.value];for(let W=0,it=G.length;W<it;W++){let J=G[W],ht=x(J),j=y%C,gt=j%ht.boundary,bt=j+gt;y+=gt,bt!==0&&C-bt<ht.storage&&(y+=C-bt),$.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=y,y+=ht.storage}}}let T=y%C;return T>0&&(y+=C-T),S.__size=y,S.__cache={},this}function x(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let S in i)s.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}var sa=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fe,this.toneMapping=Qn,this.toneMappingExposure=1;let y=this,C=!1,T=0,P=0,D=null,w=-1,b=null,R=new oe,$=new oe,G=null,W=new Kt(0),it=0,J=e.width,ht=e.height,j=1,gt=null,bt=null,Tt=new oe(0,0,J,ht),Ht=new oe(0,0,J,ht),te=!1,V=new Ys,ut=!1,At=!1,ct=new ge,Ut=new ge,zt=new I,Ft=new oe,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function dt(){return D===null?j:1}let L=n;function Rt(E,z){return e.getContext(E,z)}try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vl}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),L===null){let z="webgl2";if(L=Rt(z,E),L===null)throw Rt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let at,St,pt,F,k,v,_,A,N,U,H,tt,Q,nt,_t,K,ot,Ct,Ot,Et,qt,Vt,jt,O;function mt(){at=new f0(L),at.init(),Vt=new Wg(L,at),St=new o0(L,at,t,Vt),pt=new Vg(L,at),St.reverseDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),F=new g0(L),k=new Cg,v=new $g(L,at,pt,k,St,Vt,F),_=new c0(y),A=new u0(y),N=new wf(L),jt=new r0(L,N),U=new p0(L,N,F,jt),H=new _0(L,U,N,F),Ot=new x0(L,St,v),K=new l0(k),tt=new Rg(y,_,A,at,St,jt,K),Q=new jg(y,k),nt=new Ig,_t=new Fg(at),Ct=new s0(y,_,A,pt,H,f,l),ot=new Bg(y,H,St),O=new Jg(L,F,St,pt),Et=new a0(L,at,F),qt=new m0(L,at,F),F.programs=tt.programs,y.capabilities=St,y.extensions=at,y.properties=k,y.renderLists=nt,y.shadowMap=ot,y.state=pt,y.info=F}mt();let Z=new bl(y,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E!==void 0&&(j=E,this.setSize(J,ht,!1))},this.getSize=function(E){return E.set(J,ht)},this.setSize=function(E,z,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=E,ht=z,e.width=Math.floor(E*j),e.height=Math.floor(z*j),X===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(J*j,ht*j).floor()},this.setDrawingBufferSize=function(E,z,X){J=E,ht=z,j=X,e.width=Math.floor(E*X),e.height=Math.floor(z*X),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(Tt)},this.setViewport=function(E,z,X,q){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,z,X,q),pt.viewport(R.copy(Tt).multiplyScalar(j).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,z,X,q){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,z,X,q),pt.scissor($.copy(Ht).multiplyScalar(j).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(E){pt.setScissorTest(te=E)},this.setOpaqueSort=function(E){gt=E},this.setTransparentSort=function(E){bt=E},this.getClearColor=function(E){return E.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(E=!0,z=!0,X=!0){let q=0;if(E){let B=!1;if(D!==null){let ft=D.texture.format;B=ft===jl||ft===Zl||ft===Yl}if(B){let ft=D.texture.type,Mt=ft===Fn||ft===Si||ft===$s||ft===cs||ft===Xl||ft===ql,Pt=Ct.getClearColor(),It=Ct.getClearAlpha(),Gt=Pt.r,$t=Pt.g,Lt=Pt.b;Mt?(p[0]=Gt,p[1]=$t,p[2]=Lt,p[3]=It,L.clearBufferuiv(L.COLOR,0,p)):(x[0]=Gt,x[1]=$t,x[2]=Lt,x[3]=It,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}z&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),nt.dispose(),_t.dispose(),k.dispose(),_.dispose(),A.dispose(),H.dispose(),jt.dispose(),O.dispose(),tt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Mc),Z.removeEventListener("sessionend",wc),ui.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=F.autoReset,z=ot.enabled,X=ot.autoUpdate,q=ot.needsUpdate,B=ot.type;mt(),F.autoReset=E,ot.enabled=z,ot.autoUpdate=X,ot.needsUpdate=q,ot.type=B}function yt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Bt(E){let z=E.target;z.removeEventListener("dispose",Bt),Jt(z)}function Jt(E){be(E),k.remove(E)}function be(E){let z=k.get(E).programs;z!==void 0&&(z.forEach(function(X){tt.releaseProgram(X)}),E.isShaderMaterial&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,X,q,B,ft){z===null&&(z=Zt);let Mt=B.isMesh&&B.matrixWorld.determinant()<0,Pt=jd(E,z,X,q,B);pt.setMaterial(q,Mt);let It=X.index,Gt=1;if(q.wireframe===!0){if(It=U.getWireframeAttribute(X),It===void 0)return;Gt=2}let $t=X.drawRange,Lt=X.attributes.position,ee=$t.start*Gt,he=($t.start+$t.count)*Gt;ft!==null&&(ee=Math.max(ee,ft.start*Gt),he=Math.min(he,(ft.start+ft.count)*Gt)),It!==null?(ee=Math.max(ee,0),he=Math.min(he,It.count)):Lt!=null&&(ee=Math.max(ee,0),he=Math.min(he,Lt.count));let de=he-ee;if(de<0||de===1/0)return;jt.setup(B,q,Pt,X,It);let Be,ne=Et;if(It!==null&&(Be=N.get(It),ne=qt,ne.setIndex(Be)),B.isMesh)q.wireframe===!0?(pt.setLineWidth(q.wireframeLinewidth*dt()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(B.isLine){let Dt=q.linewidth;Dt===void 0&&(Dt=1),pt.setLineWidth(Dt*dt()),B.isLineSegments?ne.setMode(L.LINES):B.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else B.isPoints?ne.setMode(L.POINTS):B.isSprite&&ne.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ne.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ne.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Dt=B._multiDrawStarts,An=B._multiDrawCounts,ie=B._multiDrawCount,nn=It?N.get(It).bytesPerElement:1,ki=k.get(q).currentProgram.getUniforms();for(let Ge=0;Ge<ie;Ge++)ki.setValue(L,"_gl_DrawID",Ge),ne.render(Dt[Ge]/nn,An[Ge])}else if(B.isInstancedMesh)ne.renderInstances(ee,de,B.count);else if(X.isInstancedBufferGeometry){let Dt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,An=Math.min(X.instanceCount,Dt);ne.renderInstances(ee,de,An)}else ne.render(ee,de)};function Yt(E,z,X){E.transparent===!0&&E.side===Oe&&E.forceSinglePass===!1?(E.side=De,E.needsUpdate=!0,dr(E,z,X),E.side=ti,E.needsUpdate=!0,dr(E,z,X),E.side=Oe):dr(E,z,X)}this.compile=function(E,z,X=null){X===null&&(X=E),m=_t.get(X),m.init(z),M.push(m),X.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),E!==X&&E.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let q=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ft=B.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let Pt=ft[Mt];Yt(Pt,X,B),q.add(Pt)}else Yt(ft,X,B),q.add(ft)}),M.pop(),m=null,q},this.compileAsync=function(E,z,X=null){let q=this.compile(E,z,X);return new Promise(B=>{function ft(){if(q.forEach(function(Mt){k.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){B(E);return}setTimeout(ft,10)}at.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ve=null;function Tn(E){Ve&&Ve(E)}function Mc(){ui.stop()}function wc(){ui.start()}let ui=new id;ui.setAnimationLoop(Tn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(E){Ve=E,Z.setAnimationLoop(E),E===null?ui.stop():ui.start()},Z.addEventListener("sessionstart",Mc),Z.addEventListener("sessionend",wc),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,D),m=_t.get(E,M.length),m.init(z),M.push(m),Ut.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),V.setFromProjectionMatrix(Ut),At=this.localClippingEnabled,ut=K.init(this.clippingPlanes,At),g=nt.get(E,S.length),g.init(),S.push(g),Z.enabled===!0&&Z.isPresenting===!0){let ft=y.xr.getDepthSensingMesh();ft!==null&&Oa(ft,z,-1/0,y.sortObjects)}Oa(E,z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(gt,bt),st=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,st&&Ct.addToRenderList(g,E),this.info.render.frame++,ut===!0&&K.beginShadows();let X=m.state.shadowsArray;ot.render(X,E,z),ut===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,B=g.transmissive;if(m.setupLights(),z.isArrayCamera){let ft=z.cameras;if(B.length>0)for(let Mt=0,Pt=ft.length;Mt<Pt;Mt++){let It=ft[Mt];Ec(q,B,E,It)}st&&Ct.render(E);for(let Mt=0,Pt=ft.length;Mt<Pt;Mt++){let It=ft[Mt];Sc(g,E,It,It.viewport)}}else B.length>0&&Ec(q,B,E,z),st&&Ct.render(E),Sc(g,E,z);D!==null&&(v.updateMultisampleRenderTarget(D),v.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(y,E,z),jt.resetDefaultState(),w=-1,b=null,M.pop(),M.length>0?(m=M[M.length-1],ut===!0&&K.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Oa(E,z,X,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){q&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ut);let Mt=H.update(E),Pt=E.material;Pt.visible&&g.push(E,Mt,Pt,X,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){let Mt=H.update(E),Pt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ft.copy(Mt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(Ut)),Array.isArray(Pt)){let It=Mt.groups;for(let Gt=0,$t=It.length;Gt<$t;Gt++){let Lt=It[Gt],ee=Pt[Lt.materialIndex];ee&&ee.visible&&g.push(E,Mt,ee,X,Ft.z,Lt)}}else Pt.visible&&g.push(E,Mt,Pt,X,Ft.z,null)}}let ft=E.children;for(let Mt=0,Pt=ft.length;Mt<Pt;Mt++)Oa(ft[Mt],z,X,q)}function Sc(E,z,X,q){let B=E.opaque,ft=E.transmissive,Mt=E.transparent;m.setupLightsView(X),ut===!0&&K.setGlobalState(y.clippingPlanes,X),q&&pt.viewport(R.copy(q)),B.length>0&&hr(B,z,X),ft.length>0&&hr(ft,z,X),Mt.length>0&&hr(Mt,z,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Ec(E,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new zn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?nr:Fn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let ft=m.state.transmissionRenderTarget[q.id],Mt=q.viewport||R;ft.setSize(Mt.z,Mt.w);let Pt=y.getRenderTarget();y.setRenderTarget(ft),y.getClearColor(W),it=y.getClearAlpha(),it<1&&y.setClearColor(16777215,.5),y.clear(),st&&Ct.render(X);let It=y.toneMapping;y.toneMapping=Qn;let Gt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),ut===!0&&K.setGlobalState(y.clippingPlanes,q),hr(E,X,q),v.updateMultisampleRenderTarget(ft),v.updateRenderTargetMipmap(ft),at.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Lt=0,ee=z.length;Lt<ee;Lt++){let he=z[Lt],de=he.object,Be=he.geometry,ne=he.material,Dt=he.group;if(ne.side===Oe&&de.layers.test(q.layers)){let An=ne.side;ne.side=De,ne.needsUpdate=!0,Tc(de,X,q,Be,ne,Dt),ne.side=An,ne.needsUpdate=!0,$t=!0}}$t===!0&&(v.updateMultisampleRenderTarget(ft),v.updateRenderTargetMipmap(ft))}y.setRenderTarget(Pt),y.setClearColor(W,it),Gt!==void 0&&(q.viewport=Gt),y.toneMapping=It}function hr(E,z,X){let q=z.isScene===!0?z.overrideMaterial:null;for(let B=0,ft=E.length;B<ft;B++){let Mt=E[B],Pt=Mt.object,It=Mt.geometry,Gt=q===null?Mt.material:q,$t=Mt.group;Pt.layers.test(X.layers)&&Tc(Pt,z,X,It,Gt,$t)}}function Tc(E,z,X,q,B,ft){E.onBeforeRender(y,z,X,q,B,ft),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,z,X,q,E,ft),B.transparent===!0&&B.side===Oe&&B.forceSinglePass===!1?(B.side=De,B.needsUpdate=!0,y.renderBufferDirect(X,z,q,B,E,ft),B.side=ti,B.needsUpdate=!0,y.renderBufferDirect(X,z,q,B,E,ft),B.side=Oe):y.renderBufferDirect(X,z,q,B,E,ft),E.onAfterRender(y,z,X,q,B,ft)}function dr(E,z,X){z.isScene!==!0&&(z=Zt);let q=k.get(E),B=m.state.lights,ft=m.state.shadowsArray,Mt=B.state.version,Pt=tt.getParameters(E,B.state,ft,z,X),It=tt.getProgramCacheKey(Pt),Gt=q.programs;q.environment=E.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(E.isMeshStandardMaterial?A:_).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",Bt),Gt=new Map,q.programs=Gt);let $t=Gt.get(It);if($t!==void 0){if(q.currentProgram===$t&&q.lightsStateVersion===Mt)return Rc(E,Pt),$t}else Pt.uniforms=tt.getUniforms(E),E.onBeforeCompile(Pt,y),$t=tt.acquireProgram(Pt,It),Gt.set(It,$t),q.uniforms=Pt.uniforms;let Lt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=K.uniform),Rc(E,Pt),q.needsLights=Kd(E),q.lightsStateVersion=Mt,q.needsLights&&(Lt.ambientLightColor.value=B.state.ambient,Lt.lightProbe.value=B.state.probe,Lt.directionalLights.value=B.state.directional,Lt.directionalLightShadows.value=B.state.directionalShadow,Lt.spotLights.value=B.state.spot,Lt.spotLightShadows.value=B.state.spotShadow,Lt.rectAreaLights.value=B.state.rectArea,Lt.ltc_1.value=B.state.rectAreaLTC1,Lt.ltc_2.value=B.state.rectAreaLTC2,Lt.pointLights.value=B.state.point,Lt.pointLightShadows.value=B.state.pointShadow,Lt.hemisphereLights.value=B.state.hemi,Lt.directionalShadowMap.value=B.state.directionalShadowMap,Lt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Lt.spotShadowMap.value=B.state.spotShadowMap,Lt.spotLightMatrix.value=B.state.spotLightMatrix,Lt.spotLightMap.value=B.state.spotLightMap,Lt.pointShadowMap.value=B.state.pointShadowMap,Lt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=$t,q.uniformsList=null,$t}function Ac(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=rs.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Rc(E,z){let X=k.get(E);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function jd(E,z,X,q,B){z.isScene!==!0&&(z=Zt),v.resetTextureUnits();let ft=z.fog,Mt=q.isMeshStandardMaterial?z.environment:null,Pt=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:gs,It=(q.isMeshStandardMaterial?A:_).get(q.envMap||Mt),Gt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$t=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Lt=!!X.morphAttributes.position,ee=!!X.morphAttributes.normal,he=!!X.morphAttributes.color,de=Qn;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(de=y.toneMapping);let Be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ne=Be!==void 0?Be.length:0,Dt=k.get(q),An=m.state.lights;if(ut===!0&&(At===!0||E!==b)){let je=E===b&&q.id===w;K.setState(q,E,je)}let ie=!1;q.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==An.state.version||Dt.outputColorSpace!==Pt||B.isBatchedMesh&&Dt.batching===!1||!B.isBatchedMesh&&Dt.batching===!0||B.isBatchedMesh&&Dt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Dt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Dt.instancing===!1||!B.isInstancedMesh&&Dt.instancing===!0||B.isSkinnedMesh&&Dt.skinning===!1||!B.isSkinnedMesh&&Dt.skinning===!0||B.isInstancedMesh&&Dt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Dt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Dt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Dt.instancingMorph===!1&&B.morphTexture!==null||Dt.envMap!==It||q.fog===!0&&Dt.fog!==ft||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==K.numPlanes||Dt.numIntersection!==K.numIntersection)||Dt.vertexAlphas!==Gt||Dt.vertexTangents!==$t||Dt.morphTargets!==Lt||Dt.morphNormals!==ee||Dt.morphColors!==he||Dt.toneMapping!==de||Dt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Dt.__version=q.version);let nn=Dt.currentProgram;ie===!0&&(nn=dr(q,z,B));let ki=!1,Ge=!1,Ts=!1,ue=nn.getUniforms(),xn=Dt.uniforms;if(pt.useProgram(nn.program)&&(ki=!0,Ge=!0,Ts=!0),q.id!==w&&(w=q.id,Ge=!0),ki||b!==E){pt.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),nf(ct),sf(ct),ue.setValue(L,"projectionMatrix",ct)):ue.setValue(L,"projectionMatrix",E.projectionMatrix),ue.setValue(L,"viewMatrix",E.matrixWorldInverse);let Vn=ue.map.cameraPosition;Vn!==void 0&&Vn.setValue(L,zt.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&ue.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ue.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Ge=!0,Ts=!0)}if(B.isSkinnedMesh){ue.setOptional(L,B,"bindMatrix"),ue.setOptional(L,B,"bindMatrixInverse");let je=B.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),ue.setValue(L,"boneTexture",je.boneTexture,v))}B.isBatchedMesh&&(ue.setOptional(L,B,"batchingTexture"),ue.setValue(L,"batchingTexture",B._matricesTexture,v),ue.setOptional(L,B,"batchingIdTexture"),ue.setValue(L,"batchingIdTexture",B._indirectTexture,v),ue.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&ue.setValue(L,"batchingColorTexture",B._colorsTexture,v));let As=X.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&Ot.update(B,X,nn),(Ge||Dt.receiveShadow!==B.receiveShadow)&&(Dt.receiveShadow=B.receiveShadow,ue.setValue(L,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(xn.envMap.value=It,xn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(xn.envMapIntensity.value=z.environmentIntensity),Ge&&(ue.setValue(L,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&Jd(xn,Ts),ft&&q.fog===!0&&Q.refreshFogUniforms(xn,ft),Q.refreshMaterialUniforms(xn,q,j,ht,m.state.transmissionRenderTarget[E.id]),rs.upload(L,Ac(Dt),xn,v)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(rs.upload(L,Ac(Dt),xn,v),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ue.setValue(L,"center",B.center),ue.setValue(L,"modelViewMatrix",B.modelViewMatrix),ue.setValue(L,"normalMatrix",B.normalMatrix),ue.setValue(L,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let je=q.uniformsGroups;for(let Vn=0,Gn=je.length;Vn<Gn;Vn++){let Cc=je[Vn];O.update(Cc,nn),O.bind(Cc,nn)}}return nn}function Jd(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Kd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,z,X){k.get(E.texture).__webglTexture=z,k.get(E.depthTexture).__webglTexture=X;let q=k.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){let X=k.get(E);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,X=0){D=E,T=z,P=X;let q=!0,B=null,ft=!1,Mt=!1;if(E){let It=k.get(E);if(It.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(It.__webglFramebuffer===void 0)v.setupRenderTarget(E);else if(It.__hasExternalTextures)v.rebindTextures(E,k.get(E.texture).__webglTexture,k.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Lt=E.depthTexture;if(It.__boundDepthTexture!==Lt){if(Lt!==null&&k.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(E)}}let Gt=E.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Mt=!0);let $t=k.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[z])?B=$t[z][X]:B=$t[z],ft=!0):E.samples>0&&v.useMultisampledRTT(E)===!1?B=k.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?B=$t[X]:B=$t,R.copy(E.viewport),$.copy(E.scissor),G=E.scissorTest}else R.copy(Tt).multiplyScalar(j).floor(),$.copy(Ht).multiplyScalar(j).floor(),G=te;if(pt.bindFramebuffer(L.FRAMEBUFFER,B)&&q&&pt.drawBuffers(E,B),pt.viewport(R),pt.scissor($),pt.setScissorTest(G),ft){let It=k.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,It.__webglTexture,X)}else if(Mt){let It=k.get(E.texture),Gt=z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.__webglTexture,X||0,Gt)}w=-1},this.readRenderTargetPixels=function(E,z,X,q,B,ft,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Pt=Pt[Mt]),Pt){pt.bindFramebuffer(L.FRAMEBUFFER,Pt);try{let It=E.texture,Gt=It.format,$t=It.type;if(!St.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&X>=0&&X<=E.height-B&&L.readPixels(z,X,q,B,Vt.convert(Gt),Vt.convert($t),ft)}finally{let It=D!==null?k.get(D).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,z,X,q,B,ft,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Pt=Pt[Mt]),Pt){let It=E.texture,Gt=It.format,$t=It.type;if(!St.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-q&&X>=0&&X<=E.height-B){pt.bindFramebuffer(L.FRAMEBUFFER,Pt);let Lt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Lt),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),L.readPixels(z,X,q,B,Vt.convert(Gt),Vt.convert($t),0);let ee=D!==null?k.get(D).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,ee);let he=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ef(L,he,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Lt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(Lt),L.deleteSync(he),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,X=0){E.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);let q=Math.pow(2,-X),B=Math.floor(E.image.width*q),ft=Math.floor(E.image.height*q),Mt=z!==null?z.x:0,Pt=z!==null?z.y:0;v.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Mt,Pt,B,ft),pt.unbindTexture()},this.copyTextureToTexture=function(E,z,X=null,q=null,B=0){E.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],z=arguments[2],B=arguments[3]||0,X=null);let ft,Mt,Pt,It,Gt,$t,Lt,ee,he,de=E.isCompressedTexture?E.mipmaps[B]:E.image;X!==null?(ft=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Pt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,Gt=X.min.y,$t=X.isBox3?X.min.z:0):(ft=de.width,Mt=de.height,Pt=de.depth||1,It=0,Gt=0,$t=0),q!==null?(Lt=q.x,ee=q.y,he=q.z):(Lt=0,ee=0,he=0);let Be=Vt.convert(z.format),ne=Vt.convert(z.type),Dt;z.isData3DTexture?(v.setTexture3D(z,0),Dt=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(v.setTexture2DArray(z,0),Dt=L.TEXTURE_2D_ARRAY):(v.setTexture2D(z,0),Dt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let An=L.getParameter(L.UNPACK_ROW_LENGTH),ie=L.getParameter(L.UNPACK_IMAGE_HEIGHT),nn=L.getParameter(L.UNPACK_SKIP_PIXELS),ki=L.getParameter(L.UNPACK_SKIP_ROWS),Ge=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,de.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,It),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$t);let Ts=E.isDataArrayTexture||E.isData3DTexture,ue=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let xn=k.get(E),As=k.get(z),je=k.get(xn.__renderTarget),Vn=k.get(As.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,je.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Gn=0;Gn<Pt;Gn++)Ts&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,k.get(E).__webglTexture,B,$t+Gn),E.isDepthTexture?(ue&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,k.get(z).__webglTexture,B,he+Gn),L.blitFramebuffer(It,Gt,ft,Mt,Lt,ee,ft,Mt,L.DEPTH_BUFFER_BIT,L.NEAREST)):ue?L.copyTexSubImage3D(Dt,B,Lt,ee,he+Gn,It,Gt,ft,Mt):L.copyTexSubImage2D(Dt,B,Lt,ee,he+Gn,It,Gt,ft,Mt);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ue?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Dt,B,Lt,ee,he,ft,Mt,Pt,Be,ne,de.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Dt,B,Lt,ee,he,ft,Mt,Pt,Be,de.data):L.texSubImage3D(Dt,B,Lt,ee,he,ft,Mt,Pt,Be,ne,de):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Lt,ee,ft,Mt,Be,ne,de.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Lt,ee,de.width,de.height,Be,de.data):L.texSubImage2D(L.TEXTURE_2D,B,Lt,ee,ft,Mt,Be,ne,de);L.pixelStorei(L.UNPACK_ROW_LENGTH,An),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ie),L.pixelStorei(L.UNPACK_SKIP_PIXELS,nn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ki),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge),B===0&&z.generateMipmaps&&L.generateMipmap(Dt),pt.unbindTexture()},this.copyTextureToTexture3D=function(E,z,X=null,q=null,B=0){return E.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,E=arguments[2],z=arguments[3],B=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,X,q,B)},this.initRenderTarget=function(E){k.get(E).__webglFramebuffer===void 0&&v.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?v.setTextureCube(E,0):E.isData3DTexture?v.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?v.setTexture2DArray(E,0):v.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){T=0,P=0,D=null,pt.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var fs=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rl,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ue=new I,ra=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zs=class extends ei{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ji,Ls=new I,Ji=new I,Ki=new I,Qi=new rt,Ds=new rt,ld=new ge,Dr=new I,Ns=new I,Nr=new I,Ch=new rt,po=new rt,Ph=new rt,aa=class extends Ne{constructor(t=new Zs){if(super(),this.isSprite=!0,this.type="Sprite",ji===void 0){ji=new ze;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ml(e,5);ji.setIndex([0,1,2,0,2,3]),ji.setAttribute("position",new ra(n,3,0,!1)),ji.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=ji,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Ki.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;kr(Dr.set(-.5,-.5,0),Ki,a,Ji,i,r),kr(Ns.set(.5,-.5,0),Ki,a,Ji,i,r),kr(Nr.set(.5,.5,0),Ki,a,Ji,i,r),Ch.set(0,0),po.set(1,0),Ph.set(1,1);let o=t.ray.intersectTriangle(Dr,Ns,Nr,!1,Ls);if(o===null&&(kr(Ns.set(-.5,.5,0),Ki,a,Ji,i,r),po.set(0,1),o=t.ray.intersectTriangle(Dr,Nr,Ns,!1,Ls),o===null))return;let l=t.ray.origin.distanceTo(Ls);l<t.near||l>t.far||e.push({distance:l,point:Ls.clone(),uv:Jn.getInterpolation(Ls,Dr,Ns,Nr,Ch,po,Ph,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function kr(s,t,e,n,i,r){Qi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ds.x=r*Qi.x-i*Qi.y,Ds.y=i*Qi.x+r*Qi.y):Ds.copy(Qi),s.copy(t),s.x+=Ds.x,s.y+=Ds.y,s.applyMatrix4(ld)}var ke=class extends Ye{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ke=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new rt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,i=[],r=[],a=[],o=new I,l=new ge;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ce(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ce(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},js=class extends Ke{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wl=class extends js{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Ur=new I,mo=new Ql,go=new Ql,xo=new Ql,ni=class extends Ke{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ur.subVectors(i[0],i[1]).add(i[0]),c=Ur);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ur.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ur),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),mo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),go.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),xo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),go.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),xo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(mo.calc(l),go.calc(l),xo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ih(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Kg(s,t){let e=1-s;return e*e*t}function Qg(s,t){return 2*(1-s)*s*t}function tx(s,t){return s*s*t}function Hs(s,t,e,n){return Kg(s,t)+Qg(s,e)+tx(s,n)}function ex(s,t){let e=1-s;return e*e*e*t}function nx(s,t){let e=1-s;return 3*e*e*s*t}function ix(s,t){return 3*(1-s)*s*s*t}function sx(s,t){return s*s*s*t}function Vs(s,t,e,n,i){return ex(s,t)+nx(s,e)+ix(s,n)+sx(s,i)}var oa=class extends Ke{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vs(t,i.x,r.x,a.x,o.x),Vs(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sl=class extends Ke{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vs(t,i.x,r.x,a.x,o.x),Vs(t,i.y,r.y,a.y,o.y),Vs(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Ke{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends Ke{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Ke{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Hs(t,i.x,r.x,a.x),Hs(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ps=class extends Ke{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Hs(t,i.x,r.x,a.x),Hs(t,i.y,r.y,a.y),Hs(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Ke{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Ih(o,l.x,c.x,h.x,d.x),Ih(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new rt().fromArray(i))}return this}},da=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:ni,CubicBezierCurve:oa,CubicBezierCurve3:Sl,EllipseCurve:js,LineCurve:la,LineCurve3:El,QuadraticBezierCurve:ca,QuadraticBezierCurve3:ps,SplineCurve:ha}),Tl=class extends Ke{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new da[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new da[i.type]().fromJSON(i))}return this}},ua=class extends Tl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new la(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ca(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new oa(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new js(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var fa=class s extends ze{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},un=class s extends ze{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function S(){let y=new I,C=new I,T=0,P=(e-t)/n;for(let D=0;D<=r;D++){let w=[],b=D/r,R=b*(e-t)+t;for(let $=0;$<=i;$++){let G=$/i,W=G*l+o,it=Math.sin(W),J=Math.cos(W);C.x=R*it,C.y=-b*n+g,C.z=R*J,d.push(C.x,C.y,C.z),y.set(it,P,J).normalize(),u.push(y.x,y.y,y.z),f.push(G,1-b),w.push(p++)}x.push(w)}for(let D=0;D<i;D++)for(let w=0;w<r;w++){let b=x[w][D],R=x[w+1][D],$=x[w+1][D+1],G=x[w][D+1];(t>0||w!==0)&&(h.push(b,R,G),T+=3),(e>0||w!==r-1)&&(h.push(R,$,G),T+=3)}c.addGroup(m,T,0),m+=T}function M(y){let C=p,T=new rt,P=new I,D=0,w=y===!0?t:e,b=y===!0?1:-1;for(let $=1;$<=i;$++)d.push(0,g*b,0),u.push(0,b,0),f.push(.5,.5),p++;let R=p;for(let $=0;$<=i;$++){let W=$/i*l+o,it=Math.cos(W),J=Math.sin(W);P.x=w*J,P.y=g*b,P.z=w*it,d.push(P.x,P.y,P.z),u.push(0,b,0),T.x=it*.5+.5,T.y=J*.5*b+.5,f.push(T.x,T.y),p++}for(let $=0;$<i;$++){let G=C+$,W=R+$;y===!0?h.push(W,W+1,G):h.push(W+1,W,G),D+=3}c.addGroup(m,D,y===!0?1:2),m+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pa=class s extends un{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Al=class s extends ze{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let M=new I,y=new I,C=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],y),f(e[T+2],C),l(M,y,C,S)}function l(S,M,y,C){let T=C+1,P=[];for(let D=0;D<=T;D++){P[D]=[];let w=S.clone().lerp(y,D/T),b=M.clone().lerp(y,D/T),R=T-D;for(let $=0;$<=R;$++)$===0&&D===T?P[D][$]=w:P[D][$]=w.clone().lerp(b,$/R)}for(let D=0;D<T;D++)for(let w=0;w<2*(T-D)-1;w++){let b=Math.floor(w/2);w%2===0?(u(P[D][b+1]),u(P[D+1][b]),u(P[D][b])):(u(P[D][b+1]),u(P[D+1][b+1]),u(P[D+1][b]))}}function c(S){let M=new I;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(S),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let S=new I;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let y=g(S)/2/Math.PI+.5,C=m(S)/Math.PI+.5;a.push(y,1-C)}p(),d()}function d(){for(let S=0;S<a.length;S+=6){let M=a[S+0],y=a[S+2],C=a[S+4],T=Math.max(M,y,C),P=Math.min(M,y,C);T>.9&&P<.1&&(M<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),C<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,M){let y=S*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let S=new I,M=new I,y=new I,C=new I,T=new rt,P=new rt,D=new rt;for(let w=0,b=0;w<r.length;w+=9,b+=6){S.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),T.set(a[b+0],a[b+1]),P.set(a[b+2],a[b+3]),D.set(a[b+4],a[b+5]),C.copy(S).add(M).add(y).divideScalar(3);let R=g(C);x(T,b+0,S,R),x(P,b+2,M,R),x(D,b+4,y,R)}}function x(S,M,y,C){C<0&&S.x===1&&(a[M]=S.x-1),y.x===0&&y.z===0&&(a[M]=C/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var ii=class extends ua{constructor(t){super(t),this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ua().fromJSON(i))}return this}},rx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=cd(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(n&&(r=hx(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let p=e;p<i;p+=e)d=s[p],u=s[p+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Js(r,a,e,o,l,f,0),a}};function cd(s,t,e,n,i){let r,a;if(i===bx(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Lh(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Lh(r,s[r],s[r+1],a);return a&&Sa(a,a.next)&&(Qs(a),a=a.next),a}function Ti(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Sa(e,e.next)||ve(e.prev,e,e.next)===0)){if(Qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Js(s,t,e,n,i,r,a){if(!s)return;!a&&r&&mx(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?ox(s,n,i,r):ax(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Qs(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=lx(Ti(s),t,e),Js(s,t,e,n,i,r,2)):a===2&&cx(s,t,e,n,i,r):Js(Ti(s),t,e,n,i,r,1);break}}}function ax(s){let t=s.prev,e=s,n=s.next;if(ve(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&es(i,o,r,l,a,c,p.x,p.y)&&ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ox(s,t,e,n){let i=s.prev,r=s,a=s.next;if(ve(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,p=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,m=Rl(f,p,t,e,n),S=Rl(x,g,t,e,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=S;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&es(o,h,l,d,c,u,M.x,M.y)&&ve(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&es(o,h,l,d,c,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&es(o,h,l,d,c,u,M.x,M.y)&&ve(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&es(o,h,l,d,c,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lx(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Sa(i,r)&&hd(i,n,n.next,r)&&Ks(i,r)&&Ks(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Qs(n),Qs(n.next),n=s=r),n=n.next}while(n!==s);return Ti(n)}function cx(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_x(a,o)){let l=dd(a,o);a=Ti(a,a.next),l=Ti(l,l.next),Js(a,t,e,n,i,r,0),Js(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function hx(s,t,e,n){let i=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=cd(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(xx(c));for(i.sort(dx),r=0;r<i.length;r++)e=ux(i[r],e);return e}function dx(s,t){return s.x-t.x}function ux(s,t){let e=fx(s,t);if(!e)return t;let n=dd(e,s);return Ti(n,n.next),Ti(e,e.next)}function fx(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,l=i.x,c=i.y,h=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&es(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Ks(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&px(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function px(s,t){return ve(s.prev,s,t.prev)<0&&ve(t.next,s,s.next)<0}function mx(s,t,e,n){let i=s;do i.z===0&&(i.z=Rl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gx(i)}function gx(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Rl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function xx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function es(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function _x(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!yx(s,t)&&(Ks(s,t)&&Ks(t,s)&&vx(s,t)&&(ve(s.prev,s,t.prev)||ve(s,t.prev,t))||Sa(s,t)&&ve(s.prev,s,s.next)>0&&ve(t.prev,t,t.next)>0)}function ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Sa(s,t){return s.x===t.x&&s.y===t.y}function hd(s,t,e,n){let i=Or(ve(s,t,e)),r=Or(ve(s,t,n)),a=Or(ve(e,n,s)),o=Or(ve(e,n,t));return!!(i!==r&&a!==o||i===0&&Fr(s,e,t)||r===0&&Fr(s,n,t)||a===0&&Fr(e,s,n)||o===0&&Fr(e,t,n))}function Fr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Or(s){return s>0?1:s<0?-1:0}function yx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ks(s,t){return ve(s.prev,s,s.next)<0?ve(s,t,s.next)>=0&&ve(s,s.prev,t)>=0:ve(s,t,s.prev)<0||ve(s,s.next,t)<0}function vx(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function dd(s,t){let e=new Cl(s.i,s.x,s.y),n=new Cl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lh(s,t,e,n){let i=new Cl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Cl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bx(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Gs=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Dh(t),Nh(n,t);let a=t.length;e.forEach(Dh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Nh(n,e[l]);let o=rx.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Dh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Nh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var si=class s extends ze{constructor(t=new ii([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new re(i,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Mx,M,y=!1,C,T,P,D;m&&(M=m.getSpacedPoints(h),y=!0,u=!1,C=m.computeFrenetFrames(h,!1),T=new I,P=new I,D=new I),u||(g=0,f=0,p=0,x=0);let w=o.extractPoints(c),b=w.shape,R=w.holes;if(!Gs.isClockWise(b)){b=b.reverse();for(let st=0,dt=R.length;st<dt;st++){let L=R[st];Gs.isClockWise(L)&&(R[st]=L.reverse())}}let G=Gs.triangulateShape(b,R),W=b;for(let st=0,dt=R.length;st<dt;st++){let L=R[st];b=b.concat(L)}function it(st,dt,L){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(dt,L)}let J=b.length,ht=G.length;function j(st,dt,L){let Rt,at,St,pt=st.x-dt.x,F=st.y-dt.y,k=L.x-st.x,v=L.y-st.y,_=pt*pt+F*F,A=pt*v-F*k;if(Math.abs(A)>Number.EPSILON){let N=Math.sqrt(_),U=Math.sqrt(k*k+v*v),H=dt.x-F/N,tt=dt.y+pt/N,Q=L.x-v/U,nt=L.y+k/U,_t=((Q-H)*v-(nt-tt)*k)/(pt*v-F*k);Rt=H+pt*_t-st.x,at=tt+F*_t-st.y;let K=Rt*Rt+at*at;if(K<=2)return new rt(Rt,at);St=Math.sqrt(K/2)}else{let N=!1;pt>Number.EPSILON?k>Number.EPSILON&&(N=!0):pt<-Number.EPSILON?k<-Number.EPSILON&&(N=!0):Math.sign(F)===Math.sign(v)&&(N=!0),N?(Rt=-F,at=pt,St=Math.sqrt(_)):(Rt=pt,at=F,St=Math.sqrt(_/2))}return new rt(Rt/St,at/St)}let gt=[];for(let st=0,dt=W.length,L=dt-1,Rt=st+1;st<dt;st++,L++,Rt++)L===dt&&(L=0),Rt===dt&&(Rt=0),gt[st]=j(W[st],W[L],W[Rt]);let bt=[],Tt,Ht=gt.concat();for(let st=0,dt=R.length;st<dt;st++){let L=R[st];Tt=[];for(let Rt=0,at=L.length,St=at-1,pt=Rt+1;Rt<at;Rt++,St++,pt++)St===at&&(St=0),pt===at&&(pt=0),Tt[Rt]=j(L[Rt],L[St],L[pt]);bt.push(Tt),Ht=Ht.concat(Tt)}for(let st=0;st<g;st++){let dt=st/g,L=f*Math.cos(dt*Math.PI/2),Rt=p*Math.sin(dt*Math.PI/2)+x;for(let at=0,St=W.length;at<St;at++){let pt=it(W[at],gt[at],Rt);ct(pt.x,pt.y,-L)}for(let at=0,St=R.length;at<St;at++){let pt=R[at];Tt=bt[at];for(let F=0,k=pt.length;F<k;F++){let v=it(pt[F],Tt[F],Rt);ct(v.x,v.y,-L)}}}let te=p+x;for(let st=0;st<J;st++){let dt=u?it(b[st],Ht[st],te):b[st];y?(P.copy(C.normals[0]).multiplyScalar(dt.x),T.copy(C.binormals[0]).multiplyScalar(dt.y),D.copy(M[0]).add(P).add(T),ct(D.x,D.y,D.z)):ct(dt.x,dt.y,0)}for(let st=1;st<=h;st++)for(let dt=0;dt<J;dt++){let L=u?it(b[dt],Ht[dt],te):b[dt];y?(P.copy(C.normals[st]).multiplyScalar(L.x),T.copy(C.binormals[st]).multiplyScalar(L.y),D.copy(M[st]).add(P).add(T),ct(D.x,D.y,D.z)):ct(L.x,L.y,d/h*st)}for(let st=g-1;st>=0;st--){let dt=st/g,L=f*Math.cos(dt*Math.PI/2),Rt=p*Math.sin(dt*Math.PI/2)+x;for(let at=0,St=W.length;at<St;at++){let pt=it(W[at],gt[at],Rt);ct(pt.x,pt.y,d+L)}for(let at=0,St=R.length;at<St;at++){let pt=R[at];Tt=bt[at];for(let F=0,k=pt.length;F<k;F++){let v=it(pt[F],Tt[F],Rt);y?ct(v.x,v.y+M[h-1].y,M[h-1].x+L):ct(v.x,v.y,d+L)}}}V(),ut();function V(){let st=i.length/3;if(u){let dt=0,L=J*dt;for(let Rt=0;Rt<ht;Rt++){let at=G[Rt];Ut(at[2]+L,at[1]+L,at[0]+L)}dt=h+g*2,L=J*dt;for(let Rt=0;Rt<ht;Rt++){let at=G[Rt];Ut(at[0]+L,at[1]+L,at[2]+L)}}else{for(let dt=0;dt<ht;dt++){let L=G[dt];Ut(L[2],L[1],L[0])}for(let dt=0;dt<ht;dt++){let L=G[dt];Ut(L[0]+J*h,L[1]+J*h,L[2]+J*h)}}n.addGroup(st,i.length/3-st,0)}function ut(){let st=i.length/3,dt=0;At(W,dt),dt+=W.length;for(let L=0,Rt=R.length;L<Rt;L++){let at=R[L];At(at,dt),dt+=at.length}n.addGroup(st,i.length/3-st,1)}function At(st,dt){let L=st.length;for(;--L>=0;){let Rt=L,at=L-1;at<0&&(at=st.length-1);for(let St=0,pt=h+g*2;St<pt;St++){let F=J*St,k=J*(St+1),v=dt+Rt+F,_=dt+at+F,A=dt+at+k,N=dt+Rt+k;zt(v,_,A,N)}}}function ct(st,dt,L){l.push(st),l.push(dt),l.push(L)}function Ut(st,dt,L){Ft(st),Ft(dt),Ft(L);let Rt=i.length/3,at=S.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);Zt(at[0]),Zt(at[1]),Zt(at[2])}function zt(st,dt,L,Rt){Ft(st),Ft(dt),Ft(Rt),Ft(dt),Ft(L),Ft(Rt);let at=i.length/3,St=S.generateSideWallUV(n,i,at-6,at-3,at-2,at-1);Zt(St[0]),Zt(St[1]),Zt(St[3]),Zt(St[1]),Zt(St[2]),Zt(St[3])}function Ft(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function Zt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new da[i.type]().fromJSON(i)),new s(n,t.options)}},Mx={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-p),new rt(x,1-m)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-p),new rt(g,1-m)]}};function wx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ma=class s extends Al{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Qe=class s extends ze{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let S=[],M=m/n,y=0;m===0&&a===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let T=C/e;d.x=-t*Math.cos(i+T*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(i+T*r)*Math.sin(a+M*o),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+y,1-M),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){let M=h[m][S+1],y=h[m][S],C=h[m+1][S],T=h[m+1][S+1];(m!==0||a>0)&&f.push(M,y,T),(m!==n-1||l<Math.PI)&&f.push(y,C,T)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ai=class s extends ze{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,S=(i+1)*f+p;a.push(x,g,S),a.push(g,m,S)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Bn=class s extends ze{constructor(t=new ps(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new rt,h=new I,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function x(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),S(),m()}function g(M){h=t.getPointAt(M/e,h);let y=a.normals[M],C=a.binormals[M];for(let T=0;T<=i;T++){let P=T/i*Math.PI*2,D=Math.sin(P),w=-Math.cos(P);l.x=w*y.x+D*C.x,l.y=w*y.y+D*C.y,l.z=w*y.z+D*C.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let C=(i+1)*(M-1)+(y-1),T=(i+1)*M+(y-1),P=(i+1)*M+y,D=(i+1)*(M-1)+y;p.push(C,T,D),p.push(T,P,D)}}function S(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new da[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var xe=class extends ei{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function zr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Sx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ms=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pl=class extends ms{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,o=2*e-n;break;case kc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:a=t,l=2*n-e;break;case kc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,S=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+S*a[c+C]+M*a[l+C]+y*a[d+C];return r}},Il=class extends ms{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ll=class extends ms{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Sx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ba,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=sl;var Ri=class extends fn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Xr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends fn{};Dl.prototype.ValueTypeName="color";var Nl=class extends fn{};Nl.prototype.ValueTypeName="number";var kl=class extends ms{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ga=class extends fn{InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends fn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Xr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends fn{};Ul.prototype.ValueTypeName="vector";var Fl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},Ex=new Fl,Ol=class{constructor(t){this.manager=t!==void 0?t:Ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xa=class extends tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_o=new ge,kh=new I,Uh=new I,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fh=new ge,ks=new I,yo=new I,zl=class extends _a{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(ks),yo.copy(n.position),yo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yo),n.updateMatrixWorld(),i.makeTranslation(-ks.x,-ks.y,-ks.z),Fh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh)}},ri=class extends tr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Bl=class extends _a{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Bl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tc="\\[\\]\\.:\\/",Tx=new RegExp("["+tc+"]","g"),ec="[^"+tc+"]",Ax="[^"+tc.replace("\\.","")+"]",Rx=/((?:WC+[\/:])*)/.source.replace("WC",ec),Cx=/(WCOD+)?/.source.replace("WCOD",Ax),Px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),Lx=new RegExp("^"+Rx+Cx+Px+Ix+"$"),Dx=["material","materials","bones","map"],Hl=class{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tx,"")}static parseTrackName(t){let e=Lx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Hl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p_=new Float32Array(1);var er=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var va=class extends On{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vl);var ud={type:"change"},sc={type:"start"},pd={type:"end"},Ea=new qs,fd=new on,Nx=Math.cos(70*Qh.DEG2RAD),Ae=new I,He=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ic=1e-6,Ta=class extends va{constructor(t,e=null){super(t,e),this.state=le.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new dn,this._lastTargetPosition=new I,this._quat=new dn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new er,this._sphericalDelta=new er,this._scale=1,this._panOffset=new I,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new I,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ux.bind(this),this._onPointerDown=kx.bind(this),this._onPointerUp=Fx.bind(this),this._onContextMenu=$x.bind(this),this._onMouseWheel=Bx.bind(this),this._onKeyDown=Hx.bind(this),this._onTouchStart=Vx.bind(this),this._onTouchMove=Gx.bind(this),this._onMouseDown=Ox.bind(this),this._onMouseMove=zx.bind(this),this._interceptControlDown=Wx.bind(this),this._interceptControlUp=Xx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ud),this.update(),this.state=le.NONE}update(t=null){let e=this.object.position;Ae.copy(e).sub(this.target),Ae.applyQuaternion(this._quat),this._spherical.setFromVector3(Ae),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=He:n>Math.PI&&(n-=He),i<-Math.PI?i+=He:i>Math.PI&&(i-=He),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ae.setFromSpherical(this._spherical),Ae.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ae),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ae.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ea.origin.copy(this.object.position),Ea.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ea.direction))<Nx?this.object.lookAt(this.target):(fd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ea.intersectPlane(fd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ic||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ic||this._lastTargetPosition.distanceToSquared(this.target)>ic?(this.dispatchEvent(ud),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?He/60*this.autoRotateSpeed*t:He/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ae.setFromMatrixColumn(e,0),Ae.multiplyScalar(-t),this._panOffset.add(Ae)}_panUp(t,e){this.screenSpacePanning===!0?Ae.setFromMatrixColumn(e,1):(Ae.setFromMatrixColumn(e,0),Ae.crossVectors(this.object.up,Ae)),Ae.multiplyScalar(t),this._panOffset.add(Ae)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Ae.copy(i).sub(this.target);let r=Ae.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(He*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-He*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(He*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-He*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function kx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Ux(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Fx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pd),this.state=le.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ox(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=le.DOLLY;break;case Pi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=le.ROTATE}break;case Pi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(sc)}function zx(s){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Bx(s){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(s.preventDefault(),this.dispatchEvent(sc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(pd))}function Hx(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Vx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=le.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=le.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(sc)}function Gx(s){switch(this._trackPointer(s),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=le.NONE}}function $x(s){this.enabled!==!1&&s.preventDefault()}function Wx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Xx(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Aa=class extends fs{constructor(){super();let t=new Ze;t.deleteAttribute("uv");let e=new xe({side:De}),n=new xe,i=new ri(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new wt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new wt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new wt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new wt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new wt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new wt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new wt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new wt(t,_s(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let f=new wt(t,_s(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new wt(t,_s(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let x=new wt(t,_s(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new wt(t,_s(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new wt(t,_s(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function _s(s){let t=new Mn;return t.color.setScalar(s),t}var ir=new I;function tn(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;ir.copy(t),ir[n]=0,ir.normalize();let c=.5*a/(a+o),h=1-ir.angleTo(s)/l;return Math.sign(ir[e])===1?h*c:o/(a+o)+c+c*(1-h)}var ai=class extends Ze{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,p=new I,x=.5/i;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/f)){case 0:p.set(1,0,0),u[m+0]=tn(p,l,"z","y",r,n),u[m+1]=1-tn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),u[m+0]=1-tn(p,l,"z","y",r,n),u[m+1]=1-tn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),u[m+0]=1-tn(p,l,"x","z",r,t),u[m+1]=tn(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),u[m+0]=1-tn(p,l,"x","z",r,t),u[m+1]=1-tn(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),u[m+0]=1-tn(p,l,"x","y",r,t),u[m+1]=1-tn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),u[m+0]=tn(p,l,"x","y",r,t),u[m+1]=1-tn(p,l,"y","x",r,e);break}}};var pe=(s,t={})=>new xe(Object.assign({color:s,roughness:.8},t));function gd(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}function md(s,t){let e=document.createElement("canvas");e.width=256,e.height=256;let n=e.getContext("2d"),i=gd(21);for(let a=0;a<8;a++){let o=.9+i()*.18;n.fillStyle=`rgb(${205*o|0},${160*o|0},${112*o|0})`,n.fillRect(0,a*32,256,32);for(let l=0;l<6;l++){n.strokeStyle=`rgba(120,78,40,${.05+i()*.08})`,n.beginPath();let c=a*32+i()*32;n.moveTo(0,c),n.bezierCurveTo(80,c+3,170,c-3,256,c+1),n.stroke()}n.fillStyle="rgba(80,50,25,.45)",n.fillRect(0,a*32,256,1.5),n.fillRect(i()*256|0,a*32,1.5,32)}let r=new ke(e);return r.colorSpace=fe,r.wrapS=r.wrapT=qe,r.repeat.set(s,t),r.anisotropy=4,r}function xd(s,t){let e=new Me;s.add(e);let n={},i=(f,p,x,g,m,S,M,y=e,C=!0)=>{let T=new wt(new Ze(f,p,x),M);return T.position.set(g,m,S),T.castShadow=C,T.receiveShadow=!0,y.add(T),T},r=(f,p,x,g,m,S,M,y,C=e)=>{let T=new wt(new ai(f,p,x,3,g),y);return T.position.set(m,S,M),T.castShadow=T.receiveShadow=!0,C.add(T),T},a=(f,p,x,g,m,S,M,y=e)=>{let C=new wt(new un(f,p,x,20),M);return C.position.set(g,m,S),C.castShadow=!0,C.receiveShadow=!0,y.add(C),C},o=f=>{let p=new xe({color:16181974,roughness:.7,emissive:16761466,emissiveIntensity:.2});return(n[f]=n[f]||[]).push(p),p},l={oak:pe(16777215,{map:md(3,3),roughness:.7}),oakK:pe(16777215,{map:md(2,4),roughness:.7}),plaster:pe(15392717,{roughness:.95}),panel:pe(13145186,{roughness:.8}),wood:pe(11565642,{roughness:.7}),woodD:pe(8016434,{roughness:.7}),linen:pe(15722975,{roughness:1}),linen2:pe(14274496,{roughness:1}),throw:pe(12166540,{roughness:1}),cream:pe(15656406,{roughness:1}),rug:pe(14208445,{roughness:1}),stone:pe(15197148,{roughness:.4}),black:pe(1908256,{roughness:.5,metalness:.3}),steel:pe(12172480,{metalness:.7,roughness:.3}),white:pe(15987439,{roughness:.5}),tile:pe(14672868,{roughness:.35}),glass:new xe({color:13624042,transparent:!0,opacity:.25,roughness:.05,depthWrite:!1}),leaf:pe(6261322,{roughness:.9,flatShading:!0}),pot:pe(13220258,{roughness:.9}),screen:pe(2106929,{emissive:7180223,emissiveIntensity:.35}),book:[pe(9067068),pe(4151915),pe(12094026),pe(7031386),pe(14207925)]},c=2.75,h=(f,p,x,g=1)=>{a(.16*g,.12*g,.3*g,f,p+.15*g,x,l.pot);for(let m=0;m<5;m++){let S=new wt(new ma(.16*g,0),l.leaf);S.position.set(f+Math.cos(m*1.3)*.12*g,p+(.4+m%3*.12)*g,x+Math.sin(m*1.3)*.12*g),S.castShadow=!0,e.add(S)}};i(5.6,.04,4,2.94,.08,2.13,l.oak,e,!1),i(1.95,.04,4.1,4.78,.08,6.36,l.oakK,e,!1),i(1.95,.04,.95,4.78,.08,9.05,l.tile,e,!1),i(4.9,.22,t,2.45,c-.11,t/2,l.woodD),i(.98,.22,3.15,5.39,c-.11,1.575,l.woodD),i(4.8,.03,4,2.45,c+.015,2.13,l.oak,e,!1),i(.9,.03,3,5.39,c+.015,1.55,l.oak,e,!1),i(.03,2.6,4,5.73,1.4,2.13,l.plaster),i(.03,2.4,4,5.73,1.3,6.36,l.plaster),i(.1,2.6,2.43,4.92,1.4,1.22,l.plaster),i(.96,2.6,.1,5.4,1.4,2.43,l.plaster),i(2.2,2.45,.1,4.78,1.3,8.5,l.plaster);let d=f=>new ii(f.map(p=>new rt(p[0],p[1])));{let f=d([[0,0],[t,0],[t,1.05],[0,1.05]]),p=new wt(new si(f,{depth:.1,bevelEnabled:!1}),l.plaster);p.rotation.y=-Math.PI/2,p.position.set(2.3,c,0),p.castShadow=p.receiveShadow=!0,e.add(p)}{let f=d([[2.35,0],[5.88,0],[5.88,.45],[2.94,3.6],[2.35,3]]),p=new wt(new si(f,{depth:.1,bevelEnabled:!1}),l.panel);p.position.set(0,c,3.1),p.castShadow=p.receiveShadow=!0,e.add(p)}i(.16,.04,t,2.25,c+1.07,t/2,l.wood);{let f=Math.atan2(3.65,3.29),p=Math.hypot(3.4,2.94),x=new Me;x.position.set(4.41,c+.45+3.4/2-.12,t/2),x.rotation.z=-f,e.add(x),i(p,.03,t-.3,0,0,0,l.panel,x);for(let g=0;g<6;g++)i(p,.08,.06,0,-.04,-t/2+.4+g*.7,l.wood,x)}for(let f=0;f<10;f++)i(.9,.05,.28,5.35,.27*(f+1),2.75+f*.15,l.wood),i(.9,.27*(f+1),.03,5.35,.135*(f+1),2.62+f*.15,l.woodD,e,!1);{let f=Math.hypot(1.5,2.7),p=Math.atan2(2.7,1.5),x=i(.05,.05,f,4.88,1.5+.9,3.43,l.woodD);x.rotation.x=-p}for(let f=0;f<7;f++)i(.03,.9,.03,4.88,.27*(f*1.4+1)+.45,2.75+f*.21,l.woodD,e,!1);i(.04,.9,1.1,4.88,c+.45,3.7,l.woodD);for(let f=0;f<6;f++)i(.03,.9,.03,4.88,c+.45,3.2+f*.2,l.wood,e,!1);i(2.6,.02,1.8,1.9,.11,2,l.rug,e,!1),r(2.3,.42,.9,.12,1.9,.32,2.95,l.cream),r(2.3,.5,.22,.1,1.9,.7,3.33,l.cream),r(.22,.55,.9,.1,.8,.45,2.95,l.cream),r(.22,.55,.9,.1,3,.45,2.95,l.cream),r(.4,.32,.14,.06,1.3,.72,3.15,l.linen2),r(.4,.32,.14,.06,2.5,.72,3.15,l.throw),r(1,.08,.55,.03,1.9,.42,1.9,l.wood);for(let f of[-.42,.42])for(let p of[-.2,.2])i(.05,.32,.05,1.9+f,.24,1.9+p,l.woodD,e,!1);a(.06,.05,.14,1.75,.53,1.85,l.white),a(.015,.015,1.5,.45,.85,3.2,l.black),a(.16,.22,.26,.45,1.65,3.2,o("woonkamer")),a(.16,.16,.03,.45,.11,3.2,l.black),i(.55,.6,.45,4.25,.45,.55,l.black),a(.07,.07,2,4.25,1.75,.55,l.black);{let f=new wt(new Sn(.32,.2),new xe({color:16752704,emissive:16742938,emissiveIntensity:1.8}));f.position.set(4.25,.42,.785),e.add(f)}i(.9,.06,.55,4.25,.13,.55,l.stone,e,!1),i(1.5,.42,.38,1.8,.32,.35,l.wood),i(1.1,.62,.04,1.8,.95,.25,l.screen),i(1.2,.05,.8,3.6,.76,3.55,l.wood);for(let f of[-.52,.52])for(let p of[-.33,.33])i(.05,.7,.05,3.6+f,.41,3.55+p,l.woodD,e,!1);for(let[f,p]of[[-.3,-.6],[.3,-.6],[-.3,.6],[.3,.6]])i(.42,.05,.42,3.6+f,.47,3.55+p,l.wood),i(.42,.42,.04,3.6+f,.7,3.55+p+(p>0?.19:-.19),l.wood);a(.18,.05,.16,3.6,2,3.55,o("woonkamer")),a(.005,.005,.6,3.6,2.4,3.55,l.black),h(.4,.1,.4,1.4),i(.5,.02,.8,5.4,.11,.6,l.throw,e,!1),i(.6,.05,.25,5.4,1.7,2.3,l.wood);for(let f of[-.2,0,.2])i(.04,.1,.04,5.4+f,1.62,2.25,l.black,e,!1);r(.35,.8,.2,.05,5.25,1.25,2.25,l.throw),a(.12,.12,.05,5.4,2.55,1.2,o("entree")),i(.62,.86,3,5.4,.53,5.9,l.wood),i(.66,.04,3,5.38,.98,5.9,l.stone);for(let f=0;f<5;f++)i(.02,.7,.01,5.08,.5,4.5+f*.6,l.woodD,e,!1);i(.5,.02,.55,5.35,1,5.2,l.black,e,!1),i(.4,.05,.5,5.4,.99,6.6,l.steel,e,!1),i(.25,.4,.5,5.6,1.9,5.2,l.steel);for(let f of[1.45,1.8])i(.28,.03,1.4,5.58,f,6.4,l.wood);for(let f=0;f<6;f++)a(.05,.05,.12,5.58,1.53,5.9+f*.2,f%2?l.white:l.pot);i(.7,1.85,.65,5.45,1.03,7.75,l.steel),i(.6,.85,.6,4.05,.53,8.1,l.white),i(.6,.85,.6,4.05,1.4,8.1,l.white),a(.18,.18,.02,4.05,.55,7.79,l.glass).rotation.x=Math.PI/2,a(.18,.18,.02,4.05,1.42,7.79,l.glass).rotation.x=Math.PI/2,a(.35,.35,.04,4.3,.76,5.6,l.wood),a(.04,.04,.7,4.3,.42,5.6,l.woodD);for(let f of[-.45,.45])a(.16,.16,.45,4.2,.32,5.6+f,l.wood);for(let f of[5.3,6.6])a(.13,.05,.14,4.9,2.05,f,o("keuken")),a(.005,.005,.35,4.9,2.3,f,l.black);h(3.95,.1,4.55,1),i(.85,.05,.9,5.4,.12,9.05,l.tile,e,!1),i(.02,2,.9,4.97,1.1,9.05,l.glass,e,!1),i(.85,2,.02,5.4,1.1,8.6,l.glass,e,!1),a(.1,.1,.02,5.7,2,9.05,l.steel),a(.01,.01,.6,5.78,1.7,9.05,l.steel),r(.38,.4,.55,.1,4.2,.3,9.25,l.white),i(.38,.35,.15,4.2,.6,9.5,l.white),i(.6,.45,.4,4.6,.6,9.4,l.wood),i(.6,.04,.42,4.6,.84,9.4,l.white),i(.5,.6,.02,4.6,1.45,9.55,pe(11978447,{metalness:.8,roughness:.1})),a(.1,.1,.04,4.6,2.3,9.05,o("badkamer"));let u=c+.03;i(1.9,.02,2.3,4.6,u+.01,1.55,l.rug,e,!1),r(1.7,.3,2.05,.06,4.75,u+.2,1.55,l.wood),r(1.6,.22,1.95,.1,4.75,u+.45,1.55,l.linen),r(1.62,.06,.9,.04,4.45,u+.58,1.55,l.throw);for(let f of[-.4,.4])r(.45,.16,.6,.07,5.35,u+.62,1.55+f,l.linen2);i(.12,.7,1.9,5.68,u+.5,1.55,l.panel);for(let f of[-1.25,1.25])i(.4,.45,.4,5.45,u+.23,1.55+f,l.wood),a(.04,.06,.15,5.45,u+.53,1.55+f,l.white),a(.12,.15,.17,5.45,u+.68,1.55+f,o("slaapkamer"));i(.55,1.9,1.2,2.72,u+.95,.7,l.wood),i(.01,1.8,.01,2.99,u+.95,.7,l.woodD,e,!1),h(3,u,2.75,1),i(.7,.04,1.6,1.85,u+.74,2.1,l.wood);for(let f of[-.75,.75])i(.65,.72,.04,1.85,u+.37,2.1+f,l.woodD);i(.06,.4,.65,2.05,u+1,2.1,l.screen),i(.15,.03,.2,2,u+.77,2.1,l.black),i(.25,.02,.4,1.7,u+.77,2.1,l.black,e,!1),r(.5,.08,.5,.04,1.3,u+.48,2.1,l.black),r(.08,.55,.45,.04,1.05,u+.8,2.1,l.black),a(.03,.03,.42,1.3,u+.22,2.1,l.steel),a(.1,.12,.12,1.9,u+.85,2.75,o("kantoor")),i(1.6,1.6,.32,1.25,u+.8,.3,l.wood);{let f=gd(9);for(let p=0;p<4;p++){let x=.55;for(;x<1.9;){let g=.04+f()*.05,m=.22+f()*.12;i(g,m,.22,x,u+.12+p*.38+m/2,.34,l.book[f()*5|0],e,!1),x+=g+.01}}}return i(1.4,.02,1.2,1.4,u+.01,2.1,l.rug,e,!1),h(2.75,u,3.9,.9),a(.1,.1,.04,3,c+2.35,3.7,o("overloop")),e.visible=!1,{group:e,lamps:n}}var lt=(s,t={})=>new xe(Object.assign({color:s,roughness:.85},t));function ys(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}function _d(s,t){let n=document.createElement("canvas");n.width=n.height=300;let i=n.getContext("2d"),r=i.createImageData(300,300),a=ys(17);for(let l=0;l<300;l++)for(let c=0;c<300;c++){let h=c%100/100,d=l%100/100,u=58+15*Math.sin(d*2*Math.PI)+10*h+(a()*8-4);h<.1&&(u-=26*(1-h/.1)),d<.03&&(u-=10);let f=(l*300+c)*4;r.data[f]=u,r.data[f+1]=u+1,r.data[f+2]=u+4,r.data[f+3]=255}i.putImageData(r,0,0);for(let l=0;l<70;l++)i.fillStyle=a()<.7?"rgba(196,186,70,.85)":"rgba(150,150,130,.7)",i.beginPath(),i.arc(a()*300,a()*300,1+a()*2.2,0,7),i.fill();let o=new ke(n);return o.colorSpace=fe,o.wrapS=o.wrapT=qe,o.repeat.set(s,t),o.anisotropy=4,o}function rc(s,t,e){let n=document.createElement("canvas");n.width=256,n.height=256;let i=n.getContext("2d"),r=ys(s&65535);i.fillStyle="#7a5a4a",i.fillRect(0,0,256,256);let a=16,o=52,l={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255};for(let h=0;h<256/a;h++)for(let d=-1;d<6;d++){let u=d*o+(h%2?o/2:0),f=.82+r()*.3;i.fillStyle=`rgb(${l.r*255*f|0},${l.g*255*f|0},${l.b*255*f|0})`,i.fillRect(u+1,h*a+1,o-2,a-2)}let c=new ke(n);return c.colorSpace=fe,c.wrapS=c.wrapT=qe,c.repeat.set(t,e),c.anisotropy=4,c}function qx(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256),i=ys(31);for(let a=0;a<256*256;a++){let o=236+(i()*16-8);n.data[a*4]=o,n.data[a*4+1]=o-5,n.data[a*4+2]=o-20,n.data[a*4+3]=255}e.putImageData(n,0,0);for(let a=0;a<40;a++)e.fillStyle=`rgba(${i()<.5?"255,250,235":"200,190,165"},.12)`,e.beginPath(),e.arc(i()*256,i()*256,6+i()*22,0,7),e.fill();let r=new ke(t);return r.colorSpace=fe,r.wrapS=r.wrapT=qe,r.anisotropy=4,r}function Yx(){let s=document.createElement("canvas");s.width=256,s.height=256;let t=s.getContext("2d"),e=ys(77);for(let i=0;i<256;i+=16){let r=66+e()*8;t.fillStyle=`hsl(${40+e()*15},${5+e()*5}%,${r}%)`,t.fillRect(0,i,256,16);for(let a=0;a<6;a++)t.fillStyle=`rgba(90,85,75,${.08+e()*.1})`,t.fillRect(0,i+2+e()*12,256,1);for(let a=0;a<2;a++)t.fillStyle="rgba(110,95,75,.35)",t.beginPath(),t.ellipse(e()*256,i+8,3,2,0,0,7),t.fill();t.fillStyle="rgba(60,58,52,.7)",t.fillRect(0,i+14,256,2)}let n=new ke(s);return n.colorSpace=fe,n.wrapS=n.wrapT=qe,n.anisotropy=4,n}function Y(s,t,e,n,i,r,a,o,l=!0){let c=new wt(new Ze(s,t,e),a);return c.position.set(n,i,r),c.castShadow=l,c.receiveShadow=!0,o.add(c),c}function Li(s,t,e,n,i,r,a,o=0,l=.25){return t===n?Y(Math.abs(e-s)+l,i,l,(s+e)/2,o+i/2,t,r,a):Y(l,i,Math.abs(n-t)+l,s,o+i/2,(t+n)/2,r,a)}var ac={woonkamer:{f:0,x:0,z:0,w:4.92,d:4.27},entree:{f:0,x:4.92,z:0,w:.96,d:2.43},keuken:{f:0,x:3.68,z:4.27,w:2.2,d:4.23},badkamer:{f:0,x:3.68,z:8.5,w:2.2,d:1.1},berging:{f:0,x:1.555,z:7.6,w:2,d:2},kantoor:{f:1,x:0,z:0,w:2.31,d:4.27},overloop:{f:1,x:2.39,z:3.18,w:1.15,d:1.07},slaapkamer:{f:1,x:2.39,z:0,w:3.45,d:3.12}};function yd(){let s=new Me,t=new Me;t.position.set(2.94,0,-4.8),t.scale.x=-1,s.add(t);let e=4.27,n=3.2,i=6.6,r={brick:lt(16777215,{map:rc(10113590,3,2.2)}),brick2:lt(16777215,{map:rc(8799533,2,2.2)}),render:lt(16777215,{map:qx(),roughness:.95}),yellow:lt(15917736,{roughness:.7}),roof:lt(16777215,{roughness:.92}),frame:lt(16053231),pave:lt(7168601),road:lt(2829617,{roughness:.95}),tilesG:lt(4540492,{roughness:.95}),wood:lt(8017464),slab:lt(3814704),tile:lt(16777215,{roughness:.9}),panel:new xe({color:460810,roughness:.22,metalness:.45,emissive:1845824,emissiveIntensity:0})},a={root:s,H:t,rooms:{},wins:{},panels:[],mat:r,neighbour:null,lamps:{},trees:[]},o=new Me;t.add(o),Y(9.3,.06,2.6,2.87,.03,-1.5,r.pave,o,!1);{Y(9.3,.08,.9,2.87,.04,-3.3,lt(5204792,{roughness:1}),o,!1),Y(9.3,.12,.08,2.87,.06,-2.84,lt(9276036,{roughness:.9}),o,!1);let F=[6126142,4876852,7309893,5599813].map(_=>lt(_,{roughness:1})),k=[15913323,15044528,16777215,11902184].map(_=>lt(_,{roughness:.8})),v=_=>{let A=Math.sin(_*91.7)*43758.5;return A-Math.floor(A)};for(let _=0;_<22;_++){let A=-1.55+_*.41+(v(_)-.5)*.2,N=-3.3+(v(_+40)-.5)*.45,U=.09+v(_+7)*.1,H=new wt(new Qe(U,10,7),F[_%4]);if(H.position.set(A,.08+U*.6,N),H.scale.y=.8,H.castShadow=!0,o.add(H),_%3!==1)for(let tt=0;tt<3;tt++){let Q=new wt(new Qe(.025,6,4),k[(_+tt)%4]),nt=v(_*3+tt)*6.28;Q.position.set(A+Math.cos(nt)*U*.6,.08+U*1.15,N+Math.sin(nt)*U*.6),o.add(Q)}}}Y(1.3,.05,9.6,-.65,.025,4.8,r.tilesG,o,!1),Y(4.98,.05,5.33,1.19,.025,6.93,r.tilesG,o,!1);for(let F=0;F<13;F++)Y(.02,.051,5.33,-1.1+.4*F,.025,6.93,lt(3422010),o,!1);for(let F=0;F<3;F++)Y(.02,.051,4.27,-1.1+.4*F,.025,2.13,lt(3422010),o,!1);for(let F=1;F<24;F++){let k=.27+.4*F;k>4.27?Y(4.98,.051,.02,1.19,.025,k,lt(3422010),o,!1):Y(1.3,.051,.02,-.65,.025,k,lt(3422010),o,!1)}let l=Y(.24,1.9,9.7,-1.42,.95,4.75,lt(15000026),o);{let F=lt(3103290);Y(1.2,1.85,.07,-.68,.95,-.05,F,o);let k=lt(13619924,{metalness:.7,roughness:.3});for(let v of[-.1,0])Y(.05,.2,.02,-.22,1.05,v,k,o,!1),Y(.03,.03,.14,-.22,1.1,v+(v<0?-.06:.06),k,o,!1),Y(.14,.03,.03,-.28,1.1,v+(v<0?-.12:.12),k,o,!1)}Y(2.6,1.9,.08,0,.95,9.62,lt(4020791),o),Y(9,.04,5.6,2.94,.02,12.4,lt(4942645,{roughness:1}),o,!1),Y(5.88,.05,2.8,2.94,.03,11,lt(5667132,{roughness:1}),o,!1);{let F=lt(6124608,{roughness:1}),k=lt(8018492,{roughness:1}),v=lt(7035466);[[-.6,11.2,.45],[.9,12.3,.55],[2.2,10.8,.35],[3.3,13,.6],[4.6,11.4,.45],[5.7,12.6,.5],[6.8,11,.55],[2,14.3,.6],[4.8,14.4,.7],[-.2,14,.6],[7.3,13.8,.55]].forEach(([A,N,U],H)=>{let tt=new wt(new Qe(U,14,10),H%3?F:k);tt.position.set(A,U*.75,N),tt.scale.y=.85,tt.castShadow=!0,tt.receiveShadow=!0,o.add(tt)}),[[1.2,12.9],[4,13.4],[6.2,11.2]].forEach(([A,N])=>{let U=Y(.12,3.2,.12,A,1.6,N,v.clone(),o),H=new wt(new Qe(.8,14,10),lt(5599290,{roughness:1}));H.position.set(A,3.4,N),o.add(H),a.trees.push({crown:H,trunk:U})})}{let F=lt(9077108,{roughness:1}),k=lt(7300956,{roughness:1}),v=1.9,_=5.35;for(let N=0;N<5;N++)Y(.135,.05,1.8,v-.3+N*.15,.75,_,N%2?k:F,o);for(let N of[-.6,.6])Y(.27,.05,1.8,v+N,.45,_,F,o),Y(.02,.051,1.8,v+N,.45,_,k,o,!1);for(let N of[-.6,.6]){Y(1.5,.07,.08,v,.4,_+N,k,o);for(let U of[-1,1]){let H=Y(.08,.86,.06,v+U*.33,.38,_+N,k,o);H.rotation.z=U*.52}}let A=new wt(new Qe(.1,14,10),lt(15238698,{roughness:.6}));A.scale.set(.85,.8,1.2),A.position.set(v-.05,.855,_-.2),A.castShadow=!0,o.add(A)}{let F=lt(2500908,{roughness:.6});[[8.06,14178346],[8.67,2961460],[9.28,5212750]].forEach(([k,v],_)=>{if(Y(.68,.98,.58,1.19,.49,k,F,o),Y(.74,.07,.61,1.2,1,k,lt(v,{roughness:.55}),o),Y(.05,.05,.5,1.5,.93,k,F,o,!1),_===2&&Y(.005,.07,.16,.847,.72,k,lt(13120046),o,!1),_===1){let A=document.createElement("canvas");A.width=A.height=64;let N=A.getContext("2d");N.translate(64,0),N.scale(-1,1),N.fillStyle="#fff",N.font="bold 50px sans-serif",N.textAlign="center",N.textBaseline="middle",N.fillText("2",32,34);let U=new ke(A),H=new wt(new Sn(.16,.16),new Mn({map:U,transparent:!0}));H.rotation.set(-Math.PI/2,0,-Math.PI/2),H.position.set(1.03,1.04,k),o.add(H)}})}let c=(F,k,v)=>{let _=lt(1579291,{metalness:.4,roughness:.5}),A=new Me;A.position.set(F,0,k),A.rotation.y=v,o.add(A);for(let N of[-.52,.52]){let U=new wt(new Ai(.33,.025,6,24),_);U.position.set(0,.35,N),U.rotation.y=Math.PI/2,A.add(U)}Y(.03,.04,.9,0,.62,0,_,A),Y(.03,.5,.03,0,.55,-.2,_,A),Y(.05,.04,.25,0,.84,-.22,_,A),Y(.4,.03,.03,0,.92,.48,_,A);for(let N of[-.52,.52]){let U=new wt(new Ai(.37,.015,4,16,Math.PI*.8),_);U.position.set(0,.35,N),U.rotation.set(0,Math.PI/2,Math.PI*.1),A.add(U)}};c(-.95,8.2,0),c(-.6,8.05,0);{let F=lt(5209397,{roughness:.9,side:Oe}),k=lt(4155947,{roughness:.9,side:Oe});for(let v=0;v<16;v++){let _=v/16*Math.PI*2+v%3*.2,A=.55+v%4*.12,N=new wt(new Sn(.16,A),v%2?F:k);N.geometry.translate(0,A/2,0);let U=new Me;U.position.set(1.15,.05,7.3),U.rotation.y=_,N.rotation.x=.75+v%3*.15,U.add(N),o.add(U)}}{[[-1,6.6,.22,lt(2772874)],[-.95,7.05,.16,lt(10510910)],[-1.05,6.2,.14,lt(14209736)]].forEach(([v,_,A,N])=>{let U=new wt(new un(A,A*.8,A*1.4,14),N);U.position.set(v,A*.7,_),U.castShadow=!0,o.add(U)});let k=new wt(new Qe(.5,10,8),lt(10836012,{roughness:1}));k.position.set(-.85,1,7),k.scale.set(.8,1.2,.8),k.castShadow=!0,o.add(k)}let h=new xe({color:16773840,emissive:16761707,emissiveIntensity:0});{let F=[-.05,2.5,4.4],k=[[3.4,2.3,7.55],[1.52,2.3,7.56]];for(let v of k){let _=new I(...F),A=new I(...v),N=new ps(_,_.clone().lerp(A,.5).add(new I(0,-.3,0)),A);o.add(new wt(new Bn(N,16,.008,4,!1),lt(1118481)));for(let U=1;U<6;U++){let H=N.getPoint(U/6),tt=new wt(new Qe(.045,8,6),h);tt.position.copy(H).add(new I(0,-.06,0)),o.add(tt)}}}let d=new ri(16761707,0,7,1.6);d.position.set(1.6,2,6.7),t.add(d),a.lamps.tuin={mat:h,light:d,base:5};let u=new xe({color:9147546,roughness:.2,metalness:.2,emissive:16761707,emissiveIntensity:0});{let _=lt(1447962,{roughness:.45,metalness:.5});Y(.13,.17,.13,4.53,1.98,-.32,u,t,!1);for(let U of[-.07,.07])for(let H of[-.07,.07])Y(.015,.19,.015,4.53+U,1.98,-.32+H,_,t,!1);Y(.16,.03,.16,4.53,1.98-.1,-.32,_,t,!1);let A=new wt(new pa(.13,.09,4),_);A.rotation.y=Math.PI/4,A.position.set(4.53,1.98+.14,-.32),A.castShadow=!0,t.add(A),Y(.03,.03,.03,4.53,1.98+.2,-.32,_,t,!1);let N=new wt(new Ai(.1,.012,6,18,Math.PI*1.3),_);N.rotation.y=Math.PI/2,N.rotation.x=.2,N.position.set(4.53,1.98+.2,-.32+.09),t.add(N),Y(.05,.12,.03,4.53,1.98+.12,-.14,_,t,!1)}let f=new ri(16761707,0,5,1.6);f.position.set(4.6,1.9,-.9),t.add(f),a.lamps.voordeur={mat:u,light:f,base:4};{let k=document.createElement("canvas");k.width=256,k.height=Math.round(256*1.2);let v=k.getContext("2d"),_=k.height;v.translate(256,0),v.scale(-1,1),v.fillStyle="#2b2f5c",v.fillRect(0,0,256,_),v.fillStyle="#e9b93a",v.fillRect(8,8,240,_-16);let A=42;v.fillStyle="#d98a2b";for(let Q=0;Q<8;Q++){let nt=(Q+.5)/8;for(let[_t,K]of[[8+nt*240,8+A/2],[8+nt*240,_-8-A/2],[8+A/2,8+nt*(_-16)],[248-A/2,8+nt*(_-16)]])v.beginPath(),v.arc(_t,K,7,0,7),v.fill()}v.fillStyle="#2f4fa8";for(let Q=0;Q<8;Q++){let nt=Q/8;for(let[_t,K]of[[8+nt*240,8+A/2],[8+nt*240,_-8-A/2],[8+A/2,8+nt*(_-16)],[248-A/2,8+nt*(_-16)]])v.beginPath(),v.arc(_t,K,5,0,7),v.fill()}v.fillStyle="#4caf6a";for(let[Q,nt]of[[8+A/2,8+A/2],[248-A/2,8+A/2],[8+A/2,_-8-A/2],[248-A/2,_-8-A/2]])v.beginPath(),v.arc(Q,nt,10,0,7),v.fill();v.fillStyle="#2b2f5c",v.fillRect(8+A,8+A,240-2*A,_-16-2*A),v.fillStyle="#fbfaf5",v.fillRect(12+A,12+A,232-2*A,_-24-2*A),v.font='bold italic 150px Georgia, "Times New Roman", serif',v.textAlign="center",v.textBaseline="middle",v.lineWidth=6,v.strokeStyle="#6f86c9",v.strokeText("2",256/2,_/2+6),v.fillStyle="#1c2552",v.fillText("2",256/2,_/2+6);let N=new ke(k);N.colorSpace=fe,N.anisotropy=4;let U=lt(15317306,{roughness:.3}),H=new xe({map:N,roughness:.22,metalness:.05});Y(.15,.18,.015,4.8,1.68,-.133,U,t);let tt=new wt(new Sn(.15,.18),H);tt.rotation.y=Math.PI,tt.position.set(4.8,1.68,-.1415),t.add(tt)}{let F=lt(1316118,{roughness:.4,metalness:.3}),k=new wt(new un(.065,.065,.05,24),F);k.rotation.x=Math.PI/2,k.position.set(4.63,1.28,-.15),k.castShadow=!0,t.add(k),Y(.03,.05,.004,4.63,1.28,-.177,lt(7041141,{metalness:.6,roughness:.3}),t,!1),Y(.055,.1,.03,5.86,1.45,-.225,F,t,!1),Y(.02,.02,.004,5.86,1.43,-.242,lt(10133670),t,!1)}let p=new Me;t.add(p),Y(5.88,.12,4.27,2.94,0,2.13,r.slab,p,!1),Y(2.2,.12,5.33,4.78,0,6.93,r.slab,p,!1),Li(0,0,5.88,0,n,r.brick,p);let x=Li(.125,e,3.68,e,n,r.render,p,0,.27);Y(3.805,.4,.29,1.9025,.2,e,lt(3882304,{roughness:.9}),p);let g=Li(0,0,0,e,n,r.brick,p);Li(5.88,0,5.88,e,n,r.brick2,p);let m=Li(3.68,e,3.68,9.6,2.5,r.render,p);Li(5.88,e,5.88,9.6,3.2,r.brick2,p);let S=Li(3.68,9.6,5.63,9.6,2.5,r.render,p),M=Y(2.7,.12,5.6,4.7,2.88,6.93,r.tile,p);M.rotation.z=.29;let y=Y(.13,.12,5.6,3.42,2.5,6.93,lt(14080214,{roughness:.5}),p,!1),C=[];{let F=Math.tan(.29),k=U=>2.817+(U-4.7)*F-.01,v=U=>2.943+(U-4.7)*F,_=(U,H,tt)=>{let Q=new wt(new si(new ii(U.map(([nt,_t])=>new rt(nt,_t))),{depth:tt,bevelEnabled:!1}),r.render);Q.position.z=H-tt/2,Q.castShadow=Q.receiveShadow=!0,p.add(Q),C.push(Q)},A=3.68+(2.5-k(3.68))/F;_([[A,2.5],[5.755,2.5],[5.755,k(5.755)]],9.6,.25);let N=4.7+(n-2.943)/F;_([[3.805,v(3.805)-.02],[N,n],[3.805,n]],e,.27)}{let F=Yx(),k=(Jt,be)=>{let Yt=F.clone();return Yt.needsUpdate=!0,Yt.repeat.set(Jt/1.2,be/1.2),lt(16777215,{map:Yt,roughness:1})},v=1.555,_=3.555,A=7.6,N=9.6,U=2.3,H=(v+_)/2,tt=(A+N)/2,Q=Y(_-v,U,N-A,H,U/2,tt,k(2,U),p),nt=lt(9209725,{roughness:1});Y(.06,U,.06,v,U/2,A,nt,p,!1);let _t=.08;Y(_-v+2*_t,.16,N-A+2*_t,H,U+.08,tt,k(2.2,.16),p),Y(_-v+2*_t+.02,.03,N-A+2*_t+.02,H,U+.175,tt,lt(1710877,{roughness:.85}),p),Y(_-v+2*_t+.04,.025,.04,H,U+.18,A-_t-.01,lt(12172994,{metalness:.5,roughness:.4}),p,!1),Y(.04,.025,N-A+2*_t+.04,v-_t-.01,U+.18,tt,lt(12172994,{metalness:.5,roughness:.4}),p,!1);let K=lt(1447704,{roughness:.6});Y(.8,2,.05,3.05,1,A-.02,lt(1315860),p,!1),Y(.04,.12,.04,2.73,1,A-.06,lt(10133154,{metalness:.7}),p,!1);let ot=lt(11901554,{roughness:1}),Ct=2.05,Ot=1.6,Et=A-.03,qt=new wt(new Ai(.16,.025,6,24),ot);qt.position.set(Ct,Ot,Et),p.add(qt);let Vt=new wt(new fa(.14,24),lt(10466240,{metalness:.8,roughness:.1}));Vt.position.set(Ct,Ot,Et-.005),Vt.rotation.y=Math.PI,p.add(Vt);for(let Jt=0;Jt<28;Jt++){let be=Jt/28*Math.PI*2,Yt=Jt%2?.14:.2,Ve=Y(.012,Yt,.012,Ct+Math.cos(be)*(.18+Yt/2),Ot+Math.sin(be)*(.18+Yt/2),Et,ot,p,!1);Ve.rotation.z=be-Math.PI/2}let jt=8.67,O=1.52,mt=1.05,Z=.62,et=v-.03;Y(.02,Z,mt,v-.005,O,jt,lt(3883336,{roughness:.2,metalness:.3}),p,!1),Y(.06,.06,mt+.12,et,O+Z/2+.03,jt,K,p,!1),Y(.06,.06,mt+.12,et,O-Z/2-.03,jt,K,p,!1),Y(.06,Z,.06,et,O,jt-mt/2-.03,K,p,!1),Y(.06,Z,.06,et,O,jt+mt/2+.03,K,p,!1);for(let Jt=1;Jt<6;Jt++)Y(.03,Z,.02,et,O,jt-mt/2+Jt*mt/6,K,p,!1);Y(.03,.02,mt,et,O,jt,K,p,!1);let vt=lt(9069638,{roughness:1});for(let Jt of[-.25,.25])Y(.16,.14,.46,v-.11,O-Z/2-.02,jt+Jt,vt,p);let yt=lt(11120048,{roughness:.5});Y(.14,.14,.2,v-.08,2.18,7.7,yt,p);let Bt=new wt(new un(.04,.04,2.1,10),yt);Bt.position.set(v-.08,1.05,7.7),Bt.castShadow=!0,p.add(Bt),a.shed=Q}r.brickGable=lt(16777215,{map:rc(10113590,3/6.13,2.2/n)});let T=new ii([[0,n],[5.88,n],[2.94,i]].map(F=>new rt(F[0],F[1]))),P=[];for(let F of[-.125,e-.135]){let k=F>0,v=new wt(new si(T,{depth:k?.27:.25,bevelEnabled:!1}),k?r.render:r.brickGable);v.position.z=F,v.castShadow=v.receiveShadow=!0,p.add(v),P.push(v)}let D=Math.atan2(i-n+.25,2.94+.35),w=Math.hypot(i-n+.25,3.29),b=e+.7;r.roof.map=_d(w,b/.9),r.tile.map=_d(2.7,5.6/.9);function R(F,k,v=r.roof){let _=new Me;_.position.set(F?(2.94-.35)/2:(2.94+6.23)/2,(n-.25+i)/2+.05,e/2),_.rotation.z=F?D:-D,Y(w,.14,b,0,0,0,v,_);for(let A of[-b/2,b/2])Y(w,.32,.07,0,-.08,A,r.yellow,_);return k.add(_),_}let $=R(!0,p),G=R(!1,p),W=[];{let F=lt(1908256,{roughness:.7}),k=e/2+.24;for(let v of[$,G]){Y(w-.1,.02,.2,.05,-.08,k,r.yellow,v,!1);for(let _ of[-.32,-.08,.16,.38])Y(.13,.16,.24,_*w,-.17,k,F,v)}}{let F=lt(9278102,{metalness:.35,roughness:.5}),k=lt(14474973,{roughness:.45});W.push(Y(.2,.16,b,-.42,2.92,e/2,F,p)),W.push(Y(.3,.24,.26,-.4,2.8,e+.18,F,p));let v=new ni([[-.4,2.68,e+.2],[-.4,2.45,e+.22],[-.1,2.25,e+.22],[.25,2.05,e+.22],[.27,1.7,e+.22],[.27,.05,e+.22]].map(U=>new I(...U))),_=new wt(new Bn(v,40,.045,10,!1),k);_.castShadow=!0,p.add(_),W.push(_);for(let U of[.6,1.4,2])W.push(Y(.12,.03,.09,.27,U,e+.18,lt(7041141),p,!1));let A=lt(6968384,{roughness:1}),N=ys(91);for(let U=0;U<11;U++){let H=[],tt=.27+(N()-.5)*.3,Q=.05,nt=e+.2,_t=1.2+N()*2;for(;Q<_t;)H.push(new I(tt,Q,nt)),Q+=.15+N()*.15,tt+=(N()-.5)*.45,tt=Math.max(-.05,Math.min(1.4,tt)),nt=e+.16+N()*.08;for(let ot=0;ot<4;ot++)tt+=(N()-.5)*.5,Q+=(N()-.6)*.3,H.push(new I(tt,Q,e+.16+N()*.1));let K=new wt(new Bn(new ni(H),H.length*4,.004+N()*.006,4,!1),A);p.add(K),W.push(K)}}let it=lt(8145459,{roughness:1});(F=>{let k=new wt(new un(.13,.13,b,10,1,!1,0,Math.PI),it);k.rotation.x=Math.PI/2,k.rotation.y=Math.PI/2,k.position.set(2.94,i+.12,e/2),k.castShadow=!0,F.add(k)})(p);let ht=lt(12112096,{roughness:.06,metalness:.35}),j=lt(3817028,{roughness:.55,metalness:.3}),gt=(F,k,v)=>{Y(.78-2*.07,.04,.5-2*.07,F,.11,k,ht,v,!1),Y(.78,.08,.07,F,.12,k-.5/2+.07/2,j,v),Y(.78,.08,.07,F,.12,k+.5/2-.07/2,j,v),Y(.07,.08,.5-2*.07,F-.78/2+.07/2,.12,k,j,v),Y(.07,.1,.5-2*.07,F+.78/2-.07/2,.12,k,j,v)};gt(.2,-1.5,$),gt(-.1,.27,G),Y(.1,1.3,.08,2.94,5.75,-.36,r.yellow,p),Y(1.7,.1,.08,2.94,5.35,-.36,r.yellow,p);let bt=Y(.45,1.6,.45,2.53,6.2,.4,lt(5911590),p),Tt=Y(1.3,1.35,1.47,.85,3.95,2.4,r.render,p),Ht=Y(1.5,.12,1.7,.8,4.68,2.4,lt(2895668),p),te=lt(1447706,{roughness:.4,metalness:.5});for(let F=0;F<4;F++){let k=(F-1.5)*1.15;Y(1.72,.05,1.11,-1.55,.11,k,te,G),a.panels.push(Y(1.66,.052,1.05,-1.55,.112,k,r.panel,G,!1))}{let F=(_,A,N)=>new I(_,A,N);G.updateMatrix();let k=(_,A)=>F(_,.13,A).applyMatrix4(G.matrix),v=e-.25;a.flows={solar:[k(-.6,-2.25),k(-.6,v-e/2),k(w/2-.12,v-e/2),F(6.08,n-.45,v),F(6.08,.55,v),F(5.8,.55,v)],grid:[F(4.65,.08,-3),F(4.65,.08,-.42),F(4.65,.5,-.22),F(4.65,.5,.02)],solarLabel:F(6.1,1.9,v),gridLabel:F(4.65,.35,-1.4)}}let V=new Me;t.add(V);let ut=[],At=[],ct=(F,k,v,_,A,N,U)=>{let H=new xe({color:1844786,roughness:.2,metalness:.3,emissive:16757596,emissiveIntensity:0}),tt=U==="z"?[A+.14,N+.14,.05]:[.05,N+.14,A+.14],Q=U==="z"?[A,N,.07]:[.07,N,A],nt=Y(...tt,k,v,_,U==="z"?r.yellow:r.frame,V,!1),_t=Y(...Q,k,v,_,H,V,!1);(a.wins[F]=a.wins[F]||[]).push(H);let K={room:F,m:H,gl:_t,fr:nt};return At.push(K),K},Ut=lt(14263610);ct("woonkamer",1.43,1.6,-.14,1.13,1.55,"z"),ct("woonkamer",3.17,1.6,-.14,.96,1.55,"z");for(let F of[.95,1.43,1.9,2.75,3.17,3.6])Y(.16,.3,.04,F,2.62,-.15,Ut,V,!1);ct("entree",5.42,2.47,-.14,.8,.36,"z");{let v=lt(1784370,{roughness:.45}),_=-.15-.035;Y(.8,2.15,.07,5.42,1.075,-.15,v,V,!1),Y(.58,.62,.02,5.42,1.73,_-.002,lt(14673384,{roughness:.6,metalness:.05}),V,!1);for(let[U,H,tt,Q]of[[.66,.05,0,2.065],[.66,.05,0,1.395],[.05,.72,-.31,1.73],[.05,.72,.31,1.73],[.5,.04,0,.98],[.5,.04,0,.5],[.04,.5,-.23,.74],[.04,.5,.23,.74]])Y(U,H,.025,5.42+tt,Q,_-.01,v,V,!1);Y(.3,.32,.03,5.42,.74,_-.008,v,V,!1);let A=lt(14014682,{metalness:.85,roughness:.25});Y(.34,.07,.015,5.42,1.3,_-.008,A,V,!1),Y(.28,.02,.01,5.42,1.3,_-.017,lt(10133154,{metalness:.8,roughness:.3}),V,!1);let N=new wt(new Qe(.035,14,10),A);N.position.set(5.42-.3,1.3,_-.05),V.add(N),Y(.025,.03,.035,5.42-.3,1.3,_-.02,A,V,!1),Y(.02,.06,.01,5.42-.33,1.15,_-.005,A,V,!1),Y(.11,2.75,.09,5.42-.46,1.375,-.165,r.yellow,V,!1),Y(.06,2.75,.09,5.42+.43,1.375,-.165,r.yellow,V,!1),Y(.975,.08,.09,5.42-.0275,2.2,-.165,r.yellow,V,!1),Y(.975,.1,.09,5.42-.0275,2.75,-.165,r.yellow,V,!1),Y(1.15,.14,.38,5.42,.07,-.32,lt(9407352,{roughness:1}),V)}let zt=(F,k,v,_)=>{let A=v*.9;for(let N=0;N<_;N++){let U=(N-(_-1)/2)/(_-1)*.95*Math.asin(v/2/A)*2,H=Y(.1,.24,.04,F+Math.sin(U)*A,k+Math.cos(U)*A-A,-.14,Ut,V,!1);H.rotation.z=-U}};zt(5.42,2.98,1.1,5),zt(2.94,4.82,.75,3);for(let[F,k]of[[1.43,1.13],[3.17,.96]])Y(k+.24,.06,.13,F,.8,-.19,lt(2500650,{roughness:.6}),V);Y(.8,.05,.1,2.94,3.4,-.18,lt(2500650,{roughness:.6}),V);{let F=new Me;t.add(F);let k=lt(10262672,{roughness:.95});Y(4.55,.1,.06,2.45,.1,-.68,k,F),Y(.06,.1,.55,.2,.1,-.41,k,F),Y(.06,.1,.55,4.7,.1,-.41,k,F),Y(4.44,.06,.5,2.45,.08,-.4,lt(4010023,{roughness:1}),F,!1);let v=[7307364,6452566,8096368].map(U=>lt(U,{roughness:1})),_=lt(10190800,{roughness:.8}),A=lt(6969928,{roughness:1}),N=U=>{let H=Math.sin(U*57.3)*9731.7;return H-Math.floor(H)};for(let U=0;U<12;U++){let H=.45+U*.36+(N(U)-.5)*.12,tt=-.4+(N(U+9)-.5)*.14,Q=.12+N(U+3)*.07,nt=new wt(new Qe(Q,9,7),U%6===4?A:v[U%3]);if(nt.position.set(H,.11+Q*.55,tt),nt.scale.y=.75,nt.castShadow=!0,F.add(nt),U%6!==4)for(let _t=0;_t<9;_t++){let K=N(U*11+_t)*6.28,ot=.25+N(U*7+_t)*.5,Ct=new wt(new un(.012,.016,.09,5),_);Ct.position.set(H+Math.cos(K)*Q*ot,.11+Q*.95+.03,tt+Math.sin(K)*Q*ot),Ct.rotation.set(Math.sin(K)*.3,0,Math.cos(K)*.3),F.add(Ct)}}}ct("slaapkamer",2.94,4,-.14,.6,1.15,"z"),ct("overloop",3.2,3.95,e+.14,.5,.9,"z");let Ft=1.9;ct("woonkamer",Ft,1.55,e+.14,1.5,1.4,"z");let Zt=(()=>{let F=document.createElement("canvas");F.width=128,F.height=256;let k=F.getContext("2d"),v=ys(5);for(let A=0;A<256;A+=4){let N=48+v()*14;k.fillStyle=`hsl(${32+v()*6},${48+v()*12}%,${N}%)`,k.fillRect(0,A,128,3),k.fillStyle="rgba(60,35,15,.55)",k.fillRect(0,A+3,128,1)}k.fillStyle="rgba(70,45,20,.35)";for(let A of[30,98])k.fillRect(A,0,2,256);let _=new ke(F);return _.colorSpace=fe,_.wrapS=_.wrapT=qe,_})(),st=(F,k,v,_,A,N,U)=>{let H=k-v/2,tt=v*.34,Q=v*.14,nt=v-tt-Q,_t=H+Q+nt/2;U.fr.visible=!1;let K=_+N*.03;Y(A+.14,.07,.06,F,k+v/2+.035,K,r.yellow,V,!1),Y(A+.14,.07,.06,F,k-v/2-.035,K,r.yellow,V,!1),Y(.07,v,.06,F-A/2-.035,k,K,r.yellow,V,!1),Y(.07,v,.06,F+A/2+.035,k,K,r.yellow,V,!1),U.gl.position.z=_+N*.004,U.gl.scale.z=.1;let ot=Zt.clone();ot.needsUpdate=!0,ot.repeat.set(1,nt/.5);let Ct=new xe({map:ot,roughness:.95,emissive:16757596,emissiveMap:ot,emissiveIntensity:0});a.wins[U.room].push(Ct),Y(A,nt,.012,F,_t,_+N*.016,Ct,V,!1),Y(A,.04,.02,F,_t+nt/2,_+N*.02,lt(9069622),V,!1),Y(A,.03,.02,F,_t-nt/2,_+N*.02,lt(9069622),V,!1),Y(A,v,.01,F,k,_+N*.05,new xe({color:11125462,transparent:!0,opacity:.18,roughness:.05,metalness:.3,depthWrite:!1}),V,!1)},dt=At.filter(F=>F.room==="woonkamer");st(1.43,1.6,1.55,-.125,1.13,-1,dt[0]),st(3.17,1.6,1.55,-.125,.96,-1,dt[1]),st(Ft,1.55,1.4,e+.135,1.5,1,dt[2]);let L=ct("keuken",3.53,1.08,5,.8,2.05,"x"),Rt=ct("keuken",3.53,1.6,6.72,.95,1,"x");{let F=lt(2044720,{roughness:.5}),k=lt(2303014,{roughness:.6}),v=(tt,Q,nt,_t,K,ot=.05)=>{Y(nt,ot,.03,tt,Q+_t/2-ot/2,K,F,V,!1),Y(nt,ot,.03,tt,Q-_t/2+ot/2,K,F,V,!1),Y(ot,_t,.03,tt-nt/2+ot/2,Q,K,F,V,!1),Y(ot,_t,.03,tt+nt/2-ot/2,Q,K,F,V,!1)},_=(tt,Q,nt,_t,K,ot=.05)=>{Y(.03,ot,nt,K,Q+_t/2-ot/2,tt,F,V,!1),Y(.03,ot,nt,K,Q-_t/2+ot/2,tt,F,V,!1),Y(.03,_t,ot,K,Q,tt-nt/2+ot/2,F,V,!1),Y(.03,_t,ot,K,Q,tt+nt/2-ot/2,F,V,!1)},A=e+.205;v(Ft,1.55,1.5,1.4,A,.06),Y(.05,1.4,.03,Ft+.37,1.55,A,F,V,!1),Y(.38,.05,.03,Ft+.56,1.95,A,F,V,!1),v(Ft+.56,1.55,.32,1.28,A+.01,.035),Y(1.74,.06,.16,Ft,.8,e+.21,k,V),v(3.2,3.95,.5,.9,e+.19,.045),Y(.66,.05,.12,3.2,3.45,e+.2,k,V),L.fr.material=r.yellow,Rt.fr.material=r.yellow;let N=3.475;_(6.72,1.6,.95,1,N),Y(.03,1,.05,N,1.6,6.72,F,V,!1),Y(.1,.05,1.17,3.46,1.06,6.72,k,V),_(5,1.08,.8,2.05,N,.08),Y(.03,.82,.72,N,.47,5,F,V,!1);let U=lt(13619924,{metalness:.8,roughness:.3});Y(.02,.22,.04,N-.025,1.05,4.7,U,V,!1),Y(.07,.02,.02,N-.06,1.1,4.7,U,V,!1),Y(.07,.02,.14,N-.09,1.1,4.76,U,V,!1),Y(.03,.35,5.33,3.535,.175,6.94,k,V,!1);let H=lt(9069638,{roughness:1});for(let tt of[1.4,1.78])Y(.14,.13,.5,3.47,tt,5.88,H,V),Y(.02,.02,.02,3.53,tt+.12,5.7,k,V,!1),Y(.02,.02,.02,3.53,tt+.12,6.06,k,V,!1);W.forEach(tt=>ut.push(tt))}ct("kantoor",.18,3.95,2.4,1.1,.85,"x");let at=xd(t,e),St=[g,m,M,y,...C,P[1],$,bt,Tt,Ht,...ut];V.children.forEach(F=>{let k=F.position;(k.z>e-.3||k.z>0&&k.x>3.4&&k.x<3.7||k.x<.4&&k.y>3)&&St.push(F)});let pt=[[x,1],[S,1],[l,.6]];pt.forEach(([F])=>{F.userData.h0=F.scale.y,F.userData.y0=F.position.y}),a.interior=at,a.setInterior=F=>{St.forEach(k=>{k.visible=!F}),pt.forEach(([k,v])=>{let _=k.geometry.parameters.height;k.scale.y=F?v/_:1,k.position.y=F?v/2:k.userData.y0}),at.group.visible=F};for(let[F,k]of Object.entries(ac)){let v=new ri(16758887,0,6,1.8);v.position.set(k.x+k.w/2,(k.f?2.75:0)+1.6,k.z+k.d/2),t.add(v),a.rooms[F]={light:v,base:F==="berging"?3:5}}return a.panelTilt=D*180/Math.PI,a.panelAzimuth=270,a}var vd={x0:-4.55,x1:4.75,z0:-8.45,z1:10.4};var Zx=1.5,bd={house:{pos:[14,40,42],target:[0,1.6,1.2]},garden:{pos:[14,40,42],target:[0,1.6,1.2]},street:{pos:[19.5,13.5,-31.5],target:[0,4.2,-3]},solar:{pos:[-38,32,6],target:[0,4.2,-2.5]},top:{pos:[2,46,10],target:[0,0,0]},interior:{pos:[27,27,17],target:[-.6,2.2,-.8]}},Ra=class{constructor(t){this.container=t,this.solarLevel=0,this.night=!1,this.view="house",this._anim=null,this._running=!1,this.levels={};let e=this.renderer=new sa({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.outputColorSpace=fe,e.toneMapping=$l,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=Gl,t.appendChild(e.domElement),e.domElement.style.display="block",this.scene=new fs,this.camera=new Le(32,1,.5,400);let n=this.controls=new Ta(this.camera,e.domElement);n.enableDamping=!0,n.dampingFactor=.08,n.minDistance=14,n.maxDistance=80,n.maxPolarAngle=Math.PI*.47,n.enablePan=!1,n.autoRotateSpeed=.35,n.addEventListener("start",()=>{this._userTs=performance.now(),n.autoRotate=!1});let i=new us(e);this.scene.environment=i.fromScene(new Aa,.04).texture,i.dispose(),this.scene.environmentIntensity=.45,this.hemi=new xa(14674175,4864552,1.1),this.scene.add(this.hemi);let r=this.sun=new ya(16773336,2.4);r.position.set(14,30,22),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:100}),r.shadow.bias=-4e-4,r.shadow.normalBias=.03,this.scene.add(r),this.scene.add(r.target),this._buildWorld(),this._buildSky(),this._buildFlows(),this.setNight(!1),this.setView("house",!0),this._ro=new ResizeObserver(()=>this.resize()),this._ro.observe(t),this.resize()}_buildWorld(){let t=this.world=new Me;t.scale.setScalar(Zx),this.scene.add(t);let e=vd,n=e.x1-e.x0+.6,i=e.z1-e.z0+.6,r=(e.x0+e.x1)/2,a=(e.z0+e.z1)/2,o=new wt(new ai(n+1.2,1.1,i+1.2,6,.5),new xe({color:15330545,roughness:.55}));o.position.set(r,-.85,a),o.receiveShadow=!0,t.add(o);let l=new wt(new ai(n+.2,.55,i+.2,4,.2),new xe({color:5915442,roughness:1}));l.position.set(r,-.27,a),t.add(l);let c=new wt(new ai(n,.1,i,3,.05),new xe({color:3817027,roughness:.95}));c.position.set(r,-.05,a),c.receiveShadow=!0,t.add(c);let h=this.house=yd();t.add(h.root),h.root.traverse(d=>{d.isMesh&&d.material&&d.material.userData.cloned})}_glowTex(t,e){let n=document.createElement("canvas");n.width=n.height=128;let i=n.getContext("2d"),r=i.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,t),r.addColorStop(.22,t),r.addColorStop(.3,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let a=new ke(n);return a.colorSpace=fe,a}_buildSky(){let t=(e,n)=>{let i=new aa(new Zs({map:e,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return i.scale.setScalar(n),i.visible=!1,i.renderOrder=-1,this.scene.add(i),i};this.sunSprite=t(this._glowTex("rgba(255,236,170,1)","rgba(255,200,87,.28)"),7),this._moonCanvas=document.createElement("canvas"),this._moonCanvas.width=this._moonCanvas.height=128,this._moonTex=new ke(this._moonCanvas),this._moonTex.colorSpace=fe,this.moonSprite=t(this._moonTex,3.4),this.moonGlow=t(this._glowTex("rgba(220,230,255,.0)","rgba(190,210,255,.16)"),9),this._moonPhase=-1}_drawMoon(t){let e=this._moonCanvas.getContext("2d"),n=46,i=64,r=Math.cos(2*Math.PI*t),a=t<.5;e.clearRect(0,0,128,128),e.beginPath(),e.arc(i,i,n,0,Math.PI*2),e.fillStyle="rgba(60,70,95,.55)",e.fill();let o=`M${i} ${i-n} A${n} ${n} 0 0 ${a?1:0} ${i} ${i+n} A${Math.abs(r)*n} ${n} 0 0 ${a?r>0?0:1:r>0?1:0} ${i} ${i-n}Z`,l=e.createRadialGradient(i-12,i-14,4,i,i,n);l.addColorStop(0,"#fffbe9"),l.addColorStop(1,"#ddd3b0"),e.fillStyle=l,e.fill(new Path2D(o)),this._moonTex.needsUpdate=!0}_skyPos(t,e){let n=t*Math.PI/180,i=Math.max(e,4)*Math.PI/180,r=18;return new I(Math.sin(n)*Math.cos(i)*r,5+Math.sin(i)*5.5,-Math.cos(n)*Math.cos(i)*r)}setSky(t,e){if(!this.sunSprite)return;let n=!!t&&t.alt>-1;this.sunSprite.visible=n,n&&this.sunSprite.position.copy(this._skyPos(t.az,t.alt));let i=!!e&&e.alt>0&&(this.night||t&&t.alt<12);if(this.moonSprite.visible=this.moonGlow.visible=i,i){let r=this._skyPos(e.az,e.alt);this.moonSprite.position.copy(r),this.moonGlow.position.copy(r),Math.abs(e.phase-this._moonPhase)>.01&&(this._moonPhase=e.phase,this._drawMoon(e.phase))}if(this.night&&e&&e.alt>0){let r=e.az*Math.PI/180,a=Math.max(e.alt,8)*Math.PI/180;this.sun.position.set(Math.sin(r)*Math.cos(a)*45,Math.sin(a)*45,-Math.cos(r)*Math.cos(a)*45),this.sun.intensity=.15+.45*Math.sin(Math.PI*e.phase)}else this.night&&(this.sun.intensity=.12)}_flowTex(){let t=document.createElement("canvas");t.width=128,t.height=8;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,128,0);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.55,"rgba(255,255,255,.15)"),n.addColorStop(.82,"rgba(255,255,255,1)"),n.addColorStop(.9,"rgba(255,255,255,.9)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,8);let i=new ke(t);return i.wrapS=i.wrapT=qe,i}_roundPts(t,e=.18){let n=[t[0]];for(let i=1;i<t.length-1;i++){let r=t[i],a=t[i-1].clone().sub(r),o=t[i+1].clone().sub(r);n.push(r.clone().add(a.setLength(Math.min(e,a.length()/2))),r.clone(),r.clone().add(o.setLength(Math.min(e,o.length()/2))))}return n.push(t[t.length-1]),n}_buildFlows(){let t=this.house.flows;if(this.flows={},!t)return;let e=(n,i)=>{let r=new ni(this._roundPts(n),!1,"centripetal"),a=r.getLength(),o=new Bn(r,Math.max(60,Math.round(a*24)),.032,8,!1),l=new wt(o,new xe({color:1777446,roughness:.5,emissive:i,emissiveIntensity:.35,side:Oe})),c=this._flowTex();c.repeat.set(Math.max(1,Math.round(a/.9)),1);let h=new wt(new Bn(r,Math.max(60,Math.round(a*24)),.048,8,!1),new Mn({color:i,map:c,transparent:!0,blending:Wr,depthWrite:!1,toneMapped:!1,side:Oe})),d=new Me;return d.add(l,h),d.visible=!1,this.house.H.add(d),{g:d,tex:c,speed:0}};this.flows.solar=e(t.solar,3462041),this.flows.grid=e(t.grid,16762967)}setFlows(t={}){let e=n=>Math.sign(n)*(.35+Math.min(1.8,Math.abs(n)/900));for(let n of["solar","grid"]){let i=this.flows?.[n];if(!i)continue;let r=t[n];i.g.visible=r!=null&&Math.abs(r)>=1,i.speed=i.g.visible?e(r):0}}projectFlows(){let t=this.house.flows;if(!t)return{};let e=this.container.clientWidth,n=this.container.clientHeight,i={};this.house.H.updateMatrixWorld(!0);let r={solar:new I(-1,.15,0),grid:new I(0,.7,-1)};for(let a of["solar","grid"]){if(!this.flows?.[a]?.g.visible)continue;let l=t[a+"Label"].clone();this.house.H.localToWorld(l);let c=r[a].clone().normalize().dot(this.camera.position.clone().sub(l).normalize());l.project(this.camera),i[a]={x:(l.x*.5+.5)*e,y:(-l.y*.5+.5)*n,vis:l.z<1?Math.max(0,Math.min(1,c*3-.1)):0}}return i}setNight(t){this.night=t,this.hemi.intensity=t?.22:1.1,this.hemi.color.set(t?5925529:14674175),this.sun.intensity=t?.3:2.4,this.sun.color.set(t?9085183:16773336),this.renderer.toneMappingExposure=t?1.3:1.05,this.scene.environmentIntensity=t?.1:.45,this._applyLights()}setSunPosition(t,e){if(t==null||e==null)return;let n=t*Math.PI/180,i=Math.max(e,8)*Math.PI/180,r=new I(Math.sin(n)*Math.cos(i),Math.sin(i),-Math.cos(n)*Math.cos(i));this.sun.position.copy(r.multiplyScalar(45))}setRoomLights(t){this.levels=t||{},this._applyLights()}_applyLights(){let t=this.house;if(!t)return;let e=this.night?1:.3,n=this.levels,i=this.interior;for(let[r,a]of Object.entries(t.rooms))a.light.intensity=(n[r]||0)*a.base*e*(i?1.6:1)+(i?this.night?1.2:.5:0);for(let[r,a]of Object.entries(t.interior?.lamps||{}))for(let o of a)o.emissiveIntensity=.1+(n[r]||0)*2.2;for(let[r,a]of Object.entries(t.wins))for(let o of a)o.emissiveIntensity=(n[r]||0)*(this.night?1.6:.25);for(let[r,a]of Object.entries(t.lamps)){let o=n[r]||0;a.mat.emissiveIntensity=o*(this.night?3:.8),a.light.intensity=o*a.base*e}}setInterior(t){this.interior=!!t,this.house.setInterior?.(this.interior),this._applyLights()}projectRooms(){let t=[],e=this.container.clientWidth,n=this.container.clientHeight;this.house.H.updateMatrixWorld(!0);for(let[i,r]of Object.entries(ac)){let a=new I(r.x+r.w/2,(r.f?2.75:0)+1,r.z+r.d/2);this.house.H.localToWorld(a),a.project(this.camera),t.push({id:i,x:(a.x*.5+.5)*e,y:(-a.y*.5+.5)*n,visible:a.z<1,floor:r.f})}return t}setSolar(t){this.solarLevel=Math.max(0,Math.min(1,t||0))}setNeighbour(t="solid"){this._nbMode=t,this._applyNeighbour()}_applyNeighbour(){let t=this._nbMode||"solid";this.view==="solar"&&t==="solid"&&(t="ghost");let e=this.house?.neighbour;e&&(e.visible=t!=="hidden",e.traverse(n=>{if(!n.isMesh)return;n.userData.ownMat||(n.material=n.material.clone(),n.userData.ownMat=!0);let i=n.material;i.transparent=t==="ghost",i.opacity=t==="ghost"?.22:1,i.depthWrite=t!=="ghost",n.castShadow=t!=="hidden",i.needsUpdate=!0}))}setView(t,e){this.view=t,this._applyNeighbour();let n=bd[t]||bd.house,i={pos:new I(...n.pos),target:new I(...n.target)};if(e){this.camera.position.copy(i.pos),this.controls.target.copy(i.target),this._anim=null;return}this._anim={t0:performance.now(),dur:1400,from:{pos:this.camera.position.clone(),target:this.controls.target.clone()},to:i}}setAutoRotate(t){this._autoRotate=t,this.controls.autoRotate=t}resize(){let t=this.container.clientWidth,e=this.container.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width=t+"px",this.renderer.domElement.style.height=e+"px",this.camera.aspect=t/e,this.camera.fov=t/e<1?30/Math.max(.55,t/e):32,this.camera.updateProjectionMatrix(),this.renderOnce())}start(){if(this._running)return;this._running=!0;let t=e=>{this._running&&(this._raf=requestAnimationFrame(t),this._tick(e))};this._raf=requestAnimationFrame(t)}stop(){this._running=!1,cancelAnimationFrame(this._raf)}_tick(t){if(this._anim){let i=this._anim,r=Math.min(1,(t-i.t0)/i.dur),a=r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2;this.camera.position.lerpVectors(i.from.pos,i.to.pos,a),this.controls.target.lerpVectors(i.from.target,i.to.target,a),r>=1&&(this._anim=null)}this._autoRotate&&!this.controls.autoRotate&&this._userTs&&t-this._userTs>15e3&&(this.controls.autoRotate=!0);let e=.75+.25*Math.sin(t/600);this.house.mat.panel.emissiveIntensity=this.solarLevel*(this.view==="solar"?.9*e:.25);let n=this._lt?Math.min(.1,(t-this._lt)/1e3):0;this._lt=t;for(let i of Object.values(this.flows||{}))i.g.visible&&(i.tex.offset.x-=i.speed*n);this.controls.update(),this._fadeTrees(),this.renderer.render(this.scene,this.camera),this.onFrame?.(),this.onFlows?.()}_fadeTrees(){let t=this.house?.trees;if(!t?.length)return;let e=this.camera.position,n=this.controls.target,i=n.clone().sub(e),r=i.length();i.divideScalar(r);let a=new I;for(let{crown:o,trunk:l}of t){o.getWorldPosition(a);let c=a.clone().sub(e).dot(i),h=c>0&&c<r?a.clone().sub(e).addScaledVector(i,-c).length():1/0,d=e.distanceTo(a)<4||h<2.8?0:1;for(let u of[o,l]){let f=u.material,p=d>.1;if(u.visible=p,!p)continue;let x=d<.99;f.transparent!==x&&(f.transparent=x,f.needsUpdate=!0),f.opacity=d,f.depthWrite=d>=.99}}for(let o of[this.sunSprite,this.moonSprite,this.moonGlow]){if(!o?.visible)continue;let l=Math.max(0,Math.min(1,(e.distanceTo(o.position)-r+2)/5));o.material.opacity=l}}renderOnce(){this.controls.update(),this._fadeTrees(),this.renderer.render(this.scene,this.camera)}dispose(){this.stop(),this._ro.disconnect(),this.controls.dispose(),this.scene.traverse(t=>{t.geometry?.dispose?.()}),this.renderer.dispose(),this.renderer.domElement.remove()}};var ce=Math.PI/180,Di=ce*23.4397,Md=s=>s/864e5-.5+2440588-2451545;function oi(s,t,e){let n=Md(+s),i=ce*(357.5291+.98560028*n),r=ce*(1.9148*Math.sin(i)+.02*Math.sin(2*i)+3e-4*Math.sin(3*i)),a=i+r+ce*102.9372+Math.PI,o=Math.asin(Math.sin(0)*Math.cos(Di)+Math.cos(0)*Math.sin(Di)*Math.sin(a)),l=Math.atan2(Math.sin(a)*Math.cos(Di),Math.cos(a)),c=ce*(280.16+360.9856235*n)+ce*e-l,h=ce*t,d=Math.asin(Math.sin(h)*Math.sin(o)+Math.cos(h)*Math.cos(o)*Math.cos(c)),u=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(h)-Math.tan(o)*Math.cos(h));return{alt:d/ce,az:((u/ce+180)%360+360)%360}}function oc(s,t){let{alt:e,az:n}=oi(s,t.lat,t.lon);if(e<=0)return 0;let i=1/Math.max(Math.sin(e*ce),.05),r=1e3*Math.pow(.7,Math.pow(i,.678)),a=t.tilt*ce,o=t.azimuth*ce,l=[Math.sin(o)*Math.sin(a),Math.cos(a),-Math.cos(o)*Math.sin(a)],c=[Math.sin(n*ce)*Math.cos(e*ce),Math.sin(e*ce),-Math.cos(n*ce)*Math.cos(e*ce)],h=Math.max(0,l[0]*c[0]+l[1]*c[1]+l[2]*c[2]),d=.1*r*(1+Math.cos(a))/2;return Math.max(0,t.peak*(t.efficiency??.85)*(r*h+d)/1e3)}function vs(s,t,e=10){let n=new Date(s);n.setHours(0,0,0,0);let i=[];for(let r=0;r<=1440;r+=e){let a=new Date(+n+r*6e4);i.push([+a,oc(a,t)])}return i}function bs(s,t=1/0){let e=0;for(let n=1;n<s.length&&!(s[n][0]>t);n++)e+=(s[n][1]+s[n-1][1])/2*((s[n][0]-s[n-1][0])/36e5);return e/1e3}function wd(s,t,e){let n=Md(+s),i=ce*(218.316+13.176396*n),r=ce*(134.963+13.064993*n),a=ce*(93.272+13.22935*n),o=i+ce*6.289*Math.sin(r),l=ce*5.128*Math.sin(a),c=Math.atan2(Math.sin(o)*Math.cos(Di)-Math.tan(l)*Math.sin(Di),Math.cos(o)),h=Math.asin(Math.sin(l)*Math.cos(Di)+Math.cos(l)*Math.sin(Di)*Math.sin(o)),d=ce*(280.16+360.9856235*n)+ce*e-c,u=ce*t,f=Math.asin(Math.sin(u)*Math.sin(h)+Math.cos(u)*Math.cos(h)*Math.cos(d)),p=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(u)-Math.tan(h)*Math.cos(u)),x=29.530588853,g=((+s-Date.UTC(2e3,0,6,18,14))/864e5%x/x+1)%1;return{alt:f/ce,az:((p/ce+180)%360+360)%360,phase:g}}var li=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Pa=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:t}),cc=s=>s&&s.state!==""&&!isNaN(Number(s.state))?Number(s.state):null,Sd={comfort:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",eco:"M5 19c0-9 6-14 15-15-1 9-6 15-15 15z M5 19l7-7",sleep:"M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z",away:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",power:"M12 3v9 M6.3 7a8 8 0 1 0 11.4 0",drop:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",temp:"M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7",bulb:"M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",bolt:"M13 2L4 14h7l-1 8 9-12h-7z",plug:"M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5",flame:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",door:"M6 21V3h12v18 M3 21h18 M14 12h.01",wash:"M5 3h14v18H5z M5 7h14 M8 5h.01 M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",solar:"M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15",sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1",minus:"M6 12h12",plus:"M12 6v12 M6 12h12",fan:"M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M12 10c0-4 1-7 4-7s3 4-4 7 M14 12c4 0 7 1 7 4s-4 3-7-4 M12 14c0 4-1 7-4 7s-3-4 4-7 M10 12c-4 0-7-1-7-4s4-3 7 4"};function en(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${(Sd[s]||Sd.temp).split(" M").map((e,n)=>`<path d="${n?"M"+e:e}"/>`).join("")}</svg>`}var Ca={comfort:{label:"Comfort",icon:"comfort",color:"#ff9f5a"},eco:{label:"Eco",icon:"eco",color:"#6fdc9a"},sleep:{label:"Slapen",icon:"sleep",color:"#a99bff"},away:{label:"Weg",icon:"away",color:"#8fb4ff"}},jx={heating:"Verwarmt",idle:"Op temperatuur",off:"Uit",cooling:"Koelt",fan:"Ventileert"},Ia=100,sr=80,En=-135,Ms=135,ws=(s,t=sr)=>{let e=s*Math.PI/180;return[Ia+Math.sin(e)*t,Ia-Math.cos(e)*t]},lc=(s,t,e=sr)=>{let[n,i]=ws(s,e),[r,a]=ws(t,e);return`M${n.toFixed(2)} ${i.toFixed(2)} A${e} ${e} 0 ${t-s>180?1:0} 1 ${r.toFixed(2)} ${a.toFixed(2)}`};function Ed(s,t,e){let n=rr(s),i=Array.from({length:10},(r,a)=>{let o=En+a*270/9,[l,c]=ws(o,sr+11),[h,d]=ws(o,sr+15);return`<line x1="${l.toFixed(1)}" y1="${c.toFixed(1)}" x2="${h.toFixed(1)}" y2="${d.toFixed(1)}"/>`}).join("");return`
  <div class="glass card thermo" data-idx="${t}">
    <div class="thh"><span class="thn">${li(s.name||"Thermostaat")}</span><button class="thpw" title="Verwarming aan of uit">${en("power")}</button></div>
    ${n.length>1?`<div class="thz">${n.map((r,a)=>`<button data-z="${a}" class="${a===e?"on":""}">${li(r.name)}</button>`).join("")}</div>`:""}
    <div class="dialw">
      <svg class="dial" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="thg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#5aa9ff"/><stop offset=".55" stop-color="#ffc857"/><stop offset="1" stop-color="#ff7a45"/></linearGradient>
          <filter id="thglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <g class="tks">${i}</g>
        <path class="trk" d="${lc(En,Ms)}"/>
        <path class="val" d="${lc(En,Ms)}" pathLength="100"/>
        <circle class="cur" r="3.2"/>
        <circle class="knob" r="10"/>
        <path class="hit" d="${lc(En,Ms)}"/>
      </svg>
      <div class="dc">
        <div class="dl">Ingesteld</div>
        <div class="dt"><span class="dv">\u2014</span><span class="du">\xB0C</span></div>
        <div class="dn"></div>
      </div>
      <button class="thb minus" aria-label="Lager">${en("minus")}</button>
      <button class="thb plus" aria-label="Hoger">${en("plus")}</button>
    </div>
    <div class="thp"></div>
  </div>`}function rr(s){let t=s.thermostat||{};return Array.isArray(t.zones)&&t.zones.length?t.zones.map(e=>({...e,entities:[].concat(e.entities||e.entity||[])})):[{name:s.name||"Thermostaat",entities:[].concat(t.entities||t.entity||s.entity||[])}]}function Td(s,t,e){let n=t.querySelector(".dial"),i=()=>rr(e)[s._thZone||0]||rr(e)[0],r=()=>s._st(i().entities[0]),a=()=>{let p=r()?.attributes||{},x=e.thermostat||{},g=x.min??Math.max(p.min_temp??7,5),m=x.max??Math.min(p.max_temp??30,28);return{min:g,max:Math.max(m,g+1),step:x.step??p.target_temp_step??.5}},o=p=>{for(let x of i().entities){let g=s._st(x)?.attributes||{},m=Math.min(g.max_temp??99,Math.max(g.min_temp??-99,p));s._hass?.callService("climate","set_temperature",{entity_id:x,temperature:m})}},l=p=>{s._thPending={temp:p,until:Date.now()+6e3,zone:s._thZone||0},La(s,t,e)},c=p=>{let x=n.getBoundingClientRect(),g=(p.clientX-x.left)/x.width*200-Ia,m=(p.clientY-x.top)/x.height*200-Ia,S=Math.atan2(g,-m)*180/Math.PI;(S>Ms||S<En)&&(S=S>0?Ms:En);let{min:M,max:y,step:C}=a(),T=M+(S-En)/(Ms-En)*(y-M);return Math.round(T/C)*C},h=!1;n.addEventListener("pointerdown",p=>{p.target.closest(".hit, .knob, .val, .trk")&&(h=!0,n.setPointerCapture(p.pointerId),t.classList.add("drag"),l(c(p)),p.preventDefault(),p.stopPropagation())}),n.addEventListener("pointermove",p=>{h&&(l(c(p)),p.preventDefault())});let d=()=>{h&&(h=!1,t.classList.remove("drag"),s._thPending&&o(s._thPending.temp))};n.addEventListener("pointerup",d),n.addEventListener("pointercancel",d),["touchstart","touchmove"].forEach(p=>n.addEventListener(p,x=>{(h||x.target.closest(".hit, .knob"))&&x.stopPropagation()},{passive:!0}));let u,f=p=>{let{min:x,max:g,step:m}=a(),S=s._thPending&&s._thPending.zone===(s._thZone||0)&&s._thPending.until>Date.now()?s._thPending.temp:Number(r()?.attributes.temperature??x);l(Math.min(g,Math.max(x,Math.round((S+p*m)/m)*m))),clearTimeout(u),u=setTimeout(()=>o(s._thPending.temp),700)};t.querySelector(".minus").addEventListener("click",p=>{p.stopPropagation(),f(-1)}),t.querySelector(".plus").addEventListener("click",p=>{p.stopPropagation(),f(1)}),t.querySelectorAll(".thz button").forEach(p=>p.addEventListener("click",()=>{s._thZone=+p.dataset.z,s._thPending=null,t.querySelectorAll(".thz button").forEach(x=>x.classList.toggle("on",x===p)),t.dataset.pk="",La(s,t,e);try{localStorage.setItem("huis3d-thzone",String(s._thZone))}catch{}})),t.querySelector(".thpw").addEventListener("click",()=>{let p=r()?.state==="off";for(let x of i().entities)s._hass?.callService("climate","set_hvac_mode",{entity_id:x,hvac_mode:p?"heat":"off"})}),t.querySelector(".thp").addEventListener("click",p=>{let x=p.target.closest("button[data-p]");if(x){s._thPending=null;for(let g of i().entities)(s._st(g)?.attributes.preset_modes||[]).includes(x.dataset.p)&&s._hass?.callService("climate","set_preset_mode",{entity_id:g,preset_mode:x.dataset.p});t.querySelectorAll(".thp button").forEach(g=>g.classList.toggle("on",g===x))}}),t.querySelector(".dc").addEventListener("click",()=>i().entities[0]&&s._moreInfo(i().entities[0]))}function La(s,t,e){let n=rr(e)[s._thZone||0]||rr(e)[0],i=s._st(n.entities[0]),r=i?.attributes||{},a=e.thermostat||{},o=a.min??Math.max(r.min_temp??7,5),l=a.max??Math.min(r.max_temp??30,28),c=Math.max(l,o+1),h=s._thPending,d=h&&h.zone===(s._thZone||0)&&h.until>Date.now();h&&!d&&(s._thPending=null),d&&!t.classList.contains("drag")&&Number(r.temperature)===h.temp&&(s._thPending=null);let u=d?h.temp:r.temperature!=null?Number(r.temperature):null,f=i?.state==="off",p=u==null?0:Math.max(0,Math.min(1,(u-o)/(c-o)));t.querySelector(".val").style.strokeDasharray=`${(p*100).toFixed(2)} 100`;let[x,g]=ws(En+p*270),m=t.querySelector(".knob");m.setAttribute("cx",x.toFixed(2)),m.setAttribute("cy",g.toFixed(2));let S=r.current_temperature!=null?Number(r.current_temperature):null,M=t.querySelector(".cur");if(S!=null){let $=Math.max(0,Math.min(1,(S-o)/(c-o))),[G,W]=ws(En+$*270,sr-14);M.setAttribute("cx",G.toFixed(2)),M.setAttribute("cy",W.toFixed(2)),M.style.display=""}else M.style.display="none";let y=a.step??r.target_temp_step??.5;t.querySelector(".dv").textContent=i?f?"Uit":u!=null?Pa(u,y<1?1:0):"\u2014":"\u2014",t.querySelector(".du").style.display=f||!i?"none":"";let C=r.hvac_action;t.querySelector(".dn").innerHTML=i?`${S!=null?`<span>Nu <b>${Pa(S,1)}\xB0</b></span>`:""}<span class="act ${C||""}">${jx[C]||(f?"Uit":"Aan")}</span>`:`<span>${li(n.entities[0]||"geen thermostaat")}</span>`,t.classList.toggle("off",f),t.classList.toggle("heating",C==="heating"),t.querySelector(".thpw").classList.toggle("on",!f&&!!i);let T=a.presets||["comfort","eco","sleep"],P=r.preset_modes||[],D=T.filter($=>P.includes($)),w=D.join(),b=t.querySelector(".thp");t.dataset.pk!==w&&(t.dataset.pk=w,b.innerHTML=D.map($=>{let G=Ca[$]||{label:$,icon:"temp",color:"#fff"};return`<button data-p="${li($)}" style="--pc:${G.color}">${en(G.icon)}<span>${li(G.label)}</span></button>`}).join(""),b.style.display=D.length?"":"none"),b.querySelectorAll("button").forEach($=>$.classList.toggle("on",$.dataset.p===r.preset_mode));let R=Ca[r.preset_mode]?.color;t.style.setProperty("--glow",R||(C==="heating"?"#ff9f5a":"transparent")),t.querySelector(".dl").textContent=Ca[r.preset_mode]?Ca[r.preset_mode].label:d?"Nieuw doel":"Ingesteld"}function Ad(s,t){return`
  <div class="glass card clim" data-idx="${t}">
    <div class="clh"><span>${li(s.name||"Binnenklimaat")}</span><span class="clhu">${en("temp")}<i></i>${en("drop")}</span></div>
    ${s.climate.map((e,n)=>`<button class="clr" data-i="${n}"><span class="cln">${li(e.name)}</span><span class="clt"><b>\u2014</b>\xB0</span><span class="clv"><i class="clb"><i></i></i><span>\u2014</span></span></button>`).join("")}
  </div>`}function Rd(s,t,e){t.querySelectorAll(".clr").forEach(n=>n.addEventListener("click",()=>{let i=e.climate[+n.dataset.i];s._moreInfo(i.temperature||i.humidity)}))}function Cd(s,t,e){t.querySelectorAll(".clr").forEach(n=>{let i=e.climate[+n.dataset.i],r=cc(s._st(i.temperature)),a=cc(s._st(i.humidity));n.querySelector(".clt b").textContent=r!=null?Pa(r,1):"\u2014",n.querySelector(".clv span").textContent=a!=null?`${Pa(a,0)}%`:"\u2014",n.querySelector(".clb i").style.width=a!=null?`${Math.min(100,a)}%`:"0",n.classList.toggle("humid",a!=null&&a>=(i.humid_above??70)),n.querySelector(".clt").style.color=r==null?"":r<(i.cold_below??16)?"#8cc4ff":r>(i.warm_above??23)?"#ffb26b":""})}function Pd(s,t){return`<button class="chip" data-idx="${t}"><span class="chi">${en(s.icon||"bolt")}</span><span class="cht"><b>\u2014</b><small>${li(s.name||"")}</small></span></button>`}function Id(s,t){let e=t.show_when;if(!e)return!0;let n=s._st(e.entity||t.entity),i=cc(n);return n?e.state!=null?[].concat(e.state).includes(n.state):!(e.above!=null&&!(i!=null&&i>e.above)||e.below!=null&&!(i!=null&&i<e.below)):!1}var Jx={KLM:"#00a1de",KLC:"#00a1de",MPH:"#00a1de",TRA:"#00d36b",TVF:"#00d36b",EZY:"#ff6600",EJU:"#ff6600",EZS:"#ff6600",RYR:"#073590",RUK:"#073590",DLH:"#05164d",BAW:"#2a5ca8",TFL:"#70cbf4",TUI:"#70cbf4",TOM:"#70cbf4",CND:"#e30613",CAI:"#e30613",SAS:"#000f9f",NOZ:"#d81939",NSZ:"#d81939",AFR:"#002157",DAL:"#c01933",UAL:"#005daa",UAE:"#d71a21",QTR:"#5c0632",THY:"#c8102e",VLG:"#ffcc00",WZZ:"#c6007e",FIN:"#0b1560",IBE:"#d7192d",SWR:"#e2001a",AUA:"#e1001a",BEL:"#00235f",EWG:"#a5027d",AEE:"#0a2240",TAP:"#e31a22",LOT:"#11397e",ICE:"#004785",ETD:"#bd8b13",CPA:"#00645a",SIA:"#f99f1c"},Ss=s=>Jx[s?.airline_icao]||"#9fb3c8";var Nt=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),kt=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:t}),pn=s=>s&&s.state!==""&&!isNaN(Number(s.state))?Number(s.state):null,Da=s=>new Date(s).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),Nd=["N","NNO","NO","ONO","O","OZO","ZO","ZZO","Z","ZZW","ZW","WZW","W","WNW","NW","NNW"],Kx=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],Qx=["Windstil","Zwak","Zwak","Matig","Matig","Vrij krachtig","Krachtig","Hard","Stormachtig","Storm","Zware storm","Zeer zware storm","Orkaan"],hc=[0,3,9,15,24,34,44,56,68,82,96,110,125],lr={"clear-night":"Helder",cloudy:"Bewolkt",fog:"Mist",hail:"Hagel",lightning:"Onweer","lightning-rainy":"Onweersbuien",partlycloudy:"Half bewolkt",pouring:"Stortregen",rainy:"Regen",snowy:"Sneeuw","snowy-rainy":"Natte sneeuw",sunny:"Zonnig",windy:"Winderig","windy-variant":"Winderig",exceptional:"Uitzonderlijk"};function dc(s){if(s==null)return null;let t=Number(s);if(s!==""&&!isNaN(t))return t;let e=String(s).trim().toUpperCase(),n=Nd.indexOf(e);return n<0&&(n=Kx.indexOf(e)),n<0?null:n*22.5}var ci=s=>Nd[Math.round(s/22.5)%16],Ld={bolt:"M13 2L4 14h7l-1 8 9-12h-7z",flame:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",plug:"M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5",sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1",drop:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",gauge:"M4 18a9 9 0 1 1 16 0 M12 13l4-4",wind:"M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8",wave:"M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 7c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0",camera:"M3 8h4l2-3h6l2 3h4v11H3z M12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z",temp:"M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7",down:"M12 5v14 M5 12l7 7 7-7",up:"M12 19V5 M5 12l7-7 7 7",solar:"M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15 M12 2v3 M5 4l1.5 1.5 M19 4l-1.5 1.5",bulb:"M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",sofa:"M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3 M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z M5 18v2 M19 18v2",pan:"M3 11h13a0 0 0 0 1 0 0 5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z M16 12h5 M7 7c0-1 1-1 1-2 M11 7c0-1 1-1 1-2",door:"M6 21V3h12v18 M3 21h18 M14 12h.01",home:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",tree:"M12 3l6 8h-3l4 6H5l4-6H6z M12 17v4",power:"M12 3v9 M6.3 7a8 8 0 1 0 11.4 0",string:"M2 6c5 5 15 5 20 0 M6 9v2 M12 10.5v2 M18 9v2 M5.2 11h1.6v3H5.2z M11.2 12.5h1.6v3h-1.6z M17.2 11h1.6v3h-1.6z",plane:"M21 15.5l-8-5V4.5a1.5 1.5 0 0 0-3 0v6l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4.5l8 2.5z",moon:"M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z",water:"M7 14a5 5 0 0 0 10 0c0-3-5-9-5-9s-5 6-5 9z"};function _e(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${(Ld[s]||Ld.sun).split(" M").map((e,n)=>`<path d="${n?"M"+e:e}"/>`).join("")}</svg>`}function hi(s,t){let e=(o="#e4eaf3",l="")=>`<path transform="${l}" d="M14 37h21a8 8 0 0 0 1.2-15.9A10.5 10.5 0 0 0 16.2 19.4 9 9 0 0 0 14 37z" fill="${o}"/>`,n=(o=24,l=24,c=8.5)=>`<g stroke="#ffc857" stroke-width="2.6" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(h=>{let d=Math.sin(h*Math.PI/180),u=Math.cos(h*Math.PI/180);return`<line x1="${o+d*(c+4)}" y1="${l-u*(c+4)}" x2="${o+d*(c+7.5)}" y2="${l-u*(c+7.5)}"/>`}).join("")}</g><circle cx="${o}" cy="${l}" r="${c}" fill="#ffc857"/>`,i=(o="")=>`<path transform="${o}" d="M31 30.5A12 12 0 1 1 20.5 13a10 10 0 0 0 10.5 17.5z" fill="#efe6c4"/>`,r=(o,l="#6fb2ff")=>`<g stroke="${l}" stroke-width="2.4" stroke-linecap="round">${Array.from({length:o},(c,h)=>{let d=17+h*(14/Math.max(1,o-1));return`<line x1="${d}" y1="40" x2="${d-2}" y2="45"/>`}).join("")}</g>`,a;switch(s){case"sunny":a=t?i("translate(4 2)"):n();break;case"clear-night":a=i("translate(4 2)");break;case"partlycloudy":a=(t?i("translate(-3 -6) scale(.8)"):n(18,17,7))+e("#e4eaf3","translate(4 3)");break;case"cloudy":a=e("#9aa7bb","translate(-6 -6) scale(.85)")+e();break;case"rainy":a=e("#c9d3e1","translate(0 -4)")+r(3);break;case"pouring":a=e("#9aa7bb","translate(0 -4)")+r(5);break;case"lightning":case"lightning-rainy":a=e("#9aa7bb","translate(0 -4)")+'<path d="M25 33l-5 8h5l-2 6 7-9h-5l2-5z" fill="#ffc857"/>';break;case"snowy":case"snowy-rainy":case"hail":a=e("#e4eaf3","translate(0 -4)")+'<g fill="#fff">'+[16,23,30].map(o=>`<circle cx="${o}" cy="42" r="2"/>`).join("")+"</g>";break;case"fog":a='<g stroke="#c9d3e1" stroke-width="3" stroke-linecap="round"><line x1="8" y1="18" x2="40" y2="18"/><line x1="12" y1="25" x2="36" y2="25"/><line x1="8" y1="32" x2="40" y2="32"/><line x1="14" y1="39" x2="34" y2="39"/></g>';break;case"windy":case"windy-variant":a='<g fill="none" stroke="#c9d3e1" stroke-width="3" stroke-linecap="round"><path d="M6 18h22a5 5 0 1 0-5-5"/><path d="M6 26h30a5 5 0 1 1-5 5"/><path d="M6 34h14"/></g>';break;default:a=e()}return`<svg viewBox="0 0 48 48" class="wx">${a}</svg>`}function xc(s){if(!(s>0))return 1;let t=Math.pow(10,Math.floor(Math.log10(s))),e=s/t;return(e<=1?1:e<=2?2:e<=2.5?2.5:e<=5?5:10)*t}function _c(s,t,e,n,i){let r=n/Math.pow(10,Math.floor(Math.log10(n))),a=r===2||r===4?4:5,o="";for(let l=0;l<=a;l++){let c=n/a*l,h=t-e.b-(t-e.t-e.b)*l/a;o+=`<line class="gl" x1="${e.l}" x2="${s-e.r}" y1="${h}" y2="${h}"/><text class="yt" x="${e.l-6}" y="${h+3.5}" text-anchor="end">${i(c)}</text>`}return o}function kd(s,t,{x0:e,x1:n,series:i,fmt:r=c=>kt(c,0),xticks:a=[],now:o,max:l}){let c={l:40,r:10,t:10,b:22},h=xc(l??Math.max(1,...i.flatMap(p=>p.pts.map(x=>x[1])))),d=p=>c.l+(p-e)/(n-e)*(s-c.l-c.r),u=p=>t-c.b-p/h*(t-c.t-c.b),f=`<svg width="${s}" height="${t}" class="chart">`+_c(s,t,c,h,r);return f+=a.map(([p,x])=>`<text class="xt" x="${d(p)}" y="${t-6}" text-anchor="middle">${x}</text>`).join(""),i.forEach((p,x)=>{let g=p.pts.filter(S=>S[0]>=e&&S[0]<=n&&S[1]!=null);if(g.length<2)return;let m="";g.forEach((S,M)=>{let y=d(S[0]).toFixed(1),C=u(Math.max(0,S[1])).toFixed(1);m+=M?p.step?`H${y}V${C}`:`L${y} ${C}`:`M${y} ${C}`}),p.fill&&(f+=`<defs><linearGradient id="g${x}${p.color.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.color}" stop-opacity="${p.fill}"/><stop offset="1" stop-color="${p.color}" stop-opacity="0"/></linearGradient></defs><path d="${m} L${d(g[g.length-1][0]).toFixed(1)} ${u(0)} L${d(g[0][0]).toFixed(1)} ${u(0)} Z" fill="url(#g${x}${p.color.slice(1)})"/>`),f+=`<path d="${m}" fill="none" stroke="${p.color}" stroke-width="${p.width||2}" ${p.dash?'stroke-dasharray="4 4"':""} stroke-linejoin="round"/>`}),o!=null&&o>e&&o<n&&(f+=`<line class="nowl" x1="${d(o)}" x2="${d(o)}" y1="${c.t}" y2="${t-c.b}"/>`),f+"</svg>"}function t_(s,t,e,{color:n="#6fb2ff",fmt:i=o=>kt(o,0),avg:r=!0,top:a}={}){let o={l:40,r:10,t:16,b:22},l=xc(Math.max(.001,...e.map(x=>x.v||0))*1.08),c=e.length,h=(s-o.l-o.r)/c,d=x=>t-o.b-x/l*(t-o.t-o.b),u=`<svg width="${s}" height="${t}" class="chart">`+_c(s,t,o,l,i),f=Math.ceil(c/Math.max(1,Math.floor((s-50)/34)));e.forEach((x,g)=>{let m=o.l+g*h+h*.18,S=h*.64,M=x.v||0,y=d(M);u+=`<rect x="${m.toFixed(1)}" y="${y.toFixed(1)}" width="${S.toFixed(1)}" height="${Math.max(0,d(0)-y).toFixed(1)}" rx="${Math.min(4,S/3)}" fill="${n}" opacity="${x.hi?1:.55}"><title>${Nt(x.title||x.label)}: ${i(M)}</title></rect>`,x.hi&&a&&(u+=`<text class="bt" x="${m+S/2}" y="${y-5}" text-anchor="middle">${a(M)}</text>`),(c-1-g)%f===0&&(u+=`<text class="xt" x="${m+S/2}" y="${t-6}" text-anchor="middle">${Nt(x.label)}</text>`)});let p=e.filter(x=>x.v!=null&&!x.hi).map(x=>x.v);if(r&&p.length){let x=p.reduce((g,m)=>g+m,0)/p.length;u+=`<line class="avg" x1="${o.l}" x2="${s-o.r}" y1="${d(x)}" y2="${d(x)}"/>`}return u+"</svg>"}function e_(s,t,e,n,{dec:i=0,minLabel:r=0}={}){let a={l:44,r:10,t:12,b:22},o=xc(Math.max(1,...n.flatMap(p=>p.vals.map(x=>x||0)))*1.05),l=e.length,c=(s-a.l-a.r)/l,h=Math.max(1,n.length),d=Math.min(46,c*.86/h),u=p=>t-a.b-p/o*(t-a.t-a.b),f=`<svg width="${s}" height="${t}" class="chart">`+_c(s,t,a,o,p=>kt(p,0));return e.forEach((p,x)=>{let g=a.l+x*c+(c-d*h)/2;n.forEach((m,S)=>{let M=m.vals[x];if(M==null)return;let y=g+S*d+1,C=u(M),T=Math.max(0,u(0)-C);f+=`<rect x="${y.toFixed(1)}" y="${C.toFixed(1)}" width="${(d-2).toFixed(1)}" height="${T.toFixed(1)}" rx="3" fill="${m.color}"><title>${Nt(m.name)} ${p}: ${kt(M,i)}</title></rect>`,M>=r&&d>=15&&T>34&&(f+=`<text class="vl" transform="translate(${y+d/2+3.5} ${C+T/2}) rotate(-90)" text-anchor="middle">${kt(M,i)}</text>`)}),f+=`<text class="xt" x="${a.l+x*c+c/2}" y="${t-6}" text-anchor="middle">${p}</text>`}),f+"</svg>"}var Na=29.530588853,n_=Date.UTC(2e3,0,6,18,14);function i_(s){let t=(+s-n_)/864e5%Na/Na;return t<0?t+1:t}function s_(s){let t=Math.floor(s*8+.5)%8;return["Nieuwe maan","Wassende sikkel","Eerste kwartier","Wassende maan","Volle maan","Afnemende maan","Laatste kwartier","Afnemende sikkel"][t]}function r_(s,t=34){let e=t+2,n=Math.cos(2*Math.PI*s),i=s<.5,r=`M${e} ${e-t} A${t} ${t} 0 0 ${i?1:0} ${e} ${e+t} A${Math.abs(n)*t} ${t} 0 0 ${i?n>0?0:1:n>0?1:0} ${e} ${e-t}Z`;return`<svg viewBox="0 0 ${2*e} ${2*e}" class="moon"><defs><radialGradient id="mg" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fbf6e2"/><stop offset="1" stop-color="#d8cfae"/></radialGradient></defs><circle cx="${e}" cy="${e}" r="${t}" fill="#2a3244"/><path d="${r}" fill="url(#mg)"/></svg>`}function yc(s,t,e){let n=new Date(s);n.setHours(0,0,0,0);let i=null,r=null,a=oi(n,t,e).alt,o=[0,-90];for(let l=2;l<=1440;l+=2){let c=new Date(+n+l*6e4),h=oi(c,t,e).alt;a<-.833&&h>=-.833&&!i&&(i=+c),a>=-.833&&h<-.833&&(r=+c),h>o[1]&&(o=[+c,h]),a=h}return{rise:i,set:r,noon:o[0],maxAlt:o[1]}}var di=class{constructor(t,e,n){this.card=t,this.cfg=e,this.el=n,this.cache={}}get hass(){return this.card._hass}st(t){return this.card._st(t)}now(){return this.card._now()}head(t,e){return`<header class="ph"><div><div class="title">${Nt(t)}</div><div class="sub">${Nt(e||"")}</div></div><div class="clock"><div class="time ptime"></div><div class="date pdate"></div></div></header>`}panel(t,e,n,i=""){return`<section class="glass pn ${t}">${e?`<div class="pt"><span>${e}</span>${i}</div>`:""}${n}</section>`}tile(t,e,n,i){return`<div class="glass tile" data-k="${t}" tabindex="0"><div class="ic" style="color:${i}">${_e(e)}</div><div class="txt"><div class="name">${Nt(n)}</div><div class="val"><span class="v">\u2014</span><span class="u"></span></div><div class="sec"></div></div></div>`}setTile(t,e,n,i){let r=this.el.querySelector(`.tile[data-k="${t}"]`);r&&(r.querySelector(".v").textContent=e,r.querySelector(".u").textContent=n||"",r.querySelector(".sec").textContent=i||"")}fmtEnt(t,e){let n=this.st(t),i=pn(n);if(i==null)return{v:n?n.state:"\u2014",u:"",n:null};let r=n.attributes.unit_of_measurement||"",a=i;return r==="W"&&Math.abs(i)>=1e3&&(a=i/1e3,r="kW"),{v:kt(a,e??(Math.abs(a)>=100?0:Math.abs(a)<10?2:1)),u:r,n:i}}w(t){let e=this.el.querySelector(t);return e?Math.max(200,e.clientWidth):600}onClickMore(t,e){let n=this.el.querySelector(t);n&&e&&n.addEventListener("click",()=>this.card._moreInfo(e))}async history(t,e){let n="h"+t,i=this.cache[n];if(i&&Date.now()-i.ts<5*6e4)return i.pts;let r=[];try{if(this.hass?.demoHistory)r=this.hass.demoHistory(t,e);else if(this.hass?.callApi){let a=await this.hass.callApi("GET",`history/period/${new Date(e).toISOString()}?filter_entity_id=${encodeURIComponent(t)}&minimal_response&no_attributes`),o=this.st(t)?.attributes.unit_of_measurement==="kW";r=(a&&a[0]||[]).map(l=>[new Date(l.last_changed||l.lu*1e3).getTime(),Number(l.state??l.s)*(o?1e3:1)]).filter(l=>!isNaN(l[1]))}}catch{r=[]}return this.cache[n]={ts:Date.now(),pts:r},r}async daily(t,e){let n="d"+t.join()+e,i=this.cache[n];if(i&&Date.now()-i.ts<15*6e4)return i.res;let r=new Date(this.now());r.setHours(0,0,0,0);let a=new Date(+r-e*864e5),o={};try{let l={type:"recorder/statistics_during_period",start_time:a.toISOString(),end_time:r.toISOString(),statistic_ids:t,period:"day",types:["change","max"]},c=this.hass?.demoWS?this.hass.demoWS(l):this.hass?.callWS?await this.hass.callWS(l):{};for(let h of t)o[h]=(c[h]||[]).map(d=>({t:typeof d.start=="number"?d.start:Date.parse(d.start),v:d.change??d.max}))}catch{o={}}return this.cache[n]={ts:Date.now(),res:o},o}_wind(){let t=this.cfg,e=this.st(t.weather)?.attributes||{},n=t.wind_direction?dc(this.st(t.wind_direction)?.state):null;if(n==null){let f=this.st(t.wind_bearing||t.weather);n=dc(f?.attributes?.wind_bearing??(f&&f.state!==""&&!isNaN(Number(f.state))?f.state:null))}let i=f=>{let p=hc.findIndex((x,g)=>f<(x+(hc[g+1]??999))/2);return p<0?12:p},r=pn(this.st(t.wind_speed)),a=pn(this.st(t.wind_kmh)),o=pn(this.st(t.wind_gust)),l=this.st(t.wind_speed)?.attributes.unit_of_measurement;r!=null&&l&&/km|m\/s|kn/.test(l)&&(a=a??(l==="m/s"?r*3.6:l==="kn"?r*1.852:r),r=null),a==null&&e.wind_speed!=null&&(a=Number(e.wind_speed)*(e.wind_speed_unit==="m/s"?3.6:1)),r==null&&a!=null&&(r=i(a)),a==null&&r!=null&&(a=hc[Math.min(12,Math.round(r))]),o==null&&e.wind_gust_speed!=null&&(o=Number(e.wind_gust_speed));let c=pn(this.st(t.wind_sea_angle)),h=c==null?null:[[135,"#d4a24c","aflandig"],[105,"#e0c48a","schuin aflandig"],[75,"#bdbdbd","langs de kust"],[45,"#81d4fa","schuin aanlandig"],[0,"#29b6f6","aanlandig"]].find(f=>c>=f[0]),d=this.st(t.wind_type),u=d&&!["unknown","unavailable",""].includes(d.state)?d.state:h?.[2];return{b:r!=null?Math.round(r):null,deg:n,kmh:a,gust:o,ang:c,color:h?.[1]||"#7fd1ff",type:u}}compass(){let t=this.el.querySelector(".compass");if(!t)return;let{b:e,deg:n,kmh:i,gust:r,color:a,type:o}=this._wind(),l=58,c=70,h=Array.from({length:16},(p,x)=>{let g=x*22.5*Math.PI/180,m=x%4===0?l-9:l-5;return`<line x1="${c+Math.sin(g)*m}" y1="${c-Math.cos(g)*m}" x2="${c+Math.sin(g)*(l-1)}" y2="${c-Math.cos(g)*(l-1)}"/>`}).join(""),d=[["N",0,"#e57373"],["O",90,"rgba(255,255,255,.6)"],["Z",180,"rgba(255,255,255,.6)"],["W",270,"#4fc3f7"]].map(([p,x,g])=>{let m=x*Math.PI/180;return`<text x="${c+Math.sin(m)*(l-18)}" y="${c+4-Math.cos(m)*(l-18)}" text-anchor="middle" fill="${g}">${p}</text>`}).join(""),u=this.cfg.compass_image?`<clipPath id="cc"><circle cx="${c}" cy="${c}" r="${l}"/></clipPath><image href="${Nt(this.cfg.compass_image)}" x="${c-l}" y="${c-l}" width="${2*l}" height="${2*l}" clip-path="url(#cc)" preserveAspectRatio="xMidYMid slice" opacity=".55" onerror="this.remove()"/>`:"",f=n!=null?`<g transform="rotate(${n} ${c} ${c})"><path d="M${c} ${c-l+26} L${c-9} ${c-l-2} L${c} ${c-l+4} L${c+9} ${c-l-2} Z" fill="${a}" style="filter:drop-shadow(0 0 6px ${a})"/><line x1="${c}" y1="${c-l+26}" x2="${c}" y2="${c-22}" stroke="${a}" stroke-width="2" stroke-dasharray="2 3" opacity=".7"/></g>`:"";t.innerHTML=`<svg viewBox="0 0 140 140" class="cmp">${u}<circle cx="${c}" cy="${c}" r="${l}" fill="none" stroke="${a}" stroke-width="3" opacity=".85"/><g class="tk">${h}</g>${d}${f}<circle cx="${c}" cy="${c}" r="20" fill="#1b2232" stroke="rgba(255,255,255,.15)"/><text x="${c}" y="${c+6}" text-anchor="middle" class="bf">${e??"\u2014"}</text></svg>
      <div class="wtxt"><div class="big2">${e!=null?`${e} Bft`:"\u2014"}</div><div class="sec">${e!=null?Qx[Math.min(12,e)]:""}${n!=null?` \xB7 uit het ${ci(n)}`:""}</div>
      <div class="sec">${i!=null?`${kt(i,0)} km/u`:""}${r!=null?` \xB7 stoten ${kt(r,0)} km/u`:""}</div>${o?`<div class="wtype" style="color:${a};border-color:${a}">${Nt(o)}</div>`:""}</div>`}destroy(){this._ro?.disconnect()}watchSize(){this._ro=new ResizeObserver(()=>{clearTimeout(this._rt),this._rt=setTimeout(()=>this.draw?.(),120)}),this._ro.observe(this.el)}},uc=class extends di{render(){let t=this.cfg;this.range=this.range||14,this.ym=this.ym||"el",this.el.innerHTML=this.head(t.name||"Energie","Stroom, gas en zonnepanelen")+`
      <div class="grid g4">
        ${this.tile("power","plug","Vermogen nu","#7fd1ff")}
        ${this.tile("el","bolt","Stroom vandaag","#ffd27a")}
        ${this.tile("gas","flame","Gas vandaag","#ff9f6b")}
        ${this.tile("sol","solar",t.solar_today?"Zon vandaag":"Zon vandaag (schatting)","#ffc857")}
        ${this.panel("s3 pday","Vermogen vandaag",'<div class="ch" data-ch="day"></div><div class="lg"><i style="background:#7fd1ff"></i>Verbruik <i style="background:#ffc857"></i>Zon, heldere lucht</div>')}
        ${this.panel("s1 pdev","Verbruikers nu",'<div class="devs"></div>')}
        ${this.panel("s2 pel","Stroom per dag",'<div class="ch" data-ch="el"></div><div class="lg sum" data-s="el"></div>',this.seg())}
        ${this.panel("s2 pgas","Gas per dag",'<div class="ch" data-ch="gas"></div><div class="lg sum" data-s="gas"></div>')}
        ${this.hasStats()?this.panel("s4 pyears",this.ym==="gas"?"Gas per maand, per jaar":"Stroom per stookseizoen (okt t/m apr)",'<div class="ylg"></div><div class="ch" data-ch="years"></div><div class="ytot"></div>',this.seg("ym",[["el","Stroom"],["gas","Gas"]],this.ym)):""}
        ${t.notes?this.panel("s4 pnotes","Wat veranderde er",this.notes(t.notes)):""}
      </div>`;let e={power:t.power,el:t.electricity_today,gas:t.gas_today,sol:t.solar_today};for(let[n,i]of Object.entries(e))this.onClickMore(`.tile[data-k="${n}"]`,i);this.el.querySelectorAll(".seg button").forEach(n=>n.addEventListener("click",()=>{let i=this.el.closest(".dash")?.scrollTop??this.el.scrollTop;n.dataset.g==="range"?this.range=+n.dataset.v:(this.ym=n.dataset.v,this.hidden=new Set),this.render(),this.update(),this.el.scrollTop=i})),this.watchSize(),this.load()}seg(t="range",e=[[7,"7 dagen"],[14,"14 dagen"],[30,"30 dagen"]],n=this.range){return`<div class="seg">${e.map(([i,r])=>`<button data-g="${t}" data-v="${i}" class="${n===i?"on":""}">${r}</button>`).join("")}</div>`}hasStats(){let t=this.cfg;return!!(t.electricity_stats||t.gas_stats||t.history_before)}notes(t){let e=(n,i)=>`<table class="nt"><thead><tr>${n.map(r=>`<th>${Nt(r)}</th>`).join("")}</tr></thead><tbody>${i.map(r=>`<tr>${[].concat(r.when??r[0],r.what??r[1],r.effect??r[2]??[]).slice(0,n.length).map(a=>`<td>${Nt(a)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;return`<div class="notes">${t.changes?`<div>${e(["Wanneer","Wijziging","Effect"],t.changes)}</div>`:""}${t.away?`<div><div class="nsub">Afwezig (lager verbruik in die periode)</div>${e(["Wanneer","Reis"],t.away)}</div>`:""}</div>`}async dayMap(t,e,n){let i=this.cfg,r=[].concat(i[(t==="el"?"electricity":"gas")+"_stats"]||[]),a=i.history_before||{},o=a[t==="el"?"electricity":"gas"];if(!r.length&&!o)return null;let l=`m${t}${e}-${n}`;if(this.cache[l]&&Date.now()-this.cache[l].ts<30*6e4)return this.cache[l].m;let c=a.date?new Date(a.date+"T00:00:00").getTime():-1/0,h={type:"recorder/statistics_during_period",start_time:new Date(e).toISOString(),end_time:new Date(n).toISOString(),statistic_ids:[...r,...o?[o]:[]],period:"day",types:["change"]},d=new Map;try{let u=this.hass?.demoWS?this.hass.demoWS(h):this.hass?.callWS?await this.hass.callWS(h):{},f=(p,x)=>(u[p]||[]).forEach(g=>{let m=typeof g.start=="number"?g.start:Date.parse(g.start);if(m<c===x&&g.change!=null){let S=new Date(m);S.setHours(0,0,0,0),d.set(+S,(d.get(+S)||0)+g.change)}});r.forEach(p=>f(p,!1)),o&&f(o,!0)}catch{}return this.cache[l]={ts:Date.now(),m:d},d}async loadYears(){let t=new Date(this.now()),e=this.ym||"el",n,i=+t,r=[],a;if(e==="el"){let h=t.getMonth()>=6?t.getFullYear():t.getFullYear()-1;n=+new Date(h-2,9,1),a=["okt","nov","dec","jan","feb","mrt","apr"],r=[2,1,0].map(d=>({y:h-d,s0:+new Date(h-d,9,1),name:`${String(h-d).slice(2)}/${String(h-d+1).slice(2)}`,vals:Array(7).fill(null)}));var o=await this.dayMap("el",n,i);if(!o)return;for(let[d,u]of o){let f=new Date(d),p=r.find(g=>f>=new Date(g.y,9,1)&&f<new Date(g.y+1,4,1));if(!p)continue;let x=(f.getFullYear()-p.y)*12+f.getMonth()-9;p.vals[x]=(p.vals[x]||0)+u}}else{let h=t.getFullYear();n=+new Date(h-2,0,1),a=["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],r=[2,1,0].map(u=>({y:h-u,s0:+new Date(h-u,0,1),name:String(h-u),vals:Array(12).fill(null)}));var o=await this.dayMap("gas",n,i);if(!o)return;for(let[u,f]of o){let p=new Date(u),x=r.find(g=>g.y===p.getFullYear());x&&(x.vals[p.getMonth()]=(x.vals[p.getMonth()]||0)+f)}}["#90a4ae","#ffa726","#43a047"].forEach((h,d)=>{r[d].color=h});let l=r[r.length-1],c=Math.floor((+t-l.s0)/864e5);for(let h of r){let d=new Date(h.s0),u=new Date(d);u.setDate(u.getDate()+c);let f=0,p=0,x=1/0;for(let[g,m]of o)g<h.s0||!(e==="el"?g<+new Date(h.y+1,4,1):new Date(g).getFullYear()===h.y)||(f+=m,g<+u&&(p+=m),x=Math.min(x,g));Object.assign(h,{tot:f,same:p,complete:x-h.s0<3*864e5})}this.years={mode:e,cats:a,series:r,unit:e==="el"?"kWh":"m\xB3",until:new Date(l.s0+c*864e5)},this.drawYears()}drawYears(){let t=this.years,e=this.el.querySelector('[data-ch="years"]');if(!e||!t)return;this.hidden=this.hidden||new Set;let n=this.el.querySelector(".ylg");n.innerHTML=t.series.map((l,c)=>`<button data-i="${c}" class="${this.hidden.has(c)?"off":""}"><i style="background:${l.color}"></i>${Nt(l.name)}</button>`).join("")+"<span>Tik om een "+(t.mode==="el"?"seizoen":"jaar")+" aan of uit te zetten</span>",n.querySelectorAll("button").forEach(l=>l.addEventListener("click",()=>{let c=+l.dataset.i;this.hidden.has(c)?this.hidden.delete(c):this.hidden.add(c),this.drawYears()}));let i=t.series.filter((l,c)=>!this.hidden.has(c));e.innerHTML=e_(this.w('[data-ch="years"]'),300,t.cats,i,{dec:t.mode==="el"?0:1,minLabel:t.mode==="el"?120:6});let r=t.series[t.series.length-1],a=t.until.toLocaleDateString("nl-NL",{day:"numeric",month:"short"}),o=t.series.map((l,c)=>{let h=c===t.series.length-1,d=!h&&l.complete&&l.same>0?Math.round((r.same-l.same)/l.same*100):null;return`<tr><td><i style="background:${l.color}"></i>${Nt(l.name)}</td><td>${l.tot?kt(l.tot,0)+" "+t.unit:"\u2014"}${l.tot&&!l.complete?' <span class="nowtag">onvolledig</span>':""}</td><td>${l.same?kt(l.same,0)+" "+t.unit:"\u2014"}</td><td>${h?'<span class="nowtag">lopend</span>':d!=null?`<span class="${d>0?"more":"less"}">nu ${d>0?"+":""}${d}%</span>`:""}</td></tr>`}).join("");this.el.querySelector(".ytot").innerHTML=`<table class="tt"><thead><tr><th>${t.mode==="el"?"Seizoen":"Jaar"}</th><th>Totaal</th><th>Zelfde periode (t/m ${a})</th><th>Verschil</th></tr></thead><tbody>${o}</tbody></table>`}async load(){let t=this.cfg,e=new Date(this.now());e.setHours(0,0,0,0),this.pw=t.power?await this.history(t.power,+e):[];let n=[t.electricity_today,t.gas_today].filter(Boolean);this.days=n.length?await this.daily(n,this.range):{};for(let[i,r]of[["el",t.electricity_today],["gas",t.gas_today]]){let a=await this.dayMap(i,+e-this.range*864e5,+e);a&&a.size&&(this.days[r]=[...a].map(([o,l])=>({t:o,v:l})))}this.hasStats()&&this.loadYears(),this._lt=Date.now(),this.draw(),this.update()}update(){let t=this.cfg,e=this.card._solarCfg();this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.load());let n=this.fmtEnt(t.power,0);this.setTile("power",n.v,n.u,n.n!=null&&n.n<0?"teruglevering":"afname van het net");let i=this.fmtEnt(t.electricity_today,2);this.setTile("el",i.v,i.u,this._cmp("el",i.n,"kWh"));let r=this.fmtEnt(t.gas_today,2);if(this.setTile("gas",r.v,r.u,this._cmp("gas",r.n,"m\xB3")),t.solar_today){let c=this.fmtEnt(t.solar_today,2);this.setTile("sol",c.v,c.u,"")}else if(e){let c=vs(this.now(),e);this.setTile("sol",kt(bs(c,+this.now()),2),"kWh",`van ${kt(bs(c),1)} kWh bij heldere lucht`)}let a=(t.devices||[]).map(c=>({...c,n:pn(this.st(c.entity))??0})).sort((c,h)=>h.n-c.n),o=Math.max(50,...a.map(c=>c.n)),l=this.el.querySelector(".devs");l&&(l.innerHTML=a.map(c=>`<div class="dev" data-e="${Nt(c.entity)}"><div class="dn"><span>${Nt(c.name)}</span><b>${c.n>=1e3?kt(c.n/1e3,2)+" kW":kt(c.n,0)+" W"}</b></div><div class="db"><i style="width:${Math.min(100,c.n/o*100)}%;${c.n<1?"opacity:.25":""}"></i></div></div>`).join("")||'<div class="empty">Voeg <code>devices</code> toe in de configuratie.</div>',l.querySelectorAll(".dev").forEach(c=>c.addEventListener("click",()=>this.card._moreInfo(c.dataset.e))))}_cmp(t,e,n){let i=t==="el"?this.cfg.electricity_today:this.cfg.gas_today,r=(this.days?.[i]||[]).map(o=>o.v).filter(o=>o!=null);if(!r.length||e==null)return"";let a=r.reduce((o,l)=>o+l,0)/r.length;return`gemiddeld ${kt(a,1)} ${n} per dag`}draw(){this.drawYears();let t=this.cfg,e=+this.now(),n=new Date(e);n.setHours(0,0,0,0);let i=this.card._solarCfg(),r=this.el.querySelector('[data-ch="day"]');if(r){let a=[{pts:this.pw||[],color:"#7fd1ff",fill:.35,step:!0}];i&&a.push({pts:vs(e,i,15),color:"#ffc857",fill:.18,dash:!0}),r.innerHTML=kd(this.w('[data-ch="day"]'),210,{x0:+n,x1:+n+864e5,series:a,now:e,fmt:o=>o>=1e3?kt(o/1e3,1)+"k":kt(o,0),xticks:[0,3,6,9,12,15,18,21,24].map(o=>[+n+o*36e5,String(o).padStart(2,"0")])})}for(let[a,o,l,c,h]of[["el",t.electricity_today,"#ffd27a","kWh",1],["gas",t.gas_today,"#ff9f6b","m\xB3",1]]){let d=this.el.querySelector(`[data-ch="${a}"]`);if(!d)continue;let u=this.days?.[o]||[],f=pn(this.st(o)),p=[];for(let S=this.range-1;S>=0;S--){let M=+n-(S+1)*864e5,y=u.find(C=>Math.abs(C.t-M)<6*36e5);p.push({label:new Date(M).toLocaleDateString("nl-NL",{day:"numeric",month:this.range>14?"numeric":"short"}).replace(".",""),title:new Date(M).toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"}),v:y?.v??null})}p.push({label:"vandaag",v:f,hi:!0}),d.innerHTML=t_(this.w(`[data-ch="${a}"]`),180,p,{color:l,fmt:S=>kt(S,Number.isInteger(Math.round(S*1e3)/1e3)?0:1),top:S=>kt(S,2)});let x=p.slice(0,-1).map(S=>S.v).filter(S=>S!=null),g=x.reduce((S,M)=>S+M,0),m=this.el.querySelector(`.sum[data-s="${a}"]`);m&&(m.innerHTML=x.length?`Totaal ${this.range} dagen: <b>${kt(g,h)} ${c}</b> \xB7 gemiddeld <b>${kt(g/x.length,2)} ${c}</b> per dag`:"Nog geen statistieken beschikbaar")}}},fc=class extends di{render(){let t=this.cfg;this.el.innerHTML=this.head(t.name||"Weer",t.subtitle||"Egmond aan Zee")+`
      <div class="grid g4">
        ${this.panel("s2 wnow","",'<div class="now"></div>')}
        ${this.panel("s1 wwind","Wind op het strand",'<div class="compass"></div>')}
        ${this.panel("s1 wsun","Zon",'<div class="sunbox"></div>')}
        ${this.panel("s3 whour","Komende 24 uur",'<div class="hrs"></div><div class="ch" data-ch="hr"></div>')}
        ${this.panel("s1 wmoon","Maan",'<div class="moonbox"></div>')}
        ${this.panel("s4 wdays","Komende dagen",'<div class="days"></div>')}
        ${t.wind_kmh||t.wind_gust?this.panel("s4 whist","Wind afgelopen 24 uur",'<div class="ch" data-ch="wh"></div><div class="lg"><i style="background:#7fd1ff"></i>Wind <i style="background:#ffa94d"></i>Stoten <span class="whs"></span></div>'):""}
      </div>`,this.onClickMore(".wnow",t.weather),this.onClickMore(".wwind",t.wind_type||t.wind_speed||t.weather),this.onClickMore(".wsun",t.sun||"sun.sun"),this.watchSize(),this.subscribe(),this.loadWind()}async loadWind(){let t=this.cfg,e=+this.now()-24*36e5;this.wh={kmh:t.wind_kmh?await this.history(t.wind_kmh,e):[],gust:t.wind_gust?await this.history(t.wind_gust,e):[]},this._lt=Date.now(),this.drawWind()}drawWind(){let t=this.el.querySelector('[data-ch="wh"]');if(!t||!this.wh)return;let e=+this.now(),n=e-24*36e5,i=new Date(n);i.setMinutes(0,0,0);let r=[];for(let c=+i+36e5;c<=e;c+=36e5)new Date(c).getHours()%3===0&&r.push([c,String(new Date(c).getHours()).padStart(2,"0")+":00"]);t.innerHTML=kd(this.w('[data-ch="wh"]'),170,{x0:n,x1:e,now:e,series:[{pts:this.wh.kmh,color:"#7fd1ff",fill:.3},{pts:this.wh.gust,color:"#ffa94d",width:1.6}],fmt:c=>kt(c,0),xticks:r});let a=Math.max(0,...this.wh.gust.map(c=>c[1])),o=this.wh.kmh.length?this.wh.kmh.reduce((c,h)=>c+h[1],0)/this.wh.kmh.length:null,l=this.el.querySelector(".whs");l&&(l.innerHTML=`${o!=null?`\xB7 gemiddeld <b>${kt(o,0)} km/u</b>`:""}${a?` \xB7 hardste stoot <b>${kt(a,0)} km/u</b>`:""}`)}async subscribe(){this.unsub();let t=this.cfg.weather;if(!t)return;let e=this.hass?.connection,n=async i=>{if(this.hass?.demoForecast){this.fc={...this.fc,[i]:this.hass.demoForecast(i)},this.draw();return}if(e?.subscribeMessage)try{let r=await e.subscribeMessage(a=>{this.fc={...this.fc,[i]:a.forecast||[]},this.draw()},{type:"weather/subscribe_forecast",forecast_type:i,entity_id:t});this._unsubs.push(r)}catch{}};this._unsubs=[],this.fc={daily:this.st(t)?.attributes.forecast||[]},await n("daily"),await n("hourly")}unsub(){(this._unsubs||[]).forEach(t=>{try{t()}catch{}}),this._unsubs=[]}destroy(){super.destroy(),this.unsub()}update(){let t=this.cfg,e=this.st(t.weather),n=e?.attributes||{},i=this.st(t.sun||"sun.sun")?.state==="below_horizon",r=pn(this.st(t.temperature))??n.temperature,a=this.el.querySelector(".now");if(a){let o=(this.fc?.daily||[])[0];a.innerHTML=`<div class="nowl">${hi(e?.state,i)}<div><div class="big">${r!=null?kt(r,1):"\u2014"}<span>\xB0C</span></div><div class="cond">${Nt(lr[e?.state]||e?.state||"")}${o?` \xB7 max ${kt(o.temperature,0)}\xB0 min ${kt(o.templow??o.temperature,0)}\xB0`:""}</div></div></div>
        <div class="facts">
          ${n.humidity!=null?`<div>${_e("drop")}<span>Vocht</span><b>${kt(n.humidity,0)} %</b></div>`:""}
          ${n.pressure!=null?`<div>${_e("gauge")}<span>Luchtdruk</span><b>${kt(n.pressure,0)} hPa</b></div>`:""}
          ${o?.precipitation!=null?`<div>${_e("water")}<span>Neerslag vandaag</span><b>${kt(o.precipitation,1)} mm</b></div>`:""}
          ${n.uv_index!=null?`<div>${_e("sun")}<span>UV-index</span><b>${kt(n.uv_index,0)}</b></div>`:""}
          ${n.visibility!=null?`<div>${_e("wave")}<span>Zicht</span><b>${kt(n.visibility,0)} km</b></div>`:""}
        </div>`}this.compass(),this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.loadWind()),this.sun(),this.moon()}sun(){let t=this.el.querySelector(".sunbox");if(!t)return;let e=this.hass?.config||{},n=e.latitude??52.62,i=e.longitude??4.63,r=+this.now(),a=yc(r,n,i),o=oi(new Date(r),n,i),l=200,c=92,h=a.rise&&a.set?Math.max(0,Math.min(1,(r-a.rise)/(a.set-a.rise))):0,d=16+h*(l-32),u=c-14-Math.sin(h*Math.PI)*(c-30),f=r>a.rise&&r<a.set,p=a.set-a.rise,x=Math.floor(p/36e5),g=Math.round(p%36e5/6e4);t.innerHTML=`<svg viewBox="0 0 ${l} ${c}" class="sarc"><line x1="6" x2="${l-6}" y1="${c-14}" y2="${c-14}" class="hz"/><path d="M16 ${c-14} Q ${l/2} ${-c+42} ${l-16} ${c-14}" class="arc0"/>${f?`<circle cx="${d}" cy="${u}" r="7" fill="#ffc857" class="sdot"/>`:""}</svg>
      <div class="srow"><div><span>Op</span><b>${a.rise?Da(a.rise):"\u2014"}</b></div><div><span>Onder</span><b>${a.set?Da(a.set):"\u2014"}</b></div><div><span>Daglicht</span><b>${x}u ${g}m</b></div></div>
      <div class="sec c">${f?`Nu ${kt(o.alt,0)}\xB0 boven de horizon`:`Hoogste stand vandaag ${kt(a.maxAlt,0)}\xB0`}</div>`}moon(){let t=this.el.querySelector(".moonbox");if(!t)return;let e=+this.now(),n=i_(e),i=(1-Math.cos(2*Math.PI*n))/2,r=o=>{let l=(o-n+1)%1*Na;return l<.5&&(l+=Na),new Date(e+l*864e5)},a=o=>o.toLocaleDateString("nl-NL",{weekday:"short",day:"numeric",month:"short"});t.innerHTML=`<div class="mrow">${r_(n)}<div><div class="big2">${Nt(s_(n))}</div><div class="sec">${kt(i*100,0)}% verlicht</div></div></div>
      <div class="srow"><div><span>Volle maan</span><b>${a(r(.5))}</b></div><div><span>Nieuwe maan</span><b>${a(r(0))}</b></div></div>`}draw(){this.drawWind(),this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.loadWind());let t=this.st(this.cfg.sun||"sun.sun")?.state==="below_horizon",e=(this.fc?.hourly||[]).filter(o=>Date.parse(o.datetime)>=+this.now()-36e5).slice(0,25),n=this.el.querySelector(".hrs"),i=this.el.querySelector('[data-ch="hr"]');if(n&&i)if(e.length>1){let o=this.w('[data-ch="hr"]'),l=Date.parse(e[0].datetime),c=Date.parse(e[e.length-1].datetime),h=o<560?4:3;n.innerHTML=e.filter((w,b)=>b%h===0).map(w=>{let b=Date.parse(w.datetime),R=new Date(b).getHours();return`<div style="left:${40+(b-l)/(c-l)*(o-50)}px"><div class="hh">${String(R).padStart(2,"0")}</div>${hi(w.condition,R<8||R>17)}<b>${kt(w.temperature,0)}\xB0</b></div>`}).join("");let d=e.map(w=>[Date.parse(w.datetime),w.temperature]),u=e.map(w=>[Date.parse(w.datetime),w.precipitation||0]),f=Math.floor(Math.min(...d.map(w=>w[1]))-1),p=Math.ceil(Math.max(...d.map(w=>w[1]))+1),x=Math.max(2,...u.map(w=>w[1])),g={l:40,r:10,t:8,b:20},m=130,S=w=>g.l+(w-l)/(c-l)*(o-g.l-g.r),M=w=>g.t+(1-(w-f)/(p-f))*(m-g.t-g.b),y=w=>m-g.b-w/x*(m-g.t-g.b)*.7,C=Math.max(3,(o-50)/e.length*.6),T=`<svg width="${o}" height="${m}" class="chart">`;for(let w=0;w<=3;w++){let b=f+(p-f)*w/3,R=M(b);T+=`<line class="gl" x1="${g.l}" x2="${o-g.r}" y1="${R}" y2="${R}"/><text class="yt" x="${g.l-6}" y="${R+3.5}" text-anchor="end">${kt(b,0)}\xB0</text>`}T+=u.map(([w,b])=>b>0?`<rect x="${S(w)-C/2}" y="${y(b)}" width="${C}" height="${m-g.b-y(b)}" rx="2" fill="#6fb2ff" opacity=".75"><title>${kt(b,1)} mm</title></rect>`:"").join("");let P=d.map(([w,b],R)=>`${R?"L":"M"}${S(w).toFixed(1)} ${M(b).toFixed(1)}`).join(" ");T+=`<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb26b" stop-opacity=".35"/><stop offset="1" stop-color="#ffb26b" stop-opacity="0"/></linearGradient></defs><path d="${P} L${S(c)} ${m-g.b} L${S(l)} ${m-g.b}Z" fill="url(#tg)"/><path d="${P}" fill="none" stroke="#ffb26b" stroke-width="2.2"/>`;let D=u.reduce((w,b)=>w+b[1],0);T+=`<text class="xt" x="${o-g.r}" y="${m-5}" text-anchor="end">${D>0?`${kt(D,1)} mm regen verwacht`:"droog"}</text></svg>`,i.innerHTML=T}else n.innerHTML="",i.innerHTML='<div class="empty">Geen uurverwachting beschikbaar voor deze weer-entity.</div>';let r=(this.fc?.daily||[]).slice(0,7),a=this.el.querySelector(".days");if(a)if(r.length){let o=Math.min(...r.map(h=>h.templow??h.temperature)),l=Math.max(...r.map(h=>h.temperature)),c=Math.max(1,l-o);a.innerHTML=r.map((h,d)=>{let u=new Date(h.datetime),f=h.templow??h.temperature;return`<div class="day"><div class="dname">${d===0?"Vandaag":u.toLocaleDateString("nl-NL",{weekday:"short"})}</div>${hi(h.condition,!1)}<div class="tr"><span>${kt(f,0)}\xB0</span><div class="rgb"><i style="left:${(f-o)/c*100}%;right:${100-(h.temperature-o)/c*100}%"></i></div><b>${kt(h.temperature,0)}\xB0</b></div><div class="dmeta">${h.precipitation?`${kt(h.precipitation,1)} mm`:"droog"}${h.wind_speed!=null?` \xB7 ${ci(dc(h.wind_bearing)??0)} ${kt(h.wind_speed,0)}`:""}</div></div>`}).join("")}else a.innerHTML='<div class="empty">Geen dagverwachting beschikbaar.</div>'}};function a_(s,t,{x0:e,x1:n,fc:i,astro:r,past:a,now:o,events:l}){let c={l:44,r:12,t:26,b:22},h=[...i,...r,...a].filter(y=>y[0]>=e&&y[0]<=n).map(y=>y[1]),d=Math.min(-100,Math.floor((Math.min(...h,0)-10)/50)*50),u=Math.max(150,Math.ceil((Math.max(...h,0)+25)/50)*50),f=y=>c.l+(y-e)/(n-e)*(s-c.l-c.r),p=y=>c.t+(1-(y-d)/(u-d))*(t-c.t-c.b),x=`<svg width="${s}" height="${t}" class="chart">`;for(let y=d;y<=u;y+=50)x+=`<line class="gl" x1="${c.l}" x2="${s-c.r}" y1="${p(y)}" y2="${p(y)}"/><text class="yt" x="${c.l-6}" y="${p(y)+3.5}" text-anchor="end">${y}</text>`;x+=`<text class="yt" x="4" y="${c.t-12}">cm NAP</text>`,x+=`<line x1="${c.l}" x2="${s-c.r}" y1="${p(0)}" y2="${p(0)}" stroke="#9e9e9e" stroke-dasharray="4 4" opacity=".7"/><text class="yt" x="${c.l+6}" y="${p(0)-4}">NAP</text>`;let g=s<560?6:(n-e)/36e5>20?3:2,m=new Date(e);m.setMinutes(0,0,0);for(let y=+m;y<=n;y+=36e5){let C=new Date(y);C.getHours()%g||y<e||(x+=`<text class="xt" x="${f(y)}" y="${t-6}" text-anchor="middle">${C.getHours()===0?C.toLocaleDateString("nl-NL",{weekday:"short"}):String(C.getHours()).padStart(2,"0")+":00"}</text>`)}let S=y=>y.filter(C=>C[0]>=e&&C[0]<=n).map((C,T)=>`${T?"L":"M"}${f(C[0]).toFixed(1)} ${p(C[1]).toFixed(1)}`).join(" "),M=(y,C,T)=>{let P=y.filter(w=>w[0]>=e&&w[0]<=n);if(P.length<2)return"";let D=S(P);return`<defs><linearGradient id="${C}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa3ff" stop-opacity="${T}"/><stop offset="1" stop-color="#4fa3ff" stop-opacity="0"/></linearGradient></defs><path d="${D} L${f(P[P.length-1][0])} ${t-c.b} L${f(P[0][0])} ${t-c.b}Z" fill="url(#${C})"/><path d="${D}" fill="none" stroke="#4fa3ff" stroke-width="2.2"/>`};x+=M(a,"tp",.18),x+=M(i.filter(y=>y[0]>=o-6e5),"tf",.38),r.length>1&&(x+=`<path d="${S(r)}" fill="none" stroke="#b0b8c4" stroke-width="1.3" stroke-dasharray="4 4"/>`);for(let y of l){if(y.t<e||y.t>n)continue;let C=f(y.t),T=p(y.v),P=y.hw;x+=`<circle cx="${C}" cy="${T}" r="3.5" fill="#fff"/><text class="ev" x="${C}" y="${P?T-9:T+17}" text-anchor="middle">${P?"HW":"LW"} ${Da(y.t)} \xB7 ${Math.round(y.v)}</text>`}return o>e&&o<n&&(x+=`<line x1="${f(o)}" x2="${f(o)}" y1="${c.t-6}" y2="${t-c.b}" stroke="#e53935" stroke-width="1.5"/><text x="${f(o)}" y="${c.t-10}" text-anchor="middle" class="nowt">Nu</text>`),x+"</svg>"}function vc(s){let t=[];for(let n=1;n<s.length-1;n++){let[i,r]=s[n],a=!0,o=!0;for(let l=n-1;l>=0&&i-s[l][0]<=54e5;l--)s[l][1]>r&&(a=!1),s[l][1]<r&&(o=!1);for(let l=n+1;l<s.length&&s[l][0]-i<=54e5;l++)s[l][1]>=r&&(a=!1),s[l][1]<=r&&(o=!1);(a||o)&&!t.some(l=>Math.abs(l.t-i)<3*36e5)&&t.push({t:i,v:r,hw:a})}return t}var ka=s=>(s?.attributes?.Forecast||s?.attributes?.forecast||[]).map(t=>[Date.parse(t.Time??t.time??t.datetime),Number(t.Value??t.value)]).filter(t=>!isNaN(t[0])&&!isNaN(t[1])).sort((t,e)=>t[0]-e[0]),Dd=(s,t)=>`https://www.youtube-nocookie.com/embed/${encodeURIComponent(s)}?autoplay=1&mute=1&controls=${t?1:0}&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${encodeURIComponent(s)}`,pc=class extends di{render(){let t=this.cfg,e=t.webcams||[],n=[];e.forEach((i,r)=>{let a=i.group||"Webcams",o=n.find(l=>l.name===a);o||n.push(o={name:a,items:[]}),o.items.push(r)}),this.el.innerHTML=this.head(t.name||"Zee",t.subtitle||"Strand Egmond aan Zee")+`
      <div class="grid g4">
        ${this.panel("s3 stide",`${_e("wave")} Eb en vloed`,'<div class="tsum"></div><div class="ch" data-ch="tide"></div><div class="lg"><i style="background:#4fa3ff"></i>Verwacht, incl. wind <i style="background:#b0b8c4"></i>Astronomisch getij <i style="background:#e53935"></i>Nu</div>')}
        ${this.panel("s1 swind","Wind op het strand",'<div class="compass vert"></div>')}
        ${n.map(i=>`<div class="gh s4">${Nt(i.name)}</div>`+i.items.map(r=>this.panel("s2 cam",`${_e("camera")} ${Nt(e[r].name||"Webcam")}`,`<div class="cbox" data-i="${r}"></div>`,`<button class="fs" data-i="${r}" title="Groot bekijken"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`)).join("")).join("")||this.panel("s4","Webcams",'<div class="empty">Nog geen webcams ingesteld. Zet ze onder <code>webcams</code> in de configuratie.</div>')}
      </div>`,this.el.querySelectorAll(".cbox").forEach(i=>{let r=e[+i.dataset.i];r.youtube?(i.style.backgroundImage=`url(https://i.ytimg.com/vi/${encodeURIComponent(r.youtube)}/hqdefault.jpg)`,i.innerHTML=`<iframe src="${Dd(r.youtube)}" allow="autoplay; encrypted-media; picture-in-picture" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" title="${Nt(r.name||"Webcam")}"></iframe>`):r.entity?(i.innerHTML='<img alt="">',i.addEventListener("click",()=>this.card._moreInfo(r.entity))):r.iframe?i.innerHTML=`<iframe src="${Nt(r.iframe)}" allow="autoplay; fullscreen" loading="lazy" referrerpolicy="no-referrer"></iframe>`:r.url?i.innerHTML=`<img alt="" src="${Nt(r.url)}">`:i.innerHTML='<div class="camph">'+_e("camera")+"<span>Webcam</span></div>"}),this.el.querySelectorAll(".fs").forEach(i=>i.addEventListener("click",r=>{r.stopPropagation(),this.big(e[+i.dataset.i])})),this.onClickMore(".swind",t.wind_type||t.wind_speed),this.onClickMore(".tsum",t.tide_now),this.watchSize(),this.load()}big(t){let e=document.createElement("div");e.className="ovl";let n=t.youtube?Dd(t.youtube,!0):Nt(t.iframe||t.url||"");e.innerHTML=`<div class="ovw"><div class="ovh"><span>${Nt(t.name||"Webcam")}</span><button class="x" title="Sluiten">\u2715</button></div><iframe src="${n}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;let i=()=>e.remove();e.addEventListener("click",r=>{(r.target===e||r.target.closest(".x"))&&i()}),this.el.getRootNode().querySelector(".root").appendChild(e),this._ovl=e}destroy(){super.destroy(),this._ovl?.remove()}async load(){this.cfg.tide_now&&(this.past=await this.history(this.cfg.tide_now,+this.now()-7*36e5)),this._lt=Date.now(),this.draw()}update(){this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.load()),this.compass(),(this.cfg.webcams||[]).forEach((t,e)=>{let n=this.el.querySelector(`.cbox[data-i="${e}"] img`);if(n&&t.entity){let i=this.st(t.entity)?.attributes.entity_picture;i&&n.dataset.p!==i&&(n.dataset.p=i,n.src=i)}}),this.summary()}_tide(){let t=this.cfg,e=+this.now(),n=ka(this.st(t.tide_forecast)),i=ka(this.st(t.tide_astro_forecast)),r=pn(this.st(t.tide_now))??(n.length?n.reduce((d,u)=>Math.abs(u[0]-e)<Math.abs(d[0]-e)?u:d)[1]:null),a=n.find(d=>d[0]>=e+30*6e4),o=a&&r!=null?a[1]>r:null,l=pn(this.st(t.tide_astro_now)),c=[];for(let[d,u]of[[t.high_water,!0],[t.low_water,!1]]){let f=this.st(d),p=Date.parse(f?.attributes?.Expected_Peak_Time||"");f&&!isNaN(p)&&c.push({t:p,v:pn(f),hw:u})}let h=vc([...(this.past||[]).filter(d=>d[0]<(n[0]?.[0]??1/0)),...n]);return{fc:n,astro:i,cur:r,rising:o,surge:r!=null&&l!=null?r-l:null,evs:c.sort((d,u)=>d.t-u.t),ext:h,now:e}}summary(){let t=this.el.querySelector(".tsum");if(!t)return;let e=this.cfg,n=this._tide(),i=this.st(e.tide_phase)?.state,r=n.evs.length?n.evs:n.ext.filter(l=>l.t>n.now).slice(0,2),a=this.fmtEnt(e.sea_temperature,1);t.innerHTML=`<div class="tstat ${n.rising?"up":"down"}"><div class="tico">${n.rising==null?_e("wave"):n.rising?_e("up"):_e("down")}</div><div><div class="big2">${n.rising==null?Nt(i||"\u2014"):n.rising?"Vloed":"Eb"}<span class="tsub">${n.rising==null?"":n.rising?" \xB7 opkomend":" \xB7 afgaand"}</span></div><div class="sec">${i&&n.rising!=null?Nt(i)+" \xB7 ":""}${n.surge!=null?`wind-opzet ${n.surge>0?"+":""}${kt(n.surge,0)} cm t.o.v. astronomisch`:""}</div></div></div>
      <div class="chips"><div><span>Waterstand nu</span><b>${n.cur!=null?kt(n.cur,0):"\u2014"} <small>cm NAP</small></b></div>${r.map(l=>`<div><span>${l.hw?"Hoogwater":"Laagwater"}</span><b>${Da(l.t)} <small>${l.v!=null?kt(l.v,0)+" cm":""}</small></b></div>`).join("")}${e.sea_temperature?`<div class="seat"><span>Zeewater</span><b>${a.v} <small>${a.u||"\xB0C"}</small></b></div>`:""}</div>`;let o=t.querySelector(".seat");o&&o.addEventListener("click",l=>{l.stopPropagation(),this.card._moreInfo(e.sea_temperature)})}draw(){this.summary();let t=this.el.querySelector('[data-ch="tide"]');if(!t)return;let e=this._tide();if(!e.fc.length&&!(this.past||[]).length){t.innerHTML='<div class="empty">Geen getijverwachting gevonden. Controleer <code>tide_forecast</code> in de configuratie.</div>';return}let n=new Date(e.now);n.setMinutes(0,0,0);let i=+n-6*36e5,r=i+30*36e5,a=e.ext.map(o=>{let l=e.evs.find(c=>Math.abs(c.t-o.t)<72e5&&c.hw===o.hw);return l&&l.v!=null?l:o});t.innerHTML=a_(this.w('[data-ch="tide"]'),250,{x0:i,x1:r,fc:e.fc,astro:e.astro,past:(this.past||[]).filter(o=>o[0]<=e.now),now:e.now,events:a})}},mc=class extends di{constructor(...t){super(...t),this.opt={}}ents(){return(this.cfg.rooms||[]).flatMap(t=>(t.lights||[]).map(e=>typeof e=="string"?{entity:e}:e))}ls(t){let e=this.st(t),n=this.opt[t];if(n&&n.until>Date.now())return{on:n.on,pct:n.pct??(e?.attributes.brightness!=null?Math.round(e.attributes.brightness/2.55):null),st:e};delete this.opt[t];let i=e?.attributes.brightness;return{on:e?.state==="on",pct:e?.state==="on"&&i!=null?Math.max(1,Math.round(i/2.55)):null,st:e}}dimmable(t){let e=this.st(t),n=e?.attributes.supported_color_modes;return/^light\./.test(t)&&!!e&&(!n||n.some(i=>i!=="onoff"))}render(){let t=this.cfg.rooms||[],e=t.map((r,a)=>[r,a]).filter(([r])=>!r.outside),n=t.map((r,a)=>[r,a]).filter(([r])=>r.outside),i=([r,a])=>`
      <section class="glass lroom" data-r="${a}">
        <div class="lrh"><span class="lri">${_e(r.icon||(r.outside?"tree":"bulb"))}</span><span class="lrn"><b>${Nt(r.name)}</b><small></small></span>
          <button class="sw" aria-label="${Nt(r.name)} aan of uit"><i></i></button></div>
        <div class="lgrid">${(r.lights||[]).map(o=>{let l=typeof o=="string"?{entity:o}:o;return`
          <button class="lt" data-e="${Nt(l.entity)}"><span class="lf"></span><span class="lti">${_e(l.icon||(/^switch\./.test(l.entity)?"string":"bulb"))}</span><span class="ltt"><b>${Nt(l.name||l.entity)}</b><small></small></span></button>`}).join("")}</div>
      </section>`;this.el.innerHTML=`${this.head(this.cfg.title||"Lichten","")}
      <div class="lbar"><div class="lsum"></div><button class="alloff">${_e("power")}<span>Alles uit</span></button></div>
      ${e.length?`<div class="gh">Binnen</div><div class="lrooms">${e.map(i).join("")}</div>`:""}
      ${n.length?`<div class="gh">Buiten</div><div class="lrooms">${n.map(i).join("")}</div>`:""}
      <div class="lhint">Tik om aan of uit te zetten \xB7 sleep opzij om te dimmen \xB7 houd vast voor meer</div>`,this.el.querySelector(".alloff").addEventListener("click",()=>this.set(this.ents().map(r=>r.entity).filter(r=>this.ls(r).on),!1)),this.el.querySelectorAll(".lroom").forEach(r=>{let a=t[+r.dataset.r],o=(a.lights||[]).map(l=>typeof l=="string"?l:l.entity);r.querySelector(".sw").addEventListener("click",()=>{let l=o.some(c=>this.ls(c).on);this.set(o,!l)})}),this.el.querySelectorAll(".lt").forEach(r=>this.bindTile(r))}set(t,e,n){if(!t.length)return;let i={};t.forEach(r=>{(i[r.split(".")[0]]=i[r.split(".")[0]]||[]).push(r),this.opt[r]={on:e,pct:e?n:null,until:Date.now()+4e3}});for(let[r,a]of Object.entries(i)){let o={entity_id:a};e&&n!=null&&r==="light"&&(o.brightness_pct=n),this.hass?.callService(r,e?"turn_on":"turn_off",o)}this.update()}bindTile(t){let e=t.dataset.e,n=null,i=0,r=!1,a=null,o=1,l=!1;t.addEventListener("pointerdown",h=>{n=h.clientX;let d=this.ls(e);i=d.on?d.pct??100:0,r=!1,l=!1,o=t.clientWidth,a=setTimeout(()=>{a=null,l||(n=null,this.card._moreInfo(e))},550)}),t.addEventListener("pointermove",h=>{if(n==null)return;let d=h.clientX-n;if(!r&&Math.abs(d)>10&&this.dimmable(e)&&(r=!0,t.setPointerCapture(h.pointerId),t.classList.add("dimming")),Math.abs(d)>6&&(l=!0,clearTimeout(a),a=null),r){let u=Math.max(1,Math.min(100,Math.round(i+d/o*100)));this.opt[e]={on:!0,pct:u,until:Date.now()+4e3},this.paint(t)}});let c=h=>{if(clearTimeout(a),a=null,n==null)return;if(n=null,t.classList.remove("dimming"),r){this.set([e],!0,this.opt[e]?.pct??100);return}if(l||h.type==="pointercancel")return;let d=this.ls(e);d.st&&d.st.state!=="unavailable"&&this.set([e],!d.on)};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("contextmenu",h=>h.preventDefault())}paint(t){let e=t.dataset.e,n=this.ls(e),i=!n.st||n.st.state==="unavailable";t.classList.toggle("on",n.on),t.classList.toggle("un",i),t.querySelector(".lf").style.width=n.on?`${n.pct??100}%`:"0%",t.querySelector("small").textContent=i?n.st?"Niet bereikbaar":"Niet gevonden":n.on?n.pct!=null?`${n.pct}%`:"Aan":"Uit"}update(){if(!this.hass)return;this.el.querySelectorAll(".lt").forEach(a=>this.paint(a));let t=this.cfg.rooms||[],e=0,n=0,i=0,r=0;this.el.querySelectorAll(".lroom").forEach(a=>{let o=t[+a.dataset.r],l=(o.lights||[]).map(h=>typeof h=="string"?h:h.entity),c=l.filter(h=>this.ls(h).on).length;e+=c,n+=l.length,o.outside?r+=c:i+=c,a.classList.toggle("on",c>0),a.querySelector(".sw").classList.toggle("on",c>0),a.querySelector(".lrn small").textContent=c?`${c} van ${l.length} aan`:l.length>1?"Alles uit":"Uit"}),this.el.querySelector(".ph .sub").textContent=e?`${e} van ${n} lampen aan`:"Alle lampen zijn uit",this.el.querySelector(".lsum").innerHTML=`<span class="${i?"lit":""}"><i></i>Binnen <b>${i?i+" aan":"uit"}</b></span><span class="${r?"lit":""}"><i></i>Buiten <b>${r?r+" aan":"uit"}</b></span>`,this.el.querySelector(".alloff").disabled=!e}},ar=.3048,o_=1.852;function or(){try{return JSON.parse(localStorage.getItem("huis3d-flights")||"{}")}catch{return{}}}function Ni(s){let t=String(s&&(s.aircraft_model||s.aircraft_code)||"").trim(),e=t.match(/^(Airbus A3\d\d)-\d{2,3}(N)?/);return e?e[1]+(e[2]?"neo":""):(e=t.match(/^(Boeing 7\d7)-(\d)[0-9A-Z]{2}(\(ER\)|ER)?/),e?`${e[1]}-${e[2]}00${e[3]?"ER":""}`:(e=t.match(/^(Boeing 737 MAX \d+)/),e?e[1]:t.replace(/STD$|LR$/,"")))}function mn(s){return s&&s.distance!=null?Math.hypot(s.distance,(s.altitude||0)*ar/1e3):null}var Ua=s=>s.s!=null?s.s:s.d!=null&&s.d<99?Math.hypot(s.d,(s.h||0)/1e3):99;function Ud(s){if(!Array.isArray(s)||!s.length)return;let t=or(),e=Date.now(),n=!1;for(let r of s){if(!r?.id||r.on_ground)continue;let a=t[r.id],o=mn(r);if(a){r.distance!=null&&r.distance<a.d&&(a.d=Math.round(r.distance*10)/10,n=!0),o!=null&&(a.s==null||o<a.s)&&(a.s=Math.round(o*10)/10,a.h=Math.round(r.altitude*ar),n=!0);continue}t[r.id]={t:e,n:r.flight_number||r.callsign||"?",c:r.callsign||"",a:r.airline_short||r.airline||"",i:r.airline_icao||"",m:r.aircraft_model||r.aircraft_code||"",o:r.airport_origin_city||r.airport_origin_code_iata||"",oc:r.airport_origin_code_iata||"",ds:r.airport_destination_city||r.airport_destination_code_iata||"",dc:r.airport_destination_code_iata||"",d:r.distance!=null?Math.round(r.distance*10)/10:99,h:r.altitude!=null?Math.round(r.altitude*ar):null,s:o!=null?Math.round(o*10)/10:null},n=!0}if(!n)return;let i=e-60*864e5;for(let[r,a]of Object.entries(t))a.t<i&&delete t[r];try{localStorage.setItem("huis3d-flights",JSON.stringify(t))}catch{}}var gc=class extends di{constructor(...t){super(...t),this.range=7,this.sel=null,this.only=!0}aud(){return this.cfg.audible_km||5}hears(t){let e=mn(t);return!t.on_ground&&e!=null&&e<=this.aud()}ent(){return this.cfg.entity||"sensor.flightradar24_current_in_area"}flights(){return(this.st(this.ent())?.attributes.flights||[]).filter(t=>t&&t.latitude!=null)}render(){let t=this.cfg;this.el.innerHTML=this.head(t.name||"Vliegtuigen","")+`
      <div class="grid g4">
        ${this.panel("s2 fnow",`${_e("plane")} Nu boven ons`,'<div class="fnw"><div class="fstage"></div><div class="finfo"></div></div>','<span class="fsrc"></span>')}
        ${this.panel("s2 fradar",`${_e("gauge")} Radar`,'<div class="frw"><svg class="frs" viewBox="-110 -110 220 220"><defs><clipPath id="frc"><circle r="100"/></clipPath><radialGradient id="frbg"><stop offset="0" stop-color="#1d3a2c" stop-opacity=".25"/><stop offset="1" stop-color="#0c1512" stop-opacity=".1"/></radialGradient></defs><g class="frmap"></g><g class="frsw" clip-path="url(#frc)"></g><g class="frdyn"></g><g class="frwind"></g></svg><div class="flist"></div></div>','<div class="seg frf"><button data-f="1" class="on">Hoorbaar</button><button data-f="0">Alles</button></div>')}
        ${this.tile("cnt","plane","Nu boven huis","#ffc857")}
        ${this.tile("today","chart","Vandaag overgekomen","#ffc857")}
        ${this.tile("low","down","Laagste vandaag","#ffc857")}
        ${this.tile("busy","sun","Drukste uur vandaag","#ffc857")}
        ${this.panel("s2 ftop",`${_e("chart")} Vaakst overgekomen`,'<div class="ftl"></div>','<div class="seg frng"><button data-r="1">24 u</button><button data-r="7" class="on">7 d</button><button data-r="30">30 d</button></div>')}
        ${this.panel("s1 fair",`${_e("plane")} Maatschappijen`,'<div class="fal"></div>')}
        ${this.panel("s1 fams",`${_e("wind")} Schiphol`,'<div class="fap"></div>')}
      </div>
      <div class="lhint">Data: Flightradar24 \xB7 hoorbaar = binnen ${kt(this.aud(),0)} km schuine afstand van het huis \xB7 de lijst groeit vanzelf zolang het dashboard aanstaat</div>`,this.el.querySelectorAll(".frf button").forEach(e=>e.addEventListener("click",()=>{this.only=e.dataset.f==="1",this.el.querySelectorAll(".frf button").forEach(n=>n.classList.toggle("on",n===e)),this.update()})),this._mapKey="",this.el.querySelectorAll(".frng button").forEach(e=>e.addEventListener("click",()=>{this.range=+e.dataset.r,this.el.querySelectorAll(".frng button").forEach(n=>n.classList.toggle("on",n===e)),this.updTop()})),this.el.querySelector(".flist").addEventListener("click",e=>{let n=e.target.closest("[data-id]");n&&(this.sel=n.dataset.id===this.sel?null:n.dataset.id,this.update())}),this.el.querySelector(".frs").addEventListener("click",e=>{let n=e.target.closest("[data-id]");n&&(this.sel=n.dataset.id,this.update())}),this.el.querySelector(".fstage").addEventListener("click",()=>this.card._moreInfo(this.ent())),this.updTop()}cur(t){if(this.sel){let e=t.find(n=>n.id===this.sel);if(e)return e;this.sel=null}return t.filter(e=>!e.on_ground).sort((e,n)=>mn(e)-mn(n))[0]||null}update(){if(!this.hass)return;if(!this.st(this.ent())){this.el.querySelector(".finfo").innerHTML=`<div class="empty">Sensor <code>${Nt(this.ent())}</code> niet gevonden. Installeer de Flightradar24-integratie.</div>`;return}let e=this.flights(),n=e.filter(p=>!p.on_ground),i=this.cur(e);this.el.querySelector(".ph .sub").textContent=n.length?`${n.filter(p=>this.hears(p)).length} boven het huis \xB7 ${n.length} in de buurt`:"Even geen vliegtuigen in de buurt",this.stage(i),this.el.querySelector(".fsrc").textContent=i?this.sel?"gekozen":"dichtstbij":"";let r=this.el.querySelector(".finfo");if(!i)r.innerHTML='<div class="empty">Er vliegt nu niets binnen de straal. Zodra er een vliegtuig in de buurt is, verschijnt het hier.</div>';else{let p=Ss(i),x=i.altitude!=null?Math.round(i.altitude*ar):null,g=i.vertical_speed||0,m=i.ground_speed!=null?Math.round(i.ground_speed*o_):null;r.innerHTML=`
        <div class="fhd"><span class="fal1" style="background:${p}"></span><div><div class="fcs">${Nt(i.flight_number||i.callsign||"\u2014")}</div><div class="sec">${Nt(i.airline_short||i.airline||"")}${i.callsign&&i.flight_number?" \xB7 "+Nt(i.callsign):""}</div></div></div>
        <div class="froute"><div><b>${Nt(i.airport_origin_code_iata||"\u2014")}</b><small>${Nt(i.airport_origin_city||"")}</small></div><div class="fline">${_e("plane")}</div><div><b>${Nt(i.airport_destination_code_iata||"\u2014")}</b><small>${Nt(i.airport_destination_city||"")}</small></div></div>
        <div class="fgrid">
          <div><span>Hoogte</span><b>${x!=null?kt(x,0)+" m":"\u2014"}</b><small>${g>300?"\u2197 stijgt":g<-300?"\u2198 daalt":"kruist"}</small></div>
          <div><span>Snelheid</span><b>${m!=null?kt(m,0)+" km/u":"\u2014"}</b><small>${i.heading!=null?"koers "+ci(i.heading):""}</small></div>
          <div><span>Afstand</span><b>${i.distance!=null?kt(i.distance,1)+" km":"\u2014"}</b><small>${i.closest_distance!=null?"dichtstbij "+kt(i.closest_distance,1):""}</small></div>
          <div><span>Toestel</span><b>${Nt(i.aircraft_code||"\u2014")}</b><small>${Nt(i.aircraft_registration||"")}</small></div>
        </div>`}this.radar(e,i);let a=Object.values(or()),o=new Date(this.now());o.setHours(0,0,0,0);let l=a.filter(p=>p.t>=+o&&Ua(p)<=this.aud()),c=n.filter(p=>this.hears(p));this.setTile("cnt",String(c.length),"",`${n.length} in de buurt`),this.setTile("today",String(l.length),"vluchten",l.length?`${new Set(l.map(p=>p.i||p.a)).size} maatschappijen`:"telt vanaf nu");let h=a.filter(p=>p.t>=+o),d=h.filter(p=>p.h!=null&&p.h>0).sort((p,x)=>p.h-x.h)[0];this.setTile("low",d?kt(d.h,0):"\u2014",d?"m":"",d?`${d.n}${d.ds?" \u2192 "+d.ds:""}`:"");let u=new Array(24).fill(0);h.forEach(p=>u[new Date(p.t).getHours()]++);let f=u.indexOf(Math.max(...u));this.setTile("busy",h.length?`${String(f).padStart(2,"0")}:00`:"\u2014","",h.length?`${u[f]} vluchten in de buurt`:""),this.updAirport(),Date.now()-(this._topAt||0)>6e4&&this.updTop()}stage(t){let e=this.el.querySelector(".fstage"),n=t&&(t.aircraft_photo_large||t.aircraft_photo_medium||t.aircraft_photo_small),i=t?t.id+"|"+(n||""):"";if(i===this._stageKey)return;if(this._stageKey=i,!t){e.innerHTML=`<div class="fpic"><div class="fsil">${_e("plane")}</div></div>`;return}let r=`<div class="fcap"><div class="fty1">${Nt(Ni(t)||"Onbekend toestel")}</div><div class="sec">${Nt([t.aircraft_model!==Ni(t)?t.aircraft_model:"",t.aircraft_registration,t.airline_short].filter(Boolean).join(" \xB7 "))}</div></div>`;e.innerHTML=n?`${r}<div class="fpic has"><img class="fbig" src="${Nt(n)}" alt="" referrerpolicy="no-referrer" onerror="this.parentNode.classList.remove('has');this.remove()"><div class="fsil" style="color:${Ss(t)}">${_e("plane")}</div></div>`:`${r}<div class="fpic"><div class="fsil" style="color:${Ss(t)}">${_e("plane")}</div></div>`}proj(){let t=this.cfg.radar_km||55,e=this.hass.config||{},n=e.latitude??52.62,i=e.longitude??4.63,r=111.32*Math.cos(n*Math.PI/180),a=110.57,o=(d,u)=>[(u-i)*r,-(d-n)*a],l=Math.log(1+t/3),c=d=>100*Math.log(1+d/3)/l;return{R:t,lat0:n,lon0:i,km:o,m:(d,u)=>{let[f,p]=o(d,u),x=Math.hypot(f,p);if(x<1e-6)return[0,0];let g=c(x);return[f/x*g,p/x*g]},rk:c}}drawMap(t){let{m:e,rk:n,lat0:i,lon0:r}=t,a=y=>y.map(C=>C.toFixed(1)).join(","),o=(y,C=6)=>{let T=[];for(let P=0;P<y.length-1;P++)for(let D=0;D<C;D++){let w=D/C;T.push(e(y[P][0]+(y[P+1][0]-y[P][0])*w,y[P][1]+(y[P+1][1]-y[P][1])*w))}return T.push(e(...y[y.length-1])),T.map(a).join(" ")},l=[[53.3,4.85],[52.96,4.72],[52.77,4.655],[52.7,4.638],[52.62,4.622],[52.54,4.596],[52.46,4.565],[52.37,4.52],[52.24,4.43],[52,4.2]];{let y=r-.004-4.622;Math.abs(i-52.62)<.08&&Math.abs(y)<.05&&l.forEach(C=>{C[1]+=y})}let h=`<g clip-path="url(#frc)"><circle r="100" fill="url(#frbg)"/>
      <polygon points="${o(l,10)} -400,400 -400,-400" fill="rgba(60,130,210,.07)"/>
      <polyline points="${o([[52.468,4.58],[52.47,4.66],[52.43,4.75],[52.415,4.85],[52.38,4.92]],6)}" fill="none" stroke="rgba(60,130,210,.18)" stroke-width="1.4"/>`,d=e(52.3086,4.7639),u=t.km(52.3086,4.7639),f=1.5,p=(y,C)=>{let T=t.km(y,C);return[d[0]+(T[0]-u[0])*f,d[1]+(T[1]-u[1])*f]},x=[[52.3629,4.7119,52.3286,4.7089,1],[52.3313,4.74,52.2905,4.7373,1],[52.3211,4.7802,52.2907,4.7778],[52.288,4.7342,52.3043,4.7777],[52.3166,4.7463,52.3184,4.7972],[52.3001,4.7832,52.3135,4.8028]],g="",m="";for(let[y,C,T,P,D]of x){let w=p(y,C),b=p(T,P);g+=`<line class="frw1" x1="${w[0].toFixed(1)}" y1="${w[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`}h+=`${m}<circle cx="${d[0].toFixed(1)}" cy="${d[1].toFixed(1)}" r="${(5.2*f).toFixed(1)}" fill="rgba(255,255,255,.07)"/>${g}<text x="${(d[0]+10).toFixed(1)}" y="${(d[1]-3).toFixed(1)}" class="frap">Schiphol</text></g>`;let S=this.aud();h+=`<circle r="${n(S).toFixed(1)}" fill="rgba(255,200,87,.035)" stroke="rgba(255,200,87,.25)" stroke-dasharray="2 2"/>`;for(let y of[1,10,25])h+=`<circle r="${n(y).toFixed(1)}" fill="none" stroke="rgba(255,255,255,.1)"/>${y===1?"":`<text x="${(n(y)*.7071+1.5).toFixed(1)}" y="${(-n(y)*.7071).toFixed(1)}" class="frk">${y} km</text>`}`;h+=`<circle r="100" fill="none" stroke="rgba(120,255,170,.15)"/>
      ${Array.from({length:36},(y,C)=>{let T=C*10*Math.PI/180,P=C%9===0?6:3;return`<line x1="${(Math.sin(T)*100).toFixed(1)}" y1="${(-Math.cos(T)*100).toFixed(1)}" x2="${(Math.sin(T)*(100-P)).toFixed(1)}" y2="${(-Math.cos(T)*(100-P)).toFixed(1)}" stroke="rgba(120,255,170,.18)" stroke-width=".6"/>`}).join("")}
      <text x="0" y="-103" class="frn">N</text>
      <g class="frhome"><circle r="2.6" fill="#ffc857"/><text x="4" y="-4" class="frt home">Thuis</text></g>`,this.el.querySelector(".frmap").innerHTML=h;let M="";for(let y=0;y<18;y++){let C=-(y+1)*2.2*Math.PI/180,T=-y*2.2*Math.PI/180;M+=`<path d="M0 0 L${(Math.sin(C)*100).toFixed(2)} ${(-Math.cos(C)*100).toFixed(2)} A100 100 0 0 1 ${(Math.sin(T)*100).toFixed(2)} ${(-Math.cos(T)*100).toFixed(2)} Z" fill="rgba(120,255,170,${(.09*(1-y/18)).toFixed(3)})"/>`}this.el.querySelector(".frsw").innerHTML=`<g>${M}<line x1="0" y1="0" x2="0" y2="-100" stroke="rgba(160,255,190,.35)" stroke-width=".7"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${this.cfg.sweep_s||9}s" repeatCount="indefinite"/></g>`}radar(t,e){let n=this.proj(),i=[n.R,n.lat0,n.lon0,this.aud()].join("|");i!==this._mapKey&&(this._mapKey=i,this.drawMap(n));let r=c=>n.m(c.latitude,c.longitude),a="",o=t.filter(c=>!this.only||this.hears(c)||e&&c.id===e.id);for(let c of o){let[h,d]=r(c);if(Math.hypot(h,d)>104)continue;let u=e&&c.id===e.id,f=Ss(c),p=this.hears(c),x=(c.coordinates||[]).slice(-25).map(g=>n.m(g[0],g[1]));x.length>1&&(a+=`<polyline points="${x.map(g=>g.map(m=>m.toFixed(1)).join(",")).join(" ")} ${h.toFixed(1)},${d.toFixed(1)}" fill="none" stroke="${u?f:"rgba(255,255,255,.18)"}" stroke-width="${u?1.4:.8}" clip-path="url(#frc)"/>`),p&&(a+=`<circle cx="${h.toFixed(1)}" cy="${d.toFixed(1)}" r="5" fill="none" stroke="#ffc857" stroke-width=".8"><animate attributeName="r" values="5;13" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="1.6s" repeatCount="indefinite"/></circle>`),a+=`<g data-id="${Nt(c.id)}" class="frp${u?" on":""}" transform="translate(${h.toFixed(1)} ${d.toFixed(1)}) rotate(${c.heading||0})" opacity="${p||u?1:.55}"><circle r="9" fill="transparent"/><path d="M0 -6 L1.2 -1.5 L6 1.5 L6 2.6 L1.2 1.4 L1 4.4 L2.6 5.6 L2.6 6.4 L0 5.6 L-2.6 6.4 L-2.6 5.6 L-1 4.4 L-1.2 1.4 L-6 2.6 L-6 1.5 L-1.2 -1.5 Z" fill="${u?"#fff":c.on_ground?"#777":f}" stroke="rgba(0,0,0,.5)" stroke-width=".5" transform="scale(${u?1.3:1})"/></g>`,(u||p)&&(a+=`<text x="${(h+8).toFixed(1)}" y="${(d-6).toFixed(1)}" class="frl">${Nt(c.flight_number||c.callsign||"")}</text>`)}this.el.querySelector(".frdyn").innerHTML=a,this.windMark();let l=t.filter(c=>!c.on_ground&&(!this.only||this.hears(c))).sort((c,h)=>mn(c)-mn(h));this.el.querySelector(".flist").innerHTML=l.length?l.slice(0,8).map(c=>`
      <button data-id="${Nt(c.id)}" class="${e&&c.id===e.id?"on":""}"><i style="background:${Ss(c)}"></i><b>${Nt(c.flight_number||c.callsign||"\u2014")}${this.hears(c)?" <em>hoorbaar</em>":""}</b>
      <span>${Nt(c.airport_origin_code_iata||"?")} \u2192 ${Nt(c.airport_destination_code_iata||"?")}</span><small>${c.altitude!=null?kt(c.altitude*ar,0)+" m hoog":""} \xB7 ${kt(c.distance||0,1)} km</small>${Ni(c)?`<small class="fty">${Nt(Ni(c))}</small>`:""}</button>`).join(""):`<div class="empty">${this.only?"Nu niets hoorbaar boven het huis.":"Geen vliegtuigen"}</div>`}windMark(){let t=this.el.querySelector(".frwind");if(!t)return;let e=this.cfg.weather||this.cfg.wind_direction?this.cfg:this.card._wxCfg?.()||{},{deg:n,b:i,color:r}=this._wind.call({cfg:e,st:h=>this.st(h)});if(n==null){let h=this.st((this.cfg.airport_prefix||"sensor.flightradar24_")+"airport_wind_direction"),d=Number(h?.state);h&&h.state!==""&&!isNaN(d)&&(n=d)}let a=this.el.querySelector(".frn");a&&(a.style.opacity=n!=null&&(n<14||n>346)?0:"");let o=`${n}|${i}|${r}`;if(o===this._windKey)return;if(this._windKey=o,n==null){t.innerHTML="";return}let l=`${ci(n)}${i!=null?` ${i}`:""}`,c=n>90&&n<270;t.innerHTML=`<g transform="rotate(${n})"><path d="M0 -91 L-5 -106 L0 -102.5 L5 -106 Z" fill="${r}" stroke="rgba(0,0,0,.45)" stroke-width=".5" style="filter:drop-shadow(0 0 3px ${r})"/>
      <text y="${c?-82:-84}" class="frwl" fill="${r}" transform="${c?"rotate(180 0 -85)":""}">${Nt(l)}</text></g><title>Wind uit het ${ci(n)}${i!=null?`, ${i} Bft`:""}</title>`}updTop(){this._topAt=Date.now();let t=Date.now()-this.range*864e5,e=Object.values(or()).filter(h=>h.t>=t&&Ua(h)<=this.aud()),n={};for(let h of e){let d=h.n,u=n[d]=n[d]||{n:h.n,a:h.a,i:h.i,o:h.o,ds:h.ds,m:h.m,k:0,last:0,d:99};u.k++,u.last=Math.max(u.last,h.t),u.d=Math.min(u.d,h.d),h.m&&(u.m=h.m)}let i=Object.values(n).sort((h,d)=>d.k-h.k||d.last-h.last).slice(0,10),r=h=>{let d=Math.round((Date.now()-h)/6e4);return d<60?`${d} min geleden`:d<1440?`${Math.round(d/60)} uur geleden`:`${Math.round(d/1440)} d geleden`},a=Math.max(1,...i.map(h=>h.k));this.el.querySelector(".ftl").innerHTML=i.length?`<table class="nt ftt"><tr><th>Vlucht</th><th>Route</th><th>Toestel</th><th>Keer</th><th>Laatst</th></tr>${i.map(h=>`
      <tr><td><i style="background:#ffc857"></i><b>${Nt(h.n)}</b><small>${Nt(h.a)}</small></td><td>${Nt(h.o||"?")} \u2192 ${Nt(h.ds||"?")}</td><td>${Nt(h.m)}</td>
      <td><span class="fk"><i style="width:${h.k/a*100}%"></i></span>${h.k}\xD7</td><td>${r(h.last)}</td></tr>`).join("")}</table>`:'<div class="empty">Nog niets overgekomen in deze periode. Het dashboard telt elke vlucht die dicht over het huis komt; na een dag zie je hier de vaste gasten.</div>';let o={};e.forEach(h=>{let d=h.a||h.i||"?";(o[d]=o[d]||{k:0,i:h.i}).k++});let l=Object.entries(o).sort((h,d)=>d[1].k-h[1].k).slice(0,6),c=Math.max(1,...l.map(h=>h[1].k));this.el.querySelector(".fal").innerHTML=l.length?`<div class="devs">${l.map(([h,d])=>`<div class="dev"><div class="dn"><span>${Nt(h)}</span><b>${d.k}</b></div><div class="db"><i style="width:${d.k/c*100}%;background:#ffc857"></i></div></div>`).join("")}</div>`:'<div class="empty">Nog geen data</div>'}updAirport(){let t=this.cfg.airport_prefix||"sensor.flightradar24_",e=h=>this.st(t+h),n=h=>{let d=e(h);return d&&!["unknown","unavailable"].includes(d.state)?d.state:null},i=this.el.querySelector(".fap");if(n("airport_arrivals_on_time")==null){i.innerHTML='<div class="empty">Kies een luchthaven in de Flightradar24-integratie (bijv. AMS).</div>';return}let r=(h,d)=>{let u=Number(h),f=Number(d);return u+f?Math.round(u/(u+f)*100):0},a=r(n("airport_arrivals_on_time"),n("airport_arrivals_delayed")),o=r(n("departures_on_time"),n("departures_delayed")),l=Number(n("airport_wind_direction")),c=n("airport_wind_speed");i.innerHTML=`
      <div class="apr"><span>Aankomsten op tijd</span><b>${a}%</b></div><div class="db"><i style="width:${a}%;background:#ffc857"></i></div>
      <div class="apr"><span>Vertrek op tijd</span><b>${o}%</b></div><div class="db"><i style="width:${o}%;background:#ffc857"></i></div>
      <div class="apg"><div><span>Gem. vertraging</span><b>${n("departures_delay_average")??"\u2014"} min</b></div><div><span>Geannuleerd</span><b>${(Number(n("arrivals_canceled"))||0)+(Number(n("departures_canceled"))||0)}</b></div>
      <div><span>Wind</span><b>${isNaN(l)?"\u2014":ci(l)} ${c!=null?kt(c,0):""}</b></div><div><span>Zicht</span><b>${n("airport_visibility")!=null?kt(n("airport_visibility"),1)+" km":"\u2014"}</b></div></div>`}},l_={flights:gc,lights:mc,energy:uc,weather:fc,sea:pc};function Fd(s,t){return di.prototype._wind.call({cfg:t,st:e=>s._st(e)})}function Od(s,t,e){let n=l_[t.type];return n?new n(s,t,e):null}var zd=`
.dash { position:absolute; inset:0; overflow:auto; padding:18px; box-sizing:border-box; display:none; scrollbar-width:thin; }
.dash.on { display:block; }
.ph { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; }
.grid { display:grid; gap:14px; }
.g4 { grid-template-columns: repeat(4, minmax(0,1fr)); }
.s1 { grid-column: span 1; } .s2 { grid-column: span 2; } .s3 { grid-column: span 3; } .s4 { grid-column: span 4; }
.pn { padding:14px 16px 12px; min-width:0; }
.pt { display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:13px; opacity:.85; margin-bottom:8px; letter-spacing:.02em; }
.pt > span { display:flex; align-items:center; gap:7px; } .pt svg { width:16px; height:16px; }
.tile { min-height:62px; display:flex; gap:12px; align-items:center; padding:14px 16px; cursor:pointer; transition: transform .2s, background .2s; }
.tile:hover { transform: translateY(-2px); background: rgba(255,255,255,.14); }
.tile .ic { flex:none; width:42px; height:42px; border-radius:13px; display:grid; place-items:center; background: rgba(255,255,255,.1); }
.tile .ic svg { width:22px; height:22px; }
.tile .name { font-size:12.5px; opacity:.75; } .tile .val { display:flex; align-items:baseline; gap:4px; margin-top:2px; }
.tile .v { font-size:26px; font-weight:600; font-variant-numeric: tabular-nums; } .tile .u { font-size:13px; opacity:.7; }
.tile .sec, .sec { font-size:12px; opacity:.6; } .sec.c { text-align:center; margin-top:4px; }
.chart { display:block; overflow:visible; }
.chart .gl { stroke: rgba(255,255,255,.08); } .chart .yt, .chart .xt { fill: rgba(255,255,255,.5); font-size:10.5px; font-family:inherit; }
.chart .bt { fill:#fff; font-size:11px; font-weight:600; } .chart .avg { stroke: rgba(255,255,255,.45); stroke-dasharray: 3 4; }
.chart .nowl { stroke: rgba(255,255,255,.4); stroke-dasharray: 3 3; }
.lg { display:flex; gap:8px; align-items:center; font-size:11.5px; opacity:.65; margin-top:6px; flex-wrap:wrap; }
.lg i { display:inline-block; width:10px; height:10px; border-radius:3px; margin-left:6px; } .lg i:first-child { margin-left:0; }
.lg b { opacity:1; color:#fff; font-weight:600; }
.seg { display:flex; gap:2px; background: rgba(255,255,255,.07); border-radius:10px; padding:2px; }
.seg button { all:unset; cursor:pointer; font-size:11.5px; padding:4px 9px; border-radius:8px; opacity:.75; }
.seg button.on { background: rgba(90,140,255,.35); opacity:1; }
.devs { display:flex; flex-direction:column; gap:10px; }
.dev { cursor:pointer; } .dn { display:flex; justify-content:space-between; font-size:12.5px; } .dn span { opacity:.8; } .dn b { font-weight:600; font-variant-numeric: tabular-nums; }
.db { height:5px; border-radius:3px; background: rgba(255,255,255,.1); margin-top:4px; overflow:hidden; } .db i { display:block; height:100%; border-radius:3px; background: linear-gradient(90deg,#7fd1ff,#5a8cff); transition: width .6s; }
.empty { font-size:13px; opacity:.6; padding:18px 4px; line-height:1.5; } code { font-size:12px; background: rgba(255,255,255,.1); padding:1px 5px; border-radius:5px; }
.wx { width:48px; height:48px; flex:none; }
.wnow { cursor:pointer; display:flex; flex-direction:column; justify-content:center; }
.nowl { display:flex; align-items:center; gap:16px; } .nowl .wx { width:92px; height:92px; }
.big { font-size:56px; font-weight:300; line-height:1; letter-spacing:-.02em; } .big span { font-size:22px; opacity:.6; margin-left:4px; }
.cond { font-size:15px; opacity:.8; margin-top:6px; }
.facts { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }
.facts div { display:flex; align-items:center; gap:8px; padding:8px 12px; border-radius:12px; background: rgba(255,255,255,.07); font-size:12.5px; }
.facts svg { width:16px; height:16px; opacity:.7; } .facts span { opacity:.65; } .facts b { font-weight:600; }
.wwind, .swind, .wsun { cursor:pointer; }
.compass { display:flex; align-items:center; gap:14px; } .cmp { width:132px; height:132px; flex:none; }
.cmp .tk line { stroke: rgba(255,255,255,.28); stroke-width:1.2; } .cmp text { fill: rgba(255,255,255,.75); font-size:11px; font-weight:600; font-family:inherit; }
.cmp .bf { fill:#fff; font-size:17px; }
.big2 { font-size:22px; font-weight:600; } .wtxt .sec { margin-top:3px; }
.sarc { width:100%; max-width:300px; margin:0 auto; height:auto; display:block; } .sarc .hz { stroke: rgba(255,255,255,.2); } .sarc .arc0 { fill:none; stroke: rgba(255,200,87,.5); stroke-dasharray: 3 4; stroke-width:1.5; }
.sdot { filter: drop-shadow(0 0 8px #ffc857); }
.srow { display:flex; justify-content:space-between; gap:8px; margin-top:6px; } .srow div { display:flex; flex-direction:column; align-items:center; flex:1; }
.srow span { font-size:11.5px; opacity:.6; } .srow b { font-size:15px; font-weight:600; font-variant-numeric: tabular-nums; }
.mrow { display:flex; align-items:center; gap:14px; margin:4px 0 10px; } .moon { width:72px; height:72px; flex:none; filter: drop-shadow(0 0 14px rgba(250,240,200,.25)); }
.hrs { position:relative; height:84px; } .hrs > div { position:absolute; top:0; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; font-size:12px; }
.hrs .wx { width:34px; height:34px; } .hrs .hh { opacity:.6; font-size:11px; } .hrs b { font-weight:600; }
.days { display:grid; grid-template-columns: repeat(7, minmax(0,1fr)); gap:8px; }
.day { display:flex; flex-direction:column; align-items:center; gap:4px; padding:10px 6px; border-radius:14px; background: rgba(255,255,255,.05); }
.day:first-child { background: rgba(90,140,255,.16); } .dname { font-size:12.5px; text-transform:capitalize; opacity:.85; }
.day .wx { width:42px; height:42px; } .tr { display:flex; align-items:center; gap:6px; font-size:12.5px; width:100%; justify-content:center; } .tr span { opacity:.6; }
.rgb { position:relative; flex:1; max-width:60px; height:4px; border-radius:2px; background: rgba(255,255,255,.1); } .rgb i { position:absolute; top:0; bottom:0; border-radius:2px; background: linear-gradient(90deg,#7fd1ff,#ffb26b); }
.dmeta { font-size:11px; opacity:.55; text-align:center; }
.cbox { position:relative; aspect-ratio: 16/9; border-radius:12px; overflow:hidden; background: rgba(0,0,0,.3); cursor:pointer; }
.cbox img, .cbox iframe { width:100%; height:100%; object-fit:cover; border:0; display:block; }
.camph { position:absolute; inset:0; display:grid; place-content:center; justify-items:center; gap:6px; opacity:.45; font-size:12px; } .camph svg { width:30px; height:30px; }
.wtype { display:inline-block; margin-top:8px; font-size:11.5px; padding:3px 9px; border-radius:20px; border:1px solid; text-transform:capitalize; }
.compass.vert { flex-direction:column; text-align:center; } .compass.vert .cmp { width:150px; height:150px; }
.chart .ev { fill:#fff; font-size:10.5px; font-weight:600; paint-order:stroke; stroke:rgba(15,20,30,.7); stroke-width:3px; } .chart .nowt { fill:#ff6b66; font-size:10.5px; font-weight:600; }
.tsum { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-bottom:8px; cursor:pointer; }
.tstat { display:flex; align-items:center; gap:12px; } .tico { width:42px; height:42px; border-radius:13px; display:grid; place-items:center; background: rgba(79,163,255,.16); color:#7fc0ff; } .tico svg { width:22px; height:22px; }
.tstat.down .tico { background: rgba(224,196,138,.16); color:#e0c48a; } .tsub { font-size:14px; font-weight:400; opacity:.7; }
.chips { display:flex; gap:8px; flex-wrap:wrap; } .chips div { display:flex; flex-direction:column; padding:7px 12px; border-radius:12px; background: rgba(255,255,255,.07); }
.chips span { font-size:11px; opacity:.6; } .chips b { font-size:16px; font-weight:600; font-variant-numeric: tabular-nums; } .chips small { font-size:11px; opacity:.65; font-weight:400; }
.seat { cursor:pointer; }
.gh { font-size:13px; letter-spacing:.12em; text-transform:uppercase; opacity:.7; margin:6px 2px -4px; font-weight:600; }
.cbox { background-size:cover; background-position:center; }
.fs { all:unset; cursor:pointer; width:26px; height:26px; display:grid; place-items:center; border-radius:8px; opacity:.75; } .fs:hover { background: rgba(255,255,255,.1); opacity:1; } .fs svg { width:16px; height:16px; }
.ovl { position:fixed; inset:0; z-index:20; background: rgba(5,8,14,.72); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); display:grid; place-items:center; padding:16px; }
.ovw { width:min(1200px, 100%); } .ovh { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; font-size:15px; }
.ovh .x { all:unset; cursor:pointer; width:34px; height:34px; display:grid; place-items:center; border-radius:10px; background: rgba(255,255,255,.1); }
.ovw iframe { width:100%; aspect-ratio:16/9; border:0; border-radius:14px; background:#000; display:block; }
.ylg { display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-bottom:6px; } .ylg span { font-size:11.5px; opacity:.5; margin-left:6px; }
.ylg button { all:unset; cursor:pointer; display:flex; align-items:center; gap:6px; font-size:12.5px; padding:4px 10px; border-radius:20px; background: rgba(255,255,255,.08); }
.ylg button i { width:10px; height:10px; border-radius:3px; display:inline-block; } .ylg button.off { opacity:.35; text-decoration: line-through; }
.chart .vl { fill:#fff; font-size:10.5px; font-weight:600; }
.tt, .nt { width:100%; border-collapse:collapse; font-size:12.5px; font-variant-numeric: tabular-nums; }
.tt th, .nt th { text-align:left; font-weight:500; opacity:.55; padding:6px 8px; border-bottom:1px solid rgba(255,255,255,.1); font-size:11.5px; }
.tt td, .nt td { padding:6px 8px; border-bottom:1px solid rgba(255,255,255,.05); } .tt td i { display:inline-block; width:9px; height:9px; border-radius:3px; margin-right:7px; }
.ytot { margin-top:6px; max-width:620px; } .more { color:#ff9f6b; } .less { color:#6fdc9a; } .nowtag { font-size:11px; opacity:.6; }
.notes { display:grid; grid-template-columns: 1.4fr 1fr; gap:18px; } .nsub { font-size:12.5px; opacity:.8; margin:2px 0 4px 8px; font-weight:600; }

.lbar { display:flex; justify-content:space-between; align-items:center; gap:12px; margin:-4px 0 14px; flex-wrap:wrap; }
.lsum { display:flex; gap:8px; } .lsum span { display:flex; align-items:center; gap:7px; font-size:12.5px; padding:6px 12px; border-radius:20px; background: rgba(255,255,255,.06); }
.lsum span b { font-weight:600; } .lsum i { width:7px; height:7px; border-radius:50%; background: rgba(255,255,255,.25); } .lsum .lit i { background:#ffc857; box-shadow:0 0 8px #ffc857; }
.alloff { all:unset; cursor:pointer; display:flex; align-items:center; gap:7px; font-size:13px; padding:8px 14px; border-radius:12px; background: rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.14); transition: all .2s; }
.alloff svg { width:16px; height:16px; } .alloff:hover { background: rgba(255,255,255,.14); } .alloff:disabled { opacity:.35; cursor:default; }
.lrooms { display:grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); align-items:start; gap:14px; margin:12px 0 20px; }
.lroom { padding:14px; transition: box-shadow .4s, border-color .4s; }
.lroom.on { border-color: rgba(255,200,87,.28); box-shadow: 0 10px 30px rgba(0,0,0,.25), 0 0 30px rgba(255,190,80,.07), inset 0 1px 0 rgba(255,255,255,.12); }
.lrh { display:flex; align-items:center; gap:11px; margin-bottom:12px; }
.lri { width:36px; height:36px; border-radius:12px; display:grid; place-items:center; background: rgba(255,255,255,.08); color:#aab3c2; transition: all .3s; } .lri svg { width:19px; height:19px; }
.lroom.on .lri { color:#ffc857; background: rgba(255,200,87,.14); }
.lrn { flex:1; display:flex; flex-direction:column; line-height:1.2; } .lrn b { font-size:15px; font-weight:600; } .lrn small { font-size:11.5px; opacity:.6; }
.sw { all:unset; cursor:pointer; position:relative; width:44px; height:26px; border-radius:13px; background: rgba(255,255,255,.14); transition: background .25s; flex:none; }
.sw i { position:absolute; left:3px; top:3px; width:20px; height:20px; border-radius:50%; background:#dfe4ec; transition: transform .25s, background .25s; box-shadow: 0 1px 4px rgba(0,0,0,.4); }
.sw.on { background: linear-gradient(90deg, #ffb347, #ffc857); } .sw.on i { transform: translateX(18px); background:#fff; }
.lgrid { display:grid; grid-template-columns: repeat(auto-fill, minmax(124px, 1fr)); gap:8px; }
.lt { all:unset; cursor:pointer; position:relative; overflow:hidden; display:flex; align-items:center; gap:10px; padding:11px 12px; border-radius:14px; background: rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.07); touch-action: pan-y; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; transition: background .25s, border-color .25s, transform .15s; }
.lt:active { transform: scale(.98); }
.lf { position:absolute; left:0; top:0; bottom:0; width:0; background: linear-gradient(90deg, rgba(255,190,80,.26), rgba(255,210,120,.16)); transition: width .35s ease; pointer-events:none; }
.lt.dimming .lf { transition:none; }
.lt.on { border-color: rgba(255,200,87,.35); background: rgba(255,200,87,.06); }
.lti { position:relative; width:32px; height:32px; border-radius:50%; display:grid; place-items:center; background: rgba(255,255,255,.07); color:#8d97a8; flex:none; transition: all .3s; } .lti svg { width:17px; height:17px; }
.lt.on .lti { color:#2a2110; background:#ffc857; box-shadow: 0 0 14px rgba(255,200,87,.55); }
.ltt { position:relative; display:flex; flex-direction:column; min-width:0; line-height:1.2; } .ltt b { font-size:13px; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .ltt small { font-size:11.5px; opacity:.6; font-variant-numeric: tabular-nums; }
.lt.on .ltt small { color:#ffd88a; opacity:.95; }
.lt.un { opacity:.45; }
.lhint { text-align:center; font-size:11.5px; opacity:.4; margin:4px 0 8px; }
@media (max-width: 900px) { .lrooms { grid-template-columns: 1fr; } .lgrid { grid-template-columns: 1fr 1fr; } }

.fnow .pt, .fradar .pt { margin-bottom:4px; } .fsrc { font-size:11px; opacity:.55; }
.fnw { display:grid; grid-template-columns: 1.1fr 1fr; gap:12px; align-items:start; }
.fstage { position:relative; display:flex; flex-direction:column; gap:10px; cursor:pointer; } .fpic { position:relative; aspect-ratio: 3 / 2; border-radius:12px; overflow:hidden; background: rgba(255,255,255,.04); } .fpic.has { aspect-ratio:auto; background:none; } .fpic.has .fsil { display:none; }
.fbig { width:100%; height:auto; max-height:260px; object-fit:contain; object-position:left top; display:block; border-radius:12px; }
.fsil { position:absolute; inset:0; display:grid; place-items:center; color:rgba(255,255,255,.25); } .fsil svg { width:42%; height:42%; transform: rotate(45deg); }
.fcap { display:flex; flex-direction:column; gap:2px; padding:0 2px; } .fty1 { font-size:22px; font-weight:650; letter-spacing:.01em; line-height:1.15; } .fcap .sec { font-size:12px; opacity:.6; } .fcap b { font-size:14px; font-weight:600; } .fcap span { opacity:.7; }
.frw1 { stroke:rgba(255,255,255,.85); stroke-width:1.5; stroke-linecap:round; } .frx { fill:none; stroke:rgba(255,200,87,.35); stroke-width:.7; stroke-dasharray:3 2.5; }
.frap { fill:rgba(255,255,255,.65); font-size:6.5px; font-weight:600; } .frt { fill:rgba(255,255,255,.5); font-size:5px; } .frt.big { font-size:6px; fill:rgba(255,255,255,.62); } .frt.home { fill:#ffc857; font-size:6px; font-weight:600; } .frk.mid { text-anchor:middle; fill:rgba(255,200,87,.7); } .flist em { font-style:normal; font-size:10px; font-weight:500; color:#ffc857; margin-left:4px; }
.finfo { display:flex; flex-direction:column; gap:10px; min-width:0; }
.fhd { display:flex; align-items:center; gap:10px; } .fal1 { width:6px; height:38px; border-radius:3px; flex:none; }
.fcs { font-size:24px; font-weight:650; letter-spacing:.01em; }
.froute { display:flex; align-items:center; gap:8px; padding:10px 12px; border-radius:12px; background: rgba(255,255,255,.05); }
.froute > div:not(.fline) { display:flex; flex-direction:column; min-width:0; } .froute b { font-size:18px; font-weight:650; } .froute small { font-size:11px; opacity:.6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:110px; }
.fline { flex:1; display:flex; align-items:center; gap:8px; color:#ffc857; min-width:30px; } .fline::before, .fline::after { content:''; flex:1; height:1px; background: rgba(255,255,255,.22); } .fline svg { width:18px; height:18px; transform: rotate(90deg); flex:none; }
.fgrid { display:grid; grid-template-columns:1fr 1fr; gap:8px; } .fgrid div { display:flex; flex-direction:column; padding:8px 10px; border-radius:11px; background: rgba(255,255,255,.04); }
.fgrid span { font-size:11px; opacity:.55; } .fgrid b { font-size:16px; font-weight:600; font-variant-numeric: tabular-nums; } .fgrid small { font-size:11px; opacity:.6; }
.fmodel { font-size:12.5px; opacity:.7; } .fphoto { width:100%; max-height:120px; object-fit:cover; border-radius:12px; opacity:.92; }
.frw { display:grid; grid-template-columns: minmax(0,2.3fr) minmax(0,1fr); gap:10px; align-items:center; }
.frs { width:100%; max-height:500px; display:block; overflow:visible; } .frs text { font-family:inherit; } .frn { fill:rgba(255,255,255,.6); font-size:8px; text-anchor:middle; font-weight:600; } .frk { fill:rgba(255,255,255,.4); font-size:6.5px; } .frwl { font-size:6px; font-weight:600; text-anchor:middle; dominant-baseline:middle; paint-order:stroke; stroke:rgba(0,0,0,.55); stroke-width:1.6px; }
.frl { fill:#fff; font-size:7.5px; font-weight:600; paint-order:stroke; stroke:rgba(10,12,15,.8); stroke-width:2px; } .frp { cursor:pointer; transition: transform 1s linear; }
.flist { display:flex; flex-direction:column; gap:4px; max-height:300px; overflow:auto; scrollbar-width:none; }
.flist button { all:unset; cursor:pointer; display:grid; grid-template-columns: 6px auto 1fr; grid-template-rows:auto auto auto; column-gap:8px; padding:7px 9px; border-radius:10px; background: rgba(255,255,255,.04); transition: background .2s; }
.flist button:hover { background: rgba(255,255,255,.09); } .flist button.on { background: rgba(255,255,255,.12); box-shadow: 0 0 0 1px rgba(255,255,255,.2); }
.flist small.fty { opacity:.85; color:#cfe3ff; } .flist i { grid-row: span 3; width:6px; border-radius:3px; } .flist b { font-size:13px; } .flist span { font-size:12px; opacity:.75; text-align:right; } .flist small { grid-column: 2 / 4; font-size:11px; opacity:.55; }
.ftt td { vertical-align:middle; } .ftt td:first-child { display:flex; align-items:center; gap:7px; } .ftt td:first-child small { opacity:.55; font-size:11px; } .ftt i { width:4px !important; height:22px !important; border-radius:2px; margin:0 !important; }
.fk { display:inline-block; width:50px; height:4px; border-radius:2px; background: rgba(255,255,255,.1); margin-right:7px; vertical-align:middle; overflow:hidden; } .fk i { display:block; height:100% !important; width:0; background:#ffc857 !important; border-radius:2px; }
.apr { display:flex; justify-content:space-between; font-size:12.5px; margin-top:8px; } .apr span { opacity:.75; } .apr b { font-variant-numeric: tabular-nums; }
.apg { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:12px; } .apg div { display:flex; flex-direction:column; } .apg span { font-size:11px; opacity:.55; } .apg b { font-size:14px; font-weight:600; }
@media (max-width: 1100px) { .fnw, .frw { grid-template-columns: 1fr; } .fstage { min-height:220px; } }
@media (max-width: 1100px) { .notes { grid-template-columns: 1fr; } }
@media (max-width: 1100px) { .g4 { grid-template-columns: repeat(2, minmax(0,1fr)); } .s3, .s4 { grid-column: span 2; } .days { grid-template-columns: repeat(4, minmax(0,1fr)); } }
@media (max-width: 900px) {
  .dash { position:relative; inset:auto; padding:12px; overflow:visible; }
  .ph .clock { display:block; } .ph .sub { display:block; }
  .s1, .s2, .s3, .s4 { grid-column: span 2; } .tile { grid-column: span 1; }
  .tile { padding:12px; gap:10px; } .tile .v { font-size:20px; } .tile .ic { width:34px; height:34px; }
  .big { font-size:46px; } .nowl .wx { width:72px; height:72px; }
  .days { grid-template-columns: repeat(4, minmax(0,1fr)); }
}
`;var Bd=[["Do not go gentle into that good night.","Dylan Thomas \xB7 Interstellar"],["Rage, rage against the dying of the light.","Dylan Thomas \xB7 Interstellar"],["We used to look up at the sky and wonder at our place in the stars.","Cooper \xB7 Interstellar"],["Mankind was born on Earth. It was never meant to die here.","Cooper \xB7 Interstellar"],["We've always defined ourselves by the ability to overcome the impossible.","Cooper \xB7 Interstellar"],["Love is the one thing we're capable of perceiving that transcends time and space.","Brand \xB7 Interstellar"],["You mustn't be afraid to dream a little bigger, darling.","Eames \xB7 Inception"],["Dreams feel real while we're in them.","Cobb \xB7 Inception"],["Why do we fall? So we can learn to pick ourselves up.","Alfred \xB7 Batman Begins"],["It's not who I am underneath, but what I do that defines me.","Batman Begins"],["The night is darkest just before the dawn.","Harvey Dent \xB7 The Dark Knight"],["All we did is survive. \u2014 That's enough.","Dunkirk"],["Despite knowing the journey and where it leads, I embrace it, and I welcome every moment of it.","Louise Banks \xB7 Arrival"],["If you could see your whole life from start to finish, would you change things?","Louise Banks \xB7 Arrival"],["I must not fear. Fear is the mind-killer.","Paul Atreides \xB7 Dune"],["The mystery of life isn't a problem to solve, but a reality to experience.","Dune"],["Dreams make good stories, but everything important happens when we're awake.","Dune"],["A great man doesn't seek to lead. He's called to it.","Duke Leto \xB7 Dune"],["My road leads into the desert.","Paul Atreides \xB7 Dune"],["What we do in life echoes in eternity.","Maximus \xB7 Gladiator"],["Bring me that horizon.","Jack Sparrow \xB7 Pirates of the Caribbean"],["What a ship is... what the Black Pearl really is... is freedom.","Jack Sparrow \xB7 Pirates of the Caribbean"],["Not all treasure is silver and gold, mate.","Jack Sparrow \xB7 Pirates of the Caribbean"],["The problem is not the problem. The problem is your attitude about the problem.","Jack Sparrow \xB7 Pirates of the Caribbean"],["Remember who you are.","Mufasa \xB7 The Lion King"],["Everything the light touches is our kingdom.","Mufasa \xB7 The Lion King"],["The past can hurt. But you can either run from it, or learn from it.","Rafiki \xB7 The Lion King"],["Yesterday is history, tomorrow is a mystery, but today is a gift.","Oogway \xB7 Kung Fu Panda"],["It's not the plane, it's the pilot.","Maverick \xB7 Top Gun: Maverick"],["I must go down to the seas again, to the lonely sea and the sky.","John Masefield"],["The sea, once it casts its spell, holds one in its net of wonder forever.","Jacques Cousteau"],["The cure for anything is salt water: sweat, tears or the sea.","Isak Dinesen"],["A ship in harbor is safe, but that is not what ships are built for.","John A. Shedd"],["I am not afraid of storms, for I am learning how to sail my ship.","Louisa May Alcott"],["Man cannot discover new oceans unless he has the courage to lose sight of the shore.","Andr\xE9 Gide"],["The voice of the sea speaks to the soul.","Kate Chopin"],["The sea is everything.","Jules Verne"],["To travel is to live.","Hans Christian Andersen"],["Travel is fatal to prejudice, bigotry, and narrow-mindedness.","Mark Twain"],["One's destination is never a place, but a new way of seeing things.","Henry Miller"],["The journey of a thousand miles begins with one step.","Lao Tzu"],["I am no bird; and no net ensnares me.","Charlotte Bront\xEB"],["Life is either a daring adventure, or nothing.","Helen Keller"],["Freedom lies in being bold.","Robert Frost"],["The mountains are calling and I must go.","John Muir"],["In every walk with nature one receives far more than he seeks.","John Muir"],["I went to the woods because I wished to live deliberately.","Henry David Thoreau"],["In wildness is the preservation of the world.","Henry David Thoreau"],["The woods are lovely, dark and deep, but I have promises to keep.","Robert Frost"],["Tell me, what is it you plan to do with your one wild and precious life?","Mary Oliver"]];function Hd(s,t=new Date){if(!s.length)return null;let e=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5),n=37;for(;Vd(n,s.length)!==1;)n++;return s[e*n%s.length]}function Vd(s,t){return t?Vd(t,s%t):s}var c_={users:["ipad"],style:"dim",dim_after:120,dim_level:.75,deep_after:600,deep_level:.93,night_start:"23:00",night_end:"06:30",night_after:30,night_entity:null,home_after:300,solar_min:20,appliances:[],done_hours:3},Gd=["pointerdown","touchstart","keydown","wheel"],Hn=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:t}),Es=s=>String(s).padStart(2,"0"),$d=s=>{let[t,e]=String(s||"0:0").split(":").map(Number);return(t||0)*60+(e||0)},Fa=class{constructor(t){this.card=t,this.mode="awake",this.last=Date.now(),this._onAct=()=>{this.last=Date.now()}}get cfg(){return{...c_,...this.card._config?.idle||{}}}get enabled(){let t=this.card._config?.idle;if(t===!1||t?.enabled===!1)return!1;if(/[?&](wall|kiosk)\b/.test(location.search))return!0;let e=String(this.card._hass?.user?.name||"").toLowerCase();return[].concat(this.cfg.users||[]).some(n=>String(n).toLowerCase()===e)}attach(t){this.el=document.createElement("div"),this.el.className="h3-idle",this.el.innerHTML=`
      <div class="h3-ss">
        <div class="h3-aur"><i></i><i></i><i></i></div>
        <div class="h3-sc">
          <div class="h3-st"></div>
          <div class="h3-sd"></div>
          <div class="h3-si">
            <div class="h3-sw"><span class="h3-wi"></span><div><b></b><small></small></div></div>
            <div class="h3-sin"><span class="h3-ic">${en("temp")}</span><div><b></b><small>Binnen</small></div></div>
            <div class="h3-ssol"><span class="h3-dot"></span><span class="h3-ic">${en("sun")}</span><div><b></b><small></small></div></div>
            <div class="h3-spw"><span class="h3-ic">${en("bolt")}</span><div><b></b><small>Verbruik nu</small></div></div>
          </div>
          <div class="h3-done"></div>
          <figure class="h3-sq"><blockquote></blockquote><figcaption></figcaption></figure>
        </div>
      </div>
      <div class="h3-iclock"><div class="h3-it"></div><div class="h3-id"></div></div>`;let e=n=>{n.preventDefault(),n.stopPropagation(),this.wake()};this.el.addEventListener("pointerdown",e),this.el.addEventListener("click",n=>{n.preventDefault(),n.stopPropagation()}),t.appendChild(this.el),this._set(this.mode,!0)}start(){Gd.forEach(t=>window.addEventListener(t,this._onAct,{capture:!0,passive:!0})),this.last=Date.now(),clearInterval(this._t),this._t=setInterval(()=>this.tick(),5e3)}stop(){Gd.forEach(t=>window.removeEventListener(t,this._onAct,{capture:!0})),clearInterval(this._t)}isNight(t=new Date){let e=this.cfg;if(e.night_entity){let a=this.card._hass?.states?.[e.night_entity]?.state;if(a==="on")return!0;if(a==="off")return!1}let n=t.getHours()*60+t.getMinutes(),i=$d(e.night_start),r=$d(e.night_end);return i<=r?n>=i&&n<r:n>=i||n<r}tick(){if(!this.el)return;if(!this.enabled){this.mode!=="awake"&&this._set("awake");return}let t=this.cfg,e=(Date.now()-this.last)/1e3,n=this.isNight();t.home_after>0&&e>=t.home_after&&this.card._page!==0&&this.card._goHome?.();let i="awake";n&&e>=t.night_after?i="night":!n&&t.deep_after>0&&e>=t.deep_after?i="deep":!n&&e>=t.dim_after&&(i="dim"),i!==this.mode&&this._set(i),this.mode==="night"&&this._clock(),this._ss()&&this._saver()}observe(t){let e=this.cfg.appliances||[];if(!e.length||!t)return;if(!this._done)try{this._done=JSON.parse(localStorage.getItem("huis3d-done")||"{}")}catch{this._done={}}this._prev=this._prev||{};let n=!1;for(let i of e){let r=t.states?.[i.entity]?.state;if(r==null)continue;let a=[].concat(i.running||["on"]).includes(r),o=this._prev[i.entity];a&&this._done[i.entity]&&(delete this._done[i.entity],n=!0),o===!0&&!a&&!["unavailable","unknown"].includes(r)&&(this._done[i.entity]=Date.now(),n=!0),["unavailable","unknown"].includes(r)||(this._prev[i.entity]=a)}if(n)try{localStorage.setItem("huis3d-done",JSON.stringify(this._done))}catch{}}doneItems(){if(!this._done)try{this._done=JSON.parse(localStorage.getItem("huis3d-done")||"{}")}catch{this._done={}}let t=Number(this.cfg.done_hours)||3,e=this._done;return(this.cfg.appliances||[]).filter(n=>e[n.entity]&&Date.now()-e[n.entity]<t*36e5).map(n=>({a:n,t:new Date(e[n.entity])}))}solarNow(){return this._solar()}wake(){this.last=Date.now(),this._set("awake")}_clock(){let t=new Date,e=i=>String(i).padStart(2,"0");this.el.querySelector(".h3-it").textContent=`${e(t.getHours())}:${e(t.getMinutes())}`,this.el.querySelector(".h3-id").textContent=t.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"});let n=Math.floor(t.getTime()/6e5);this.el.style.setProperty("--dx",`${n*37%31-15}%`),this.el.style.setProperty("--dy",`${n*53%25-12}%`)}_ss(){return this.cfg.style==="screensaver"&&(this.mode==="dim"||this.mode==="deep")}_saver(){let t=this.card,e=this.el,n=new Date,i=b=>e.querySelector(b),r=`${Es(n.getHours())}${Es(n.getMinutes())}`;i(".h3-st").dataset.t!==r&&(i(".h3-st").dataset.t=r,i(".h3-st").innerHTML=`<b>${Es(n.getHours())}</b><i>:</i><span>${Es(n.getMinutes())}</span>`),i(".h3-sd").textContent=n.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"});let a=b=>{let R=Number(t._st(b)?.state);return b&&t._st(b)&&!isNaN(R)?R:null},o=t._wxCfg?.()||{},l=t._st(o.weather),c=t._st(t._config?.sun_entity||"sun.sun")?.state==="below_horizon",h=a(o.temperature)??(l?.attributes.temperature!=null?Number(l.attributes.temperature):null),d=`${l?.state}${c}`;i(".h3-wi").dataset.k!==d&&(i(".h3-wi").dataset.k=d,i(".h3-wi").innerHTML=l?hi(l.state,c):"");let u=(t._fc?.daily||[])[0];i(".h3-sw b").textContent=h!=null?`${Hn(h,0)}\xB0`:"\u2014",i(".h3-sw small").textContent=`${lr[l?.state]||l?.state||"Buiten"}${u?` \xB7 ${Hn(u.templow??u.temperature,0)}\xB0/${Hn(u.temperature,0)}\xB0`:""}`;let f=(t._config?.slides||[]).flatMap(b=>b.cards||[]),p=f.find(b=>b.climate)?.climate?.[0],x=f.find(b=>b.thermostat)?.thermostat,g=x?.zones?.[0]?.entities?.[0]||x?.entity,m=a(p?.temperature)??t._st(g)?.attributes.current_temperature??null;i(".h3-sin b").textContent=m!=null?`${Hn(m,1)}\xB0`:"\u2014",i(".h3-sin small").textContent=p?.name||"Binnen",i(".h3-sin").style.display=m!=null?"":"none";let S=a(t._config?.pages?.find(b=>b.type==="energy")?.power);i(".h3-spw b").textContent=S!=null?Math.abs(S)>=1e3?`${Hn(S/1e3,1)} kW`:`${Hn(S,0)} W`:"\u2014",i(".h3-spw").style.display=S!=null&&S>=0?"":"none";let M=this._solar();i(".h3-ssol").style.display=M?"":"none",M&&(i(".h3-ssol b").textContent=M.w>=1e3?`${Hn(M.w/1e3,2)} kW`:`${Hn(M.w,0)} W`,i(".h3-ssol small").textContent=M.back>0?`Zon \xB7 ${Hn(M.back,0)} W terug`:M.estimate?"Zon (geschat)":"Zonnepanelen");let C=this.doneItems().map(({a:b,t:R})=>`<div class="h3-dn"><span class="h3-dot"></span><span class="h3-ic">${en(b.icon||"wash")}</span><span><b>${b.name||b.entity} is klaar</b><small>sinds ${Es(R.getHours())}:${Es(R.getMinutes())}</small></span></div>`).join("");i(".h3-done").dataset.h!==C&&(i(".h3-done").dataset.h=C,i(".h3-done").innerHTML=C);let T=[...this.cfg.quotes_replace?[]:Bd,...this.cfg.quotes||[]],P=Hd(T,n),D=P?P.join("|"):"";i(".h3-sq").dataset.k!==D&&(i(".h3-sq").dataset.k=D,i(".h3-sq").style.display=P?"":"none",P&&(i(".h3-sq blockquote").textContent=P[0],i(".h3-sq figcaption").textContent=P[1]||""));let w=Math.floor(n.getTime()/6e4);e.style.setProperty("--sx",`${Math.sin(w/7)*6}%`),e.style.setProperty("--sy",`${Math.cos(w/11)*7}%`)}_solar(){let t=this.card,e=t._solarNow?.();if(!e)return null;let n=e.w;if(e.estimate){let a=Number(t._st(t._wxCfg?.().weather)?.attributes.cloud_coverage);isNaN(a)||(n*=1-.85*Math.pow(Math.min(100,Math.max(0,a))/100,3.4))}let i=Number(t._st(t._config?.pages?.find(a=>a.type==="energy")?.power)?.state),r=!isNaN(i)&&i<0?-i:0;return n=Math.max(n,r),n>=(Number(this.cfg.solar_min)||15)?{w:n,back:r,estimate:e.estimate}:null}_set(t,e){let n=this.mode;if(this.mode=t,!this.el)return;this.el.dataset.mode=t,this.el.dataset.style=this.cfg.style==="screensaver"?"ss":"dim";let i=a=>String(Math.min(1,Math.max(0,Number(a)||0)));if(this.el.style.setProperty("--dim",i(this.cfg.dim_level)),this.el.style.setProperty("--deep",i(this.cfg.deep_level)),t==="night"&&this._clock(),this._ss()&&this._saver(),e||n===t)return;let r=this.card._config?.pages?.[this.card._page]?.type==="house";t==="awake"?r&&this.card.isConnected&&this.card._scene?.start():this.card._scene?.stop()}},Wd=`
.h3-idle { position:absolute; inset:0; z-index:50; pointer-events:none; background: rgba(0,0,0,0); transition: background 1.2s ease; display:grid; place-items:center; }
.h3-idle[data-mode="dim"] { pointer-events:auto; background: rgba(0,0,0,var(--dim,.75)); }
.h3-idle[data-mode="deep"] { pointer-events:auto; background: rgba(0,0,0,var(--deep,.93)); transition: background 3s ease; }
.h3-idle[data-mode="night"] { pointer-events:auto; background:#000; transition: background 2s ease; }
.h3-idle .h3-iclock { opacity:0; transition: opacity 2s ease; text-align:center; transform: translate(var(--dx,0), var(--dy,0)); color:#8a6a2a; }
.h3-idle[data-mode="night"] .h3-iclock { opacity:.55; }
.h3-idle .h3-it { font-size:clamp(64px, 12vw, 150px); font-weight:200; letter-spacing:-.03em; font-variant-numeric: tabular-nums; line-height:1; }
.h3-idle .h3-id { margin-top:10px; font-size:clamp(14px, 1.8vw, 22px); font-weight:300; opacity:.7; }
/* screensaver */
.h3-ss { position:absolute; inset:0; opacity:0; transition: opacity 1.6s ease; overflow:hidden; background: radial-gradient(130% 100% at 50% 40%, #12141a 0%, #07080b 60%, #030304 100%); }
.h3-idle[data-style="ss"][data-mode="dim"], .h3-idle[data-style="ss"][data-mode="deep"] { background: rgba(0,0,0,0); }
.h3-idle[data-style="ss"][data-mode="dim"] .h3-ss { opacity:1; }
.h3-idle[data-style="ss"][data-mode="deep"] .h3-ss { opacity:1; }
.h3-idle[data-style="ss"][data-mode="deep"] .h3-sc, .h3-idle[data-style="ss"][data-mode="deep"] .h3-aur { opacity:.38; transition: opacity 4s ease; }
.h3-aur { position:absolute; inset:0; transition: opacity 4s ease; }
.h3-aur i { position:absolute; width:70vmax; height:70vmax; border-radius:50%; opacity:.5; will-change: transform; }
.h3-aur i:nth-child(1) { left:-20vmax; top:-25vmax; background: radial-gradient(circle, rgba(255,200,87,.20) 0%, rgba(255,200,87,0) 62%); animation: h3a 70s ease-in-out infinite alternate; }
.h3-aur i:nth-child(2) { right:-25vmax; bottom:-30vmax; background: radial-gradient(circle, rgba(90,140,255,.16) 0%, rgba(90,140,255,0) 62%); animation: h3b 90s ease-in-out infinite alternate; }
.h3-aur i:nth-child(3) { left:30vmax; top:20vmax; width:50vmax; height:50vmax; background: radial-gradient(circle, rgba(255,140,80,.11) 0%, rgba(255,140,80,0) 62%); animation: h3c 110s ease-in-out infinite alternate; }
@keyframes h3a { to { transform: translate(28vmax, 18vmax) scale(1.15); } }
@keyframes h3b { to { transform: translate(-30vmax, -14vmax) scale(.9); } }
@keyframes h3c { to { transform: translate(-26vmax, 10vmax) scale(1.2); } }
.h3-sc { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; transform: translate(var(--sx,0), var(--sy,0)); transition: transform 50s linear, opacity 4s ease; color:#eef1f6; }
.h3-st { display:flex; align-items:baseline; font-size:clamp(90px, 17vw, 210px); font-weight:200; letter-spacing:-.04em; line-height:.9; font-variant-numeric: tabular-nums; }
.h3-st b { font-weight:250; color:#ffc857; text-shadow: 0 0 40px rgba(255,200,87,.25); }
.h3-st i { font-style:normal; color:#ffc857; margin:0 .02em; transform: translateY(-.06em); animation: h3blink 2s steps(1) infinite; }
.h3-st span { color:#f2f4f7; }
@keyframes h3blink { 50% { opacity:.25; } }
.h3-sd { margin-top:14px; font-size:clamp(15px, 2vw, 24px); font-weight:300; letter-spacing:.18em; text-transform:uppercase; opacity:.55; }
.h3-si { display:flex; gap:clamp(18px, 4vw, 56px); margin-top:clamp(28px, 5vh, 56px); padding:16px 28px; border-radius:24px; background: rgba(255,255,255,.035); border:1px solid rgba(255,255,255,.06); }
.h3-si > div { display:flex; align-items:center; gap:12px; }
.h3-si > div + div { padding-left:clamp(18px, 4vw, 56px); border-left:1px solid rgba(255,255,255,.08); }
.h3-si b { display:block; font-size:clamp(20px, 2.6vw, 30px); font-weight:300; font-variant-numeric: tabular-nums; line-height:1.1; }
.h3-si small { display:block; font-size:clamp(11px, 1.2vw, 14px); opacity:.5; margin-top:2px; white-space:nowrap; }
.h3-wi svg { width:clamp(38px, 4.6vw, 52px); height:auto; display:block; }
.h3-ic { width:clamp(32px, 3.6vw, 42px); height:clamp(32px, 3.6vw, 42px); border-radius:50%; display:grid; place-items:center; color:#ffc857; background: rgba(255,200,87,.08); }
.h3-ic svg { width:55%; height:55%; }
.h3-done { display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-top:clamp(18px, 3vh, 28px); }
.h3-done:empty { display:none; }
.h3-dn { display:flex; align-items:center; gap:12px; padding:10px 20px 10px 12px; border-radius:999px; background: rgba(167,139,250,.10); border:1px solid rgba(167,139,250,.32); box-shadow: 0 0 28px rgba(167,139,250,.12); }
.h3-dn .h3-ic { color:#c4b5fd; background: rgba(167,139,250,.14); width:36px; height:36px; }
.h3-dn b { display:block; font-size:clamp(15px, 1.7vw, 19px); font-weight:500; }
.h3-dn small { display:block; font-size:12px; opacity:.55; margin-top:1px; }
.h3-ssol .h3-dot { background:#4ade80; box-shadow:0 0 12px #22c55e, 0 0 4px #4ade80; margin-right:-2px; }
.h3-ssol .h3-ic { color:#6fdc9a; background: rgba(74,222,128,.12); box-shadow: 0 0 18px rgba(74,222,128,.25); }
.h3-dot { flex:none; width:8px; height:8px; border-radius:50%; background:#c4b5fd; box-shadow:0 0 10px #a78bfa; animation: h3pulse 2.4s ease-in-out infinite; }
@keyframes h3pulse { 50% { opacity:.25; transform:scale(.7); } }
.h3-sq { margin:clamp(28px, 5vh, 52px) 0 0; max-width:min(760px, 74%); text-align:center; }
.h3-sq blockquote { margin:0; font-family: 'Inter', -apple-system, 'SF Pro Display', system-ui, 'Segoe UI', Roboto, sans-serif; font-style:normal; font-weight:300; font-size:clamp(18px, 2.2vw, 27px); line-height:1.45; letter-spacing:-.005em; color:#eef1f6; opacity:.78; text-wrap:balance; }
.h3-sq blockquote::before { content:'\u201C'; color:#ffc857; opacity:.8; margin-right:.08em; }
.h3-sq blockquote::after { content:'\u201D'; color:#ffc857; opacity:.8; margin-left:.04em; }
.h3-sq figcaption { margin-top:12px; font-size:clamp(11px, 1.2vw, 14px); letter-spacing:.16em; text-transform:uppercase; color:#ffc857; opacity:.6; }
.h3-sq figcaption::before { content:''; display:inline-block; width:22px; height:1px; background:currentColor; vertical-align:middle; margin-right:10px; opacity:.7; }
`;var h_="4.5.0",Xd={home:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",temp:"M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7",sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1",bolt:"M13 2L4 14h7l-1 8 9-12h-7z",plug:"M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5",battery:"M6 7h11a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z M21 10v4 M8 10v4 M11 10v4",drop:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",wind:"M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8",lock:"M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4",flame:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",leaf:"M5 19c0-9 6-14 15-15-1 9-6 15-15 15z M5 19l7-7",grid:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",chart:"M3 20h18 M6 16l4-5 4 3 5-7",solar:"M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15 M12 2v3 M5 4l1.5 1.5 M19 4l-1.5 1.5",car:"M5 16h14 M5 16v3h3v-3 M16 16v3h3v-3 M4 16l2-6h12l2 6 M7 13h.01 M17 13h.01",water:"M7 14a5 5 0 0 0 10 0c0-3-5-9-5-9s-5 6-5 9z",door:"M6 21V3h12v18 M3 21h18 M14 12h.01",wifi:"M2 8.5a15 15 0 0 1 20 0 M5 12a10 10 0 0 1 14 0 M8.5 15.5a5 5 0 0 1 7 0 M12 19h.01",cloud:"M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 11a3.5 3.5 0 0 0 1 7z",up:"M12 19V5 M5 12l7-7 7 7",down:"M12 5v14 M5 12l7 7 7-7",rotate:"M20 12a8 8 0 1 1-2.3-5.6 M20 4v5h-5",pause:"M9 5v14 M15 5v14",wave:"M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 7c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0",bulb:"M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",plane:"M21 15.5l-8-5V4.5a1.5 1.5 0 0 0-3 0v6l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4.5l8 2.5z",camera:"M3 8h4l2-3h6l2 3h4v11H3z M12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"},cr={title:"Thuis",subtitle:"",slides:[{name:"Huis",view:"house",icon:"home",cards:[{name:"Thermostaat",position:"left",thermostat:{zones:[{name:"Woon + keuken",entities:["climate.verwarming_woonkamer","climate.verwarming_keuken"]},{name:"Badkamer",entities:["climate.thermostaat_badkamer"]}],presets:["comfort","eco","sleep"]}},{name:"Binnenklimaat",position:"left",climate:[{name:"Woonkamer",temperature:"sensor.woonkamer_temperatuur_kamer_temperatuur",humidity:"sensor.woonkamer_temperatuur_kamer_luchtvochtigheid"},{name:"Keuken",temperature:"sensor.keuken_temperatuur_keuken_temperatuur",humidity:"sensor.keuken_temperatuur_keuken_luchtvochtigheid"},{name:"Badkamer",temperature:"sensor.overloop_temperatuur_overloop_temperatuur_2",humidity:"sensor.badkamer_luchtvochtigheid"}]},{summary:"weather",name:"Weer",position:"right"},{persons:"auto",name:"Wie is er thuis",position:"right"},{entity:"sensor.hal_p1_meter_vermogen",name:"Verbruik nu",export_name:"Teruglevering",warn_above:3e3,icon:"bolt",position:"bottom"},{entity:"sensor.hal_p1_meter_stroom_afgenomen_vandaag",name:"Stroom vandaag",icon:"plug",tone:"blue",position:"bottom"},{entity:"sensor.hal_gas_meter_gas_vandaag",name:"Gas vandaag",icon:"flame",tone:"hot",position:"bottom"},{source:"lights_on",name:"Lampen",icon:"bulb",page:"lights",position:"bottom"},{entity:"sensor.keuken_wasmachine_vermogen",name:"Wasmachine draait",icon:"wash",tone:"violet",show_when:{above:5},position:"bottom"},{entity:"sensor.keuken_droger_vermogen",name:"Droger draait",icon:"wash",tone:"violet",show_when:{above:5},position:"bottom"},{entity:"binary_sensor.schuurtje_deur_schuurtje_deur",name:"Deur schuurtje",icon:"door",show_when:{state:"on"},position:"bottom"}]},{name:"Zonnepanelen",view:"solar",icon:"solar",solar:{power_entity:"",peak_power:1720,panels:4,tilt:48,azimuth:270},cards:[{source:"solar_today",name:"Geschat vandaag",icon:"sun",position:"left"},{source:"solar_peak",name:"Hoogste punt vandaag",icon:"chart",position:"left"},{source:"sun",name:"Zon",icon:"sun",position:"left"},{entity:"sensor.hal_p1_meter_vermogen",name:"Verbruik nu",icon:"plug",position:"right"},{entity:"sensor.hal_p1_meter_stroom_afgenomen_vandaag",name:"Afgenomen vandaag",icon:"down",position:"right"},{source:"solar_info",name:"Installatie",icon:"solar",position:"right"}]}],lights:{woonkamer:["light.woonkamer_voor","light.woonkamer_achter_1","light.woonkamer_achter_2","light.staand_naast_bank"],entree:"light.hal",keuken:"light.keuken",berging:"light.schuurtje_licht_schuurtje",tuin:"switch.buitenlampjes_stopcontact",voordeur:"light.buitenlamp_voordeur"},sun_entity:"sun.sun",pages:[{type:"house",name:"Huis",icon:"home"},{type:"lights",name:"Lichten",icon:"bulb",rooms:[{name:"Woonkamer",icon:"sofa",lights:[{entity:"light.woonkamer_voor",name:"Voor"},{entity:"light.woonkamer_achter_1",name:"Achter 1"},{entity:"light.woonkamer_achter_2",name:"Achter 2"},{entity:"light.staand_naast_bank",name:"Staande lamp"}]},{name:"Keuken",icon:"pan",lights:[{entity:"light.keuken_1",name:"Keuken 1"},{entity:"light.keuken_2",name:"Keuken 2"}]},{name:"Hal",icon:"door",lights:[{entity:"light.hal",name:"Hal"}]},{name:"Voortuin",icon:"home",outside:!0,lights:[{entity:"light.buitenlamp_voordeur",name:"Voordeur"}]},{name:"Achtertuin",icon:"tree",outside:!0,lights:[{entity:"switch.buitenlampjes_stopcontact",name:"Lichtsnoer"},{entity:"light.schuurtje_licht_schuurtje",name:"Schuurtje"}]}]},{type:"energy",name:"Energie",icon:"bolt",power:"sensor.hal_p1_meter_vermogen",electricity_today:"sensor.hal_p1_meter_stroom_afgenomen_vandaag",gas_today:"sensor.hal_gas_meter_gas_vandaag",electricity_stats:["sensor.hal_p1_meter_energie_import_tarief_1","sensor.hal_p1_meter_energie_import_tarief_2"],gas_stats:["sensor.hal_gas_meter_gas"],history_before:{date:"2026-11-30",electricity:"greenchoice:stroomverbruik",gas:"greenchoice:gasverbruik"},devices:[{entity:"sensor.keuken_wasmachine_vermogen",name:"Wasmachine"},{entity:"sensor.keuken_droger_vermogen",name:"Droger"},{entity:"sensor.ir_paneel_keuken_vermogen",name:"IR-paneel keuken"},{entity:"sensor.badkamer_badkamer_verwarming_plug_vermogen",name:"Verwarming badkamer"},{entity:"sensor.stekker_verwarming_vermogen",name:"Verwarming stekker"},{entity:"sensor.buitenlampjes_vermogen",name:"Lichtsnoer tuin"},{entity:"sensor.smart_switch_vermogen",name:"Smart switch"}]},{type:"weather",name:"Weer",icon:"cloud",weather:"weather.thuis",temperature:"sensor.buitentemperatuur",wind_speed:"sensor.strand_windkracht",wind_kmh:"sensor.strand_windsnelheid",wind_gust:"sensor.strand_windstoten",wind_type:"sensor.strand_windtype",wind_sea_angle:"sensor.strand_windhoek_tov_zee",compass_image:"/local/egmond-kompas.png"},{type:"sea",name:"Zee",icon:"wave",weather:"weather.thuis",wind_speed:"sensor.strand_windkracht",wind_kmh:"sensor.strand_windsnelheid",wind_gust:"sensor.strand_windstoten",wind_type:"sensor.strand_windtype",wind_sea_angle:"sensor.strand_windhoek_tov_zee",compass_image:"/local/egmond-kompas.png",tide_now:"sensor.getij_waterstand_verwacht",tide_astro_now:"sensor.getij_waterstand_astronomisch",tide_phase:"sensor.getij_fase",tide_forecast:"sensor.ijmuiden_buitenhaven_waterhoogte_verwacht",tide_astro_forecast:"sensor.ijmuiden_buitenhaven_waterhoogte_berekend",high_water:"sensor.ijmuiden_buitenhaven_verwacht_hoogwater",low_water:"sensor.ijmuiden_buitenhaven_verwacht_laagwater",sea_temperature:"sensor.ijmuiden_buitenhaven_temperatuur",webcams:[{name:"Golfzang, boulevard",youtube:"mI1Os7TFdGc",group:"Zee"},{name:"Bad Egmond",youtube:"UVgQgjdHQzQ",group:"Zee"},{name:"Strandopgang",youtube:"ZbosQLpsfRU",group:"Drukte in het dorp"},{name:"Pompplein",youtube:"ITk70lBHSvI",group:"Drukte in het dorp"}]}],rooms:{slaapkamer:{name:"Slaapkamer"},kantoor:{name:"Kantoor"},overloop:{name:"Overloop",temperature:"sensor.overloop_temperatuur_overloop_temperatuur",humidity:"sensor.overloop_temperatuur_overloop_luchtvochtigheid"},woonkamer:{name:"Woonkamer",temperature:"sensor.woonkamer_temperatuur_kamer_temperatuur",humidity:"sensor.woonkamer_temperatuur_kamer_luchtvochtigheid"},entree:{name:"Hal",temperature:"sensor.slaapkamer_temperatuur_slaapkamer_temperatuur"},keuken:{name:"Keuken",temperature:"sensor.keuken_temperatuur_keuken_temperatuur",humidity:"sensor.keuken_temperatuur_keuken_luchtvochtigheid"},badkamer:{name:"Badkamer",temperature:"sensor.overloop_temperatuur_overloop_temperatuur_2",humidity:"sensor.badkamer_luchtvochtigheid"}}},qd={"clear-night":"Helder",cloudy:"Bewolkt",fog:"Mist",hail:"Hagel",lightning:"Onweer","lightning-rainy":"Onweersbuien",partlycloudy:"Half bewolkt",pouring:"Stortregen",rainy:"Regen",snowy:"Sneeuw","snowy-rainy":"Natte sneeuw",sunny:"Zonnig",windy:"Winderig","windy-variant":"Winderig",exceptional:"Uitzonderlijk"},Yd={door:["Dicht","Open"],window:["Dicht","Open"],opening:["Dicht","Open"],garage_door:["Dicht","Open"],motion:["Geen beweging","Beweging"],occupancy:["Vrij","Bezet"],presence:["Afwezig","Aanwezig"],moisture:["Droog","Nat"]},d_={on:"Aan",off:"Uit",locked:"Op slot",unlocked:"Open",open:"Open",closed:"Dicht",home:"Thuis",not_home:"Weg",unavailable:"Niet beschikbaar",unknown:"Onbekend",heat:"Verwarmen",idle:"Inactief",auto:"Auto"},ye=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Se=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:0}),bc=class extends HTMLElement{static getStubConfig(){return JSON.parse(JSON.stringify(cr))}constructor(){super(),this.attachShadow({mode:"open"}),this._slide=0,this._history={},this._idle=new Fa(this)}setConfig(t){if(t&&t.remote&&!t.__merged){this._local=t;let e=null;try{e=JSON.parse(localStorage.getItem("huis3d-config")||"null")}catch{}this._loadRemote(),t=Zd(e||{},t)}(!t||!Array.isArray(t.slides)||!t.slides.length)&&(t={...cr,...t||{},slides:t&&t.slides||cr.slides}),Array.isArray(t.pages)||(t={...t,pages:t.pages===!1?[]:cr.pages}),!t.pages.some(e=>e.type==="house")&&t.pages.length&&(t={...t,pages:[{type:"house",name:"Huis",icon:"home"},...t.pages]}),this._config=t,this._page=0,this._slide=Math.min(this._slide,t.slides.length-1),this._built=!1,this.isConnected&&(this._build(),this._fit())}async _loadRemote(){let t=window.HUIS3D_BASE;if(t)try{let e=await fetch(`${t}/dashboard.json`);if(!e.ok)return;let n=await e.text(),i=JSON.parse(n);try{localStorage.setItem("huis3d-config",n)}catch{}this.setConfig({...Zd(i,this._local),__merged:!0})}catch{}}_personIds(t){if(t.persons!=="auto")return[].concat(t.persons);let e=this._hass?.states||{};return Object.keys(e).filter(n=>n.startsWith("person.")&&!["unknown","unavailable"].includes(e[n].state)&&(e[n].attributes.device_trackers||[]).length).sort()}set hass(t){this._hass=t,this._idle?.observe(t);let e=this._config?.pages?.find(i=>i.type==="flights")?.entity||"sensor.flightradar24_current_in_area",n=t?.states?.[e];n&&n!==this._fst&&(this._fst=n,Ud(n.attributes.flights)),this._built||(this._build(),this._fit()),this._update(),this._pageObj?.update(),this._fcSubbed||this._subForecast()}getCardSize(){return 12}getGridOptions(){return{columns:"full",rows:12}}connectedCallback(){!this._built&&this._config&&this._build(),this._built&&this._page?this._goPage(this._page,!0):this._scene?.start(),this._clock=setInterval(()=>this._tickClock(),15e3),this._idle.start(),this._onFit||(this._onFit=()=>this._fit()),window.addEventListener("resize",this._onFit),window.visualViewport?.addEventListener("resize",this._onFit),this._fit(),setTimeout(this._onFit,300),setTimeout(this._onFit,1500)}disconnectedCallback(){this._hro?.disconnect(),(this._fcUnsub||[]).forEach(t=>{try{t()}catch{}}),this._fcUnsub=[],this._fcSubbed=!1,this._scene?.stop(),this._pageObj?.destroy(),this._pageObj=null,clearInterval(this._clock),this._idle.stop(),this._onFit&&(window.removeEventListener("resize",this._onFit),window.visualViewport?.removeEventListener("resize",this._onFit))}_fit(){if(!this._built||this._config?.height)return;let t=this.shadowRoot?.querySelector(".root");t&&requestAnimationFrame(()=>{let e=Math.max(0,t.getBoundingClientRect().top+(window.scrollY||0)),n=window.innerHeight||document.documentElement.clientHeight;n>0&&t.style.setProperty("--h",Math.round(n-e)+"px")})}_build(){let t=this._config;if(!t)return;this._built=!0;let e=t.height||"calc(100dvh - var(--header-height, 56px))";this.shadowRoot.innerHTML=`
      <style>${f_}</style>
      <ha-card class="root" style="--h:${ye(e)}">
        <div class="bg"></div>
        ${t.pages.length>1?`<div class="rail glass"><button class="rlogo${t.pages[0]?.type==="house"?" active":""}" data-p="${t.pages.findIndex(r=>r.type==="house")}" title="Home">${gn("home")}</button>${t.pages.map((r,a)=>r.type==="house"?"":`<button class="rb${a===0?" active":""}" data-p="${a}" title="${ye(r.name||"")}">${r.icon&&String(r.icon).startsWith("mdi:")?`<ha-icon icon="${ye(r.icon)}"></ha-icon>`:gn(r.icon||{house:"home",lights:"bulb",flights:"plane",energy:"bolt",weather:"cloud",sea:"wave"}[r.type]||"grid")}<span>${ye(r.name||r.type)}</span></button>`).join("")}</div>`:""}
        <div class="main${t.pages.length>1?" hasrail":""}">
        <div class="page house on">
        <div class="stage"></div>
        <div class="labels"><svg class="lines"></svg></div>
        <div class="ui">
          <header>
            <div class="brand">
              <div class="logo">${gn("home")}</div>
              <div><div class="title">${ye(t.title||"Ons huis")}</div><div class="sub">${ye(t.subtitle||"")}</div></div>
            </div>
            <div class="navs"><nav>${t.slides.map((r,a)=>`<button data-i="${a}">${r.icon&&!String(r.icon).startsWith("mdi:")?gn(r.icon):r.icon?`<ha-icon icon="${ye(r.icon)}"></ha-icon>`:""}<span>${ye(r.name||"Slide "+(a+1))}</span></button>`).join("")}</nav>
            <nav class="io"><button data-io="0" class="active">${gn("home")}<span>Buiten</span></button><button data-io="1">${gn("door")}<span>Binnen</span></button></nav>
            <div class="pres"><span class="pav"></span><button class="rotb" title="Huis laten draaien of stilzetten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="9.5" ry="4" opacity=".45"/><path d="M12 4.5l5 2.7v5.6l-5 2.7-5-2.7V7.2z"/><path d="M7 7.2l5 2.7 5-2.7 M12 9.9v5.6"/></svg></button></div></div>
            <div class="clock"><div class="time"></div><div class="date"></div></div>
          </header>
          <aside class="col left"></aside>
          <aside class="col right"></aside>
          <section class="hero"></section>
          <footer class="row bottom"></footer>
          
        </div>
        </div>
        <div class="page dash"></div>
        </div>
      </ha-card>`;let n=this.shadowRoot;n.querySelectorAll("nav button[data-i]").forEach(r=>r.addEventListener("click",()=>this._go(+r.dataset.i))),n.querySelectorAll("nav.io button").forEach(r=>r.addEventListener("click",()=>this._setInside(r.dataset.io==="1"))),n.querySelectorAll(".rail .rb, .rail .rlogo").forEach(r=>r.addEventListener("click",()=>this._goPage(+r.dataset.p))),n.querySelector(".rotb").addEventListener("click",()=>this._setRotate(!this._rotate)),this._buildLabels();let i=null;n.querySelector(".ui").addEventListener("touchstart",r=>{r.target.closest(".glass")&&!r.target.closest(".thermo, .row")&&(i=r.touches[0].clientX)},{passive:!0}),n.querySelector(".ui").addEventListener("touchend",r=>{if(i==null)return;let a=r.changedTouches[0].clientX-i;i=null,Math.abs(a)>60&&this._go(this._slide+(a<0?1:-1))});try{this._thZone=+(localStorage.getItem("huis3d-thzone")||0)||0}catch{this._thZone=0}this._scene?.dispose();try{this._scene=new Ra(n.querySelector(".stage"));let r=null;try{r=localStorage.getItem("huis3d-rotate")}catch{}this._setRotate(r!=null?r==="1":t.auto_rotate!==!1,!0),this._scene.setView(this._viewOf(this._slide),!0),this.isConnected&&this._scene.start(),this._buildFlowLabels(n.querySelector(".stage"))}catch(r){n.querySelector(".stage").innerHTML=`<div class="err">3D kon niet starten: ${ye(r.message)}</div>`}this._idle.attach(n.querySelector(".root")),this._renderSlide(),this._tickClock()}_goHome(){let t=this._config.pages.findIndex(e=>e.type==="house");t>=0&&this._page!==t&&this._goPage(t),this._inside&&this._setInside(!1),this._slide!==0&&this._go(0)}_wxCfg(){return this._config.pages.find(t=>t.type==="weather")||{weather:"weather.thuis"}}async _subForecast(){if(this._fcSubbed||!this._hass)return;let t=this._wxCfg().weather;if(t){this._fcSubbed=!0,this._fc={daily:this._st(t)?.attributes.forecast||[]},this._fcUnsub=[];for(let e of["hourly","daily"]){if(this._hass.demoForecast){this._fc[e]=this._hass.demoForecast(e);continue}try{this._fcUnsub.push(await this._hass.connection.subscribeMessage(n=>{this._fc[e]=n.forecast||[],this._update()},{type:"weather/subscribe_forecast",forecast_type:e,entity_id:t}))}catch{}}this._update()}}_updWeather(t){let e=this._wxCfg(),n=this._st(e.weather),i=n?.attributes||{},r=+this._now(),a=this._st(this._config.sun_entity||"sun.sun")?.state==="below_horizon",o=Number(this._st(e.temperature)?.state??i.temperature);t.dataset.cond!==`${n?.state}${a}`&&(t.dataset.cond=`${n?.state}${a}`,t.querySelector(".wsi").innerHTML=hi(n?.state,a)),t.querySelector(".wst .v").textContent=isNaN(o)?"\u2014":Se(o,0);let l=(this._fc?.daily||[])[0];t.querySelector(".wsc").textContent=`${lr[n?.state]||n?.state||""}${l?` \xB7 ${Se(l.templow??l.temperature,0)}\xB0 / ${Se(l.temperature,0)}\xB0`:""}`;let c=Fd(this,e);t.querySelector(".wsa").innerHTML=c.deg!=null?`<svg viewBox="0 0 20 20"><g transform="rotate(${c.deg} 10 10)"><path d="M10 17 L6 5 L10 7.5 L14 5 Z" fill="currentColor"/></g></svg>`:"",t.querySelector(".wswt").textContent=c.b!=null?`${c.b} Bft${c.deg!=null?" "+ci(c.deg):""}${c.kmh!=null?` \xB7 ${Se(c.kmh,0)} km/u`:""}`:"";let h=(this._fc?.hourly||[]).filter(g=>Date.parse(g.datetime)>r).filter((g,m)=>m%2===0).slice(0,5);t.querySelector(".wshr").innerHTML=h.map(g=>{let m=new Date(g.datetime).getHours();return`<div><span>${String(m).padStart(2,"0")}</span>${hi(g.condition,m<8||m>17)}<b>${Se(g.temperature,0)}\xB0</b></div>`}).join("");let d=(this._fc?.hourly||[]).filter(g=>{let m=Date.parse(g.datetime);return m>r&&m<r+12*36e5&&(g.precipitation||0)>=.2}),u=this._hass?.config||{},f=yc(r,u.latitude??52.62,u.longitude??4.63),p=g=>new Date(g).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),x=r<f.rise?`zon op ${p(f.rise)}`:r<f.set?`zon onder ${p(f.set)}`:`zon op ${p(f.rise+864e5)}`;t.querySelector(".wsf").innerHTML=`<span class="${d.length?"rain":"dry"}">${d.length?`Regen vanaf ${p(Date.parse(d[0].datetime))}`:"Droog komende 12 uur"}</span><span>${x}</span>`}_syncHeights(){this._hro?.disconnect();let t=this.shadowRoot,e=t.querySelector(".col.left .card.thermo"),n=t.querySelector(".col.right .card.wsum");if(!e||!n)return;let i=()=>{if(e.style.minHeight="",n.style.minHeight="",window.matchMedia("(max-width: 900px)").matches)return;let a=Math.max(e.offsetHeight,n.offsetHeight);e.style.minHeight=n.style.minHeight=a+"px"},r=0;this._hro=new ResizeObserver(()=>{cancelAnimationFrame(r),r=requestAnimationFrame(i)}),this._hro.observe(e),this._hro.observe(n),i()}_updPresence(){let t=this.shadowRoot.querySelector(".pav");if(!t)return;let e=this._config.slides.flatMap(r=>r.cards||[]).find(r=>r.persons)||{persons:"auto"},n=this._personIds(e).map(r=>[r,this._st(r)]).filter(([,r])=>r?.state==="home"),i=n.map(([r,a])=>r+"|"+(a.attributes.entity_picture||"")).join(",");t.dataset.k!==i&&(t.dataset.k=i,t.innerHTML=n.map(([r,a])=>{let o=a.attributes,l=o.friendly_name||r.split(".")[1].replace(/_/g," ");return`<button class="pav1" data-e="${ye(r)}" title="${ye(l)} is thuis"${o.entity_picture?` style="background-image:url(&quot;${ye(o.entity_picture)}&quot;)"`:""}>${o.entity_picture?"":ye(l.charAt(0).toUpperCase())}</button>`}).join(""),t.querySelectorAll(".pav1").forEach(r=>r.addEventListener("click",()=>this._moreInfo(r.dataset.e))))}_setRotate(t,e){this._rotate=t,this._scene?.setAutoRotate(t);let n=this.shadowRoot.querySelector(".rotb");if(n&&(n.classList.toggle("on",t),n.title=t?"Huis draait \u2013 tik om te stoppen":"Huis staat stil \u2013 tik om te draaien"),!e)try{localStorage.setItem("huis3d-rotate",t?"1":"0")}catch{}}_goPage(t,e){let n=this._config,i=n.pages[t];if(!i)return;if(i.navigation_path){history.pushState(null,"",i.navigation_path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));return}if(t===this._page&&!e)return;this._page=t;let r=this.shadowRoot;r.querySelectorAll(".rail .rb, .rail .rlogo").forEach(l=>l.classList.toggle("active",+l.dataset.p===t)),this._pageObj?.destroy(),this._pageObj=null;let a=r.querySelector(".page.dash"),o=r.querySelector(".page.house");i.type==="house"?(a.classList.remove("on"),a.innerHTML="",o.classList.add("on"),this.isConnected&&this._idle.mode==="awake"&&this._scene?.start()):(this._scene?.stop(),o.classList.remove("on"),a.classList.add("on"),a.scrollTop=0,this._pageObj=Od(this,i,a),this._pageObj?.render(),this._hass&&this._pageObj?.update(),this._tickClock()),r.querySelector(".root").dataset.page=i.type}_setInside(t,e){this._inside=!!t;let n=this.shadowRoot;n.querySelectorAll("nav.io button").forEach(i=>i.classList.toggle("active",i.dataset.io==="1"===this._inside)),n.querySelector(".root").classList.toggle("inside",this._inside),this._scene?.setInterior(this._inside),e||this._scene?.setView(this._inside?"interior":this._viewOf(this._slide)),this._scene&&(this._scene.onFrame=this._inside?()=>this._placeLabels():null),this._updateLabels()}_roomCfg(){return this._config.rooms||cr.rooms}_buildLabels(){let t=this.shadowRoot.querySelector(".labels");t.querySelectorAll(".rl").forEach(e=>e.remove()),this._labels={};for(let[e,n]of Object.entries(this._roomCfg())){let i=document.createElement("div");i.className="rl",i.innerHTML=`<div class="rn">${ye(n.name||e)}</div><div class="rv"></div>`,i.addEventListener("click",()=>n.temperature&&this._moreInfo(n.temperature)),t.appendChild(i),this._labels[e]=i}}_updateLabels(){if(!(!this._labels||!this._hass))for(let[t,e]of Object.entries(this._roomCfg())){let n=this._labels[t];if(!n)continue;let i=[];if(e.temperature){let a=this._fmt({entity:e.temperature,decimals:1});a.raw!=null&&i.push(`${a.v}\xB0`)}if(e.humidity){let a=this._fmt({entity:e.humidity,decimals:0});a.raw!=null&&i.push(`${a.v}% vocht`)}let r=[].concat(this._config.lights?.[t]||[]).some(a=>this._st(a)?.state==="on");r&&i.push("licht aan"),n.querySelector(".rv").textContent=i.join(" \xB7 "),n.classList.toggle("lit",r)}}_placeLabels(){let t=this._scene,e=this.shadowRoot;if(!t||!this._labels)return;let n=t.container.clientWidth,i=t.container.clientHeight,r=t.projectRooms().filter(u=>this._labels[u.id]&&u.visible),a=r.reduce((u,f)=>u+f.x,0)/Math.max(1,r.length),o={l:[],r:[]};r.forEach(u=>o[u.x<a?"l":"r"].push(u));let l="",c=n<700,h=c?70:150;for(let[u,f]of Object.entries(o)){f.sort((x,g)=>x.y-g.y);let p=-1e9;for(let x of f){let g=this._labels[x.id],m=g.offsetWidth||120,S=g.offsetHeight||36,M=Math.max(x.y-S/2-26,p+8,70);p=M+S;let y=u==="l"?Math.max(8,x.x-h-m):Math.min(n-m-8,x.x+h);g.style.transform=`translate(${y|0}px, ${M|0}px)`,g.style.opacity=1;let C=u==="l"?y+m:y,T=M+S-3;l+=`<line x1="${x.x|0}" y1="${x.y|0}" x2="${C|0}" y2="${T|0}"/><line x1="${C|0}" y1="${T|0}" x2="${(u==="l"?y:y+m)|0}" y2="${T|0}"/><circle cx="${x.x|0}" cy="${x.y|0}" r="3"/>`}}for(let u of Object.keys(this._labels))r.find(f=>f.id===u)||(this._labels[u].style.opacity=0);let d=e.querySelector(".labels svg");d.setAttribute("viewBox",`0 0 ${n} ${i}`),d.innerHTML=l}_viewOf(t){return this._config.slides[t]?.view||(t===0?"house":"solar")}_go(t){let e=this._config.slides.length;if(t=(t%e+e)%e,t===this._slide)return;this._slide=t,this._inside&&this._config.slides[t]?.solar&&this._setInside(!1,!0),this._scene?.setView(this._inside?"interior":this._viewOf(t));let n=this.shadowRoot.querySelector(".ui");n.classList.add("switching"),setTimeout(()=>{this._renderSlide(),this._update(),n.classList.remove("switching")},220)}_renderSlide(){let t=this.shadowRoot,e=this._config.slides[this._slide];t.querySelectorAll("nav button[data-i]").forEach((o,l)=>o.classList.toggle("active",l===this._slide)),t.querySelector("nav.io").classList.toggle("off",!!e.solar);let n={left:[],right:[],bottom:[]};(e.cards||[]).forEach((o,l)=>{o.persons||(n[o.position]||n.bottom).push({cd:o,idx:l})});for(let o of["left","right","bottom"])t.querySelector(`.${o}`).innerHTML=n[o].map(({cd:l,idx:c})=>l.thermostat?Ed(l,c,this._thZone||0):l.climate?Ad(l,c):o==="bottom"&&e.bottom_style!=="cards"?Pd(l,c):l.summary==="weather"?`
        <div class="glass card wsum" data-idx="${c}" tabindex="0">
          <div class="wsh"><span>${ye(l.name||"Weer")}</span><span class="wsgo">\u203A</span></div>
          <div class="wsn"><div class="wsi"></div><div class="wst"><span class="v">\u2014</span><span class="u">\xB0</span></div><div class="wsr"><div class="wsc"></div><div class="wsw"><span class="wsa"></span><span class="wswt"></span></div></div></div>
          <div class="wshr"></div>
          <div class="wsf"></div>
        </div>`:l.persons?`
        <div class="glass card people" data-idx="${c}">
          <div class="pname">${ye(l.name||"Wie is er thuis")}<span class="pcount"></span></div>
          <div class="plist">${this._personIds(l).map(h=>`<button class="pp" data-e="${ye(h)}"><span class="av"></span><span class="pt2"><b></b><small></small></span></button>`).join("")}</div>
        </div>`:`
        <div class="glass card" data-idx="${c}" tabindex="0">
          <div class="ic">${u_(l.icon)}</div>
          <div class="txt">
            <div class="name">${ye(l.name||l.entity)}</div>
            <div class="val"><span class="v">\u2014</span><span class="u"></span></div>
            <div class="sec"></div>
          </div>
          ${l.bar_max?'<div class="bar"><i></i></div>':""}
        </div>`).join("");let i=this._config.pages?.findIndex(o=>o.type==="flights")??-1;i>=0&&!e.solar&&t.querySelector(".right")&&(t.querySelector(".right").insertAdjacentHTML("beforeend",'<div class="glass card fover" tabindex="0" hidden></div>'),t.querySelector(".card.fover").addEventListener("click",()=>this._goPage(i)));let r=this._config.pages?.findIndex(o=>o.type==="sea"&&o.tide_forecast)??-1;if(r>=0&&!e.solar&&(t.querySelector(".right")||t.querySelector(".left"))){let o=t.querySelector(".right"),l=o?.querySelector(".card.wsum"),c='<div class="glass card ftide" tabindex="0"></div>';l?l.insertAdjacentHTML("afterend",c):(o||t.querySelector(".left")).insertAdjacentHTML("afterbegin",c),t.querySelector(".card.ftide").addEventListener("click",()=>this._goPage(r))}t.querySelectorAll(".card.people .pp").forEach(o=>o.addEventListener("click",()=>this._moreInfo(o.dataset.e))),t.querySelectorAll(".card.wsum").forEach(o=>{let l=()=>{let c=this._config.pages.findIndex(h=>h.type==="weather");c>=0?this._goPage(c):this._moreInfo(this._wxCfg().weather)};o.addEventListener("click",l),o.addEventListener("keydown",c=>{c.key==="Enter"&&l()})}),t.querySelectorAll(".card.thermo").forEach(o=>Td(this,o,e.cards[+o.dataset.idx])),this._syncHeights(),t.querySelectorAll(".card.clim").forEach(o=>Rd(this,o,e.cards[+o.dataset.idx])),t.querySelectorAll(".row .chip").forEach(o=>{let l=e.cards[+o.dataset.idx];o.addEventListener("click",()=>{let c=l.page?this._config.pages.findIndex(d=>d.type===l.page):-1,h=l.source==="solar_now"?this._config.slides.findIndex(d=>d.solar):-1;h>=0?this._go(h):c>=0?this._goPage(c):l.entity&&this._moreInfo(l.entity)})}),t.querySelectorAll(".card:not(.people):not(.wsum):not(.thermo):not(.clim):not(.fover):not(.ftide)").forEach(o=>{let l=e.cards[+o.dataset.idx],c=()=>l.entity&&this._moreInfo(l.entity);o.addEventListener("click",c),o.addEventListener("keydown",h=>{h.key==="Enter"&&c()})});let a=t.querySelector(".hero");e.solar?(a.innerHTML=`
        <div class="glass solarhero">
          <div><div class="gtitle">Opbrengst nu</div><div class="gauge">
            <svg viewBox="0 0 120 70"><path class="track" d="M10 62 A50 50 0 0 1 110 62"/><path class="arc" d="M10 62 A50 50 0 0 1 110 62" pathLength="100"/></svg>
            <div class="gval"><span class="v">\u2014</span><span class="u">kW</span><div class="gl"></div></div>
          </div></div>
          <div class="spark">
            <div class="sl"><span>Vandaag</span><span class="peak"></span></div>
            <svg viewBox="0 0 300 80" preserveAspectRatio="none"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc857" stop-opacity=".55"/><stop offset="1" stop-color="#ffc857" stop-opacity="0"/></linearGradient></defs><path class="area" fill="url(#sg)"/><path class="line"/><line class="now" y1="0" y2="80"/></svg>
            <div class="axis"><span>06</span><span>09</span><span>12</span><span>15</span><span>18</span><span>21</span></div>
          </div>
        </div>`,a.querySelector(".solarhero").addEventListener("click",()=>this._moreInfo(e.solar.power_entity)),this._loadHistory(e.solar)):a.innerHTML="",t.querySelector(".root").dataset.view=e.view||""}_st(t){return t&&this._hass?.states?.[t]}_solarCfg(){let t=this._config,e=t.slides.find(i=>i.solar)?.solar||t.solar;if(!e)return null;let n=this._hass?.config||{};return{...e,peak:e.peak_power||1720,tilt:e.tilt??48,azimuth:e.azimuth??270,lat:e.latitude??n.latitude??52.62,lon:e.longitude??n.longitude??4.63}}_solarNow(){let t=this._solarCfg();if(!t)return null;let e=this._st(t.power_entity);if(e&&!isNaN(Number(e.state))){let n=Number(e.state);return e.attributes.unit_of_measurement==="kW"&&(n*=1e3),{w:n,estimate:!1,o:t}}return{w:oc(this._now(),t),estimate:!0,o:t}}_now(){return this._hass?.demoNow?this._hass.demoNow():new Date}_fmtSource(t){let e=this._solarCfg();if(!e)return{v:"\u2014",u:"",raw:null};let n=this._now(),i=vs(n,e),r=a=>new Date(a).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"});switch(t.source){case"solar_now":{let a=this._solarNow();return a.w>=1e3?{v:Se(a.w/1e3,2),u:"kW",raw:a.w}:{v:Se(a.w,0),u:"W",raw:a.w,sec:a.estimate?"schatting, heldere lucht":""}}case"solar_today":{let a=bs(i),o=bs(i,+n);return{v:Se(o,2),u:"kWh",raw:o,sec:`van ${Se(a,2)} kWh bij heldere lucht`}}case"solar_peak":{let a=i.reduce((o,l)=>l[1]>o[1]?l:o,[0,0]);return{v:Se(a[1]/1e3,2),u:"kW",raw:a[1],sec:a[1]>0?"om "+r(a[0]):""}}case"sun":{let a=this._st(this._config.sun_entity||"sun.sun"),o=a?.attributes.elevation!=null?{alt:a.attributes.elevation,az:a.attributes.azimuth}:oi(n,e.lat,e.lon),l=["N","NNO","NO","ONO","O","OZO","ZO","ZZO","Z","ZZW","ZW","WZW","W","WNW","NW","NNW"];return o.alt>0?{v:Se(o.alt,0),u:"\xB0 hoog",raw:o.alt,sec:"uit het "+l[Math.round(o.az/22.5)%16]}:{v:"Onder",u:"",raw:null,sec:"panelen liggen op het westen"}}case"solar_info":return{v:`${e.panels||4} \xD7 ${Math.round(e.peak/(e.panels||4))}`,u:"Wp",raw:null,sec:`${Se(e.peak/1e3,2)} kWp \xB7 westdak ${Math.round(e.tilt)}\xB0`}}return{v:"\u2014",u:"",raw:null}}_fmt(t){if(t.source)return this._fmtSource(t);let e=this._st(t.entity);if(!e)return{v:"\u2014",u:"",raw:null,sec:t.entity?"niet gevonden":""};let n=t.attribute?e.attributes[t.attribute]:e.state,i=t.unit??(t.attribute?"":e.attributes.unit_of_measurement||""),r=t.entity.split(".")[0];if(r==="weather"&&!t.attribute){let o=e.attributes.temperature,l=e.attributes.temperature_unit||"\xB0C";return{v:o!=null?Se(o,1):"\u2014",u:l,raw:o,sec:qd[e.state]||e.state}}if(r==="binary_sensor"&&!t.attribute){let o=Yd[e.attributes.device_class]||Yd[/deur|door/.test(t.entity)?"door":/beweging|motion|bezetting/.test(t.entity)?"motion":""];if(o&&(n==="on"||n==="off"))return{v:o[n==="on"?1:0],u:"",raw:null}}let a=Number(n);if(n!==""&&n!=null&&!isNaN(a)){let o=a,l=t.decimals;return i==="W"&&Math.abs(a)>=1e3&&!t.unit&&(o=a/1e3,i="kW"),l==null&&(l=Math.abs(o)>=100?0:Math.abs(o)<1&&o!==0?2:1),{v:Se(o,l),u:i,raw:a}}return{v:d_[n]||n,u:"",raw:null}}_updTide(){let t=this.shadowRoot.querySelector(".card.ftide");if(!t)return;let e=this._config.pages.find(R=>R.type==="sea")||{},n=+this._now(),i=R=>{let $=Number(this._st(R)?.state);return isNaN($)?null:$},r=ka(this._st(e.tide_forecast));if(!r.length){t.innerHTML='<div class="fo-h"><span>'+gn("wave")+' Eb en vloed</span></div><div class="mrows"><div><span>Geen verwachting</span></div></div>';return}let a=`${r.length}|${r[0][0]}|${Math.floor(n/3e5)}`;if(t.dataset.k===a)return;t.dataset.k=a;let o=i(e.tide_now)??r.reduce((R,$)=>Math.abs($[0]-n)<Math.abs(R[0]-n)?$:R)[1],l=r.find(R=>R[0]>=n+30*6e4),c=l?l[1]>o:null,h=[];for(let[R,$]of[[e.high_water,!0],[e.low_water,!1]]){let G=this._st(R),W=Date.parse(G?.attributes?.Expected_Peak_Time||"");G&&!isNaN(W)&&h.push({t:W,v:i(R),hw:$})}let d=vc(r),u=(h.length?h:d.filter(R=>R.t>n)).sort((R,$)=>R.t-$.t).slice(0,2),f=R=>new Date(R).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),p=n-6*36e5,x=n+18*36e5,g=r.filter(R=>R[0]>=p-36e5&&R[0]<=x+36e5),m=260,S=34,M=g.map(R=>R[1]),y=Math.min(...M,o),C=Math.max(...M,o),T=R=>(R-p)/(x-p)*m,P=R=>4+(1-(R-y)/(C-y||1))*(S-8),D=g.map(R=>`${T(R[0]).toFixed(1)},${P(R[1]).toFixed(1)}`).join(" "),b=`<svg viewBox="0 0 ${m} ${S}" class="tsp" preserveAspectRatio="none"><polygon points="0,${S} ${D} ${m},${S}" fill="rgba(100,170,255,.08)"/><polyline points="${D}" fill="none" stroke="#7fb8ff" stroke-opacity=".7" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
      <circle cx="${T(n)}" cy="${P(o).toFixed(1)}" r="3" fill="#fff"/></svg>`;t.innerHTML=`<div class="fo-h"><span>${gn("wave")} Eb en vloed</span><small>${c==null?"":c?"vloed \xB7 ":"eb \xB7 "}${Math.round(o)} cm</small></div>${b}
      <div class="tnx">${u.map(R=>`<span>${R.hw?"Hoog":"Laag"} <b>${f(R.t)}</b></span>`).join("")}</div>`}_updFlyover(){let t=this.shadowRoot.querySelector(".card.fover");if(!t)return;let e=this._config.pages.find(o=>o.type==="flights")||{},n=e.audible_km||5,i=(this._hass.states[e.entity||"sensor.flightradar24_current_in_area"]?.attributes.flights||[]).filter(o=>o&&!o.on_ground&&mn(o)!=null&&mn(o)<=n).sort((o,l)=>mn(o)-mn(l)),r=i[0];if(t.hidden=!1,!r){let o=this._hass.states[e.entity||"sensor.flightradar24_current_in_area"]?.attributes.flights||[],l=new Date(this._now());l.setHours(0,0,0,0);let c=Object.values(or()).filter(x=>x.t>=+l),h=c.filter(x=>Ua(x)<=n).sort((x,g)=>g.t-x.t),d=h.filter(x=>x.h>0).sort((x,g)=>x.h-g.h)[0],u=h[0],f=x=>new Date(x).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),p=`d|${h.length}|${c.length}|${o.length}|${u?.t}`;if(t.dataset.k===p)return;t.dataset.k=p,t.innerHTML=`<div class="fo-h"><span>${gn("plane")} Vliegtuigen vandaag</span><small>${o.filter(x=>!x.on_ground).length} in de buurt</small></div>
        <div class="mrows"><div><span>Boven het huis</span><b>${h.length} ${h.length===1?"vlucht":"vluchten"}</b></div><div><span>Laagste</span><b>${d?d.h.toLocaleString("nl-NL")+" m":"\u2014"}</b></div><div><span>Laatste</span><b>${u?f(u.t)+" \xB7 "+ye(u.n):"\u2014"}</b></div></div>`;return}t.dataset.k="";let a=r.altitude!=null?Math.round(r.altitude*.3048):null;t.innerHTML=`<div class="fo-h"><span>${gn("plane")} Nu boven het huis</span>${i.length>1?`<small>+${i.length-1}</small>`:""}</div>
      <div class="fo-b"><i></i><div class="fo-t"><div class="fo-r"><b>${ye(r.flight_number||r.callsign||"\u2014")}</b><span>${ye(r.airport_origin_code_iata||"?")} \u2192 ${ye(r.airport_destination_code_iata||"?")}</span></div>
      <small>${a!=null?a.toLocaleString("nl-NL")+" m hoog \xB7 ":""}${(r.distance||0).toLocaleString("nl-NL",{maximumFractionDigits:1})} km</small>
      ${Ni(r)?`<em>${ye(Ni(r))}</em>`:""}</div></div>`}_update(){if(!this._built||!this._hass)return;let t=this._config,e=this.shadowRoot,n=t.slides[this._slide];this._updFlyover(),this._updTide(),this._updPresence(),e.querySelectorAll(".card.wsum").forEach(h=>this._updWeather(h)),e.querySelectorAll(".card.thermo").forEach(h=>La(this,h,n.cards[+h.dataset.idx])),e.querySelectorAll(".card.clim").forEach(h=>Cd(this,h,n.cards[+h.dataset.idx])),e.querySelectorAll(".row .chip").forEach(h=>this._updChip(h,n.cards[+h.dataset.idx])),e.querySelectorAll(".card:not(.people):not(.wsum):not(.thermo):not(.clim):not(.fover):not(.ftide)").forEach(h=>{let d=n.cards[+h.dataset.idx],u=this._fmt(d);h.querySelector(".v").textContent=u.v,h.querySelector(".u").textContent=u.u;let f=u.sec||"";if(d.secondary){let g=this._st(d.secondary);if(g&&d.secondary.startsWith("weather."))f=qd[g.state]||g.state;else{let m=this._fmt({entity:d.secondary});f=`${m.v}${m.u?" "+m.u:""}`}}h.querySelector(".sec").textContent=f;let p=this._st(d.entity);h.classList.toggle("alert",!!p&&(["unlocked","open"].includes(p.state)||/^binary_sensor\..*(deur|door|raam|window)/.test(d.entity)&&p.state==="on"));let x=h.querySelector(".bar i");x&&(x.style.width=`${Math.max(0,Math.min(100,(u.raw||0)/d.bar_max*100))}%`)});let i=this._st(t.sun_entity||"sun.sun"),r=t.night===!0||t.night!==!1&&i?.state==="below_horizon";r!==this._night&&(this._night=r,e.querySelector(".root").classList.toggle("night",r)),this._scene&&this._scene.night!==r&&this._scene.setNight(r);let a=this._solarCfg()||{lat:this._hass.config?.latitude??52.62,lon:this._hass.config?.longitude??4.63},o=i?.attributes.elevation!=null?{alt:i.attributes.elevation,az:i.attributes.azimuth}:oi(this._now(),a.lat,a.lon);this._scene?.setSunPosition(o.az,o.alt),this._scene?.setSky(o,wd(this._now(),a.lat,a.lon)),this._updFlows();let l={};for(let[h,d]of Object.entries(t.lights||{})){let u=0;for(let f of[].concat(d)){let p=this._st(f);p?.state==="on"&&(u=Math.max(u,p.attributes.brightness!=null?Math.max(.25,p.attributes.brightness/255):1))}l[h]=u}this._scene?.setRoomLights(l),this._updateLabels();let c=this._solarNow();if(c){let h=c.o.peak,d=c.w;this._scene?.setSolar(d/h);let u=e.querySelector(".solarhero");u&&(u.querySelector(".gval .v").textContent=Se(d/1e3,2),u.querySelector(".arc").style.strokeDasharray=`${Math.min(100,d/h*100)} 100`,u.querySelector(".gl").textContent=c.estimate?"schatting bij heldere lucht":`${Math.round(d/h*100)}% van piekvermogen`)}}async _loadHistory(t){let e=t?.power_entity;if(!e||!this._st(e)){let a=this._solarCfg();a&&this._drawSpark(vs(this._now(),a),!0);return}let n=Date.now(),i=this._history[e],r=i&&n-i.ts<5*6e4?i.pts:null;if(!r){r=[];let a=new Date;a.setHours(0,0,0,0);try{if(this._hass?.callApi){let o=await this._hass.callApi("GET",`history/period/${a.toISOString()}?filter_entity_id=${encodeURIComponent(e)}&minimal_response&no_attributes`),l=o&&o[0]||[],c=this._st(e)?.attributes.unit_of_measurement==="kW";r=l.map(h=>[new Date(h.last_changed||h.lu*1e3).getTime(),(Number(h.state||h.s)||0)*(c?1e3:1)]).filter(h=>!isNaN(h[1]))}else this._hass?.demoHistory&&(r=this._hass.demoHistory(e))}catch{r=this._hass?.demoHistory?this._hass.demoHistory(e):[]}this._history[e]={ts:n,pts:r}}this._drawSpark(r)}_drawSpark(t,e){let n=this.shadowRoot.querySelector(".spark");if(!n)return;let i=this._now();i.setHours(6,0,0,0);let r=i.getTime(),a=r+15*36e5;n.querySelector(".sl span").textContent=e?"Vandaag, heldere lucht":"Vandaag";let o=Math.max(1,...t.map(p=>p[1])),l=p=>(p-r)/(a-r)*300,c=p=>76-p/o*70,h=t.filter(p=>p[0]>=r&&p[0]<=a);if(h.length<2){n.querySelector(".line").setAttribute("d",""),n.querySelector(".area").setAttribute("d",""),n.querySelector(".peak").textContent="nog geen data";return}let d=h.map((p,x)=>`${x?"L":"M"}${l(p[0]).toFixed(1)} ${c(p[1]).toFixed(1)}`).join(" ");n.querySelector(".line").setAttribute("d",d),n.querySelector(".area").setAttribute("d",`${d} L${l(h[h.length-1][0]).toFixed(1)} 80 L${l(h[0][0]).toFixed(1)} 80 Z`);let u=l(+this._now()),f=n.querySelector(".now");f.setAttribute("x1",u),f.setAttribute("x2",u),n.querySelector(".peak").textContent=`piek ${Se(o/1e3,2)} kW`}_buildFlowLabels(t){t.querySelectorAll(".flab").forEach(e=>e.remove()),this._flab={};for(let e of["solar","grid"]){let n=document.createElement("div");n.className=`flab flab-${e}`,n.innerHTML='<span class="fdot"></span><span class="ft"><b></b><small></small></span>',t.appendChild(n),this._flab[e]=n}this._scene.onFlows=()=>{let e=this._scene.projectFlows();for(let n of["solar","grid"]){let i=this._flab[n],r=e[n];if(!r||this._inside){i.style.opacity="0";continue}let a=this._scene.container.clientWidth,o=this._scene.container.clientHeight,l=(i.offsetWidth||90)/2+6,c=(i.offsetHeight||30)/2+6,h=this._colR-this._colL>2*l?this._colL:0,d=this._colR-this._colL>2*l?this._colR:a,u=Math.min(d-l,Math.max(h+l,r.x)),f=Math.min(o-c-(this._botH||0),Math.max(c,r.y));i.style.transform=`translate(${u.toFixed(1)}px, ${f.toFixed(1)}px) translate(-50%, -50%)`,i.style.opacity=String(r.vis)}}}_updFlows(){let t=this._config;if(!this._scene||!this._flab)return;let e=this.shadowRoot.querySelector(".row.bottom")?.getBoundingClientRect(),n=this._scene.container.getBoundingClientRect();this._botH=e&&e.height?Math.max(0,n.bottom-e.top+4):0;let i=this.shadowRoot.querySelector(".col.left")?.getBoundingClientRect(),r=this.shadowRoot.querySelector(".col.right")?.getBoundingClientRect();if(this._colL=i&&i.width?Math.max(0,i.right-n.left+4):0,this._colR=r&&r.width?Math.min(n.width,r.left-n.left-4):n.width,t.flows===!1){this._scene.setFlows({});return}let a=p=>Math.abs(p)>=1e3?`${Se(Math.abs(p)/1e3,2)} kW`:`${Se(Math.abs(p),0)} W`,o=this._idle?.solarNow(),l=o?o.w:null,c=t.pages?.find(p=>p.type==="energy")?.power,h=Number(this._st(c)?.state),d=c&&!isNaN(h)?h:null;this._scene.setFlows({solar:l,grid:d});let u=this._flab.solar,f=this._flab.grid;l!=null&&(u.querySelector("b").textContent=a(l),u.querySelector("small").textContent=o.estimate&&!o.back?"Zon (geschat)":"Zonnepanelen"),d!=null&&(f.querySelector("b").textContent=a(d),f.querySelector("small").textContent=d<0?"Naar het net":"Van het net",f.classList.toggle("back",d<0))}_lightIds(){let t=this._config.pages.find(e=>e.type==="lights");return t?(t.rooms||[]).flatMap(e=>(e.lights||[]).map(n=>typeof n=="string"?n:n.entity)):Object.values(this._config.lights||{}).flat()}_updChip(t,e){if(e.source==="solar_now"||e.source==="done"){let o=null,l=e.name||"";if(e.source==="solar_now"){let c=this._idle?.solarNow();c&&(o=c.w>=1e3?`${Se(c.w/1e3,2)} kW`:`${Se(c.w,0)} W`,l=e.name||"Zon wekt op")}else{let c=this._idle?.doneItems().find(h=>h.a.entity===e.entity);c&&(o=`${c.a.name||e.name||""} klaar`,l=`sinds ${String(c.t.getHours()).padStart(2,"0")}:${String(c.t.getMinutes()).padStart(2,"0")}`)}if(t.style.display=o?"":"none",!o)return;t.querySelector("b").textContent=o,t.querySelector("small").textContent=l,t.dataset.tone=e.tone||(e.source==="solar_now"?"green":"violet"),t.dataset.pulse="1";return}let n=Id(this,e);if(t.style.display=n?"":"none",!n)return;let i,r=e.name||"",a="";if(e.source==="lights_on"){let o=this._lightIds(),l=o.filter(c=>this._st(c)?.state==="on").length;i=l?`${l} aan`:"Alles uit",a=l?"warm":"dim"}else{let o=this._fmt(e);i=`${o.v}${o.u?" "+o.u:""}`,e.export_name&&o.raw!=null&&o.raw<0?(r=e.export_name,i=`${this._fmt({...e}).v.replace("-","")}${o.u?" "+o.u:""}`,a="green"):e.warn_above!=null&&o.raw!=null&&o.raw>e.warn_above&&(a="hot");let l=this._st(e.entity);l&&/^binary_sensor\./.test(e.entity)&&l.state==="on"&&(a="alert")}t.querySelector("b").textContent=i,t.querySelector("small").textContent=r,t.dataset.tone=a||e.tone||""}_moreInfo(t){let e=new Event("hass-more-info",{bubbles:!0,composed:!0});e.detail={entityId:t},this.dispatchEvent(e)}_tickClock(){let t=this.shadowRoot;if(!t.querySelector(".time"))return;let e=new Date,n=a=>String(a).padStart(2,"0"),i=`${n(e.getHours())}${n(e.getMinutes())}`;t.querySelectorAll(".time").forEach(a=>{a.dataset.t!==i&&(a.dataset.t=i,a.innerHTML=`<b>${n(e.getHours())}</b><i>:</i><span>${n(e.getMinutes())}</span>`)}),t.querySelectorAll(".date").forEach(a=>{a.textContent=e.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"})}),this._pageObj&&this._hass&&this._pageObj.update();let r=this._config?.slides[this._slide];r?.solar&&this._loadHistory(r.solar)}};function Zd(s,t){let{remote:e,type:n,page_overrides:i,__merged:r,...a}=t||{},o={...s,...a};return i&&Array.isArray(o.pages)&&(o.pages=o.pages.map(l=>i[l.type]?{...l,...i[l.type]}:l)),o}function gn(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${(Xd[s]||Xd.home).split(" M").map((e,n)=>`<path d="${n?"M"+e:e}"/>`).join("")}</svg>`}function u_(s){return s&&String(s).startsWith("mdi:")?`<ha-icon icon="${ye(s)}"></ha-icon>`:gn(s)}var f_=`
:host { display:block; }
.root { display:block; position:relative; height:var(--h); min-height:560px; overflow:hidden; border-radius:var(--ha-card-border-radius,20px); border:none; color:#f3f5f9;
  font-family: var(--paper-font-body1_-_font-family, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif); background:#0a0b0e; }
.bg { position:absolute; inset:0; background: radial-gradient(120% 90% at 50% 30%, #262a31 0%, #15171b 48%, #08090b 100%); transition: background 1s; }
.night .bg { background: radial-gradient(120% 90% at 50% 30%, #1c1f25 0%, #0f1114 50%, #050607 100%); }
.stage { position:absolute; inset:0; }
.main { position:absolute; inset:0; } .main.hasrail { left:92px; }
.page { position:absolute; inset:0; } .page.house { display:none; } .page.house.on { display:block; }
.hasrail .logo { display:none; }
.rail { position:absolute; left:14px; top:14px; bottom:14px; width:68px; z-index:3; display:flex; flex-direction:column; align-items:center; gap:8px; padding:12px 0; box-sizing:border-box; border-radius:22px; }
.rlogo { all:unset; cursor:pointer; box-sizing:border-box; width:46px; height:46px; border-radius:14px; display:grid; place-items:center; color:#ffc857; background: rgba(255,200,87,.08); border:1px solid rgba(255,200,87,.22); margin-bottom:10px; transition: all .2s; }
.rlogo:hover { background: rgba(255,200,87,.14); } .rlogo.active { background: rgba(255,200,87,.16); border-color: rgba(255,200,87,.55); box-shadow: 0 0 16px rgba(255,200,87,.25); }
.rlogo svg { width:22px; height:22px; }
.rb { all:unset; cursor:pointer; width:56px; padding:10px 0 8px; border-radius:14px; display:flex; flex-direction:column; align-items:center; gap:5px; font-size:11px; color:#c9d0dc; transition: background .2s, color .2s, box-shadow .2s; }
.rb svg, .rb ha-icon { width:22px; height:22px; --mdc-icon-size:22px; }
.rb:hover { background: rgba(255,255,255,.08); color:#fff; }
.rb.active { color:#fff; background: rgba(255,255,255,.12); box-shadow: 0 0 0 1px rgba(255,255,255,.22); }
.stage canvas { touch-action:none; cursor:grab; }
.stage canvas:active { cursor:grabbing; }
.err { padding:80px 24px; text-align:center; opacity:.8; }
.ui { position:absolute; inset:0; display:grid; pointer-events:none; padding:18px; gap:14px;
  grid-template-columns: minmax(200px, 250px) 1fr minmax(200px, 250px);
  grid-template-rows: auto 1fr auto; grid-template-areas: "head head head" "left mid right" "left bottom right"; transition: opacity .22s; }
.ui.switching .col, .ui.switching .row, .ui.switching .hero { opacity:0; transform: translateY(6px); }
.col, .row, .hero { transition: opacity .25s, transform .25s; }
.glass { pointer-events:auto; background: rgba(20,22,26,.55); border:1px solid rgba(255,255,255,.09); border-radius:18px;
  backdrop-filter: blur(16px) saturate(140%); -webkit-backdrop-filter: blur(16px) saturate(140%); box-shadow: 0 10px 30px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.06); }
header { grid-area:head; display:flex; align-items:center; justify-content:space-between; gap:16px; }
.brand { display:flex; align-items:center; gap:12px; pointer-events:auto; }
.logo { width:40px; height:40px; border-radius:12px; display:grid; place-items:center; color:#ffc857; background: rgba(255,200,87,.12); border:1px solid rgba(255,200,87,.35); }
.logo svg { width:22px; height:22px; }
.title { font-size:22px; font-weight:600; letter-spacing:.2px; }
.sub { font-size:12.5px; opacity:.7; margin-top:2px; }
nav { display:flex; gap:6px; padding:5px; pointer-events:auto; background: rgba(20,22,26,.55); border:1px solid rgba(255,255,255,.09); border-radius:16px; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
nav button { all:unset; cursor:pointer; display:flex; align-items:center; gap:8px; padding:9px 16px; border-radius:12px; font-size:14px; color:#d6dbe5; transition: background .2s, color .2s, box-shadow .2s; }
nav button svg, nav button ha-icon { width:18px; height:18px; --mdc-icon-size:18px; }
nav button:hover { background: rgba(255,255,255,.08); }
nav button.active { color:#fff; background: rgba(255,255,255,.12); box-shadow: 0 0 0 1px rgba(255,255,255,.22); }
.clock { flex:none; text-align:right; pointer-events:auto; display:flex; flex-direction:column; align-items:flex-end; gap:5px; }
.time { display:flex; align-items:baseline; font-size:38px; line-height:.95; font-weight:200; letter-spacing:-.03em; font-variant-numeric: tabular-nums; color:#f2f4f7; }
.time b { font-weight:300; color:#ffc857; text-shadow: 0 0 18px rgba(255,200,87,.35); }
.time i { font-style:normal; color:#ffc857; margin:0 1px; transform: translateY(-.06em); animation: tblink 2s steps(1) infinite; }
@keyframes tblink { 50% { opacity:.25; } }
@media (prefers-reduced-motion: reduce) { .time i { animation:none; } }
.date { display:flex; align-items:center; gap:8px; font-size:10.5px; font-weight:500; letter-spacing:.16em; text-transform:uppercase; color: rgba(255,255,255,.55); white-space:nowrap; }
.col { display:flex; flex-direction:column; gap:12px; justify-content:flex-start; }
.left { grid-area:left; } .right { grid-area:right; }
.row { grid-area:bottom; display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
.row .card { flex: 1 1 170px; max-width: 240px; }
.card { position:relative; display:flex; gap:12px; align-items:center; padding:14px 16px; cursor:pointer; transition: transform .2s, background .2s; outline:none; }
.card:hover, .card:focus-visible { transform: translateY(-2px); background: rgba(34,37,43,.7); }
.card .ic { flex:none; width:38px; height:38px; border-radius:12px; display:grid; place-items:center; background: rgba(255,255,255,.1); color:#ffd27a; }
.card .ic svg { width:21px; height:21px; } .card .ic ha-icon { --mdc-icon-size:21px; }
.card .txt { min-width:0; }
.card .name { font-size:12.5px; opacity:.75; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.card .val { display:flex; align-items:baseline; gap:4px; margin-top:2px; }
.card .v { font-size:22px; font-weight:600; font-variant-numeric: tabular-nums; }
.card .u { font-size:13px; opacity:.7; }
.card .sec { font-size:12px; opacity:.6; margin-top:1px; min-height:0; }
.card .sec:empty { display:none; }
.card .bar { position:absolute; left:16px; right:16px; bottom:8px; height:3px; border-radius:2px; background: rgba(255,255,255,.12); overflow:hidden; }
.card .bar i { display:block; height:100%; width:0; background: linear-gradient(90deg,#ffc857,#ff9f43); border-radius:2px; transition: width .8s; }
.card.alert .ic { color:#ff8a7a; background: rgba(255,110,90,.16); }
.hero { grid-area: mid; display:flex; align-items:flex-end; justify-content:center; pointer-events:none; }
.solarhero { display:flex; gap:22px; align-items:center; padding:14px 20px; cursor:pointer; }
.gauge { position:relative; width:170px; height:104px; }
.gtitle { font-size:12.5px; opacity:.75; text-align:center; margin-bottom:2px; }
.gauge svg { width:170px; height:92px; }
.gauge path { fill:none; stroke-width:9; stroke-linecap:round; }
.gauge .track { stroke: rgba(255,255,255,.13); }
.gauge .arc { stroke:#ffc857; stroke-dasharray: 0 100; transition: stroke-dasharray 1s; filter: drop-shadow(0 0 6px rgba(255,200,87,.6)); }
.gval { position:absolute; left:0; right:0; bottom:0; text-align:center; }
.gval .v { font-size:28px; font-weight:650; font-variant-numeric: tabular-nums; } .gval .u { font-size:13px; opacity:.7; margin-left:3px; }
.gl { font-size:11.5px; opacity:.65; }
.spark { width:300px; }
.sl { display:flex; justify-content:space-between; font-size:12.5px; opacity:.75; margin-bottom:4px; }
.spark svg { width:300px; height:80px; display:block; }
.spark .line { fill:none; stroke:#ffc857; stroke-width:2; vector-effect: non-scaling-stroke; }
.spark .now { stroke: rgba(255,255,255,.35); stroke-dasharray: 3 3; vector-effect: non-scaling-stroke; }
.axis { display:flex; justify-content:space-between; font-size:10.5px; opacity:.5; margin-top:3px; }
.navs { display:flex; gap:8px; align-items:center; pointer-events:auto; }
.pres { display:flex; align-items:center; gap:10px; margin-left:6px; }
.pav { display:flex; gap:10px; } .pav:empty { display:none; }
.pav1, .rotb { all:unset; box-sizing:border-box; cursor:pointer; width:38px; height:38px; border-radius:50%; display:grid; place-items:center; flex:none; transition: box-shadow .3s, opacity .3s, color .3s, filter .3s; }
.pav1 { background: rgba(255,255,255,.12) center/cover; color:#dfe6ef; font-weight:600; font-size:14px; box-shadow: 0 0 0 2px #ffc857, 0 0 10px rgba(255,200,87,.35); animation: pavin .35s ease-out; }
@keyframes pavin { from { opacity:0; transform: scale(.85); } to { opacity:1; transform:none; } }
.rotb { background: rgba(23,25,29,.55); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); color:#8a93a2; box-shadow: 0 0 0 2px rgba(255,255,255,.14); opacity:.6; }
.rotb svg { width:20px; height:20px; }
.rotb.on { color:#fff; opacity:1; box-shadow: 0 0 0 2px #ffc857, 0 0 10px rgba(255,200,87,.35); }
.rotb.on svg { animation: spin360 7s linear infinite; }
@keyframes spin360 { from { transform: rotateY(0deg); } to { transform: rotateY(360deg); } }
@media (prefers-reduced-motion: reduce) { .rotb.on svg { animation:none; } }
.card.wsum { flex-direction:column; align-items:stretch; justify-content:space-between; gap:12px; padding:14px 16px; box-sizing:border-box; }
.wsh { display:flex; justify-content:space-between; font-size:12.5px; opacity:.6; } .wsgo { font-size:14px; line-height:1; }
.wsn { display:flex; align-items:center; gap:10px; } .wsi .wx { width:40px; height:40px; display:block; }
.wst { display:flex; align-items:flex-start; } .wst .v { font-size:32px; font-weight:300; letter-spacing:-.02em; line-height:1; } .wst .u { font-size:16px; font-weight:300; opacity:.6; }
.wsr { margin-left:auto; text-align:right; display:flex; flex-direction:column; gap:3px; min-width:0; }
.wsc { font-size:12px; opacity:.75; white-space:nowrap; }
.wsw { display:flex; align-items:center; justify-content:flex-end; gap:4px; font-size:12px; opacity:.55; white-space:nowrap; } .wsa svg { width:12px; height:12px; display:block; }
.wshr { display:flex; justify-content:space-between; }
.wshr:empty { display:none; } .wshr div { display:flex; flex-direction:column; align-items:center; font-size:11.5px; gap:1px; } .wshr span { opacity:.45; font-size:10.5px; } .wshr .wx { width:22px; height:22px; } .wshr b { font-weight:500; opacity:.85; }
.wsf { display:flex; justify-content:space-between; gap:8px; font-size:11.5px; opacity:.55; white-space:nowrap; } .wsf .rain { color:#8cc4ff; opacity:1; }
.card.people { flex-direction:column; align-items:stretch; gap:8px; cursor:default; }
.card.people:hover { transform:none; }
.fo-d { display:grid; grid-template-columns: repeat(3, 1fr); gap:6px; } .fo-d div { display:flex; flex-direction:column; padding:7px 9px; border-radius:11px; background: rgba(255,255,255,.05); min-width:0; } .fo-d b { font-size:15px; font-weight:600; white-space:nowrap; color:#ffd88a; font-variant-numeric: tabular-nums; } .fo-d small { font-size:11px; opacity:.6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mrows { display:flex; flex-direction:column; gap:5px; } .mrows div { display:flex; justify-content:space-between; align-items:baseline; gap:10px; font-size:12.5px; } .mrows span { opacity:.6; } .mrows b { font-weight:600; color:#ffd88a; font-variant-numeric: tabular-nums; white-space:nowrap; }
.card.ftide { flex-direction:column; align-items:stretch; gap:8px; padding-top:12px; padding-bottom:12px; cursor:pointer; } .tnx { display:flex; justify-content:space-between; font-size:11.5px; opacity:.55; } .tnx b { font-weight:500; font-variant-numeric: tabular-nums; }
.tsp { width:100%; height:34px; display:block; overflow:visible; }
.card.fover { flex-direction:column; align-items:stretch; gap:8px; cursor:pointer; animation: foin .5s ease; } .card.fover[hidden] { display:none; }
@keyframes foin { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform:none; } }
.fo-h { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; opacity:.75; } .fo-h span { display:flex; align-items:center; gap:6px; } .fo-h svg { width:15px; height:15px; color:#ffc857; } .fo-h small { opacity:.7; }
.fo-b { display:flex; gap:10px; padding:9px 11px; border-radius:12px; background: rgba(255,255,255,.06); } .fo-b > i { width:5px; border-radius:3px; background:#ffc857; flex:none; }
.fo-t { display:flex; flex-direction:column; gap:2px; min-width:0; flex:1; } .fo-r { display:flex; justify-content:space-between; gap:10px; } .fo-r b { font-size:16px; } .fo-r span { opacity:.8; font-size:13px; }
.fo-t small { font-size:12px; opacity:.6; } .fo-t em { font-style:normal; font-size:12.5px; color:#ffd88a; }
.pname { font-size:12.5px; opacity:.75; display:flex; justify-content:space-between; } .pcount { opacity:.8; }
.plist { display:flex; gap:8px; }
.pp { all:unset; cursor:pointer; flex:1; min-width:0; display:flex; align-items:center; gap:8px; padding:6px 8px; border-radius:12px; background: rgba(255,255,255,.06); transition: background .2s; }
.pp:hover { background: rgba(255,255,255,.12); }
.av { position:relative; flex:none; width:30px; height:30px; border-radius:50%; display:grid; place-items:center; font-weight:600; font-size:13px; background: rgba(255,255,255,.12) center/cover; color:#cfd6e2; box-shadow: 0 0 0 2px rgba(255,255,255,.15); opacity:.6; filter: grayscale(.8); }
.pp.home .av { opacity:1; filter:none; background-color: rgba(90,200,140,.25); color:#bff2d5; box-shadow: 0 0 0 2px #5fd08f, 0 0 12px rgba(95,208,143,.45); }
.pt2 { display:flex; flex-direction:column; min-width:0; } .pt2 b { font-size:14px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .pt2 small { font-size:11.5px; opacity:.65; }
.pp.home small { color:#8fe3b2; opacity:1; }
nav.io.off { display:none; }
.flab { position:absolute; left:0; top:0; pointer-events:none; display:flex; align-items:center; gap:7px; padding:4px 11px 4px 8px; border-radius:999px; background: rgba(14,16,20,.72); border:1px solid color-mix(in srgb, var(--fc) 45%, transparent); box-shadow: 0 6px 20px rgba(0,0,0,.3), 0 0 16px color-mix(in srgb, var(--fc) 18%, transparent); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); opacity:0; transition: opacity .35s; white-space:nowrap; will-change: transform; --fc:#ffc857; }
.flab.flab-solar { --fc:#34d399; } .flab.flab-grid.back { --fc:#6fdc9a; }
.flab .fdot { width:7px; height:7px; border-radius:50%; background:var(--fc); box-shadow:0 0 8px var(--fc); animation: chpulse 2.4s ease-in-out infinite; }
.flab .ft { display:flex; flex-direction:column; line-height:1.15; } .flab b { font-size:12.5px; font-weight:600; font-variant-numeric: tabular-nums; } .flab small { font-size:9.5px; opacity:.6; }
.labels { position:absolute; inset:0; pointer-events:none; opacity:0; transition: opacity .4s; }
.inside .labels { opacity:1; }
.labels svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
.labels line { stroke: rgba(255,255,255,.7); stroke-width:1; }
.labels circle { fill:#fff; }
.rl { position:absolute; left:0; top:0; pointer-events:auto; cursor:pointer; padding:2px 0 6px; color:#fff; text-shadow: 0 1px 8px rgba(0,0,0,.6); transition: opacity .3s; white-space:nowrap; }
.rn { font-size:13px; font-weight:600; letter-spacing:.12em; text-transform:uppercase; }
.rv { font-size:12.5px; opacity:.8; font-variant-numeric: tabular-nums; }
.rv:empty { display:none; }
.rl.lit .rn::after { content:''; display:inline-block; width:7px; height:7px; border-radius:50%; background:#ffc857; margin-left:7px; vertical-align:middle; box-shadow:0 0 8px #ffc857; }
.inside .col.left, .inside .col.right { visibility:hidden; }
.hint { position:absolute; left:50%; bottom:6px; transform:translateX(-50%); font-size:11px; opacity:.35; white-space:nowrap; }

.ui { grid-template-columns: minmax(220px, 268px) 1fr minmax(220px, 268px); }
/* ---------- thermostaat ---------- */
.card.thermo { flex-direction:column; align-items:stretch; gap:6px; cursor:default; padding:12px 12px 10px; --glow:transparent; }
.card.thermo:hover { transform:none; background: rgba(20,22,26,.55); }
.thh { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; } .thn { opacity:.75; }
.thpw { all:unset; cursor:pointer; width:28px; height:28px; border-radius:9px; display:grid; place-items:center; color:#8d97a8; background: rgba(255,255,255,.06); transition: all .25s; }
.thpw svg { width:15px; height:15px; } .thpw.on { color:#ffb36b; background: rgba(255,160,90,.14); box-shadow: 0 0 0 1px rgba(255,160,90,.35); }
.thz { display:flex; gap:2px; padding:2px; border-radius:11px; background: rgba(255,255,255,.06); }
.thz button { all:unset; cursor:pointer; flex:1; text-align:center; font-size:11px; padding:4px 6px; border-radius:9px; opacity:.65; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; transition: all .2s; }
.thz button.on { opacity:1; background: rgba(255,255,255,.13); }
.dialw { position:relative; width:100%; max-width:176px; margin:0 auto; aspect-ratio:1; }
.dialw::before { content:''; position:absolute; inset:22%; border-radius:50%; background: radial-gradient(circle, var(--glow) 0%, transparent 70%); opacity:.1; transition: background .6s; pointer-events:none; }
.dial { position:absolute; inset:0; width:100%; height:100%; overflow:visible; touch-action:none; }
.dial .tks line { stroke: rgba(255,255,255,.14); stroke-width:1; stroke-linecap:round; }
.dial .trk { fill:none; stroke: rgba(255,255,255,.07); stroke-width:7; stroke-linecap:round; }
.dial .val { fill:none; stroke: var(--arc, #ff9f5a); stroke-width:7; stroke-linecap:round; stroke-dasharray:0 100; transition: stroke-dasharray .35s ease; }
.dial .hit { fill:none; stroke:transparent; stroke-width:44; cursor:pointer; }
.dial .knob { fill:#fff; stroke: rgba(20,26,38,.85); stroke-width:3; filter: drop-shadow(0 2px 6px rgba(0,0,0,.45)); cursor:grab; transition: cx .35s ease, cy .35s ease; }
.dial .cur { fill: rgba(255,255,255,.75); }
.thermo.drag .val, .thermo.drag .knob { transition:none; } .thermo.drag .knob { cursor:grabbing; }
.thermo.off .val { opacity:.18; } .thermo.off .knob { opacity:.5; }
.dc { position:absolute; inset:28% 18% 26%; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; text-align:center; }
.dl { font-size:10.5px; letter-spacing:.14em; text-transform:uppercase; opacity:.55; }
.dt { display:flex; align-items:flex-start; line-height:1; margin:3px 0 4px; } .dv { font-size:36px; font-weight:250; letter-spacing:-.03em; font-variant-numeric: tabular-nums; } .du { font-size:14px; opacity:.55; margin-top:5px; margin-left:2px; }
.dn { display:flex; flex-direction:column; align-items:center; gap:2px; font-size:11.5px; opacity:.8; } .dn b { font-weight:600; }
.dn .act { font-size:10.5px; padding:1px 8px; border-radius:20px; background: rgba(255,255,255,.08); } .dn .act.heating { color:#ffb36b; background: rgba(255,150,80,.16); }
.thb { all:unset; cursor:pointer; position:absolute; bottom:2%; width:30px; height:30px; border-radius:50%; display:grid; place-items:center; background: rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.12); transition: background .2s; }
.thb:hover { background: rgba(255,255,255,.16); } .thb:active { transform: scale(.94); } .thb svg { width:16px; height:16px; }
.thb.minus { left:16%; } .thb.plus { right:16%; }
.thp { display:flex; gap:6px; }
.thp button { all:unset; cursor:pointer; flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; padding:6px 2px 5px; border-radius:11px; font-size:11px; color:#c9d0dc; background: rgba(255,255,255,.05); border:1px solid transparent; transition: all .25s; }
.thp button svg { width:16px; height:16px; }
.thp button:hover { background: rgba(255,255,255,.1); }
.thp button.on { color:#fff; border-color: color-mix(in srgb, var(--pc) 70%, transparent); background: color-mix(in srgb, var(--pc) 20%, transparent); box-shadow: 0 0 16px color-mix(in srgb, var(--pc) 30%, transparent); }
.thp button.on svg { color: var(--pc); }
/* ---------- binnenklimaat ---------- */
.card.clim { flex-direction:column; align-items:stretch; gap:0; cursor:default; padding:10px 10px 6px; }
.card.clim:hover { transform:none; background: rgba(20,22,26,.55); }
.clh { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; opacity:.75; padding:0 4px 4px; }
.clhu { display:flex; align-items:center; gap:4px; opacity:.7; } .clhu svg { width:13px; height:13px; } .clhu i { width:1px; height:10px; background: rgba(255,255,255,.3); margin:0 3px; }
.clr { all:unset; cursor:pointer; display:grid; grid-template-columns: 1fr auto 64px; align-items:center; gap:8px; padding:5px 4px; border-radius:10px; transition: background .2s; }
.clr + .clr { border-top:1px solid rgba(255,255,255,.06); }
.clr:hover { background: rgba(255,255,255,.07); }
.cln { font-size:12.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.clt { font-size:13px; opacity:.85; font-variant-numeric: tabular-nums; } .clt b { font-size:16px; font-weight:600; }
.clv { display:flex; align-items:center; gap:6px; justify-content:flex-end; font-size:12.5px; font-variant-numeric: tabular-nums; opacity:.85; }
.clb { flex:1; height:4px; border-radius:2px; background: rgba(255,255,255,.1); overflow:hidden; } .clb i { display:block; height:100%; border-radius:2px; background:#6fb2ff; transition: width .6s; }
.clr.humid .clb i { background:#ffb26b; } .clr.humid .clv span { color:#ffc48e; }
/* ---------- chips onderaan ---------- */
.row.bottom { flex-wrap:wrap; gap:6px; align-items:center; justify-content:center; align-content:flex-end; overflow:visible; padding:2px 0; min-width:0; }
.row.bottom::-webkit-scrollbar { display:none; }
.chip { all:unset; pointer-events:auto; cursor:pointer; flex:none; display:flex; align-items:center; gap:7px; padding:4px 11px 4px 4px; border-radius:999px; background: rgba(20,22,26,.7); box-shadow: 0 6px 20px rgba(0,0,0,.25); border:1px solid rgba(255,255,255,.14); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); transition: transform .2s, background .2s; --tc:#ffd27a; }
.chip:hover { background: rgba(36,39,45,.8); transform: translateY(-1px); }
.chi { width:26px; height:26px; border-radius:50%; display:grid; place-items:center; color:var(--tc); background: color-mix(in srgb, var(--tc) 16%, transparent); } .chi svg { width:14px; height:14px; }
.cht { display:flex; flex-direction:column; line-height:1.15; } .cht b { font-size:13px; font-weight:600; font-variant-numeric: tabular-nums; white-space:nowrap; } .cht small { font-size:9.5px; opacity:.6; white-space:nowrap; }
.chip[data-tone="green"] { --tc:#6fdc9a; } .chip[data-tone="hot"] { --tc:#ff8a5a; } .chip[data-tone="blue"] { --tc:#7fc0ff; }
.chip[data-tone="warm"] { --tc:#ffc857; } .chip[data-tone="warm"] .chi { box-shadow: 0 0 14px rgba(255,200,87,.35); } .chip[data-tone="dim"] { --tc:#9aa4b5; }
.chip[data-tone="alert"] { --tc:#ff8a7a; border-color: rgba(255,120,100,.5); }
.chip[data-tone="violet"] { --tc:#b9a6ff; }
.chip[data-pulse] { border-color: color-mix(in srgb, var(--tc) 45%, transparent); }
.chip[data-pulse] .chi { position:relative; }
.chip[data-pulse] .chi::after { content:''; position:absolute; top:-1px; right:-1px; width:7px; height:7px; border-radius:50%; background:var(--tc); box-shadow:0 0 8px var(--tc); animation: chpulse 2.4s ease-in-out infinite; }
@keyframes chpulse { 50% { opacity:.25; transform:scale(.7); } }
@media (max-width: 900px) {
  .root { height:auto; min-height:0; }
  .rail { position:relative; left:auto; top:auto; bottom:auto; width:auto; margin:10px 10px 0; flex-direction:row; justify-content:space-around; padding:5px; border-radius:18px; }
  .rlogo { margin:0; width:40px; height:40px; flex:none; } .rb { flex:1; width:auto; padding:7px 0 6px; font-size:10.5px; gap:3px; } .rb svg { width:20px; height:20px; }
  .main, .main.hasrail { position:relative; inset:auto; left:auto; } .page { position:relative; inset:auto; }
  .bg { position:absolute; }
  .stage { position:absolute; inset:68px 0 auto 0; height:52vh; }
  .ui { position:relative; inset:auto; padding:12px; gap:10px; grid-template-columns:1fr 1fr;
    grid-template-rows: 48px calc(52vh - 4px) auto auto auto; grid-template-areas: "head head" "gap gap" "left right" "mid mid" "bottom bottom"; }
  header { gap:8px; } .sub, .clock, .logo { display:none; } .title { font-size:17px; }
  nav button { padding:8px 10px; font-size:13px; }
  .col { justify-content:flex-start; gap:10px; }
  .card { padding:12px; gap:10px; } .card .v { font-size:19px; } .card .ic { width:32px; height:32px; }
  .hero { justify-content:stretch; align-items:stretch; } .solarhero { flex-direction:column; width:100%; gap:12px; } .spark, .spark svg { width:100%; }
  .row { display:grid; grid-template-columns:1fr 1fr; } .row .card { max-width:none; }
  .hint { display:none; }
  .navs { flex-wrap:nowrap; gap:6px; } nav button > span:not(.orb) { display:none; } nav button { padding:8px 11px; } .pres, .pav { gap:7px; } .pav1, .rotb { width:34px; height:34px; }
  .plist { flex-direction:column; gap:6px; } .card.people { min-width:0; }
  header { justify-content:center; } .brand { display:none; }
  .row.bottom { display:flex; flex-wrap:wrap; justify-content:flex-start; overflow:visible; } .chip { padding:6px 12px 6px 6px; } .chi { width:28px; height:28px; }
  .dialw { max-width:200px; }
  .ui { grid-template-columns:1fr 1fr; grid-template-rows: 48px calc(52vh - 4px) auto auto auto auto; grid-template-areas: "head head" "gap gap" "left left" "right right" "mid mid" "bottom bottom"; }
  .labels { height:52vh; top:68px; inset:68px 0 auto 0; }
  .inside .col.left, .inside .col.right { visibility:visible; }
}
`+zd+Wd;customElements.get("huis3d-card")||(customElements.define("huis3d-card",bc),window.customCards=window.customCards||[],window.customCards.push({type:"huis3d-card",name:"Huis 3D",description:"Ons huis in 3D met info-kaartjes en slides (o.a. zonnepanelen).",preview:!1}),console.info(`%c HUIS3D-CARD %c v${h_} `,"background:#ffc857;color:#111;font-weight:700","background:#222;color:#fff"));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
