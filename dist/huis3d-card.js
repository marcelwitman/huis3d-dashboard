var fc="170",zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Oi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xu=0,hh=1,qu=2;var wd=1,pc=2,Bn=3,hi=0,He=1,Ae=2,oi=0,ds=1,fa=2,dh=3,uh=4,Yu=5,Ri=100,Zu=101,ju=102,Ju=103,Ku=104,Qu=200,tf=201,ef=202,nf=203,Wo=204,Xo=205,sf=206,rf=207,af=208,of=209,lf=210,cf=211,hf=212,df=213,uf=214,qo=0,Yo=1,Zo=2,ms=3,jo=4,Jo=5,Ko=6,Qo=7,Md=0,ff=1,pf=2,li=0,mf=1,gf=2,xf=3,mc=4,_f=5,yf=6,vf=7;var Sd=300,gs=301,xs=302,tl=303,el=304,Ga=306,We=1e3,Ii=1001,nl=1002,nn=1003,bf=1004;var Pr=1005;var Ye=1006,ho=1007;var Pi=1008;var Gn=1009,Ed=1010,Td=1011,sr=1012,gc=1013,Li=1014,Tn=1015,_r=1016,xc=1017,_c=1018,_s=1020,Ad=35902,Rd=1021,Cd=1022,$e=1023,Id=1024,Pd=1025,us=1026,ys=1027,yc=1028,vc=1029,Ld=1030,bc=1031;var wc=1033,la=33776,ca=33777,ha=33778,da=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37808,dl=37809,ul=37810,fl=37811,pl=37812,ml=37813,gl=37814,xl=37815,_l=37816,yl=37817,vl=37818,bl=37819,wl=37820,Ml=37821,ua=36492,Sl=36494,El=36495,Dd=36283,Tl=36284,Al=36285,Rl=36286;var pa=2300,Cl=2301,uo=2302,fh=2400,ph=2401,mh=2402;var wf=3200,Mf=3201;var Nd=0,Sf=1,ri="",ue="srgb",As="srgb-linear",$a="linear",le="srgb";var $i=7680;var gh=519,Ef=512,Tf=513,Af=514,kd=515,Rf=516,Cf=517,If=518,Pf=519,Il=35044;var xh="300 es",Hn=2e3,ma=2001,$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_h=1234567,Qs=Math.PI/180,rr=180/Math.PI;function An(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Ue(s,t,e){return Math.max(t,Math.min(e,s))}function Mc(s,t){return(s%t+t)%t}function Lf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Df(s,t,e){return s!==t?(e-s)/(t-s):0}function tr(s,t,e){return(1-e)*s+e*t}function Nf(s,t,e,n){return tr(s,t,1-Math.exp(-e*n))}function kf(s,t=1){return t-Math.abs(Mc(s,t*2)-t)}function Uf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Ff(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function zf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Of(s,t){return s+Math.random()*(t-s)}function Bf(s){return s*(.5-Math.random())}function Hf(s){s!==void 0&&(_h=s);let t=_h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vf(s){return s*Qs}function Gf(s){return s*rr}function $f(s){return(s&s-1)===0&&s!==0}function Wf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Xf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qf(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),f=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*f,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*f,o*c);break;case"ZYZ":s.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _n(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ud={DEG2RAD:Qs,RAD2DEG:rr,generateUUID:An,clamp:Ue,euclideanModulo:Mc,mapLinear:Lf,inverseLerp:Df,lerp:tr,damp:Nf,pingpong:kf,smoothstep:Uf,smootherstep:Ff,randInt:zf,randFloat:Of,randFloatSpread:Bf,seededRandom:Hf,degToRad:Vf,radToDeg:Gf,isPowerOfTwo:$f,ceilPowerOfTwo:Wf,floorPowerOfTwo:Xf,setQuaternionFromProperEuler:qf,normalize:oe,denormalize:_n},st=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],x=i[0],m=i[3],g=i[6],w=i[1],M=i[4],_=i[7],R=i[2],T=i[5],C=i[8];return r[0]=a*x+o*w+l*R,r[3]=a*m+o*M+l*T,r[6]=a*g+o*_+l*C,r[1]=c*x+h*w+d*R,r[4]=c*m+h*M+d*T,r[7]=c*g+h*_+d*C,r[2]=u*x+p*w+f*R,r[5]=u*m+p*M+f*T,r[8]=u*g+p*_+f*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,f=e*d+n*u+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fo.makeScale(t,e)),this}rotate(t){return this.premultiply(fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fo=new qt;function Fd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ga(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yf(){let s=ga("canvas");return s.style.display="block",s}var yh={};function Js(s){s in yh||(yh[s]=!0,console.warn(s))}function Zf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jf(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jf(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?$a:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var vh=[.64,.33,.3,.6,.15,.06],bh=[.2126,.7152,.0722],wh=[.3127,.329],Mh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[As]:{primaries:vh,whitePoint:wh,transfer:$a,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:bh,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:vh,whitePoint:wh,transfer:le,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:bh,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}});var Wi,Pl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=ga("canvas")),Wi.width=t.width,Wi.height=t.height;let n=Wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kf=0,xa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(po(i[a].image)):r.push(po(i[a]))}else r=po(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function po(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qf=0,Ze=class s extends $n{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ii,i=Ii,r=Ye,a=Pi,o=$e,l=Gn,c=s.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=An(),this.name="",this.source=new xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case We:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case We:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Sd;Ze.DEFAULT_ANISOTROPY=1;var ce=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(p+1)/2,R=(g+1)/2,T=(h+u)/4,C=(d+x)/4,L=(f+m)/4;return M>_&&M>R?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=C/n):_>R?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=L/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=C/r,i=L/r),this.set(n,i,r,e),this}let w=Math.sqrt((m-f)*(m-f)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-f)/w,this.y=(d-x)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends $n{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_a=class extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=f,t[e+3]=x;return}if(d!==x||l!==u||c!==p||h!==f){let m=1-o,g=l*u+c*p+h*f+d*x,w=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let R=Math.sqrt(M),T=Math.atan2(R,g*w);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}let _=o*w;if(l=l*m+u*_,c=c*m+p*_,h=h*m+f*_,d=d*m+x*_,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*d+l*p-c*u,t[e+1]=l*f+h*u+c*d-o*p,t[e+2]=c*f+h*p+o*u-l*d,t[e+3]=h*f-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mo.copy(this).projectOnVector(t),this.sub(mo)}reflect(t){return this.sub(mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mo=new P,Eh=new sn,Xn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Dr.subVectors(this.max,Hs),Xi.subVectors(t.a,Hs),qi.subVectors(t.b,Hs),Yi.subVectors(t.c,Hs),Qn.subVectors(qi,Xi),ti.subVectors(Yi,qi),bi.subVectors(Xi,Yi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-bi.z,bi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,bi.z,0,-bi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-bi.y,bi.x,0];return!go(e,Xi,qi,Yi,Dr)||(e=[1,0,0,0,1,0,0,0,1],!go(e,Xi,qi,Yi,Dr))?!1:(Nr.crossVectors(Qn,ti),e=[Nr.x,Nr.y,Nr.z],go(e,Xi,qi,Yi,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new P,new P,new P,new P,new P,new P,new P,new P],pn=new P,Lr=new Xn,Xi=new P,qi=new P,Yi=new P,Qn=new P,ti=new P,bi=new P,Hs=new P,Dr=new P,Nr=new P,wi=new P;function go(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){wi.fromArray(s,r);let o=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tp=new Xn,Vs=new P,xo=new P,di=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(xo)),this.expandByPoint(Vs.copy(t.center).sub(xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new P,_o=new P,kr=new P,ei=new P,yo=new P,Ur=new P,vo=new P,vs=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){_o.copy(t).add(e).multiplyScalar(.5),kr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(_o);let r=t.distanceTo(e)*.5,a=-this.direction.dot(kr),o=ei.dot(this.direction),l=-ei.dot(kr),c=ei.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(_o).addScaledVector(kr,u),p}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),i=Un.dot(Un)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,i,r){yo.subVectors(e,t),Ur.subVectors(n,t),vo.crossVectors(yo,Ur);let a=this.direction.dot(vo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,t);let l=o*this.direction.dot(Ur.crossVectors(ei,Ur));if(l<0)return null;let c=o*this.direction.dot(yo.cross(ei));if(c<0||l+c>a)return null;let h=-o*ei.dot(vo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class s{constructor(t,e,n,i,r,a,o,l,c,h,d,u,p,f,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,p,f,x,m)}set(t,e,n,i,r,a,o,l,c,h,d,u,p,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,f=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,f=c*h,x=c*d;e[0]=u+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,f=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,f=o*h,x=o*d;e[0]=l*h,e[4]=f*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=f*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+f,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=p*d-f,e[2]=f*d-p,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){let i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ni.crossVectors(n,tn),ni.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ni.crossVectors(n,tn)),ni.normalize(),Fr.crossVectors(tn,ni),i[0]=ni.x,i[4]=Fr.x,i[8]=tn.x,i[1]=ni.y,i[5]=Fr.y,i[9]=tn.y,i[2]=ni.z,i[6]=Fr.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],w=n[3],M=n[7],_=n[11],R=n[15],T=i[0],C=i[4],L=i[8],S=i[12],v=i[1],E=i[5],U=i[9],k=i[13],B=i[2],q=i[6],X=i[10],at=i[14],j=i[3],mt=i[7],xt=i[11],Et=i[15];return r[0]=a*T+o*v+l*B+c*j,r[4]=a*C+o*E+l*q+c*mt,r[8]=a*L+o*U+l*X+c*xt,r[12]=a*S+o*k+l*at+c*Et,r[1]=h*T+d*v+u*B+p*j,r[5]=h*C+d*E+u*q+p*mt,r[9]=h*L+d*U+u*X+p*xt,r[13]=h*S+d*k+u*at+p*Et,r[2]=f*T+x*v+m*B+g*j,r[6]=f*C+x*E+m*q+g*mt,r[10]=f*L+x*U+m*X+g*xt,r[14]=f*S+x*k+m*at+g*Et,r[3]=w*T+M*v+_*B+R*j,r[7]=w*C+M*E+_*q+R*mt,r[11]=w*L+M*U+_*X+R*xt,r[15]=w*S+M*k+_*at+R*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15];return f*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*p-n*l*p)+x*(+e*l*p-e*c*u+r*a*u-i*a*p+i*c*h-r*l*h)+m*(+e*c*d-e*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+g*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],w=d*m*c-x*u*c+x*l*p-o*m*p-d*l*g+o*u*g,M=f*u*c-h*m*c-f*l*p+a*m*p+h*l*g-a*u*g,_=h*x*c-f*d*c+f*o*p-a*x*p-h*o*g+a*d*g,R=f*d*l-h*x*l-f*o*u+a*x*u+h*o*m-a*d*m,T=e*w+n*M+i*_+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=w*C,t[1]=(x*u*r-d*m*r-x*i*p+n*m*p+d*i*g-n*u*g)*C,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*g+n*l*g)*C,t[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*p-n*l*p)*C,t[4]=M*C,t[5]=(h*m*r-f*u*r+f*i*p-e*m*p-h*i*g+e*u*g)*C,t[6]=(f*l*r-a*m*r-f*i*c+e*m*c+a*i*g-e*l*g)*C,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*p+e*l*p)*C,t[8]=_*C,t[9]=(f*d*r-h*x*r-f*n*p+e*x*p+h*n*g-e*d*g)*C,t[10]=(a*x*r-f*o*r+f*n*c-e*x*c-a*n*g+e*o*g)*C,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*p-e*o*p)*C,t[12]=R*C,t[13]=(h*x*i-f*d*i+f*n*u-e*x*u-h*n*m+e*d*m)*C,t[14]=(f*o*i-a*x*i-f*n*l+e*x*l+a*n*m-e*o*m)*C,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*C,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,f=r*d,x=a*h,m=a*d,g=o*d,w=l*c,M=l*h,_=l*d,R=n.x,T=n.y,C=n.z;return i[0]=(1-(x+g))*R,i[1]=(p+_)*R,i[2]=(f-M)*R,i[3]=0,i[4]=(p-_)*T,i[5]=(1-(u+g))*T,i[6]=(m+w)*T,i[7]=0,i[8]=(f+M)*C,i[9]=(m-w)*C,i[10]=(1-(u+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Zi.set(i[0],i[1],i[2]).length(),a=Zi.set(i[4],i[5],i[6]).length(),o=Zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],mn.copy(this);let c=1/r,h=1/a,d=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Hn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,f;if(o===Hn)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===ma)p=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Hn){let l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-r),u=(e+t)*c,p=(n+i)*h,f,x;if(o===Hn)f=(a+r)*d,x=-2*d;else if(o===ma)f=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zi=new P,mn=new he,ep=new P(0,0,0),np=new P(1,1,1),ni=new P,Fr=new P,tn=new P,Th=new he,Ah=new sn,Rn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ip=0,Rh=new P,ji=new sn,Fn=new he,zr=new P,Gs=new P,sp=new P,rp=new sn,Ch=new P(1,0,0),Ih=new P(0,1,0),Ph=new P(0,0,1),Lh={type:"added"},ap={type:"removed"},Ji={type:"childadded",child:null},bo={type:"childremoved",child:null},Re=class s extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Rn,n=new sn,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new qt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Ih,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Ih,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Gs,zr,this.up):Fn.lookAt(zr,Gs,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),ji.setFromRotationMatrix(Fn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),bo.child=t,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new P,zn=new P,wo=new P,On=new P,Ki=new P,Qi=new P,Dh=new P,Mo=new P,So=new P,Eo=new P,To=new ce,Ao=new ce,Ro=new ce,ai=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gn.subVectors(i,e),zn.subVectors(n,e),wo.subVectors(t,e);let a=gn.dot(gn),o=gn.dot(zn),l=gn.dot(wo),c=zn.dot(zn),h=zn.dot(wo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return To.setScalar(0),Ao.setScalar(0),Ro.setScalar(0),To.fromBufferAttribute(t,e),Ao.fromBufferAttribute(t,n),Ro.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(Ao,r.y),a.addScaledVector(Ro,r.z),a}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),zn.subVectors(t,e),gn.cross(zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),gn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ki.subVectors(i,n),Qi.subVectors(r,n),Mo.subVectors(t,n);let l=Ki.dot(Mo),c=Qi.dot(Mo);if(l<=0&&c<=0)return e.copy(n);So.subVectors(t,i);let h=Ki.dot(So),d=Qi.dot(So);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ki,a);Eo.subVectors(t,r);let p=Ki.dot(Eo),f=Qi.dot(Eo);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Qi,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return Dh.subVectors(r,i),o=(d-h)/(d-h+(p-f)),e.copy(i).addScaledVector(Dh,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(Ki,a).addScaledVector(Qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Co(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Mc(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Co(a,r,t+1/3),this.g=Co(a,r,t),this.b=Co(a,r,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return ne.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ue(Oe.r*255,0,255))*65536+Math.round(Ue(Oe.g*255,0,255))*256+Math.round(Ue(Oe.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Oe.copy(this),e);let n=Oe.r,i=Oe.g,r=Oe.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=ue){ne.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,i=Oe.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Or);let n=tr(ii.h,Or.h,e),i=tr(ii.s,Or.s,e),r=tr(ii.l,Or.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new Vt;Vt.NAMES=zd;var op=0,qn=class extends $n{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=An(),this.name="",this.blending=ds,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new P,Br=new st,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Il&&(t.usage=this.usage),t}};var va=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ba=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},lp=0,an=new he,Io=new Re,ts=new P,en=new Xn,$s=new Xn,ke=new P,we=class s extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fd(t)?ba:va)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(en.min,$s.min),en.expandByPoint(ke),ke.addVectors(en.max,$s.max),en.expandByPoint(ke)):(en.expandByPoint($s.min),en.expandByPoint($s.max))}en.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(t,c),ke.add(ts)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new P,l[L]=new P;let c=new P,h=new P,d=new P,u=new st,p=new st,f=new st,x=new P,m=new P;function g(L,S,v){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),f.fromBufferAttribute(r,v),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let E=1/(p.x*f.y-f.x*p.y);isFinite(E)&&(x.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(E),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(E),o[L].add(x),o[S].add(x),o[v].add(x),l[L].add(m),l[S].add(m),l[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,S=w.length;L<S;++L){let v=w[L],E=v.start,U=v.count;for(let k=E,B=E+U;k<B;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new P,_=new P,R=new P,T=new P;function C(L){R.fromBufferAttribute(i,L),T.copy(R);let S=o[L];M.copy(S),M.sub(R.multiplyScalar(R.dot(S))).normalize(),_.crossVectors(T,S);let E=_.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,E)}for(let L=0,S=w.length;L<S;++L){let v=w[L],E=v.start,U=v.count;for(let k=E,B=E+U;k<B;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)u[f++]=c[p++]}return new Ee(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nh=new he,Mi=new vs,Hr=new di,kh=new P,Vr=new P,Gr=new P,$r=new P,Po=new P,Wr=new P,Uh=new P,Xr=new P,ot=class extends Re{constructor(t=new we,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Po.fromBufferAttribute(d,t),a?Wr.addScaledVector(Po,h):Wr.addScaledVector(Po.sub(e),h))}e.add(Wr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(Hr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Hr,kh)===null||Mi.origin.distanceToSquared(kh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],g=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,R=M;_<R;_+=3){let T=o.getX(_),C=o.getX(_+1),L=o.getX(_+2);i=qr(this,g,t,n,c,h,d,T,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let w=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);i=qr(this,a,t,n,c,h,d,w,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],g=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,R=M;_<R;_+=3){let T=_,C=_+1,L=_+2;i=qr(this,g,t,n,c,h,d,T,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let w=m,M=m+1,_=m+2;i=qr(this,a,t,n,c,h,d,w,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function cp(s,t,e,n,i,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===hi,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Xr);return c<e.near||c>e.far?null:{distance:c,point:Xr.clone(),object:s}}function qr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Vr),s.getVertexPosition(l,Gr),s.getVertexPosition(c,$r);let h=cp(s,t,e,n,Vr,Gr,$r,Uh);if(h){let d=new P;ai.getBarycoord(Uh,Vr,Gr,$r,d),i&&(h.uv=ai.getInterpolatedAttribute(i,o,l,c,d,new st)),r&&(h.uv1=ai.getInterpolatedAttribute(r,o,l,c,d,new st)),a&&(h.normal=ai.getInterpolatedAttribute(a,o,l,c,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};ai.getNormal(Vr,Gr,$r,u.normal),h.face=u,h.barycoord=d}return h}var ge=class s extends we{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function f(x,m,g,w,M,_,R,T,C,L,S){let v=_/C,E=R/L,U=_/2,k=R/2,B=T/2,q=C+1,X=L+1,at=0,j=0,mt=new P;for(let xt=0;xt<X;xt++){let Et=xt*E-k;for(let Bt=0;Bt<q;Bt++){let Kt=Bt*v-U;mt[x]=Kt*w,mt[m]=Et*M,mt[g]=B,c.push(mt.x,mt.y,mt.z),mt[x]=0,mt[m]=0,mt[g]=T>0?1:-1,h.push(mt.x,mt.y,mt.z),d.push(Bt/C),d.push(1-xt/L),at+=1}}for(let xt=0;xt<L;xt++)for(let Et=0;Et<C;Et++){let Bt=u+Et+q*xt,Kt=u+Et+q*(xt+1),$=u+(Et+1)+q*(xt+1),ct=u+(Et+1)+q*xt;l.push(Bt,Kt,ct),l.push(Kt,$,ct),j+=6}o.addGroup(p,j,S),p+=j,u+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ge(s){let t={};for(let e=0;e<s.length;e++){let n=bs(s[e]);for(let i in n)t[i]=n[i]}return t}function hp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Od(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var dp={clone:bs,merge:Ge},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},wa=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new P,Fh=new st,zh=new st,Be=class extends wa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,zh),e.subVectors(zh,Fh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},es=-90,ns=1,Nl=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Be(es,ns,t,e);i.layers=this.layers,this.add(i);let r=new Be(es,ns,t,e);r.layers=this.layers,this.add(r);let a=new Be(es,ns,t,e);a.layers=this.layers,this.add(a);let o=new Be(es,ns,t,e);o.layers=this.layers,this.add(o);let l=new Be(es,ns,t,e);l.layers=this.layers,this.add(l);let c=new Be(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ma=class extends Ze{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kl=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ma(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ge(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:oi});r.uniforms.tEquirect.value=e;let a=new ot(i,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Ye),new Nl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Lo=new P,pp=new P,mp=new qt,xn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Lo.subVectors(n,e).cross(pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Lo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mp.getNormalMatrix(t),i=this.coplanarPoint(Lo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new di,Yr=new P,ar=class{constructor(t=new xn,e=new xn,n=new xn,i=new xn,r=new xn,a=new xn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],f=i[9],x=i[10],m=i[11],g=i[12],w=i[13],M=i[14],_=i[15];if(n[0].setComponents(l-r,u-c,m-p,_-g).normalize(),n[1].setComponents(l+r,u+c,m+p,_+g).normalize(),n[2].setComponents(l+a,u+h,m+f,_+w).normalize(),n[3].setComponents(l-a,u-h,m-f,_-w).normalize(),n[4].setComponents(l-o,u-d,m-x,_-M).normalize(),e===Hn)n[5].setComponents(l+o,u+d,m+x,_+M).normalize();else if(e===ma)n[5].setComponents(o,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Yr.x=i.normal.x>0?t.max.x:t.min.x,Yr.y=i.normal.y>0?t.max.y:t.min.y,Yr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bd(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function gp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<d.length;p++){let f=d[u],x=d[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,f=d.length;p<f;p++){let x=d[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Xe=class s extends we{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let w=g*u-a;for(let M=0;M<c;M++){let _=M*d-r;f.push(_,-w,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let M=w+c*g,_=w+c*(g+1),R=w+1+c*(g+1),T=w+1+c*g;p.push(M,_,T),p.push(_,R,T)}this.setIndex(p),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,Hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`struct PhysicalMaterial {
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,S0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,G0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:xp,alphahash_pars_fragment:_p,alphamap_fragment:yp,alphamap_pars_fragment:vp,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Mp,aomap_pars_fragment:Sp,batching_pars_vertex:Ep,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:Rp,bsdfs:Cp,iridescence_fragment:Ip,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:kp,color_fragment:Up,color_pars_fragment:Fp,color_pars_vertex:zp,color_vertex:Op,common:Bp,cube_uv_reflection_fragment:Hp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Gp,displacementmap_vertex:$p,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:dm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:_m,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:wm,map_fragment:Mm,map_pars_fragment:Sm,map_particle_fragment:Em,map_particle_pars_fragment:Tm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Cm,morphcolor_vertex:Im,morphnormal_vertex:Pm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Nm,normal_fragment_maps:km,normal_pars_fragment:Um,normal_pars_vertex:Fm,normal_vertex:zm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Gm,opaque_fragment:$m,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:jm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Qm,shadowmap_vertex:t0,shadowmask_pars_fragment:e0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:d0,uv_pars_fragment:u0,uv_pars_vertex:f0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:x0,backgroundCube_vert:_0,backgroundCube_frag:y0,cube_vert:v0,cube_frag:b0,depth_vert:w0,depth_frag:M0,distanceRGBA_vert:S0,distanceRGBA_frag:E0,equirect_vert:T0,equirect_frag:A0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:I0,meshbasic_frag:P0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:N0,meshmatcap_frag:k0,meshnormal_vert:U0,meshnormal_frag:F0,meshphong_vert:z0,meshphong_frag:O0,meshphysical_vert:B0,meshphysical_frag:H0,meshtoon_vert:V0,meshtoon_frag:G0,points_vert:$0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:Z0},vt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},En={basic:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ge([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ge([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ge([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ge([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ge([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ge([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ge([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ge([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ge([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ge([vt.lights,vt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};En.physical={uniforms:Ge([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Zr={r:0,b:0,g:0},Ei=new Rn,j0=new he;function J0(s,t,e,n,i,r,a){let o=new Vt(0),l=r===!0?0:1,c,h,d=null,u=0,p=null;function f(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function x(w){let M=!1,_=f(w);_===null?g(o,l):_&&_.isColor&&(g(_,1),M=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,M){let _=f(M);_&&(_.isCubeTexture||_.mapping===Ga)?(h===void 0&&(h=new ot(new ge(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:bs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ei.copy(M.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(Ei)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==le,(d!==_||u!==_.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ot(new Xe(2,2),new Cn({name:"BackgroundMaterial",uniforms:bs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ne.getTransfer(_.colorSpace)!==le,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,p=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function g(w,M){w.getRGB(Zr,Od(s)),n.buffers.color.setClear(Zr.r,Zr.g,Zr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),l=M,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,g(o,l)},render:x,addToRenderList:m}}function K0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(v,E,U,k,B){let q=!1,X=d(k,U,E);r!==X&&(r=X,c(r.object)),q=p(v,k,U,B),q&&f(v,k,U,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(v,E,U,k),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function d(v,E,U){let k=U.wireframe===!0,B=n[v.id];B===void 0&&(B={},n[v.id]=B);let q=B[E.id];q===void 0&&(q={},B[E.id]=q);let X=q[k];return X===void 0&&(X=u(l()),q[k]=X),X}function u(v){let E=[],U=[],k=[];for(let B=0;B<e;B++)E[B]=0,U[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:U,attributeDivisors:k,object:v,attributes:{},index:null}}function p(v,E,U,k){let B=r.attributes,q=E.attributes,X=0,at=U.getAttributes();for(let j in at)if(at[j].location>=0){let xt=B[j],Et=q[j];if(Et===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Et=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Et=v.instanceColor)),xt===void 0||xt.attribute!==Et||Et&&xt.data!==Et.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function f(v,E,U,k){let B={},q=E.attributes,X=0,at=U.getAttributes();for(let j in at)if(at[j].location>=0){let xt=q[j];xt===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor));let Et={};Et.attribute=xt,xt&&xt.data&&(Et.data=xt.data),B[j]=Et,X++}r.attributes=B,r.attributesNum=X,r.index=k}function x(){let v=r.newAttributes;for(let E=0,U=v.length;E<U;E++)v[E]=0}function m(v){g(v,0)}function g(v,E){let U=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;U[v]=1,k[v]===0&&(s.enableVertexAttribArray(v),k[v]=1),B[v]!==E&&(s.vertexAttribDivisor(v,E),B[v]=E)}function w(){let v=r.newAttributes,E=r.enabledAttributes;for(let U=0,k=E.length;U<k;U++)E[U]!==v[U]&&(s.disableVertexAttribArray(U),E[U]=0)}function M(v,E,U,k,B,q,X){X===!0?s.vertexAttribIPointer(v,E,U,B,q):s.vertexAttribPointer(v,E,U,k,B,q)}function _(v,E,U,k){x();let B=k.attributes,q=U.getAttributes(),X=E.defaultAttributeValues;for(let at in q){let j=q[at];if(j.location>=0){let mt=B[at];if(mt===void 0&&(at==="instanceMatrix"&&v.instanceMatrix&&(mt=v.instanceMatrix),at==="instanceColor"&&v.instanceColor&&(mt=v.instanceColor)),mt!==void 0){let xt=mt.normalized,Et=mt.itemSize,Bt=t.get(mt);if(Bt===void 0)continue;let Kt=Bt.buffer,$=Bt.type,ct=Bt.bytesPerElement,At=$===s.INT||$===s.UNSIGNED_INT||mt.gpuType===gc;if(mt.isInterleavedBufferAttribute){let ht=mt.data,Ct=ht.stride,Ot=mt.offset;if(ht.isInstancedInterleavedBuffer){for(let Ut=0;Ut<j.locationSize;Ut++)g(j.location+Ut,ht.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ut=0;Ut<j.locationSize;Ut++)m(j.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let Ut=0;Ut<j.locationSize;Ut++)M(j.location+Ut,Et/j.locationSize,$,xt,Ct*ct,(Ot+Et/j.locationSize*Ut)*ct,At)}else{if(mt.isInstancedBufferAttribute){for(let ht=0;ht<j.locationSize;ht++)g(j.location+ht,mt.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ht=0;ht<j.locationSize;ht++)m(j.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let ht=0;ht<j.locationSize;ht++)M(j.location+ht,Et/j.locationSize,$,xt,Et*ct,Et/j.locationSize*ht*ct,At)}}else if(X!==void 0){let xt=X[at];if(xt!==void 0)switch(xt.length){case 2:s.vertexAttrib2fv(j.location,xt);break;case 3:s.vertexAttrib3fv(j.location,xt);break;case 4:s.vertexAttrib4fv(j.location,xt);break;default:s.vertexAttrib1fv(j.location,xt)}}}}w()}function R(){L();for(let v in n){let E=n[v];for(let U in E){let k=E[U];for(let B in k)h(k[B].object),delete k[B];delete E[U]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let E=n[v.id];for(let U in E){let k=E[U];for(let B in k)h(k[B].object),delete k[B];delete E[U]}delete n[v.id]}function C(v){for(let E in n){let U=n[E];if(U[v.id]===void 0)continue;let k=U[v.id];for(let B in k)h(k[B].object),delete k[B];delete U[v.id]}}function L(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Q0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let f=0;f<d;f++)p+=h[f];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<c.length;f++)a(c[f],h[f],u[f]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=h[x]*u[x];e.update(f,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==$e&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let L=C===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Gn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Tn&&!L)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=f>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:R,maxSamples:T}}function eg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new xn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||f===null||f.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,M=w*4,_=g.clippingState||null;l.value=_,_=h(f,u,M,p);for(let R=0;R!==M;++R)_[R]=e[R];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,f){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=p;M!==x;++M,_+=4)a.copy(d[M]).applyMatrix4(w,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ng(s){let t=new WeakMap;function e(a,o){return o===tl?a.mapping=gs:o===el&&(a.mapping=xs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===tl||o===el)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new kl(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Sa=class extends wa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cs=4,Oh=[.125,.215,.35,.446,.526,.582],Ci=20,Do=new Sa,Bh=new Vt,No=null,ko=0,Uo=0,Fo=!1,Ai=(1+Math.sqrt(5))/2,is=1/Ai,Hh=[new P(-Ai,is,0),new P(Ai,is,0),new P(-is,0,Ai),new P(is,0,Ai),new P(0,Ai,-is),new P(0,Ai,is),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ws=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){No=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(No,ko,Uo),this._renderer.xr.enabled=Fo,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),No=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:_r,format:$e,colorSpace:As,depthBuffer:!1},i=Vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ig(r)),this._blurMaterial=sg(r,t,e)}return i}_compileMaterial(t){let e=new ot(this._lodPlanes[0],t);this._renderer.compile(e,Do)}_sceneToCubeUV(t,e,n,i){let o=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Bh),h.toneMapping=li,h.autoClear=!1;let p=new on({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),f=new ot(new ge,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Bh),x=!0);for(let g=0;g<6;g++){let w=g%3;w===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):w===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let M=this._cubeSize;jr(i,w*M,g>2?M:0,M,M),h.setRenderTarget(i),x&&h.render(f,o),h.render(t,o)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===gs||t.mapping===xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;jr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Do)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hh[(i-r-1)%Hh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ot(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ci-1),x=r/f,m=isFinite(r)?1+Math.floor(h*x):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);let g=[],w=0;for(let C=0;C<Ci;++C){let L=C/x,S=Math.exp(-L*L/2);g.push(S),C===0?w+=S:C<m&&(w+=2*S)}for(let C=0;C<g.length;C++)g[C]=g[C]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=f,u.mipInt.value=M-n;let _=this._sizeLods[i],R=3*_*(i>M-cs?i-M+cs:0),T=4*(this._cubeSize-_);jr(e,R,T,3*_,2*_),l.setRenderTarget(e),l.render(d,Do)}};function ig(s){let t=[],e=[],n=[],i=s,r=s-cs+1+Oh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-cs?l=Oh[a-s+cs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,f=6,x=3,m=2,g=1,w=new Float32Array(x*f*p),M=new Float32Array(m*f*p),_=new Float32Array(g*f*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,L=T>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];w.set(S,x*f*T),M.set(u,m*f*T);let v=[T,T,T,T,T,T];_.set(v,g*f*T)}let R=new we;R.setAttribute("position",new Ee(w,x)),R.setAttribute("uv",new Ee(M,m)),R.setAttribute("faceIndex",new Ee(_,g)),t.push(R),i>cs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vh(s,t,e){let n=new Wn(s,t,e);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function sg(s,t,e){let n=new Float32Array(Ci),i=new P(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Gh(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function $h(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function rg(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===tl||l===el,h=l===gs||l===xs;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new ws(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new ws(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ag(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function og(s,t,e,n){let i={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let f in u.attributes)t.remove(u.attributes[f]);for(let f in u.morphAttributes){let x=u.morphAttributes[f];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete i[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER);let p=d.morphAttributes;for(let f in p){let x=p[f];for(let m=0,g=x.length;m<g;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,f=d.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let M=0,_=w.length;M<_;M+=3){let R=w[M+0],T=w[M+1],C=w[M+2];u.push(R,T,T,C,C,R)}}else if(f!==void 0){let w=f.array;x=f.version;for(let M=0,_=w.length/3-1;M<_;M+=3){let R=M+0,T=M+1,C=M+2;u.push(R,T,T,C,C,R)}}else return;let m=new(Fd(u)?ba:va)(u,1);m.version=x;let g=r.get(d);g&&t.remove(g),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function lg(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,f){f!==0&&(s.drawElementsInstanced(n,p,r,u*a,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let m=0;for(let g=0;g<f;g++)m+=p[g];e.update(m,n,1)}function d(u,p,f,x){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/a,p[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,f);let g=0;for(let w=0;w<f;w++)g+=p[w]*x[w];e.update(g,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function cg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function hg(s,t,e){let n=new WeakMap,i=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*R*4*d),C=new _a(T,_,R,d);C.type=Tn,C.needsUpdate=!0;let L=M*4;for(let v=0;v<d;v++){let E=m[v],U=g[v],k=w[v],B=_*R*4*v;for(let q=0;q<E.count;q++){let X=q*L;p===!0&&(i.fromBufferAttribute(E,q),T[B+X+0]=i.x,T[B+X+1]=i.y,T[B+X+2]=i.z,T[B+X+3]=0),f===!0&&(i.fromBufferAttribute(U,q),T[B+X+4]=i.x,T[B+X+5]=i.y,T[B+X+6]=i.z,T[B+X+7]=0),x===!0&&(i.fromBufferAttribute(k,q),T[B+X+8]=i.x,T[B+X+9]=i.y,T[B+X+10]=i.z,T[B+X+11]=k.itemSize===4?i.w:1)}}u={count:d,texture:C,size:new st(_,R)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function dg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ea=class extends Ze{constructor(t,e,n,i,r,a,o,l,c,h=us){if(h!==us&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=Li),n===void 0&&h===ys&&(n=_s),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hd=new Ze,Wh=new Ea(1,1),Vd=new _a,Gd=new Dl,$d=new Ma,Xh=[],qh=[],Yh=new Float32Array(16),Zh=new Float32Array(9),jh=new Float32Array(4);function Rs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Xh[i];if(r===void 0&&(r=new Float32Array(i),Xh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Wa(s,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ug(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function gg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;jh.set(n),s.uniformMatrix2fv(this.addr,!1,jh),Le(e,n)}}function xg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Zh.set(n),s.uniformMatrix3fv(this.addr,!1,Zh),Le(e,n)}}function _g(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Yh.set(n),s.uniformMatrix4fv(this.addr,!1,Yh),Le(e,n)}}function yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function Mg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Ag(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Wh.compareFunction=kd,r=Wh):r=Hd,e.setTexture2D(t||r,i)}function Rg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gd,i)}function Cg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||$d,i)}function Ig(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Vd,i)}function Pg(s){switch(s){case 5126:return ug;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return yg;case 35667:case 35671:return vg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Mg;case 36294:return Sg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Lg(s,t){s.uniform1fv(this.addr,t)}function Dg(s,t){let e=Rs(t,this.size,2);s.uniform2fv(this.addr,e)}function Ng(s,t){let e=Rs(t,this.size,3);s.uniform3fv(this.addr,e)}function kg(s,t){let e=Rs(t,this.size,4);s.uniform4fv(this.addr,e)}function Ug(s,t){let e=Rs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Fg(s,t){let e=Rs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function zg(s,t){let e=Rs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Og(s,t){s.uniform1iv(this.addr,t)}function Bg(s,t){s.uniform2iv(this.addr,t)}function Hg(s,t){s.uniform3iv(this.addr,t)}function Vg(s,t){s.uniform4iv(this.addr,t)}function Gg(s,t){s.uniform1uiv(this.addr,t)}function $g(s,t){s.uniform2uiv(this.addr,t)}function Wg(s,t){s.uniform3uiv(this.addr,t)}function Xg(s,t){s.uniform4uiv(this.addr,t)}function qg(s,t,e){let n=this.cache,i=t.length,r=Wa(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Hd,r[a])}function Yg(s,t,e){let n=this.cache,i=t.length,r=Wa(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Gd,r[a])}function Zg(s,t,e){let n=this.cache,i=t.length,r=Wa(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||$d,r[a])}function jg(s,t,e){let n=this.cache,i=t.length,r=Wa(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Vd,r[a])}function Jg(s){switch(s){case 5126:return Lg;case 35664:return Dg;case 35665:return Ng;case 35666:return kg;case 35674:return Ug;case 35675:return Fg;case 35676:return zg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return $g;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return jg}}var Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}},Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}},zl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},zo=/(\w+)(\])?(\[|\.)?/g;function Jh(s,t){s.seq.push(t),s.map[t.id]=t}function Kg(s,t,e){let n=s.name,i=n.length;for(zo.lastIndex=0;;){let r=zo.exec(n),a=zo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Jh(e,c===void 0?new Ul(o,s,t):new Fl(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new zl(o),Jh(e,d)),e=d}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Kg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Kh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Qg=37297,tx=0;function ex(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Qh=new qt;function nx(s){ne._getMatrix(Qh,ne.workingColorSpace,s);let t=`mat3( ${Qh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case $a:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function td(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+ex(s.getShaderSource(t),a)}else return i}function ix(s,t){let e=nx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sx(s,t){let e;switch(t){case mf:e="Linear";break;case gf:e="Reinhard";break;case xf:e="Cineon";break;case mc:e="ACESFilmic";break;case yf:e="AgX";break;case vf:e="Neutral";break;case _f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jr=new P;function rx(){ne.getLuminanceCoefficients(Jr);let s=Jr.x.toFixed(4),t=Jr.y.toFixed(4),e=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function ox(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ks(s){return s!==""}function ed(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(s){return s.replace(cx,dx)}var hx=new Map;function dx(s,t){let e=Yt[t];if(e===void 0){let n=hx.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ol(e)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(s){return s.replace(ux,fx)}function fx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function px(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===wd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function mx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case gs:case xs:t="ENVMAP_TYPE_CUBE";break;case Ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case xs:t="ENVMAP_MODE_REFRACTION";break}return t}function xx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Md:t="ENVMAP_BLENDING_MULTIPLY";break;case ff:t="ENVMAP_BLENDING_MIX";break;case pf:t="ENVMAP_BLENDING_ADD";break}return t}function _x(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function yx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=px(e),c=mx(e),h=gx(e),d=xx(e),u=_x(e),p=ax(e),f=ox(r),x=i.createProgram(),m,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ks).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ks).join(`
`),g.length>0&&(g+=`
`)):(m=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),g=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Yt.tonemapping_pars_fragment:"",e.toneMapping!==li?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),a=Ol(a),a=ed(a,e),a=nd(a,e),o=Ol(o),o=ed(o,e),o=nd(o,e),a=id(a),o=id(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=w+m+a,_=w+g+o,R=Kh(i,i.VERTEX_SHADER,M),T=Kh(i,i.FRAGMENT_SHADER,_);i.attachShader(x,R),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(E){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x).trim(),k=i.getShaderInfoLog(R).trim(),B=i.getShaderInfoLog(T).trim(),q=!0,X=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,R,T);else{let at=td(i,R,"vertex"),j=td(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+at+`
`+j)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||B==="")&&(X=!1);X&&(E.diagnostics={runnable:q,programLog:U,vertexShader:{log:k,prefix:m},fragmentShader:{log:B,prefix:g}})}i.deleteShader(R),i.deleteShader(T),L=new ps(i,x),S=lx(i,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,Qg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}var vx=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hl(t),e.set(t,n)),n}},Hl=class{constructor(t){this.id=vx++,this.code=t,this.usedTimes=0}};function bx(s,t,e,n,i,r,a){let o=new ya,l=new Bl,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,E,U,k){let B=U.fog,q=k.geometry,X=S.isMeshStandardMaterial?U.environment:null,at=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),j=at&&at.mapping===Ga?at.image.height:null,mt=f[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Et=xt!==void 0?xt.length:0,Bt=0;q.morphAttributes.position!==void 0&&(Bt=1),q.morphAttributes.normal!==void 0&&(Bt=2),q.morphAttributes.color!==void 0&&(Bt=3);let Kt,$,ct,At;if(mt){let jt=En[mt];Kt=jt.vertexShader,$=jt.fragmentShader}else Kt=S.vertexShader,$=S.fragmentShader,l.update(S),ct=l.getVertexShaderID(S),At=l.getFragmentShaderID(S);let ht=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Ot=k.isInstancedMesh===!0,Ut=k.isBatchedMesh===!0,Qt=!!S.map,rt=!!S.matcap,ut=!!at,D=!!S.aoMap,It=!!S.lightMap,dt=!!S.bumpMap,Tt=!!S.normalMap,gt=!!S.displacementMap,H=!!S.emissiveMap,F=!!S.metalnessMap,b=!!S.roughnessMap,y=S.anisotropy>0,I=S.clearcoat>0,N=S.dispersion>0,z=S.iridescence>0,W=S.sheen>0,et=S.transmission>0,Q=y&&!!S.anisotropyMap,nt=I&&!!S.clearcoatMap,yt=I&&!!S.clearcoatNormalMap,K=I&&!!S.clearcoatRoughnessMap,lt=z&&!!S.iridescenceMap,Pt=z&&!!S.iridescenceThicknessMap,zt=W&&!!S.sheenColorMap,St=W&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,Gt=!!S.specularColorMap,te=!!S.specularIntensityMap,O=et&&!!S.transmissionMap,_t=et&&!!S.thicknessMap,J=!!S.gradientMap,it=!!S.alphaMap,wt=S.alphaTest>0,bt=!!S.alphaHash,Ht=!!S.extensions,ee=li;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ee=s.toneMapping);let Te={shaderID:mt,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:$,defines:S.defines,customVertexShaderID:ct,customFragmentShaderID:At,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&k._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&k.instanceColor!==null,instancingMorph:Ot&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:As,alphaToCoverage:!!S.alphaToCoverage,map:Qt,matcap:rt,envMap:ut,envMapMode:ut&&at.mapping,envMapCubeUVHeight:j,aoMap:D,lightMap:It,bumpMap:dt,normalMap:Tt,displacementMap:u&&gt,emissiveMap:H,normalMapObjectSpace:Tt&&S.normalMapType===Sf,normalMapTangentSpace:Tt&&S.normalMapType===Nd,metalnessMap:F,roughnessMap:b,anisotropy:y,anisotropyMap:Q,clearcoat:I,clearcoatMap:nt,clearcoatNormalMap:yt,clearcoatRoughnessMap:K,dispersion:N,iridescence:z,iridescenceMap:lt,iridescenceThicknessMap:Pt,sheen:W,sheenColorMap:zt,sheenRoughnessMap:St,specularMap:Zt,specularColorMap:Gt,specularIntensityMap:te,transmission:et,transmissionMap:O,thicknessMap:_t,gradientMap:J,opaque:S.transparent===!1&&S.blending===ds&&S.alphaToCoverage===!1,alphaMap:it,alphaTest:wt,alphaHash:bt,combine:S.combine,mapUv:Qt&&x(S.map.channel),aoMapUv:D&&x(S.aoMap.channel),lightMapUv:It&&x(S.lightMap.channel),bumpMapUv:dt&&x(S.bumpMap.channel),normalMapUv:Tt&&x(S.normalMap.channel),displacementMapUv:gt&&x(S.displacementMap.channel),emissiveMapUv:H&&x(S.emissiveMap.channel),metalnessMapUv:F&&x(S.metalnessMap.channel),roughnessMapUv:b&&x(S.roughnessMap.channel),anisotropyMapUv:Q&&x(S.anisotropyMap.channel),clearcoatMapUv:nt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:yt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:St&&x(S.sheenRoughnessMap.channel),specularMapUv:Zt&&x(S.specularMap.channel),specularColorMapUv:Gt&&x(S.specularColorMap.channel),specularIntensityMapUv:te&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:_t&&x(S.thicknessMap.channel),alphaMapUv:it&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Tt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Qt||it),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ct,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Bt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:ee,decodeVideoTexture:Qt&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:H&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ae,flipSided:S.side===He,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ht&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&S.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function g(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)v.push(E),v.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(w(v,S),M(v,S),v.push(s.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function w(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let v=f[S.type],E;if(v){let U=En[v];E=dp.clone(U.uniforms)}else E=S.uniforms;return E}function R(S,v){let E;for(let U=0,k=h.length;U<k;U++){let B=h[U];if(B.cacheKey===v){E=B,++E.usedTimes;break}}return E===void 0&&(E=new yx(s,v,S,r),h.push(E)),E}function T(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:L}}function wx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Mx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function rd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ad(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,p,f,x,m){let g=s[t];return g===void 0?(g={id:d.id,object:d,geometry:u,material:p,groupOrder:f,renderOrder:d.renderOrder,z:x,group:m},s[t]=g):(g.id=d.id,g.object=d,g.geometry=u,g.material=p,g.groupOrder=f,g.renderOrder=d.renderOrder,g.z=x,g.group=m),t++,g}function o(d,u,p,f,x,m){let g=a(d,u,p,f,x,m);p.transmission>0?n.push(g):p.transparent===!0?i.push(g):e.push(g)}function l(d,u,p,f,x,m){let g=a(d,u,p,f,x,m);p.transmission>0?n.unshift(g):p.transparent===!0?i.unshift(g):e.unshift(g)}function c(d,u){e.length>1&&e.sort(d||Mx),n.length>1&&n.sort(u||rd),i.length>1&&i.sort(u||rd)}function h(){for(let d=t,u=s.length;d<u;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Sx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new ad,s.set(n,[a])):i>=r.length?(a=new ad,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ex(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Vt};break;case"SpotLight":e={position:new P,direction:new P,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Tx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ax=0;function Rx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Cx(s){let t=new Ex,e=Tx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new he,a=new he;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,f=0,x=0,m=0,g=0,w=0,M=0,_=0,R=0,T=0,C=0;c.sort(Rx);for(let S=0,v=c.length;S<v;S++){let E=c[S],U=E.color,k=E.intensity,B=E.distance,q=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=U.r*k,d+=U.g*k,u+=U.b*k;else if(E.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(E.sh.coefficients[X],k);C++}else if(E.isDirectionalLight){let X=t.get(E);if(X.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let at=E.shadow,j=e.get(E);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=E.shadow.matrix,w++}n.directional[p]=X,p++}else if(E.isSpotLight){let X=t.get(E);X.position.setFromMatrixPosition(E.matrixWorld),X.color.copy(U).multiplyScalar(k),X.distance=B,X.coneCos=Math.cos(E.angle),X.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),X.decay=E.decay,n.spot[x]=X;let at=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,at.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=at.matrix,E.castShadow){let j=e.get(E);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=q,_++}x++}else if(E.isRectAreaLight){let X=t.get(E);X.color.copy(U).multiplyScalar(k),X.halfWidth.set(E.width*.5,0,0),X.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=X,m++}else if(E.isPointLight){let X=t.get(E);if(X.color.copy(E.color).multiplyScalar(E.intensity),X.distance=E.distance,X.decay=E.decay,E.castShadow){let at=E.shadow,j=e.get(E);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,j.shadowCameraNear=at.camera.near,j.shadowCameraFar=at.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=q,n.pointShadowMatrix[f]=E.shadow.matrix,M++}n.point[f]=X,f++}else if(E.isHemisphereLight){let X=t.get(E);X.skyColor.copy(E.color).multiplyScalar(k),X.groundColor.copy(E.groundColor).multiplyScalar(k),n.hemi[g]=X,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.directionalLength!==p||L.pointLength!==f||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==g||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==_||L.numSpotMaps!==R||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=f,n.hemi.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.directionalLength=p,L.pointLength=f,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=g,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=_,L.numSpotMaps=R,L.numLightProbes=C,n.version=Ax++)}function l(c,h){let d=0,u=0,p=0,f=0,x=0,m=h.matrixWorldInverse;for(let g=0,w=c.length;g<w;g++){let M=c[g];if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(M.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let _=n.rectArea[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),f++}else if(M.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function od(s){let t=new Cx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ix(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new od(s),t.set(i,[o])):r>=a.length?(o=new od(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vl=class extends qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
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
}`;function Dx(s,t,e){let n=new ar,i=new st,r=new st,a=new ce,o=new Vl({depthPacking:Mf}),l=new Gl,c={},h=e.maxTextureSize,d={[hi]:He,[He]:hi,[Ae]:Ae},u=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Px,fragmentShader:Lx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new we;f.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wd;let g=this.type;this.render=function(T,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),v=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),U=s.state;U.setBlending(oi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=g!==Bn&&this.type===Bn,B=g===Bn&&this.type!==Bn;for(let q=0,X=T.length;q<X;q++){let at=T[q],j=at.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);let mt=j.getFrameExtents();if(i.multiply(mt),r.copy(j.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/mt.x),i.x=r.x*mt.x,j.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/mt.y),i.y=r.y*mt.y,j.mapSize.y=r.y)),j.map===null||k===!0||B===!0){let Et=this.type!==Bn?{minFilter:nn,magFilter:nn}:{};j.map!==null&&j.map.dispose(),j.map=new Wn(i.x,i.y,Et),j.map.texture.name=at.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();let xt=j.getViewportCount();for(let Et=0;Et<xt;Et++){let Bt=j.getViewport(Et);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),U.viewport(a),j.updateMatrices(at,Et),n=j.getFrustum(),_(C,L,j.camera,at,this.type)}j.isPointLightShadow!==!0&&this.type===Bn&&w(j,L),j.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(S,v,E)};function w(T,C){let L=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Wn(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,L,u,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,L,p,x,null)}function M(T,C,L,S){let v=null,E=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)v=E;else if(v=L.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let U=v.uuid,k=C.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let q=B[k];q===void 0&&(q=v.clone(),B[k]=q,C.addEventListener("dispose",R)),v=q}if(v.visible=C.visible,v.wireframe=C.wireframe,S===Bn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:d[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=s.properties.get(v);U.light=L}return v}function _(T,C,L,S,v){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Bn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let k=t.update(T),B=T.material;if(Array.isArray(B)){let q=k.groups;for(let X=0,at=q.length;X<at;X++){let j=q[X],mt=B[j.materialIndex];if(mt&&mt.visible){let xt=M(T,mt,S,v);T.onBeforeShadow(s,T,C,L,k,xt,j),s.renderBufferDirect(L,null,k,xt,T,j),T.onAfterShadow(s,T,C,L,k,xt,j)}}}else if(B.visible){let q=M(T,B,S,v);T.onBeforeShadow(s,T,C,L,k,q,null),s.renderBufferDirect(L,null,k,q,T,null),T.onAfterShadow(s,T,C,L,k,q,null)}}let U=T.children;for(let k=0,B=U.length;k<B;k++)_(U[k],C,L,S,v)}function R(T){T.target.removeEventListener("dispose",R);for(let L in c){let S=c[L],v=T.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var Nx={[qo]:Yo,[Zo]:Ko,[jo]:Qo,[ms]:Jo,[Yo]:qo,[Ko]:Zo,[Qo]:jo,[Jo]:ms};function kx(s,t){function e(){let O=!1,_t=new ce,J=null,it=new ce(0,0,0,0);return{setMask:function(wt){J!==wt&&!O&&(s.colorMask(wt,wt,wt,wt),J=wt)},setLocked:function(wt){O=wt},setClear:function(wt,bt,Ht,ee,Te){Te===!0&&(wt*=ee,bt*=ee,Ht*=ee),_t.set(wt,bt,Ht,ee),it.equals(_t)===!1&&(s.clearColor(wt,bt,Ht,ee),it.copy(_t))},reset:function(){O=!1,J=null,it.set(-1,0,0,0)}}}function n(){let O=!1,_t=!1,J=null,it=null,wt=null;return{setReversed:function(bt){if(_t!==bt){let Ht=t.get("EXT_clip_control");_t?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let ee=wt;wt=null,this.setClear(ee)}_t=bt},getReversed:function(){return _t},setTest:function(bt){bt?ht(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(bt){J!==bt&&!O&&(s.depthMask(bt),J=bt)},setFunc:function(bt){if(_t&&(bt=Nx[bt]),it!==bt){switch(bt){case qo:s.depthFunc(s.NEVER);break;case Yo:s.depthFunc(s.ALWAYS);break;case Zo:s.depthFunc(s.LESS);break;case ms:s.depthFunc(s.LEQUAL);break;case jo:s.depthFunc(s.EQUAL);break;case Jo:s.depthFunc(s.GEQUAL);break;case Ko:s.depthFunc(s.GREATER);break;case Qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=bt}},setLocked:function(bt){O=bt},setClear:function(bt){wt!==bt&&(_t&&(bt=1-bt),s.clearDepth(bt),wt=bt)},reset:function(){O=!1,J=null,it=null,wt=null,_t=!1}}}function i(){let O=!1,_t=null,J=null,it=null,wt=null,bt=null,Ht=null,ee=null,Te=null;return{setTest:function(jt){O||(jt?ht(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(jt){_t!==jt&&!O&&(s.stencilMask(jt),_t=jt)},setFunc:function(jt,Ke,Dn){(J!==jt||it!==Ke||wt!==Dn)&&(s.stencilFunc(jt,Ke,Dn),J=jt,it=Ke,wt=Dn)},setOp:function(jt,Ke,Dn){(bt!==jt||Ht!==Ke||ee!==Dn)&&(s.stencilOp(jt,Ke,Dn),bt=jt,Ht=Ke,ee=Dn)},setLocked:function(jt){O=jt},setClear:function(jt){Te!==jt&&(s.clearStencil(jt),Te=jt)},reset:function(){O=!1,_t=null,J=null,it=null,wt=null,bt=null,Ht=null,ee=null,Te=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],f=null,x=!1,m=null,g=null,w=null,M=null,_=null,R=null,T=null,C=new Vt(0,0,0),L=0,S=!1,v=null,E=null,U=null,k=null,B=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,at=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=at>=1):j.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=at>=2);let mt=null,xt={},Et=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),Kt=new ce().fromArray(Et),$=new ce().fromArray(Bt);function ct(O,_t,J,it){let wt=new Uint8Array(4),bt=s.createTexture();s.bindTexture(O,bt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<J;Ht++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(_t,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(_t+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return bt}let At={};At[s.TEXTURE_2D]=ct(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(ms),dt(!1),Tt(hh),ht(s.CULL_FACE),D(oi);function ht(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Ct(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ot(O,_t){return d[O]!==_t?(s.bindFramebuffer(O,_t),d[O]=_t,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=_t),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=_t),!0):!1}function Ut(O,_t){let J=p,it=!1;if(O){J=u.get(_t),J===void 0&&(J=[],u.set(_t,J));let wt=O.textures;if(J.length!==wt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Ht=wt.length;bt<Ht;bt++)J[bt]=s.COLOR_ATTACHMENT0+bt;J.length=wt.length,it=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,it=!0);it&&s.drawBuffers(J)}function Qt(O){return f!==O?(s.useProgram(O),f=O,!0):!1}let rt={[Ri]:s.FUNC_ADD,[Zu]:s.FUNC_SUBTRACT,[ju]:s.FUNC_REVERSE_SUBTRACT};rt[Ju]=s.MIN,rt[Ku]=s.MAX;let ut={[Qu]:s.ZERO,[tf]:s.ONE,[ef]:s.SRC_COLOR,[Wo]:s.SRC_ALPHA,[lf]:s.SRC_ALPHA_SATURATE,[af]:s.DST_COLOR,[sf]:s.DST_ALPHA,[nf]:s.ONE_MINUS_SRC_COLOR,[Xo]:s.ONE_MINUS_SRC_ALPHA,[of]:s.ONE_MINUS_DST_COLOR,[rf]:s.ONE_MINUS_DST_ALPHA,[cf]:s.CONSTANT_COLOR,[hf]:s.ONE_MINUS_CONSTANT_COLOR,[df]:s.CONSTANT_ALPHA,[uf]:s.ONE_MINUS_CONSTANT_ALPHA};function D(O,_t,J,it,wt,bt,Ht,ee,Te,jt){if(O===oi){x===!0&&(Ct(s.BLEND),x=!1);return}if(x===!1&&(ht(s.BLEND),x=!0),O!==Yu){if(O!==m||jt!==S){if((g!==Ri||_!==Ri)&&(s.blendEquation(s.FUNC_ADD),g=Ri,_=Ri),jt)switch(O){case ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fa:s.blendFunc(s.ONE,s.ONE);break;case dh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fa:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case dh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case uh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,M=null,R=null,T=null,C.set(0,0,0),L=0,m=O,S=jt}return}wt=wt||_t,bt=bt||J,Ht=Ht||it,(_t!==g||wt!==_)&&(s.blendEquationSeparate(rt[_t],rt[wt]),g=_t,_=wt),(J!==w||it!==M||bt!==R||Ht!==T)&&(s.blendFuncSeparate(ut[J],ut[it],ut[bt],ut[Ht]),w=J,M=it,R=bt,T=Ht),(ee.equals(C)===!1||Te!==L)&&(s.blendColor(ee.r,ee.g,ee.b,Te),C.copy(ee),L=Te),m=O,S=!1}function It(O,_t){O.side===Ae?Ct(s.CULL_FACE):ht(s.CULL_FACE);let J=O.side===He;_t&&(J=!J),dt(J),O.blending===ds&&O.transparent===!1?D(oi):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let it=O.stencilWrite;o.setTest(it),it&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),H(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function dt(O){v!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),v=O)}function Tt(O){O!==Xu?(ht(s.CULL_FACE),O!==E&&(O===hh?s.cullFace(s.BACK):O===qu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),E=O}function gt(O){O!==U&&(X&&s.lineWidth(O),U=O)}function H(O,_t,J){O?(ht(s.POLYGON_OFFSET_FILL),(k!==_t||B!==J)&&(s.polygonOffset(_t,J),k=_t,B=J)):Ct(s.POLYGON_OFFSET_FILL)}function F(O){O?ht(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function b(O){O===void 0&&(O=s.TEXTURE0+q-1),mt!==O&&(s.activeTexture(O),mt=O)}function y(O,_t,J){J===void 0&&(mt===null?J=s.TEXTURE0+q-1:J=mt);let it=xt[J];it===void 0&&(it={type:void 0,texture:void 0},xt[J]=it),(it.type!==O||it.texture!==_t)&&(mt!==J&&(s.activeTexture(J),mt=J),s.bindTexture(O,_t||At[O]),it.type=O,it.texture=_t)}function I(){let O=xt[mt];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function N(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(O){Kt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Kt.copy(O))}function St(O){$.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function Zt(O,_t){let J=c.get(_t);J===void 0&&(J=new WeakMap,c.set(_t,J));let it=J.get(O);it===void 0&&(it=s.getUniformBlockIndex(_t,O.name),J.set(O,it))}function Gt(O,_t){let it=c.get(_t).get(O);l.get(_t)!==it&&(s.uniformBlockBinding(_t,it,O.__bindingPointIndex),l.set(_t,it))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},mt=null,xt={},d={},u=new WeakMap,p=[],f=null,x=!1,m=null,g=null,w=null,M=null,_=null,R=null,T=null,C=new Vt(0,0,0),L=0,S=!1,v=null,E=null,U=null,k=null,B=null,Kt.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Ct,bindFramebuffer:Ot,drawBuffers:Ut,useProgram:Qt,setBlending:D,setMaterial:It,setFlipSided:dt,setCullFace:Tt,setLineWidth:gt,setPolygonOffset:H,setScissorTest:F,activeTexture:b,bindTexture:y,unbindTexture:I,compressedTexImage2D:N,compressedTexImage3D:z,texImage2D:lt,texImage3D:Pt,updateUBOMapping:Zt,uniformBlockBinding:Gt,texStorage2D:yt,texStorage3D:K,texSubImage2D:W,texSubImage3D:et,compressedTexSubImage2D:Q,compressedTexSubImage3D:nt,scissor:zt,viewport:St,reset:te}}function ld(s,t,e,n){let i=Ux(n);switch(e){case Rd:return s*t;case Id:return s*t;case Pd:return s*t*2;case yc:return s*t/i.components*i.byteLength;case vc:return s*t/i.components*i.byteLength;case Ld:return s*t*2/i.components*i.byteLength;case bc:return s*t*2/i.components*i.byteLength;case Cd:return s*t*3/i.components*i.byteLength;case $e:return s*t*4/i.components*i.byteLength;case wc:return s*t*4/i.components*i.byteLength;case la:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ha:case da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sl:case al:return Math.max(s,16)*Math.max(t,8)/4;case il:case rl:return Math.max(s,8)*Math.max(t,8)/2;case ol:case ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ua:case Sl:case El:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Dd:case Tl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Al:case Rl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ux(s){switch(s){case Gn:case Ed:return{byteLength:1,components:1};case sr:case Td:case _r:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case Li:case gc:case Tn:return{byteLength:4,components:1};case Ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Fx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,y){return p?new OffscreenCanvas(b,y):ga("canvas")}function x(b,y,I){let N=1,z=F(b);if((z.width>I||z.height>I)&&(N=I/Math.max(z.width,z.height)),N<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let W=Math.floor(N*z.width),et=Math.floor(N*z.height);d===void 0&&(d=f(W,et));let Q=y?f(W,et):d;return Q.width=W,Q.height=et,Q.getContext("2d").drawImage(b,0,0,W,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+W+"x"+et+")."),Q}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),b;return b}function m(b){return b.generateMipmaps}function g(b){s.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(b,y,I,N,z=!1){if(b!==null){if(s[b]!==void 0)return s[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let W=y;if(y===s.RED&&(I===s.FLOAT&&(W=s.R32F),I===s.HALF_FLOAT&&(W=s.R16F),I===s.UNSIGNED_BYTE&&(W=s.R8)),y===s.RED_INTEGER&&(I===s.UNSIGNED_BYTE&&(W=s.R8UI),I===s.UNSIGNED_SHORT&&(W=s.R16UI),I===s.UNSIGNED_INT&&(W=s.R32UI),I===s.BYTE&&(W=s.R8I),I===s.SHORT&&(W=s.R16I),I===s.INT&&(W=s.R32I)),y===s.RG&&(I===s.FLOAT&&(W=s.RG32F),I===s.HALF_FLOAT&&(W=s.RG16F),I===s.UNSIGNED_BYTE&&(W=s.RG8)),y===s.RG_INTEGER&&(I===s.UNSIGNED_BYTE&&(W=s.RG8UI),I===s.UNSIGNED_SHORT&&(W=s.RG16UI),I===s.UNSIGNED_INT&&(W=s.RG32UI),I===s.BYTE&&(W=s.RG8I),I===s.SHORT&&(W=s.RG16I),I===s.INT&&(W=s.RG32I)),y===s.RGB_INTEGER&&(I===s.UNSIGNED_BYTE&&(W=s.RGB8UI),I===s.UNSIGNED_SHORT&&(W=s.RGB16UI),I===s.UNSIGNED_INT&&(W=s.RGB32UI),I===s.BYTE&&(W=s.RGB8I),I===s.SHORT&&(W=s.RGB16I),I===s.INT&&(W=s.RGB32I)),y===s.RGBA_INTEGER&&(I===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),I===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),I===s.UNSIGNED_INT&&(W=s.RGBA32UI),I===s.BYTE&&(W=s.RGBA8I),I===s.SHORT&&(W=s.RGBA16I),I===s.INT&&(W=s.RGBA32I)),y===s.RGB&&I===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),y===s.RGBA){let et=z?$a:ne.getTransfer(N);I===s.FLOAT&&(W=s.RGBA32F),I===s.HALF_FLOAT&&(W=s.RGBA16F),I===s.UNSIGNED_BYTE&&(W=et===le?s.SRGB8_ALPHA8:s.RGBA8),I===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),I===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(b,y){let I;return b?y===null||y===Li||y===_s?I=s.DEPTH24_STENCIL8:y===Tn?I=s.DEPTH32F_STENCIL8:y===sr&&(I=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Li||y===_s?I=s.DEPTH_COMPONENT24:y===Tn?I=s.DEPTH_COMPONENT32F:y===sr&&(I=s.DEPTH_COMPONENT16),I}function R(b,y){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==nn&&b.minFilter!==Ye?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function T(b){let y=b.target;y.removeEventListener("dispose",T),L(y),y.isVideoTexture&&h.delete(y)}function C(b){let y=b.target;y.removeEventListener("dispose",C),v(y)}function L(b){let y=n.get(b);if(y.__webglInit===void 0)return;let I=b.source,N=u.get(I);if(N){let z=N[y.__cacheKey];z.usedTimes--,z.usedTimes===0&&S(b),Object.keys(N).length===0&&u.delete(I)}n.remove(b)}function S(b){let y=n.get(b);s.deleteTexture(y.__webglTexture);let I=b.source,N=u.get(I);delete N[y.__cacheKey],a.memory.textures--}function v(b){let y=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(y.__webglFramebuffer[N]))for(let z=0;z<y.__webglFramebuffer[N].length;z++)s.deleteFramebuffer(y.__webglFramebuffer[N][z]);else s.deleteFramebuffer(y.__webglFramebuffer[N]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[N])}else{if(Array.isArray(y.__webglFramebuffer))for(let N=0;N<y.__webglFramebuffer.length;N++)s.deleteFramebuffer(y.__webglFramebuffer[N]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let N=0;N<y.__webglColorRenderbuffer.length;N++)y.__webglColorRenderbuffer[N]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[N]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let I=b.textures;for(let N=0,z=I.length;N<z;N++){let W=n.get(I[N]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(I[N])}n.remove(b)}let E=0;function U(){E=0}function k(){let b=E;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),E+=1,b}function B(b){let y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function q(b,y){let I=n.get(b);if(b.isVideoTexture&&gt(b),b.isRenderTargetTexture===!1&&b.version>0&&I.__version!==b.version){let N=b.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(I,b,y);return}}e.bindTexture(s.TEXTURE_2D,I.__webglTexture,s.TEXTURE0+y)}function X(b,y){let I=n.get(b);if(b.version>0&&I.__version!==b.version){$(I,b,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,I.__webglTexture,s.TEXTURE0+y)}function at(b,y){let I=n.get(b);if(b.version>0&&I.__version!==b.version){$(I,b,y);return}e.bindTexture(s.TEXTURE_3D,I.__webglTexture,s.TEXTURE0+y)}function j(b,y){let I=n.get(b);if(b.version>0&&I.__version!==b.version){ct(I,b,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+y)}let mt={[We]:s.REPEAT,[Ii]:s.CLAMP_TO_EDGE,[nl]:s.MIRRORED_REPEAT},xt={[nn]:s.NEAREST,[bf]:s.NEAREST_MIPMAP_NEAREST,[Pr]:s.NEAREST_MIPMAP_LINEAR,[Ye]:s.LINEAR,[ho]:s.LINEAR_MIPMAP_NEAREST,[Pi]:s.LINEAR_MIPMAP_LINEAR},Et={[Ef]:s.NEVER,[Pf]:s.ALWAYS,[Tf]:s.LESS,[kd]:s.LEQUAL,[Af]:s.EQUAL,[If]:s.GEQUAL,[Rf]:s.GREATER,[Cf]:s.NOTEQUAL};function Bt(b,y){if(y.type===Tn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ye||y.magFilter===ho||y.magFilter===Pr||y.magFilter===Pi||y.minFilter===Ye||y.minFilter===ho||y.minFilter===Pr||y.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,mt[y.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,mt[y.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,mt[y.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,xt[y.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,xt[y.minFilter]),y.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,Et[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==Pr&&y.minFilter!==Pi||y.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");s.texParameterf(b,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Kt(b,y){let I=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",T));let N=y.source,z=u.get(N);z===void 0&&(z={},u.set(N,z));let W=B(y);if(W!==b.__cacheKey){z[W]===void 0&&(z[W]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,I=!0),z[W].usedTimes++;let et=z[b.__cacheKey];et!==void 0&&(z[b.__cacheKey].usedTimes--,et.usedTimes===0&&S(y)),b.__cacheKey=W,b.__webglTexture=z[W].texture}return I}function $(b,y,I){let N=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(N=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(N=s.TEXTURE_3D);let z=Kt(b,y),W=y.source;e.bindTexture(N,b.__webglTexture,s.TEXTURE0+I);let et=n.get(W);if(W.version!==et.__version||z===!0){e.activeTexture(s.TEXTURE0+I);let Q=ne.getPrimaries(ne.workingColorSpace),nt=y.colorSpace===ri?null:ne.getPrimaries(y.colorSpace),yt=y.colorSpace===ri||Q===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let K=x(y.image,!1,i.maxTextureSize);K=H(y,K);let lt=r.convert(y.format,y.colorSpace),Pt=r.convert(y.type),zt=M(y.internalFormat,lt,Pt,y.colorSpace,y.isVideoTexture);Bt(N,y);let St,Zt=y.mipmaps,Gt=y.isVideoTexture!==!0,te=et.__version===void 0||z===!0,O=W.dataReady,_t=R(y,K);if(y.isDepthTexture)zt=_(y.format===ys,y.type),te&&(Gt?e.texStorage2D(s.TEXTURE_2D,1,zt,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,zt,K.width,K.height,0,lt,Pt,null));else if(y.isDataTexture)if(Zt.length>0){Gt&&te&&e.texStorage2D(s.TEXTURE_2D,_t,zt,Zt[0].width,Zt[0].height);for(let J=0,it=Zt.length;J<it;J++)St=Zt[J],Gt?O&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,St.width,St.height,lt,Pt,St.data):e.texImage2D(s.TEXTURE_2D,J,zt,St.width,St.height,0,lt,Pt,St.data);y.generateMipmaps=!1}else Gt?(te&&e.texStorage2D(s.TEXTURE_2D,_t,zt,K.width,K.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,K.width,K.height,lt,Pt,K.data)):e.texImage2D(s.TEXTURE_2D,0,zt,K.width,K.height,0,lt,Pt,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Gt&&te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,zt,Zt[0].width,Zt[0].height,K.depth);for(let J=0,it=Zt.length;J<it;J++)if(St=Zt[J],y.format!==$e)if(lt!==null)if(Gt){if(O)if(y.layerUpdates.size>0){let wt=ld(St.width,St.height,y.format,y.type);for(let bt of y.layerUpdates){let Ht=St.data.subarray(bt*wt/St.data.BYTES_PER_ELEMENT,(bt+1)*wt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,bt,St.width,St.height,1,lt,Ht)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,St.width,St.height,K.depth,lt,St.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,zt,St.width,St.height,K.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,St.width,St.height,K.depth,lt,Pt,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,zt,St.width,St.height,K.depth,0,lt,Pt,St.data)}else{Gt&&te&&e.texStorage2D(s.TEXTURE_2D,_t,zt,Zt[0].width,Zt[0].height);for(let J=0,it=Zt.length;J<it;J++)St=Zt[J],y.format!==$e?lt!==null?Gt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,St.width,St.height,lt,St.data):e.compressedTexImage2D(s.TEXTURE_2D,J,zt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?O&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,St.width,St.height,lt,Pt,St.data):e.texImage2D(s.TEXTURE_2D,J,zt,St.width,St.height,0,lt,Pt,St.data)}else if(y.isDataArrayTexture)if(Gt){if(te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,zt,K.width,K.height,K.depth),O)if(y.layerUpdates.size>0){let J=ld(K.width,K.height,y.format,y.type);for(let it of y.layerUpdates){let wt=K.data.subarray(it*J/K.data.BYTES_PER_ELEMENT,(it+1)*J/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,K.width,K.height,1,lt,Pt,wt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,Pt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,zt,K.width,K.height,K.depth,0,lt,Pt,K.data);else if(y.isData3DTexture)Gt?(te&&e.texStorage3D(s.TEXTURE_3D,_t,zt,K.width,K.height,K.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,Pt,K.data)):e.texImage3D(s.TEXTURE_3D,0,zt,K.width,K.height,K.depth,0,lt,Pt,K.data);else if(y.isFramebufferTexture){if(te)if(Gt)e.texStorage2D(s.TEXTURE_2D,_t,zt,K.width,K.height);else{let J=K.width,it=K.height;for(let wt=0;wt<_t;wt++)e.texImage2D(s.TEXTURE_2D,wt,zt,J,it,0,lt,Pt,null),J>>=1,it>>=1}}else if(Zt.length>0){if(Gt&&te){let J=F(Zt[0]);e.texStorage2D(s.TEXTURE_2D,_t,zt,J.width,J.height)}for(let J=0,it=Zt.length;J<it;J++)St=Zt[J],Gt?O&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,lt,Pt,St):e.texImage2D(s.TEXTURE_2D,J,zt,lt,Pt,St);y.generateMipmaps=!1}else if(Gt){if(te){let J=F(K);e.texStorage2D(s.TEXTURE_2D,_t,zt,J.width,J.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,Pt,K)}else e.texImage2D(s.TEXTURE_2D,0,zt,lt,Pt,K);m(y)&&g(N),et.__version=W.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function ct(b,y,I){if(y.image.length!==6)return;let N=Kt(b,y),z=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+I);let W=n.get(z);if(z.version!==W.__version||N===!0){e.activeTexture(s.TEXTURE0+I);let et=ne.getPrimaries(ne.workingColorSpace),Q=y.colorSpace===ri?null:ne.getPrimaries(y.colorSpace),nt=y.colorSpace===ri||et===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let yt=y.isCompressedTexture||y.image[0].isCompressedTexture,K=y.image[0]&&y.image[0].isDataTexture,lt=[];for(let it=0;it<6;it++)!yt&&!K?lt[it]=x(y.image[it],!0,i.maxCubemapSize):lt[it]=K?y.image[it].image:y.image[it],lt[it]=H(y,lt[it]);let Pt=lt[0],zt=r.convert(y.format,y.colorSpace),St=r.convert(y.type),Zt=M(y.internalFormat,zt,St,y.colorSpace),Gt=y.isVideoTexture!==!0,te=W.__version===void 0||N===!0,O=z.dataReady,_t=R(y,Pt);Bt(s.TEXTURE_CUBE_MAP,y);let J;if(yt){Gt&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,Zt,Pt.width,Pt.height);for(let it=0;it<6;it++){J=lt[it].mipmaps;for(let wt=0;wt<J.length;wt++){let bt=J[wt];y.format!==$e?zt!==null?Gt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,0,0,bt.width,bt.height,zt,bt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,Zt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,0,0,bt.width,bt.height,zt,St,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,Zt,bt.width,bt.height,0,zt,St,bt.data)}}}else{if(J=y.mipmaps,Gt&&te){J.length>0&&_t++;let it=F(lt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,Zt,it.width,it.height)}for(let it=0;it<6;it++)if(K){Gt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,lt[it].width,lt[it].height,zt,St,lt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,lt[it].width,lt[it].height,0,zt,St,lt[it].data);for(let wt=0;wt<J.length;wt++){let Ht=J[wt].image[it].image;Gt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,0,0,Ht.width,Ht.height,zt,St,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,Zt,Ht.width,Ht.height,0,zt,St,Ht.data)}}else{Gt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,zt,St,lt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,zt,St,lt[it]);for(let wt=0;wt<J.length;wt++){let bt=J[wt];Gt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,0,0,zt,St,bt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,Zt,zt,St,bt.image[it])}}}m(y)&&g(s.TEXTURE_CUBE_MAP),W.__version=z.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function At(b,y,I,N,z,W){let et=r.convert(I.format,I.colorSpace),Q=r.convert(I.type),nt=M(I.internalFormat,et,Q,I.colorSpace),yt=n.get(y),K=n.get(I);if(K.__renderTarget=y,!yt.__hasExternalTextures){let lt=Math.max(1,y.width>>W),Pt=Math.max(1,y.height>>W);z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?e.texImage3D(z,W,nt,lt,Pt,y.depth,0,et,Q,null):e.texImage2D(z,W,nt,lt,Pt,0,et,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,b),Tt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,N,z,K.__webglTexture,0,dt(y)):(z===s.TEXTURE_2D||z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,N,z,K.__webglTexture,W),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(b,y,I){if(s.bindRenderbuffer(s.RENDERBUFFER,b),y.depthBuffer){let N=y.depthTexture,z=N&&N.isDepthTexture?N.type:null,W=_(y.stencilBuffer,z),et=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=dt(y);Tt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,W,y.width,y.height):I?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,W,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,W,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,b)}else{let N=y.textures;for(let z=0;z<N.length;z++){let W=N[z],et=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),nt=M(W.internalFormat,et,Q,W.colorSpace),yt=dt(y);I&&Tt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,nt,y.width,y.height):Tt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,nt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,nt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(b,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(y.depthTexture);N.__renderTarget=y,(!N.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let z=N.__webglTexture,W=dt(y);if(y.depthTexture.format===us)Tt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,z,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,z,0);else if(y.depthTexture.format===ys)Tt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,z,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Ot(b){let y=n.get(b),I=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){let N=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),N){let z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,N.removeEventListener("dispose",z)};N.addEventListener("dispose",z),y.__depthDisposeCallback=z}y.__boundDepthTexture=N}if(b.depthTexture&&!y.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");Ct(y.__webglFramebuffer,b)}else if(I){y.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[N]),y.__webglDepthbuffer[N]===void 0)y.__webglDepthbuffer[N]=s.createRenderbuffer(),ht(y.__webglDepthbuffer[N],b,!1);else{let z=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer[N];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,W)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),ht(y.__webglDepthbuffer,b,!1);else{let N=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,z),s.framebufferRenderbuffer(s.FRAMEBUFFER,N,s.RENDERBUFFER,z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(b,y,I){let N=n.get(b);y!==void 0&&At(N.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),I!==void 0&&Ot(b)}function Qt(b){let y=b.texture,I=n.get(b),N=n.get(y);b.addEventListener("dispose",C);let z=b.textures,W=b.isWebGLCubeRenderTarget===!0,et=z.length>1;if(et||(N.__webglTexture===void 0&&(N.__webglTexture=s.createTexture()),N.__version=y.version,a.memory.textures++),W){I.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer[Q]=[];for(let nt=0;nt<y.mipmaps.length;nt++)I.__webglFramebuffer[Q][nt]=s.createFramebuffer()}else I.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)I.__webglFramebuffer[Q]=s.createFramebuffer()}else I.__webglFramebuffer=s.createFramebuffer();if(et)for(let Q=0,nt=z.length;Q<nt;Q++){let yt=n.get(z[Q]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(b.samples>0&&Tt(b)===!1){I.__webglMultisampledFramebuffer=s.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let Q=0;Q<z.length;Q++){let nt=z[Q];I.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,I.__webglColorRenderbuffer[Q]);let yt=r.convert(nt.format,nt.colorSpace),K=r.convert(nt.type),lt=M(nt.internalFormat,yt,K,nt.colorSpace,b.isXRRenderTarget===!0),Pt=dt(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,lt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,I.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(I.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(I.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps&&y.mipmaps.length>0)for(let nt=0;nt<y.mipmaps.length;nt++)At(I.__webglFramebuffer[Q][nt],b,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else At(I.__webglFramebuffer[Q],b,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);m(y)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){for(let Q=0,nt=z.length;Q<nt;Q++){let yt=z[Q],K=n.get(yt);e.bindTexture(s.TEXTURE_2D,K.__webglTexture),Bt(s.TEXTURE_2D,yt),At(I.__webglFramebuffer,b,yt,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,0),m(yt)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Q=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,N.__webglTexture),Bt(Q,y),y.mipmaps&&y.mipmaps.length>0)for(let nt=0;nt<y.mipmaps.length;nt++)At(I.__webglFramebuffer[nt],b,y,s.COLOR_ATTACHMENT0,Q,nt);else At(I.__webglFramebuffer,b,y,s.COLOR_ATTACHMENT0,Q,0);m(y)&&g(Q),e.unbindTexture()}b.depthBuffer&&Ot(b)}function rt(b){let y=b.textures;for(let I=0,N=y.length;I<N;I++){let z=y[I];if(m(z)){let W=w(b),et=n.get(z).__webglTexture;e.bindTexture(W,et),g(W),e.unbindTexture()}}}let ut=[],D=[];function It(b){if(b.samples>0){if(Tt(b)===!1){let y=b.textures,I=b.width,N=b.height,z=s.COLOR_BUFFER_BIT,W=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=n.get(b),Q=y.length>1;if(Q)for(let nt=0;nt<y.length;nt++)e.bindFramebuffer(s.FRAMEBUFFER,et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let nt=0;nt<y.length;nt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(z|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(z|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,et.__webglColorRenderbuffer[nt]);let yt=n.get(y[nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,yt,0)}s.blitFramebuffer(0,0,I,N,0,0,I,N,z,s.NEAREST),l===!0&&(ut.length=0,D.length=0,ut.push(s.COLOR_ATTACHMENT0+nt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ut.push(W),D.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let nt=0;nt<y.length;nt++){e.bindFramebuffer(s.FRAMEBUFFER,et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,et.__webglColorRenderbuffer[nt]);let yt=n.get(y[nt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let y=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function dt(b){return Math.min(i.maxSamples,b.samples)}function Tt(b){let y=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function gt(b){let y=a.render.frame;h.get(b)!==y&&(h.set(b,y),b.update())}function H(b,y){let I=b.colorSpace,N=b.format,z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||I!==As&&I!==ri&&(ne.getTransfer(I)===le?(N!==$e||z!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),y}function F(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=at,this.setTextureCube=j,this.rebindTextures=Ut,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Tt}function zx(s,t){function e(n,i=ri){let r,a=ne.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ad)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ed)return s.BYTE;if(n===Td)return s.SHORT;if(n===sr)return s.UNSIGNED_SHORT;if(n===gc)return s.INT;if(n===Li)return s.UNSIGNED_INT;if(n===Tn)return s.FLOAT;if(n===_r)return s.HALF_FLOAT;if(n===Rd)return s.ALPHA;if(n===Cd)return s.RGB;if(n===$e)return s.RGBA;if(n===Id)return s.LUMINANCE;if(n===Pd)return s.LUMINANCE_ALPHA;if(n===us)return s.DEPTH_COMPONENT;if(n===ys)return s.DEPTH_STENCIL;if(n===yc)return s.RED;if(n===vc)return s.RED_INTEGER;if(n===Ld)return s.RG;if(n===bc)return s.RG_INTEGER;if(n===wc)return s.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===da)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===ll)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hl||n===dl||n===ul||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===vl||n===bl||n===wl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===Sl||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ua)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dd||n===Tl||n===Al||n===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var $l=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fe=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ox={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ox)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ze,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:Bx,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ot(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends $n{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,x=new Wl,m=e.getContextAttributes(),g=null,w=null,M=[],_=[],R=new st,T=null,C=new Be;C.viewport=new ce;let L=new Be;L.viewport=new ce;let S=[C,L],v=new $l,E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ct=M[$];return ct===void 0&&(ct=new er,M[$]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function($){let ct=M[$];return ct===void 0&&(ct=new er,M[$]=ct),ct.getGripSpace()},this.getHand=function($){let ct=M[$];return ct===void 0&&(ct=new er,M[$]=ct),ct.getHandSpace()};function k($){let ct=_.indexOf($.inputSource);if(ct===-1)return;let At=M[ct];At!==void 0&&(At.update($.inputSource,$.frame,c||a),At.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",q);for(let $=0;$<M.length;$++){let ct=_[$];ct!==null&&(_[$]=null,M[$].disconnect(ct))}E=null,U=null,x.reset(),t.setRenderTarget(g),p=null,u=null,d=null,i=null,w=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",B),i.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Wn(p.framebufferWidth,p.framebufferHeight,{format:$e,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,At=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?ys:us,At=m.stencil?_s:Li);let Ct={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Ct),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Wn(u.textureWidth,u.textureHeight,{format:$e,type:Gn,depthTexture:new Ea(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q($){for(let ct=0;ct<$.removed.length;ct++){let At=$.removed[ct],ht=_.indexOf(At);ht>=0&&(_[ht]=null,M[ht].disconnect(At))}for(let ct=0;ct<$.added.length;ct++){let At=$.added[ct],ht=_.indexOf(At);if(ht===-1){for(let Ot=0;Ot<M.length;Ot++)if(Ot>=_.length){_.push(At),ht=Ot;break}else if(_[Ot]===null){_[Ot]=At,ht=Ot;break}if(ht===-1)break}let Ct=M[ht];Ct&&Ct.connect(At)}}let X=new P,at=new P;function j($,ct,At){X.setFromMatrixPosition(ct.matrixWorld),at.setFromMatrixPosition(At.matrixWorld);let ht=X.distanceTo(at),Ct=ct.projectionMatrix.elements,Ot=At.projectionMatrix.elements,Ut=Ct[14]/(Ct[10]-1),Qt=Ct[14]/(Ct[10]+1),rt=(Ct[9]+1)/Ct[5],ut=(Ct[9]-1)/Ct[5],D=(Ct[8]-1)/Ct[0],It=(Ot[8]+1)/Ot[0],dt=Ut*D,Tt=Ut*It,gt=ht/(-D+It),H=gt*-D;if(ct.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(H),$.translateZ(gt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(ct.projectionMatrix),$.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let F=Ut+gt,b=Qt+gt,y=dt-H,I=Tt+(ht-H),N=rt*Qt/b*F,z=ut*Qt/b*F;$.projectionMatrix.makePerspective(y,I,N,z,F,b),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function mt($,ct){ct===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ct.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ct=$.near,At=$.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(At=x.depthFar)),v.near=L.near=C.near=ct,v.far=L.far=C.far=At,(E!==v.near||U!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,U=v.far),C.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,v.layers.mask=C.layers.mask|L.layers.mask;let ht=$.parent,Ct=v.cameras;mt(v,ht);for(let Ot=0;Ot<Ct.length;Ot++)mt(Ct[Ot],ht);Ct.length===2?j(v,C,L):v.projectionMatrix.copy(C.projectionMatrix),xt($,v,ht)};function xt($,ct,At){At===null?$.matrix.copy(ct.matrixWorld):($.matrix.copy(At.matrixWorld),$.matrix.invert(),$.matrix.multiply(ct.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ct.projectionMatrix),$.projectionMatrixInverse.copy(ct.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=rr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Et=null;function Bt($,ct){if(h=ct.getViewerPose(c||a),f=ct,h!==null){let At=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let ht=!1;At.length!==v.cameras.length&&(v.cameras.length=0,ht=!0);for(let Ot=0;Ot<At.length;Ot++){let Ut=At[Ot],Qt=null;if(p!==null)Qt=p.getViewport(Ut);else{let ut=d.getViewSubImage(u,Ut);Qt=ut.viewport,Ot===0&&(t.setRenderTargetTextures(w,ut.colorTexture,u.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(w))}let rt=S[Ot];rt===void 0&&(rt=new Be,rt.layers.enable(Ot),rt.viewport=new ce,S[Ot]=rt),rt.matrix.fromArray(Ut.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Ut.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Ot===0&&(v.matrix.copy(rt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ht===!0&&v.cameras.push(rt)}let Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Ot=d.getDepthInformation(At[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,i.renderState)}}for(let At=0;At<M.length;At++){let ht=_[At],Ct=M[At];ht!==null&&Ct!==void 0&&Ct.update(ht,ct,c||a)}Et&&Et($,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),f=null}let Kt=new Bd;Kt.setAnimationLoop(Bt),this.setAnimationLoop=function($){Et=$},this.dispose=function(){}}},Ti=new Rn,Vx=new he;function Gx(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Od(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,w,M,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,w,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===He&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===He&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),M=w.envMap,_=w.envMapRotation;M&&(m.envMap.value=M,Ti.copy(_),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(Ti)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,w){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===He&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $x(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let _=M.program;n.uniformBlockBinding(w,_)}function c(w,M){let _=i[w.id];_===void 0&&(f(w),_=h(w),i[w.id]=_,w.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(w,R);let T=t.render.frame;r[w.id]!==T&&(u(w),r[w.id]=T)}function h(w){let M=d();w.__bindingPointIndex=M;let _=s.createBuffer(),R=w.__size,T=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,R,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let M=i[w.id],_=w.uniforms,R=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,C=_.length;T<C;T++){let L=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,v=L.length;S<v;S++){let E=L[S];if(p(E,T,S,R)===!0){let U=E.__offset,k=Array.isArray(E.value)?E.value:[E.value],B=0;for(let q=0;q<k.length;q++){let X=k[q],at=x(X);typeof X=="number"||typeof X=="boolean"?(E.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,U+B,E.__data)):X.isMatrix3?(E.__data[0]=X.elements[0],E.__data[1]=X.elements[1],E.__data[2]=X.elements[2],E.__data[3]=0,E.__data[4]=X.elements[3],E.__data[5]=X.elements[4],E.__data[6]=X.elements[5],E.__data[7]=0,E.__data[8]=X.elements[6],E.__data[9]=X.elements[7],E.__data[10]=X.elements[8],E.__data[11]=0):(X.toArray(E.__data,B),B+=at.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(w,M,_,R){let T=w.value,C=M+"_"+_;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{let L=R[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return R[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function f(w){let M=w.uniforms,_=0,R=16;for(let C=0,L=M.length;C<L;C++){let S=Array.isArray(M[C])?M[C]:[M[C]];for(let v=0,E=S.length;v<E;v++){let U=S[v],k=Array.isArray(U.value)?U.value:[U.value];for(let B=0,q=k.length;B<q;B++){let X=k[B],at=x(X),j=_%R,mt=j%at.boundary,xt=j+mt;_+=mt,xt!==0&&R-xt<at.storage&&(_+=R-xt),U.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=at.storage}}}let T=_%R;return T>0&&(_+=R-T),w.__size=_,w.__cache={},this}function x(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let w in i)s.deleteBuffer(i[w]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}var Ta=class{constructor(t={}){let{canvas:e=Yf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this.toneMapping=li,this.toneMappingExposure=1;let _=this,R=!1,T=0,C=0,L=null,S=-1,v=null,E=new ce,U=new ce,k=null,B=new Vt(0),q=0,X=e.width,at=e.height,j=1,mt=null,xt=null,Et=new ce(0,0,X,at),Bt=new ce(0,0,X,at),Kt=!1,$=new ar,ct=!1,At=!1,ht=new he,Ct=new he,Ot=new P,Ut=new ce,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ut(){return L===null?j:1}let D=n;function It(A,V){return e.getContext(A,V)}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),D===null){let V="webgl2";if(D=It(V,A),D===null)throw It(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let dt,Tt,gt,H,F,b,y,I,N,z,W,et,Q,nt,yt,K,lt,Pt,zt,St,Zt,Gt,te,O;function _t(){dt=new ag(D),dt.init(),Gt=new zx(D,dt),Tt=new tg(D,dt,t,Gt),gt=new kx(D,dt),Tt.reverseDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),H=new cg(D),F=new wx,b=new Fx(D,dt,gt,F,Tt,Gt,H),y=new ng(_),I=new rg(_),N=new gp(D),te=new K0(D,N),z=new og(D,N,H,te),W=new dg(D,z,N,H),zt=new hg(D,Tt,b),K=new eg(F),et=new bx(_,y,I,dt,Tt,te,K),Q=new Gx(_,F),nt=new Sx,yt=new Ix(dt),Pt=new J0(_,y,I,gt,W,p,l),lt=new Dx(_,W,Tt),O=new $x(D,H,Tt,gt),St=new Q0(D,dt,H),Zt=new lg(D,dt,H),H.programs=et.programs,_.capabilities=Tt,_.extensions=dt,_.properties=F,_.renderLists=nt,_.shadowMap=lt,_.state=gt,_.info=H}_t();let J=new Xl(_,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(X,at,!1))},this.getSize=function(A){return A.set(X,at)},this.setSize=function(A,V,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,at=V,e.width=Math.floor(A*j),e.height=Math.floor(V*j),Y===!0&&(e.style.width=A+"px",e.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(X*j,at*j).floor()},this.setDrawingBufferSize=function(A,V,Y){X=A,at=V,j=Y,e.width=Math.floor(A*Y),e.height=Math.floor(V*Y),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,V,Y,Z){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,V,Y,Z),gt.viewport(E.copy(Et).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(Bt)},this.setScissor=function(A,V,Y,Z){A.isVector4?Bt.set(A.x,A.y,A.z,A.w):Bt.set(A,V,Y,Z),gt.scissor(U.copy(Bt).multiplyScalar(j).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(A){gt.setScissorTest(Kt=A)},this.setOpaqueSort=function(A){mt=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(A=!0,V=!0,Y=!0){let Z=0;if(A){let G=!1;if(L!==null){let ft=L.texture.format;G=ft===wc||ft===bc||ft===vc}if(G){let ft=L.texture.type,Mt=ft===Gn||ft===Li||ft===sr||ft===_s||ft===xc||ft===_c,Lt=Pt.getClearColor(),Dt=Pt.getClearAlpha(),$t=Lt.r,Xt=Lt.g,Nt=Lt.b;Mt?(f[0]=$t,f[1]=Xt,f[2]=Nt,f[3]=Dt,D.clearBufferuiv(D.COLOR,0,f)):(x[0]=$t,x[1]=Xt,x[2]=Nt,x[3]=Dt,D.clearBufferiv(D.COLOR,0,x))}else Z|=D.COLOR_BUFFER_BIT}V&&(Z|=D.DEPTH_BUFFER_BIT),Y&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),nt.dispose(),yt.dispose(),F.dispose(),y.dispose(),I.dispose(),W.dispose(),te.dispose(),O.dispose(),et.dispose(),J.dispose(),J.removeEventListener("sessionstart",nh),J.removeEventListener("sessionend",ih),vi.stop()};function it(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let A=H.autoReset,V=lt.enabled,Y=lt.autoUpdate,Z=lt.needsUpdate,G=lt.type;_t(),H.autoReset=A,lt.enabled=V,lt.autoUpdate=Y,lt.needsUpdate=Z,lt.type=G}function bt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ht(A){let V=A.target;V.removeEventListener("dispose",Ht),ee(V)}function ee(A){Te(A),F.remove(A)}function Te(A){let V=F.get(A).programs;V!==void 0&&(V.forEach(function(Y){et.releaseProgram(Y)}),A.isShaderMaterial&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,Y,Z,G,ft){V===null&&(V=Qt);let Mt=G.isMesh&&G.matrixWorld.determinant()<0,Lt=Gu(A,V,Y,Z,G);gt.setMaterial(Z,Mt);let Dt=Y.index,$t=1;if(Z.wireframe===!0){if(Dt=z.getWireframeAttribute(Y),Dt===void 0)return;$t=2}let Xt=Y.drawRange,Nt=Y.attributes.position,ie=Xt.start*$t,me=(Xt.start+Xt.count)*$t;ft!==null&&(ie=Math.max(ie,ft.start*$t),me=Math.min(me,(ft.start+ft.count)*$t)),Dt!==null?(ie=Math.max(ie,0),me=Math.min(me,Dt.count)):Nt!=null&&(ie=Math.max(ie,0),me=Math.min(me,Nt.count));let _e=me-ie;if(_e<0||_e===1/0)return;te.setup(G,Z,Lt,Y,Dt);let qe,re=St;if(Dt!==null&&(qe=N.get(Dt),re=Zt,re.setIndex(qe)),G.isMesh)Z.wireframe===!0?(gt.setLineWidth(Z.wireframeLinewidth*ut()),re.setMode(D.LINES)):re.setMode(D.TRIANGLES);else if(G.isLine){let Ft=Z.linewidth;Ft===void 0&&(Ft=1),gt.setLineWidth(Ft*ut()),G.isLineSegments?re.setMode(D.LINES):G.isLineLoop?re.setMode(D.LINE_LOOP):re.setMode(D.LINE_STRIP)}else G.isPoints?re.setMode(D.POINTS):G.isSprite&&re.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)re.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))re.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ft=G._multiDrawStarts,Nn=G._multiDrawCounts,ae=G._multiDrawCount,fn=Dt?N.get(Dt).bytesPerElement:1,Gi=F.get(Z).currentProgram.getUniforms();for(let Qe=0;Qe<ae;Qe++)Gi.setValue(D,"_gl_DrawID",Qe),re.render(Ft[Qe]/fn,Nn[Qe])}else if(G.isInstancedMesh)re.renderInstances(ie,_e,G.count);else if(Y.isInstancedBufferGeometry){let Ft=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Nn=Math.min(Y.instanceCount,Ft);re.renderInstances(ie,_e,Nn)}else re.render(ie,_e)};function jt(A,V,Y){A.transparent===!0&&A.side===Ae&&A.forceSinglePass===!1?(A.side=He,A.needsUpdate=!0,Ir(A,V,Y),A.side=hi,A.needsUpdate=!0,Ir(A,V,Y),A.side=Ae):Ir(A,V,Y)}this.compile=function(A,V,Y=null){Y===null&&(Y=A),g=yt.get(Y),g.init(V),M.push(g),Y.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),A!==Y&&A.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();let Z=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let Lt=ft[Mt];jt(Lt,Y,G),Z.add(Lt)}else jt(ft,Y,G),Z.add(ft)}),M.pop(),g=null,Z},this.compileAsync=function(A,V,Y=null){let Z=this.compile(A,V,Y);return new Promise(G=>{function ft(){if(Z.forEach(function(Mt){F.get(Mt).currentProgram.isReady()&&Z.delete(Mt)}),Z.size===0){G(A);return}setTimeout(ft,10)}dt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ke=null;function Dn(A){Ke&&Ke(A)}function nh(){vi.stop()}function ih(){vi.start()}let vi=new Bd;vi.setAnimationLoop(Dn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(A){Ke=A,J.setAnimationLoop(A),A===null?vi.stop():vi.start()},J.addEventListener("sessionstart",nh),J.addEventListener("sessionend",ih),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(V),V=J.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,V,L),g=yt.get(A,M.length),g.init(V),M.push(g),Ct.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),$.setFromProjectionMatrix(Ct),At=this.localClippingEnabled,ct=K.init(this.clippingPlanes,At),m=nt.get(A,w.length),m.init(),w.push(m),J.enabled===!0&&J.isPresenting===!0){let ft=_.xr.getDepthSensingMesh();ft!==null&&co(ft,V,-1/0,_.sortObjects)}co(A,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(mt,xt),rt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,rt&&Pt.addToRenderList(m,A),this.info.render.frame++,ct===!0&&K.beginShadows();let Y=g.state.shadowsArray;lt.render(Y,A,V),ct===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,G=m.transmissive;if(g.setupLights(),V.isArrayCamera){let ft=V.cameras;if(G.length>0)for(let Mt=0,Lt=ft.length;Mt<Lt;Mt++){let Dt=ft[Mt];rh(Z,G,A,Dt)}rt&&Pt.render(A);for(let Mt=0,Lt=ft.length;Mt<Lt;Mt++){let Dt=ft[Mt];sh(m,A,Dt,Dt.viewport)}}else G.length>0&&rh(Z,G,A,V),rt&&Pt.render(A),sh(m,A,V);L!==null&&(b.updateMultisampleRenderTarget(L),b.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(_,A,V),te.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(g=M[M.length-1],ct===!0&&K.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function co(A,V,Y,Z){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){Z&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ct);let Mt=W.update(A),Lt=A.material;Lt.visible&&m.push(A,Mt,Lt,Y,Ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){let Mt=W.update(A),Lt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ut.copy(Mt.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(Ct)),Array.isArray(Lt)){let Dt=Mt.groups;for(let $t=0,Xt=Dt.length;$t<Xt;$t++){let Nt=Dt[$t],ie=Lt[Nt.materialIndex];ie&&ie.visible&&m.push(A,Mt,ie,Y,Ut.z,Nt)}}else Lt.visible&&m.push(A,Mt,Lt,Y,Ut.z,null)}}let ft=A.children;for(let Mt=0,Lt=ft.length;Mt<Lt;Mt++)co(ft[Mt],V,Y,Z)}function sh(A,V,Y,Z){let G=A.opaque,ft=A.transmissive,Mt=A.transparent;g.setupLightsView(Y),ct===!0&&K.setGlobalState(_.clippingPlanes,Y),Z&&gt.viewport(E.copy(Z)),G.length>0&&Cr(G,V,Y),ft.length>0&&Cr(ft,V,Y),Mt.length>0&&Cr(Mt,V,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function rh(A,V,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Z.id]===void 0&&(g.state.transmissionRenderTarget[Z.id]=new Wn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?_r:Gn,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let ft=g.state.transmissionRenderTarget[Z.id],Mt=Z.viewport||E;ft.setSize(Mt.z,Mt.w);let Lt=_.getRenderTarget();_.setRenderTarget(ft),_.getClearColor(B),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),rt&&Pt.render(Y);let Dt=_.toneMapping;_.toneMapping=li;let $t=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),g.setupLightsView(Z),ct===!0&&K.setGlobalState(_.clippingPlanes,Z),Cr(A,Y,Z),b.updateMultisampleRenderTarget(ft),b.updateRenderTargetMipmap(ft),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Nt=0,ie=V.length;Nt<ie;Nt++){let me=V[Nt],_e=me.object,qe=me.geometry,re=me.material,Ft=me.group;if(re.side===Ae&&_e.layers.test(Z.layers)){let Nn=re.side;re.side=He,re.needsUpdate=!0,ah(_e,Y,Z,qe,re,Ft),re.side=Nn,re.needsUpdate=!0,Xt=!0}}Xt===!0&&(b.updateMultisampleRenderTarget(ft),b.updateRenderTargetMipmap(ft))}_.setRenderTarget(Lt),_.setClearColor(B,q),$t!==void 0&&(Z.viewport=$t),_.toneMapping=Dt}function Cr(A,V,Y){let Z=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ft=A.length;G<ft;G++){let Mt=A[G],Lt=Mt.object,Dt=Mt.geometry,$t=Z===null?Mt.material:Z,Xt=Mt.group;Lt.layers.test(Y.layers)&&ah(Lt,V,Y,Dt,$t,Xt)}}function ah(A,V,Y,Z,G,ft){A.onBeforeRender(_,V,Y,Z,G,ft),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(_,V,Y,Z,A,ft),G.transparent===!0&&G.side===Ae&&G.forceSinglePass===!1?(G.side=He,G.needsUpdate=!0,_.renderBufferDirect(Y,V,Z,G,A,ft),G.side=hi,G.needsUpdate=!0,_.renderBufferDirect(Y,V,Z,G,A,ft),G.side=Ae):_.renderBufferDirect(Y,V,Z,G,A,ft),A.onAfterRender(_,V,Y,Z,G,ft)}function Ir(A,V,Y){V.isScene!==!0&&(V=Qt);let Z=F.get(A),G=g.state.lights,ft=g.state.shadowsArray,Mt=G.state.version,Lt=et.getParameters(A,G.state,ft,V,Y),Dt=et.getProgramCacheKey(Lt),$t=Z.programs;Z.environment=A.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(A.isMeshStandardMaterial?I:y).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",Ht),$t=new Map,Z.programs=$t);let Xt=$t.get(Dt);if(Xt!==void 0){if(Z.currentProgram===Xt&&Z.lightsStateVersion===Mt)return lh(A,Lt),Xt}else Lt.uniforms=et.getUniforms(A),A.onBeforeCompile(Lt,_),Xt=et.acquireProgram(Lt,Dt),$t.set(Dt,Xt),Z.uniforms=Lt.uniforms;let Nt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=K.uniform),lh(A,Lt),Z.needsLights=Wu(A),Z.lightsStateVersion=Mt,Z.needsLights&&(Nt.ambientLightColor.value=G.state.ambient,Nt.lightProbe.value=G.state.probe,Nt.directionalLights.value=G.state.directional,Nt.directionalLightShadows.value=G.state.directionalShadow,Nt.spotLights.value=G.state.spot,Nt.spotLightShadows.value=G.state.spotShadow,Nt.rectAreaLights.value=G.state.rectArea,Nt.ltc_1.value=G.state.rectAreaLTC1,Nt.ltc_2.value=G.state.rectAreaLTC2,Nt.pointLights.value=G.state.point,Nt.pointLightShadows.value=G.state.pointShadow,Nt.hemisphereLights.value=G.state.hemi,Nt.directionalShadowMap.value=G.state.directionalShadowMap,Nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Nt.spotShadowMap.value=G.state.spotShadowMap,Nt.spotLightMatrix.value=G.state.spotLightMatrix,Nt.spotLightMap.value=G.state.spotLightMap,Nt.pointShadowMap.value=G.state.pointShadowMap,Nt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Xt,Z.uniformsList=null,Xt}function oh(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=ps.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function lh(A,V){let Y=F.get(A);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function Gu(A,V,Y,Z,G){V.isScene!==!0&&(V=Qt),b.resetTextureUnits();let ft=V.fog,Mt=Z.isMeshStandardMaterial?V.environment:null,Lt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:As,Dt=(Z.isMeshStandardMaterial?I:y).get(Z.envMap||Mt),$t=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Xt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Nt=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,me=!!Y.morphAttributes.color,_e=li;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(_e=_.toneMapping);let qe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,re=qe!==void 0?qe.length:0,Ft=F.get(Z),Nn=g.state.lights;if(ct===!0&&(At===!0||A!==v)){let rn=A===v&&Z.id===S;K.setState(Z,A,rn)}let ae=!1;Z.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Nn.state.version||Ft.outputColorSpace!==Lt||G.isBatchedMesh&&Ft.batching===!1||!G.isBatchedMesh&&Ft.batching===!0||G.isBatchedMesh&&Ft.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ft.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ft.instancing===!1||!G.isInstancedMesh&&Ft.instancing===!0||G.isSkinnedMesh&&Ft.skinning===!1||!G.isSkinnedMesh&&Ft.skinning===!0||G.isInstancedMesh&&Ft.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ft.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ft.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ft.instancingMorph===!1&&G.morphTexture!==null||Ft.envMap!==Dt||Z.fog===!0&&Ft.fog!==ft||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==K.numPlanes||Ft.numIntersection!==K.numIntersection)||Ft.vertexAlphas!==$t||Ft.vertexTangents!==Xt||Ft.morphTargets!==Nt||Ft.morphNormals!==ie||Ft.morphColors!==me||Ft.toneMapping!==_e||Ft.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Ft.__version=Z.version);let fn=Ft.currentProgram;ae===!0&&(fn=Ir(Z,V,G));let Gi=!1,Qe=!1,Os=!1,ye=fn.getUniforms(),Sn=Ft.uniforms;if(gt.useProgram(fn.program)&&(Gi=!0,Qe=!0,Os=!0),Z.id!==S&&(S=Z.id,Qe=!0),Gi||v!==A){gt.buffers.depth.getReversed()?(ht.copy(A.projectionMatrix),jf(ht),Jf(ht),ye.setValue(D,"projectionMatrix",ht)):ye.setValue(D,"projectionMatrix",A.projectionMatrix),ye.setValue(D,"viewMatrix",A.matrixWorldInverse);let Jn=ye.map.cameraPosition;Jn!==void 0&&Jn.setValue(D,Ot.setFromMatrixPosition(A.matrixWorld)),Tt.logarithmicDepthBuffer&&ye.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ye.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,Qe=!0,Os=!0)}if(G.isSkinnedMesh){ye.setOptional(D,G,"bindMatrix"),ye.setOptional(D,G,"bindMatrixInverse");let rn=G.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ye.setValue(D,"boneTexture",rn.boneTexture,b))}G.isBatchedMesh&&(ye.setOptional(D,G,"batchingTexture"),ye.setValue(D,"batchingTexture",G._matricesTexture,b),ye.setOptional(D,G,"batchingIdTexture"),ye.setValue(D,"batchingIdTexture",G._indirectTexture,b),ye.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&ye.setValue(D,"batchingColorTexture",G._colorsTexture,b));let Bs=Y.morphAttributes;if((Bs.position!==void 0||Bs.normal!==void 0||Bs.color!==void 0)&&zt.update(G,Y,fn),(Qe||Ft.receiveShadow!==G.receiveShadow)&&(Ft.receiveShadow=G.receiveShadow,ye.setValue(D,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Sn.envMap.value=Dt,Sn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(Sn.envMapIntensity.value=V.environmentIntensity),Qe&&(ye.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&$u(Sn,Os),ft&&Z.fog===!0&&Q.refreshFogUniforms(Sn,ft),Q.refreshMaterialUniforms(Sn,Z,j,at,g.state.transmissionRenderTarget[A.id]),ps.upload(D,oh(Ft),Sn,b)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ps.upload(D,oh(Ft),Sn,b),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ye.setValue(D,"center",G.center),ye.setValue(D,"modelViewMatrix",G.modelViewMatrix),ye.setValue(D,"normalMatrix",G.normalMatrix),ye.setValue(D,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let rn=Z.uniformsGroups;for(let Jn=0,Kn=rn.length;Jn<Kn;Jn++){let ch=rn[Jn];O.update(ch,fn),O.bind(ch,fn)}}return fn}function $u(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Wu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,V,Y){F.get(A.texture).__webglTexture=V,F.get(A.depthTexture).__webglTexture=Y;let Z=F.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,V){let Y=F.get(A);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,Y=0){L=A,T=V,C=Y;let Z=!0,G=null,ft=!1,Mt=!1;if(A){let Dt=F.get(A);if(Dt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(Dt.__webglFramebuffer===void 0)b.setupRenderTarget(A);else if(Dt.__hasExternalTextures)b.rebindTextures(A,F.get(A.texture).__webglTexture,F.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Nt=A.depthTexture;if(Dt.__boundDepthTexture!==Nt){if(Nt!==null&&F.has(Nt)&&(A.width!==Nt.image.width||A.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(A)}}let $t=A.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Mt=!0);let Xt=F.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xt[V])?G=Xt[V][Y]:G=Xt[V],ft=!0):A.samples>0&&b.useMultisampledRTT(A)===!1?G=F.get(A).__webglMultisampledFramebuffer:Array.isArray(Xt)?G=Xt[Y]:G=Xt,E.copy(A.viewport),U.copy(A.scissor),k=A.scissorTest}else E.copy(Et).multiplyScalar(j).floor(),U.copy(Bt).multiplyScalar(j).floor(),k=Kt;if(gt.bindFramebuffer(D.FRAMEBUFFER,G)&&Z&&gt.drawBuffers(A,G),gt.viewport(E),gt.scissor(U),gt.setScissorTest(k),ft){let Dt=F.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Dt.__webglTexture,Y)}else if(Mt){let Dt=F.get(A.texture),$t=V||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.__webglTexture,Y||0,$t)}S=-1},this.readRenderTargetPixels=function(A,V,Y,Z,G,ft,Mt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=F.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Lt=Lt[Mt]),Lt){gt.bindFramebuffer(D.FRAMEBUFFER,Lt);try{let Dt=A.texture,$t=Dt.format,Xt=Dt.type;if(!Tt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Z&&Y>=0&&Y<=A.height-G&&D.readPixels(V,Y,Z,G,Gt.convert($t),Gt.convert(Xt),ft)}finally{let Dt=L!==null?F.get(L).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(A,V,Y,Z,G,ft,Mt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=F.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Lt=Lt[Mt]),Lt){let Dt=A.texture,$t=Dt.format,Xt=Dt.type;if(!Tt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=A.width-Z&&Y>=0&&Y<=A.height-G){gt.bindFramebuffer(D.FRAMEBUFFER,Lt);let Nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Nt),D.bufferData(D.PIXEL_PACK_BUFFER,ft.byteLength,D.STREAM_READ),D.readPixels(V,Y,Z,G,Gt.convert($t),Gt.convert(Xt),0);let ie=L!==null?F.get(L).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,ie);let me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Zf(D,me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ft),D.deleteBuffer(Nt),D.deleteSync(me),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,Y=0){A.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1]);let Z=Math.pow(2,-Y),G=Math.floor(A.image.width*Z),ft=Math.floor(A.image.height*Z),Mt=V!==null?V.x:0,Lt=V!==null?V.y:0;b.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Mt,Lt,G,ft),gt.unbindTexture()},this.copyTextureToTexture=function(A,V,Y=null,Z=null,G=0){A.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],V=arguments[2],G=arguments[3]||0,Y=null);let ft,Mt,Lt,Dt,$t,Xt,Nt,ie,me,_e=A.isCompressedTexture?A.mipmaps[G]:A.image;Y!==null?(ft=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,Lt=Y.isBox3?Y.max.z-Y.min.z:1,Dt=Y.min.x,$t=Y.min.y,Xt=Y.isBox3?Y.min.z:0):(ft=_e.width,Mt=_e.height,Lt=_e.depth||1,Dt=0,$t=0,Xt=0),Z!==null?(Nt=Z.x,ie=Z.y,me=Z.z):(Nt=0,ie=0,me=0);let qe=Gt.convert(V.format),re=Gt.convert(V.type),Ft;V.isData3DTexture?(b.setTexture3D(V,0),Ft=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(b.setTexture2DArray(V,0),Ft=D.TEXTURE_2D_ARRAY):(b.setTexture2D(V,0),Ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let Nn=D.getParameter(D.UNPACK_ROW_LENGTH),ae=D.getParameter(D.UNPACK_IMAGE_HEIGHT),fn=D.getParameter(D.UNPACK_SKIP_PIXELS),Gi=D.getParameter(D.UNPACK_SKIP_ROWS),Qe=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_e.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_e.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Dt),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xt);let Os=A.isDataArrayTexture||A.isData3DTexture,ye=V.isDataArrayTexture||V.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Sn=F.get(A),Bs=F.get(V),rn=F.get(Sn.__renderTarget),Jn=F.get(Bs.__renderTarget);gt.bindFramebuffer(D.READ_FRAMEBUFFER,rn.__webglFramebuffer),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Kn=0;Kn<Lt;Kn++)Os&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,F.get(A).__webglTexture,G,Xt+Kn),A.isDepthTexture?(ye&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,F.get(V).__webglTexture,G,me+Kn),D.blitFramebuffer(Dt,$t,ft,Mt,Nt,ie,ft,Mt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ye?D.copyTexSubImage3D(Ft,G,Nt,ie,me+Kn,Dt,$t,ft,Mt):D.copyTexSubImage2D(Ft,G,Nt,ie,me+Kn,Dt,$t,ft,Mt);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ye?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ft,G,Nt,ie,me,ft,Mt,Lt,qe,re,_e.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,G,Nt,ie,me,ft,Mt,Lt,qe,_e.data):D.texSubImage3D(Ft,G,Nt,ie,me,ft,Mt,Lt,qe,re,_e):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,G,Nt,ie,ft,Mt,qe,re,_e.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,G,Nt,ie,_e.width,_e.height,qe,_e.data):D.texSubImage2D(D.TEXTURE_2D,G,Nt,ie,ft,Mt,qe,re,_e);D.pixelStorei(D.UNPACK_ROW_LENGTH,Nn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ae),D.pixelStorei(D.UNPACK_SKIP_PIXELS,fn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Qe),G===0&&V.generateMipmaps&&D.generateMipmap(Ft),gt.unbindTexture()},this.copyTextureToTexture3D=function(A,V,Y=null,Z=null,G=0){return A.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],V=arguments[3],G=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,V,Y,Z,G)},this.initRenderTarget=function(A){F.get(A).__webglFramebuffer===void 0&&b.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?b.setTextureCube(A,0):A.isData3DTexture?b.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?b.setTexture2DArray(A,0):b.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,gt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}},Aa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ms=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Il,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ve=new P,or=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},In=class extends qn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ss,Ws=new P,rs=new P,as=new P,os=new st,Xs=new st,Wd=new he,Kr=new P,qs=new P,Qr=new P,cd=new st,Oo=new st,hd=new st,Yn=class extends Re{constructor(t=new In){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ra(e,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new or(n,3,0,!1)),ss.setAttribute("uv",new or(n,2,3,!1))}this.geometry=ss,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),Wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;ta(Kr.set(-.5,-.5,0),as,a,rs,i,r),ta(qs.set(.5,-.5,0),as,a,rs,i,r),ta(Qr.set(.5,.5,0),as,a,rs,i,r),cd.set(0,0),Oo.set(1,0),hd.set(1,1);let o=t.ray.intersectTriangle(Kr,qs,Qr,!1,Ws);if(o===null&&(ta(qs.set(-.5,.5,0),as,a,rs,i,r),Oo.set(0,1),o=t.ray.intersectTriangle(Kr,Qr,qs,!1,Ws),o===null))return;let l=t.ray.origin.distanceTo(Ws);l<t.near||l>t.far||e.push({distance:l,point:Ws.clone(),uv:ai.getInterpolation(Ws,Kr,qs,Qr,cd,Oo,hd,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ta(s,t,e,n,i,r){os.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Xs.x=r*os.x-i*os.y,Xs.y=i*os.x+r*os.y):Xs.copy(os),s.copy(t),s.x+=Xs.x,s.y+=Xs.y,s.applyMatrix4(Wd)}var Di=class extends Ze{constructor(t=null,e=1,n=1,i,r,a,o,l,c=nn,h=nn,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new he,dd=new he,ea=[],ud=new Xn,Wx=new he,Ys=new ot,Zs=new di,Ca=class extends ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),ud.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Zs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ls),dd.multiplyMatrices(n,ls),Ys.matrixWorld=dd,Ys.raycast(t,ea);for(let a=0,o=ea.length;a<o;a++){let l=ea[a];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(i*this.count),i,this.count,yc,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var cr=class extends qn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fd=new he,ql=new vs,na=new di,ia=new P,Ia=class extends Re{constructor(t=new we,e=new cr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;fd.copy(i).invert(),ql.copy(t.ray).applyMatrix4(fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=u,x=p;f<x;f++){let m=c.getX(f);ia.fromBufferAttribute(d,m),pd(ia,m,l,i,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=u,x=p;f<x;f++)ia.fromBufferAttribute(d,f),pd(ia,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pd(s,t,e,n,i,r,a){let o=ql.distanceSqToPoint(s);if(o<e){let l=new P;ql.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var De=class extends Ze{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,p=(a-h)/u;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new st:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,i=[],r=[],a=[],o=new P,l=new he;for(let p=0;p<=t;p++){let f=p/t;i[p]=this.getTangentAt(f,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ue(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Ue(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},hr=class extends ln{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yl=class extends hr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ec(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,i(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var sa=new P,Bo=new Ec,Ho=new Ec,Vo=new Ec,ui=class extends ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(sa.subVectors(i[0],i[1]).add(i[0]),c=sa);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(sa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),Bo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,f,x,m),Ho.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,f,x,m),Vo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ho.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Vo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Bo.calc(l),Ho.calc(l),Vo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function md(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Xx(s,t){let e=1-s;return e*e*t}function qx(s,t){return 2*(1-s)*s*t}function Yx(s,t){return s*s*t}function nr(s,t,e,n){return Xx(s,t)+qx(s,e)+Yx(s,n)}function Zx(s,t){let e=1-s;return e*e*e*t}function jx(s,t){let e=1-s;return 3*e*e*s*t}function Jx(s,t){return 3*(1-s)*s*s*t}function Kx(s,t){return s*s*s*t}function ir(s,t,e,n,i){return Zx(s,t)+jx(s,e)+Jx(s,n)+Kx(s,i)}var Pa=class extends ln{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ir(t,i.x,r.x,a.x,o.x),ir(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zl=class extends ln{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ir(t,i.x,r.x,a.x,o.x),ir(t,i.y,r.y,a.y,o.y),ir(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends ln{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends ln{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends ln{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(nr(t,i.x,r.x,a.x),nr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ss=class extends ln{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(nr(t,i.x,r.x,a.x),nr(t,i.y,r.y,a.y),nr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(md(o,l.x,c.x,h.x,d.x),md(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:ui,CubicBezierCurve:Pa,CubicBezierCurve3:Zl,EllipseCurve:hr,LineCurve:La,LineCurve3:jl,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Ss,SplineCurve:Na}),Jl=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ka[i.type]().fromJSON(i))}return this}},Ua=class extends Jl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new La(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Da(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Pa(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new hr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Fa=class s extends we{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fe=class s extends we{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],p=[],f=0,x=[],m=n/2,g=0;w(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(p,2));function w(){let _=new P,R=new P,T=0,C=(e-t)/n;for(let L=0;L<=r;L++){let S=[],v=L/r,E=v*(e-t)+t;for(let U=0;U<=i;U++){let k=U/i,B=k*l+o,q=Math.sin(B),X=Math.cos(B);R.x=E*q,R.y=-v*n+m,R.z=E*X,d.push(R.x,R.y,R.z),_.set(q,C,X).normalize(),u.push(_.x,_.y,_.z),p.push(k,1-v),S.push(f++)}x.push(S)}for(let L=0;L<i;L++)for(let S=0;S<r;S++){let v=x[S][L],E=x[S+1][L],U=x[S+1][L+1],k=x[S][L+1];(t>0||S!==0)&&(h.push(v,E,k),T+=3),(e>0||S!==r-1)&&(h.push(E,U,k),T+=3)}c.addGroup(g,T,0),g+=T}function M(_){let R=f,T=new st,C=new P,L=0,S=_===!0?t:e,v=_===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,m*v,0),u.push(0,v,0),p.push(.5,.5),f++;let E=f;for(let U=0;U<=i;U++){let B=U/i*l+o,q=Math.cos(B),X=Math.sin(B);C.x=S*X,C.y=m*v,C.z=S*q,d.push(C.x,C.y,C.z),u.push(0,v,0),T.x=q*.5+.5,T.y=X*.5*v+.5,p.push(T.x,T.y),f++}for(let U=0;U<i;U++){let k=R+U,B=E+U;_===!0?h.push(B,B+1,k):h.push(B+1,B,k),L+=3}c.addGroup(g,L,_===!0?1:2),g+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dr=class s extends Fe{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kl=class s extends we{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let M=new P,_=new P,R=new P;for(let T=0;T<e.length;T+=3)p(e[T+0],M),p(e[T+1],_),p(e[T+2],R),l(M,_,R,w)}function l(w,M,_,R){let T=R+1,C=[];for(let L=0;L<=T;L++){C[L]=[];let S=w.clone().lerp(_,L/T),v=M.clone().lerp(_,L/T),E=T-L;for(let U=0;U<=E;U++)U===0&&L===T?C[L][U]=S:C[L][U]=S.clone().lerp(v,U/E)}for(let L=0;L<T;L++)for(let S=0;S<2*(T-L)-1;S++){let v=Math.floor(S/2);S%2===0?(u(C[L][v+1]),u(C[L+1][v]),u(C[L][v])):(u(C[L][v+1]),u(C[L+1][v+1]),u(C[L+1][v]))}}function c(w){let M=new P;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(w),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let w=new P;for(let M=0;M<r.length;M+=3){w.x=r[M+0],w.y=r[M+1],w.z=r[M+2];let _=m(w)/2/Math.PI+.5,R=g(w)/Math.PI+.5;a.push(_,1-R)}f(),d()}function d(){for(let w=0;w<a.length;w+=6){let M=a[w+0],_=a[w+2],R=a[w+4],T=Math.max(M,_,R),C=Math.min(M,_,R);T>.9&&C<.1&&(M<.2&&(a[w+0]+=1),_<.2&&(a[w+2]+=1),R<.2&&(a[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function p(w,M){let _=w*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function f(){let w=new P,M=new P,_=new P,R=new P,T=new st,C=new st,L=new st;for(let S=0,v=0;S<r.length;S+=9,v+=6){w.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(a[v+0],a[v+1]),C.set(a[v+2],a[v+3]),L.set(a[v+4],a[v+5]),R.copy(w).add(M).add(_).divideScalar(3);let E=m(R);x(T,v+0,w,E),x(C,v+2,M,E),x(L,v+4,_,E)}}function x(w,M,_,R){R<0&&w.x===1&&(a[M]=w.x-1),_.x===0&&_.z===0&&(a[M]=R/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var cn=class extends Ua{constructor(t){super(t),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ua().fromJSON(i))}return this}},Qx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Xd(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,p;if(n&&(r=s_(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let f=e;f<i;f+=e)d=s[f],u=s[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return ur(r,a,e,o,l,p,0),a}};function Xd(s,t,e,n,i){let r,a;if(i===m_(s,t,e,n)>0)for(r=t;r<e;r+=n)a=gd(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=gd(r,s[r],s[r+1],a);return a&&Xa(a,a.next)&&(pr(a),a=a.next),a}function Ni(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Xa(e,e.next)||Se(e.prev,e,e.next)===0)){if(pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ur(s,t,e,n,i,r,a){if(!s)return;!a&&r&&c_(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?e_(s,n,i,r):t_(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),pr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=n_(Ni(s),t,e),ur(s,t,e,n,i,r,2)):a===2&&i_(s,t,e,n,i,r):ur(Ni(s),t,e,n,i,r,1);break}}}function t_(s){let t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=i>r?i>a?i:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&hs(i,o,r,l,a,c,f.x,f.y)&&Se(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function e_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Se(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,g=Ql(p,f,t,e,n),w=Ql(x,m,t,e,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=w;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=m&&M!==i&&M!==a&&hs(o,h,l,d,c,u,M.x,M.y)&&Se(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&hs(o,h,l,d,c,u,_.x,_.y)&&Se(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=m&&M!==i&&M!==a&&hs(o,h,l,d,c,u,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=w;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&hs(o,h,l,d,c,u,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function n_(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Xa(i,r)&&qd(i,n,n.next,r)&&fr(i,r)&&fr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),pr(n),pr(n.next),n=s=r),n=n.next}while(n!==s);return Ni(n)}function i_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&u_(a,o)){let l=Yd(a,o);a=Ni(a,a.next),l=Ni(l,l.next),ur(a,t,e,n,i,r,0),ur(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function s_(s,t,e,n){let i=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Xd(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(d_(c));for(i.sort(r_),r=0;r<i.length;r++)e=a_(i[r],e);return e}function r_(s,t){return s.x-t.x}function a_(s,t){let e=o_(s,t);if(!e)return t;let n=Yd(e,s);return Ni(n,n.next),Ni(e,e.next)}function o_(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,l=i.x,c=i.y,h=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&hs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),fr(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&l_(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function l_(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function c_(s,t,e,n){let i=s;do i.z===0&&(i.z=Ql(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,h_(i)}function h_(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Ql(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function d_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function hs(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function u_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!f_(s,t)&&(fr(s,t)&&fr(t,s)&&p_(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||Xa(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Xa(s,t){return s.x===t.x&&s.y===t.y}function qd(s,t,e,n){let i=aa(Se(s,t,e)),r=aa(Se(s,t,n)),a=aa(Se(e,n,s)),o=aa(Se(e,n,t));return!!(i!==r&&a!==o||i===0&&ra(s,e,t)||r===0&&ra(s,n,t)||a===0&&ra(e,s,n)||o===0&&ra(e,t,n))}function ra(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function aa(s){return s>0?1:s<0?-1:0}function f_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&qd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function fr(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function p_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Yd(s,t){let e=new tc(s.i,s.x,s.y),n=new tc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gd(s,t,e,n){let i=new tc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function pr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function m_(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ci=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];xd(t),_d(n,t);let a=t.length;e.forEach(xd);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,_d(n,e[l]);let o=Qx.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function xd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function _d(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var fi=class s extends we{constructor(t=new cn([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Jt(i,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:g_,M,_=!1,R,T,C,L;g&&(M=g.getSpacedPoints(h),_=!0,u=!1,R=g.computeFrenetFrames(h,!1),T=new P,C=new P,L=new P),u||(m=0,p=0,f=0,x=0);let S=o.extractPoints(c),v=S.shape,E=S.holes;if(!ci.isClockWise(v)){v=v.reverse();for(let rt=0,ut=E.length;rt<ut;rt++){let D=E[rt];ci.isClockWise(D)&&(E[rt]=D.reverse())}}let k=ci.triangulateShape(v,E),B=v;for(let rt=0,ut=E.length;rt<ut;rt++){let D=E[rt];v=v.concat(D)}function q(rt,ut,D){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(ut,D)}let X=v.length,at=k.length;function j(rt,ut,D){let It,dt,Tt,gt=rt.x-ut.x,H=rt.y-ut.y,F=D.x-rt.x,b=D.y-rt.y,y=gt*gt+H*H,I=gt*b-H*F;if(Math.abs(I)>Number.EPSILON){let N=Math.sqrt(y),z=Math.sqrt(F*F+b*b),W=ut.x-H/N,et=ut.y+gt/N,Q=D.x-b/z,nt=D.y+F/z,yt=((Q-W)*b-(nt-et)*F)/(gt*b-H*F);It=W+gt*yt-rt.x,dt=et+H*yt-rt.y;let K=It*It+dt*dt;if(K<=2)return new st(It,dt);Tt=Math.sqrt(K/2)}else{let N=!1;gt>Number.EPSILON?F>Number.EPSILON&&(N=!0):gt<-Number.EPSILON?F<-Number.EPSILON&&(N=!0):Math.sign(H)===Math.sign(b)&&(N=!0),N?(It=-H,dt=gt,Tt=Math.sqrt(y)):(It=gt,dt=H,Tt=Math.sqrt(y/2))}return new st(It/Tt,dt/Tt)}let mt=[];for(let rt=0,ut=B.length,D=ut-1,It=rt+1;rt<ut;rt++,D++,It++)D===ut&&(D=0),It===ut&&(It=0),mt[rt]=j(B[rt],B[D],B[It]);let xt=[],Et,Bt=mt.concat();for(let rt=0,ut=E.length;rt<ut;rt++){let D=E[rt];Et=[];for(let It=0,dt=D.length,Tt=dt-1,gt=It+1;It<dt;It++,Tt++,gt++)Tt===dt&&(Tt=0),gt===dt&&(gt=0),Et[It]=j(D[It],D[Tt],D[gt]);xt.push(Et),Bt=Bt.concat(Et)}for(let rt=0;rt<m;rt++){let ut=rt/m,D=p*Math.cos(ut*Math.PI/2),It=f*Math.sin(ut*Math.PI/2)+x;for(let dt=0,Tt=B.length;dt<Tt;dt++){let gt=q(B[dt],mt[dt],It);ht(gt.x,gt.y,-D)}for(let dt=0,Tt=E.length;dt<Tt;dt++){let gt=E[dt];Et=xt[dt];for(let H=0,F=gt.length;H<F;H++){let b=q(gt[H],Et[H],It);ht(b.x,b.y,-D)}}}let Kt=f+x;for(let rt=0;rt<X;rt++){let ut=u?q(v[rt],Bt[rt],Kt):v[rt];_?(C.copy(R.normals[0]).multiplyScalar(ut.x),T.copy(R.binormals[0]).multiplyScalar(ut.y),L.copy(M[0]).add(C).add(T),ht(L.x,L.y,L.z)):ht(ut.x,ut.y,0)}for(let rt=1;rt<=h;rt++)for(let ut=0;ut<X;ut++){let D=u?q(v[ut],Bt[ut],Kt):v[ut];_?(C.copy(R.normals[rt]).multiplyScalar(D.x),T.copy(R.binormals[rt]).multiplyScalar(D.y),L.copy(M[rt]).add(C).add(T),ht(L.x,L.y,L.z)):ht(D.x,D.y,d/h*rt)}for(let rt=m-1;rt>=0;rt--){let ut=rt/m,D=p*Math.cos(ut*Math.PI/2),It=f*Math.sin(ut*Math.PI/2)+x;for(let dt=0,Tt=B.length;dt<Tt;dt++){let gt=q(B[dt],mt[dt],It);ht(gt.x,gt.y,d+D)}for(let dt=0,Tt=E.length;dt<Tt;dt++){let gt=E[dt];Et=xt[dt];for(let H=0,F=gt.length;H<F;H++){let b=q(gt[H],Et[H],It);_?ht(b.x,b.y+M[h-1].y,M[h-1].x+D):ht(b.x,b.y,d+D)}}}$(),ct();function $(){let rt=i.length/3;if(u){let ut=0,D=X*ut;for(let It=0;It<at;It++){let dt=k[It];Ct(dt[2]+D,dt[1]+D,dt[0]+D)}ut=h+m*2,D=X*ut;for(let It=0;It<at;It++){let dt=k[It];Ct(dt[0]+D,dt[1]+D,dt[2]+D)}}else{for(let ut=0;ut<at;ut++){let D=k[ut];Ct(D[2],D[1],D[0])}for(let ut=0;ut<at;ut++){let D=k[ut];Ct(D[0]+X*h,D[1]+X*h,D[2]+X*h)}}n.addGroup(rt,i.length/3-rt,0)}function ct(){let rt=i.length/3,ut=0;At(B,ut),ut+=B.length;for(let D=0,It=E.length;D<It;D++){let dt=E[D];At(dt,ut),ut+=dt.length}n.addGroup(rt,i.length/3-rt,1)}function At(rt,ut){let D=rt.length;for(;--D>=0;){let It=D,dt=D-1;dt<0&&(dt=rt.length-1);for(let Tt=0,gt=h+m*2;Tt<gt;Tt++){let H=X*Tt,F=X*(Tt+1),b=ut+It+H,y=ut+dt+H,I=ut+dt+F,N=ut+It+F;Ot(b,y,I,N)}}}function ht(rt,ut,D){l.push(rt),l.push(ut),l.push(D)}function Ct(rt,ut,D){Ut(rt),Ut(ut),Ut(D);let It=i.length/3,dt=w.generateTopUV(n,i,It-3,It-2,It-1);Qt(dt[0]),Qt(dt[1]),Qt(dt[2])}function Ot(rt,ut,D,It){Ut(rt),Ut(ut),Ut(It),Ut(ut),Ut(D),Ut(It);let dt=i.length/3,Tt=w.generateSideWallUV(n,i,dt-6,dt-3,dt-2,dt-1);Qt(Tt[0]),Qt(Tt[1]),Qt(Tt[3]),Qt(Tt[1]),Qt(Tt[2]),Qt(Tt[3])}function Ut(rt){i.push(l[rt*3+0]),i.push(l[rt*3+1]),i.push(l[rt*3+2])}function Qt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return x_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ka[i.type]().fromJSON(i)),new s(n,t.options)}},g_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],p=t[i*3+1],f=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-d),new st(u,1-f),new st(x,1-g)]:[new st(o,1-l),new st(h,1-d),new st(p,1-f),new st(m,1-g)]}};function x_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Es=class s extends Kl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var mr=class s extends we{constructor(t=new cn([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Jt(i,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(a,2));function c(h){let d=i.length/3,u=h.extractPoints(e),p=u.shape,f=u.holes;ci.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let w=f[m];ci.isClockWise(w)===!0&&(f[m]=w.reverse())}let x=ci.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let w=f[m];p=p.concat(w)}for(let m=0,g=p.length;m<g;m++){let w=p[m];i.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let m=0,g=x.length;m<g;m++){let w=x[m],M=w[0]+d,_=w[1]+d,R=w[2]+d;n.push(M,_,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return __(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function __(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Pn=class s extends we{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let w=[],M=g/n,_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let T=R/e;d.x=-t*Math.cos(i+T*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(i+T*r)*Math.sin(a+M*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(T+_,1-M),w.push(c++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let M=h[g][w+1],_=h[g][w],R=h[g+1][w],T=h[g+1][w+1];(g!==0||a>0)&&p.push(M,_,T),(g!==n-1||l<Math.PI)&&p.push(_,R,T)}this.setIndex(p),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ki=class s extends we{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new P,d=new P,u=new P;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let x=f/i*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let x=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,g=(i+1)*(p-1)+f,w=(i+1)*p+f;a.push(x,m,w),a.push(m,g,w)}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zn=class s extends we{constructor(t=new Ss(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new st,h=new P,d=[],u=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(p,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),w(),g()}function m(M){h=t.getPointAt(M/e,h);let _=a.normals[M],R=a.binormals[M];for(let T=0;T<=i;T++){let C=T/i*Math.PI*2,L=Math.sin(C),S=-Math.cos(C);l.x=S*_.x+L*R.x,l.y=S*_.y+L*R.y,l.z=S*_.z+L*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=i;_++){let R=(i+1)*(M-1)+(_-1),T=(i+1)*M+(_-1),C=(i+1)*M+_,L=(i+1)*(M-1)+_;f.push(R,T,L),f.push(T,C,L)}}function w(){for(let M=0;M<=e;M++)for(let _=0;_<=i;_++)c.x=M/e,c.y=_/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wt=class extends qn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nd,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function oa(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function y_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ts=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends Ts{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ph:r=t,o=2*e-n;break;case mh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:a=t,l=2*n-e;break;case mh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),x=f*f,m=x*f,g=-u*m+2*u*x-u*f,w=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*f+1,M=(-1-p)*m+(1.5+p)*x+.5*f,_=p*m-p*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+w*a[c+R]+M*a[l+R]+_*a[d+R];return r}},nc=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ic=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},yn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oa(e,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oa(t.times,Array),values:oa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case Cl:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return uo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&y_(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let f=0;f!==n;++f){let x=e[d+f];if(x!==e[u+f]||x!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Cl;var Ui=class extends yn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=pa;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends yn{};sc.prototype.ValueTypeName="color";var rc=class extends yn{};rc.prototype.ValueTypeName="number";var ac=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},za=class extends yn{InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends yn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=pa;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends yn{};oc.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},v_=new lc,cc=class{constructor(t){this.manager=t!==void 0?t:v_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Oa=class extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Go=new he,yd=new P,vd=new P,Ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(yd),vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vd),e.updateMatrixWorld(),Go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bd=new he,js=new P,$o=new P,hc=class extends Ba{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),js.setFromMatrixPosition(t.matrixWorld),n.position.copy(js),$o.copy(n.position),$o.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($o),n.updateMatrixWorld(),i.makeTranslation(-js.x,-js.y,-js.z),bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd)}},hn=class extends gr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},dc=class extends Ba{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ha=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new dc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Tc="\\[\\]\\.:\\/",b_=new RegExp("["+Tc+"]","g"),Ac="[^"+Tc+"]",w_="[^"+Tc.replace("\\.","")+"]",M_=/((?:WC+[\/:])*)/.source.replace("WC",Ac),S_=/(WCOD+)?/.source.replace("WCOD",w_),E_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),T_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),A_=new RegExp("^"+M_+S_+E_+T_+"$"),R_=["material","materials","bones","map"],uc=class{constructor(t,e,n){let i=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(b_,"")}static parseTrackName(t){let e=A_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);R_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=uc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);var xr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Va=class extends $n{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);var Zd={type:"change"},Cc={type:"start"},Jd={type:"end"},qa=new vs,jd=new xn,C_=Math.cos(70*Ud.DEG2RAD),Ne=new P,je=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rc=1e-6,Ya=class extends Va{constructor(t,e=null){super(t,e),this.state=de.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zi.ROTATE,MIDDLE:zi.DOLLY,RIGHT:zi.PAN},this.touches={ONE:Oi.ROTATE,TWO:Oi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new sn,this._lastTargetPosition=new P,this._quat=new sn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xr,this._sphericalDelta=new xr,this._scale=1,this._panOffset=new P,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new P,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=P_.bind(this),this._onPointerDown=I_.bind(this),this._onPointerUp=L_.bind(this),this._onContextMenu=O_.bind(this),this._onMouseWheel=k_.bind(this),this._onKeyDown=U_.bind(this),this._onTouchStart=F_.bind(this),this._onTouchMove=z_.bind(this),this._onMouseDown=D_.bind(this),this._onMouseMove=N_.bind(this),this._interceptControlDown=B_.bind(this),this._interceptControlUp=H_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zd),this.update(),this.state=de.NONE}update(t=null){let e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=je:n>Math.PI&&(n-=je),i<-Math.PI?i+=je:i>Math.PI&&(i-=je),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ne.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(qa.origin.copy(this.object.position),qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qa.direction))<C_?this.object.lookAt(this.target):(jd.setFromNormalAndCoplanarPoint(this.object.up,this.target),qa.intersectPlane(jd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rc||this._lastTargetPosition.distanceToSquared(this.target)>Rc?(this.dispatchEvent(Zd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?je/60*this.autoRotateSpeed*t:je/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Ne.copy(i).sub(this.target);let r=Ne.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(je*this._rotateDelta.x/e.clientHeight),this._rotateUp(je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(je*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-je*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(je*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-je*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(je*this._rotateDelta.x/e.clientHeight),this._rotateUp(je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new st,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function I_(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function P_(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function L_(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jd),this.state=de.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function D_(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=de.DOLLY;break;case zi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=de.ROTATE}break;case zi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Cc)}function N_(s){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function k_(s){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(s.preventDefault(),this.dispatchEvent(Cc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Jd))}function U_(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function F_(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Oi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=de.TOUCH_ROTATE;break;case Oi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case Oi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=de.TOUCH_DOLLY_PAN;break;case Oi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Cc)}function z_(s){switch(this._trackPointer(s),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=de.NONE}}function O_(s){this.enabled!==!1&&s.preventDefault()}function B_(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function H_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Za=class extends Ms{constructor(){super();let t=new ge;t.deleteAttribute("uv");let e=new Wt({side:He}),n=new Wt,i=new hn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ot(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ot(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ot(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new ot(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ot(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ot(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new ot(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new ot(t,Is(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new ot(t,Is(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let f=new ot(t,Is(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let x=new ot(t,Is(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new ot(t,Is(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new ot(t,Is(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Is(s){let t=new on;return t.color.setScalar(s),t}var yr=new P;function dn(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;yr.copy(t),yr[n]=0,yr.normalize();let c=.5*a/(a+o),h=1-yr.angleTo(s)/l;return Math.sign(yr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var pi=class extends ge{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,f=new P,x=.5/i;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:f.set(1,0,0),u[g+0]=dn(f,l,"z","y",r,n),u[g+1]=1-dn(f,l,"y","z",r,e);break;case 1:f.set(-1,0,0),u[g+0]=1-dn(f,l,"z","y",r,n),u[g+1]=1-dn(f,l,"y","z",r,e);break;case 2:f.set(0,1,0),u[g+0]=1-dn(f,l,"x","z",r,t),u[g+1]=dn(f,l,"z","x",r,n);break;case 3:f.set(0,-1,0),u[g+0]=1-dn(f,l,"x","z",r,t),u[g+1]=1-dn(f,l,"z","x",r,n);break;case 4:f.set(0,0,1),u[g+0]=1-dn(f,l,"x","y",r,t),u[g+1]=1-dn(f,l,"y","x",r,e);break;case 5:f.set(0,0,-1),u[g+0]=dn(f,l,"x","y",r,t),u[g+1]=1-dn(f,l,"y","x",r,e);break}}};var ve=(s,t={})=>new Wt(Object.assign({color:s,roughness:.8},t));function Qd(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}function Kd(s,t){let e=document.createElement("canvas");e.width=256,e.height=256;let n=e.getContext("2d"),i=Qd(21);for(let a=0;a<8;a++){let o=.9+i()*.18;n.fillStyle=`rgb(${205*o|0},${160*o|0},${112*o|0})`,n.fillRect(0,a*32,256,32);for(let l=0;l<6;l++){n.strokeStyle=`rgba(120,78,40,${.05+i()*.08})`,n.beginPath();let c=a*32+i()*32;n.moveTo(0,c),n.bezierCurveTo(80,c+3,170,c-3,256,c+1),n.stroke()}n.fillStyle="rgba(80,50,25,.45)",n.fillRect(0,a*32,256,1.5),n.fillRect(i()*256|0,a*32,1.5,32)}let r=new De(e);return r.colorSpace=ue,r.wrapS=r.wrapT=We,r.repeat.set(s,t),r.anisotropy=4,r}function tu(s,t){let e=new fe;s.add(e);let n={},i=(f,x,m,g,w,M,_,R=e,T=!0)=>{let C=new ot(new ge(f,x,m),_);return C.position.set(g,w,M),C.castShadow=T,C.receiveShadow=!0,R.add(C),C},r=(f,x,m,g,w,M,_,R,T=e)=>{let C=new ot(new pi(f,x,m,3,g),R);return C.position.set(w,M,_),C.castShadow=C.receiveShadow=!0,T.add(C),C},a=(f,x,m,g,w,M,_,R=e)=>{let T=new ot(new Fe(f,x,m,20),_);return T.position.set(g,w,M),T.castShadow=!0,T.receiveShadow=!0,R.add(T),T},o=f=>{let x=new Wt({color:16181974,roughness:.7,emissive:16761466,emissiveIntensity:.2});return(n[f]=n[f]||[]).push(x),x},l={oak:ve(16777215,{map:Kd(3,3),roughness:.7}),oakK:ve(16777215,{map:Kd(2,4),roughness:.7}),plaster:ve(15392717,{roughness:.95}),panel:ve(13145186,{roughness:.8}),wood:ve(11565642,{roughness:.7}),woodD:ve(8016434,{roughness:.7}),linen:ve(15722975,{roughness:1}),linen2:ve(14274496,{roughness:1}),throw:ve(12166540,{roughness:1}),cream:ve(15656406,{roughness:1}),rug:ve(14208445,{roughness:1}),stone:ve(15197148,{roughness:.4}),black:ve(1908256,{roughness:.5,metalness:.3}),steel:ve(12172480,{metalness:.7,roughness:.3}),white:ve(15987439,{roughness:.5}),tile:ve(14672868,{roughness:.35}),glass:new Wt({color:13624042,transparent:!0,opacity:.25,roughness:.05,depthWrite:!1}),leaf:ve(6261322,{roughness:.9,flatShading:!0}),pot:ve(13220258,{roughness:.9}),screen:ve(2106929,{emissive:7180223,emissiveIntensity:.35}),book:[ve(9067068),ve(4151915),ve(12094026),ve(7031386),ve(14207925)]},c=2.75,h=(f,x,m,g=1)=>{a(.16*g,.12*g,.3*g,f,x+.15*g,m,l.pot);for(let w=0;w<5;w++){let M=new ot(new Es(.16*g,0),l.leaf);M.position.set(f+Math.cos(w*1.3)*.12*g,x+(.4+w%3*.12)*g,m+Math.sin(w*1.3)*.12*g),M.castShadow=!0,e.add(M)}};i(5.6,.04,4,2.94,.08,2.13,l.oak,e,!1),i(1.95,.04,4.1,4.78,.08,6.36,l.oakK,e,!1),i(1.95,.04,.95,4.78,.08,9.05,l.tile,e,!1),i(4.9,.22,t,2.45,c-.11,t/2,l.woodD),i(.98,.22,3.15,5.39,c-.11,1.575,l.woodD),i(4.8,.03,4,2.45,c+.015,2.13,l.oak,e,!1),i(.9,.03,3,5.39,c+.015,1.55,l.oak,e,!1),i(.03,2.6,4,5.73,1.4,2.13,l.plaster),i(.03,2.4,4,5.73,1.3,6.36,l.plaster),i(.1,2.6,2.43,4.92,1.4,1.22,l.plaster),i(.96,2.6,.1,5.4,1.4,2.43,l.plaster),i(2.2,2.45,.1,4.78,1.3,8.5,l.plaster);let d=f=>new cn(f.map(x=>new st(x[0],x[1])));{let f=d([[0,0],[t,0],[t,1.05],[0,1.05]]),x=new ot(new fi(f,{depth:.1,bevelEnabled:!1}),l.plaster);x.rotation.y=-Math.PI/2,x.position.set(2.3,c,0),x.castShadow=x.receiveShadow=!0,e.add(x)}{let f=d([[2.35,0],[5.88,0],[5.88,.45],[2.94,3.6],[2.35,3]]),x=new ot(new fi(f,{depth:.1,bevelEnabled:!1}),l.panel);x.position.set(0,c,3.1),x.castShadow=x.receiveShadow=!0,e.add(x)}i(.16,.04,t,2.25,c+1.07,t/2,l.wood);{let f=Math.atan2(3.65,3.29),x=Math.hypot(3.4,2.94),m=new fe;m.position.set(4.41,c+.45+3.4/2-.12,t/2),m.rotation.z=-f,e.add(m),i(x,.03,t-.3,0,0,0,l.panel,m);for(let g=0;g<6;g++)i(x,.08,.06,0,-.04,-t/2+.4+g*.7,l.wood,m)}for(let f=0;f<10;f++)i(.9,.05,.28,5.35,.27*(f+1),2.75+f*.15,l.wood),i(.9,.27*(f+1),.03,5.35,.135*(f+1),2.62+f*.15,l.woodD,e,!1);{let f=Math.hypot(1.5,2.7),x=Math.atan2(2.7,1.5),m=i(.05,.05,f,4.88,1.5+.9,3.43,l.woodD);m.rotation.x=-x}for(let f=0;f<7;f++)i(.03,.9,.03,4.88,.27*(f*1.4+1)+.45,2.75+f*.21,l.woodD,e,!1);i(.04,.9,1.1,4.88,c+.45,3.7,l.woodD);for(let f=0;f<6;f++)i(.03,.9,.03,4.88,c+.45,3.2+f*.2,l.wood,e,!1);i(2.6,.02,1.8,1.9,.11,2,l.rug,e,!1),r(2.3,.42,.9,.12,1.9,.32,2.95,l.cream),r(2.3,.5,.22,.1,1.9,.7,3.33,l.cream),r(.22,.55,.9,.1,.8,.45,2.95,l.cream),r(.22,.55,.9,.1,3,.45,2.95,l.cream),r(.4,.32,.14,.06,1.3,.72,3.15,l.linen2),r(.4,.32,.14,.06,2.5,.72,3.15,l.throw),r(1,.08,.55,.03,1.9,.42,1.9,l.wood);for(let f of[-.42,.42])for(let x of[-.2,.2])i(.05,.32,.05,1.9+f,.24,1.9+x,l.woodD,e,!1);a(.06,.05,.14,1.75,.53,1.85,l.white),a(.015,.015,1.5,.45,.85,3.2,l.black),a(.16,.22,.26,.45,1.65,3.2,o("woonkamer")),a(.16,.16,.03,.45,.11,3.2,l.black),i(.55,.6,.45,4.25,.45,.55,l.black),a(.07,.07,2,4.25,1.75,.55,l.black);let u={mat:new Wt({color:2762018,emissive:16742938,emissiveIntensity:0}),light:new hn(16747066,0,3.5,2)};{let f=new ot(new Xe(.32,.2),u.mat);f.position.set(4.25,.42,.785),e.add(f),u.light.position.set(4.25,.5,1),e.add(u.light)}i(.9,.06,.55,4.25,.13,.55,l.stone,e,!1),i(1.5,.42,.38,1.8,.32,.35,l.wood),i(1.1,.62,.04,1.8,.95,.25,l.screen),i(1.2,.05,.8,3.6,.76,3.55,l.wood);for(let f of[-.52,.52])for(let x of[-.33,.33])i(.05,.7,.05,3.6+f,.41,3.55+x,l.woodD,e,!1);for(let[f,x]of[[-.3,-.6],[.3,-.6],[-.3,.6],[.3,.6]])i(.42,.05,.42,3.6+f,.47,3.55+x,l.wood),i(.42,.42,.04,3.6+f,.7,3.55+x+(x>0?.19:-.19),l.wood);a(.18,.05,.16,3.6,2,3.55,o("woonkamer")),a(.005,.005,.6,3.6,2.4,3.55,l.black),h(.4,.1,.4,1.4),i(.5,.02,.8,5.4,.11,.6,l.throw,e,!1),i(.6,.05,.25,5.4,1.7,2.3,l.wood);for(let f of[-.2,0,.2])i(.04,.1,.04,5.4+f,1.62,2.25,l.black,e,!1);r(.35,.8,.2,.05,5.25,1.25,2.25,l.throw),a(.12,.12,.05,5.4,2.55,1.2,o("entree")),i(.62,.86,3,5.4,.53,5.9,l.wood),i(.66,.04,3,5.38,.98,5.9,l.stone);for(let f=0;f<5;f++)i(.02,.7,.01,5.08,.5,4.5+f*.6,l.woodD,e,!1);i(.5,.02,.55,5.35,1,5.2,l.black,e,!1),i(.4,.05,.5,5.4,.99,6.6,l.steel,e,!1),i(.25,.4,.5,5.6,1.9,5.2,l.steel);for(let f of[1.45,1.8])i(.28,.03,1.4,5.58,f,6.4,l.wood);for(let f=0;f<6;f++)a(.05,.05,.12,5.58,1.53,5.9+f*.2,f%2?l.white:l.pot);i(.7,1.85,.65,5.45,1.03,7.75,l.steel),i(.6,.85,.6,4.05,.53,8.1,l.white),i(.6,.85,.6,4.05,1.4,8.1,l.white),a(.18,.18,.02,4.05,.55,7.79,l.glass).rotation.x=Math.PI/2,a(.18,.18,.02,4.05,1.42,7.79,l.glass).rotation.x=Math.PI/2,a(.35,.35,.04,4.3,.76,5.6,l.wood),a(.04,.04,.7,4.3,.42,5.6,l.woodD);for(let f of[-.45,.45])a(.16,.16,.45,4.2,.32,5.6+f,l.wood);for(let f of[5.3,6.6])a(.13,.05,.14,4.9,2.05,f,o("keuken")),a(.005,.005,.35,4.9,2.3,f,l.black);h(3.95,.1,4.55,1),i(.85,.05,.9,5.4,.12,9.05,l.tile,e,!1),i(.02,2,.9,4.97,1.1,9.05,l.glass,e,!1),i(.85,2,.02,5.4,1.1,8.6,l.glass,e,!1),a(.1,.1,.02,5.7,2,9.05,l.steel),a(.01,.01,.6,5.78,1.7,9.05,l.steel),r(.38,.4,.55,.1,4.2,.3,9.25,l.white),i(.38,.35,.15,4.2,.6,9.5,l.white),i(.6,.45,.4,4.6,.6,9.4,l.wood),i(.6,.04,.42,4.6,.84,9.4,l.white),i(.5,.6,.02,4.6,1.45,9.55,ve(11978447,{metalness:.8,roughness:.1})),a(.1,.1,.04,4.6,2.3,9.05,o("badkamer"));let p=c+.03;i(1.9,.02,2.3,4.6,p+.01,1.55,l.rug,e,!1),r(1.7,.3,2.05,.06,4.75,p+.2,1.55,l.wood),r(1.6,.22,1.95,.1,4.75,p+.45,1.55,l.linen),r(1.62,.06,.9,.04,4.45,p+.58,1.55,l.throw);for(let f of[-.4,.4])r(.45,.16,.6,.07,5.35,p+.62,1.55+f,l.linen2);i(.12,.7,1.9,5.68,p+.5,1.55,l.panel);for(let f of[-1.25,1.25])i(.4,.45,.4,5.45,p+.23,1.55+f,l.wood),a(.04,.06,.15,5.45,p+.53,1.55+f,l.white),a(.12,.15,.17,5.45,p+.68,1.55+f,o("slaapkamer"));i(.55,1.9,1.2,2.72,p+.95,.7,l.wood),i(.01,1.8,.01,2.99,p+.95,.7,l.woodD,e,!1),h(3,p,2.75,1),i(.7,.04,1.6,1.85,p+.74,2.1,l.wood);for(let f of[-.75,.75])i(.65,.72,.04,1.85,p+.37,2.1+f,l.woodD);i(.06,.4,.65,2.05,p+1,2.1,l.screen),i(.15,.03,.2,2,p+.77,2.1,l.black),i(.25,.02,.4,1.7,p+.77,2.1,l.black,e,!1),r(.5,.08,.5,.04,1.3,p+.48,2.1,l.black),r(.08,.55,.45,.04,1.05,p+.8,2.1,l.black),a(.03,.03,.42,1.3,p+.22,2.1,l.steel),a(.1,.12,.12,1.9,p+.85,2.75,o("kantoor")),i(1.6,1.6,.32,1.25,p+.8,.3,l.wood);{let f=Qd(9);for(let x=0;x<4;x++){let m=.55;for(;m<1.9;){let g=.04+f()*.05,w=.22+f()*.12;i(g,w,.22,m,p+.12+x*.38+w/2,.34,l.book[f()*5|0],e,!1),m+=g+.01}}}return i(1.4,.02,1.2,1.4,p+.01,2.1,l.rug,e,!1),h(2.75,p,3.9,.9),a(.1,.1,.04,3,c+2.35,3.7,o("overloop")),e.visible=!1,{group:e,lamps:n,fire:u}}function vn(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new we,c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let p=s[u].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=eu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let f=eu(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function eu(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ee(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=h.count;u<p;u++)for(let f=0;f<e;f++){let x=h.getComponent(u,f);o.setComponent(u+d,f,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function nu(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,a=0,o=Object.keys(s.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let w=0,M=o.length;w<M;w++){let _=o[w],R=s.attributes[_];l[_]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);let T=s.morphAttributes[_];T&&(c[_]||(c[_]=[]),T.forEach((C,L)=>{let S=new C.array.constructor(C.count*C.itemSize);c[_][L]=new C.constructor(S,C.itemSize,C.normalized)}))}let p=t*.5,f=Math.log10(1/t),x=Math.pow(10,f),m=p*x;for(let w=0;w<r;w++){let M=n?n.getX(w):w,_="";for(let R=0,T=o.length;R<T;R++){let C=o[R],L=s.getAttribute(C),S=L.itemSize;for(let v=0;v<S;v++)_+=`${~~(L[d[v]](M)*x+m)},`}if(_ in e)h.push(e[_]);else{for(let R=0,T=o.length;R<T;R++){let C=o[R],L=s.getAttribute(C),S=s.morphAttributes[C],v=L.itemSize,E=l[C],U=c[C];for(let k=0;k<v;k++){let B=d[k],q=u[k];if(E[q](a,L[B](M)),S)for(let X=0,at=S.length;X<at;X++)U[X][q](a,S[X][B](M))}}e[_]=a,h.push(a),a++}}let g=s.clone();for(let w in s.attributes){let M=l[w];if(g.setAttribute(w,new M.constructor(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),w in c)for(let _=0;_<c[w].length;_++){let R=c[w][_];g.morphAttributes[w][_]=new R.constructor(R.array.slice(0,a*R.itemSize),R.itemSize,R.normalized)}}return g.setIndex(h),g}function Je(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}var Ps=(s,t=!0)=>{let e=new De(s);return t&&(e.colorSpace=ue),e.wrapS=e.wrapT=We,e.anisotropy=8,e},iu=.3;function V_(){let e=Je(5),n=document.createElement("canvas"),i=document.createElement("canvas");n.width=n.height=i.width=i.height=512;let r=n.getContext("2d"),a=i.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,512,512);for(let c=0;c<4;c++)for(let h=0;h<4;h++){let d=h*128,u=c*128,p=58+e()*22;r.fillStyle=`rgb(${p|0},${p+3|0},${p+4|0})`,r.fillRect(d,u,128,128);for(let f=0;f<5;f++){let x=r.createRadialGradient(0,0,0,0,0,1),m=e()<.6;x.addColorStop(0,m?`rgba(15,18,16,${.25+e()*.3})`:`rgba(55,75,40,${.2+e()*.25})`),x.addColorStop(1,"rgba(0,0,0,0)"),r.save(),r.translate(d+e()*128,u+e()*128),r.scale(10+e()*40,8+e()*34),r.fillStyle=x,r.beginPath(),r.arc(0,0,1,0,7),r.fill(),r.restore()}a.fillStyle="#bbb",a.fillRect(d+3,u+3,122,122),a.fillStyle="#fff",a.fillRect(d+7,u+7,114,114)}let o=r.getImageData(0,0,512,512),l=o.data;for(let c=0;c<512*512;c++){let h=(e()-.5)*18;l[c*4]+=h,l[c*4+1]+=h,l[c*4+2]+=h}r.putImageData(o,0,0);for(let c=0;c<=4;c++)for(let[h,d,u,p]of[[c*128-3,0,6,512],[0,c*128-3,512,6]])r.fillStyle="#23261f",r.fillRect(h,d,u,p);for(let c=0;c<260;c++){let h=e()*512,d=Math.round(e()*4)*128,u=e()<.5,p=u?d:h,f=u?h:d;r.fillStyle=e()<.7?`rgba(${45+e()*30|0},${62+e()*35|0},${30+e()*15|0},.75)`:"rgba(95,85,60,.5)",r.beginPath(),r.ellipse(p,f,u?2.5+e()*2:3+e()*9,u?3+e()*9:2.5+e()*2,0,0,7),r.fill()}return{map:Ps(n),bump:Ps(i,!1)}}var su;function Dc(s,t,e,n,i,r=-1.3,a=0){su||(su=new Wt({...(()=>{let f=V_();return{map:f.map,bumpMap:f.bump}})(),bumpScale:1.2,roughness:.93,color:16777215}));let o=e-s,l=n-t,c=new Xe(o,l);c.rotateX(-Math.PI/2),c.translate((s+e)/2,.05,(t+n)/2);let h=c.attributes.position,d=c.attributes.uv;for(let f=0;f<h.count;f++)d.setXY(f,(h.getX(f)-r)/(4*iu),(h.getZ(f)-a)/(4*iu));let u=new ot(c,su);u.receiveShadow=!0,i.add(u);let p=new ot(new ge(o,.05,l),new Wt({color:3816510,roughness:1}));return p.position.set((s+e)/2,.024,(t+n)/2),p.receiveShadow=!0,i.add(p),u}function G_(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=Je(23);e.fillStyle="#b4b1a9",e.fillRect(0,0,256,256);let i=256/15,r=256/4.6;for(let o=0;o<15;o++)for(let l=-1;l<6;l++){let c=l*r+(o%2?r/2:0),h=200+n()*26;e.fillStyle=`rgb(${h|0},${h-3|0},${h-9|0})`,e.fillRect(c+1.5,o*i+1.5,r-3,i-3)}for(let o=0;o<70;o++)e.fillStyle=`rgba(${n()<.6?"110,115,95":"80,80,78"},${.05+n()*.08})`,e.beginPath(),e.arc(n()*256,n()*256,3+n()*18,0,7),e.fill();for(let o=0;o<14;o++){let l=n()*256;e.fillStyle=`rgba(70,72,68,${.05+n()*.07})`,e.fillRect(l,0,2+n()*6,256)}return Ps(t)}function lu(s,t,e,n,i){let r=G_(),a=r.clone();a.needsUpdate=!0,a.repeat.set(s,t);let o=new Wt({map:a,roughness:.95}),l=new ot(new ge(.22,t,s),o);l.position.set(e,t/2,n),l.castShadow=l.receiveShadow=!0,i.add(l);let c=document.createElement("canvas");c.width=4,c.height=64;let h=c.getContext("2d"),d=h.createLinearGradient(0,64,0,0);d.addColorStop(0,"rgba(70,82,52,.55)"),d.addColorStop(.35,"rgba(90,95,70,.18)"),d.addColorStop(1,"rgba(90,95,70,0)"),h.fillStyle=d,h.fillRect(0,0,4,64);let u=new Wt({map:new De(c),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2});for(let f of[-1,1]){let x=new ot(new Xe(s,.5),u);x.rotation.y=f*Math.PI/2,x.position.set(e+f*.111,.3,n),l.userData.grime=(l.userData.grime||[]).concat(x),i.add(x)}let p=new ot(new ge(.3,.06,s+.04),new Wt({color:9342086,roughness:.9}));return p.position.set(e,t+.03,n),p.castShadow=p.receiveShadow=!0,i.add(p),l.userData.cap=p,l}var Ic;function cu(){if(Ic)return Ic;let s=256,t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d"),n=Je(61);e.fillStyle="#c9c9c9",e.fillRect(0,0,s,s);for(let i=0;i<60;i++){let r=e.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,n()<.5?"rgba(40,40,30,.45)":"rgba(150,170,90,.35)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(n()*s,n()*s),e.scale(8+n()*30,15+n()*50),e.fillStyle=r,e.beginPath(),e.arc(0,0,1,0,7),e.fill(),e.restore()}for(let i=0;i<40;i++)e.fillStyle=`rgba(30,30,25,${.1+n()*.2})`,e.fillRect(n()*s,n()*s,1+n()*2,20+n()*80);return Ic=Ps(t)}function hu(s,t,e,n,i,r=4020791){let a=new fe;a.position.set(s,0,t),i.add(a);let o=Je(41),l=Math.round(e/.125),c=e/l;for(let x=0;x<l;x++){let m=new Vt(r).offsetHSL(0,(o()-.5)*.04,(o()-.5)*.04),g=new ot(new ge(c-.012,n-o()*.02,.022),new Wt({color:m,map:cu(),roughness:.9}));g.position.set(-e/2+c*(x+.5),n/2+.04,0),g.castShadow=g.receiveShadow=!0,a.add(g)}let h=new Wt({color:new Vt(r).offsetHSL(0,0,-.04),roughness:.8});for(let x of[.3,n-.25]){let m=new ot(new ge(e-.06,.12,.03),h);m.position.set(0,x,-.027),m.castShadow=!0,a.add(m)}let d=Math.hypot(e-.2,n-.8),u=new ot(new ge(d,.11,.03),h);u.rotation.z=Math.atan2(n-.8,e-.2),u.position.set(0,n/2+.02,-.027),a.add(u);let p=new Wt({color:1447704,roughness:.5,metalness:.5});for(let x of[.3,n-.25]){let m=new ot(new ge(.45,.035,.01),p);m.position.set(-e/2+.25,x,.016),a.add(m)}let f=new ot(new ge(.03,.14,.03),p);return f.position.set(e/2-.12,1.05,-.05),a.add(f),a}var Pc;function Lc(){if(Pc)return Pc;let s=256,t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d"),n=Je(71);e.fillStyle="#b8b8b8",e.fillRect(0,0,s,s);for(let r=0;r<2600;r++){let a=120+n()*135|0;e.fillStyle=`rgb(${a},${a},${a})`,e.save(),e.translate(n()*s,n()*s),e.rotate(n()*6.28),e.beginPath(),e.ellipse(0,0,2+n()*3,1+n()*1.5,0,0,7),e.fill(),e.restore()}for(let r=0;r<500;r++)e.fillStyle="rgba(40,40,40,.3)",e.beginPath(),e.arc(n()*s,n()*s,.8+n()*1.5,0,7),e.fill();let i=Ps(t);return i.repeat.set(3,2),Pc=new Wt({vertexColors:!0,map:i,bumpMap:i,bumpScale:1.2,roughness:1})}function Nc(s,t,e,n={}){let i=Je(t),r=new Es(s,n.detail??3);r.deleteAttribute("uv"),r.deleteAttribute("normal");let a=nu(r),o=Array.from({length:6},(g,w)=>({d:new P(i()-.5,i()-.5,i()-.5).normalize(),f:(w<2?2+i()*2:w<4?6+i()*4:13+i()*8)/s,a:(w<2?.14:w<4?.07:.035)*s,p:i()*6})),l=a.attributes.position,c=new P,h=new Float32Array(l.count*3),d=new Vt,u=n.flat??.35,p=new Vt(e[0]),f=new Vt(e[1]),x=new Vt(e[2]??e[0]).multiplyScalar(.45);for(let g=0;g<l.count;g++){c.fromBufferAttribute(l,g);let w=c.clone().normalize(),M=1;for(let T of o)M+=Math.sin(w.dot(T.d)*T.f*s+T.p)*T.a/s;c.multiplyScalar(M),c.y<-s*u&&(c.y=-s*u+(c.y+s*u)*.25),l.setXYZ(g,c.x,c.y,c.z);let _=(w.y+1)/2;d.copy(x).lerp(p,Math.min(1,_*1.6)).lerp(f,Math.max(0,_-.45)*(.6+i()*.8));let R=.82+i()*.3;h[g*3]=d.r*R,h[g*3+1]=d.g*R,h[g*3+2]=d.b*R}a.setAttribute("color",new Ee(h,3)),a.computeVertexNormals();let m=new Float32Array(l.count*2);for(let g=0;g<l.count;g++)c.fromBufferAttribute(l,g).normalize(),m[g*2]=.5+Math.atan2(c.z,c.x)/(2*Math.PI),m[g*2+1]=.5+Math.asin(Math.max(-1,Math.min(1,c.y)))/Math.PI;return a.setAttribute("uv",new Ee(m,2)),a}function ru(s,t,e,n,i){let r=Je(n),a=[],o=2+Math.floor(r()*3);for(let l=0;l<o;l++){let c=e*(.55+r()*.45),h=r()*6.28,d=l?e*.55:0,u=Nc(c,n*7+l,i,{detail:3});u.scale(1,.8+r()*.25,1),u.translate(s+Math.cos(h)*d,c*.55,t+Math.sin(h)*d),a.push(u)}return a}var vr={green:[5007923,8230224,3953960],dark:[3428394,6060606,2900512],bramble:[4872752,7301692,3819046],autumn:[7035438,10123838,4866600],ivy:[3099174,5073462,2242076]},$_=new P(0,1,0);function ja(s,t,e,n,i,r,a,o){let l=a>1?3:5,c=new Fe(r*.65,r,i,l,1,!0);if(c.deleteAttribute("uv"),c.translate(0,i/2,0),c.applyQuaternion(new sn().setFromUnitVectors($_,n)),c.translate(e.x,e.y,e.z),s.push(c),a<=0)return;let h=e.clone().addScaledVector(n,i),d=a>2?2+(t()<.5):3;for(let u=0;u<d;u++){let p=n.clone().add(new P((t()-.5)*o.spread,(t()-.2)*.5,(t()-.5)*o.spread)).normalize();p.y<.15&&(p.y=.15,p.normalize());let f=u===0?h:e.clone().lerp(h,.55+t()*.4);ja(s,t,f,p,i*(.6+t()*.15),r*.62,a-1,o)}}var W_=()=>{let s=new Date().getMonth();return s>=3&&s<=9};function X_(s,t,e,n,i,r,a,o,l){let c=Je(r),h=[],d=[],u=n*.45;for(let x=0;x<5;x++){let m=c()*6.28,g=new P(Math.cos(m)*.35,1,Math.sin(m)*.35).normalize(),w=new P((c()-.5)*.2,0,(c()-.5)*.2),M=u*(.8+c()*.4);ja(h,c,w,g,M,.035+c()*.015,0,{});let _=w.clone().addScaledVector(g,M).sub(new P(0,u,0));ja(d,c,_,g,(n-u)*.45,.022,4,{spread:1.1*i/n+.5})}let p=new ot(vn(h),l.clone());p.position.set(s,t,e),p.castShadow=!0,o.add(p);let f;if(W_()){let x=[];for(let m=0;m<8;m++){let g=i*(.38+c()*.2),w=m/8*6.28+c()*.6,M=m?i*(.35+c()*.25):0,_=Nc(g,r*11+m,a,{detail:3,flat:.5});_.translate(Math.cos(w)*M,n*.15+(c()-.5)*n*.35,Math.sin(w)*M),x.push(_)}f=new ot(vn(x),Lc().clone())}else f=new ot(vn(d),l.clone());return f.position.set(s,t+u,e),f.castShadow=!0,f.receiveShadow=!0,o.add(f),{crown:f,trunk:p}}function au(s,t,e,n,i,r,a=1.4,o=4){let l=Je(r);for(let c=0;c<o;c++){let h=l()*6.28,d=new P(Math.cos(h)*.5,1,Math.sin(h)*.5).normalize();ja(s,l,new P(t+(l()-.5)*.2,e,n+(l()-.5)*.2),d,i*.35,.018,3,{spread:a})}}function q_(){let s=[],t=Je(9);for(let e=0;e<7;e++){let n=.18+t()*.16,i=.025,r=new we;r.setAttribute("position",new Jt([-i,0,0,i,0,0,(t()-.5)*.08,n,(t()-.5)*.06],3)),r.setAttribute("color",new Jt([.45,.5,.4,.45,.5,.4,1,1,1],3)),r.rotateY(t()*3.14),r.translate((t()-.5)*.08,0,(t()-.5)*.08),r.computeVertexNormals(),s.push(r)}return vn(s)}function ou(s,t,e,n,i={}){let r=Je(e),a=new Wt({vertexColors:!0,side:Ae,roughness:1}),o=new Ca(q_(),a,t),l=new Re,c=new Vt,h=i.cols||[7178821,8952142,10787420,5798458,11576170];for(let d=0;d<t;d++){let[u,p,f,x]=typeof s=="function"?s(r):s;{let g=u+r()*(f-u),w=p+r()*(x-p);l.position.set(g,i.yAt?i.yAt(g,w)-.01:i.y??.04,w)}l.rotation.y=r()*6.28;let m=(i.scale??1)*(.6+r()*.9);l.scale.set(m,m*(.7+r()*.8),m),l.updateMatrix(),o.setMatrixAt(d,l.matrix),o.setColorAt(d,c.setHex(h[Math.floor(r()*h.length)]))}return o.receiveShadow=!0,n.add(o),o}var Y_=1.75;function du(s,t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),r=Je(13);i.fillStyle="#5c6e3c",i.fillRect(0,0,512,512);for(let E=0;E<30;E++){let U=i.createRadialGradient(0,0,0,0,0,1),k=r();U.addColorStop(0,k<.45?"rgba(105,85,58,.6)":k<.7?"rgba(145,135,85,.45)":"rgba(55,85,40,.5)"),U.addColorStop(1,"rgba(0,0,0,0)"),i.save(),i.translate(r()*512,r()*512),i.scale(20+r()*70,20+r()*60),i.fillStyle=U,i.beginPath(),i.arc(0,0,1,0,7),i.fill(),i.restore()}for(let E=0;E<9e3;E++){let U=r();i.fillStyle=U<.55?`rgba(${70+r()*50|0},${100+r()*50|0},${45+r()*25|0},.6)`:U<.8?`rgba(${140+r()*40|0},${125+r()*30|0},${70+r()*20|0},.5)`:"rgba(90,68,45,.5)",i.save(),i.translate(r()*512,r()*512),i.rotate(r()*6.28),i.fillRect(0,0,1+r()*1.5,3+r()*6),i.restore()}let a=Ps(n);a.repeat.set(3,2);let o=-1.56,l=7.44,c=9.66,h=15.2,d=Y_,u=(E,U)=>d+.18*Math.min(1,(U-c)/3)+.1*Math.sin(E*.9+1)*Math.sin(U*1.3)+.06*Math.sin(E*2.1+U*.7),p=45,f=28,x=new Xe(l-o,h-c,p,f);x.rotateX(-Math.PI/2),x.translate((o+l)/2,0,(c+h)/2);let m=x.attributes.position;for(let E=0;E<m.count;E++)m.setY(E,u(m.getX(E),m.getZ(E)));x.computeVertexNormals();let g=new ot(x,new Wt({map:a,roughness:1}));g.receiveShadow=!0,s.add(g);let w=new Wt({color:12033138,roughness:1,side:Ae});for(let E of[o,l]){let U=[new st(c,0)];for(let B=0;B<=f;B++){let q=c+B/f*(h-c);U.push(new st(q,u(E,q)))}U.push(new st(h,0));let k=new mr(new cn(U));k.rotateY(-Math.PI/2),k.translate(E,0,0),s.add(new ot(k,w))}{let E=[];for(let k=0;k<=p;k++){let B=o+k/p*(l-o);E.push(new st(B,u(B,h)))}E.push(new st(l,0),new st(o,0));let U=new mr(new cn(E));U.translate(0,0,h),s.add(new ot(U,w))}{let E=cu().clone();E.needsUpdate=!0,E.repeat.set(4,1);let U=new Wt({color:7305810,map:E,roughness:1}),k=new ot(new ge(l-o,d+.12,.08),U);k.position.set((o+l)/2,(d+.12)/2,c+.01),k.castShadow=k.receiveShadow=!0,s.add(k);let B=new Wt({color:5130812,roughness:1});for(let q of[-1.25,1.35]){let X=new ot(new ge(.1,d+.2,.1),B);X.position.set(q,(d+.2)/2,c-.06),X.castShadow=!0,s.add(X)}}ou(E=>{let U=o+.05+E()*(l-o-.1),k=c+.1+E()*(h-c-.2);return[U,k,U,k]},1700,21,s,{scale:.75,yAt:u,cols:[6258490,7178821,8033352,10130008,5403450]}),ou(E=>{let U=E();return U<.5?[-1.25,4.4,-1.2,9.5]:U<.8?[-1.25,9.45,1.4,9.5]:[-1.25,.1,-1.2,4.2]},160,33,s,{scale:.45,cols:[6257978,7309893,8359754]});let M=[5916210,8413766,3813412],_=[],R=[];[[-.2,10.05,.55],[.9,10,.5],[2.2,10.2,.6],[3.4,10.1,.45],[4.6,11.4,.7],[5.6,12,.6],[2.8,12.6,.5],[6.8,13.2,.55],[.3,13.8,.45]].forEach(([E,U,k],B)=>{let q=u(E,U);for(let X of ru(E,U,k*.8,300+B,M))X.scale(1,.4,1),X.translate(0,q-.04,0),_.push(X);au(R,E,q+k*.05,U,k*1.4,400+B,2.6,6)});for(let E=0;E<14;E++){let U=-1.2+E/13*2.6,k=(r()-.5)*.6,B=.5+r()*.5,q=new Fe(.008,.015,B,3,1,!0);q.deleteAttribute("uv"),q.translate(0,B/2,0),q.rotateX(-1.1-r()*.6),q.rotateY(k),q.translate(U,d+.1,c+.15),R.push(q)}let C=new ot(vn(_),Lc());C.castShadow=C.receiveShadow=!0,s.add(C),[[-.9,11,1.2],[1.7,11.3,1.4],[3,11.2,1.1],[5,10.6,1],[6.5,11.6,1.3],[-.6,12.9,1.5],[3.6,14.4,1.4],[5.6,14,1.2],[1.6,14.6,1.6],[7,14.6,1.3]].forEach(([E,U,k],B)=>au(R,E,u(E,U)-.03,U,k,500+B,1.5,5));let S=new Wt({color:5917502,roughness:1}),v=new ot(vn(R),S);v.castShadow=!0,s.add(v);{let E=[];[[3.3,10,.55],[4.1,10.2,.65],[5,10,.6],[5.9,10.3,.7],[6.9,10.2,.65],[6.6,11.3,.6],[7.1,12.4,.55]].forEach(([k,B,q],X)=>{for(let at of ru(k,B,q,700+X,vr.ivy))at.scale(1,.7,1),at.translate(0,u(k,B)-.08,0),E.push(at)});for(let[k,B]of[[2.5,1],[3.4,.5]]){let q=Nc(.35,790+k*10,vr.ivy,{detail:2,flat:.1});q.scale(B/.35,.9,.5),q.translate(k,d-.15,c-.05),E.push(q)}let U=new ot(vn(E),Lc());U.castShadow=U.receiveShadow=!0,s.add(U)}{let E=[],U=[],k=Je(81),B=-.9,q=14.2,X=u(B,q);for(let mt=0;mt<22;mt++){let xt=2+k()*1.3,Et=(k()-.5)*.22,Bt=(k()-.5)*.22,Kt=B+(k()-.5)*.6,$=q+(k()-.5)*.6,ct=new Fe(.011,.016,xt,4,1,!0);ct.deleteAttribute("uv"),ct.translate(0,xt/2,0),ct.rotateZ(Et),ct.rotateX(Bt),ct.translate(Kt,X,$),E.push(ct);for(let At=0;At<14;At++){let ht=.45+k()*.55,Ct=new Xe(.035,.2);Ct.deleteAttribute("uv"),Ct.translate(0,-.1,0),Ct.rotateZ(1+k()*.9),Ct.rotateY(k()*6.28);let Ot=Kt+Math.sin(Et)*-xt*ht,Ut=$+Math.sin(Bt)*xt*ht;Ct.translate(Ot,X+xt*ht*Math.cos(Et),Ut),U.push(Ct)}}let at=new ot(vn(E),new Wt({color:9083474,roughness:.8}));at.castShadow=!0,s.add(at);let j=new ot(vn(U),new Wt({color:7309884,roughness:.8,side:Ae}));j.castShadow=!0,s.add(j)}{let E=[],U=Je(91);for(let B=o+.05;B<l;B+=.11){let q=.95+U()*.12,X=new ge(.035,q,.025);X.deleteAttribute("uv"),X.rotateZ((U()-.5)*.06),X.translate(B,u(B,h-.1)+q/2-.05,h-.1),E.push(X)}for(let B of[.25,.75]){let q=new ge(l-o,.012,.012);q.deleteAttribute("uv"),q.translate((o+l)/2,u(2,h-.1)+B,h-.115),E.push(q)}let k=new ot(vn(E),new Wt({color:9075302,roughness:1}));k.castShadow=!0,s.add(k)}for(let[E,U,k,B,q,X]of[[1,12.6,3,1.6,3,vr.green],[3.9,13.2,3.3,1.8,4,vr.dark],[6.1,11.9,2.8,1.5,5,vr.green]])t.push(X_(E,u(E,U)-.05,U,k,B,q,X,s,S))}var pt=(s,t={})=>new Wt(Object.assign({color:s,roughness:.85},t));function Ls(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}function kc(s,t){let n=document.createElement("canvas");n.width=n.height=300;let i=n.getContext("2d"),r=i.createImageData(300,300),a=Ls(17);for(let l=0;l<300;l++)for(let c=0;c<300;c++){let h=c%100/100,d=l%100/100,u=58+15*Math.sin(d*2*Math.PI)+10*h+(a()*8-4);h<.1&&(u-=26*(1-h/.1)),d<.03&&(u-=10);let p=(l*300+c)*4;r.data[p]=u,r.data[p+1]=u+1,r.data[p+2]=u+4,r.data[p+3]=255}i.putImageData(r,0,0);for(let l=0;l<70;l++)i.fillStyle=a()<.7?"rgba(196,186,70,.85)":"rgba(150,150,130,.7)",i.beginPath(),i.arc(a()*300,a()*300,1+a()*2.2,0,7),i.fill();let o=new De(n);return o.colorSpace=ue,o.wrapS=o.wrapT=We,o.repeat.set(s,t),o.anisotropy=4,o}function Uc(s,t,e){let n=document.createElement("canvas");n.width=256,n.height=256;let i=n.getContext("2d"),r=Ls(s&65535);i.fillStyle="#7a5a4a",i.fillRect(0,0,256,256);let a=16,o=52,l={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255};for(let h=0;h<256/a;h++)for(let d=-1;d<6;d++){let u=d*o+(h%2?o/2:0),p=.82+r()*.3;i.fillStyle=`rgb(${l.r*255*p|0},${l.g*255*p|0},${l.b*255*p|0})`,i.fillRect(u+1,h*a+1,o-2,a-2)}let c=new De(n);return c.colorSpace=ue,c.wrapS=c.wrapT=We,c.repeat.set(t,e),c.anisotropy=4,c}function Z_(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256),i=Ls(31);for(let a=0;a<256*256;a++){let o=236+(i()*16-8);n.data[a*4]=o,n.data[a*4+1]=o-5,n.data[a*4+2]=o-20,n.data[a*4+3]=255}e.putImageData(n,0,0);for(let a=0;a<40;a++)e.fillStyle=`rgba(${i()<.5?"255,250,235":"200,190,165"},.12)`,e.beginPath(),e.arc(i()*256,i()*256,6+i()*22,0,7),e.fill();let r=new De(t);return r.colorSpace=ue,r.wrapS=r.wrapT=We,r.anisotropy=4,r}function j_(){let s=document.createElement("canvas");s.width=256,s.height=256;let t=s.getContext("2d"),e=Ls(77);for(let i=0;i<256;i+=16){let r=66+e()*8;t.fillStyle=`hsl(${40+e()*15},${5+e()*5}%,${r}%)`,t.fillRect(0,i,256,16);for(let a=0;a<6;a++)t.fillStyle=`rgba(90,85,75,${.08+e()*.1})`,t.fillRect(0,i+2+e()*12,256,1);for(let a=0;a<2;a++)t.fillStyle="rgba(110,95,75,.35)",t.beginPath(),t.ellipse(e()*256,i+8,3,2,0,0,7),t.fill();t.fillStyle="rgba(60,58,52,.7)",t.fillRect(0,i+14,256,2)}let n=new De(s);return n.colorSpace=ue,n.wrapS=n.wrapT=We,n.anisotropy=4,n}function tt(s,t,e,n,i,r,a,o,l=!0){let c=new ot(new ge(s,t,e),a);return c.position.set(n,i,r),c.castShadow=l,c.receiveShadow=!0,o.add(c),c}function Bi(s,t,e,n,i,r,a,o=0,l=.25){return t===n?tt(Math.abs(e-s)+l,i,l,(s+e)/2,o+i/2,t,r,a):tt(l,i,Math.abs(n-t)+l,s,o+i/2,(t+n)/2,r,a)}var Fc={woonkamer:{f:0,x:0,z:0,w:4.92,d:4.27},entree:{f:0,x:4.92,z:0,w:.96,d:2.43},keuken:{f:0,x:3.68,z:4.27,w:2.2,d:4.23},badkamer:{f:0,x:3.68,z:8.5,w:2.2,d:1.1},berging:{f:0,x:1.555,z:7.6,w:2,d:2},kantoor:{f:1,x:0,z:0,w:2.31,d:4.27},overloop:{f:1,x:2.39,z:3.18,w:1.15,d:1.07},slaapkamer:{f:1,x:2.39,z:0,w:3.45,d:3.12}};function uu(){let s=new fe,t=new fe;t.position.set(2.94,0,-4.8),t.scale.x=-1,s.add(t);let e=4.27,n=3.2,i=6.6,r={brick:pt(16777215,{map:Uc(10113590,3,2.2)}),brick2:pt(16777215,{map:Uc(8799533,2,2.2)}),render:pt(16777215,{map:Z_(),roughness:.95}),yellow:pt(15917736,{roughness:.7}),roof:pt(16777215,{roughness:.92}),frame:pt(16053231),pave:pt(7168601),road:pt(2829617,{roughness:.95}),tilesG:pt(4540492,{roughness:.95}),wood:pt(8017464),slab:pt(3814704),tile:pt(16777215,{roughness:.9}),panel:new Wt({color:460810,roughness:.22,metalness:.45,emissive:1845824,emissiveIntensity:0})},a={root:s,H:t,rooms:{},wins:{},panels:[],mat:r,neighbour:null,lamps:{},trees:[]},o=new fe;t.add(o),tt(9.3,.06,2.6,2.87,.03,-1.5,r.pave,o,!1);{tt(9.3,.08,.9,2.87,.04,-3.3,pt(5204792,{roughness:1}),o,!1),tt(9.3,.12,.08,2.87,.06,-2.84,pt(9276036,{roughness:.9}),o,!1);let H=[6126142,4876852,7309893,5599813].map(y=>pt(y,{roughness:1})),F=[15913323,15044528,16777215,11902184].map(y=>pt(y,{roughness:.8})),b=y=>{let I=Math.sin(y*91.7)*43758.5;return I-Math.floor(I)};for(let y=0;y<22;y++){let I=-1.55+y*.41+(b(y)-.5)*.2,N=-3.3+(b(y+40)-.5)*.45,z=.09+b(y+7)*.1,W=new ot(new Pn(z,10,7),H[y%4]);if(W.position.set(I,.08+z*.6,N),W.scale.y=.8,W.castShadow=!0,o.add(W),y%3!==1)for(let et=0;et<3;et++){let Q=new ot(new Pn(.025,6,4),F[(y+et)%4]),nt=b(y*3+et)*6.28;Q.position.set(I+Math.cos(nt)*z*.6,.08+z*1.15,N+Math.sin(nt)*z*.6),o.add(Q)}}}Dc(-1.3,0,0,4.27,o),Dc(-1.3,4.27,3.68,9.6,o);let l=lu(9.7,1.9,-1.42,4.75,o);{let H=pt(3103290);tt(1.2,1.85,.07,-.68,.95,-.05,H,o);let F=pt(13619924,{metalness:.7,roughness:.3});for(let b of[-.1,0])tt(.05,.2,.02,-.22,1.05,b,F,o,!1),tt(.03,.03,.14,-.22,1.1,b+(b<0?-.06:.06),F,o,!1),tt(.14,.03,.03,-.28,1.1,b+(b<0?-.12:.12),F,o,!1)}hu(0,9.63,2.6,1.9,o),du(o,a.trees);{let H=pt(9077108,{roughness:1}),F=pt(7300956,{roughness:1}),b=1.9,y=5.35;for(let N=0;N<5;N++)tt(.135,.05,1.8,b-.3+N*.15,.75,y,N%2?F:H,o);for(let N of[-.6,.6])tt(.27,.05,1.8,b+N,.45,y,H,o),tt(.02,.051,1.8,b+N,.45,y,F,o,!1);for(let N of[-.6,.6]){tt(1.5,.07,.08,b,.4,y+N,F,o);for(let z of[-1,1]){let W=tt(.08,.86,.06,b+z*.33,.38,y+N,F,o);W.rotation.z=z*.52}}let I=new ot(new Pn(.1,14,10),pt(15238698,{roughness:.6}));I.scale.set(.85,.8,1.2),I.position.set(b-.05,.855,y-.2),I.castShadow=!0,o.add(I)}{let H=pt(2500908,{roughness:.6});[[8.06,14178346],[8.67,2961460],[9.28,5212750]].forEach(([F,b],y)=>{if(tt(.68,.98,.58,1.19,.49,F,H,o),tt(.74,.07,.61,1.2,1,F,pt(b,{roughness:.55}),o),tt(.05,.05,.5,1.5,.93,F,H,o,!1),y===2&&tt(.005,.07,.16,.847,.72,F,pt(13120046),o,!1),y===1){let I=document.createElement("canvas");I.width=I.height=64;let N=I.getContext("2d");N.translate(64,0),N.scale(-1,1),N.fillStyle="#fff",N.font="bold 50px sans-serif",N.textAlign="center",N.textBaseline="middle",N.fillText("2",32,34);let z=new De(I),W=new ot(new Xe(.16,.16),new on({map:z,transparent:!0}));W.rotation.set(-Math.PI/2,0,-Math.PI/2),W.position.set(1.03,1.04,F),o.add(W)}})}let c=(H,F,b)=>{let y=pt(1579291,{metalness:.4,roughness:.5}),I=new fe;I.position.set(H,0,F),I.rotation.y=b,o.add(I);for(let N of[-.52,.52]){let z=new ot(new ki(.33,.025,6,24),y);z.position.set(0,.35,N),z.rotation.y=Math.PI/2,I.add(z)}tt(.03,.04,.9,0,.62,0,y,I),tt(.03,.5,.03,0,.55,-.2,y,I),tt(.05,.04,.25,0,.84,-.22,y,I),tt(.4,.03,.03,0,.92,.48,y,I);for(let N of[-.52,.52]){let z=new ot(new ki(.37,.015,4,16,Math.PI*.8),y);z.position.set(0,.35,N),z.rotation.set(0,Math.PI/2,Math.PI*.1),I.add(z)}};c(-.95,8.2,0),c(-.6,8.05,0);{let H=pt(5209397,{roughness:.9,side:Ae}),F=pt(4155947,{roughness:.9,side:Ae});for(let b=0;b<16;b++){let y=b/16*Math.PI*2+b%3*.2,I=.55+b%4*.12,N=new ot(new Xe(.16,I),b%2?H:F);N.geometry.translate(0,I/2,0);let z=new fe;z.position.set(1.15,.05,7.3),z.rotation.y=y,N.rotation.x=.75+b%3*.15,z.add(N),o.add(z)}}{[[-1,6.6,.22,pt(2772874)],[-.95,7.05,.16,pt(10510910)],[-1.05,6.2,.14,pt(14209736)]].forEach(([b,y,I,N])=>{let z=new ot(new Fe(I,I*.8,I*1.4,14),N);z.position.set(b,I*.7,y),z.castShadow=!0,o.add(z)});let F=new ot(new Pn(.5,10,8),pt(10836012,{roughness:1}));F.position.set(-.85,1,7),F.scale.set(.8,1.2,.8),F.castShadow=!0,o.add(F)}let h=new Wt({color:16773840,emissive:16761707,emissiveIntensity:0});{let H=[-.05,2.5,4.4],F=[[3.4,2.3,7.55],[1.52,2.3,7.56]];for(let b of F){let y=new P(...H),I=new P(...b),N=new Ss(y,y.clone().lerp(I,.5).add(new P(0,-.3,0)),I);o.add(new ot(new Zn(N,16,.008,4,!1),pt(1118481)));for(let z=1;z<6;z++){let W=N.getPoint(z/6),et=new ot(new Pn(.045,8,6),h);et.position.copy(W).add(new P(0,-.06,0)),o.add(et)}}}let d=new hn(16761707,0,7,1.6);d.position.set(1.6,2,6.7),t.add(d),a.lamps.tuin={mat:h,light:d,base:5};let u=new Wt({color:9147546,roughness:.2,metalness:.2,emissive:16761707,emissiveIntensity:0});{let y=pt(1447962,{roughness:.45,metalness:.5});tt(.13,.17,.13,4.53,1.98,-.32,u,t,!1);for(let z of[-.07,.07])for(let W of[-.07,.07])tt(.015,.19,.015,4.53+z,1.98,-.32+W,y,t,!1);tt(.16,.03,.16,4.53,1.98-.1,-.32,y,t,!1);let I=new ot(new dr(.13,.09,4),y);I.rotation.y=Math.PI/4,I.position.set(4.53,1.98+.14,-.32),I.castShadow=!0,t.add(I),tt(.03,.03,.03,4.53,1.98+.2,-.32,y,t,!1);let N=new ot(new ki(.1,.012,6,18,Math.PI*1.3),y);N.rotation.y=Math.PI/2,N.rotation.x=.2,N.position.set(4.53,1.98+.2,-.32+.09),t.add(N),tt(.05,.12,.03,4.53,1.98+.12,-.14,y,t,!1)}let p=new hn(16761707,0,5,1.6);p.position.set(4.6,1.9,-.9),t.add(p),a.lamps.voordeur={mat:u,light:p,base:4};{let F=document.createElement("canvas");F.width=256,F.height=Math.round(256*1.2);let b=F.getContext("2d"),y=F.height;b.translate(256,0),b.scale(-1,1),b.fillStyle="#2b2f5c",b.fillRect(0,0,256,y),b.fillStyle="#e9b93a",b.fillRect(8,8,240,y-16);let I=42;b.fillStyle="#d98a2b";for(let Q=0;Q<8;Q++){let nt=(Q+.5)/8;for(let[yt,K]of[[8+nt*240,8+I/2],[8+nt*240,y-8-I/2],[8+I/2,8+nt*(y-16)],[248-I/2,8+nt*(y-16)]])b.beginPath(),b.arc(yt,K,7,0,7),b.fill()}b.fillStyle="#2f4fa8";for(let Q=0;Q<8;Q++){let nt=Q/8;for(let[yt,K]of[[8+nt*240,8+I/2],[8+nt*240,y-8-I/2],[8+I/2,8+nt*(y-16)],[248-I/2,8+nt*(y-16)]])b.beginPath(),b.arc(yt,K,5,0,7),b.fill()}b.fillStyle="#4caf6a";for(let[Q,nt]of[[8+I/2,8+I/2],[248-I/2,8+I/2],[8+I/2,y-8-I/2],[248-I/2,y-8-I/2]])b.beginPath(),b.arc(Q,nt,10,0,7),b.fill();b.fillStyle="#2b2f5c",b.fillRect(8+I,8+I,240-2*I,y-16-2*I),b.fillStyle="#fbfaf5",b.fillRect(12+I,12+I,232-2*I,y-24-2*I),b.font='bold italic 150px Georgia, "Times New Roman", serif',b.textAlign="center",b.textBaseline="middle",b.lineWidth=6,b.strokeStyle="#6f86c9",b.strokeText("2",256/2,y/2+6),b.fillStyle="#1c2552",b.fillText("2",256/2,y/2+6);let N=new De(F);N.colorSpace=ue,N.anisotropy=4;let z=pt(15317306,{roughness:.3}),W=new Wt({map:N,roughness:.22,metalness:.05});tt(.15,.18,.015,4.8,1.68,-.133,z,t);let et=new ot(new Xe(.15,.18),W);et.rotation.y=Math.PI,et.position.set(4.8,1.68,-.1415),t.add(et)}{let H=pt(1316118,{roughness:.4,metalness:.3}),F=new ot(new Fe(.065,.065,.05,24),H);F.rotation.x=Math.PI/2,F.position.set(4.63,1.28,-.15),F.castShadow=!0,t.add(F),tt(.03,.05,.004,4.63,1.28,-.177,pt(7041141,{metalness:.6,roughness:.3}),t,!1),tt(.055,.1,.03,5.86,1.45,-.225,H,t,!1),tt(.02,.02,.004,5.86,1.43,-.242,pt(10133670),t,!1)}let f=new fe;t.add(f),tt(5.88,.12,4.27,2.94,0,2.13,r.slab,f,!1),tt(2.2,.12,5.33,4.78,0,6.93,r.slab,f,!1),Bi(0,0,5.88,0,n,r.brick,f);let x=Bi(.125,e,3.68,e,n,r.render,f,0,.27);tt(3.805,.4,.29,1.9025,.2,e,pt(3882304,{roughness:.9}),f);let m=Bi(0,0,0,e,n,r.brick,f);Bi(5.88,0,5.88,e,n,r.brick2,f);let g=Bi(3.68,e,3.68,9.6,2.5,r.render,f);Bi(5.88,e,5.88,9.6,3.2,r.brick2,f);let w=Bi(3.68,9.6,5.63,9.6,2.5,r.render,f),M=tt(2.7,.12,5.6,4.7,2.88,6.93,r.tile,f);M.rotation.z=.29;let _=tt(.13,.12,5.6,3.42,2.5,6.93,pt(14080214,{roughness:.5}),f,!1),R=[];{let H=Math.tan(.29),F=z=>2.817+(z-4.7)*H-.01,b=z=>2.943+(z-4.7)*H,y=(z,W,et)=>{let Q=new ot(new fi(new cn(z.map(([nt,yt])=>new st(nt,yt))),{depth:et,bevelEnabled:!1}),r.render);Q.position.z=W-et/2,Q.castShadow=Q.receiveShadow=!0,f.add(Q),R.push(Q)},I=3.68+(2.5-F(3.68))/H;y([[I,2.5],[5.755,2.5],[5.755,F(5.755)]],9.6,.25);let N=4.7+(n-2.943)/H;y([[3.805,b(3.805)-.02],[N,n],[3.805,n]],e,.27)}{let H=j_(),F=(ee,Te)=>{let jt=H.clone();return jt.needsUpdate=!0,jt.repeat.set(ee/1.2,Te/1.2),pt(16777215,{map:jt,roughness:1})},b=1.555,y=3.555,I=7.6,N=9.6,z=2.3,W=(b+y)/2,et=(I+N)/2,Q=tt(y-b,z,N-I,W,z/2,et,F(2,z),f),nt=pt(9209725,{roughness:1});tt(.06,z,.06,b,z/2,I,nt,f,!1);let yt=.08;tt(y-b+2*yt,.16,N-I+2*yt,W,z+.08,et,F(2.2,.16),f),tt(y-b+2*yt+.02,.03,N-I+2*yt+.02,W,z+.175,et,pt(1710877,{roughness:.85}),f),tt(y-b+2*yt+.04,.025,.04,W,z+.18,I-yt-.01,pt(12172994,{metalness:.5,roughness:.4}),f,!1),tt(.04,.025,N-I+2*yt+.04,b-yt-.01,z+.18,et,pt(12172994,{metalness:.5,roughness:.4}),f,!1);let K=pt(1447704,{roughness:.6});tt(.8,2,.05,3.05,1,I-.02,pt(1315860),f,!1),tt(.04,.12,.04,2.73,1,I-.06,pt(10133154,{metalness:.7}),f,!1);let lt=pt(11901554,{roughness:1}),Pt=2.05,zt=1.6,St=I-.03,Zt=new ot(new ki(.16,.025,6,24),lt);Zt.position.set(Pt,zt,St),f.add(Zt);let Gt=new ot(new Fa(.14,24),pt(10466240,{metalness:.8,roughness:.1}));Gt.position.set(Pt,zt,St-.005),Gt.rotation.y=Math.PI,f.add(Gt);for(let ee=0;ee<28;ee++){let Te=ee/28*Math.PI*2,jt=ee%2?.14:.2,Ke=tt(.012,jt,.012,Pt+Math.cos(Te)*(.18+jt/2),zt+Math.sin(Te)*(.18+jt/2),St,lt,f,!1);Ke.rotation.z=Te-Math.PI/2}let te=8.67,O=1.52,_t=1.05,J=.62,it=b-.03;tt(.02,J,_t,b-.005,O,te,pt(3883336,{roughness:.2,metalness:.3}),f,!1),tt(.06,.06,_t+.12,it,O+J/2+.03,te,K,f,!1),tt(.06,.06,_t+.12,it,O-J/2-.03,te,K,f,!1),tt(.06,J,.06,it,O,te-_t/2-.03,K,f,!1),tt(.06,J,.06,it,O,te+_t/2+.03,K,f,!1);for(let ee=1;ee<6;ee++)tt(.03,J,.02,it,O,te-_t/2+ee*_t/6,K,f,!1);tt(.03,.02,_t,it,O,te,K,f,!1);let wt=pt(9069638,{roughness:1});for(let ee of[-.25,.25])tt(.16,.14,.46,b-.11,O-J/2-.02,te+ee,wt,f);let bt=pt(11120048,{roughness:.5});tt(.14,.14,.2,b-.08,2.18,7.7,bt,f);let Ht=new ot(new Fe(.04,.04,2.1,10),bt);Ht.position.set(b-.08,1.05,7.7),Ht.castShadow=!0,f.add(Ht),a.shed=Q}r.brickGable=pt(16777215,{map:Uc(10113590,3/6.13,2.2/n)});let T=new cn([[0,n],[5.88,n],[2.94,i]].map(H=>new st(H[0],H[1]))),C=[];for(let H of[-.125,e-.135]){let F=H>0,b=new ot(new fi(T,{depth:F?.27:.25,bevelEnabled:!1}),F?r.render:r.brickGable);b.position.z=H,b.castShadow=b.receiveShadow=!0,f.add(b),C.push(b)}let L=Math.atan2(i-n+.25,2.94+.35),S=Math.hypot(i-n+.25,3.29),v=e+.7;r.roof.map=kc(S,v/.9),r.tile.map=kc(2.7,5.6/.9);function E(H,F,b=r.roof){let y=new fe;y.position.set(H?(2.94-.35)/2:(2.94+6.23)/2,(n-.25+i)/2+.05,e/2),y.rotation.z=H?L:-L,tt(S,.14,v,0,0,0,b,y);for(let I of[-v/2,v/2])tt(S,.32,.07,0,-.08,I,r.yellow,y);return F.add(y),y}let U=E(!0,f),k=E(!1,f),B=[];{let H=pt(1908256,{roughness:.7}),F=e/2+.24;for(let b of[U,k]){tt(S-.1,.02,.2,.05,-.08,F,r.yellow,b,!1);for(let y of[-.32,-.08,.16,.38])tt(.13,.16,.24,y*S,-.17,F,H,b)}}{let H=pt(9278102,{metalness:.35,roughness:.5}),F=pt(14474973,{roughness:.45});B.push(tt(.2,.16,v,-.42,2.92,e/2,H,f)),B.push(tt(.3,.24,.26,-.4,2.8,e+.18,H,f));let b=new ui([[-.4,2.68,e+.2],[-.4,2.45,e+.22],[-.1,2.25,e+.22],[.25,2.05,e+.22],[.27,1.7,e+.22],[.27,.05,e+.22]].map(z=>new P(...z))),y=new ot(new Zn(b,40,.045,10,!1),F);y.castShadow=!0,f.add(y),B.push(y);for(let z of[.6,1.4,2])B.push(tt(.12,.03,.09,.27,z,e+.18,pt(7041141),f,!1));let I=pt(6968384,{roughness:1}),N=Ls(91);for(let z=0;z<11;z++){let W=[],et=.27+(N()-.5)*.3,Q=.05,nt=e+.2,yt=1.2+N()*2;for(;Q<yt;)W.push(new P(et,Q,nt)),Q+=.15+N()*.15,et+=(N()-.5)*.45,et=Math.max(-.05,Math.min(1.4,et)),nt=e+.16+N()*.08;for(let lt=0;lt<4;lt++)et+=(N()-.5)*.5,Q+=(N()-.6)*.3,W.push(new P(et,Q,e+.16+N()*.1));let K=new ot(new Zn(new ui(W),W.length*4,.004+N()*.006,4,!1),I);f.add(K),B.push(K)}}let q=pt(16777215,{map:kc(1,v/.42),roughness:.92});(H=>{let F=new ot(new Fe(.13,.13,v,10,1,!1,0,Math.PI),q);F.rotation.x=Math.PI/2,F.rotation.y=Math.PI/2,F.position.set(2.94,i+.12,e/2),F.castShadow=!0,H.add(F)})(f);let at=pt(12112096,{roughness:.06,metalness:.35}),j=pt(3817028,{roughness:.55,metalness:.3}),mt=(H,F,b)=>{tt(.78-2*.07,.04,.5-2*.07,H,.11,F,at,b,!1),tt(.78,.08,.07,H,.12,F-.5/2+.07/2,j,b),tt(.78,.08,.07,H,.12,F+.5/2-.07/2,j,b),tt(.07,.08,.5-2*.07,H-.78/2+.07/2,.12,F,j,b),tt(.07,.1,.5-2*.07,H+.78/2-.07/2,.12,F,j,b)};mt(.2,-1.5,U),mt(-.1,.27,k),tt(.1,1.3,.08,2.94,5.75,-.36,r.yellow,f),tt(1.7,.1,.08,2.94,5.35,-.36,r.yellow,f);let xt=new fe;f.add(xt);{let H=pt(1842464,{roughness:.45,metalness:.45}),F=2.53,b=.4,y=6.28,I=(W,et,Q,nt,yt=H)=>{let K=new ot(new Fe(W,et,Q,20),yt);return K.position.set(F,nt,b),K.castShadow=!0,xt.add(K),K};I(.095,.095,.75,y+.175),I(.1,.22,.4,y),I(.135,.135,.05,y+.3),I(.105,.105,.07,y+.53);for(let W of[0,2.1,4.2]){let et=new ot(new Fe(.008,.008,.1,4),H);et.position.set(F+Math.cos(W)*.09,y+.61,b+Math.sin(W)*.09),xt.add(et)}let N=new ot(new dr(.2,.1,20),H);N.position.set(F,y+.7,b),N.castShadow=!0,xt.add(N);let z=new Re;z.position.set(F,y+.62,b),xt.add(z),a.chimneyTop=z,tt(.75,.02,.62,(F-1.295)/Math.cos(L)-.02,.08,b-e/2,pt(8225415,{roughness:.6,metalness:.3}),U,!1)}let Et=tt(1.3,1.35,1.47,.85,3.95,2.4,r.render,f),Bt=tt(1.5,.12,1.7,.8,4.68,2.4,pt(2895668),f),Kt=pt(1447706,{roughness:.4,metalness:.5});for(let H=0;H<4;H++){let F=(H-1.5)*1.15;tt(1.72,.05,1.11,-1.55,.11,F,Kt,k),a.panels.push(tt(1.66,.052,1.05,-1.55,.112,F,r.panel,k,!1))}{let H=(y,I,N)=>new P(y,I,N);k.updateMatrix();let F=(y,I)=>H(y,.13,I).applyMatrix4(k.matrix),b=e-.25;a.flows={solar:[F(-.6,-2.25),F(-.6,b-e/2),F(S/2-.12,b-e/2),H(6.08,n-.45,b),H(6.08,.55,b),H(5.8,.55,b)],grid:[H(4.65,.08,-3),H(4.65,.08,-.42),H(4.65,.5,-.22),H(4.65,.5,.02)],solarLabel:H(6.1,1.9,b),gridLabel:H(4.65,.35,-1.4)}}let $=new fe;t.add($);let ct=[],At=[],ht=(H,F,b,y,I,N,z)=>{let W=new Wt({color:1844786,roughness:.2,metalness:.3,emissive:16757596,emissiveIntensity:0}),et=z==="z"?[I+.14,N+.14,.05]:[.05,N+.14,I+.14],Q=z==="z"?[I,N,.07]:[.07,N,I],nt=tt(...et,F,b,y,z==="z"?r.yellow:r.frame,$,!1),yt=tt(...Q,F,b,y,W,$,!1);(a.wins[H]=a.wins[H]||[]).push(W);let K={room:H,m:W,gl:yt,fr:nt};return At.push(K),K},Ct=pt(14263610);ht("woonkamer",1.43,1.6,-.14,1.13,1.55,"z"),ht("woonkamer",3.17,1.6,-.14,.96,1.55,"z");for(let H of[.95,1.43,1.9,2.75,3.17,3.6])tt(.16,.3,.04,H,2.62,-.15,Ct,$,!1);ht("entree",5.42,2.47,-.14,.8,.36,"z");{let b=pt(1784370,{roughness:.45}),y=-.15-.035;tt(.8,2.15,.07,5.42,1.075,-.15,b,$,!1),tt(.58,.62,.02,5.42,1.73,y-.002,pt(14673384,{roughness:.6,metalness:.05}),$,!1);for(let[z,W,et,Q]of[[.66,.05,0,2.065],[.66,.05,0,1.395],[.05,.72,-.31,1.73],[.05,.72,.31,1.73],[.5,.04,0,.98],[.5,.04,0,.5],[.04,.5,-.23,.74],[.04,.5,.23,.74]])tt(z,W,.025,5.42+et,Q,y-.01,b,$,!1);tt(.3,.32,.03,5.42,.74,y-.008,b,$,!1);let I=pt(14014682,{metalness:.85,roughness:.25});tt(.34,.07,.015,5.42,1.3,y-.008,I,$,!1),tt(.28,.02,.01,5.42,1.3,y-.017,pt(10133154,{metalness:.8,roughness:.3}),$,!1);let N=new ot(new Pn(.035,14,10),I);N.position.set(5.42-.3,1.3,y-.05),$.add(N),tt(.025,.03,.035,5.42-.3,1.3,y-.02,I,$,!1),tt(.02,.06,.01,5.42-.33,1.15,y-.005,I,$,!1),tt(.11,2.75,.09,5.42-.46,1.375,-.165,r.yellow,$,!1),tt(.06,2.75,.09,5.42+.43,1.375,-.165,r.yellow,$,!1),tt(.975,.08,.09,5.42-.0275,2.2,-.165,r.yellow,$,!1),tt(.975,.1,.09,5.42-.0275,2.75,-.165,r.yellow,$,!1),tt(1.15,.14,.38,5.42,.07,-.32,pt(9407352,{roughness:1}),$)}let Ot=(H,F,b,y)=>{let I=b*.9;for(let N=0;N<y;N++){let z=(N-(y-1)/2)/(y-1)*.95*Math.asin(b/2/I)*2,W=tt(.1,.24,.04,H+Math.sin(z)*I,F+Math.cos(z)*I-I,-.14,Ct,$,!1);W.rotation.z=-z}};Ot(5.42,2.98,1.1,5),Ot(2.94,4.82,.75,3);for(let[H,F]of[[1.43,1.13],[3.17,.96]])tt(F+.24,.06,.13,H,.8,-.19,pt(2500650,{roughness:.6}),$);tt(.8,.05,.1,2.94,3.4,-.18,pt(2500650,{roughness:.6}),$);{let H=new fe;t.add(H);let F=pt(10262672,{roughness:.95});tt(4.55,.1,.06,2.45,.1,-.68,F,H),tt(.06,.1,.55,.2,.1,-.41,F,H),tt(.06,.1,.55,4.7,.1,-.41,F,H),tt(4.44,.06,.5,2.45,.08,-.4,pt(4010023,{roughness:1}),H,!1);let b=[7307364,6452566,8096368].map(z=>pt(z,{roughness:1})),y=pt(10190800,{roughness:.8}),I=pt(6969928,{roughness:1}),N=z=>{let W=Math.sin(z*57.3)*9731.7;return W-Math.floor(W)};for(let z=0;z<12;z++){let W=.45+z*.36+(N(z)-.5)*.12,et=-.4+(N(z+9)-.5)*.14,Q=.12+N(z+3)*.07,nt=new ot(new Pn(Q,9,7),z%6===4?I:b[z%3]);if(nt.position.set(W,.11+Q*.55,et),nt.scale.y=.75,nt.castShadow=!0,H.add(nt),z%6!==4)for(let yt=0;yt<9;yt++){let K=N(z*11+yt)*6.28,lt=.25+N(z*7+yt)*.5,Pt=new ot(new Fe(.012,.016,.09,5),y);Pt.position.set(W+Math.cos(K)*Q*lt,.11+Q*.95+.03,et+Math.sin(K)*Q*lt),Pt.rotation.set(Math.sin(K)*.3,0,Math.cos(K)*.3),H.add(Pt)}}}ht("slaapkamer",2.94,4,-.14,.6,1.15,"z"),ht("overloop",3.2,3.95,e+.14,.5,.9,"z");let Ut=1.9;ht("woonkamer",Ut,1.55,e+.14,1.5,1.4,"z");let Qt=(()=>{let H=document.createElement("canvas");H.width=128,H.height=256;let F=H.getContext("2d"),b=Ls(5);for(let I=0;I<256;I+=4){let N=48+b()*14;F.fillStyle=`hsl(${32+b()*6},${48+b()*12}%,${N}%)`,F.fillRect(0,I,128,3),F.fillStyle="rgba(60,35,15,.55)",F.fillRect(0,I+3,128,1)}F.fillStyle="rgba(70,45,20,.35)";for(let I of[30,98])F.fillRect(I,0,2,256);let y=new De(H);return y.colorSpace=ue,y.wrapS=y.wrapT=We,y})(),rt=(H,F,b,y,I,N,z)=>{let W=F-b/2,et=b*.34,Q=b*.14,nt=b-et-Q,yt=W+Q+nt/2;z.fr.visible=!1;let K=y+N*.03;tt(I+.14,.07,.06,H,F+b/2+.035,K,r.yellow,$,!1),tt(I+.14,.07,.06,H,F-b/2-.035,K,r.yellow,$,!1),tt(.07,b,.06,H-I/2-.035,F,K,r.yellow,$,!1),tt(.07,b,.06,H+I/2+.035,F,K,r.yellow,$,!1),z.gl.position.z=y+N*.004,z.gl.scale.z=.1;let lt=Qt.clone();lt.needsUpdate=!0,lt.repeat.set(1,nt/.5);let Pt=new Wt({map:lt,roughness:.95,emissive:16757596,emissiveMap:lt,emissiveIntensity:0});a.wins[z.room].push(Pt);let zt=tt(I,nt,.012,H,yt,y+N*.016,Pt,$,!1),St=tt(I,.04,.02,H,yt+nt/2,y+N*.02,pt(9069622),$,!1),Zt=tt(I,.03,.02,H,yt-nt/2,y+N*.02,pt(9069622),$,!1);(a.blinds=a.blinds||[]).push({pane:zt,rt:St,rb:Zt,t:lt,y0:W,h:b,top:et,bot:Q,bh0:nt}),tt(I,b,.01,H,F,y+N*.05,new Wt({color:11125462,transparent:!0,opacity:.18,roughness:.05,metalness:.3,depthWrite:!1}),$,!1)};a.setBlinds=H=>{for(let F of a.blinds||[]){let b=F.top*(1-H)+.02*H,y=F.bot*(1-H)+.02*H,I=F.h-b-y,N=F.y0+y+I/2;F.pane.scale.y=I/F.bh0,F.pane.position.y=N,F.t.repeat.y=I/.5,F.rt.position.y=N+I/2,F.rb.position.y=N-I/2}};let ut=At.filter(H=>H.room==="woonkamer");rt(1.43,1.6,1.55,-.125,1.13,-1,ut[0]),rt(3.17,1.6,1.55,-.125,.96,-1,ut[1]),rt(Ut,1.55,1.4,e+.135,1.5,1,ut[2]);let D=ht("keuken",3.53,1.08,5,.8,2.05,"x"),It=ht("keuken",3.53,1.6,6.72,.95,1,"x");{let H=pt(2044720,{roughness:.5}),F=pt(2303014,{roughness:.6}),b=(et,Q,nt,yt,K,lt=.05)=>{tt(nt,lt,.03,et,Q+yt/2-lt/2,K,H,$,!1),tt(nt,lt,.03,et,Q-yt/2+lt/2,K,H,$,!1),tt(lt,yt,.03,et-nt/2+lt/2,Q,K,H,$,!1),tt(lt,yt,.03,et+nt/2-lt/2,Q,K,H,$,!1)},y=(et,Q,nt,yt,K,lt=.05)=>{tt(.03,lt,nt,K,Q+yt/2-lt/2,et,H,$,!1),tt(.03,lt,nt,K,Q-yt/2+lt/2,et,H,$,!1),tt(.03,yt,lt,K,Q,et-nt/2+lt/2,H,$,!1),tt(.03,yt,lt,K,Q,et+nt/2-lt/2,H,$,!1)},I=e+.205;b(Ut,1.55,1.5,1.4,I,.06),tt(.05,1.4,.03,Ut+.37,1.55,I,H,$,!1),tt(.38,.05,.03,Ut+.56,1.95,I,H,$,!1),b(Ut+.56,1.55,.32,1.28,I+.01,.035),tt(1.74,.06,.16,Ut,.8,e+.21,F,$),b(3.2,3.95,.5,.9,e+.19,.045),tt(.66,.05,.12,3.2,3.45,e+.2,F,$),D.fr.material=r.yellow,It.fr.material=r.yellow;let N=3.475;y(6.72,1.6,.95,1,N),tt(.03,1,.05,N,1.6,6.72,H,$,!1),tt(.1,.05,1.17,3.46,1.06,6.72,F,$),y(5,1.08,.8,2.05,N,.08),tt(.03,.82,.72,N,.47,5,H,$,!1);let z=pt(13619924,{metalness:.8,roughness:.3});tt(.02,.22,.04,N-.025,1.05,4.7,z,$,!1),tt(.07,.02,.02,N-.06,1.1,4.7,z,$,!1),tt(.07,.02,.14,N-.09,1.1,4.76,z,$,!1),tt(.03,.35,5.33,3.535,.175,6.94,F,$,!1);let W=pt(9069638,{roughness:1});for(let et of[1.4,1.78])tt(.14,.13,.5,3.47,et,5.88,W,$),tt(.02,.02,.02,3.53,et+.12,5.7,F,$,!1),tt(.02,.02,.02,3.53,et+.12,6.06,F,$,!1);B.forEach(et=>ct.push(et))}ht("kantoor",.18,3.95,2.4,1.1,.85,"x");let dt=tu(t,e),Tt=[m,g,M,_,...R,C[1],U,xt,Et,Bt,...ct];$.children.forEach(H=>{let F=H.position;(F.z>e-.3||F.z>0&&F.x>3.4&&F.x<3.7||F.x<.4&&F.y>3)&&Tt.push(H)});let gt=[[x,1],[w,1],[l,.6]];gt.forEach(([H])=>{H.userData.h0=H.scale.y,H.userData.y0=H.position.y}),a.interior=dt,a.setInterior=H=>{Tt.forEach(b=>{b.visible=!H}),gt.forEach(([b,y])=>{let I=b.geometry.parameters.height;b.scale.y=H?y/I:1,b.position.y=H?y/2:b.userData.y0}),dt.group.visible=H;let F=l.userData.cap;F&&(F.position.y=(H?.6:1.9)+.03)};for(let[H,F]of Object.entries(Fc)){let b=new hn(16758887,0,6,1.8);b.position.set(F.x+F.w/2,(F.f?2.75:0)+1.6,F.z+F.d/2),t.add(b),a.rooms[H]={light:b,base:H==="berging"?3:5}}return a.panelTilt=L*180/Math.PI,a.panelAzimuth=270,a}var zc={x0:-4.55,x1:4.75,z0:-8.45,z1:10.4};function J_(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let i=0;i<64;i++){let r=Math.hypot(i-32+.5,n-32+.5)/32,a=r>=1?0:Math.pow(1-r,1.8),o=(n*64+i)*4;t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(a*255)}let e=new Di(t,64,64,$e);return e.magFilter=e.minFilter=Ye,e.generateMipmaps=!1,e.needsUpdate=!0,e}var Ja=6.5,fu=24,Ka=class{constructor(t,e){this.world=t,this.anchor=e,this.on=!1,this.g=new fe,this.g.visible=!1,t.add(this.g);let n=J_();this.v=new P,this.P=[];for(let i=0;i<fu;i++){let r=new In({map:n,color:14473426,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),a=new Yn(r);a.visible=!1,this.g.add(a),this.P.push({s:a,m:r,age:i/fu*Ja,live:!1,dx:0,dz:0,sp:1})}}set(t){this.on=!!t}tick(t,e,n=0,i=250,r=!1,a=!1){let o=this.P.some(m=>m.live);if(!this.on&&!o){this.g.visible=!1;return}this.g.visible=!a;let l=this.anchor.getWorldPosition(this.v);this.world.worldToLocal(l);let c=(i+180)*Math.PI/180,h=Math.sin(c),d=-Math.cos(c),u=.8+.2*Math.sin(t/900),p=(.12+1.5*n)*u,f=.5*(1-.45*n),x=r?8159110:14473426;for(let m of this.P){if(m.age+=e,m.age>=Ja&&(m.age-=Ja,m.live=this.on,m.live&&(m.s.position.copy(l),m.dx=(Math.random()-.5)*.12,m.dz=(Math.random()-.5)*.12,m.sp=.8+Math.random()*.4)),m.s.visible=m.live,!m.live)continue;let g=m.age/Ja;m.s.position.x+=(h*p*g+m.dx)*e,m.s.position.z+=(d*p*g+m.dz)*e,m.s.position.y+=f*m.sp*(1-.5*g)*e;let w=.25+g*1.9;m.s.scale.set(w,w,1),m.m.opacity=.55*Math.pow(Math.sin(Math.PI*Math.min(1,g*1.15)),.8)*(r?.6:1),m.m.color.setHex(x)}}};var se=(s,t)=>s+Math.random()*(t-s);function K_(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let i=0;i<64;i++){let r=Math.hypot(i-32+.5,n-32+.5)/32,a=r>=1?0:Math.pow(1-r,1.6),o=(n*64+i)*4;t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(a*255)}let e=new Di(t,64,64,$e);return e.magFilter=e.minFilter=Ye,e.generateMipmaps=!1,e.needsUpdate=!0,e}var br=class{constructor(t,e,n){this.n=t,this.w=e/2;let i=new we;this.pos=new Float32Array(t*8*3);let r=new(t*8>65535?Uint32Array:Uint16Array)(t*12);for(let a=0;a<t;a++)for(let o=0;o<2;o++){let l=a*8+o*4,c=a*12+o*6;r.set([l,l+1,l+2,l+2,l+1,l+3],c)}i.setAttribute("position",new Ee(this.pos,3)),i.setIndex(new Ee(r,1)),this.mesh=new ot(i,n),this.mesh.frustumCulled=!1}update(t,e=this.n){let n=this.pos,i=this.w;for(let r=0;r<this.n;r++){let a=r*24;if(r>=e){n.fill(0,a,a+24);continue}let o=t[r*6],l=t[r*6+1],c=t[r*6+2],h=t[r*6+3],d=t[r*6+4],u=t[r*6+5],p=h-o,f=d-l,x=u-c,m=-x,g=0,w=p,M=Math.hypot(m,w);M<1e-6&&(m=1,w=0,M=1),m*=i/M,w*=i/M;let _=f*w-x*g,R=x*m-p*w,T=p*g-f*m;M=Math.hypot(_,R,T)||1,_*=i/M,R*=i/M,T*=i/M,n[a]=o+m,n[a+1]=l+g,n[a+2]=c+w,n[a+3]=o-m,n[a+4]=l-g,n[a+5]=c-w,n[a+6]=h+m,n[a+7]=d+g,n[a+8]=u+w,n[a+9]=h-m,n[a+10]=d-g,n[a+11]=u-w,n[a+12]=o+_,n[a+13]=l+R,n[a+14]=c+T,n[a+15]=o-_,n[a+16]=l-R,n[a+17]=c-T,n[a+18]=h+_,n[a+19]=d+R,n[a+20]=u+T,n[a+21]=h-_,n[a+22]=d-R,n[a+23]=u-T}this.mesh.geometry.attributes.position.needsUpdate=!0}},Oc=(s,t={})=>new on({color:s,transparent:!0,opacity:0,depthWrite:!1,fog:!1,side:Ae,...t}),Qa=class{constructor(t,e,n,i){this.scene=t,this.world=e,this.B=n,this.trees=i||[],this.s={rain:0,snow:0,hail:0,fog:0,wind:0,windDir:250,clouds:0,lightning:0},this.cur={rain:0,snow:0,hail:0,fog:0,wind:0,clouds:0},this.trees.forEach(u=>{u.bx=u.crown.position.x,u.bz=u.crown.position.z,u.ph=Math.random()*6});let r=1.2;this.box={x0:n.x0-r,x1:n.x1+r,z0:n.z0-r,z1:n.z1+r,y0:-.1,y1:9.2},this.N=1400,this.drops=new Float32Array(this.N*3),this.speed=new Float32Array(this.N);for(let u=0;u<this.N;u++)this._spawn(u,!0);this.rainPos=new Float32Array(this.N*6),this.rainMat=Oc(12375807),this.rainR=new br(this.N,.022,this.rainMat),this.rain=this.rainR.mesh,this.rain.visible=!1,e.add(this.rain),this.M=46,this.streak=[],this.strPos=new Float32Array(this.M*6),this.strMat=Oc(16777215),this.strR=new br(this.M,.022,this.strMat),this.streaks=this.strR.mesh,this.streaks.visible=!1,e.add(this.streaks);for(let u=0;u<this.M;u++)this.streak.push({u:se(-1,1),v:se(-1,1),y:se(.6,9),len:se(1.2,3.2),sp:se(.7,1.3)});let a=K_();this.puffs=[];for(let u=0;u<16;u++){let p=new Yn(new In({map:a,color:14673388,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));p.userData={kind:"fog",x:se(this.box.x0,this.box.x1),z:se(this.box.z0,this.box.z1),y:se(.3,2.6),s:se(6,10),sp:se(.15,.4)},p.visible=!1,e.add(p),this.puffs.push(p)}for(let u=0;u<9;u++){let p=new Yn(new In({map:a,color:13226202,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));p.userData={kind:"cloud",x:se(this.box.x0-3,this.box.x1+3),z:se(this.box.z0-3,this.box.z1+3),y:se(10.5,12.5),s:se(7,11),sp:se(.3,.6)},p.renderOrder=5,p.visible=!1,e.add(p),this.puffs.push(p)}this.fogObj=new Aa(10134445,0),this.flash=new hn(14214399,0,120,1.2),this.flash.position.set(0,16,0),e.add(this.flash),this.boltMat=Oc(15922943,{toneMapped:!1}),this.boltR=new br(16,.07,this.boltMat),this.boltSeg=new Float32Array(16*6),this.bolt=this.boltR.mesh,this.bolt.visible=!1,e.add(this.bolt),this.nextFlash=0,this.flashT=-1e9;let o=220,l=new Float32Array(o*3),c=(n.x0+n.x1)/2,h=(n.z0+n.z1)/2;for(let u=0;u<o;u++){let p=se(0,Math.PI*2),f=se(13,17);l[u*3]=c+Math.sin(p)*f,l[u*3+1]=se(5,11),l[u*3+2]=h-Math.cos(p)*f}let d=new we;d.setAttribute("position",new Ee(l,3)),this.starMat=new cr({color:16777215,size:.09,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}),this.stars=new Ia(d,this.starMat),this.stars.visible=!1,e.add(this.stars)}_strike(t){let e=this.box,n=se(e.x0-4,e.x1+4),i=se(e.z0-4,e.z0+2),r=[],a=n,o=i;for(let c=15;c>6;c-=se(.6,1.3))r.push(a,c,o),a+=se(-.6,.6),o+=se(-.4,.4);let l=Math.min(16,r.length/3-1);for(let c=0;c<l;c++)this.boltSeg.set(r.slice(c*3,c*3+6),c*6);this.boltR.update(this.boltSeg,l),this.flash.position.set(n,13,i),this.flashT=t}_spawn(t,e){let n=this.box,i=this.drops;i[t*3]=se(n.x0,n.x1),i[t*3+1]=e?se(n.y0,n.y1):n.y1+se(0,.6),i[t*3+2]=se(n.z0,n.z1),this.speed[t]=se(.85,1.15)}set(t){Object.assign(this.s,t)}get active(){let t=this.cur;return t.rain+t.snow+t.fog+t.wind+t.clouds>.01}tick(t,e,n){let i=this.s,r=this.cur,a=Math.min(1,e*.8);for(let _ of Object.keys(r))r[_]+=((i[_]||0)-r[_])*a;let o=this.box,l=(i.windDir+180)*Math.PI/180,c=Math.sin(l),h=-Math.cos(l),d=.75+.25*Math.sin(t/900)+.15*Math.sin(t/310),u=Math.max(r.rain,r.snow,r.hail),p=r.snow>Math.max(r.rain,r.hail),f=!p&&r.hail>r.rain;if(this.rain.visible=u>.02,this.rain.visible){let _=Math.floor(this.N*Math.min(1,u)*(f?.6:1)),R=p?2.2:f?20:15,T=(p?1.6:4)*r.wind*d,C=p?.08:f?.14:.45,L=this.rainPos,S=this.drops;this.rainMat.color.set(p||f?16777215:n?9413832:12375807),this.rainMat.opacity=(p?.85:f?.9:.4)*Math.min(1,u*1.5);for(let v=0;v<this.N;v++){if(v>=_){L.fill(0,v*6,v*6+6);continue}let E=this.speed[v];S[v*3+1]-=R*E*e,S[v*3]+=T*c*e,S[v*3+2]+=T*h*e,p&&(S[v*3]+=Math.sin(t/500+v)*.3*e),(S[v*3+1]<o.y0||S[v*3]<o.x0-2||S[v*3]>o.x1+2||S[v*3+2]<o.z0-2||S[v*3+2]>o.z1+2)&&this._spawn(v,!1);let U=S[v*3],k=S[v*3+1],B=S[v*3+2],q=C/R;L[v*6]=U,L[v*6+1]=k,L[v*6+2]=B,L[v*6+3]=U-T*c*q*1.5,L[v*6+4]=k+C,L[v*6+5]=B-T*h*q*1.5}this.rainR.update(this.rainPos,_)}i.lightning>0&&t>this.nextFlash&&(this._strike(t),this.nextFlash=t+se(3500,9e3));let x=t-this.flashT,m=x<420,g=m?x<80?1:x<140?.25:x<220?.9:Math.max(0,1-(x-220)/200):0;this.flash.intensity=g*900,this.bolt.visible=m&&x<260,this.boltMat.opacity=g;let w=n?Math.max(0,1-r.clouds*1.6)*(1-r.fog):0;if(this.stars.visible=w>.02,this.stars.visible&&(this.starMat.opacity=w*(.75+.25*Math.sin(t/700))),this.streaks.visible=r.wind>.05,this.streaks.visible){this.strMat.opacity=.32*Math.min(1,r.wind*1.4)*(n?.5:1);let _=14,R=(o.x0+o.x1)/2,T=(o.z0+o.z1)/2,C=this.strPos,L=-h,S=c;for(let v=0;v<this.M;v++){let E=this.streak[v];E.u+=e*E.sp*(.35+.9*r.wind)*d/1.2,E.u>1&&(E.u=-1,E.v=se(-1,1),E.y=se(.6,9));let U=R+c*E.u*_+L*E.v*_*.8,k=T+h*E.u*_+S*E.v*_*.8,B=E.y+Math.sin(t/400+v)*.15;C[v*6]=U,C[v*6+1]=B,C[v*6+2]=k,C[v*6+3]=U-c*E.len,C[v*6+4]=B,C[v*6+5]=k-h*E.len}this.strR.update(this.strPos)}let M=.04+.32*r.wind;for(let _ of this.trees){let R=Math.sin(t/(520-200*r.wind)+_.ph)*M*d;_.crown.position.x=_.bx+c*(M*.6+R),_.crown.position.z=_.bz+h*(M*.6+R)}for(let _ of this.puffs){let R=_.userData,T=R.kind==="cloud",C=T?r.clouds:r.fog;if(_.visible=C>.02,!_.visible)continue;R.x+=c*R.sp*(.4+r.wind)*e,R.z+=h*R.sp*(.4+r.wind)*e;let L=o.x1-o.x0+8,S=o.z1-o.z0+8;R.x>o.x1+4&&(R.x-=L),R.x<o.x0-4&&(R.x+=L),R.z>o.z1+4&&(R.z-=S),R.z<o.z0-4&&(R.z+=S),_.position.set(R.x,R.y,R.z),_.scale.setScalar(R.s),_.material.opacity=(T?.5:.28)*C,_.material.color.set(n?T?3817808:4870752:T?r.rain>.2?10134189:14870510:14673388)}r.fog>.02?(this.fogObj.color.set(n?1777704:8226449),this.fogObj.density=.018*r.fog,this.scene.fog=this.fogObj):this.scene.fog&&(this.scene.fog=null)}};function Bc(s,t={}){if(!s)return{rain:0,snow:0,hail:0,fog:0,wind:0,clouds:0,lightning:0};let e=s.state,n=s.attributes||{},i=Number(t.windKmh??n.wind_speed);!t.windKmh&&/m\/s/.test(n.wind_speed_unit||"")&&(i*=3.6);let r={rain:0,snow:0,hail:0,fog:0,wind:0,clouds:0,lightning:0,windDir:Number(n.wind_bearing)||250,sunny:!1};["rainy","lightning-rainy"].includes(e)&&(r.rain=.55),e==="pouring"&&(r.rain=1),e==="snowy"&&(r.snow=.8),e==="snowy-rainy"&&(r.rain=.4,r.snow=.4),e==="hail"&&(r.hail=.9),["lightning","lightning-rainy"].includes(e)&&(r.lightning=1),e==="fog"&&(r.fog=1),["cloudy","rainy","pouring","lightning-rainy","snowy","snowy-rainy","hail","lightning"].includes(e)&&(r.clouds=.9),["partlycloudy","windy-variant"].includes(e)&&(r.clouds=.45),["sunny","clear-night"].includes(e)&&(r.sunny=!0),isNaN(i)||(r.wind=Math.max(0,Math.min(1,(i-25)/40))),["windy","windy-variant"].includes(e)&&(r.wind=Math.max(r.wind,.6));let a=Number(n.visibility);return!isNaN(a)&&a<2&&!r.fog&&(r.fog=Math.min(1,(2-a)/1.5)),r}var Q_=1.5,pu={house:{pos:[14,40,42],target:[0,1.6,1.2]},garden:{pos:[14,40,42],target:[0,1.6,1.2]},street:{pos:[19.5,13.5,-31.5],target:[0,4.2,-3]},solar:{pos:[-38,32,6],target:[0,4.2,-2.5]},top:{pos:[2,46,10],target:[0,0,0]},interior:{pos:[27,27,17],target:[-.6,2.2,-.8]}},to=class{constructor(t){this.container=t,this.solarLevel=0,this.night=!1,this.view="house",this._anim=null,this._running=!1,this.levels={};let e=this.renderer=new Ta({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.outputColorSpace=ue,e.toneMapping=mc,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=pc,t.appendChild(e.domElement),e.domElement.style.display="block",this.scene=new Ms,this.camera=new Be(32,1,.5,400);let n=this.controls=new Ya(this.camera,e.domElement);n.enableDamping=!0,n.dampingFactor=.08,n.minDistance=14,n.maxDistance=80,n.maxPolarAngle=Math.PI*.47,n.enablePan=!1,n.autoRotateSpeed=.35,n.addEventListener("start",()=>{this._userTs=performance.now(),n.autoRotate=!1});let i=new ws(e);this.scene.environment=i.fromScene(new Za,.04).texture,i.dispose(),this.scene.environmentIntensity=.45,this.hemi=new Oa(14674175,4864552,1.1),this.scene.add(this.hemi);let r=this.sun=new Ha(16773336,2.4);r.position.set(14,30,22),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:100}),r.shadow.bias=-4e-4,r.shadow.normalBias=.03,this.scene.add(r),this.scene.add(r.target),this._buildWorld(),this._buildSky();try{this.fx=new Qa(this.scene,this.world,zc,this.house.trees)}catch{this.fx=null}this.wx={clouds:0,rain:0,fog:0};try{this.smoke=this.house.chimneyTop?new Ka(this.world,this.house.chimneyTop):null}catch{this.smoke=null}this.fire=!1,this._buildFlows(),this.setNight(!1),this.setView("house",!0),this._ro=new ResizeObserver(()=>this.resize()),this._ro.observe(t),this.resize()}_buildWorld(){let t=this.world=new fe;t.scale.setScalar(Q_),this.scene.add(t);let e=zc,n=e.x1-e.x0+.6,i=e.z1-e.z0+.6,r=(e.x0+e.x1)/2,a=(e.z0+e.z1)/2,o=new ot(new pi(n+1.2,1.1,i+1.2,6,.5),new Wt({color:15330545,roughness:.55}));o.position.set(r,-.85,a),o.receiveShadow=!0,t.add(o);let l=new ot(new pi(n+.2,.55,i+.2,4,.2),new Wt({color:5915442,roughness:1}));l.position.set(r,-.27,a),t.add(l);let c=new ot(new pi(n,.1,i,3,.05),new Wt({color:3817027,roughness:.95}));c.position.set(r,-.05,a),c.receiveShadow=!0,t.add(c);let h=this.house=uu();t.add(h.root),h.root.traverse(d=>{d.isMesh&&d.material&&d.material.userData.cloned})}_glowTex(t,e){let n=document.createElement("canvas");n.width=n.height=128;let i=n.getContext("2d"),r=i.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,t),r.addColorStop(.22,t),r.addColorStop(.3,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let a=new De(n);return a.colorSpace=ue,a}_buildSky(){let t=(e,n)=>{let i=new Yn(new In({map:e,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return i.scale.setScalar(n),i.visible=!1,i.renderOrder=-1,this.scene.add(i),i};this.sunSprite=t(this._glowTex("rgba(255,236,170,1)","rgba(255,200,87,.28)"),7),this._moonCanvas=document.createElement("canvas"),this._moonCanvas.width=this._moonCanvas.height=128,this._moonTex=new De(this._moonCanvas),this._moonTex.colorSpace=ue,this.moonSprite=t(this._moonTex,3.4),this.moonGlow=t(this._glowTex("rgba(220,230,255,.0)","rgba(190,210,255,.16)"),9),this._moonPhase=-1}_drawMoon(t){let e=this._moonCanvas.getContext("2d"),n=46,i=64,r=Math.cos(2*Math.PI*t),a=t<.5;e.clearRect(0,0,128,128),e.beginPath(),e.arc(i,i,n,0,Math.PI*2),e.fillStyle="rgba(60,70,95,.55)",e.fill();let o=`M${i} ${i-n} A${n} ${n} 0 0 ${a?1:0} ${i} ${i+n} A${Math.abs(r)*n} ${n} 0 0 ${a?r>0?0:1:r>0?1:0} ${i} ${i-n}Z`,l=e.createRadialGradient(i-12,i-14,4,i,i,n);l.addColorStop(0,"#fffbe9"),l.addColorStop(1,"#ddd3b0"),e.fillStyle=l,e.fill(new Path2D(o)),this._moonTex.needsUpdate=!0}_skyPos(t,e){let n=t*Math.PI/180,i=Math.max(e,4)*Math.PI/180,r=18;return new P(Math.sin(n)*Math.cos(i)*r,5+Math.sin(i)*5.5,-Math.cos(n)*Math.cos(i)*r)}setSky(t,e){if(this._lastSky=[t,e],!this.sunSprite)return;let n=this.wx||{},i=!!t&&t.alt>-1&&(n.clouds||0)<.6&&(n.fog||0)<.4&&Math.max(n.rain||0,n.snow||0,n.hail||0)<.2;this.sunSprite.visible=i,i&&this.sunSprite.position.copy(this._skyPos(t.az,t.alt));let r=!!e&&e.alt>0&&(this.night||t&&t.alt<12);if(this.moonSprite.visible=this.moonGlow.visible=r,r){let a=this._skyPos(e.az,e.alt);this.moonSprite.position.copy(a),this.moonGlow.position.copy(a),Math.abs(e.phase-this._moonPhase)>.01&&(this._moonPhase=e.phase,this._drawMoon(e.phase))}if(this.night&&e&&e.alt>0){let a=e.az*Math.PI/180,o=Math.max(e.alt,8)*Math.PI/180;this.sun.position.set(Math.sin(a)*Math.cos(o)*45,Math.sin(o)*45,-Math.cos(a)*Math.cos(o)*45),this.sun.intensity=.15+.45*Math.sin(Math.PI*e.phase)}else this.night&&(this.sun.intensity=.12)}_flowTex(){let t=document.createElement("canvas");t.width=128,t.height=8;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,128,0);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.55,"rgba(255,255,255,.15)"),n.addColorStop(.82,"rgba(255,255,255,1)"),n.addColorStop(.9,"rgba(255,255,255,.9)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,8);let i=new De(t);return i.wrapS=i.wrapT=We,i}_roundPts(t,e=.18){let n=[t[0]];for(let i=1;i<t.length-1;i++){let r=t[i],a=t[i-1].clone().sub(r),o=t[i+1].clone().sub(r);n.push(r.clone().add(a.setLength(Math.min(e,a.length()/2))),r.clone(),r.clone().add(o.setLength(Math.min(e,o.length()/2))))}return n.push(t[t.length-1]),n}_buildFlows(){let t=this.house.flows;if(this.flows={},!t)return;let e=(n,i)=>{let r=new ui(this._roundPts(n),!1,"centripetal"),a=r.getLength(),o=new Zn(r,Math.max(60,Math.round(a*24)),.032,8,!1),l=new ot(o,new Wt({color:1777446,roughness:.5,emissive:i,emissiveIntensity:.35,side:Ae})),c=this._flowTex();c.repeat.set(Math.max(1,Math.round(a/.9)),1);let h=new ot(new Zn(r,Math.max(60,Math.round(a*24)),.048,8,!1),new on({color:i,map:c,transparent:!0,blending:fa,depthWrite:!1,toneMapped:!1,side:Ae})),d=new fe;return d.add(l,h),d.visible=!1,this.house.H.add(d),{g:d,tex:c,speed:0}};this.flows.solar=e(t.solar,3462041),this.flows.grid=e(t.grid,16762967)}setFlows(t={}){let e=n=>Math.sign(n)*(.35+Math.min(1.8,Math.abs(n)/900));for(let n of["solar","grid"]){let i=this.flows?.[n];if(!i)continue;let r=t[n];i.g.visible=r!=null&&Math.abs(r)>=1,i.speed=i.g.visible?e(r):0}}projectFlows(){let t=this.house.flows;if(!t)return{};let e=this.container.clientWidth,n=this.container.clientHeight,i={};this.house.H.updateMatrixWorld(!0);let r={solar:new P(-1,.15,0),grid:new P(0,.7,-1)};for(let a of["solar","grid"]){if(!this.flows?.[a]?.g.visible)continue;let l=t[a+"Label"].clone();this.house.H.localToWorld(l);let c=r[a].clone().normalize().dot(this.camera.position.clone().sub(l).normalize());l.project(this.camera),i[a]={x:(l.x*.5+.5)*e,y:(-l.y*.5+.5)*n,vis:l.z<1?Math.max(0,Math.min(1,c*3-.1)):0}}return i}setNight(t){this.night=t,this.hemi.intensity=t?.22:1.1,this.hemi.color.set(t?5925529:14674175),this.sun.intensity=t?.3:2.4,this.sun.color.set(t?9085183:16773336),this.renderer.toneMappingExposure=t?1.3:1.05,this.scene.environmentIntensity=t?.1:.45,this._applyWx(),this._applyLights(),this._blindTarget=t?1:0}setWeather(t){this.wx={...this.wx,...t},this.fx?.set(t),this._applyWx(),this._lastSky&&this.setSky(...this._lastSky)}_applyWx(){if(this.night)return;let t=this.wx||{},e=(1-.65*(t.clouds||0))*(1-.4*(t.fog||0))*(1-.25*Math.max(t.rain||0,t.snow||0));this.sun.intensity=2.4*e*(t.sunny?1.15:1),this.hemi.intensity=1.1*(1-.15*(t.clouds||0)),this.hemi.color.set((t.clouds||0)>.5?13226202:14674175),this.sunSprite&&(this.sunSprite.material.opacity=1-.85*(t.clouds||0))}setSunPosition(t,e){if(t==null||e==null)return;let n=t*Math.PI/180,i=Math.max(e,8)*Math.PI/180,r=new P(Math.sin(n)*Math.cos(i),Math.sin(i),-Math.cos(n)*Math.cos(i));this.sun.position.copy(r.multiplyScalar(45))}setRoomLights(t){this.levels=t||{},this._applyLights()}_applyLights(){let t=this.house;if(!t)return;let e=this.night?1:.3,n=this.levels,i=this.interior;for(let[r,a]of Object.entries(t.rooms))a.light.intensity=(n[r]||0)*a.base*e*(i?1.6:1)+(i?this.night?1.2:.5:0);for(let[r,a]of Object.entries(t.interior?.lamps||{}))for(let o of a)o.emissiveIntensity=.1+(n[r]||0)*2.2;for(let[r,a]of Object.entries(t.wins))for(let o of a)o.emissiveIntensity=(n[r]||0)*(this.night?1.6:.25);for(let[r,a]of Object.entries(t.lamps)){let o=n[r]||0;a.mat.emissiveIntensity=o*(this.night?3:.8),a.light.intensity=o*a.base*e}}setFire(t){if(t=!!t,t===this.fire)return;this.fire=t,this.smoke?.set(t);let e=this.house?.interior?.fire;e&&e.mat.color.setHex(t?16752704:2762018)}setInterior(t){this.interior=!!t,this.house.setInterior?.(this.interior),this._applyLights()}projectRooms(){let t=[],e=this.container.clientWidth,n=this.container.clientHeight;this.house.H.updateMatrixWorld(!0);for(let[i,r]of Object.entries(Fc)){let a=new P(r.x+r.w/2,(r.f?2.75:0)+1,r.z+r.d/2);this.house.H.localToWorld(a),a.project(this.camera),t.push({id:i,x:(a.x*.5+.5)*e,y:(-a.y*.5+.5)*n,visible:a.z<1,floor:r.f})}return t}setSolar(t){this.solarLevel=Math.max(0,Math.min(1,t||0))}setNeighbour(t="solid"){this._nbMode=t,this._applyNeighbour()}_applyNeighbour(){let t=this._nbMode||"solid";this.view==="solar"&&t==="solid"&&(t="ghost");let e=this.house?.neighbour;e&&(e.visible=t!=="hidden",e.traverse(n=>{if(!n.isMesh)return;n.userData.ownMat||(n.material=n.material.clone(),n.userData.ownMat=!0);let i=n.material;i.transparent=t==="ghost",i.opacity=t==="ghost"?.22:1,i.depthWrite=t!=="ghost",n.castShadow=t!=="hidden",i.needsUpdate=!0}))}setView(t,e){this.view=t,this._applyNeighbour();let n=pu[t]||pu.house,i={pos:new P(...n.pos),target:new P(...n.target)};if(e){this.camera.position.copy(i.pos),this.controls.target.copy(i.target),this._anim=null;return}this._anim={t0:performance.now(),dur:1400,from:{pos:this.camera.position.clone(),target:this.controls.target.clone()},to:i}}setAutoRotate(t){this._autoRotate=t,this.controls.autoRotate=t}resize(){let t=this.container.clientWidth,e=this.container.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width=t+"px",this.renderer.domElement.style.height=e+"px",this.camera.aspect=t/e,this.camera.fov=t/e<1?30/Math.max(.55,t/e):32,this.camera.updateProjectionMatrix(),this.renderOnce())}start(){if(this._running)return;this._running=!0;let t=e=>{this._running&&(this._raf=requestAnimationFrame(t),this._tick(e))};this._raf=requestAnimationFrame(t)}stop(){this._running=!1,cancelAnimationFrame(this._raf)}_tick(t){if(this._anim){let a=this._anim,o=Math.min(1,(t-a.t0)/a.dur),l=o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2;this.camera.position.lerpVectors(a.from.pos,a.to.pos,l),this.controls.target.lerpVectors(a.from.target,a.to.target,l),o>=1&&(this._anim=null)}this._autoRotate&&!this.controls.autoRotate&&this._userTs&&t-this._userTs>15e3&&(this.controls.autoRotate=!0);let e=.75+.25*Math.sin(t/600);this.house.mat.panel.emissiveIntensity=this.solarLevel*(this.view==="solar"?.9*e:.25);let n=this._lt?Math.min(.1,(t-this._lt)/1e3):0;this._lt=t;for(let a of Object.values(this.flows||{}))a.g.visible&&(a.tex.offset.x-=a.speed*n);this.fx?.tick(t,n,this.night),this.smoke?.tick(t,n,this.fx?.cur.wind||0,this.fx?.s.windDir??250,this.night,this.interior);{let a=this.house?.interior?.fire;if(a){let o=this.fire?.8+.15*Math.sin(t/90)+.1*Math.sin(t/37+1):0;a.mat.emissiveIntensity=1.8*o,a.light.intensity=o*(this.night?1.8:.9)}}let i=this._blindTarget??0,r=this._blindK??0;(Math.abs(i-r)>.001||this._blindK==null)&&(this._blindK=this._blindK==null?i:r+Math.sign(i-r)*Math.min(Math.abs(i-r),n*.25),this.house.setBlinds?.(this._blindK)),this.controls.update(),this._fadeTrees(),this.renderer.render(this.scene,this.camera),this.onFrame?.(),this.onFlows?.()}_fadeTrees(){let t=this.house?.trees;if(!t?.length)return;let e=this.camera.position,n=this.controls.target,i=n.clone().sub(e),r=i.length();i.divideScalar(r);let a=new P;for(let{crown:o,trunk:l}of t){o.getWorldPosition(a);let c=a.clone().sub(e).dot(i),h=c>0&&c<r?a.clone().sub(e).addScaledVector(i,-c).length():1/0,d=e.distanceTo(a)<4||h<2.8?0:1;for(let u of[o,l]){let p=u.material,f=d>.1;if(u.visible=f,!f)continue;let x=d<.99;p.transparent!==x&&(p.transparent=x,p.needsUpdate=!0),p.opacity=d,p.depthWrite=d>=.99}}for(let o of[this.sunSprite,this.moonSprite,this.moonGlow]){if(!o?.visible)continue;let l=Math.max(0,Math.min(1,(e.distanceTo(o.position)-r+2)/5));o.material.opacity=l}}renderOnce(){this.controls.update(),this._fadeTrees(),this.renderer.render(this.scene,this.camera)}dispose(){this.stop(),this._ro.disconnect(),this.controls.dispose(),this.scene.traverse(t=>{t.geometry?.dispose?.()}),this.renderer.dispose(),this.renderer.domElement.remove()}};var pe=Math.PI/180,Hi=pe*23.4397,mu=s=>s/864e5-.5+2440588-2451545;function mi(s,t,e){let n=mu(+s),i=pe*(357.5291+.98560028*n),r=pe*(1.9148*Math.sin(i)+.02*Math.sin(2*i)+3e-4*Math.sin(3*i)),a=i+r+pe*102.9372+Math.PI,o=Math.asin(Math.sin(0)*Math.cos(Hi)+Math.cos(0)*Math.sin(Hi)*Math.sin(a)),l=Math.atan2(Math.sin(a)*Math.cos(Hi),Math.cos(a)),c=pe*(280.16+360.9856235*n)+pe*e-l,h=pe*t,d=Math.asin(Math.sin(h)*Math.sin(o)+Math.cos(h)*Math.cos(o)*Math.cos(c)),u=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(h)-Math.tan(o)*Math.cos(h));return{alt:d/pe,az:((u/pe+180)%360+360)%360}}function Hc(s,t){let{alt:e,az:n}=mi(s,t.lat,t.lon);if(e<=0)return 0;let i=1/Math.max(Math.sin(e*pe),.05),r=1e3*Math.pow(.7,Math.pow(i,.678)),a=t.tilt*pe,o=t.azimuth*pe,l=[Math.sin(o)*Math.sin(a),Math.cos(a),-Math.cos(o)*Math.sin(a)],c=[Math.sin(n*pe)*Math.cos(e*pe),Math.sin(e*pe),-Math.cos(n*pe)*Math.cos(e*pe)],h=Math.max(0,l[0]*c[0]+l[1]*c[1]+l[2]*c[2]),d=.1*r*(1+Math.cos(a))/2;return Math.max(0,t.peak*(t.efficiency??.85)*(r*h+d)/1e3)}function Ds(s,t,e=10){let n=new Date(s);n.setHours(0,0,0,0);let i=[];for(let r=0;r<=1440;r+=e){let a=new Date(+n+r*6e4);i.push([+a,Hc(a,t)])}return i}function Ns(s,t=1/0){let e=0;for(let n=1;n<s.length&&!(s[n][0]>t);n++)e+=(s[n][1]+s[n-1][1])/2*((s[n][0]-s[n-1][0])/36e5);return e/1e3}function gu(s,t,e){let n=mu(+s),i=pe*(218.316+13.176396*n),r=pe*(134.963+13.064993*n),a=pe*(93.272+13.22935*n),o=i+pe*6.289*Math.sin(r),l=pe*5.128*Math.sin(a),c=Math.atan2(Math.sin(o)*Math.cos(Hi)-Math.tan(l)*Math.sin(Hi),Math.cos(o)),h=Math.asin(Math.sin(l)*Math.cos(Hi)+Math.cos(l)*Math.sin(Hi)*Math.sin(o)),d=pe*(280.16+360.9856235*n)+pe*e-c,u=pe*t,p=Math.asin(Math.sin(u)*Math.sin(h)+Math.cos(u)*Math.cos(h)*Math.cos(d)),f=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(u)-Math.tan(h)*Math.cos(u)),x=29.530588853,m=((+s-Date.UTC(2e3,0,6,18,14))/864e5%x/x+1)%1;return{alt:p/pe,az:((f/pe+180)%360+360)%360,phase:m}}var gi=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),no=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:t}),Gc=s=>s&&s.state!==""&&!isNaN(Number(s.state))?Number(s.state):null,xu={comfort:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",eco:"M5 19c0-9 6-14 15-15-1 9-6 15-15 15z M5 19l7-7",sleep:"M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z",away:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",power:"M12 3v9 M6.3 7a8 8 0 1 0 11.4 0",drop:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",temp:"M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7",bulb:"M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",bolt:"M13 2L4 14h7l-1 8 9-12h-7z",plug:"M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5",flame:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",door:"M6 21V3h12v18 M3 21h18 M14 12h.01",wash:"M5 3h14v18H5z M5 7h14 M8 5h.01 M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",solar:"M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15",sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1",minus:"M6 12h12",plus:"M12 6v12 M6 12h12",fan:"M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M12 10c0-4 1-7 4-7s3 4-4 7 M14 12c4 0 7 1 7 4s-4 3-7-4 M12 14c0 4-1 7-4 7s-3-4 4-7 M10 12c-4 0-7-1-7-4s4-3 7 4"};function un(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${(xu[s]||xu.temp).split(" M").map((e,n)=>`<path d="${n?"M"+e:e}"/>`).join("")}</svg>`}var eo={comfort:{label:"Comfort",icon:"comfort",color:"#ff9f5a"},eco:{label:"Eco",icon:"eco",color:"#6fdc9a"},sleep:{label:"Slapen",icon:"sleep",color:"#a99bff"},away:{label:"Weg",icon:"away",color:"#8fb4ff"}},ty={heating:"Verwarmt",idle:"Op temperatuur",off:"Uit",cooling:"Koelt",fan:"Ventileert"},io=100,wr=80,Ln=-135,ks=135,Us=(s,t=wr)=>{let e=s*Math.PI/180;return[io+Math.sin(e)*t,io-Math.cos(e)*t]},Vc=(s,t,e=wr)=>{let[n,i]=Us(s,e),[r,a]=Us(t,e);return`M${n.toFixed(2)} ${i.toFixed(2)} A${e} ${e} 0 ${t-s>180?1:0} 1 ${r.toFixed(2)} ${a.toFixed(2)}`};function _u(s,t,e){let n=Mr(s),i=Array.from({length:10},(r,a)=>{let o=Ln+a*270/9,[l,c]=Us(o,wr+11),[h,d]=Us(o,wr+15);return`<line x1="${l.toFixed(1)}" y1="${c.toFixed(1)}" x2="${h.toFixed(1)}" y2="${d.toFixed(1)}"/>`}).join("");return`
  <div class="glass card thermo" data-idx="${t}">
    <div class="thh"><span class="thn">${gi(s.name||"Thermostaat")}</span><button class="thpw" title="Verwarming aan of uit">${un("power")}</button></div>
    ${n.length>1?`<div class="thz">${n.map((r,a)=>`<button data-z="${a}" class="${a===e?"on":""}">${gi(r.name)}</button>`).join("")}</div>`:""}
    <div class="dialw">
      <svg class="dial" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="thg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#5aa9ff"/><stop offset=".55" stop-color="#ffc857"/><stop offset="1" stop-color="#ff7a45"/></linearGradient>
          <filter id="thglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <g class="tks">${i}</g>
        <path class="trk" d="${Vc(Ln,ks)}"/>
        <path class="val" d="${Vc(Ln,ks)}" pathLength="100"/>
        <circle class="cur" r="3.2"/>
        <circle class="knob" r="10"/>
        <path class="hit" d="${Vc(Ln,ks)}"/>
      </svg>
      <div class="dc">
        <div class="dl">Ingesteld</div>
        <div class="dt"><span class="dv">\u2014</span><span class="du">\xB0C</span></div>
        <div class="dn"></div>
      </div>
      <button class="thb minus" aria-label="Lager">${un("minus")}</button>
      <button class="thb plus" aria-label="Hoger">${un("plus")}</button>
    </div>
    <div class="thp"></div>
  </div>`}function Mr(s){let t=s.thermostat||{};return Array.isArray(t.zones)&&t.zones.length?t.zones.map(e=>({...e,entities:[].concat(e.entities||e.entity||[])})):[{name:s.name||"Thermostaat",entities:[].concat(t.entities||t.entity||s.entity||[])}]}function yu(s,t,e){let n=t.querySelector(".dial"),i=()=>Mr(e)[s._thZone||0]||Mr(e)[0],r=()=>s._st(i().entities[0]),a=()=>{let f=r()?.attributes||{},x=e.thermostat||{},m=x.min??Math.max(f.min_temp??7,5),g=x.max??Math.min(f.max_temp??30,28);return{min:m,max:Math.max(g,m+1),step:x.step??f.target_temp_step??.5}},o=f=>{for(let x of i().entities){let m=s._st(x)?.attributes||{},g=Math.min(m.max_temp??99,Math.max(m.min_temp??-99,f));s._hass?.callService("climate","set_temperature",{entity_id:x,temperature:g})}},l=f=>{s._thPending={temp:f,until:Date.now()+6e3,zone:s._thZone||0},so(s,t,e)},c=f=>{let x=n.getBoundingClientRect(),m=(f.clientX-x.left)/x.width*200-io,g=(f.clientY-x.top)/x.height*200-io,w=Math.atan2(m,-g)*180/Math.PI;(w>ks||w<Ln)&&(w=w>0?ks:Ln);let{min:M,max:_,step:R}=a(),T=M+(w-Ln)/(ks-Ln)*(_-M);return Math.round(T/R)*R},h=!1;n.addEventListener("pointerdown",f=>{f.target.closest(".hit, .knob, .val, .trk")&&(h=!0,n.setPointerCapture(f.pointerId),t.classList.add("drag"),l(c(f)),f.preventDefault(),f.stopPropagation())}),n.addEventListener("pointermove",f=>{h&&(l(c(f)),f.preventDefault())});let d=()=>{h&&(h=!1,t.classList.remove("drag"),s._thPending&&o(s._thPending.temp))};n.addEventListener("pointerup",d),n.addEventListener("pointercancel",d),["touchstart","touchmove"].forEach(f=>n.addEventListener(f,x=>{(h||x.target.closest(".hit, .knob"))&&x.stopPropagation()},{passive:!0}));let u,p=f=>{let{min:x,max:m,step:g}=a(),w=s._thPending&&s._thPending.zone===(s._thZone||0)&&s._thPending.until>Date.now()?s._thPending.temp:Number(r()?.attributes.temperature??x);l(Math.min(m,Math.max(x,Math.round((w+f*g)/g)*g))),clearTimeout(u),u=setTimeout(()=>o(s._thPending.temp),700)};t.querySelector(".minus").addEventListener("click",f=>{f.stopPropagation(),p(-1)}),t.querySelector(".plus").addEventListener("click",f=>{f.stopPropagation(),p(1)}),t.querySelectorAll(".thz button").forEach(f=>f.addEventListener("click",()=>{s._thZone=+f.dataset.z,s._thPending=null,t.querySelectorAll(".thz button").forEach(x=>x.classList.toggle("on",x===f)),t.dataset.pk="",so(s,t,e);try{localStorage.setItem("huis3d-thzone",String(s._thZone))}catch{}})),t.querySelector(".thpw").addEventListener("click",()=>{let f=r()?.state==="off";for(let x of i().entities)s._hass?.callService("climate","set_hvac_mode",{entity_id:x,hvac_mode:f?"heat":"off"})}),t.querySelector(".thp").addEventListener("click",f=>{let x=f.target.closest("button[data-p]");if(x){s._thPending=null;for(let m of i().entities)(s._st(m)?.attributes.preset_modes||[]).includes(x.dataset.p)&&s._hass?.callService("climate","set_preset_mode",{entity_id:m,preset_mode:x.dataset.p});t.querySelectorAll(".thp button").forEach(m=>m.classList.toggle("on",m===x))}}),t.querySelector(".dc").addEventListener("click",()=>i().entities[0]&&s._moreInfo(i().entities[0]))}function so(s,t,e){let n=Mr(e)[s._thZone||0]||Mr(e)[0],i=s._st(n.entities[0]),r=i?.attributes||{},a=e.thermostat||{},o=a.min??Math.max(r.min_temp??7,5),l=a.max??Math.min(r.max_temp??30,28),c=Math.max(l,o+1),h=s._thPending,d=h&&h.zone===(s._thZone||0)&&h.until>Date.now();h&&!d&&(s._thPending=null),d&&!t.classList.contains("drag")&&Number(r.temperature)===h.temp&&(s._thPending=null);let u=d?h.temp:r.temperature!=null?Number(r.temperature):null,p=i?.state==="off",f=u==null?0:Math.max(0,Math.min(1,(u-o)/(c-o)));t.querySelector(".val").style.strokeDasharray=`${(f*100).toFixed(2)} 100`;let[x,m]=Us(Ln+f*270),g=t.querySelector(".knob");g.setAttribute("cx",x.toFixed(2)),g.setAttribute("cy",m.toFixed(2));let w=r.current_temperature!=null?Number(r.current_temperature):null,M=t.querySelector(".cur");if(w!=null){let U=Math.max(0,Math.min(1,(w-o)/(c-o))),[k,B]=Us(Ln+U*270,wr-14);M.setAttribute("cx",k.toFixed(2)),M.setAttribute("cy",B.toFixed(2)),M.style.display=""}else M.style.display="none";let _=a.step??r.target_temp_step??.5;t.querySelector(".dv").textContent=i?p?"Uit":u!=null?no(u,_<1?1:0):"\u2014":"\u2014",t.querySelector(".du").style.display=p||!i?"none":"";let R=r.hvac_action;t.querySelector(".dn").innerHTML=i?`${w!=null?`<span>Nu <b>${no(w,1)}\xB0</b></span>`:""}<span class="act ${R||""}">${ty[R]||(p?"Uit":"Aan")}</span>`:`<span>${gi(n.entities[0]||"geen thermostaat")}</span>`,t.classList.toggle("off",p),t.classList.toggle("heating",R==="heating"),t.querySelector(".thpw").classList.toggle("on",!p&&!!i);let T=a.presets||["comfort","eco","sleep"],C=r.preset_modes||[],L=T.filter(U=>C.includes(U)),S=L.join(),v=t.querySelector(".thp");t.dataset.pk!==S&&(t.dataset.pk=S,v.innerHTML=L.map(U=>{let k=eo[U]||{label:U,icon:"temp",color:"#fff"};return`<button data-p="${gi(U)}" style="--pc:${k.color}">${un(k.icon)}<span>${gi(k.label)}</span></button>`}).join(""),v.style.display=L.length?"":"none"),v.querySelectorAll("button").forEach(U=>U.classList.toggle("on",U.dataset.p===r.preset_mode));let E=eo[r.preset_mode]?.color;t.style.setProperty("--glow",E||(R==="heating"?"#ff9f5a":"transparent")),t.querySelector(".dl").textContent=eo[r.preset_mode]?eo[r.preset_mode].label:d?"Nieuw doel":"Ingesteld"}function vu(s,t){return`
  <div class="glass card clim" data-idx="${t}">
    <div class="clh"><span>${gi(s.name||"Binnenklimaat")}</span><span class="clhu">${un("temp")}<i></i>${un("drop")}</span></div>
    ${s.climate.map((e,n)=>`<button class="clr" data-i="${n}"><span class="cln">${gi(e.name)}</span><span class="clt"><b>\u2014</b>\xB0</span><span class="clv"><i class="clb"><i></i></i><span>\u2014</span></span></button>`).join("")}
  </div>`}function bu(s,t,e){t.querySelectorAll(".clr").forEach(n=>n.addEventListener("click",()=>{let i=e.climate[+n.dataset.i];s._moreInfo(i.temperature||i.humidity)}))}function wu(s,t,e){t.querySelectorAll(".clr").forEach(n=>{let i=e.climate[+n.dataset.i],r=Gc(s._st(i.temperature)),a=Gc(s._st(i.humidity));n.querySelector(".clt b").textContent=r!=null?no(r,1):"\u2014",n.querySelector(".clv span").textContent=a!=null?`${no(a,0)}%`:"\u2014",n.querySelector(".clb i").style.width=a!=null?`${Math.min(100,a)}%`:"0",n.classList.toggle("humid",a!=null&&a>=(i.humid_above??70)),n.querySelector(".clt").style.color=r==null?"":r<(i.cold_below??16)?"#8cc4ff":r>(i.warm_above??23)?"#ffb26b":""})}function Mu(s,t){return`<button class="chip" data-idx="${t}"><span class="chi">${un(s.icon||"bolt")}</span><span class="cht"><b>\u2014</b><small>${gi(s.name||"")}</small></span></button>`}function Su(s,t){let e=t.show_when;if(!e)return!0;let n=s._st(e.entity||t.entity),i=Gc(n);return n?e.state!=null?[].concat(e.state).includes(n.state):!(e.above!=null&&!(i!=null&&i>e.above)||e.below!=null&&!(i!=null&&i<e.below)):!1}var ey={KLM:"#00a1de",KLC:"#00a1de",MPH:"#00a1de",TRA:"#00d36b",TVF:"#00d36b",EZY:"#ff6600",EJU:"#ff6600",EZS:"#ff6600",RYR:"#073590",RUK:"#073590",DLH:"#05164d",BAW:"#2a5ca8",TFL:"#70cbf4",TUI:"#70cbf4",TOM:"#70cbf4",CND:"#e30613",CAI:"#e30613",SAS:"#000f9f",NOZ:"#d81939",NSZ:"#d81939",AFR:"#002157",DAL:"#c01933",UAL:"#005daa",UAE:"#d71a21",QTR:"#5c0632",THY:"#c8102e",VLG:"#ffcc00",WZZ:"#c6007e",FIN:"#0b1560",IBE:"#d7192d",SWR:"#e2001a",AUA:"#e1001a",BEL:"#00235f",EWG:"#a5027d",AEE:"#0a2240",TAP:"#e31a22",LOT:"#11397e",ICE:"#004785",ETD:"#bd8b13",CPA:"#00645a",SIA:"#f99f1c"},Fs=s=>ey[s?.airline_icao]||"#9fb3c8";var Rt=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),kt=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:t}),bn=s=>s&&s.state!==""&&!isNaN(Number(s.state))?Number(s.state):null,Sr=s=>new Date(s).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),Au=["N","NNO","NO","ONO","O","OZO","ZO","ZZO","Z","ZZW","ZW","WZW","W","WNW","NW","NNW"],ny=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],iy=["Windstil","Zwak","Zwak","Matig","Matig","Vrij krachtig","Krachtig","Hard","Stormachtig","Storm","Zware storm","Zeer zware storm","Orkaan"],$c=[0,3,9,15,24,34,44,56,68,82,96,110,125],Ar={"clear-night":"Helder",cloudy:"Bewolkt",fog:"Mist",hail:"Hagel",lightning:"Onweer","lightning-rainy":"Onweersbuien",partlycloudy:"Half bewolkt",pouring:"Stortregen",rainy:"Regen",snowy:"Sneeuw","snowy-rainy":"Natte sneeuw",sunny:"Zonnig",windy:"Winderig","windy-variant":"Winderig",exceptional:"Uitzonderlijk"};function Wc(s){if(s==null)return null;let t=Number(s);if(s!==""&&!isNaN(t))return t;let e=String(s).trim().toUpperCase(),n=Au.indexOf(e);return n<0&&(n=ny.indexOf(e)),n<0?null:n*22.5}var xi=s=>Au[Math.round(s/22.5)%16],Eu={bolt:"M13 2L4 14h7l-1 8 9-12h-7z",flame:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",plug:"M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5",sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1",drop:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",gauge:"M4 18a9 9 0 1 1 16 0 M12 13l4-4",wind:"M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8",wave:"M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 7c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0",camera:"M3 8h4l2-3h6l2 3h4v11H3z M12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z",temp:"M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7",down:"M12 5v14 M5 12l7 7 7-7",up:"M12 19V5 M5 12l7-7 7 7",solar:"M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15 M12 2v3 M5 4l1.5 1.5 M19 4l-1.5 1.5",bulb:"M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",sofa:"M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3 M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z M5 18v2 M19 18v2",pan:"M3 11h13a0 0 0 0 1 0 0 5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z M16 12h5 M7 7c0-1 1-1 1-2 M11 7c0-1 1-1 1-2",door:"M6 21V3h12v18 M3 21h18 M14 12h.01",home:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",tree:"M12 3l6 8h-3l4 6H5l4-6H6z M12 17v4",power:"M12 3v9 M6.3 7a8 8 0 1 0 11.4 0",string:"M2 6c5 5 15 5 20 0 M6 9v2 M12 10.5v2 M18 9v2 M5.2 11h1.6v3H5.2z M11.2 12.5h1.6v3h-1.6z M17.2 11h1.6v3h-1.6z",plane:"M21 15.5l-8-5V4.5a1.5 1.5 0 0 0-3 0v6l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4.5l8 2.5z",fin:"M2 17c3 2 7 2 10 0s7-2 10 0 M5 15c1-5 4-9 9-10-1 3-1 6 1 9",moon:"M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z",water:"M7 14a5 5 0 0 0 10 0c0-3-5-9-5-9s-5 6-5 9z"};function xe(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${(Eu[s]||Eu.sun).split(" M").map((e,n)=>`<path d="${n?"M"+e:e}"/>`).join("")}</svg>`}function _i(s,t){let e=(o="#e4eaf3",l="")=>`<path transform="${l}" d="M14 37h21a8 8 0 0 0 1.2-15.9A10.5 10.5 0 0 0 16.2 19.4 9 9 0 0 0 14 37z" fill="${o}"/>`,n=(o=24,l=24,c=8.5)=>`<g stroke="#ffc857" stroke-width="2.6" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(h=>{let d=Math.sin(h*Math.PI/180),u=Math.cos(h*Math.PI/180);return`<line x1="${o+d*(c+4)}" y1="${l-u*(c+4)}" x2="${o+d*(c+7.5)}" y2="${l-u*(c+7.5)}"/>`}).join("")}</g><circle cx="${o}" cy="${l}" r="${c}" fill="#ffc857"/>`,i=(o="")=>`<path transform="${o}" d="M31 30.5A12 12 0 1 1 20.5 13a10 10 0 0 0 10.5 17.5z" fill="#efe6c4"/>`,r=(o,l="#6fb2ff")=>`<g stroke="${l}" stroke-width="2.4" stroke-linecap="round">${Array.from({length:o},(c,h)=>{let d=17+h*(14/Math.max(1,o-1));return`<line x1="${d}" y1="40" x2="${d-2}" y2="45"/>`}).join("")}</g>`,a;switch(s){case"sunny":a=t?i("translate(4 2)"):n();break;case"clear-night":a=i("translate(4 2)");break;case"partlycloudy":a=(t?i("translate(-3 -6) scale(.8)"):n(18,17,7))+e("#e4eaf3","translate(4 3)");break;case"cloudy":a=e("#9aa7bb","translate(-6 -6) scale(.85)")+e();break;case"rainy":a=e("#c9d3e1","translate(0 -4)")+r(3);break;case"pouring":a=e("#9aa7bb","translate(0 -4)")+r(5);break;case"lightning":case"lightning-rainy":a=e("#9aa7bb","translate(0 -4)")+'<path d="M25 33l-5 8h5l-2 6 7-9h-5l2-5z" fill="#ffc857"/>';break;case"snowy":case"snowy-rainy":case"hail":a=e("#e4eaf3","translate(0 -4)")+'<g fill="#fff">'+[16,23,30].map(o=>`<circle cx="${o}" cy="42" r="2"/>`).join("")+"</g>";break;case"fog":a='<g stroke="#c9d3e1" stroke-width="3" stroke-linecap="round"><line x1="8" y1="18" x2="40" y2="18"/><line x1="12" y1="25" x2="36" y2="25"/><line x1="8" y1="32" x2="40" y2="32"/><line x1="14" y1="39" x2="34" y2="39"/></g>';break;case"windy":case"windy-variant":a='<g fill="none" stroke="#c9d3e1" stroke-width="3" stroke-linecap="round"><path d="M6 18h22a5 5 0 1 0-5-5"/><path d="M6 26h30a5 5 0 1 1-5 5"/><path d="M6 34h14"/></g>';break;default:a=e()}return`<svg viewBox="0 0 48 48" class="wx">${a}</svg>`}function Jc(s){if(!(s>0))return 1;let t=Math.pow(10,Math.floor(Math.log10(s))),e=s/t;return(e<=1?1:e<=2?2:e<=2.5?2.5:e<=5?5:10)*t}function Kc(s,t,e,n,i){let r=n/Math.pow(10,Math.floor(Math.log10(n))),a=r===2||r===4?4:5,o="";for(let l=0;l<=a;l++){let c=n/a*l,h=t-e.b-(t-e.t-e.b)*l/a;o+=`<line class="gl" x1="${e.l}" x2="${s-e.r}" y1="${h}" y2="${h}"/><text class="yt" x="${e.l-6}" y="${h+3.5}" text-anchor="end">${i(c)}</text>`}return o}function Ru(s,t,{x0:e,x1:n,series:i,fmt:r=c=>kt(c,0),xticks:a=[],now:o,max:l}){let c={l:40,r:10,t:10,b:22},h=Jc(l??Math.max(1,...i.flatMap(f=>f.pts.map(x=>x[1])))),d=f=>c.l+(f-e)/(n-e)*(s-c.l-c.r),u=f=>t-c.b-f/h*(t-c.t-c.b),p=`<svg width="${s}" height="${t}" class="chart">`+Kc(s,t,c,h,r);return p+=a.map(([f,x])=>`<text class="xt" x="${d(f)}" y="${t-6}" text-anchor="middle">${x}</text>`).join(""),i.forEach((f,x)=>{let m=f.pts.filter(w=>w[0]>=e&&w[0]<=n&&w[1]!=null);if(m.length<2)return;let g="";m.forEach((w,M)=>{let _=d(w[0]).toFixed(1),R=u(Math.max(0,w[1])).toFixed(1);g+=M?f.step?`H${_}V${R}`:`L${_} ${R}`:`M${_} ${R}`}),f.fill&&(p+=`<defs><linearGradient id="g${x}${f.color.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.color}" stop-opacity="${f.fill}"/><stop offset="1" stop-color="${f.color}" stop-opacity="0"/></linearGradient></defs><path d="${g} L${d(m[m.length-1][0]).toFixed(1)} ${u(0)} L${d(m[0][0]).toFixed(1)} ${u(0)} Z" fill="url(#g${x}${f.color.slice(1)})"/>`),p+=`<path d="${g}" fill="none" stroke="${f.color}" stroke-width="${f.width||2}" ${f.dash?'stroke-dasharray="4 4"':""} stroke-linejoin="round"/>`}),o!=null&&o>e&&o<n&&(p+=`<line class="nowl" x1="${d(o)}" x2="${d(o)}" y1="${c.t}" y2="${t-c.b}"/>`),p+"</svg>"}function sy(s,t,e,{color:n="#6fb2ff",fmt:i=o=>kt(o,0),avg:r=!0,top:a}={}){let o={l:40,r:10,t:16,b:22},l=Jc(Math.max(.001,...e.map(x=>x.v||0))*1.08),c=e.length,h=(s-o.l-o.r)/c,d=x=>t-o.b-x/l*(t-o.t-o.b),u=`<svg width="${s}" height="${t}" class="chart">`+Kc(s,t,o,l,i),p=Math.ceil(c/Math.max(1,Math.floor((s-50)/34)));e.forEach((x,m)=>{let g=o.l+m*h+h*.18,w=h*.64,M=x.v||0,_=d(M);u+=`<rect x="${g.toFixed(1)}" y="${_.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(0,d(0)-_).toFixed(1)}" rx="${Math.min(4,w/3)}" fill="${n}" opacity="${x.hi?1:.55}"><title>${Rt(x.title||x.label)}: ${i(M)}</title></rect>`,x.hi&&a&&(u+=`<text class="bt" x="${g+w/2}" y="${_-5}" text-anchor="middle">${a(M)}</text>`),(c-1-m)%p===0&&(u+=`<text class="xt" x="${g+w/2}" y="${t-6}" text-anchor="middle">${Rt(x.label)}</text>`)});let f=e.filter(x=>x.v!=null&&!x.hi).map(x=>x.v);if(r&&f.length){let x=f.reduce((m,g)=>m+g,0)/f.length;u+=`<line class="avg" x1="${o.l}" x2="${s-o.r}" y1="${d(x)}" y2="${d(x)}"/>`}return u+"</svg>"}function ry(s,t,e,n,{dec:i=0,minLabel:r=0}={}){let a={l:44,r:10,t:12,b:22},o=Jc(Math.max(1,...n.flatMap(f=>f.vals.map(x=>x||0)))*1.05),l=e.length,c=(s-a.l-a.r)/l,h=Math.max(1,n.length),d=Math.min(46,c*.86/h),u=f=>t-a.b-f/o*(t-a.t-a.b),p=`<svg width="${s}" height="${t}" class="chart">`+Kc(s,t,a,o,f=>kt(f,0));return e.forEach((f,x)=>{let m=a.l+x*c+(c-d*h)/2;n.forEach((g,w)=>{let M=g.vals[x];if(M==null)return;let _=m+w*d+1,R=u(M),T=Math.max(0,u(0)-R);p+=`<rect x="${_.toFixed(1)}" y="${R.toFixed(1)}" width="${(d-2).toFixed(1)}" height="${T.toFixed(1)}" rx="3" fill="${g.color}"><title>${Rt(g.name)} ${f}: ${kt(M,i)}</title></rect>`,M>=r&&d>=15&&T>34&&(p+=`<text class="vl" transform="translate(${_+d/2+3.5} ${R+T/2}) rotate(-90)" text-anchor="middle">${kt(M,i)}</text>`)}),p+=`<text class="xt" x="${a.l+x*c+c/2}" y="${t-6}" text-anchor="middle">${f}</text>`}),p+"</svg>"}var ro=29.530588853,ay=Date.UTC(2e3,0,6,18,14);function oy(s){let t=(+s-ay)/864e5%ro/ro;return t<0?t+1:t}function ly(s){let t=Math.floor(s*8+.5)%8;return["Nieuwe maan","Wassende sikkel","Eerste kwartier","Wassende maan","Volle maan","Afnemende maan","Laatste kwartier","Afnemende sikkel"][t]}function cy(s,t=34){let e=t+2,n=Math.cos(2*Math.PI*s),i=s<.5,r=`M${e} ${e-t} A${t} ${t} 0 0 ${i?1:0} ${e} ${e+t} A${Math.abs(n)*t} ${t} 0 0 ${i?n>0?0:1:n>0?1:0} ${e} ${e-t}Z`;return`<svg viewBox="0 0 ${2*e} ${2*e}" class="moon"><defs><radialGradient id="mg" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fbf6e2"/><stop offset="1" stop-color="#d8cfae"/></radialGradient></defs><circle cx="${e}" cy="${e}" r="${t}" fill="#2a3244"/><path d="${r}" fill="url(#mg)"/></svg>`}function Qc(s,t,e){let n=new Date(s);n.setHours(0,0,0,0);let i=null,r=null,a=mi(n,t,e).alt,o=[0,-90];for(let l=2;l<=1440;l+=2){let c=new Date(+n+l*6e4),h=mi(c,t,e).alt;a<-.833&&h>=-.833&&!i&&(i=+c),a>=-.833&&h<-.833&&(r=+c),h>o[1]&&(o=[+c,h]),a=h}return{rise:i,set:r,noon:o[0],maxAlt:o[1]}}var yi=class{constructor(t,e,n){this.card=t,this.cfg=e,this.el=n,this.cache={}}get hass(){return this.card._hass}st(t){return this.card._st(t)}now(){return this.card._now()}head(t,e){return`<header class="ph"><div><div class="title">${Rt(t)}</div><div class="sub">${Rt(e||"")}</div></div><div class="clock"><div class="time ptime"></div><div class="date pdate"></div></div></header>`}panel(t,e,n,i=""){return`<section class="glass pn ${t}">${e?`<div class="pt"><span>${e}</span>${i}</div>`:""}${n}</section>`}tile(t,e,n,i){return`<div class="glass tile" data-k="${t}" tabindex="0"><div class="ic" style="color:${i}">${xe(e)}</div><div class="txt"><div class="name">${Rt(n)}</div><div class="val"><span class="v">\u2014</span><span class="u"></span></div><div class="sec"></div></div></div>`}setTile(t,e,n,i){let r=this.el.querySelector(`.tile[data-k="${t}"]`);r&&(r.querySelector(".v").textContent=e,r.querySelector(".u").textContent=n||"",r.querySelector(".sec").textContent=i||"")}fmtEnt(t,e){let n=this.st(t),i=bn(n);if(i==null)return{v:n?n.state:"\u2014",u:"",n:null};let r=n.attributes.unit_of_measurement||"",a=i;return r==="W"&&Math.abs(i)>=1e3&&(a=i/1e3,r="kW"),{v:kt(a,e??(Math.abs(a)>=100?0:Math.abs(a)<10?2:1)),u:r,n:i}}w(t){let e=this.el.querySelector(t);return e?Math.max(200,e.clientWidth):600}onClickMore(t,e){let n=this.el.querySelector(t);n&&e&&n.addEventListener("click",()=>this.card._moreInfo(e))}async history(t,e){let n="h"+t,i=this.cache[n];if(i&&Date.now()-i.ts<5*6e4)return i.pts;let r=[];try{if(this.hass?.demoHistory)r=this.hass.demoHistory(t,e);else if(this.hass?.callApi){let a=await this.hass.callApi("GET",`history/period/${new Date(e).toISOString()}?filter_entity_id=${encodeURIComponent(t)}&minimal_response&no_attributes`),o=this.st(t)?.attributes.unit_of_measurement==="kW";r=(a&&a[0]||[]).map(l=>[new Date(l.last_changed||l.lu*1e3).getTime(),Number(l.state??l.s)*(o?1e3:1)]).filter(l=>!isNaN(l[1]))}}catch{r=[]}return this.cache[n]={ts:Date.now(),pts:r},r}async daily(t,e){let n="d"+t.join()+e,i=this.cache[n];if(i&&Date.now()-i.ts<15*6e4)return i.res;let r=new Date(this.now());r.setHours(0,0,0,0);let a=new Date(+r-e*864e5),o={};try{let l={type:"recorder/statistics_during_period",start_time:a.toISOString(),end_time:r.toISOString(),statistic_ids:t,period:"day",types:["change","max"]},c=this.hass?.demoWS?this.hass.demoWS(l):this.hass?.callWS?await this.hass.callWS(l):{};for(let h of t)o[h]=(c[h]||[]).map(d=>({t:typeof d.start=="number"?d.start:Date.parse(d.start),v:d.change??d.max}))}catch{o={}}return this.cache[n]={ts:Date.now(),res:o},o}_wind(){let t=this.cfg,e=this.st(t.weather)?.attributes||{},n=t.wind_direction?Wc(this.st(t.wind_direction)?.state):null;if(n==null){let p=this.st(t.wind_bearing||t.weather);n=Wc(p?.attributes?.wind_bearing??(p&&p.state!==""&&!isNaN(Number(p.state))?p.state:null))}let i=p=>{let f=$c.findIndex((x,m)=>p<(x+($c[m+1]??999))/2);return f<0?12:f},r=bn(this.st(t.wind_speed)),a=bn(this.st(t.wind_kmh)),o=bn(this.st(t.wind_gust)),l=this.st(t.wind_speed)?.attributes.unit_of_measurement;r!=null&&l&&/km|m\/s|kn/.test(l)&&(a=a??(l==="m/s"?r*3.6:l==="kn"?r*1.852:r),r=null),a==null&&e.wind_speed!=null&&(a=Number(e.wind_speed)*(e.wind_speed_unit==="m/s"?3.6:1)),r==null&&a!=null&&(r=i(a)),a==null&&r!=null&&(a=$c[Math.min(12,Math.round(r))]),o==null&&e.wind_gust_speed!=null&&(o=Number(e.wind_gust_speed));let c=bn(this.st(t.wind_sea_angle)),h=c==null?null:[[135,"#d4a24c","aflandig"],[105,"#e0c48a","schuin aflandig"],[75,"#bdbdbd","langs de kust"],[45,"#81d4fa","schuin aanlandig"],[0,"#29b6f6","aanlandig"]].find(p=>c>=p[0]),d=this.st(t.wind_type),u=d&&!["unknown","unavailable",""].includes(d.state)?d.state:h?.[2];return{b:r!=null?Math.round(r):null,deg:n,kmh:a,gust:o,ang:c,color:h?.[1]||"#7fd1ff",type:u}}compass(){let t=this.el.querySelector(".compass");if(!t)return;let{b:e,deg:n,kmh:i,gust:r,color:a,type:o}=this._wind(),l=58,c=70,h=Array.from({length:16},(f,x)=>{let m=x*22.5*Math.PI/180,g=x%4===0?l-9:l-5;return`<line x1="${c+Math.sin(m)*g}" y1="${c-Math.cos(m)*g}" x2="${c+Math.sin(m)*(l-1)}" y2="${c-Math.cos(m)*(l-1)}"/>`}).join(""),d=[["N",0,"#e57373"],["O",90,"rgba(255,255,255,.6)"],["Z",180,"rgba(255,255,255,.6)"],["W",270,"#4fc3f7"]].map(([f,x,m])=>{let g=x*Math.PI/180;return`<text x="${c+Math.sin(g)*(l-18)}" y="${c+4-Math.cos(g)*(l-18)}" text-anchor="middle" fill="${m}">${f}</text>`}).join(""),u=this.cfg.compass_image?`<clipPath id="cc"><circle cx="${c}" cy="${c}" r="${l}"/></clipPath><image href="${Rt(this.cfg.compass_image)}" x="${c-l}" y="${c-l}" width="${2*l}" height="${2*l}" clip-path="url(#cc)" preserveAspectRatio="xMidYMid slice" opacity=".55" onerror="this.remove()"/>`:"",p=n!=null?`<g transform="rotate(${n} ${c} ${c})"><path d="M${c} ${c-l+26} L${c-9} ${c-l-2} L${c} ${c-l+4} L${c+9} ${c-l-2} Z" fill="${a}" style="filter:drop-shadow(0 0 6px ${a})"/><line x1="${c}" y1="${c-l+26}" x2="${c}" y2="${c-22}" stroke="${a}" stroke-width="2" stroke-dasharray="2 3" opacity=".7"/></g>`:"";t.innerHTML=`<svg viewBox="0 0 140 140" class="cmp">${u}<circle cx="${c}" cy="${c}" r="${l}" fill="none" stroke="${a}" stroke-width="3" opacity=".85"/><g class="tk">${h}</g>${d}${p}<circle cx="${c}" cy="${c}" r="20" fill="#1b2232" stroke="rgba(255,255,255,.15)"/><text x="${c}" y="${c+6}" text-anchor="middle" class="bf">${e??"\u2014"}</text></svg>
      <div class="wtxt"><div class="big2">${e!=null?`${e} Bft`:"\u2014"}</div><div class="sec">${e!=null?iy[Math.min(12,e)]:""}${n!=null?` \xB7 uit het ${xi(n)}`:""}</div>
      <div class="sec">${i!=null?`${kt(i,0)} km/u`:""}${r!=null?` \xB7 stoten ${kt(r,0)} km/u`:""}</div>${o?`<div class="wtype" style="color:${a};border-color:${a}">${Rt(o)}</div>`:""}</div>`}destroy(){this._ro?.disconnect()}watchSize(){this._ro=new ResizeObserver(()=>{clearTimeout(this._rt),this._rt=setTimeout(()=>this.draw?.(),120)}),this._ro.observe(this.el)}},Xc=class extends yi{render(){let t=this.cfg;this.range=this.range||14,this.ym=this.ym||"el",this.el.innerHTML=this.head(t.name||"Energie","Stroom, gas en zonnepanelen")+`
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
      </div>`;let e={power:t.power,el:t.electricity_today,gas:t.gas_today,sol:t.solar_today};for(let[n,i]of Object.entries(e))this.onClickMore(`.tile[data-k="${n}"]`,i);this.el.querySelectorAll(".seg button").forEach(n=>n.addEventListener("click",()=>{let i=this.el.closest(".dash")?.scrollTop??this.el.scrollTop;n.dataset.g==="range"?this.range=+n.dataset.v:(this.ym=n.dataset.v,this.hidden=new Set),this.render(),this.update(),this.el.scrollTop=i})),this.watchSize(),this.load()}seg(t="range",e=[[7,"7 dagen"],[14,"14 dagen"],[30,"30 dagen"]],n=this.range){return`<div class="seg">${e.map(([i,r])=>`<button data-g="${t}" data-v="${i}" class="${n===i?"on":""}">${r}</button>`).join("")}</div>`}hasStats(){let t=this.cfg;return!!(t.electricity_stats||t.gas_stats||t.history_before)}notes(t){let e=(n,i)=>`<table class="nt"><thead><tr>${n.map(r=>`<th>${Rt(r)}</th>`).join("")}</tr></thead><tbody>${i.map(r=>`<tr>${[].concat(r.when??r[0],r.what??r[1],r.effect??r[2]??[]).slice(0,n.length).map(a=>`<td>${Rt(a)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;return`<div class="notes">${t.changes?`<div>${e(["Wanneer","Wijziging","Effect"],t.changes)}</div>`:""}${t.away?`<div><div class="nsub">Afwezig (lager verbruik in die periode)</div>${e(["Wanneer","Reis"],t.away)}</div>`:""}</div>`}async dayMap(t,e,n){let i=this.cfg,r=[].concat(i[(t==="el"?"electricity":"gas")+"_stats"]||[]),a=i.history_before||{},o=a[t==="el"?"electricity":"gas"];if(!r.length&&!o)return null;let l=`m${t}${e}-${n}`;if(this.cache[l]&&Date.now()-this.cache[l].ts<30*6e4)return this.cache[l].m;let c=a.date?new Date(a.date+"T00:00:00").getTime():-1/0,h={type:"recorder/statistics_during_period",start_time:new Date(e).toISOString(),end_time:new Date(n).toISOString(),statistic_ids:[...r,...o?[o]:[]],period:"day",types:["change"]},d=new Map;try{let u=this.hass?.demoWS?this.hass.demoWS(h):this.hass?.callWS?await this.hass.callWS(h):{},p=(f,x)=>(u[f]||[]).forEach(m=>{let g=typeof m.start=="number"?m.start:Date.parse(m.start);if(g<c===x&&m.change!=null){let w=new Date(g);w.setHours(0,0,0,0),d.set(+w,(d.get(+w)||0)+m.change)}});r.forEach(f=>p(f,!1)),o&&p(o,!0)}catch{}return this.cache[l]={ts:Date.now(),m:d},d}async loadYears(){let t=new Date(this.now()),e=this.ym||"el",n,i=+t,r=[],a;if(e==="el"){let h=t.getMonth()>=6?t.getFullYear():t.getFullYear()-1;n=+new Date(h-2,9,1),a=["okt","nov","dec","jan","feb","mrt","apr"],r=[2,1,0].map(d=>({y:h-d,s0:+new Date(h-d,9,1),name:`${String(h-d).slice(2)}/${String(h-d+1).slice(2)}`,vals:Array(7).fill(null)}));var o=await this.dayMap("el",n,i);if(!o)return;for(let[d,u]of o){let p=new Date(d),f=r.find(m=>p>=new Date(m.y,9,1)&&p<new Date(m.y+1,4,1));if(!f)continue;let x=(p.getFullYear()-f.y)*12+p.getMonth()-9;f.vals[x]=(f.vals[x]||0)+u}}else{let h=t.getFullYear();n=+new Date(h-2,0,1),a=["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],r=[2,1,0].map(u=>({y:h-u,s0:+new Date(h-u,0,1),name:String(h-u),vals:Array(12).fill(null)}));var o=await this.dayMap("gas",n,i);if(!o)return;for(let[u,p]of o){let f=new Date(u),x=r.find(m=>m.y===f.getFullYear());x&&(x.vals[f.getMonth()]=(x.vals[f.getMonth()]||0)+p)}}["#90a4ae","#ffa726","#43a047"].forEach((h,d)=>{r[d].color=h});let l=r[r.length-1],c=Math.floor((+t-l.s0)/864e5);for(let h of r){let d=new Date(h.s0),u=new Date(d);u.setDate(u.getDate()+c);let p=0,f=0,x=1/0;for(let[m,g]of o)m<h.s0||!(e==="el"?m<+new Date(h.y+1,4,1):new Date(m).getFullYear()===h.y)||(p+=g,m<+u&&(f+=g),x=Math.min(x,m));Object.assign(h,{tot:p,same:f,complete:x-h.s0<3*864e5})}this.years={mode:e,cats:a,series:r,unit:e==="el"?"kWh":"m\xB3",until:new Date(l.s0+c*864e5)},this.drawYears()}drawYears(){let t=this.years,e=this.el.querySelector('[data-ch="years"]');if(!e||!t)return;this.hidden=this.hidden||new Set;let n=this.el.querySelector(".ylg");n.innerHTML=t.series.map((l,c)=>`<button data-i="${c}" class="${this.hidden.has(c)?"off":""}"><i style="background:${l.color}"></i>${Rt(l.name)}</button>`).join("")+"<span>Tik om een "+(t.mode==="el"?"seizoen":"jaar")+" aan of uit te zetten</span>",n.querySelectorAll("button").forEach(l=>l.addEventListener("click",()=>{let c=+l.dataset.i;this.hidden.has(c)?this.hidden.delete(c):this.hidden.add(c),this.drawYears()}));let i=t.series.filter((l,c)=>!this.hidden.has(c));e.innerHTML=ry(this.w('[data-ch="years"]'),300,t.cats,i,{dec:t.mode==="el"?0:1,minLabel:t.mode==="el"?120:6});let r=t.series[t.series.length-1],a=t.until.toLocaleDateString("nl-NL",{day:"numeric",month:"short"}),o=t.series.map((l,c)=>{let h=c===t.series.length-1,d=!h&&l.complete&&l.same>0?Math.round((r.same-l.same)/l.same*100):null;return`<tr><td><i style="background:${l.color}"></i>${Rt(l.name)}</td><td>${l.tot?kt(l.tot,0)+" "+t.unit:"\u2014"}${l.tot&&!l.complete?' <span class="nowtag">onvolledig</span>':""}</td><td>${l.same?kt(l.same,0)+" "+t.unit:"\u2014"}</td><td>${h?'<span class="nowtag">lopend</span>':d!=null?`<span class="${d>0?"more":"less"}">nu ${d>0?"+":""}${d}%</span>`:""}</td></tr>`}).join("");this.el.querySelector(".ytot").innerHTML=`<table class="tt"><thead><tr><th>${t.mode==="el"?"Seizoen":"Jaar"}</th><th>Totaal</th><th>Zelfde periode (t/m ${a})</th><th>Verschil</th></tr></thead><tbody>${o}</tbody></table>`}async load(){let t=this.cfg,e=new Date(this.now());e.setHours(0,0,0,0),this.pw=t.power?await this.history(t.power,+e):[];let n=[t.electricity_today,t.gas_today].filter(Boolean);this.days=n.length?await this.daily(n,this.range):{};for(let[i,r]of[["el",t.electricity_today],["gas",t.gas_today]]){let a=await this.dayMap(i,+e-this.range*864e5,+e);a&&a.size&&(this.days[r]=[...a].map(([o,l])=>({t:o,v:l})))}this.hasStats()&&this.loadYears(),this._lt=Date.now(),this.draw(),this.update()}update(){let t=this.cfg,e=this.card._solarCfg();this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.load());let n=this.fmtEnt(t.power,0);this.setTile("power",n.v,n.u,n.n!=null&&n.n<0?"teruglevering":"afname van het net");let i=this.fmtEnt(t.electricity_today,2);this.setTile("el",i.v,i.u,this._cmp("el",i.n,"kWh"));let r=this.fmtEnt(t.gas_today,2);if(this.setTile("gas",r.v,r.u,this._cmp("gas",r.n,"m\xB3")),t.solar_today){let c=this.fmtEnt(t.solar_today,2);this.setTile("sol",c.v,c.u,"")}else if(e){let c=Ds(this.now(),e);this.setTile("sol",kt(Ns(c,+this.now()),2),"kWh",`van ${kt(Ns(c),1)} kWh bij heldere lucht`)}let a=(t.devices||[]).map(c=>({...c,n:bn(this.st(c.entity))??0})).sort((c,h)=>h.n-c.n),o=Math.max(50,...a.map(c=>c.n)),l=this.el.querySelector(".devs");l&&(l.innerHTML=a.map(c=>`<div class="dev" data-e="${Rt(c.entity)}"><div class="dn"><span>${Rt(c.name)}</span><b>${c.n>=1e3?kt(c.n/1e3,2)+" kW":kt(c.n,0)+" W"}</b></div><div class="db"><i style="width:${Math.min(100,c.n/o*100)}%;${c.n<1?"opacity:.25":""}"></i></div></div>`).join("")||'<div class="empty">Voeg <code>devices</code> toe in de configuratie.</div>',l.querySelectorAll(".dev").forEach(c=>c.addEventListener("click",()=>this.card._moreInfo(c.dataset.e))))}_cmp(t,e,n){let i=t==="el"?this.cfg.electricity_today:this.cfg.gas_today,r=(this.days?.[i]||[]).map(o=>o.v).filter(o=>o!=null);if(!r.length||e==null)return"";let a=r.reduce((o,l)=>o+l,0)/r.length;return`gemiddeld ${kt(a,1)} ${n} per dag`}draw(){this.drawYears();let t=this.cfg,e=+this.now(),n=new Date(e);n.setHours(0,0,0,0);let i=this.card._solarCfg(),r=this.el.querySelector('[data-ch="day"]');if(r){let a=[{pts:this.pw||[],color:"#7fd1ff",fill:.35,step:!0}];i&&a.push({pts:Ds(e,i,15),color:"#ffc857",fill:.18,dash:!0}),r.innerHTML=Ru(this.w('[data-ch="day"]'),210,{x0:+n,x1:+n+864e5,series:a,now:e,fmt:o=>o>=1e3?kt(o/1e3,1)+"k":kt(o,0),xticks:[0,3,6,9,12,15,18,21,24].map(o=>[+n+o*36e5,String(o).padStart(2,"0")])})}for(let[a,o,l,c,h]of[["el",t.electricity_today,"#ffd27a","kWh",1],["gas",t.gas_today,"#ff9f6b","m\xB3",1]]){let d=this.el.querySelector(`[data-ch="${a}"]`);if(!d)continue;let u=this.days?.[o]||[],p=bn(this.st(o)),f=[];for(let w=this.range-1;w>=0;w--){let M=+n-(w+1)*864e5,_=u.find(R=>Math.abs(R.t-M)<6*36e5);f.push({label:new Date(M).toLocaleDateString("nl-NL",{day:"numeric",month:this.range>14?"numeric":"short"}).replace(".",""),title:new Date(M).toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"}),v:_?.v??null})}f.push({label:"vandaag",v:p,hi:!0}),d.innerHTML=sy(this.w(`[data-ch="${a}"]`),180,f,{color:l,fmt:w=>kt(w,Number.isInteger(Math.round(w*1e3)/1e3)?0:1),top:w=>kt(w,2)});let x=f.slice(0,-1).map(w=>w.v).filter(w=>w!=null),m=x.reduce((w,M)=>w+M,0),g=this.el.querySelector(`.sum[data-s="${a}"]`);g&&(g.innerHTML=x.length?`Totaal ${this.range} dagen: <b>${kt(m,h)} ${c}</b> \xB7 gemiddeld <b>${kt(m/x.length,2)} ${c}</b> per dag`:"Nog geen statistieken beschikbaar")}}},qc=class extends yi{render(){let t=this.cfg;this.el.innerHTML=this.head(t.name||"Weer",t.subtitle||"Egmond aan Zee")+`
      <div class="grid g4">
        ${this.panel("s2 wnow","",'<div class="now"></div>')}
        ${this.panel("s1 wwind","Wind op het strand",'<div class="compass"></div>')}
        ${this.panel("s1 wsun","Zon",'<div class="sunbox"></div>')}
        ${this.panel("s3 whour","Komende 24 uur",'<div class="hrs"></div><div class="ch" data-ch="hr"></div>')}
        ${this.panel("s1 wmoon","Maan",'<div class="moonbox"></div>')}
        ${this.panel("s4 wdays","Komende dagen",'<div class="days"></div>')}
        ${t.wind_kmh||t.wind_gust?this.panel("s4 whist","Wind afgelopen 24 uur",'<div class="ch" data-ch="wh"></div><div class="lg"><i style="background:#7fd1ff"></i>Wind <i style="background:#ffa94d"></i>Stoten <span class="whs"></span></div>'):""}
      </div>`,this.onClickMore(".wnow",t.weather),this.onClickMore(".wwind",t.wind_type||t.wind_speed||t.weather),this.onClickMore(".wsun",t.sun||"sun.sun"),this.watchSize(),this.subscribe(),this.loadWind()}async loadWind(){let t=this.cfg,e=+this.now()-24*36e5;this.wh={kmh:t.wind_kmh?await this.history(t.wind_kmh,e):[],gust:t.wind_gust?await this.history(t.wind_gust,e):[]},this._lt=Date.now(),this.drawWind()}drawWind(){let t=this.el.querySelector('[data-ch="wh"]');if(!t||!this.wh)return;let e=+this.now(),n=e-24*36e5,i=new Date(n);i.setMinutes(0,0,0);let r=[];for(let c=+i+36e5;c<=e;c+=36e5)new Date(c).getHours()%3===0&&r.push([c,String(new Date(c).getHours()).padStart(2,"0")+":00"]);t.innerHTML=Ru(this.w('[data-ch="wh"]'),170,{x0:n,x1:e,now:e,series:[{pts:this.wh.kmh,color:"#7fd1ff",fill:.3},{pts:this.wh.gust,color:"#ffa94d",width:1.6}],fmt:c=>kt(c,0),xticks:r});let a=Math.max(0,...this.wh.gust.map(c=>c[1])),o=this.wh.kmh.length?this.wh.kmh.reduce((c,h)=>c+h[1],0)/this.wh.kmh.length:null,l=this.el.querySelector(".whs");l&&(l.innerHTML=`${o!=null?`\xB7 gemiddeld <b>${kt(o,0)} km/u</b>`:""}${a?` \xB7 hardste stoot <b>${kt(a,0)} km/u</b>`:""}`)}async subscribe(){this.unsub();let t=this.cfg.weather;if(!t)return;let e=this.hass?.connection,n=async i=>{if(this.hass?.demoForecast){this.fc={...this.fc,[i]:this.hass.demoForecast(i)},this.draw();return}if(e?.subscribeMessage)try{let r=await e.subscribeMessage(a=>{this.fc={...this.fc,[i]:a.forecast||[]},this.draw()},{type:"weather/subscribe_forecast",forecast_type:i,entity_id:t});this._unsubs.push(r)}catch{}};this._unsubs=[],this.fc={daily:this.st(t)?.attributes.forecast||[]},await n("daily"),await n("hourly")}unsub(){(this._unsubs||[]).forEach(t=>{try{t()}catch{}}),this._unsubs=[]}destroy(){super.destroy(),this.unsub()}update(){let t=this.cfg,e=this.st(t.weather),n=e?.attributes||{},i=this.st(t.sun||"sun.sun")?.state==="below_horizon",r=bn(this.st(t.temperature))??n.temperature,a=this.el.querySelector(".now");if(a){let o=(this.fc?.daily||[])[0];a.innerHTML=`<div class="nowl">${_i(e?.state,i)}<div><div class="big">${r!=null?kt(r,1):"\u2014"}<span>\xB0C</span></div><div class="cond">${Rt(Ar[e?.state]||e?.state||"")}${o?` \xB7 max ${kt(o.temperature,0)}\xB0 min ${kt(o.templow??o.temperature,0)}\xB0`:""}</div></div></div>
        <div class="facts">
          ${n.humidity!=null?`<div>${xe("drop")}<span>Vocht</span><b>${kt(n.humidity,0)} %</b></div>`:""}
          ${n.pressure!=null?`<div>${xe("gauge")}<span>Luchtdruk</span><b>${kt(n.pressure,0)} hPa</b></div>`:""}
          ${o?.precipitation!=null?`<div>${xe("water")}<span>Neerslag vandaag</span><b>${kt(o.precipitation,1)} mm</b></div>`:""}
          ${n.uv_index!=null?`<div>${xe("sun")}<span>UV-index</span><b>${kt(n.uv_index,0)}</b></div>`:""}
          ${n.visibility!=null?`<div>${xe("wave")}<span>Zicht</span><b>${kt(n.visibility,0)} km</b></div>`:""}
        </div>`}this.compass(),this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.loadWind()),this.sun(),this.moon()}sun(){let t=this.el.querySelector(".sunbox");if(!t)return;let e=this.hass?.config||{},n=e.latitude??52.62,i=e.longitude??4.63,r=+this.now(),a=Qc(r,n,i),o=mi(new Date(r),n,i),l=200,c=92,h=a.rise&&a.set?Math.max(0,Math.min(1,(r-a.rise)/(a.set-a.rise))):0,d=16+h*(l-32),u=c-14-Math.sin(h*Math.PI)*(c-30),p=r>a.rise&&r<a.set,f=a.set-a.rise,x=Math.floor(f/36e5),m=Math.round(f%36e5/6e4);t.innerHTML=`<svg viewBox="0 0 ${l} ${c}" class="sarc"><line x1="6" x2="${l-6}" y1="${c-14}" y2="${c-14}" class="hz"/><path d="M16 ${c-14} Q ${l/2} ${-c+42} ${l-16} ${c-14}" class="arc0"/>${p?`<circle cx="${d}" cy="${u}" r="7" fill="#ffc857" class="sdot"/>`:""}</svg>
      <div class="srow"><div><span>Op</span><b>${a.rise?Sr(a.rise):"\u2014"}</b></div><div><span>Onder</span><b>${a.set?Sr(a.set):"\u2014"}</b></div><div><span>Daglicht</span><b>${x}u ${m}m</b></div></div>
      <div class="sec c">${p?`Nu ${kt(o.alt,0)}\xB0 boven de horizon`:`Hoogste stand vandaag ${kt(a.maxAlt,0)}\xB0`}</div>`}moon(){let t=this.el.querySelector(".moonbox");if(!t)return;let e=+this.now(),n=oy(e),i=(1-Math.cos(2*Math.PI*n))/2,r=o=>{let l=(o-n+1)%1*ro;return l<.5&&(l+=ro),new Date(e+l*864e5)},a=o=>o.toLocaleDateString("nl-NL",{weekday:"short",day:"numeric",month:"short"});t.innerHTML=`<div class="mrow">${cy(n)}<div><div class="big2">${Rt(ly(n))}</div><div class="sec">${kt(i*100,0)}% verlicht</div></div></div>
      <div class="srow"><div><span>Volle maan</span><b>${a(r(.5))}</b></div><div><span>Nieuwe maan</span><b>${a(r(0))}</b></div></div>`}draw(){this.drawWind(),this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.loadWind());let t=this.st(this.cfg.sun||"sun.sun")?.state==="below_horizon",e=(this.fc?.hourly||[]).filter(o=>Date.parse(o.datetime)>=+this.now()-36e5).slice(0,25),n=this.el.querySelector(".hrs"),i=this.el.querySelector('[data-ch="hr"]');if(n&&i)if(e.length>1){let o=this.w('[data-ch="hr"]'),l=Date.parse(e[0].datetime),c=Date.parse(e[e.length-1].datetime),h=o<560?4:3;n.innerHTML=e.filter((S,v)=>v%h===0).map(S=>{let v=Date.parse(S.datetime),E=new Date(v).getHours();return`<div style="left:${40+(v-l)/(c-l)*(o-50)}px"><div class="hh">${String(E).padStart(2,"0")}</div>${_i(S.condition,E<8||E>17)}<b>${kt(S.temperature,0)}\xB0</b></div>`}).join("");let d=e.map(S=>[Date.parse(S.datetime),S.temperature]),u=e.map(S=>[Date.parse(S.datetime),S.precipitation||0]),p=Math.floor(Math.min(...d.map(S=>S[1]))-1),f=Math.ceil(Math.max(...d.map(S=>S[1]))+1),x=Math.max(2,...u.map(S=>S[1])),m={l:40,r:10,t:8,b:20},g=130,w=S=>m.l+(S-l)/(c-l)*(o-m.l-m.r),M=S=>m.t+(1-(S-p)/(f-p))*(g-m.t-m.b),_=S=>g-m.b-S/x*(g-m.t-m.b)*.7,R=Math.max(3,(o-50)/e.length*.6),T=`<svg width="${o}" height="${g}" class="chart">`;for(let S=0;S<=3;S++){let v=p+(f-p)*S/3,E=M(v);T+=`<line class="gl" x1="${m.l}" x2="${o-m.r}" y1="${E}" y2="${E}"/><text class="yt" x="${m.l-6}" y="${E+3.5}" text-anchor="end">${kt(v,0)}\xB0</text>`}T+=u.map(([S,v])=>v>0?`<rect x="${w(S)-R/2}" y="${_(v)}" width="${R}" height="${g-m.b-_(v)}" rx="2" fill="#6fb2ff" opacity=".75"><title>${kt(v,1)} mm</title></rect>`:"").join("");let C=d.map(([S,v],E)=>`${E?"L":"M"}${w(S).toFixed(1)} ${M(v).toFixed(1)}`).join(" ");T+=`<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb26b" stop-opacity=".35"/><stop offset="1" stop-color="#ffb26b" stop-opacity="0"/></linearGradient></defs><path d="${C} L${w(c)} ${g-m.b} L${w(l)} ${g-m.b}Z" fill="url(#tg)"/><path d="${C}" fill="none" stroke="#ffb26b" stroke-width="2.2"/>`;let L=u.reduce((S,v)=>S+v[1],0);T+=`<text class="xt" x="${o-m.r}" y="${g-5}" text-anchor="end">${L>0?`${kt(L,1)} mm regen verwacht`:"droog"}</text></svg>`,i.innerHTML=T}else n.innerHTML="",i.innerHTML='<div class="empty">Geen uurverwachting beschikbaar voor deze weer-entity.</div>';let r=(this.fc?.daily||[]).slice(0,7),a=this.el.querySelector(".days");if(a)if(r.length){let o=Math.min(...r.map(h=>h.templow??h.temperature)),l=Math.max(...r.map(h=>h.temperature)),c=Math.max(1,l-o);a.innerHTML=r.map((h,d)=>{let u=new Date(h.datetime),p=h.templow??h.temperature;return`<div class="day"><div class="dname">${d===0?"Vandaag":u.toLocaleDateString("nl-NL",{weekday:"short"})}</div>${_i(h.condition,!1)}<div class="tr"><span>${kt(p,0)}\xB0</span><div class="rgb"><i style="left:${(p-o)/c*100}%;right:${100-(h.temperature-o)/c*100}%"></i></div><b>${kt(h.temperature,0)}\xB0</b></div><div class="dmeta">${h.precipitation?`${kt(h.precipitation,1)} mm`:"droog"}${h.wind_speed!=null?` \xB7 ${xi(Wc(h.wind_bearing)??0)} ${kt(h.wind_speed,0)}`:""}</div></div>`}).join("")}else a.innerHTML='<div class="empty">Geen dagverwachting beschikbaar.</div>'}};function hy(s,t,{x0:e,x1:n,fc:i,astro:r,past:a,now:o,events:l}){let c={l:44,r:12,t:26,b:22},h=[...i,...r,...a].filter(_=>_[0]>=e&&_[0]<=n).map(_=>_[1]),d=Math.min(-100,Math.floor((Math.min(...h,0)-10)/50)*50),u=Math.max(150,Math.ceil((Math.max(...h,0)+25)/50)*50),p=_=>c.l+(_-e)/(n-e)*(s-c.l-c.r),f=_=>c.t+(1-(_-d)/(u-d))*(t-c.t-c.b),x=`<svg width="${s}" height="${t}" class="chart">`;for(let _=d;_<=u;_+=50)x+=`<line class="gl" x1="${c.l}" x2="${s-c.r}" y1="${f(_)}" y2="${f(_)}"/><text class="yt" x="${c.l-6}" y="${f(_)+3.5}" text-anchor="end">${_}</text>`;x+=`<text class="yt" x="4" y="${c.t-12}">cm NAP</text>`,x+=`<line x1="${c.l}" x2="${s-c.r}" y1="${f(0)}" y2="${f(0)}" stroke="#9e9e9e" stroke-dasharray="4 4" opacity=".7"/><text class="yt" x="${c.l+6}" y="${f(0)-4}">NAP</text>`;let m=s<560?6:(n-e)/36e5>20?3:2,g=new Date(e);g.setMinutes(0,0,0);for(let _=+g;_<=n;_+=36e5){let R=new Date(_);R.getHours()%m||_<e||(x+=`<text class="xt" x="${p(_)}" y="${t-6}" text-anchor="middle">${R.getHours()===0?R.toLocaleDateString("nl-NL",{weekday:"short"}):String(R.getHours()).padStart(2,"0")+":00"}</text>`)}let w=_=>_.filter(R=>R[0]>=e&&R[0]<=n).map((R,T)=>`${T?"L":"M"}${p(R[0]).toFixed(1)} ${f(R[1]).toFixed(1)}`).join(" "),M=(_,R,T)=>{let C=_.filter(S=>S[0]>=e&&S[0]<=n);if(C.length<2)return"";let L=w(C);return`<defs><linearGradient id="${R}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa3ff" stop-opacity="${T}"/><stop offset="1" stop-color="#4fa3ff" stop-opacity="0"/></linearGradient></defs><path d="${L} L${p(C[C.length-1][0])} ${t-c.b} L${p(C[0][0])} ${t-c.b}Z" fill="url(#${R})"/><path d="${L}" fill="none" stroke="#4fa3ff" stroke-width="2.2"/>`};x+=M(a,"tp",.18),x+=M(i.filter(_=>_[0]>=o-6e5),"tf",.38),r.length>1&&(x+=`<path d="${w(r)}" fill="none" stroke="#b0b8c4" stroke-width="1.3" stroke-dasharray="4 4"/>`);for(let _ of l){if(_.t<e||_.t>n)continue;let R=p(_.t),T=f(_.v),C=_.hw;x+=`<circle cx="${R}" cy="${T}" r="3.5" fill="#fff"/><text class="ev" x="${R}" y="${C?T-9:T+17}" text-anchor="middle">${C?"HW":"LW"} ${Sr(_.t)} \xB7 ${Math.round(_.v)}</text>`}return o>e&&o<n&&(x+=`<line x1="${p(o)}" x2="${p(o)}" y1="${c.t-6}" y2="${t-c.b}" stroke="#e53935" stroke-width="1.5"/><text x="${p(o)}" y="${c.t-10}" text-anchor="middle" class="nowt">Nu</text>`),x+"</svg>"}function th(s){let t=[];for(let n=1;n<s.length-1;n++){let[i,r]=s[n],a=!0,o=!0;for(let l=n-1;l>=0&&i-s[l][0]<=54e5;l--)s[l][1]>r&&(a=!1),s[l][1]<r&&(o=!1);for(let l=n+1;l<s.length&&s[l][0]-i<=54e5;l++)s[l][1]>=r&&(a=!1),s[l][1]<=r&&(o=!1);(a||o)&&!t.some(l=>Math.abs(l.t-i)<3*36e5)&&t.push({t:i,v:r,hw:a})}return t}var ao=s=>(s?.attributes?.Forecast||s?.attributes?.forecast||[]).map(t=>[Date.parse(t.Time??t.time??t.datetime),Number(t.Value??t.value)]).filter(t=>!isNaN(t[0])&&!isNaN(t[1])).sort((t,e)=>t[0]-e[0]),Tu=(s,t)=>`https://www.youtube-nocookie.com/embed/${encodeURIComponent(s)}?autoplay=1&mute=1&controls=${t?1:0}&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${encodeURIComponent(s)}`,dy=[["dolfijn",/^(Tursiops|Lagenorhynchus|Leucopleurus|Delphinus|Stenella|Grampus|Globicephala|Orcinus|Pseudorca)\b/i,/dolfijn|tuimelaar|griend|orka|zwaardwalvis/i],["walvis",/^(Megaptera|Balaenoptera|Physeter|Hyperoodon|Mesoplodon|Ziphius|Eubalaena|Delphinapterus|Monodon)\b/i,/walvis|bultrug|vinvis|potvis|butskop/i],["bruinvis",/^Phocoena\b/i,/bruinvis/i],["zeehond",/^(Phoca|Halichoerus|Pusa|Cystophora|Erignathus|Odobenus)\b/i,/zeehond|walrus/i]];function uy(s){let t=s?.attributes?.sightings;return Array.isArray(t)?t.map(e=>{let n=dy.find(([,r,a])=>r.test(e.scientific||"")||a.test(e.species||"")),i=typeof e.ts=="number"?e.ts<1e12?e.ts*1e3:e.ts:Date.parse(e.observed_at||e.ts||"");return n?{...e,kind:n[0],t:isNaN(i)?null:i}:null}).filter(Boolean).sort((e,n)=>(n.t||0)-(e.t||0)):[]}var fy={dolfijn:"Dolfijnen",walvis:"Walvissen",bruinvis:"Bruinvissen",zeehond:"Zeehonden"};function py(s,t){if(!s)return"";let e=Math.round((t-s)/6e4);if(e<60)return`${Math.max(1,e)} min geleden`;if(e<12*60)return`${Math.round(e/60)} uur geleden`;let n=new Date(s),i=new Date(t);return i.setHours(0,0,0,0),`${+n>=+i?"vandaag":+n>=+i-864e5?"gisteren":n.toLocaleDateString("nl-NL",{weekday:"short",day:"numeric",month:"short"})} ${Sr(s)}`}var Yc=class extends yi{render(){let t=this.cfg,e=t.webcams||[],n=[];e.forEach((i,r)=>{let a=i.group||"Webcams",o=n.find(l=>l.name===a);o||n.push(o={name:a,items:[]}),o.items.push(r)}),this.el.innerHTML=this.head(t.name||"Zee",t.subtitle||"Strand Egmond aan Zee")+`
      <div class="grid g4">
        ${this.panel("s3 stide",`${xe("wave")} Eb en vloed`,'<div class="tsum"></div><div class="ch" data-ch="tide"></div><div class="lg"><i style="background:#4fa3ff"></i>Verwacht, incl. wind <i style="background:#b0b8c4"></i>Astronomisch getij <i style="background:#e53935"></i>Nu</div>')}
        ${this.panel("s1 swind","Wind op het strand",'<div class="compass vert"></div>')}
        ${t.sightings?this.panel("s4 smam",`${xe("fin")} Gespot voor de kust`,'<div class="mam"></div>','<span class="matt">bron: waarneming.nl</span>'):""}
        ${n.map(i=>`<div class="gh s4">${Rt(i.name)}</div>`+i.items.map(r=>this.panel("s2 cam",`${xe("camera")} ${Rt(e[r].name||"Webcam")}`,`<div class="cbox" data-i="${r}"></div>`,`<button class="fs" data-i="${r}" title="Groot bekijken"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`)).join("")).join("")||this.panel("s4","Webcams",'<div class="empty">Nog geen webcams ingesteld. Zet ze onder <code>webcams</code> in de configuratie.</div>')}
      </div>`,this.el.querySelectorAll(".cbox").forEach(i=>{let r=e[+i.dataset.i];r.youtube?(i.style.backgroundImage=`url(https://i.ytimg.com/vi/${encodeURIComponent(r.youtube)}/hqdefault.jpg)`,i.innerHTML=`<iframe src="${Tu(r.youtube)}" allow="autoplay; encrypted-media; picture-in-picture" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" title="${Rt(r.name||"Webcam")}"></iframe>`):r.entity?(i.innerHTML='<img alt="">',i.addEventListener("click",()=>this.card._moreInfo(r.entity))):r.iframe?i.innerHTML=`<iframe src="${Rt(r.iframe)}" allow="autoplay; fullscreen" loading="lazy" referrerpolicy="no-referrer"></iframe>`:r.url?i.innerHTML=`<img alt="" src="${Rt(r.url)}">`:i.innerHTML='<div class="camph">'+xe("camera")+"<span>Webcam</span></div>"}),this.el.querySelectorAll(".fs").forEach(i=>i.addEventListener("click",r=>{r.stopPropagation(),this.big(e[+i.dataset.i])})),this.onClickMore(".swind",t.wind_type||t.wind_speed),this.onClickMore(".tsum",t.tide_now),this._mk=null,this.watchSize(),this.load()}big(t){let e=document.createElement("div");e.className="ovl";let n=t.youtube?Tu(t.youtube,!0):Rt(t.iframe||t.url||"");e.innerHTML=`<div class="ovw"><div class="ovh"><span>${Rt(t.name||"Webcam")}</span><button class="x" title="Sluiten">\u2715</button></div><iframe src="${n}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;let i=()=>e.remove();e.addEventListener("click",r=>{(r.target===e||r.target.closest(".x"))&&i()}),this.el.getRootNode().querySelector(".root").appendChild(e),this._ovl=e}destroy(){super.destroy(),this._ovl?.remove()}async load(){this.cfg.tide_now&&(this.past=await this.history(this.cfg.tide_now,+this.now()-7*36e5)),this._lt=Date.now(),this.draw()}update(){this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.load()),this.compass(),(this.cfg.webcams||[]).forEach((t,e)=>{let n=this.el.querySelector(`.cbox[data-i="${e}"] img`);if(n&&t.entity){let i=this.st(t.entity)?.attributes.entity_picture;i&&n.dataset.p!==i&&(n.dataset.p=i,n.src=i)}}),this.summary(),this.mammals()}mammals(){let t=this.el.querySelector(".mam");if(!t)return;let e=this.st(this.cfg.sightings),n=e?e.last_updated+e.state:"x",i=+this.now(),r=n+"|"+Math.floor(i/6e4);if(this._mk===r)return;if(this._mk=r,!e){t.innerHTML=`<div class="empty">Sensor <code>${Rt(this.cfg.sightings)}</code> niet gevonden. Installeer de waarneming.nl-integratie (ha-waarneming) met soortgroep zoogdieren.</div>`;return}if(e.state==="unavailable"){t.innerHTML='<div class="empty">waarneming.nl is nu niet bereikbaar.</div>';return}let a=uy(e),o=e.attributes.days,l=e.attributes.radius_km,c=`${o?`afgelopen ${o===1?"24 uur":o+" dagen"}`:"recent"}${l?` \xB7 binnen ${kt(l,0)} km`:""}`;if(!a.length){t.innerHTML=`<div class="mnone">${xe("fin")}<span>Niets gespot ${Rt(c)}. Blijf kijken!</span></div>`;return}let h={};a.forEach(u=>{h[u.kind]=(h[u.kind]||0)+(Number(u.count)||1)});let d=["dolfijn","walvis","bruinvis","zeehond"];t.innerHTML=`<div class="chips mchips">${d.filter(u=>h[u]).map(u=>`<div class="${u==="dolfijn"||u==="walvis"?"hot":""}"><span>${fy[u]}</span><b>${h[u]}</b></div>`).join("")}<div class="mspan"><span>Periode</span><b><small>${Rt(c)}</small></b></div></div>
      <div class="mlist">${a.map(u=>`<a class="mrow ${u.kind}" ${u.url?`href="${Rt(u.url)}" target="_blank" rel="noopener"`:""}><i></i><span class="mn"><b>${Rt(u.species)}${Number(u.count)>1?` <small>\xD7 ${Rt(u.count)}</small>`:""}</b><small>${Rt(u.place||"")}${u.distance_km!=null?` \xB7 ${kt(u.distance_km,1)} km`:""}</small></span><span class="mt">${Rt(py(u.t,i))}</span></a>`).join("")}</div>`}_tide(){let t=this.cfg,e=+this.now(),n=ao(this.st(t.tide_forecast)),i=ao(this.st(t.tide_astro_forecast)),r=bn(this.st(t.tide_now))??(n.length?n.reduce((d,u)=>Math.abs(u[0]-e)<Math.abs(d[0]-e)?u:d)[1]:null),a=n.find(d=>d[0]>=e+30*6e4),o=a&&r!=null?a[1]>r:null,l=bn(this.st(t.tide_astro_now)),c=[];for(let[d,u]of[[t.high_water,!0],[t.low_water,!1]]){let p=this.st(d),f=Date.parse(p?.attributes?.Expected_Peak_Time||"");p&&!isNaN(f)&&c.push({t:f,v:bn(p),hw:u})}let h=th([...(this.past||[]).filter(d=>d[0]<(n[0]?.[0]??1/0)),...n]);return{fc:n,astro:i,cur:r,rising:o,surge:r!=null&&l!=null?r-l:null,evs:c.sort((d,u)=>d.t-u.t),ext:h,now:e}}summary(){let t=this.el.querySelector(".tsum");if(!t)return;let e=this.cfg,n=this._tide(),i=this.st(e.tide_phase)?.state,r=n.evs.length?n.evs:n.ext.filter(l=>l.t>n.now).slice(0,2),a=this.fmtEnt(e.sea_temperature,1);t.innerHTML=`<div class="tstat ${n.rising?"up":"down"}"><div class="tico">${n.rising==null?xe("wave"):n.rising?xe("up"):xe("down")}</div><div><div class="big2">${n.rising==null?Rt(i||"\u2014"):n.rising?"Vloed":"Eb"}<span class="tsub">${n.rising==null?"":n.rising?" \xB7 opkomend":" \xB7 afgaand"}</span></div><div class="sec">${i&&n.rising!=null?Rt(i)+" \xB7 ":""}${n.surge!=null?`wind-opzet ${n.surge>0?"+":""}${kt(n.surge,0)} cm t.o.v. astronomisch`:""}</div></div></div>
      <div class="chips"><div><span>Waterstand nu</span><b>${n.cur!=null?kt(n.cur,0):"\u2014"} <small>cm NAP</small></b></div>${r.map(l=>`<div><span>${l.hw?"Hoogwater":"Laagwater"}</span><b>${Sr(l.t)} <small>${l.v!=null?kt(l.v,0)+" cm":""}</small></b></div>`).join("")}${e.sea_temperature?`<div class="seat"><span>Zeewater</span><b>${a.v} <small>${a.u||"\xB0C"}</small></b></div>`:""}</div>`;let o=t.querySelector(".seat");o&&o.addEventListener("click",l=>{l.stopPropagation(),this.card._moreInfo(e.sea_temperature)})}draw(){this.summary();let t=this.el.querySelector('[data-ch="tide"]');if(!t)return;let e=this._tide();if(!e.fc.length&&!(this.past||[]).length){t.innerHTML='<div class="empty">Geen getijverwachting gevonden. Controleer <code>tide_forecast</code> in de configuratie.</div>';return}let n=new Date(e.now);n.setMinutes(0,0,0);let i=+n-6*36e5,r=i+30*36e5,a=e.ext.map(o=>{let l=e.evs.find(c=>Math.abs(c.t-o.t)<72e5&&c.hw===o.hw);return l&&l.v!=null?l:o});t.innerHTML=hy(this.w('[data-ch="tide"]'),250,{x0:i,x1:r,fc:e.fc,astro:e.astro,past:(this.past||[]).filter(o=>o[0]<=e.now),now:e.now,events:a})}},Zc=class extends yi{constructor(...t){super(...t),this.opt={}}ents(){return(this.cfg.rooms||[]).flatMap(t=>(t.lights||[]).map(e=>typeof e=="string"?{entity:e}:e))}ls(t){let e=this.st(t),n=this.opt[t];if(n&&n.until>Date.now())return{on:n.on,pct:n.pct??(e?.attributes.brightness!=null?Math.round(e.attributes.brightness/2.55):null),st:e};delete this.opt[t];let i=e?.attributes.brightness;return{on:e?.state==="on",pct:e?.state==="on"&&i!=null?Math.max(1,Math.round(i/2.55)):null,st:e}}dimmable(t){let e=this.st(t),n=e?.attributes.supported_color_modes;return/^light\./.test(t)&&!!e&&(!n||n.some(i=>i!=="onoff"))}render(){let t=this.cfg.rooms||[],e=t.map((r,a)=>[r,a]).filter(([r])=>!r.outside),n=t.map((r,a)=>[r,a]).filter(([r])=>r.outside),i=([r,a])=>`
      <section class="glass lroom" data-r="${a}">
        <div class="lrh"><span class="lri">${xe(r.icon||(r.outside?"tree":"bulb"))}</span><span class="lrn"><b>${Rt(r.name)}</b><small></small></span>
          <button class="sw" aria-label="${Rt(r.name)} aan of uit"><i></i></button></div>
        <div class="lgrid">${(r.lights||[]).map(o=>{let l=typeof o=="string"?{entity:o}:o;return`
          <button class="lt" data-e="${Rt(l.entity)}"><span class="lf"></span><span class="lti">${xe(l.icon||(/^switch\./.test(l.entity)?"string":"bulb"))}</span><span class="ltt"><b>${Rt(l.name||l.entity)}</b><small></small></span></button>`}).join("")}</div>
      </section>`;this.el.innerHTML=`${this.head(this.cfg.title||"Lichten","")}
      <div class="lbar"><div class="lsum"></div><button class="alloff">${xe("power")}<span>Alles uit</span></button></div>
      ${e.length?`<div class="gh">Binnen</div><div class="lrooms">${e.map(i).join("")}</div>`:""}
      ${n.length?`<div class="gh">Buiten</div><div class="lrooms">${n.map(i).join("")}</div>`:""}
      <div class="lhint">Tik om aan of uit te zetten \xB7 sleep opzij om te dimmen \xB7 houd vast voor meer</div>`,this.el.querySelector(".alloff").addEventListener("click",()=>this.set(this.ents().map(r=>r.entity).filter(r=>this.ls(r).on),!1)),this.el.querySelectorAll(".lroom").forEach(r=>{let a=t[+r.dataset.r],o=(a.lights||[]).map(l=>typeof l=="string"?l:l.entity);r.querySelector(".sw").addEventListener("click",()=>{let l=o.some(c=>this.ls(c).on);this.set(o,!l)})}),this.el.querySelectorAll(".lt").forEach(r=>this.bindTile(r))}set(t,e,n){if(!t.length)return;let i={};t.forEach(r=>{(i[r.split(".")[0]]=i[r.split(".")[0]]||[]).push(r),this.opt[r]={on:e,pct:e?n:null,until:Date.now()+4e3}});for(let[r,a]of Object.entries(i)){let o={entity_id:a};e&&n!=null&&r==="light"&&(o.brightness_pct=n),this.hass?.callService(r,e?"turn_on":"turn_off",o)}this.update()}bindTile(t){let e=t.dataset.e,n=null,i=0,r=!1,a=null,o=1,l=!1;t.addEventListener("pointerdown",h=>{n=h.clientX;let d=this.ls(e);i=d.on?d.pct??100:0,r=!1,l=!1,o=t.clientWidth,a=setTimeout(()=>{a=null,l||(n=null,this.card._moreInfo(e))},550)}),t.addEventListener("pointermove",h=>{if(n==null)return;let d=h.clientX-n;if(!r&&Math.abs(d)>10&&this.dimmable(e)&&(r=!0,t.setPointerCapture(h.pointerId),t.classList.add("dimming")),Math.abs(d)>6&&(l=!0,clearTimeout(a),a=null),r){let u=Math.max(1,Math.min(100,Math.round(i+d/o*100)));this.opt[e]={on:!0,pct:u,until:Date.now()+4e3},this.paint(t)}});let c=h=>{if(clearTimeout(a),a=null,n==null)return;if(n=null,t.classList.remove("dimming"),r){this.set([e],!0,this.opt[e]?.pct??100);return}if(l||h.type==="pointercancel")return;let d=this.ls(e);d.st&&d.st.state!=="unavailable"&&this.set([e],!d.on)};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("contextmenu",h=>h.preventDefault())}paint(t){let e=t.dataset.e,n=this.ls(e),i=!n.st||n.st.state==="unavailable";t.classList.toggle("on",n.on),t.classList.toggle("un",i),t.querySelector(".lf").style.width=n.on?`${n.pct??100}%`:"0%",t.querySelector("small").textContent=i?n.st?"Niet bereikbaar":"Niet gevonden":n.on?n.pct!=null?`${n.pct}%`:"Aan":"Uit"}update(){if(!this.hass)return;this.el.querySelectorAll(".lt").forEach(a=>this.paint(a));let t=this.cfg.rooms||[],e=0,n=0,i=0,r=0;this.el.querySelectorAll(".lroom").forEach(a=>{let o=t[+a.dataset.r],l=(o.lights||[]).map(h=>typeof h=="string"?h:h.entity),c=l.filter(h=>this.ls(h).on).length;e+=c,n+=l.length,o.outside?r+=c:i+=c,a.classList.toggle("on",c>0),a.querySelector(".sw").classList.toggle("on",c>0),a.querySelector(".lrn small").textContent=c?`${c} van ${l.length} aan`:l.length>1?"Alles uit":"Uit"}),this.el.querySelector(".ph .sub").textContent=e?`${e} van ${n} lampen aan`:"Alle lampen zijn uit",this.el.querySelector(".lsum").innerHTML=`<span class="${i?"lit":""}"><i></i>Binnen <b>${i?i+" aan":"uit"}</b></span><span class="${r?"lit":""}"><i></i>Buiten <b>${r?r+" aan":"uit"}</b></span>`,this.el.querySelector(".alloff").disabled=!e}},Er=.3048,my=1.852;function Tr(){try{return JSON.parse(localStorage.getItem("huis3d-flights")||"{}")}catch{return{}}}function Vi(s){let t=String(s&&(s.aircraft_model||s.aircraft_code)||"").trim(),e=t.match(/^(Airbus A3\d\d)-\d{2,3}(N)?/);return e?e[1]+(e[2]?"neo":""):(e=t.match(/^(Boeing 7\d7)-(\d)[0-9A-Z]{2}(\(ER\)|ER)?/),e?`${e[1]}-${e[2]}00${e[3]?"ER":""}`:(e=t.match(/^(Boeing 737 MAX \d+)/),e?e[1]:t.replace(/STD$|LR$/,"")))}function wn(s){return s&&s.distance!=null?Math.hypot(s.distance,(s.altitude||0)*Er/1e3):null}var oo=s=>s.s!=null?s.s:s.d!=null&&s.d<99?Math.hypot(s.d,(s.h||0)/1e3):99;function Cu(s){if(!Array.isArray(s)||!s.length)return;let t=Tr(),e=Date.now(),n=!1;for(let r of s){if(!r?.id||r.on_ground)continue;let a=t[r.id],o=wn(r);if(a){r.distance!=null&&r.distance<a.d&&(a.d=Math.round(r.distance*10)/10,n=!0),o!=null&&(a.s==null||o<a.s)&&(a.s=Math.round(o*10)/10,a.h=Math.round(r.altitude*Er),n=!0);continue}t[r.id]={t:e,n:r.flight_number||r.callsign||"?",c:r.callsign||"",a:r.airline_short||r.airline||"",i:r.airline_icao||"",m:r.aircraft_model||r.aircraft_code||"",o:r.airport_origin_city||r.airport_origin_code_iata||"",oc:r.airport_origin_code_iata||"",ds:r.airport_destination_city||r.airport_destination_code_iata||"",dc:r.airport_destination_code_iata||"",d:r.distance!=null?Math.round(r.distance*10)/10:99,h:r.altitude!=null?Math.round(r.altitude*Er):null,s:o!=null?Math.round(o*10)/10:null},n=!0}if(!n)return;let i=e-60*864e5;for(let[r,a]of Object.entries(t))a.t<i&&delete t[r];try{localStorage.setItem("huis3d-flights",JSON.stringify(t))}catch{}}var jc=class extends yi{constructor(...t){super(...t),this.range=7,this.sel=null,this.only=!0}aud(){return this.cfg.audible_km||5}hears(t){let e=wn(t);return!t.on_ground&&e!=null&&e<=this.aud()}ent(){return this.cfg.entity||"sensor.flightradar24_current_in_area"}flights(){return(this.st(this.ent())?.attributes.flights||[]).filter(t=>t&&t.latitude!=null)}render(){let t=this.cfg;this.el.innerHTML=this.head(t.name||"Vliegtuigen","")+`
      <div class="grid g4">
        ${this.panel("s2 fnow",`${xe("plane")} Nu boven ons`,'<div class="fnw"><div class="fstage"></div><div class="finfo"></div></div>','<span class="fsrc"></span>')}
        ${this.panel("s2 fradar",`${xe("gauge")} Radar`,'<div class="frw"><svg class="frs" viewBox="-110 -110 220 220"><defs><clipPath id="frc"><circle r="100"/></clipPath><radialGradient id="frbg"><stop offset="0" stop-color="#1d3a2c" stop-opacity=".25"/><stop offset="1" stop-color="#0c1512" stop-opacity=".1"/></radialGradient></defs><g class="frmap"></g><g class="frsw" clip-path="url(#frc)"></g><g class="frdyn"></g><g class="frwind"></g></svg><div class="flist"></div></div>','<div class="seg frf"><button data-f="1" class="on">Hoorbaar</button><button data-f="0">Alles</button></div>')}
        ${this.tile("cnt","plane","Nu boven huis","#ffc857")}
        ${this.tile("today","chart","Vandaag overgekomen","#ffc857")}
        ${this.tile("low","down","Laagste vandaag","#ffc857")}
        ${this.tile("busy","sun","Drukste uur vandaag","#ffc857")}
        ${this.panel("s2 ftop",`${xe("chart")} Vaakst overgekomen`,'<div class="ftl"></div>','<div class="seg frng"><button data-r="1">24 u</button><button data-r="7" class="on">7 d</button><button data-r="30">30 d</button></div>')}
        ${this.panel("s1 fair",`${xe("plane")} Maatschappijen`,'<div class="fal"></div>')}
        ${this.panel("s1 fams",`${xe("wind")} Schiphol`,'<div class="fap"></div>')}
      </div>
      <div class="lhint">Data: Flightradar24 \xB7 hoorbaar = binnen ${kt(this.aud(),0)} km schuine afstand van het huis \xB7 de lijst groeit vanzelf zolang het dashboard aanstaat</div>`,this.el.querySelectorAll(".frf button").forEach(e=>e.addEventListener("click",()=>{this.only=e.dataset.f==="1",this.el.querySelectorAll(".frf button").forEach(n=>n.classList.toggle("on",n===e)),this.update()})),this._mapKey="",this.el.querySelectorAll(".frng button").forEach(e=>e.addEventListener("click",()=>{this.range=+e.dataset.r,this.el.querySelectorAll(".frng button").forEach(n=>n.classList.toggle("on",n===e)),this.updTop()})),this.el.querySelector(".flist").addEventListener("click",e=>{let n=e.target.closest("[data-id]");n&&(this.sel=n.dataset.id===this.sel?null:n.dataset.id,this.update())}),this.el.querySelector(".frs").addEventListener("click",e=>{let n=e.target.closest("[data-id]");n&&(this.sel=n.dataset.id,this.update())}),this.el.querySelector(".fstage").addEventListener("click",()=>this.card._moreInfo(this.ent())),this.updTop()}cur(t){if(this.sel){let e=t.find(n=>n.id===this.sel);if(e)return e;this.sel=null}return t.filter(e=>!e.on_ground).sort((e,n)=>wn(e)-wn(n))[0]||null}update(){if(!this.hass)return;if(!this.st(this.ent())){this.el.querySelector(".finfo").innerHTML=`<div class="empty">Sensor <code>${Rt(this.ent())}</code> niet gevonden. Installeer de Flightradar24-integratie.</div>`;return}let e=this.flights(),n=e.filter(f=>!f.on_ground),i=this.cur(e);this.el.querySelector(".ph .sub").textContent=n.length?`${n.filter(f=>this.hears(f)).length} boven het huis \xB7 ${n.length} in de buurt`:"Even geen vliegtuigen in de buurt",this.stage(i),this.el.querySelector(".fsrc").textContent=i?this.sel?"gekozen":"dichtstbij":"";let r=this.el.querySelector(".finfo");if(!i)r.innerHTML='<div class="empty">Er vliegt nu niets binnen de straal. Zodra er een vliegtuig in de buurt is, verschijnt het hier.</div>';else{let f=Fs(i),x=i.altitude!=null?Math.round(i.altitude*Er):null,m=i.vertical_speed||0,g=i.ground_speed!=null?Math.round(i.ground_speed*my):null;r.innerHTML=`
        <div class="fhd"><span class="fal1" style="background:${f}"></span><div><div class="fcs">${Rt(i.flight_number||i.callsign||"\u2014")}</div><div class="sec">${Rt(i.airline_short||i.airline||"")}${i.callsign&&i.flight_number?" \xB7 "+Rt(i.callsign):""}</div></div></div>
        <div class="froute"><div><b>${Rt(i.airport_origin_code_iata||"\u2014")}</b><small>${Rt(i.airport_origin_city||"")}</small></div><div class="fline">${xe("plane")}</div><div><b>${Rt(i.airport_destination_code_iata||"\u2014")}</b><small>${Rt(i.airport_destination_city||"")}</small></div></div>
        <div class="fgrid">
          <div><span>Hoogte</span><b>${x!=null?kt(x,0)+" m":"\u2014"}</b><small>${m>300?"\u2197 stijgt":m<-300?"\u2198 daalt":"kruist"}</small></div>
          <div><span>Snelheid</span><b>${g!=null?kt(g,0)+" km/u":"\u2014"}</b><small>${i.heading!=null?"koers "+xi(i.heading):""}</small></div>
          <div><span>Afstand</span><b>${i.distance!=null?kt(i.distance,1)+" km":"\u2014"}</b><small>${i.closest_distance!=null?"dichtstbij "+kt(i.closest_distance,1):""}</small></div>
          <div><span>Toestel</span><b>${Rt(i.aircraft_code||"\u2014")}</b><small>${Rt(i.aircraft_registration||"")}</small></div>
        </div>`}this.radar(e,i);let a=Object.values(Tr()),o=new Date(this.now());o.setHours(0,0,0,0);let l=a.filter(f=>f.t>=+o&&oo(f)<=this.aud()),c=n.filter(f=>this.hears(f));this.setTile("cnt",String(c.length),"",`${n.length} in de buurt`),this.setTile("today",String(l.length),"vluchten",l.length?`${new Set(l.map(f=>f.i||f.a)).size} maatschappijen`:"telt vanaf nu");let h=a.filter(f=>f.t>=+o),d=h.filter(f=>f.h!=null&&f.h>0).sort((f,x)=>f.h-x.h)[0];this.setTile("low",d?kt(d.h,0):"\u2014",d?"m":"",d?`${d.n}${d.ds?" \u2192 "+d.ds:""}`:"");let u=new Array(24).fill(0);h.forEach(f=>u[new Date(f.t).getHours()]++);let p=u.indexOf(Math.max(...u));this.setTile("busy",h.length?`${String(p).padStart(2,"0")}:00`:"\u2014","",h.length?`${u[p]} vluchten in de buurt`:""),this.updAirport(),Date.now()-(this._topAt||0)>6e4&&this.updTop()}stage(t){let e=this.el.querySelector(".fstage"),n=t&&(t.aircraft_photo_large||t.aircraft_photo_medium||t.aircraft_photo_small),i=t?t.id+"|"+(n||""):"";if(i===this._stageKey)return;if(this._stageKey=i,!t){e.innerHTML=`<div class="fpic"><div class="fsil">${xe("plane")}</div></div>`;return}let r=`<div class="fcap"><div class="fty1">${Rt(Vi(t)||"Onbekend toestel")}</div><div class="sec">${Rt([t.aircraft_model!==Vi(t)?t.aircraft_model:"",t.aircraft_registration,t.airline_short].filter(Boolean).join(" \xB7 "))}</div></div>`;e.innerHTML=n?`${r}<div class="fpic has"><img class="fbig" src="${Rt(n)}" alt="" referrerpolicy="no-referrer" onerror="this.parentNode.classList.remove('has');this.remove()"><div class="fsil" style="color:${Fs(t)}">${xe("plane")}</div></div>`:`${r}<div class="fpic"><div class="fsil" style="color:${Fs(t)}">${xe("plane")}</div></div>`}proj(){let t=this.cfg.radar_km||55,e=this.hass.config||{},n=e.latitude??52.62,i=e.longitude??4.63,r=111.32*Math.cos(n*Math.PI/180),a=110.57,o=(d,u)=>[(u-i)*r,-(d-n)*a],l=Math.log(1+t/3),c=d=>100*Math.log(1+d/3)/l;return{R:t,lat0:n,lon0:i,km:o,m:(d,u)=>{let[p,f]=o(d,u),x=Math.hypot(p,f);if(x<1e-6)return[0,0];let m=c(x);return[p/x*m,f/x*m]},rk:c}}drawMap(t){let{m:e,rk:n,lat0:i,lon0:r}=t,a=_=>_.map(R=>R.toFixed(1)).join(","),o=(_,R=6)=>{let T=[];for(let C=0;C<_.length-1;C++)for(let L=0;L<R;L++){let S=L/R;T.push(e(_[C][0]+(_[C+1][0]-_[C][0])*S,_[C][1]+(_[C+1][1]-_[C][1])*S))}return T.push(e(..._[_.length-1])),T.map(a).join(" ")},l=[[53.3,4.85],[52.96,4.72],[52.77,4.655],[52.7,4.638],[52.62,4.622],[52.54,4.596],[52.46,4.565],[52.37,4.52],[52.24,4.43],[52,4.2]];{let _=r-.004-4.622;Math.abs(i-52.62)<.08&&Math.abs(_)<.05&&l.forEach(R=>{R[1]+=_})}let h=`<g clip-path="url(#frc)"><circle r="100" fill="url(#frbg)"/>
      <polygon points="${o(l,10)} -400,400 -400,-400" fill="rgba(60,130,210,.07)"/>
      <polyline points="${o([[52.468,4.58],[52.47,4.66],[52.43,4.75],[52.415,4.85],[52.38,4.92]],6)}" fill="none" stroke="rgba(60,130,210,.18)" stroke-width="1.4"/>`,d=e(52.3086,4.7639),u=t.km(52.3086,4.7639),p=1.5,f=(_,R)=>{let T=t.km(_,R);return[d[0]+(T[0]-u[0])*p,d[1]+(T[1]-u[1])*p]},x=[[52.3629,4.7119,52.3286,4.7089,1],[52.3313,4.74,52.2905,4.7373,1],[52.3211,4.7802,52.2907,4.7778],[52.288,4.7342,52.3043,4.7777],[52.3166,4.7463,52.3184,4.7972],[52.3001,4.7832,52.3135,4.8028]],m="",g="";for(let[_,R,T,C,L]of x){let S=f(_,R),v=f(T,C);m+=`<line class="frw1" x1="${S[0].toFixed(1)}" y1="${S[1].toFixed(1)}" x2="${v[0].toFixed(1)}" y2="${v[1].toFixed(1)}"/>`}h+=`${g}<circle cx="${d[0].toFixed(1)}" cy="${d[1].toFixed(1)}" r="${(5.2*p).toFixed(1)}" fill="rgba(255,255,255,.07)"/>${m}<text x="${(d[0]+10).toFixed(1)}" y="${(d[1]-3).toFixed(1)}" class="frap">Schiphol</text></g>`;let w=this.aud();h+=`<circle r="${n(w).toFixed(1)}" fill="rgba(255,200,87,.035)" stroke="rgba(255,200,87,.25)" stroke-dasharray="2 2"/>`;for(let _ of[1,10,25])h+=`<circle r="${n(_).toFixed(1)}" fill="none" stroke="rgba(255,255,255,.1)"/>${_===1?"":`<text x="${(n(_)*.7071+1.5).toFixed(1)}" y="${(-n(_)*.7071).toFixed(1)}" class="frk">${_} km</text>`}`;h+=`<circle r="100" fill="none" stroke="rgba(120,255,170,.15)"/>
      ${Array.from({length:36},(_,R)=>{let T=R*10*Math.PI/180,C=R%9===0?6:3;return`<line x1="${(Math.sin(T)*100).toFixed(1)}" y1="${(-Math.cos(T)*100).toFixed(1)}" x2="${(Math.sin(T)*(100-C)).toFixed(1)}" y2="${(-Math.cos(T)*(100-C)).toFixed(1)}" stroke="rgba(120,255,170,.18)" stroke-width=".6"/>`}).join("")}
      <text x="0" y="-103" class="frn">N</text>
      <g class="frhome"><circle r="2.6" fill="#ffc857"/><text x="4" y="-4" class="frt home">Thuis</text></g>`,this.el.querySelector(".frmap").innerHTML=h;let M="";for(let _=0;_<18;_++){let R=-(_+1)*2.2*Math.PI/180,T=-_*2.2*Math.PI/180;M+=`<path d="M0 0 L${(Math.sin(R)*100).toFixed(2)} ${(-Math.cos(R)*100).toFixed(2)} A100 100 0 0 1 ${(Math.sin(T)*100).toFixed(2)} ${(-Math.cos(T)*100).toFixed(2)} Z" fill="rgba(120,255,170,${(.09*(1-_/18)).toFixed(3)})"/>`}this.el.querySelector(".frsw").innerHTML=`<g>${M}<line x1="0" y1="0" x2="0" y2="-100" stroke="rgba(160,255,190,.35)" stroke-width=".7"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${this.cfg.sweep_s||9}s" repeatCount="indefinite"/></g>`}radar(t,e){let n=this.proj(),i=[n.R,n.lat0,n.lon0,this.aud()].join("|");i!==this._mapKey&&(this._mapKey=i,this.drawMap(n));let r=c=>n.m(c.latitude,c.longitude),a="",o=t.filter(c=>!this.only||this.hears(c)||e&&c.id===e.id);for(let c of o){let[h,d]=r(c);if(Math.hypot(h,d)>104)continue;let u=e&&c.id===e.id,p=Fs(c),f=this.hears(c),x=(c.coordinates||[]).slice(-25).map(m=>n.m(m[0],m[1]));x.length>1&&(a+=`<polyline points="${x.map(m=>m.map(g=>g.toFixed(1)).join(",")).join(" ")} ${h.toFixed(1)},${d.toFixed(1)}" fill="none" stroke="${u?p:"rgba(255,255,255,.18)"}" stroke-width="${u?1.4:.8}" clip-path="url(#frc)"/>`),f&&(a+=`<circle cx="${h.toFixed(1)}" cy="${d.toFixed(1)}" r="5" fill="none" stroke="#ffc857" stroke-width=".8"><animate attributeName="r" values="5;13" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="1.6s" repeatCount="indefinite"/></circle>`),a+=`<g data-id="${Rt(c.id)}" class="frp${u?" on":""}" transform="translate(${h.toFixed(1)} ${d.toFixed(1)}) rotate(${c.heading||0})" opacity="${f||u?1:.55}"><circle r="9" fill="transparent"/><path d="M0 -6 L1.2 -1.5 L6 1.5 L6 2.6 L1.2 1.4 L1 4.4 L2.6 5.6 L2.6 6.4 L0 5.6 L-2.6 6.4 L-2.6 5.6 L-1 4.4 L-1.2 1.4 L-6 2.6 L-6 1.5 L-1.2 -1.5 Z" fill="${u?"#fff":c.on_ground?"#777":p}" stroke="rgba(0,0,0,.5)" stroke-width=".5" transform="scale(${u?1.3:1})"/></g>`,(u||f)&&(a+=`<text x="${(h+8).toFixed(1)}" y="${(d-6).toFixed(1)}" class="frl">${Rt(c.flight_number||c.callsign||"")}</text>`)}this.el.querySelector(".frdyn").innerHTML=a,this.windMark();let l=t.filter(c=>!c.on_ground&&(!this.only||this.hears(c))).sort((c,h)=>wn(c)-wn(h));this.el.querySelector(".flist").innerHTML=l.length?l.slice(0,8).map(c=>`
      <button data-id="${Rt(c.id)}" class="${e&&c.id===e.id?"on":""}"><i style="background:${Fs(c)}"></i><b>${Rt(c.flight_number||c.callsign||"\u2014")}${this.hears(c)?" <em>hoorbaar</em>":""}</b>
      <span>${Rt(c.airport_origin_code_iata||"?")} \u2192 ${Rt(c.airport_destination_code_iata||"?")}</span><small>${c.altitude!=null?kt(c.altitude*Er,0)+" m hoog":""} \xB7 ${kt(c.distance||0,1)} km</small>${Vi(c)?`<small class="fty">${Rt(Vi(c))}</small>`:""}</button>`).join(""):`<div class="empty">${this.only?"Nu niets hoorbaar boven het huis.":"Geen vliegtuigen"}</div>`}windMark(){let t=this.el.querySelector(".frwind");if(!t)return;let e=this.cfg.weather||this.cfg.wind_direction?this.cfg:this.card._wxCfg?.()||{},{deg:n,b:i,color:r}=this._wind.call({cfg:e,st:h=>this.st(h)});if(n==null){let h=this.st((this.cfg.airport_prefix||"sensor.flightradar24_")+"airport_wind_direction"),d=Number(h?.state);h&&h.state!==""&&!isNaN(d)&&(n=d)}let a=this.el.querySelector(".frn");a&&(a.style.opacity=n!=null&&(n<14||n>346)?0:"");let o=`${n}|${i}|${r}`;if(o===this._windKey)return;if(this._windKey=o,n==null){t.innerHTML="";return}let l=`${xi(n)}${i!=null?` ${i}`:""}`,c=n>90&&n<270;t.innerHTML=`<g transform="rotate(${n})"><path d="M0 -91 L-5 -106 L0 -102.5 L5 -106 Z" fill="${r}" stroke="rgba(0,0,0,.45)" stroke-width=".5" style="filter:drop-shadow(0 0 3px ${r})"/>
      <text y="${c?-82:-84}" class="frwl" fill="${r}" transform="${c?"rotate(180 0 -85)":""}">${Rt(l)}</text></g><title>Wind uit het ${xi(n)}${i!=null?`, ${i} Bft`:""}</title>`}updTop(){this._topAt=Date.now();let t=Date.now()-this.range*864e5,e=Object.values(Tr()).filter(h=>h.t>=t&&oo(h)<=this.aud()),n={};for(let h of e){let d=h.n,u=n[d]=n[d]||{n:h.n,a:h.a,i:h.i,o:h.o,ds:h.ds,m:h.m,k:0,last:0,d:99};u.k++,u.last=Math.max(u.last,h.t),u.d=Math.min(u.d,h.d),h.m&&(u.m=h.m)}let i=Object.values(n).sort((h,d)=>d.k-h.k||d.last-h.last).slice(0,10),r=h=>{let d=Math.round((Date.now()-h)/6e4);return d<60?`${d} min geleden`:d<1440?`${Math.round(d/60)} uur geleden`:`${Math.round(d/1440)} d geleden`},a=Math.max(1,...i.map(h=>h.k));this.el.querySelector(".ftl").innerHTML=i.length?`<table class="nt ftt"><tr><th>Vlucht</th><th>Route</th><th>Toestel</th><th>Keer</th><th>Laatst</th></tr>${i.map(h=>`
      <tr><td><i style="background:#ffc857"></i><b>${Rt(h.n)}</b><small>${Rt(h.a)}</small></td><td>${Rt(h.o||"?")} \u2192 ${Rt(h.ds||"?")}</td><td>${Rt(h.m)}</td>
      <td><span class="fk"><i style="width:${h.k/a*100}%"></i></span>${h.k}\xD7</td><td>${r(h.last)}</td></tr>`).join("")}</table>`:'<div class="empty">Nog niets overgekomen in deze periode. Het dashboard telt elke vlucht die dicht over het huis komt; na een dag zie je hier de vaste gasten.</div>';let o={};e.forEach(h=>{let d=h.a||h.i||"?";(o[d]=o[d]||{k:0,i:h.i}).k++});let l=Object.entries(o).sort((h,d)=>d[1].k-h[1].k).slice(0,6),c=Math.max(1,...l.map(h=>h[1].k));this.el.querySelector(".fal").innerHTML=l.length?`<div class="devs">${l.map(([h,d])=>`<div class="dev"><div class="dn"><span>${Rt(h)}</span><b>${d.k}</b></div><div class="db"><i style="width:${d.k/c*100}%;background:#ffc857"></i></div></div>`).join("")}</div>`:'<div class="empty">Nog geen data</div>'}updAirport(){let t=this.cfg.airport_prefix||"sensor.flightradar24_",e=h=>this.st(t+h),n=h=>{let d=e(h);return d&&!["unknown","unavailable"].includes(d.state)?d.state:null},i=this.el.querySelector(".fap");if(n("airport_arrivals_on_time")==null){i.innerHTML='<div class="empty">Kies een luchthaven in de Flightradar24-integratie (bijv. AMS).</div>';return}let r=(h,d)=>{let u=Number(h),p=Number(d);return u+p?Math.round(u/(u+p)*100):0},a=r(n("airport_arrivals_on_time"),n("airport_arrivals_delayed")),o=r(n("departures_on_time"),n("departures_delayed")),l=Number(n("airport_wind_direction")),c=n("airport_wind_speed");i.innerHTML=`
      <div class="apr"><span>Aankomsten op tijd</span><b>${a}%</b></div><div class="db"><i style="width:${a}%;background:#ffc857"></i></div>
      <div class="apr"><span>Vertrek op tijd</span><b>${o}%</b></div><div class="db"><i style="width:${o}%;background:#ffc857"></i></div>
      <div class="apg"><div><span>Gem. vertraging</span><b>${n("departures_delay_average")??"\u2014"} min</b></div><div><span>Geannuleerd</span><b>${(Number(n("arrivals_canceled"))||0)+(Number(n("departures_canceled"))||0)}</b></div>
      <div><span>Wind</span><b>${isNaN(l)?"\u2014":xi(l)} ${c!=null?kt(c,0):""}</b></div><div><span>Zicht</span><b>${n("airport_visibility")!=null?kt(n("airport_visibility"),1)+" km":"\u2014"}</b></div></div>`}},gy={flights:jc,lights:Zc,energy:Xc,weather:qc,sea:Yc};function Iu(s,t){return yi.prototype._wind.call({cfg:t,st:e=>s._st(e)})}function Pu(s,t,e){let n=gy[t.type];return n?new n(s,t,e):null}var Lu=`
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
.matt { font-size:11px; opacity:.5; font-weight:400; margin-left:auto; text-transform:none; letter-spacing:0; }
.mchips { margin-bottom:10px; } .mchips .hot { background: rgba(255,200,87,.16); } .mchips .hot b { color:#ffc857; } .mspan { margin-left:auto; }
.mlist { display:grid; grid-template-columns: repeat(auto-fill, minmax(260px,1fr)); gap:6px; max-height:236px; overflow-y:auto; }
.mrow { display:flex; align-items:center; gap:10px; padding:8px 12px; border-radius:12px; background: rgba(255,255,255,.05); color:inherit; text-decoration:none; min-width:0; }
.mrow i { flex:none; width:8px; height:8px; border-radius:50%; background:#6fb2ff; } .mrow.dolfijn i, .mrow.walvis i { background:#ffc857; box-shadow:0 0 8px #ffc857; } .mrow.zeehond i { background:#b0b8c4; }
.mrow .mn { display:flex; flex-direction:column; min-width:0; flex:1; } .mrow .mn b { font-size:14px; font-weight:600; } .mrow .mn b small { font-weight:400; opacity:.7; }
.mrow .mn > small { font-size:11.5px; opacity:.6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .mrow .mt { font-size:11.5px; opacity:.6; white-space:nowrap; }
.mnone { display:flex; align-items:center; gap:10px; font-size:13px; opacity:.6; padding:10px 4px; } .mnone svg { width:22px; height:22px; flex:none; }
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
`;var Du=[["Do not go gentle into that good night.","Dylan Thomas \xB7 Interstellar"],["Rage, rage against the dying of the light.","Dylan Thomas \xB7 Interstellar"],["We used to look up at the sky and wonder at our place in the stars.","Cooper \xB7 Interstellar"],["Mankind was born on Earth. It was never meant to die here.","Cooper \xB7 Interstellar"],["We've always defined ourselves by the ability to overcome the impossible.","Cooper \xB7 Interstellar"],["Love is the one thing we're capable of perceiving that transcends time and space.","Brand \xB7 Interstellar"],["You mustn't be afraid to dream a little bigger, darling.","Eames \xB7 Inception"],["Dreams feel real while we're in them.","Cobb \xB7 Inception"],["Why do we fall? So we can learn to pick ourselves up.","Alfred \xB7 Batman Begins"],["It's not who I am underneath, but what I do that defines me.","Batman Begins"],["The night is darkest just before the dawn.","Harvey Dent \xB7 The Dark Knight"],["All we did is survive. \u2014 That's enough.","Dunkirk"],["Despite knowing the journey and where it leads, I embrace it, and I welcome every moment of it.","Louise Banks \xB7 Arrival"],["If you could see your whole life from start to finish, would you change things?","Louise Banks \xB7 Arrival"],["I must not fear. Fear is the mind-killer.","Paul Atreides \xB7 Dune"],["The mystery of life isn't a problem to solve, but a reality to experience.","Dune"],["Dreams make good stories, but everything important happens when we're awake.","Dune"],["A great man doesn't seek to lead. He's called to it.","Duke Leto \xB7 Dune"],["My road leads into the desert.","Paul Atreides \xB7 Dune"],["What we do in life echoes in eternity.","Maximus \xB7 Gladiator"],["Bring me that horizon.","Jack Sparrow \xB7 Pirates of the Caribbean"],["What a ship is... what the Black Pearl really is... is freedom.","Jack Sparrow \xB7 Pirates of the Caribbean"],["Not all treasure is silver and gold, mate.","Jack Sparrow \xB7 Pirates of the Caribbean"],["The problem is not the problem. The problem is your attitude about the problem.","Jack Sparrow \xB7 Pirates of the Caribbean"],["Remember who you are.","Mufasa \xB7 The Lion King"],["Everything the light touches is our kingdom.","Mufasa \xB7 The Lion King"],["The past can hurt. But you can either run from it, or learn from it.","Rafiki \xB7 The Lion King"],["Yesterday is history, tomorrow is a mystery, but today is a gift.","Oogway \xB7 Kung Fu Panda"],["It's not the plane, it's the pilot.","Maverick \xB7 Top Gun: Maverick"],["I must go down to the seas again, to the lonely sea and the sky.","John Masefield"],["The sea, once it casts its spell, holds one in its net of wonder forever.","Jacques Cousteau"],["The cure for anything is salt water: sweat, tears or the sea.","Isak Dinesen"],["A ship in harbor is safe, but that is not what ships are built for.","John A. Shedd"],["I am not afraid of storms, for I am learning how to sail my ship.","Louisa May Alcott"],["Man cannot discover new oceans unless he has the courage to lose sight of the shore.","Andr\xE9 Gide"],["The voice of the sea speaks to the soul.","Kate Chopin"],["The sea is everything.","Jules Verne"],["To travel is to live.","Hans Christian Andersen"],["Travel is fatal to prejudice, bigotry, and narrow-mindedness.","Mark Twain"],["One's destination is never a place, but a new way of seeing things.","Henry Miller"],["The journey of a thousand miles begins with one step.","Lao Tzu"],["I am no bird; and no net ensnares me.","Charlotte Bront\xEB"],["Life is either a daring adventure, or nothing.","Helen Keller"],["Freedom lies in being bold.","Robert Frost"],["The mountains are calling and I must go.","John Muir"],["In every walk with nature one receives far more than he seeks.","John Muir"],["I went to the woods because I wished to live deliberately.","Henry David Thoreau"],["In wildness is the preservation of the world.","Henry David Thoreau"],["The woods are lovely, dark and deep, but I have promises to keep.","Robert Frost"],["Tell me, what is it you plan to do with your one wild and precious life?","Mary Oliver"]];function Nu(s,t=new Date){if(!s.length)return null;let e=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5),n=37;for(;ku(n,s.length)!==1;)n++;return s[e*n%s.length]}function ku(s,t){return t?ku(t,s%t):s}var xy={users:["ipad"],style:"dim",dim_after:120,dim_level:.75,deep_after:600,deep_level:.93,night_start:"23:00",night_end:"06:30",night_after:30,night_entity:null,home_after:300,solar_min:20,appliances:[],done_hours:3},Uu=["pointerdown","touchstart","keydown","wheel"],jn=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:t}),zs=s=>String(s).padStart(2,"0"),Fu=s=>{let[t,e]=String(s||"0:0").split(":").map(Number);return(t||0)*60+(e||0)},lo=class{constructor(t){this.card=t,this.mode="awake",this.last=Date.now(),this._onAct=()=>{this.last=Date.now()}}get cfg(){return{...xy,...this.card._config?.idle||{}}}get enabled(){let t=this.card._config?.idle;if(t===!1||t?.enabled===!1)return!1;if(/[?&](wall|kiosk)\b/.test(location.search))return!0;let e=String(this.card._hass?.user?.name||"").toLowerCase();return[].concat(this.cfg.users||[]).some(n=>String(n).toLowerCase()===e)}attach(t){this.el=document.createElement("div"),this.el.className="h3-idle",this.el.innerHTML=`
      <div class="h3-ss">
        <div class="h3-aur"><i></i><i></i><i></i></div>
        <div class="h3-sc">
          <div class="h3-st"></div>
          <div class="h3-sd"></div>
          <div class="h3-si">
            <div class="h3-sw"><span class="h3-wi"></span><div><b></b><small></small></div></div>
            <div class="h3-sin"><span class="h3-ic">${un("temp")}</span><div><b></b><small>Binnen</small></div></div>
            <div class="h3-ssol"><span class="h3-dot"></span><span class="h3-ic">${un("sun")}</span><div><b></b><small></small></div></div>
            <div class="h3-spw"><span class="h3-ic">${un("bolt")}</span><div><b></b><small>Verbruik nu</small></div></div>
          </div>
          <div class="h3-done"></div>
          <figure class="h3-sq"><blockquote></blockquote><figcaption></figcaption></figure>
        </div>
      </div>
      <div class="h3-iclock"><div class="h3-it"></div><div class="h3-id"></div></div>`;let e=n=>{n.preventDefault(),n.stopPropagation(),this.wake()};this.el.addEventListener("pointerdown",e),this.el.addEventListener("click",n=>{n.preventDefault(),n.stopPropagation()}),t.appendChild(this.el),this._set(this.mode,!0)}start(){Uu.forEach(t=>window.addEventListener(t,this._onAct,{capture:!0,passive:!0})),this.last=Date.now(),clearInterval(this._t),this._t=setInterval(()=>this.tick(),5e3)}stop(){Uu.forEach(t=>window.removeEventListener(t,this._onAct,{capture:!0})),clearInterval(this._t)}isNight(t=new Date){let e=this.cfg;if(e.night_entity){let a=this.card._hass?.states?.[e.night_entity]?.state;if(a==="on")return!0;if(a==="off")return!1}let n=t.getHours()*60+t.getMinutes(),i=Fu(e.night_start),r=Fu(e.night_end);return i<=r?n>=i&&n<r:n>=i||n<r}tick(){if(!this.el)return;if(!this.enabled){this.mode!=="awake"&&this._set("awake");return}let t=this.cfg,e=(Date.now()-this.last)/1e3,n=this.isNight();t.home_after>0&&e>=t.home_after&&this.card._page!==0&&this.card._goHome?.();let i="awake";n&&e>=t.night_after?i="night":!n&&t.deep_after>0&&e>=t.deep_after?i="deep":!n&&e>=t.dim_after&&(i="dim"),i!==this.mode&&this._set(i),this.mode==="night"&&this._clock(),this._ss()&&this._saver()}observe(t){let e=this.cfg.appliances||[];if(!e.length||!t)return;if(!this._done)try{this._done=JSON.parse(localStorage.getItem("huis3d-done")||"{}")}catch{this._done={}}this._prev=this._prev||{};let n=!1;for(let i of e){let r=t.states?.[i.entity]?.state;if(r==null)continue;let a=[].concat(i.running||["on"]).includes(r),o=this._prev[i.entity];a&&this._done[i.entity]&&(delete this._done[i.entity],n=!0),o===!0&&!a&&!["unavailable","unknown"].includes(r)&&(this._done[i.entity]=Date.now(),n=!0),["unavailable","unknown"].includes(r)||(this._prev[i.entity]=a)}if(n)try{localStorage.setItem("huis3d-done",JSON.stringify(this._done))}catch{}}doneItems(){if(!this._done)try{this._done=JSON.parse(localStorage.getItem("huis3d-done")||"{}")}catch{this._done={}}let t=Number(this.cfg.done_hours)||3,e=this._done;return(this.cfg.appliances||[]).filter(n=>e[n.entity]&&Date.now()-e[n.entity]<t*36e5).map(n=>({a:n,t:new Date(e[n.entity])}))}solarNow(){return this._solar()}wake(){this.last=Date.now(),this._set("awake")}_clock(){let t=new Date,e=i=>String(i).padStart(2,"0");this.el.querySelector(".h3-it").textContent=`${e(t.getHours())}:${e(t.getMinutes())}`,this.el.querySelector(".h3-id").textContent=t.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"});let n=Math.floor(t.getTime()/6e5);this.el.style.setProperty("--dx",`${n*37%31-15}%`),this.el.style.setProperty("--dy",`${n*53%25-12}%`)}_ss(){return this.cfg.style==="screensaver"&&(this.mode==="dim"||this.mode==="deep")}_saver(){let t=this.card,e=this.el,n=new Date,i=v=>e.querySelector(v),r=`${zs(n.getHours())}${zs(n.getMinutes())}`;i(".h3-st").dataset.t!==r&&(i(".h3-st").dataset.t=r,i(".h3-st").innerHTML=`<b>${zs(n.getHours())}</b><i>:</i><span>${zs(n.getMinutes())}</span>`),i(".h3-sd").textContent=n.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"});let a=v=>{let E=Number(t._st(v)?.state);return v&&t._st(v)&&!isNaN(E)?E:null},o=t._wxCfg?.()||{},l=t._st(o.weather),c=t._st(t._config?.sun_entity||"sun.sun")?.state==="below_horizon",h=a(o.temperature)??(l?.attributes.temperature!=null?Number(l.attributes.temperature):null),d=`${l?.state}${c}`;i(".h3-wi").dataset.k!==d&&(i(".h3-wi").dataset.k=d,i(".h3-wi").innerHTML=l?_i(l.state,c):"");let u=(t._fc?.daily||[])[0];i(".h3-sw b").textContent=h!=null?`${jn(h,0)}\xB0`:"\u2014",i(".h3-sw small").textContent=`${Ar[l?.state]||l?.state||"Buiten"}${u?` \xB7 ${jn(u.templow??u.temperature,0)}\xB0/${jn(u.temperature,0)}\xB0`:""}`;let p=(t._config?.slides||[]).flatMap(v=>v.cards||[]),f=p.find(v=>v.climate)?.climate?.[0],x=p.find(v=>v.thermostat)?.thermostat,m=x?.zones?.[0]?.entities?.[0]||x?.entity,g=a(f?.temperature)??t._st(m)?.attributes.current_temperature??null;i(".h3-sin b").textContent=g!=null?`${jn(g,1)}\xB0`:"\u2014",i(".h3-sin small").textContent=f?.name||"Binnen",i(".h3-sin").style.display=g!=null?"":"none";let w=a(t._config?.pages?.find(v=>v.type==="energy")?.power);i(".h3-spw b").textContent=w!=null?Math.abs(w)>=1e3?`${jn(w/1e3,1)} kW`:`${jn(w,0)} W`:"\u2014",i(".h3-spw").style.display=w!=null&&w>=0?"":"none";let M=this._solar();i(".h3-ssol").style.display=M?"":"none",M&&(i(".h3-ssol b").textContent=M.w>=1e3?`${jn(M.w/1e3,2)} kW`:`${jn(M.w,0)} W`,i(".h3-ssol small").textContent=M.back>0?`Zon \xB7 ${jn(M.back,0)} W terug`:M.estimate?"Zon (geschat)":"Zonnepanelen");let R=this.doneItems().map(({a:v,t:E})=>`<div class="h3-dn"><span class="h3-dot"></span><span class="h3-ic">${un(v.icon||"wash")}</span><span><b>${v.name||v.entity} is klaar</b><small>sinds ${zs(E.getHours())}:${zs(E.getMinutes())}</small></span></div>`).join("");i(".h3-done").dataset.h!==R&&(i(".h3-done").dataset.h=R,i(".h3-done").innerHTML=R);let T=[...this.cfg.quotes_replace?[]:Du,...this.cfg.quotes||[]],C=Nu(T,n),L=C?C.join("|"):"";i(".h3-sq").dataset.k!==L&&(i(".h3-sq").dataset.k=L,i(".h3-sq").style.display=C?"":"none",C&&(i(".h3-sq blockquote").textContent=C[0],i(".h3-sq figcaption").textContent=C[1]||""));let S=Math.floor(n.getTime()/6e4);e.style.setProperty("--sx",`${Math.sin(S/7)*6}%`),e.style.setProperty("--sy",`${Math.cos(S/11)*7}%`)}_solar(){let t=this.card,e=t._solarNow?.();if(!e)return null;let n=e.w;if(e.estimate){let a=Number(t._st(t._wxCfg?.().weather)?.attributes.cloud_coverage);isNaN(a)||(n*=1-.85*Math.pow(Math.min(100,Math.max(0,a))/100,3.4))}let i=Number(t._st(t._config?.pages?.find(a=>a.type==="energy")?.power)?.state),r=!isNaN(i)&&i<0?-i:0;return n=Math.max(n,r),n>=(Number(this.cfg.solar_min)||15)?{w:n,back:r,estimate:e.estimate}:null}_set(t,e){let n=this.mode;if(this.mode=t,!this.el)return;this.el.dataset.mode=t,this.el.dataset.style=this.cfg.style==="screensaver"?"ss":"dim";let i=a=>String(Math.min(1,Math.max(0,Number(a)||0)));if(this.el.style.setProperty("--dim",i(this.cfg.dim_level)),this.el.style.setProperty("--deep",i(this.cfg.deep_level)),t==="night"&&this._clock(),this._ss()&&this._saver(),e||n===t)return;let r=this.card._config?.pages?.[this.card._page]?.type==="house";t==="awake"?r&&this.card.isConnected&&this.card._scene?.start():this.card._scene?.stop()}},zu=`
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
`;var _y="4.5.0",Ou={home:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",temp:"M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7",sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1",bolt:"M13 2L4 14h7l-1 8 9-12h-7z",plug:"M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5",battery:"M6 7h11a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z M21 10v4 M8 10v4 M11 10v4",drop:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",wind:"M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8",lock:"M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4",flame:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",leaf:"M5 19c0-9 6-14 15-15-1 9-6 15-15 15z M5 19l7-7",grid:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",chart:"M3 20h18 M6 16l4-5 4 3 5-7",solar:"M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15 M12 2v3 M5 4l1.5 1.5 M19 4l-1.5 1.5",car:"M5 16h14 M5 16v3h3v-3 M16 16v3h3v-3 M4 16l2-6h12l2 6 M7 13h.01 M17 13h.01",water:"M7 14a5 5 0 0 0 10 0c0-3-5-9-5-9s-5 6-5 9z",door:"M6 21V3h12v18 M3 21h18 M14 12h.01",wifi:"M2 8.5a15 15 0 0 1 20 0 M5 12a10 10 0 0 1 14 0 M8.5 15.5a5 5 0 0 1 7 0 M12 19h.01",cloud:"M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 11a3.5 3.5 0 0 0 1 7z",up:"M12 19V5 M5 12l7-7 7 7",down:"M12 5v14 M5 12l7 7 7-7",rotate:"M20 12a8 8 0 1 1-2.3-5.6 M20 4v5h-5",pause:"M9 5v14 M15 5v14",wave:"M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 7c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0",bulb:"M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",plane:"M21 15.5l-8-5V4.5a1.5 1.5 0 0 0-3 0v6l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4.5l8 2.5z",camera:"M3 8h4l2-3h6l2 3h4v11H3z M12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"},Rr={title:"Thuis",subtitle:"",slides:[{name:"Huis",view:"house",icon:"home",cards:[{name:"Thermostaat",position:"left",thermostat:{zones:[{name:"Woon + keuken",entities:["climate.verwarming_woonkamer","climate.verwarming_keuken"]},{name:"Badkamer",entities:["climate.thermostaat_badkamer"]}],presets:["comfort","eco","sleep"]}},{name:"Binnenklimaat",position:"left",climate:[{name:"Woonkamer",temperature:"sensor.woonkamer_temperatuur_kamer_temperatuur",humidity:"sensor.woonkamer_temperatuur_kamer_luchtvochtigheid"},{name:"Keuken",temperature:"sensor.keuken_temperatuur_keuken_temperatuur",humidity:"sensor.keuken_temperatuur_keuken_luchtvochtigheid"},{name:"Badkamer",temperature:"sensor.overloop_temperatuur_overloop_temperatuur_2",humidity:"sensor.badkamer_luchtvochtigheid"}]},{summary:"weather",name:"Weer",position:"right"},{persons:"auto",name:"Wie is er thuis",position:"right"},{entity:"sensor.hal_p1_meter_vermogen",name:"Verbruik nu",export_name:"Teruglevering",warn_above:3e3,icon:"bolt",position:"bottom"},{entity:"sensor.hal_p1_meter_stroom_afgenomen_vandaag",name:"Stroom vandaag",icon:"plug",tone:"blue",position:"bottom"},{entity:"sensor.hal_gas_meter_gas_vandaag",name:"Gas vandaag",icon:"flame",tone:"hot",position:"bottom"},{source:"lights_on",name:"Lampen",icon:"bulb",page:"lights",position:"bottom"},{entity:"sensor.keuken_wasmachine_vermogen",name:"Wasmachine draait",icon:"wash",tone:"violet",show_when:{above:5},position:"bottom"},{entity:"sensor.keuken_droger_vermogen",name:"Droger draait",icon:"wash",tone:"violet",show_when:{above:5},position:"bottom"},{entity:"binary_sensor.schuurtje_deur_schuurtje_deur",name:"Deur schuurtje",icon:"door",show_when:{state:"on"},position:"bottom"}]},{name:"Zonnepanelen",view:"solar",icon:"solar",solar:{power_entity:"",peak_power:1720,panels:4,tilt:48,azimuth:270},cards:[{source:"solar_today",name:"Geschat vandaag",icon:"sun",position:"left"},{source:"solar_peak",name:"Hoogste punt vandaag",icon:"chart",position:"left"},{source:"sun",name:"Zon",icon:"sun",position:"left"},{entity:"sensor.hal_p1_meter_vermogen",name:"Verbruik nu",icon:"plug",position:"right"},{entity:"sensor.hal_p1_meter_stroom_afgenomen_vandaag",name:"Afgenomen vandaag",icon:"down",position:"right"},{source:"solar_info",name:"Installatie",icon:"solar",position:"right"}]}],lights:{woonkamer:["light.woonkamer_voor","light.woonkamer_achter_1","light.woonkamer_achter_2","light.staand_naast_bank"],entree:"light.hal",keuken:"light.keuken",berging:"light.schuurtje_licht_schuurtje",tuin:"switch.buitenlampjes_stopcontact",voordeur:"light.buitenlamp_voordeur"},sun_entity:"sun.sun",pages:[{type:"house",name:"Huis",icon:"home"},{type:"lights",name:"Lichten",icon:"bulb",rooms:[{name:"Woonkamer",icon:"sofa",lights:[{entity:"light.woonkamer_voor",name:"Voor"},{entity:"light.woonkamer_achter_1",name:"Achter 1"},{entity:"light.woonkamer_achter_2",name:"Achter 2"},{entity:"light.staand_naast_bank",name:"Staande lamp"}]},{name:"Keuken",icon:"pan",lights:[{entity:"light.keuken_1",name:"Keuken 1"},{entity:"light.keuken_2",name:"Keuken 2"}]},{name:"Hal",icon:"door",lights:[{entity:"light.hal",name:"Hal"}]},{name:"Voortuin",icon:"home",outside:!0,lights:[{entity:"light.buitenlamp_voordeur",name:"Voordeur"}]},{name:"Achtertuin",icon:"tree",outside:!0,lights:[{entity:"switch.buitenlampjes_stopcontact",name:"Lichtsnoer"},{entity:"light.schuurtje_licht_schuurtje",name:"Schuurtje"}]}]},{type:"energy",name:"Energie",icon:"bolt",power:"sensor.hal_p1_meter_vermogen",electricity_today:"sensor.hal_p1_meter_stroom_afgenomen_vandaag",gas_today:"sensor.hal_gas_meter_gas_vandaag",electricity_stats:["sensor.hal_p1_meter_energie_import_tarief_1","sensor.hal_p1_meter_energie_import_tarief_2"],gas_stats:["sensor.hal_gas_meter_gas"],history_before:{date:"2026-11-30",electricity:"greenchoice:stroomverbruik",gas:"greenchoice:gasverbruik"},devices:[{entity:"sensor.keuken_wasmachine_vermogen",name:"Wasmachine"},{entity:"sensor.keuken_droger_vermogen",name:"Droger"},{entity:"sensor.ir_paneel_keuken_vermogen",name:"IR-paneel keuken"},{entity:"sensor.badkamer_badkamer_verwarming_plug_vermogen",name:"Verwarming badkamer"},{entity:"sensor.stekker_verwarming_vermogen",name:"Verwarming stekker"},{entity:"sensor.buitenlampjes_vermogen",name:"Lichtsnoer tuin"},{entity:"sensor.smart_switch_vermogen",name:"Smart switch"}]},{type:"weather",name:"Weer",icon:"cloud",weather:"weather.thuis",temperature:"sensor.buitentemperatuur",wind_speed:"sensor.strand_windkracht",wind_kmh:"sensor.strand_windsnelheid",wind_gust:"sensor.strand_windstoten",wind_type:"sensor.strand_windtype",wind_sea_angle:"sensor.strand_windhoek_tov_zee",compass_image:"/local/egmond-kompas.png"},{type:"sea",name:"Zee",icon:"wave",weather:"weather.thuis",wind_speed:"sensor.strand_windkracht",wind_kmh:"sensor.strand_windsnelheid",wind_gust:"sensor.strand_windstoten",wind_type:"sensor.strand_windtype",wind_sea_angle:"sensor.strand_windhoek_tov_zee",compass_image:"/local/egmond-kompas.png",tide_now:"sensor.getij_waterstand_verwacht",tide_astro_now:"sensor.getij_waterstand_astronomisch",tide_phase:"sensor.getij_fase",tide_forecast:"sensor.ijmuiden_buitenhaven_waterhoogte_verwacht",tide_astro_forecast:"sensor.ijmuiden_buitenhaven_waterhoogte_berekend",high_water:"sensor.ijmuiden_buitenhaven_verwacht_hoogwater",low_water:"sensor.ijmuiden_buitenhaven_verwacht_laagwater",sea_temperature:"sensor.ijmuiden_buitenhaven_temperatuur",webcams:[{name:"Golfzang, boulevard",youtube:"mI1Os7TFdGc",group:"Zee"},{name:"Bad Egmond",youtube:"UVgQgjdHQzQ",group:"Zee"},{name:"Strandopgang",youtube:"ZbosQLpsfRU",group:"Drukte in het dorp"},{name:"Pompplein",youtube:"ITk70lBHSvI",group:"Drukte in het dorp"}]}],rooms:{slaapkamer:{name:"Slaapkamer"},kantoor:{name:"Kantoor"},overloop:{name:"Overloop",temperature:"sensor.overloop_temperatuur_overloop_temperatuur",humidity:"sensor.overloop_temperatuur_overloop_luchtvochtigheid"},woonkamer:{name:"Woonkamer",temperature:"sensor.woonkamer_temperatuur_kamer_temperatuur",humidity:"sensor.woonkamer_temperatuur_kamer_luchtvochtigheid"},entree:{name:"Hal",temperature:"sensor.slaapkamer_temperatuur_slaapkamer_temperatuur"},keuken:{name:"Keuken",temperature:"sensor.keuken_temperatuur_keuken_temperatuur",humidity:"sensor.keuken_temperatuur_keuken_luchtvochtigheid"},badkamer:{name:"Badkamer",temperature:"sensor.overloop_temperatuur_overloop_temperatuur_2",humidity:"sensor.badkamer_luchtvochtigheid"}}},Bu={"clear-night":"Helder",cloudy:"Bewolkt",fog:"Mist",hail:"Hagel",lightning:"Onweer","lightning-rainy":"Onweersbuien",partlycloudy:"Half bewolkt",pouring:"Stortregen",rainy:"Regen",snowy:"Sneeuw","snowy-rainy":"Natte sneeuw",sunny:"Zonnig",windy:"Winderig","windy-variant":"Winderig",exceptional:"Uitzonderlijk"},Hu={door:["Dicht","Open"],window:["Dicht","Open"],opening:["Dicht","Open"],garage_door:["Dicht","Open"],motion:["Geen beweging","Beweging"],occupancy:["Vrij","Bezet"],presence:["Afwezig","Aanwezig"],moisture:["Droog","Nat"]},yy={on:"Aan",off:"Uit",locked:"Op slot",unlocked:"Open",open:"Open",closed:"Dicht",home:"Thuis",not_home:"Weg",unavailable:"Niet beschikbaar",unknown:"Onbekend",heat:"Verwarmen",idle:"Inactief",auto:"Auto"},Me=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ie=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:0}),eh=class extends HTMLElement{static getStubConfig(){return JSON.parse(JSON.stringify(Rr))}constructor(){super(),this.attachShadow({mode:"open"}),this._slide=0,this._history={},this._idle=new lo(this)}setConfig(t){if(t&&t.remote&&!t.__merged){this._local=t;let e=null;try{e=JSON.parse(localStorage.getItem("huis3d-config")||"null")}catch{}this._loadRemote(),t=Vu(e||{},t)}(!t||!Array.isArray(t.slides)||!t.slides.length)&&(t={...Rr,...t||{},slides:t&&t.slides||Rr.slides}),Array.isArray(t.pages)||(t={...t,pages:t.pages===!1?[]:Rr.pages}),!t.pages.some(e=>e.type==="house")&&t.pages.length&&(t={...t,pages:[{type:"house",name:"Huis",icon:"home"},...t.pages]}),this._config=t,this._page=0,this._slide=Math.min(this._slide,t.slides.length-1),this._built=!1,this.isConnected&&(this._build(),this._fit())}async _loadRemote(){let t=window.HUIS3D_BASE;if(t)try{let e=await fetch(`${t}/dashboard.json`);if(!e.ok)return;let n=await e.text(),i=JSON.parse(n);try{localStorage.setItem("huis3d-config",n)}catch{}this.setConfig({...Vu(i,this._local),__merged:!0})}catch{}}_personIds(t){if(t.persons!=="auto")return[].concat(t.persons);let e=this._hass?.states||{};return Object.keys(e).filter(n=>n.startsWith("person.")&&!["unknown","unavailable"].includes(e[n].state)&&(e[n].attributes.device_trackers||[]).length).sort()}set hass(t){this._hass=t,this._idle?.observe(t);let e=this._config?.pages?.find(i=>i.type==="flights")?.entity||"sensor.flightradar24_current_in_area",n=t?.states?.[e];n&&n!==this._fst&&(this._fst=n,Cu(n.attributes.flights)),this._built||(this._build(),this._fit()),this._update(),this._pageObj?.update(),this._fcSubbed||this._subForecast()}getCardSize(){return 12}getGridOptions(){return{columns:"full",rows:12}}connectedCallback(){!this._built&&this._config&&this._build(),this._built&&this._page?this._goPage(this._page,!0):this._scene?.start(),this._clock=setInterval(()=>this._tickClock(),15e3),this._idle.start(),this._onFit||(this._onFit=()=>this._fit()),window.addEventListener("resize",this._onFit),window.visualViewport?.addEventListener("resize",this._onFit),this._fit(),setTimeout(this._onFit,300),setTimeout(this._onFit,1500)}disconnectedCallback(){this._hro?.disconnect(),(this._fcUnsub||[]).forEach(t=>{try{t()}catch{}}),this._fcUnsub=[],this._fcSubbed=!1,this._scene?.stop(),this._pageObj?.destroy(),this._pageObj=null,clearInterval(this._clock),this._idle.stop(),this._onFit&&(window.removeEventListener("resize",this._onFit),window.visualViewport?.removeEventListener("resize",this._onFit))}_fit(){if(!this._built||this._config?.height)return;let t=this.shadowRoot?.querySelector(".root");t&&requestAnimationFrame(()=>{let e=Math.max(0,t.getBoundingClientRect().top+(window.scrollY||0)),n=window.innerHeight||document.documentElement.clientHeight;n>0&&t.style.setProperty("--h",Math.round(n-e)+"px")})}_build(){let t=this._config;if(!t)return;this._built=!0;let e=t.height||"calc(100dvh - var(--header-height, 56px))";this.shadowRoot.innerHTML=`
      <style>${by}</style>
      <ha-card class="root" style="--h:${Me(e)}">
        <div class="bg"></div>
        ${t.pages.length>1?`<div class="rail glass"><button class="rlogo${t.pages[0]?.type==="house"?" active":""}" data-p="${t.pages.findIndex(r=>r.type==="house")}" title="Home">${Mn("home")}</button>${t.pages.map((r,a)=>r.type==="house"?"":`<button class="rb${a===0?" active":""}" data-p="${a}" title="${Me(r.name||"")}">${r.icon&&String(r.icon).startsWith("mdi:")?`<ha-icon icon="${Me(r.icon)}"></ha-icon>`:Mn(r.icon||{house:"home",lights:"bulb",flights:"plane",energy:"bolt",weather:"cloud",sea:"wave"}[r.type]||"grid")}<span>${Me(r.name||r.type)}</span></button>`).join("")}</div>`:""}
        <div class="main${t.pages.length>1?" hasrail":""}">
        <div class="page house on">
        <div class="stage"></div>
        <div class="labels"><svg class="lines"></svg></div>
        <div class="ui">
          <header>
            <div class="brand">
              <div class="logo">${Mn("home")}</div>
              <div><div class="title">${Me(t.title||"Ons huis")}</div><div class="sub">${Me(t.subtitle||"")}</div></div>
            </div>
            <div class="navs"><nav>${t.slides.map((r,a)=>`<button data-i="${a}">${r.icon&&!String(r.icon).startsWith("mdi:")?Mn(r.icon):r.icon?`<ha-icon icon="${Me(r.icon)}"></ha-icon>`:""}<span>${Me(r.name||"Slide "+(a+1))}</span></button>`).join("")}</nav>
            <nav class="io"><button data-io="0" class="active">${Mn("home")}<span>Buiten</span></button><button data-io="1">${Mn("door")}<span>Binnen</span></button></nav>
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
      </ha-card>`;let n=this.shadowRoot;n.querySelectorAll("nav button[data-i]").forEach(r=>r.addEventListener("click",()=>this._go(+r.dataset.i))),n.querySelectorAll("nav.io button").forEach(r=>r.addEventListener("click",()=>this._setInside(r.dataset.io==="1"))),n.querySelectorAll(".rail .rb, .rail .rlogo").forEach(r=>r.addEventListener("click",()=>this._goPage(+r.dataset.p))),n.querySelector(".rotb").addEventListener("click",()=>this._setRotate(!this._rotate)),this._buildLabels();let i=null;n.querySelector(".ui").addEventListener("touchstart",r=>{r.target.closest(".glass")&&!r.target.closest(".thermo, .row")&&(i=r.touches[0].clientX)},{passive:!0}),n.querySelector(".ui").addEventListener("touchend",r=>{if(i==null)return;let a=r.changedTouches[0].clientX-i;i=null,Math.abs(a)>60&&this._go(this._slide+(a<0?1:-1))});try{this._thZone=+(localStorage.getItem("huis3d-thzone")||0)||0}catch{this._thZone=0}this._scene?.dispose();try{this._scene=new to(n.querySelector(".stage"));let r=null;try{r=localStorage.getItem("huis3d-rotate")}catch{}this._setRotate(r!=null?r==="1":t.auto_rotate!==!1,!0),this._scene.setView(this._viewOf(this._slide),!0),this.isConnected&&this._scene.start(),this._buildFlowLabels(n.querySelector(".stage"))}catch(r){n.querySelector(".stage").innerHTML=`<div class="err">3D kon niet starten: ${Me(r.message)}</div>`}this._idle.attach(n.querySelector(".root")),this._renderSlide(),this._tickClock()}_goHome(){let t=this._config.pages.findIndex(e=>e.type==="house");t>=0&&this._page!==t&&this._goPage(t),this._inside&&this._setInside(!1),this._slide!==0&&this._go(0)}_wxCfg(){return this._config.pages.find(t=>t.type==="weather")||{weather:"weather.thuis"}}async _subForecast(){if(this._fcSubbed||!this._hass)return;let t=this._wxCfg().weather;if(t){this._fcSubbed=!0,this._fc={daily:this._st(t)?.attributes.forecast||[]},this._fcUnsub=[];for(let e of["hourly","daily"]){if(this._hass.demoForecast){this._fc[e]=this._hass.demoForecast(e);continue}try{this._fcUnsub.push(await this._hass.connection.subscribeMessage(n=>{this._fc[e]=n.forecast||[],this._update()},{type:"weather/subscribe_forecast",forecast_type:e,entity_id:t}))}catch{}}this._update()}}_updWeather(t){let e=this._wxCfg(),n=this._st(e.weather),i=n?.attributes||{},r=+this._now(),a=this._st(this._config.sun_entity||"sun.sun")?.state==="below_horizon",o=Number(this._st(e.temperature)?.state??i.temperature);t.dataset.cond!==`${n?.state}${a}`&&(t.dataset.cond=`${n?.state}${a}`,t.querySelector(".wsi").innerHTML=_i(n?.state,a)),t.querySelector(".wst .v").textContent=isNaN(o)?"\u2014":Ie(o,0);let l=(this._fc?.daily||[])[0];t.querySelector(".wsc").textContent=`${Ar[n?.state]||n?.state||""}${l?` \xB7 ${Ie(l.templow??l.temperature,0)}\xB0 / ${Ie(l.temperature,0)}\xB0`:""}`;let c=Iu(this,e);t.querySelector(".wsa").innerHTML=c.deg!=null?`<svg viewBox="0 0 20 20"><g transform="rotate(${c.deg} 10 10)"><path d="M10 17 L6 5 L10 7.5 L14 5 Z" fill="currentColor"/></g></svg>`:"",t.querySelector(".wswt").textContent=c.b!=null?`${c.b} Bft${c.deg!=null?" "+xi(c.deg):""}${c.kmh!=null?` \xB7 ${Ie(c.kmh,0)} km/u`:""}`:"";let h=(this._fc?.hourly||[]).filter(m=>Date.parse(m.datetime)>r).filter((m,g)=>g%2===0).slice(0,5);t.querySelector(".wshr").innerHTML=h.map(m=>{let g=new Date(m.datetime).getHours();return`<div><span>${String(g).padStart(2,"0")}</span>${_i(m.condition,g<8||g>17)}<b>${Ie(m.temperature,0)}\xB0</b></div>`}).join("");let d=(this._fc?.hourly||[]).filter(m=>{let g=Date.parse(m.datetime);return g>r&&g<r+12*36e5&&(m.precipitation||0)>=.2}),u=this._hass?.config||{},p=Qc(r,u.latitude??52.62,u.longitude??4.63),f=m=>new Date(m).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),x=r<p.rise?`zon op ${f(p.rise)}`:r<p.set?`zon onder ${f(p.set)}`:`zon op ${f(p.rise+864e5)}`;t.querySelector(".wsf").innerHTML=`<span class="${d.length?"rain":"dry"}">${d.length?`Regen vanaf ${f(Date.parse(d[0].datetime))}`:"Droog komende 12 uur"}</span><span>${x}</span>`}_syncHeights(){this._hro?.disconnect();let t=this.shadowRoot,e=t.querySelector(".col.left .card.thermo"),n=t.querySelector(".col.right .card.wsum");if(!e||!n)return;let i=()=>{if(e.style.minHeight="",n.style.minHeight="",window.matchMedia("(max-width: 900px)").matches)return;let a=Math.max(e.offsetHeight,n.offsetHeight);e.style.minHeight=n.style.minHeight=a+"px"},r=0;this._hro=new ResizeObserver(()=>{cancelAnimationFrame(r),r=requestAnimationFrame(i)}),this._hro.observe(e),this._hro.observe(n),i()}_updPresence(){let t=this.shadowRoot.querySelector(".pav");if(!t)return;let e=this._config.slides.flatMap(r=>r.cards||[]).find(r=>r.persons)||{persons:"auto"},n=this._personIds(e).map(r=>[r,this._st(r)]).filter(([,r])=>r?.state==="home"),i=n.map(([r,a])=>r+"|"+(a.attributes.entity_picture||"")).join(",");t.dataset.k!==i&&(t.dataset.k=i,t.innerHTML=n.map(([r,a])=>{let o=a.attributes,l=o.friendly_name||r.split(".")[1].replace(/_/g," ");return`<button class="pav1" data-e="${Me(r)}" title="${Me(l)} is thuis"${o.entity_picture?` style="background-image:url(&quot;${Me(o.entity_picture)}&quot;)"`:""}>${o.entity_picture?"":Me(l.charAt(0).toUpperCase())}</button>`}).join(""),t.querySelectorAll(".pav1").forEach(r=>r.addEventListener("click",()=>this._moreInfo(r.dataset.e))))}_setRotate(t,e){this._rotate=t,this._scene?.setAutoRotate(t);let n=this.shadowRoot.querySelector(".rotb");if(n&&(n.classList.toggle("on",t),n.title=t?"Huis draait \u2013 tik om te stoppen":"Huis staat stil \u2013 tik om te draaien"),!e)try{localStorage.setItem("huis3d-rotate",t?"1":"0")}catch{}}_goPage(t,e){let n=this._config,i=n.pages[t];if(!i)return;if(i.navigation_path){history.pushState(null,"",i.navigation_path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));return}if(t===this._page&&!e)return;this._page=t;let r=this.shadowRoot;r.querySelectorAll(".rail .rb, .rail .rlogo").forEach(l=>l.classList.toggle("active",+l.dataset.p===t)),this._pageObj?.destroy(),this._pageObj=null;let a=r.querySelector(".page.dash"),o=r.querySelector(".page.house");i.type==="house"?(a.classList.remove("on"),a.innerHTML="",o.classList.add("on"),this.isConnected&&this._idle.mode==="awake"&&this._scene?.start()):(this._scene?.stop(),o.classList.remove("on"),a.classList.add("on"),a.scrollTop=0,this._pageObj=Pu(this,i,a),this._pageObj?.render(),this._hass&&this._pageObj?.update(),this._tickClock()),r.querySelector(".root").dataset.page=i.type}_setInside(t,e){this._inside=!!t;let n=this.shadowRoot;n.querySelectorAll("nav.io button").forEach(i=>i.classList.toggle("active",i.dataset.io==="1"===this._inside)),n.querySelector(".root").classList.toggle("inside",this._inside),this._scene?.setInterior(this._inside),e||this._scene?.setView(this._inside?"interior":this._viewOf(this._slide)),this._scene&&(this._scene.onFrame=this._inside?()=>this._placeLabels():null),this._updateLabels()}_roomCfg(){return this._config.rooms||Rr.rooms}_buildLabels(){let t=this.shadowRoot.querySelector(".labels");t.querySelectorAll(".rl").forEach(e=>e.remove()),this._labels={};for(let[e,n]of Object.entries(this._roomCfg())){let i=document.createElement("div");i.className="rl",i.innerHTML=`<div class="rn">${Me(n.name||e)}</div><div class="rv"></div>`,i.addEventListener("click",()=>n.temperature&&this._moreInfo(n.temperature)),t.appendChild(i),this._labels[e]=i}}_updateLabels(){if(!(!this._labels||!this._hass))for(let[t,e]of Object.entries(this._roomCfg())){let n=this._labels[t];if(!n)continue;let i=[];if(e.temperature){let a=this._fmt({entity:e.temperature,decimals:1});a.raw!=null&&i.push(`${a.v}\xB0`)}if(e.humidity){let a=this._fmt({entity:e.humidity,decimals:0});a.raw!=null&&i.push(`${a.v}% vocht`)}let r=[].concat(this._config.lights?.[t]||[]).some(a=>this._st(a)?.state==="on");r&&i.push("licht aan"),n.querySelector(".rv").textContent=i.join(" \xB7 "),n.classList.toggle("lit",r)}}_placeLabels(){let t=this._scene,e=this.shadowRoot;if(!t||!this._labels)return;let n=t.container.clientWidth,i=t.container.clientHeight,r=t.projectRooms().filter(u=>this._labels[u.id]&&u.visible),a=r.reduce((u,p)=>u+p.x,0)/Math.max(1,r.length),o={l:[],r:[]};r.forEach(u=>o[u.x<a?"l":"r"].push(u));let l="",c=n<700,h=c?70:150;for(let[u,p]of Object.entries(o)){p.sort((x,m)=>x.y-m.y);let f=-1e9;for(let x of p){let m=this._labels[x.id],g=m.offsetWidth||120,w=m.offsetHeight||36,M=Math.max(x.y-w/2-26,f+8,70);f=M+w;let _=u==="l"?Math.max(8,x.x-h-g):Math.min(n-g-8,x.x+h);m.style.transform=`translate(${_|0}px, ${M|0}px)`,m.style.opacity=1;let R=u==="l"?_+g:_,T=M+w-3;l+=`<line x1="${x.x|0}" y1="${x.y|0}" x2="${R|0}" y2="${T|0}"/><line x1="${R|0}" y1="${T|0}" x2="${(u==="l"?_:_+g)|0}" y2="${T|0}"/><circle cx="${x.x|0}" cy="${x.y|0}" r="3"/>`}}for(let u of Object.keys(this._labels))r.find(p=>p.id===u)||(this._labels[u].style.opacity=0);let d=e.querySelector(".labels svg");d.setAttribute("viewBox",`0 0 ${n} ${i}`),d.innerHTML=l}_viewOf(t){return this._config.slides[t]?.view||(t===0?"house":"solar")}_go(t){let e=this._config.slides.length;if(t=(t%e+e)%e,t===this._slide)return;this._slide=t,this._inside&&this._config.slides[t]?.solar&&this._setInside(!1,!0),this._scene?.setView(this._inside?"interior":this._viewOf(t));let n=this.shadowRoot.querySelector(".ui");n.classList.add("switching"),setTimeout(()=>{this._renderSlide(),this._update(),n.classList.remove("switching")},220)}_renderSlide(){let t=this.shadowRoot,e=this._config.slides[this._slide];t.querySelectorAll("nav button[data-i]").forEach((o,l)=>o.classList.toggle("active",l===this._slide)),t.querySelector("nav.io").classList.toggle("off",!!e.solar);let n={left:[],right:[],bottom:[]};(e.cards||[]).forEach((o,l)=>{o.persons||(n[o.position]||n.bottom).push({cd:o,idx:l})});for(let o of["left","right","bottom"])t.querySelector(`.${o}`).innerHTML=n[o].map(({cd:l,idx:c})=>l.thermostat?_u(l,c,this._thZone||0):l.climate?vu(l,c):o==="bottom"&&e.bottom_style!=="cards"?Mu(l,c):l.summary==="weather"?`
        <div class="glass card wsum" data-idx="${c}" tabindex="0">
          <div class="wsh"><span>${Me(l.name||"Weer")}</span><span class="wsgo">\u203A</span></div>
          <div class="wsn"><div class="wsi"></div><div class="wst"><span class="v">\u2014</span><span class="u">\xB0</span></div><div class="wsr"><div class="wsc"></div><div class="wsw"><span class="wsa"></span><span class="wswt"></span></div></div></div>
          <div class="wshr"></div>
          <div class="wsf"></div>
        </div>`:l.persons?`
        <div class="glass card people" data-idx="${c}">
          <div class="pname">${Me(l.name||"Wie is er thuis")}<span class="pcount"></span></div>
          <div class="plist">${this._personIds(l).map(h=>`<button class="pp" data-e="${Me(h)}"><span class="av"></span><span class="pt2"><b></b><small></small></span></button>`).join("")}</div>
        </div>`:`
        <div class="glass card" data-idx="${c}" tabindex="0">
          <div class="ic">${vy(l.icon)}</div>
          <div class="txt">
            <div class="name">${Me(l.name||l.entity)}</div>
            <div class="val"><span class="v">\u2014</span><span class="u"></span></div>
            <div class="sec"></div>
          </div>
          ${l.bar_max?'<div class="bar"><i></i></div>':""}
        </div>`).join("");let i=this._config.pages?.findIndex(o=>o.type==="flights")??-1;i>=0&&!e.solar&&t.querySelector(".right")&&(t.querySelector(".right").insertAdjacentHTML("beforeend",'<div class="glass card fover" tabindex="0" hidden></div>'),t.querySelector(".card.fover").addEventListener("click",()=>this._goPage(i)));let r=this._config.pages?.findIndex(o=>o.type==="sea"&&o.tide_forecast)??-1;if(r>=0&&!e.solar&&(t.querySelector(".right")||t.querySelector(".left"))){let o=t.querySelector(".right"),l=o?.querySelector(".card.wsum"),c='<div class="glass card ftide" tabindex="0"></div>';l?l.insertAdjacentHTML("afterend",c):(o||t.querySelector(".left")).insertAdjacentHTML("afterbegin",c),t.querySelector(".card.ftide").addEventListener("click",()=>this._goPage(r))}t.querySelectorAll(".card.people .pp").forEach(o=>o.addEventListener("click",()=>this._moreInfo(o.dataset.e))),t.querySelectorAll(".card.wsum .wsi").forEach(o=>o.addEventListener("click",l=>{l.stopPropagation();let c=[["rainy","Regen"],["pouring","Stortbui met wind"],["lightning-rainy","Onweer"],["hail","Hagel"],["snowy","Sneeuw"],["fog","Mist"],["windy","Harde wind"],["cloudy","Bewolkt"],["sunny","Zon"]],h=this._wxDemo&&this._wxDemo.until>Date.now()?this._wxDemo.i+1:0;if(clearTimeout(this._wxDemoT),h>=c.length){this._wxDemo=null,this._toast?.("Weer: live"),this._update();return}this._wxDemo={i:h,state:c[h][0],until:Date.now()+2e4},this._wxDemoT=setTimeout(()=>{this._wxDemo=null,this._update()},20100);let d=o.closest(".wsum").querySelector(".wxdemo");d||(o.closest(".wsum").insertAdjacentHTML("beforeend",'<div class="wxdemo"></div>'),d=o.closest(".wsum").querySelector(".wxdemo")),d.textContent="Demo: "+c[h][1],d.classList.add("on"),clearTimeout(this._tagT),this._tagT=setTimeout(()=>d.classList.remove("on"),2e4),this._update()})),t.querySelectorAll(".card.wsum").forEach(o=>{let l=()=>{let c=this._config.pages.findIndex(h=>h.type==="weather");c>=0?this._goPage(c):this._moreInfo(this._wxCfg().weather)};o.addEventListener("click",l),o.addEventListener("keydown",c=>{c.key==="Enter"&&l()})}),t.querySelectorAll(".card.thermo").forEach(o=>yu(this,o,e.cards[+o.dataset.idx])),this._syncHeights(),t.querySelectorAll(".card.clim").forEach(o=>bu(this,o,e.cards[+o.dataset.idx])),t.querySelectorAll(".row .chip").forEach(o=>{let l=e.cards[+o.dataset.idx];o.addEventListener("click",()=>{let c=l.page?this._config.pages.findIndex(d=>d.type===l.page):-1,h=l.source==="solar_now"?this._config.slides.findIndex(d=>d.solar):-1;if(l.toggle&&l.entity){this._hass.callService("homeassistant","toggle",{entity_id:l.entity});return}h>=0?this._go(h):c>=0?this._goPage(c):l.entity&&this._moreInfo(l.entity)})}),t.querySelectorAll(".card:not(.people):not(.wsum):not(.thermo):not(.clim):not(.fover):not(.ftide)").forEach(o=>{let l=e.cards[+o.dataset.idx],c=()=>l.entity&&this._moreInfo(l.entity);o.addEventListener("click",c),o.addEventListener("keydown",h=>{h.key==="Enter"&&c()})});let a=t.querySelector(".hero");e.solar?(a.innerHTML=`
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
        </div>`,a.querySelector(".solarhero").addEventListener("click",()=>this._moreInfo(e.solar.power_entity)),this._loadHistory(e.solar)):a.innerHTML="",t.querySelector(".root").dataset.view=e.view||""}_st(t){return t&&this._hass?.states?.[t]}_solarCfg(){let t=this._config,e=t.slides.find(i=>i.solar)?.solar||t.solar;if(!e)return null;let n=this._hass?.config||{};return{...e,peak:e.peak_power||1720,tilt:e.tilt??48,azimuth:e.azimuth??270,lat:e.latitude??n.latitude??52.62,lon:e.longitude??n.longitude??4.63}}_solarNow(){let t=this._solarCfg();if(!t)return null;let e=this._st(t.power_entity);if(e&&!isNaN(Number(e.state))){let n=Number(e.state);return e.attributes.unit_of_measurement==="kW"&&(n*=1e3),{w:n,estimate:!1,o:t}}return{w:Hc(this._now(),t),estimate:!0,o:t}}_now(){return this._hass?.demoNow?this._hass.demoNow():new Date}_fmtSource(t){let e=this._solarCfg();if(!e)return{v:"\u2014",u:"",raw:null};let n=this._now(),i=Ds(n,e),r=a=>new Date(a).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"});switch(t.source){case"solar_now":{let a=this._solarNow();return a.w>=1e3?{v:Ie(a.w/1e3,2),u:"kW",raw:a.w}:{v:Ie(a.w,0),u:"W",raw:a.w,sec:a.estimate?"schatting, heldere lucht":""}}case"solar_today":{let a=Ns(i),o=Ns(i,+n);return{v:Ie(o,2),u:"kWh",raw:o,sec:`van ${Ie(a,2)} kWh bij heldere lucht`}}case"solar_peak":{let a=i.reduce((o,l)=>l[1]>o[1]?l:o,[0,0]);return{v:Ie(a[1]/1e3,2),u:"kW",raw:a[1],sec:a[1]>0?"om "+r(a[0]):""}}case"sun":{let a=this._st(this._config.sun_entity||"sun.sun"),o=a?.attributes.elevation!=null?{alt:a.attributes.elevation,az:a.attributes.azimuth}:mi(n,e.lat,e.lon),l=["N","NNO","NO","ONO","O","OZO","ZO","ZZO","Z","ZZW","ZW","WZW","W","WNW","NW","NNW"];return o.alt>0?{v:Ie(o.alt,0),u:"\xB0 hoog",raw:o.alt,sec:"uit het "+l[Math.round(o.az/22.5)%16]}:{v:"Onder",u:"",raw:null,sec:"panelen liggen op het westen"}}case"solar_info":return{v:`${e.panels||4} \xD7 ${Math.round(e.peak/(e.panels||4))}`,u:"Wp",raw:null,sec:`${Ie(e.peak/1e3,2)} kWp \xB7 westdak ${Math.round(e.tilt)}\xB0`}}return{v:"\u2014",u:"",raw:null}}_fmt(t){if(t.source)return this._fmtSource(t);let e=this._st(t.entity);if(!e)return{v:"\u2014",u:"",raw:null,sec:t.entity?"niet gevonden":""};let n=t.attribute?e.attributes[t.attribute]:e.state,i=t.unit??(t.attribute?"":e.attributes.unit_of_measurement||""),r=t.entity.split(".")[0];if(r==="weather"&&!t.attribute){let o=e.attributes.temperature,l=e.attributes.temperature_unit||"\xB0C";return{v:o!=null?Ie(o,1):"\u2014",u:l,raw:o,sec:Bu[e.state]||e.state}}if(r==="binary_sensor"&&!t.attribute){let o=Hu[e.attributes.device_class]||Hu[/deur|door/.test(t.entity)?"door":/beweging|motion|bezetting/.test(t.entity)?"motion":""];if(o&&(n==="on"||n==="off"))return{v:o[n==="on"?1:0],u:"",raw:null}}let a=Number(n);if(n!==""&&n!=null&&!isNaN(a)){let o=a,l=t.decimals;return i==="W"&&Math.abs(a)>=1e3&&!t.unit&&(o=a/1e3,i="kW"),l==null&&(l=Math.abs(o)>=100?0:Math.abs(o)<1&&o!==0?2:1),{v:Ie(o,l),u:i,raw:a}}return{v:yy[n]||n,u:"",raw:null}}_updTide(){let t=this.shadowRoot.querySelector(".card.ftide");if(!t)return;let e=this._config.pages.find(E=>E.type==="sea")||{},n=+this._now(),i=E=>{let U=Number(this._st(E)?.state);return isNaN(U)?null:U},r=ao(this._st(e.tide_forecast));if(!r.length){t.innerHTML='<div class="fo-h"><span>'+Mn("wave")+' Eb en vloed</span></div><div class="mrows"><div><span>Geen verwachting</span></div></div>';return}let a=`${r.length}|${r[0][0]}|${Math.floor(n/3e5)}`;if(t.dataset.k===a)return;t.dataset.k=a;let o=i(e.tide_now)??r.reduce((E,U)=>Math.abs(U[0]-n)<Math.abs(E[0]-n)?U:E)[1],l=r.find(E=>E[0]>=n+30*6e4),c=l?l[1]>o:null,h=[];for(let[E,U]of[[e.high_water,!0],[e.low_water,!1]]){let k=this._st(E),B=Date.parse(k?.attributes?.Expected_Peak_Time||"");k&&!isNaN(B)&&h.push({t:B,v:i(E),hw:U})}let d=th(r),u=(h.length?h:d.filter(E=>E.t>n)).sort((E,U)=>E.t-U.t).slice(0,2),p=E=>new Date(E).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),f=n-6*36e5,x=n+18*36e5,m=r.filter(E=>E[0]>=f-36e5&&E[0]<=x+36e5),g=260,w=34,M=m.map(E=>E[1]),_=Math.min(...M,o),R=Math.max(...M,o),T=E=>(E-f)/(x-f)*g,C=E=>4+(1-(E-_)/(R-_||1))*(w-8),L=m.map(E=>`${T(E[0]).toFixed(1)},${C(E[1]).toFixed(1)}`).join(" "),v=`<svg viewBox="0 0 ${g} ${w}" class="tsp" preserveAspectRatio="none"><polygon points="0,${w} ${L} ${g},${w}" fill="rgba(100,170,255,.08)"/><polyline points="${L}" fill="none" stroke="#7fb8ff" stroke-opacity=".7" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
      <circle cx="${T(n)}" cy="${C(o).toFixed(1)}" r="3" fill="#fff"/></svg>`;t.innerHTML=`<div class="fo-h"><span>${Mn("wave")} Eb en vloed</span><small>${c==null?"":c?"vloed \xB7 ":"eb \xB7 "}${Math.round(o)} cm</small></div>${v}
      <div class="tnx">${u.map(E=>`<span>${E.hw?"Hoog":"Laag"} <b>${p(E.t)}</b></span>`).join("")}</div>`}_updFlyover(){let t=this.shadowRoot.querySelector(".card.fover");if(!t)return;let e=this._config.pages.find(o=>o.type==="flights")||{},n=e.audible_km||5,i=(this._hass.states[e.entity||"sensor.flightradar24_current_in_area"]?.attributes.flights||[]).filter(o=>o&&!o.on_ground&&wn(o)!=null&&wn(o)<=n).sort((o,l)=>wn(o)-wn(l)),r=i[0];if(t.hidden=!1,!r){let o=this._hass.states[e.entity||"sensor.flightradar24_current_in_area"]?.attributes.flights||[],l=new Date(this._now());l.setHours(0,0,0,0);let c=Object.values(Tr()).filter(x=>x.t>=+l),h=c.filter(x=>oo(x)<=n).sort((x,m)=>m.t-x.t),d=h.filter(x=>x.h>0).sort((x,m)=>x.h-m.h)[0],u=h[0],p=x=>new Date(x).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),f=`d|${h.length}|${c.length}|${o.length}|${u?.t}`;if(t.dataset.k===f)return;t.dataset.k=f,t.innerHTML=`<div class="fo-h"><span>${Mn("plane")} Vliegtuigen vandaag</span><small>${o.filter(x=>!x.on_ground).length} in de buurt</small></div>
        <div class="mrows"><div><span>Boven het huis</span><b>${h.length} ${h.length===1?"vlucht":"vluchten"}</b></div><div><span>Laagste</span><b>${d?d.h.toLocaleString("nl-NL")+" m":"\u2014"}</b></div><div><span>Laatste</span><b>${u?p(u.t)+" \xB7 "+Me(u.n):"\u2014"}</b></div></div>`;return}t.dataset.k="";let a=r.altitude!=null?Math.round(r.altitude*.3048):null;t.innerHTML=`<div class="fo-h"><span>${Mn("plane")} Nu boven het huis</span>${i.length>1?`<small>+${i.length-1}</small>`:""}</div>
      <div class="fo-b"><i></i><div class="fo-t"><div class="fo-r"><b>${Me(r.flight_number||r.callsign||"\u2014")}</b><span>${Me(r.airport_origin_code_iata||"?")} \u2192 ${Me(r.airport_destination_code_iata||"?")}</span></div>
      <small>${a!=null?a.toLocaleString("nl-NL")+" m hoog \xB7 ":""}${(r.distance||0).toLocaleString("nl-NL",{maximumFractionDigits:1})} km</small>
      ${Vi(r)?`<em>${Me(Vi(r))}</em>`:""}</div></div>`}_update(){if(!this._built||!this._hass)return;let t=this._config,e=this.shadowRoot,n=t.slides[this._slide];this._updFlyover(),this._updTide(),this._updPresence(),e.querySelectorAll(".card.wsum").forEach(h=>this._updWeather(h)),e.querySelectorAll(".card.thermo").forEach(h=>so(this,h,n.cards[+h.dataset.idx])),e.querySelectorAll(".card.clim").forEach(h=>wu(this,h,n.cards[+h.dataset.idx])),e.querySelectorAll(".row .chip").forEach(h=>this._updChip(h,n.cards[+h.dataset.idx])),e.querySelectorAll(".card:not(.people):not(.wsum):not(.thermo):not(.clim):not(.fover):not(.ftide)").forEach(h=>{let d=n.cards[+h.dataset.idx],u=this._fmt(d);h.querySelector(".v").textContent=u.v,h.querySelector(".u").textContent=u.u;let p=u.sec||"";if(d.secondary){let m=this._st(d.secondary);if(m&&d.secondary.startsWith("weather."))p=Bu[m.state]||m.state;else{let g=this._fmt({entity:d.secondary});p=`${g.v}${g.u?" "+g.u:""}`}}h.querySelector(".sec").textContent=p;let f=this._st(d.entity);h.classList.toggle("alert",!!f&&(["unlocked","open"].includes(f.state)||/^binary_sensor\..*(deur|door|raam|window)/.test(d.entity)&&f.state==="on"));let x=h.querySelector(".bar i");x&&(x.style.width=`${Math.max(0,Math.min(100,(u.raw||0)/d.bar_max*100))}%`)});let i=this._st(t.sun_entity||"sun.sun"),r=t.night===!0||t.night!==!1&&i?.state==="below_horizon";r!==this._night&&(this._night=r,e.querySelector(".root").classList.toggle("night",r)),this._scene&&this._scene.night!==r&&this._scene.setNight(r);let a=this._solarCfg()||{lat:this._hass.config?.latitude??52.62,lon:this._hass.config?.longitude??4.63},o=i?.attributes.elevation!=null?{alt:i.attributes.elevation,az:i.attributes.azimuth}:mi(this._now(),a.lat,a.lon);if(this._scene?.setSunPosition(o.az,o.alt),this._scene?.setSky(o,gu(this._now(),a.lat,a.lon)),this._scene&&t.weather_fx!==!1){let h=this._st(this._wxCfg().weather),d=this._config.pages.find(m=>m.type==="sea")||{},u=Number(this._st(d.wind_kmh)?.state),p=this._wxDemo&&this._wxDemo.until>Date.now()?this._wxDemo.state:t.weather_demo,f=p?Bc({state:p,attributes:{wind_speed:["windy","pouring","lightning-rainy"].includes(p)?75:10,wind_bearing:250}}):Bc(h,{windKmh:isNaN(u)?void 0:u}),x=JSON.stringify(f);x!==this._scene._wxKey&&(this._scene._wxKey=x,this._scene.setWeather(f))}this._updFlows();let l={};for(let[h,d]of Object.entries(t.lights||{})){let u=0;for(let p of[].concat(d)){let f=this._st(p);f?.state==="on"&&(u=Math.max(u,f.attributes.brightness!=null?Math.max(.25,f.attributes.brightness/255):1))}l[h]=u}this._scene?.setRoomLights(l),t.fireplace?.entity&&this._scene?.setFire(this._st(t.fireplace.entity)?.state==="on"),this._updateLabels();let c=this._solarNow();if(c){let h=c.o.peak,d=c.w;this._scene?.setSolar(d/h);let u=e.querySelector(".solarhero");u&&(u.querySelector(".gval .v").textContent=Ie(d/1e3,2),u.querySelector(".arc").style.strokeDasharray=`${Math.min(100,d/h*100)} 100`,u.querySelector(".gl").textContent=c.estimate?"schatting bij heldere lucht":`${Math.round(d/h*100)}% van piekvermogen`)}}async _loadHistory(t){let e=t?.power_entity;if(!e||!this._st(e)){let a=this._solarCfg();a&&this._drawSpark(Ds(this._now(),a),!0);return}let n=Date.now(),i=this._history[e],r=i&&n-i.ts<5*6e4?i.pts:null;if(!r){r=[];let a=new Date;a.setHours(0,0,0,0);try{if(this._hass?.callApi){let o=await this._hass.callApi("GET",`history/period/${a.toISOString()}?filter_entity_id=${encodeURIComponent(e)}&minimal_response&no_attributes`),l=o&&o[0]||[],c=this._st(e)?.attributes.unit_of_measurement==="kW";r=l.map(h=>[new Date(h.last_changed||h.lu*1e3).getTime(),(Number(h.state||h.s)||0)*(c?1e3:1)]).filter(h=>!isNaN(h[1]))}else this._hass?.demoHistory&&(r=this._hass.demoHistory(e))}catch{r=this._hass?.demoHistory?this._hass.demoHistory(e):[]}this._history[e]={ts:n,pts:r}}this._drawSpark(r)}_drawSpark(t,e){let n=this.shadowRoot.querySelector(".spark");if(!n)return;let i=this._now();i.setHours(6,0,0,0);let r=i.getTime(),a=r+15*36e5;n.querySelector(".sl span").textContent=e?"Vandaag, heldere lucht":"Vandaag";let o=Math.max(1,...t.map(f=>f[1])),l=f=>(f-r)/(a-r)*300,c=f=>76-f/o*70,h=t.filter(f=>f[0]>=r&&f[0]<=a);if(h.length<2){n.querySelector(".line").setAttribute("d",""),n.querySelector(".area").setAttribute("d",""),n.querySelector(".peak").textContent="nog geen data";return}let d=h.map((f,x)=>`${x?"L":"M"}${l(f[0]).toFixed(1)} ${c(f[1]).toFixed(1)}`).join(" ");n.querySelector(".line").setAttribute("d",d),n.querySelector(".area").setAttribute("d",`${d} L${l(h[h.length-1][0]).toFixed(1)} 80 L${l(h[0][0]).toFixed(1)} 80 Z`);let u=l(+this._now()),p=n.querySelector(".now");p.setAttribute("x1",u),p.setAttribute("x2",u),n.querySelector(".peak").textContent=`piek ${Ie(o/1e3,2)} kW`}_buildFlowLabels(t){t.querySelectorAll(".flab").forEach(e=>e.remove()),this._flab={};for(let e of["solar","grid"]){let n=document.createElement("div");n.className=`flab flab-${e}`,n.innerHTML='<span class="fdot"></span><span class="ft"><b></b><small></small></span>',t.appendChild(n),this._flab[e]=n}this._scene.onFlows=()=>{let e=this._scene.projectFlows();for(let n of["solar","grid"]){let i=this._flab[n],r=e[n];if(!r||this._inside){i.style.opacity="0";continue}let a=this._scene.container.clientWidth,o=this._scene.container.clientHeight,l=(i.offsetWidth||90)/2+6,c=(i.offsetHeight||30)/2+6,h=this._colR-this._colL>2*l?this._colL:0,d=this._colR-this._colL>2*l?this._colR:a,u=Math.min(d-l,Math.max(h+l,r.x)),p=Math.min(o-c-(this._botH||0),Math.max(c,r.y));i.style.transform=`translate(${u.toFixed(1)}px, ${p.toFixed(1)}px) translate(-50%, -50%)`,i.style.opacity=String(r.vis)}}}_updFlows(){let t=this._config;if(!this._scene||!this._flab)return;let e=this.shadowRoot.querySelector(".row.bottom")?.getBoundingClientRect(),n=this._scene.container.getBoundingClientRect();this._botH=e&&e.height?Math.max(0,n.bottom-e.top+4):0;let i=this.shadowRoot.querySelector(".col.left")?.getBoundingClientRect(),r=this.shadowRoot.querySelector(".col.right")?.getBoundingClientRect();if(this._colL=i&&i.width?Math.max(0,i.right-n.left+4):0,this._colR=r&&r.width?Math.min(n.width,r.left-n.left-4):n.width,t.flows===!1){this._scene.setFlows({});return}let a=f=>Math.abs(f)>=1e3?`${Ie(Math.abs(f)/1e3,2)} kW`:`${Ie(Math.abs(f),0)} W`,o=this._idle?.solarNow(),l=o?o.w:null,c=t.pages?.find(f=>f.type==="energy")?.power,h=Number(this._st(c)?.state),d=c&&!isNaN(h)?h:null;this._scene.setFlows({solar:l,grid:d});let u=this._flab.solar,p=this._flab.grid;l!=null&&(u.querySelector("b").textContent=a(l),u.querySelector("small").textContent=o.estimate&&!o.back?"Zon (geschat)":"Zonnepanelen"),d!=null&&(p.querySelector("b").textContent=a(d),p.querySelector("small").textContent=d<0?"Naar het net":"Van het net",p.classList.toggle("back",d<0))}_lightIds(){let t=this._config.pages.find(e=>e.type==="lights");return t?(t.rooms||[]).flatMap(e=>(e.lights||[]).map(n=>typeof n=="string"?n:n.entity)):Object.values(this._config.lights||{}).flat()}_updChip(t,e){if(e.source==="solar_now"||e.source==="done"){let o=null,l=e.name||"";if(e.source==="solar_now"){let c=this._idle?.solarNow();c&&(o=c.w>=1e3?`${Ie(c.w/1e3,2)} kW`:`${Ie(c.w,0)} W`,l=e.name||"Zon wekt op")}else{let c=this._idle?.doneItems().find(h=>h.a.entity===e.entity);c&&(o=`${c.a.name||e.name||""} klaar`,l=`sinds ${String(c.t.getHours()).padStart(2,"0")}:${String(c.t.getMinutes()).padStart(2,"0")}`)}if(t.style.display=o?"":"none",!o)return;t.querySelector("b").textContent=o,t.querySelector("small").textContent=l,t.dataset.tone=e.tone||(e.source==="solar_now"?"green":"violet"),t.dataset.pulse="1";return}let n=Su(this,e);if(t.style.display=n?"":"none",!n)return;let i,r=e.name||"",a="";if(e.source==="lights_on"){let o=this._lightIds(),l=o.filter(c=>this._st(c)?.state==="on").length;i=l?`${l} aan`:"Alles uit",a=l?"warm":"dim"}else{let o=this._fmt(e);i=`${o.v}${o.u?" "+o.u:""}`,e.export_name&&o.raw!=null&&o.raw<0?(r=e.export_name,i=`${this._fmt({...e}).v.replace("-","")}${o.u?" "+o.u:""}`,a="green"):e.warn_above!=null&&o.raw!=null&&o.raw>e.warn_above&&(a="hot");let l=this._st(e.entity);if(l&&/^binary_sensor\./.test(e.entity)&&l.state==="on"&&(a="alert"),l&&e.states){let c=l.state==="on";i=e.states[c?1:0]??i,a=c?e.tone_on||"hot":"dim"}}t.querySelector("b").textContent=i,t.querySelector("small").textContent=r,t.dataset.tone=a||e.tone||""}_moreInfo(t){let e=new Event("hass-more-info",{bubbles:!0,composed:!0});e.detail={entityId:t},this.dispatchEvent(e)}_tickClock(){let t=this.shadowRoot;if(!t.querySelector(".time"))return;let e=new Date,n=a=>String(a).padStart(2,"0"),i=`${n(e.getHours())}${n(e.getMinutes())}`;t.querySelectorAll(".time").forEach(a=>{a.dataset.t!==i&&(a.dataset.t=i,a.innerHTML=`<b>${n(e.getHours())}</b><i>:</i><span>${n(e.getMinutes())}</span>`)}),t.querySelectorAll(".date").forEach(a=>{a.textContent=e.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"})}),this._pageObj&&this._hass&&this._pageObj.update();let r=this._config?.slides[this._slide];r?.solar&&this._loadHistory(r.solar)}};function Vu(s,t){let{remote:e,type:n,page_overrides:i,__merged:r,...a}=t||{},o={...s,...a};return i&&Array.isArray(o.pages)&&(o.pages=o.pages.map(l=>i[l.type]?{...l,...i[l.type]}:l)),o}function Mn(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${(Ou[s]||Ou.home).split(" M").map((e,n)=>`<path d="${n?"M"+e:e}"/>`).join("")}</svg>`}function vy(s){return s&&String(s).startsWith("mdi:")?`<ha-icon icon="${Me(s)}"></ha-icon>`:Mn(s)}var by=`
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
.wxdemo { position:absolute; top:10px; left:50%; transform:translateX(-50%); font-size:11px; padding:2px 9px; border-radius:20px; background: rgba(255,200,87,.18); color:#ffd88a; opacity:0; transition: opacity .3s; pointer-events:none; } .wxdemo.on { opacity:1; } .wsi { cursor:pointer; }
.card.wsum { position:relative; flex-direction:column; align-items:stretch; justify-content:space-between; gap:12px; padding:14px 16px; box-sizing:border-box; }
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
`+Lu+zu;customElements.get("huis3d-card")||(customElements.define("huis3d-card",eh),window.customCards=window.customCards||[],window.customCards.push({type:"huis3d-card",name:"Huis 3D",description:"Ons huis in 3D met info-kaartjes en slides (o.a. zonnepanelen).",preview:!1}),console.info(`%c HUIS3D-CARD %c v${_y} `,"background:#ffc857;color:#111;font-weight:700","background:#222;color:#fff"));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
