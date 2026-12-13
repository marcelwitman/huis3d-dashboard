var bc="170",$i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gf=0,Ah=1,xf=2;var Od=1,wc=2,Gn=3,mi=0,$e=1,Ce=2,ui=0,_s=1,ya=2,Rh=3,Ch=4,_f=5,Di=100,yf=101,vf=102,bf=103,wf=104,Mf=200,Sf=201,Ef=202,Tf=203,Qo=204,tl=205,Af=206,Rf=207,Cf=208,Pf=209,If=210,Lf=211,Df=212,kf=213,Nf=214,el=0,nl=1,il=2,ws=3,sl=4,rl=5,al=6,ol=7,Bd=0,Uf=1,Ff=2,fi=0,zf=1,Of=2,Bf=3,Mc=4,Hf=5,Vf=6,$f=7;var Hd=300,Ms=301,Ss=302,ll=303,cl=304,Za=306,Ye=1e3,Ni=1001,hl=1002,an=1003,Gf=1004;var Fr=1005;var je=1006,yo=1007;var Ui=1008;var Xn=1009,Vd=1010,$d=1011,ur=1012,Sc=1013,Fi=1014,Pn=1015,Tr=1016,Ec=1017,Tc=1018,Es=1020,Gd=35902,Wd=1021,qd=1022,Xe=1023,Xd=1024,Yd=1025,ys=1026,Ts=1027,Ac=1028,Rc=1029,Zd=1030,Cc=1031;var Pc=1033,pa=33776,ma=33777,ga=33778,xa=33779,dl=35840,ul=35841,fl=35842,pl=35843,ml=36196,gl=37492,xl=37496,_l=37808,yl=37809,vl=37810,bl=37811,wl=37812,Ml=37813,Sl=37814,El=37815,Tl=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,_a=36492,Ll=36494,Dl=36495,jd=36283,kl=36284,Nl=36285,Ul=36286;var va=2300,Fl=2301,vo=2302,Ph=2400,Ih=2401,Lh=2402;var Wf=3200,qf=3201;var Kd=0,Xf=1,hi="",ue="srgb",ks="srgb-linear",ja="linear",de="srgb";var Ki=7680;var Dh=519,Yf=512,Zf=513,jf=514,Jd=515,Kf=516,Jf=517,Qf=518,tp=519,zl=35044;var kh="300 es",Wn=2e3,ba=2001,Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,or=Math.PI/180,fr=180/Math.PI;function In(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Fe(s,t,e){return Math.max(t,Math.min(e,s))}function Ic(s,t){return(s%t+t)%t}function ep(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function np(s,t,e){return s!==t?(e-s)/(t-s):0}function lr(s,t,e){return(1-e)*s+e*t}function ip(s,t,e,n){return lr(s,t,1-Math.exp(-e*n))}function sp(s,t=1){return t-Math.abs(Ic(s,t*2)-t)}function rp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ap(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function op(s,t){return s+Math.floor(Math.random()*(t-s+1))}function lp(s,t){return s+Math.random()*(t-s)}function cp(s){return s*(.5-Math.random())}function hp(s){s!==void 0&&(Nh=s);let t=Nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dp(s){return s*or}function up(s){return s*fr}function fp(s){return(s&s-1)===0&&s!==0}function pp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function mp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gp(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),f=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*f,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*f,o*c);break;case"ZYZ":s.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Qd={DEG2RAD:or,RAD2DEG:fr,generateUUID:In,clamp:Fe,euclideanModulo:Ic,mapLinear:ep,inverseLerp:np,lerp:lr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:ap,randInt:op,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:dp,radToDeg:up,isPowerOfTwo:fp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:ce,denormalize:bn},st=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],x=i[0],m=i[3],g=i[6],b=i[1],v=i[4],_=i[7],T=i[2],A=i[5],C=i[8];return r[0]=a*x+o*b+l*T,r[3]=a*m+o*v+l*A,r[6]=a*g+o*_+l*C,r[1]=c*x+h*b+d*T,r[4]=c*m+h*v+d*A,r[7]=c*g+h*_+d*C,r[2]=u*x+p*b+f*T,r[5]=u*m+p*v+f*A,r[8]=u*g+p*_+f*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,f=e*d+n*u+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(bo.makeScale(t,e)),this}rotate(t){return this.premultiply(bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bo=new Xt;function tu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xp(){let s=wa("canvas");return s.style.display="block",s}var Uh={};function rr(s){s in Uh||(Uh[s]=!0,console.warn(s))}function _p(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yp(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vp(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?ja:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fh=[.64,.33,.3,.6,.15,.06],zh=[.2126,.7152,.0722],Oh=[.3127,.329],Bh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[ks]:{primaries:Fh,whitePoint:Oh,transfer:ja,toXYZ:Bh,fromXYZ:Hh,luminanceCoefficients:zh,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:Fh,whitePoint:Oh,transfer:de,toXYZ:Bh,fromXYZ:Hh,luminanceCoefficients:zh,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}});var Ji,Ol=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=wa("canvas")),Ji.width=t.width,Ji.height=t.height;let n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,Ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(wo(i[a].image)):r.push(wo(i[a]))}else r=wo(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function wo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ol.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wp=0,Ke=class s extends Yn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ni,i=Ni,r=je,a=Ui,o=Xe,l=Xn,c=s.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=In(),this.name="",this.source=new Ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ye:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ye:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Hd;Ke.DEFAULT_ANISOTROPY=1;var fe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(p+1)/2,T=(g+1)/2,A=(h+u)/4,C=(d+x)/4,L=(f+m)/4;return v>_&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=C/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=L/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=L/r),this.set(n,i,r,e),this}let b=Math.sqrt((m-f)*(m-f)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-f)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Yn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sa=class extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=f,t[e+3]=x;return}if(d!==x||l!==u||c!==p||h!==f){let m=1-o,g=l*u+c*p+h*f+d*x,b=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let T=Math.sqrt(v),A=Math.atan2(T,g*b);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}let _=o*b;if(l=l*m+u*_,c=c*m+p*_,h=h*m+f*_,d=d*m+x*_,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*d+l*p-c*u,t[e+1]=l*f+h*u+c*d-o*p,t[e+2]=c*f+h*p+o*u-l*d,t[e+3]=h*f-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mo=new I,Vh=new on,jn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),Or.subVectors(this.max,Zs),Qi.subVectors(t.a,Zs),ts.subVectors(t.b,Zs),es.subVectors(t.c,Zs),si.subVectors(ts,Qi),ri.subVectors(es,ts),Ti.subVectors(Qi,es);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ti.z,Ti.y,si.z,0,-si.x,ri.z,0,-ri.x,Ti.z,0,-Ti.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ti.y,Ti.x,0];return!So(e,Qi,ts,es,Or)||(e=[1,0,0,0,1,0,0,0,1],!So(e,Qi,ts,es,Or))?!1:(Br.crossVectors(si,ri),e=[Br.x,Br.y,Br.z],So(e,Qi,ts,es,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},On=[new I,new I,new I,new I,new I,new I,new I,new I],xn=new I,zr=new jn,Qi=new I,ts=new I,es=new I,si=new I,ri=new I,Ti=new I,Zs=new I,Or=new I,Br=new I,Ai=new I;function So(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ai.fromArray(s,r);let o=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mp=new jn,js=new I,Eo=new I,gi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Eo)),this.expandByPoint(js.copy(t.center).sub(Eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new I,To=new I,Hr=new I,ai=new I,Ao=new I,Vr=new I,Ro=new I,As=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){To.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(To);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=ai.dot(this.direction),l=-ai.dot(Hr),c=ai.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(To).addScaledVector(Hr,u),p}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,r){Ao.subVectors(e,t),Vr.subVectors(n,t),Ro.crossVectors(Ao,Vr);let a=this.direction.dot(Ro),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,t);let l=o*this.direction.dot(Vr.crossVectors(ai,Vr));if(l<0)return null;let c=o*this.direction.dot(Ao.cross(ai));if(c<0||l+c>a)return null;let h=-o*ai.dot(Ro);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class s{constructor(t,e,n,i,r,a,o,l,c,h,d,u,p,f,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,p,f,x,m)}set(t,e,n,i,r,a,o,l,c,h,d,u,p,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,f=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,f=c*h,x=c*d;e[0]=u+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,f=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,f=o*h,x=o*d;e[0]=l*h,e[4]=f*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=f*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+f,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=p*d-f,e[2]=f*d-p,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,Ep)}lookAt(t,e,n){let i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),oi.crossVectors(n,sn),oi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),oi.crossVectors(n,sn)),oi.normalize(),$r.crossVectors(sn,oi),i[0]=oi.x,i[4]=$r.x,i[8]=sn.x,i[1]=oi.y,i[5]=$r.y,i[9]=sn.y,i[2]=oi.z,i[6]=$r.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],b=n[3],v=n[7],_=n[11],T=n[15],A=i[0],C=i[4],L=i[8],S=i[12],w=i[1],E=i[5],U=i[9],N=i[13],B=i[2],X=i[6],q=i[10],ot=i[14],j=i[3],gt=i[7],_t=i[11],Tt=i[15];return r[0]=a*A+o*w+l*B+c*j,r[4]=a*C+o*E+l*X+c*gt,r[8]=a*L+o*U+l*q+c*_t,r[12]=a*S+o*N+l*ot+c*Tt,r[1]=h*A+d*w+u*B+p*j,r[5]=h*C+d*E+u*X+p*gt,r[9]=h*L+d*U+u*q+p*_t,r[13]=h*S+d*N+u*ot+p*Tt,r[2]=f*A+x*w+m*B+g*j,r[6]=f*C+x*E+m*X+g*gt,r[10]=f*L+x*U+m*q+g*_t,r[14]=f*S+x*N+m*ot+g*Tt,r[3]=b*A+v*w+_*B+T*j,r[7]=b*C+v*E+_*X+T*gt,r[11]=b*L+v*U+_*q+T*_t,r[15]=b*S+v*N+_*ot+T*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15];return f*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*p-n*l*p)+x*(+e*l*p-e*c*u+r*a*u-i*a*p+i*c*h-r*l*h)+m*(+e*c*d-e*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+g*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],b=d*m*c-x*u*c+x*l*p-o*m*p-d*l*g+o*u*g,v=f*u*c-h*m*c-f*l*p+a*m*p+h*l*g-a*u*g,_=h*x*c-f*d*c+f*o*p-a*x*p-h*o*g+a*d*g,T=f*d*l-h*x*l-f*o*u+a*x*u+h*o*m-a*d*m,A=e*b+n*v+i*_+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=b*C,t[1]=(x*u*r-d*m*r-x*i*p+n*m*p+d*i*g-n*u*g)*C,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*g+n*l*g)*C,t[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*p-n*l*p)*C,t[4]=v*C,t[5]=(h*m*r-f*u*r+f*i*p-e*m*p-h*i*g+e*u*g)*C,t[6]=(f*l*r-a*m*r-f*i*c+e*m*c+a*i*g-e*l*g)*C,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*p+e*l*p)*C,t[8]=_*C,t[9]=(f*d*r-h*x*r-f*n*p+e*x*p+h*n*g-e*d*g)*C,t[10]=(a*x*r-f*o*r+f*n*c-e*x*c-a*n*g+e*o*g)*C,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*p-e*o*p)*C,t[12]=T*C,t[13]=(h*x*i-f*d*i+f*n*u-e*x*u-h*n*m+e*d*m)*C,t[14]=(f*o*i-a*x*i-f*n*l+e*x*l+a*n*m-e*o*m)*C,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*C,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,f=r*d,x=a*h,m=a*d,g=o*d,b=l*c,v=l*h,_=l*d,T=n.x,A=n.y,C=n.z;return i[0]=(1-(x+g))*T,i[1]=(p+_)*T,i[2]=(f-v)*T,i[3]=0,i[4]=(p-_)*A,i[5]=(1-(u+g))*A,i[6]=(m+b)*A,i[7]=0,i[8]=(f+v)*C,i[9]=(m-b)*C,i[10]=(1-(u+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ns.set(i[0],i[1],i[2]).length(),a=ns.set(i[4],i[5],i[6]).length(),o=ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],_n.copy(this);let c=1/r,h=1/a,d=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Wn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,f;if(o===Wn)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===ba)p=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Wn){let l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-r),u=(e+t)*c,p=(n+i)*h,f,x;if(o===Wn)f=(a+r)*d,x=-2*d;else if(o===ba)f=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new I,_n=new pe,Sp=new I(0,0,0),Ep=new I(1,1,1),oi=new I,$r=new I,sn=new I,$h=new pe,Gh=new on,Ln=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $h.makeRotationFromQuaternion(t),this.setFromRotationMatrix($h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tp=0,Wh=new I,is=new on,Hn=new pe,Gr=new I,Ks=new I,Ap=new I,Rp=new on,qh=new I(1,0,0),Xh=new I(0,1,0),Yh=new I(0,0,1),Zh={type:"added"},Cp={type:"removed"},ss={type:"childadded",child:null},Co={type:"childremoved",child:null},Pe=class s extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new Ln,n=new on,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Xt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gr.copy(t):Gr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ks,Gr,this.up):Hn.lookAt(Gr,Ks,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(Hn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),Co.child=t,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Pe.DEFAULT_UP=new I(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new I,Vn=new I,Po=new I,$n=new I,rs=new I,as=new I,jh=new I,Io=new I,Lo=new I,Do=new I,ko=new fe,No=new fe,Uo=new fe,di=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),yn.subVectors(t,e),i.cross(yn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){yn.subVectors(i,e),Vn.subVectors(n,e),Po.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(Vn),l=yn.dot(Po),c=Vn.dot(Vn),h=Vn.dot(Po),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return ko.setScalar(0),No.setScalar(0),Uo.setScalar(0),ko.fromBufferAttribute(t,e),No.fromBufferAttribute(t,n),Uo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(No,r.y),a.addScaledVector(Uo,r.z),a}static isFrontFacing(t,e,n,i){return yn.subVectors(n,e),Vn.subVectors(t,e),yn.cross(Vn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),yn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;rs.subVectors(i,n),as.subVectors(r,n),Io.subVectors(t,n);let l=rs.dot(Io),c=as.dot(Io);if(l<=0&&c<=0)return e.copy(n);Lo.subVectors(t,i);let h=rs.dot(Lo),d=as.dot(Lo);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);Do.subVectors(t,r);let p=rs.dot(Do),f=as.dot(Do);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(as,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return jh.subVectors(r,i),o=(d-h)/(d-h+(p-f)),e.copy(i).addScaledVector(jh,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Fo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Ic(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fo(a,r,t+1/3),this.g=Fo(a,r,t),this.b=Fo(a,r,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return ie.fromWorkingColorSpace(He.copy(this),t),Math.round(Fe(He.r*255,0,255))*65536+Math.round(Fe(He.g*255,0,255))*256+Math.round(Fe(He.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(He.copy(this),e);let n=He.r,i=He.g,r=He.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=ue){ie.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,i=He.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Wr);let n=lr(li.h,Wr.h,e),i=lr(li.s,Wr.s,e),r=lr(li.l,Wr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Vt;Vt.NAMES=eu;var Pp=0,Kn=class extends Yn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=In(),this.name="",this.blending=_s,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=tl,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==tl&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ge=class extends Kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new I,qr=new st,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zl&&(t.usage=this.usage),t}};var Ta=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Aa=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ip=0,hn=new pe,zo=new Pe,os=new I,rn=new jn,Js=new jn,Ue=new I,Me=class s extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tu(t)?Aa:Ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return zo.lookAt(t),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(rn.min,Js.min),rn.expandByPoint(Ue),Ue.addVectors(rn.max,Js.max),rn.expandByPoint(Ue)):(rn.expandByPoint(Js.min),rn.expandByPoint(Js.max))}rn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(t,c),Ue.add(os)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;let c=new I,h=new I,d=new I,u=new st,p=new st,f=new st,x=new I,m=new I;function g(L,S,w){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,w),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),f.fromBufferAttribute(r,w),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let E=1/(p.x*f.y-f.x*p.y);isFinite(E)&&(x.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(E),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(E),o[L].add(x),o[S].add(x),o[w].add(x),l[L].add(m),l[S].add(m),l[w].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,S=b.length;L<S;++L){let w=b[L],E=w.start,U=w.count;for(let N=E,B=E+U;N<B;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new I,_=new I,T=new I,A=new I;function C(L){T.fromBufferAttribute(i,L),A.copy(T);let S=o[L];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(A,S);let E=_.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,E)}for(let L=0,S=b.length;L<S;++L){let w=b[L],E=w.start,U=w.count;for(let N=E,B=E+U;N<B;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)u[f++]=c[p++]}return new Ae(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new pe,Ri=new As,Xr=new gi,Jh=new I,Yr=new I,Zr=new I,jr=new I,Oo=new I,Kr=new I,Qh=new I,Jr=new I,at=class extends Pe{constructor(t=new Me,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Oo.fromBufferAttribute(d,t),a?Kr.addScaledVector(Oo,h):Kr.addScaledVector(Oo.sub(e),h))}e.add(Kr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Xr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Xr,Jh)===null||Ri.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],g=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,T=v;_<T;_+=3){let A=o.getX(_),C=o.getX(_+1),L=o.getX(_+2);i=Qr(this,g,t,n,c,h,d,A,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let b=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);i=Qr(this,a,t,n,c,h,d,b,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],g=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,T=v;_<T;_+=3){let A=_,C=_+1,L=_+2;i=Qr(this,g,t,n,c,h,d,A,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let b=m,v=m+1,_=m+2;i=Qr(this,a,t,n,c,h,d,b,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Lp(s,t,e,n,i,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===mi,o),l===null)return null;Jr.copy(o),Jr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Jr);return c<e.near||c>e.far?null:{distance:c,point:Jr.clone(),object:s}}function Qr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Yr),s.getVertexPosition(l,Zr),s.getVertexPosition(c,jr);let h=Lp(s,t,e,n,Yr,Zr,jr,Qh);if(h){let d=new I;di.getBarycoord(Qh,Yr,Zr,jr,d),i&&(h.uv=di.getInterpolatedAttribute(i,o,l,c,d,new st)),r&&(h.uv1=di.getInterpolatedAttribute(r,o,l,c,d,new st)),a&&(h.normal=di.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};di.getNormal(Yr,Zr,jr,u.normal),h.face=u,h.barycoord=d}return h}var _e=class s extends Me{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function f(x,m,g,b,v,_,T,A,C,L,S){let w=_/C,E=T/L,U=_/2,N=T/2,B=A/2,X=C+1,q=L+1,ot=0,j=0,gt=new I;for(let _t=0;_t<q;_t++){let Tt=_t*E-N;for(let Bt=0;Bt<X;Bt++){let Jt=Bt*w-U;gt[x]=Jt*b,gt[m]=Tt*v,gt[g]=B,c.push(gt.x,gt.y,gt.z),gt[x]=0,gt[m]=0,gt[g]=A>0?1:-1,h.push(gt.x,gt.y,gt.z),d.push(Bt/C),d.push(1-_t/L),ot+=1}}for(let _t=0;_t<L;_t++)for(let Tt=0;Tt<C;Tt++){let Bt=u+Tt+X*_t,Jt=u+Tt+X*(_t+1),G=u+(Tt+1)+X*(_t+1),ct=u+(Tt+1)+X*_t;l.push(Bt,Jt,ct),l.push(Jt,G,ct),j+=6}o.addGroup(p,j,S),p+=j,u+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function qe(s){let t={};for(let e=0;e<s.length;e++){let n=Rs(s[e]);for(let i in n)t[i]=n[i]}return t}function Dp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var kp={clone:Rs,merge:qe},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ra=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ci=new I,td=new st,ed=new st,Ve=class extends Ra{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,td,ed),e.subVectors(ed,td)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ls=-90,cs=1,Vl=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ve(ls,cs,t,e);i.layers=this.layers,this.add(i);let r=new Ve(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new Ve(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new Ve(ls,cs,t,e);o.layers=this.layers,this.add(o);let l=new Ve(ls,cs,t,e);l.layers=this.layers,this.add(l);let c=new Ve(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ca=class extends Ke{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$l=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ca(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _e(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ui});r.uniforms.tEquirect.value=e;let a=new at(i,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=je),new Vl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Bo=new I,Fp=new I,zp=new Xt,vn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Bo.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zp.getNormalMatrix(t),i=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new gi,ta=new I,pr=class{constructor(t=new vn,e=new vn,n=new vn,i=new vn,r=new vn,a=new vn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],f=i[9],x=i[10],m=i[11],g=i[12],b=i[13],v=i[14],_=i[15];if(n[0].setComponents(l-r,u-c,m-p,_-g).normalize(),n[1].setComponents(l+r,u+c,m+p,_+g).normalize(),n[2].setComponents(l+a,u+h,m+f,_+b).normalize(),n[3].setComponents(l-a,u-h,m-f,_-b).normalize(),n[4].setComponents(l-o,u-d,m-x,_-v).normalize(),e===Wn)n[5].setComponents(l+o,u+d,m+x,_+v).normalize();else if(e===ba)n[5].setComponents(o,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ta.x=i.normal.x>0?t.max.x:t.min.x,ta.y=i.normal.y>0?t.max.y:t.min.y,ta.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function iu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Op(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<d.length;p++){let f=d[u],x=d[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,f=d.length;p<f;p++){let x=d[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var ze=class s extends Me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let b=g*u-a;for(let v=0;v<c;v++){let _=v*d-r;f.push(_,-b,0),x.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let v=b+c*g,_=b+c*(g+1),T=b+1+c*(g+1),A=b+1+c*g;p.push(v,_,A),p.push(_,T,A)}this.setIndex(p),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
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
#endif`,zm=`struct PhysicalMaterial {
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
}`,Om=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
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
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,ag=`#define NORMAL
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
}`,og=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,ug=`#define TOON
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
}`,fg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,_g=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Bp,alphahash_pars_fragment:Hp,alphamap_fragment:Vp,alphamap_pars_fragment:$p,alphatest_fragment:Gp,alphatest_pars_fragment:Wp,aomap_fragment:qp,aomap_pars_fragment:Xp,batching_pars_vertex:Yp,batching_vertex:Zp,begin_vertex:jp,beginnormal_vertex:Kp,bsdfs:Jp,iridescence_fragment:Qp,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:am,color_pars_vertex:om,color_vertex:lm,common:cm,cube_uv_reflection_fragment:hm,defaultnormal_vertex:dm,displacementmap_pars_vertex:um,displacementmap_vertex:fm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:_m,envmap_common_pars_fragment:ym,envmap_pars_fragment:vm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Lm,envmap_vertex:wm,fog_vertex:Mm,fog_pars_vertex:Sm,fog_fragment:Em,fog_pars_fragment:Tm,gradientmap_pars_fragment:Am,lightmap_pars_fragment:Rm,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Im,lights_toon_fragment:Dm,lights_toon_pars_fragment:km,lights_phong_fragment:Nm,lights_phong_pars_fragment:Um,lights_physical_fragment:Fm,lights_physical_pars_fragment:zm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:Hm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Wm,map_fragment:qm,map_pars_fragment:Xm,map_particle_fragment:Ym,map_particle_pars_fragment:Zm,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Km,morphinstance_vertex:Jm,morphcolor_vertex:Qm,morphnormal_vertex:t0,morphtarget_pars_vertex:e0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:a0,normal_vertex:o0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:u0,opaque_fragment:f0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:x0,dithering_pars_fragment:_0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:w0,shadowmap_vertex:M0,shadowmask_pars_fragment:S0,skinbase_vertex:E0,skinning_pars_vertex:T0,skinning_vertex:A0,skinnormal_vertex:R0,specularmap_fragment:C0,specularmap_pars_fragment:P0,tonemapping_fragment:I0,tonemapping_pars_fragment:L0,transmission_fragment:D0,transmission_pars_fragment:k0,uv_pars_fragment:N0,uv_pars_vertex:U0,uv_vertex:F0,worldpos_vertex:z0,background_vert:O0,background_frag:B0,backgroundCube_vert:H0,backgroundCube_frag:V0,cube_vert:$0,cube_frag:G0,depth_vert:W0,depth_frag:q0,distanceRGBA_vert:X0,distanceRGBA_frag:Y0,equirect_vert:Z0,equirect_frag:j0,linedashed_vert:K0,linedashed_frag:J0,meshbasic_vert:Q0,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:ag,meshphong_vert:og,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:dg,meshtoon_frag:ug,points_vert:fg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:_g},bt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Cn={basic:{uniforms:qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:qe([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:qe([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:qe([bt.points,bt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:qe([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:qe([bt.common,bt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:qe([bt.sprite,bt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:qe([bt.common,bt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:qe([bt.lights,bt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Cn.physical={uniforms:qe([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var ea={r:0,b:0,g:0},Pi=new Ln,yg=new pe;function vg(s,t,e,n,i,r,a){let o=new Vt(0),l=r===!0?0:1,c,h,d=null,u=0,p=null;function f(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function x(b){let v=!1,_=f(b);_===null?g(o,l):_&&_.isColor&&(g(_,1),v=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,v){let _=f(v);_&&(_.isCubeTexture||_.mapping===Za)?(h===void 0&&(h=new at(new _e(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Rs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Pi.copy(v.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Pi)),h.material.toneMapped=ie.getTransfer(_.colorSpace)!==de,(d!==_||u!==_.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new at(new ze(2,2),new Dn({name:"BackgroundMaterial",uniforms:Rs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ie.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,p=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function g(b,v){b.getRGB(ea,nu(s)),n.buffers.color.setClear(ea.r,ea.g,ea.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),l=v,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,g(o,l)},render:x,addToRenderList:m}}function bg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(w,E,U,N,B){let X=!1,q=d(N,U,E);r!==q&&(r=q,c(r.object)),X=p(w,N,U,B),X&&f(w,N,U,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(w,E,U,N),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function d(w,E,U){let N=U.wireframe===!0,B=n[w.id];B===void 0&&(B={},n[w.id]=B);let X=B[E.id];X===void 0&&(X={},B[E.id]=X);let q=X[N];return q===void 0&&(q=u(l()),X[N]=q),q}function u(w){let E=[],U=[],N=[];for(let B=0;B<e;B++)E[B]=0,U[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:U,attributeDivisors:N,object:w,attributes:{},index:null}}function p(w,E,U,N){let B=r.attributes,X=E.attributes,q=0,ot=U.getAttributes();for(let j in ot)if(ot[j].location>=0){let _t=B[j],Tt=X[j];if(Tt===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(Tt=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(Tt=w.instanceColor)),_t===void 0||_t.attribute!==Tt||Tt&&_t.data!==Tt.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function f(w,E,U,N){let B={},X=E.attributes,q=0,ot=U.getAttributes();for(let j in ot)if(ot[j].location>=0){let _t=X[j];_t===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor));let Tt={};Tt.attribute=_t,_t&&_t.data&&(Tt.data=_t.data),B[j]=Tt,q++}r.attributes=B,r.attributesNum=q,r.index=N}function x(){let w=r.newAttributes;for(let E=0,U=w.length;E<U;E++)w[E]=0}function m(w){g(w,0)}function g(w,E){let U=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;U[w]=1,N[w]===0&&(s.enableVertexAttribArray(w),N[w]=1),B[w]!==E&&(s.vertexAttribDivisor(w,E),B[w]=E)}function b(){let w=r.newAttributes,E=r.enabledAttributes;for(let U=0,N=E.length;U<N;U++)E[U]!==w[U]&&(s.disableVertexAttribArray(U),E[U]=0)}function v(w,E,U,N,B,X,q){q===!0?s.vertexAttribIPointer(w,E,U,B,X):s.vertexAttribPointer(w,E,U,N,B,X)}function _(w,E,U,N){x();let B=N.attributes,X=U.getAttributes(),q=E.defaultAttributeValues;for(let ot in X){let j=X[ot];if(j.location>=0){let gt=B[ot];if(gt===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(gt=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(gt=w.instanceColor)),gt!==void 0){let _t=gt.normalized,Tt=gt.itemSize,Bt=t.get(gt);if(Bt===void 0)continue;let Jt=Bt.buffer,G=Bt.type,ct=Bt.bytesPerElement,Rt=G===s.INT||G===s.UNSIGNED_INT||gt.gpuType===Sc;if(gt.isInterleavedBufferAttribute){let ht=gt.data,Pt=ht.stride,Ot=gt.offset;if(ht.isInstancedInterleavedBuffer){for(let Ut=0;Ut<j.locationSize;Ut++)g(j.location+Ut,ht.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ut=0;Ut<j.locationSize;Ut++)m(j.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let Ut=0;Ut<j.locationSize;Ut++)v(j.location+Ut,Tt/j.locationSize,G,_t,Pt*ct,(Ot+Tt/j.locationSize*Ut)*ct,Rt)}else{if(gt.isInstancedBufferAttribute){for(let ht=0;ht<j.locationSize;ht++)g(j.location+ht,gt.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let ht=0;ht<j.locationSize;ht++)m(j.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let ht=0;ht<j.locationSize;ht++)v(j.location+ht,Tt/j.locationSize,G,_t,Tt*ct,Tt/j.locationSize*ht*ct,Rt)}}else if(q!==void 0){let _t=q[ot];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(j.location,_t);break;case 3:s.vertexAttrib3fv(j.location,_t);break;case 4:s.vertexAttrib4fv(j.location,_t);break;default:s.vertexAttrib1fv(j.location,_t)}}}}b()}function T(){L();for(let w in n){let E=n[w];for(let U in E){let N=E[U];for(let B in N)h(N[B].object),delete N[B];delete E[U]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;let E=n[w.id];for(let U in E){let N=E[U];for(let B in N)h(N[B].object),delete N[B];delete E[U]}delete n[w.id]}function C(w){for(let E in n){let U=n[E];if(U[w.id]===void 0)continue;let N=U[w.id];for(let B in N)h(N[B].object),delete N[B];delete U[w.id]}}function L(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function wg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let f=0;f<d;f++)p+=h[f];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<c.length;f++)a(c[f],h[f],u[f]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=h[x]*u[x];e.update(f,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==Xe&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let L=C===Tr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Xn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Pn&&!L)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=f>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function Sg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new vn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||f===null||f.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,v=b*4,_=g.clippingState||null;l.value=_,_=h(f,u,v,p);for(let T=0;T!==v;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,f){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,_=p;v!==x;++v,_+=4)a.copy(d[v]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Eg(s){let t=new WeakMap;function e(a,o){return o===ll?a.mapping=Ms:o===cl&&(a.mapping=Ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ll||o===cl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $l(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pa=class extends Ra{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gs=4,nd=[.125,.215,.35,.446,.526,.582],ki=20,Ho=new Pa,id=new Vt,Vo=null,$o=0,Go=0,Wo=!1,Li=(1+Math.sqrt(5))/2,hs=1/Li,sd=[new I(-Li,hs,0),new I(Li,hs,0),new I(-hs,0,Li),new I(hs,0,Li),new I(0,Li,-hs),new I(0,Li,hs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Cs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Vo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vo,$o,Go),this._renderer.xr.enabled=Wo,t.scissorTest=!1,na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Tr,format:Xe,colorSpace:ks,depthBuffer:!1},i=rd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tg(r)),this._blurMaterial=Ag(r,t,e)}return i}_compileMaterial(t){let e=new at(this._lodPlanes[0],t);this._renderer.compile(e,Ho)}_sceneToCubeUV(t,e,n,i){let o=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(id),h.toneMapping=fi,h.autoClear=!1;let p=new Ge({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),f=new at(new _e,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(id),x=!0);for(let g=0;g<6;g++){let b=g%3;b===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):b===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let v=this._cubeSize;na(i,b*v,g>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(f,o),h.render(t,o)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ms||t.mapping===Ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;na(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ho)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=sd[(i-r-1)%sd.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new at(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),x=r/f,m=isFinite(r)?1+Math.floor(h*x):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let g=[],b=0;for(let C=0;C<ki;++C){let L=C/x,S=Math.exp(-L*L/2);g.push(S),C===0?b+=S:C<m&&(b+=2*S)}for(let C=0;C<g.length;C++)g[C]=g[C]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=f,u.mipInt.value=v-n;let _=this._sizeLods[i],T=3*_*(i>v-gs?i-v+gs:0),A=4*(this._cubeSize-_);na(e,T,A,3*_,2*_),l.setRenderTarget(e),l.render(d,Ho)}};function Tg(s){let t=[],e=[],n=[],i=s,r=s-gs+1+nd.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-gs?l=nd[a-s+gs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,f=6,x=3,m=2,g=1,b=new Float32Array(x*f*p),v=new Float32Array(m*f*p),_=new Float32Array(g*f*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,L=A>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(S,x*f*A),v.set(u,m*f*A);let w=[A,A,A,A,A,A];_.set(w,g*f*A)}let T=new Me;T.setAttribute("position",new Ae(b,x)),T.setAttribute("uv",new Ae(v,m)),T.setAttribute("faceIndex",new Ae(_,g)),t.push(T),i>gs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rd(s,t,e){let n=new Zn(s,t,e);return n.texture.mapping=Za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function na(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ag(s,t,e){let n=new Float32Array(ki),i=new I(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function ad(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function od(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function Rg(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ll||l===cl,h=l===Ms||l===Ss;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Cs(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Cs(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Cg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Pg(s,t,e,n){let i={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let f in u.attributes)t.remove(u.attributes[f]);for(let f in u.morphAttributes){let x=u.morphAttributes[f];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete i[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER);let p=d.morphAttributes;for(let f in p){let x=p[f];for(let m=0,g=x.length;m<g;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,f=d.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let v=0,_=b.length;v<_;v+=3){let T=b[v+0],A=b[v+1],C=b[v+2];u.push(T,A,A,C,C,T)}}else if(f!==void 0){let b=f.array;x=f.version;for(let v=0,_=b.length/3-1;v<_;v+=3){let T=v+0,A=v+1,C=v+2;u.push(T,A,A,C,C,T)}}else return;let m=new(tu(u)?Aa:Ta)(u,1);m.version=x;let g=r.get(d);g&&t.remove(g),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Ig(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,f){f!==0&&(s.drawElementsInstanced(n,p,r,u*a,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let m=0;for(let g=0;g<f;g++)m+=p[g];e.update(m,n,1)}function d(u,p,f,x){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/a,p[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,f);let g=0;for(let b=0;b<f;b++)g+=p[b]*x[b];e.update(g,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Lg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Dg(s,t,e){let n=new WeakMap,i=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;p===!0&&(v=1),f===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*T*4*d),C=new Sa(A,_,T,d);C.type=Pn,C.needsUpdate=!0;let L=v*4;for(let w=0;w<d;w++){let E=m[w],U=g[w],N=b[w],B=_*T*4*w;for(let X=0;X<E.count;X++){let q=X*L;p===!0&&(i.fromBufferAttribute(E,X),A[B+q+0]=i.x,A[B+q+1]=i.y,A[B+q+2]=i.z,A[B+q+3]=0),f===!0&&(i.fromBufferAttribute(U,X),A[B+q+4]=i.x,A[B+q+5]=i.y,A[B+q+6]=i.z,A[B+q+7]=0),x===!0&&(i.fromBufferAttribute(N,X),A[B+q+8]=i.x,A[B+q+9]=i.y,A[B+q+10]=i.z,A[B+q+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:C,size:new st(_,T)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function kg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ia=class extends Ke{constructor(t,e,n,i,r,a,o,l,c,h=ys){if(h!==ys&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ys&&(n=Fi),n===void 0&&h===Ts&&(n=Es),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},su=new Ke,ld=new Ia(1,1),ru=new Sa,au=new Hl,ou=new Ca,cd=[],hd=[],dd=new Float32Array(16),ud=new Float32Array(9),fd=new Float32Array(4);function Ns(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=cd[i];if(r===void 0&&(r=new Float32Array(i),cd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ka(s,t){let e=hd[t];e===void 0&&(e=new Int32Array(t),hd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ng(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function Og(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(De(e,n))return;fd.set(n),s.uniformMatrix2fv(this.addr,!1,fd),ke(e,n)}}function Bg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(De(e,n))return;ud.set(n),s.uniformMatrix3fv(this.addr,!1,ud),ke(e,n)}}function Hg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(De(e,n))return;dd.set(n),s.uniformMatrix4fv(this.addr,!1,dd),ke(e,n)}}function Vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function qg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function Yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function jg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ld.compareFunction=Jd,r=ld):r=su,e.setTexture2D(t||r,i)}function Kg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||au,i)}function Jg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ou,i)}function Qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ru,i)}function tx(s){switch(s){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return zg;case 35674:return Og;case 35675:return Bg;case 35676:return Hg;case 5124:case 35670:return Vg;case 35667:case 35671:return $g;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return qg;case 36294:return Xg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}function ex(s,t){s.uniform1fv(this.addr,t)}function nx(s,t){let e=Ns(t,this.size,2);s.uniform2fv(this.addr,e)}function ix(s,t){let e=Ns(t,this.size,3);s.uniform3fv(this.addr,e)}function sx(s,t){let e=Ns(t,this.size,4);s.uniform4fv(this.addr,e)}function rx(s,t){let e=Ns(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ax(s,t){let e=Ns(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ox(s,t){let e=Ns(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function lx(s,t){s.uniform1iv(this.addr,t)}function cx(s,t){s.uniform2iv(this.addr,t)}function hx(s,t){s.uniform3iv(this.addr,t)}function dx(s,t){s.uniform4iv(this.addr,t)}function ux(s,t){s.uniform1uiv(this.addr,t)}function fx(s,t){s.uniform2uiv(this.addr,t)}function px(s,t){s.uniform3uiv(this.addr,t)}function mx(s,t){s.uniform4uiv(this.addr,t)}function gx(s,t,e){let n=this.cache,i=t.length,r=Ka(e,i);De(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||su,r[a])}function xx(s,t,e){let n=this.cache,i=t.length,r=Ka(e,i);De(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||au,r[a])}function _x(s,t,e){let n=this.cache,i=t.length,r=Ka(e,i);De(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||ou,r[a])}function yx(s,t,e){let n=this.cache,i=t.length,r=Ka(e,i);De(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ru,r[a])}function vx(s){switch(s){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return dx;case 5125:return ux;case 36294:return fx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return yx}}var Gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tx(e.type)}},Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vx(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},qo=/(\w+)(\])?(\[|\.)?/g;function pd(s,t){s.seq.push(t),s.map[t.id]=t}function bx(s,t,e){let n=s.name,i=n.length;for(qo.lastIndex=0;;){let r=qo.exec(n),a=qo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){pd(e,c===void 0?new Gl(o,s,t):new Wl(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new ql(o),pd(e,d)),e=d}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);bx(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function md(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var wx=37297,Mx=0;function Sx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var gd=new Xt;function Ex(s){ie._getMatrix(gd,ie.workingColorSpace,s);let t=`mat3( ${gd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case ja:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Sx(s.getShaderSource(t),a)}else return i}function Tx(s,t){let e=Ex(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ax(s,t){let e;switch(t){case zf:e="Linear";break;case Of:e="Reinhard";break;case Bf:e="Cineon";break;case Mc:e="ACESFilmic";break;case Vf:e="AgX";break;case $f:e="Neutral";break;case Hf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ia=new I;function Rx(){ie.getLuminanceCoefficients(ia);let s=ia.x.toFixed(4),t=ia.y.toFixed(4),e=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Px(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ix(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ar(s){return s!==""}function _d(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(s){return s.replace(Lx,kx)}var Dx=new Map;function kx(s,t){let e=Yt[t];if(e===void 0){let n=Dx.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xl(e)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(s){return s.replace(Nx,Ux)}function Ux(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Fx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Od?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===wc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function zx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ms:case Ss:t="ENVMAP_TYPE_CUBE";break;case Za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ox(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ss:t="ENVMAP_MODE_REFRACTION";break}return t}function Bx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bd:t="ENVMAP_BLENDING_MULTIPLY";break;case Uf:t="ENVMAP_BLENDING_MIX";break;case Ff:t="ENVMAP_BLENDING_ADD";break}return t}function Hx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Vx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Fx(e),c=zx(e),h=Ox(e),d=Bx(e),u=Hx(e),p=Cx(e),f=Px(r),x=i.createProgram(),m,g,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ar).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ar).join(`
`),g.length>0&&(g+=`
`)):(m=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),g=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==fi?Ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Tx("linearToOutputTexel",e.outputColorSpace),Rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),a=Xl(a),a=_d(a,e),a=yd(a,e),o=Xl(o),o=_d(o,e),o=yd(o,e),a=vd(a),o=vd(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=b+m+a,_=b+g+o,T=md(i,i.VERTEX_SHADER,v),A=md(i,i.FRAGMENT_SHADER,_);i.attachShader(x,T),i.attachShader(x,A),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(E){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x).trim(),N=i.getShaderInfoLog(T).trim(),B=i.getShaderInfoLog(A).trim(),X=!0,q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,A);else{let ot=xd(i,T,"vertex"),j=xd(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+ot+`
`+j)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||B==="")&&(q=!1);q&&(E.diagnostics={runnable:X,programLog:U,vertexShader:{log:N,prefix:m},fragmentShader:{log:B,prefix:g}})}i.deleteShader(T),i.deleteShader(A),L=new bs(i,x),S=Ix(i,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,wx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var $x=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zl(t),e.set(t,n)),n}},Zl=class{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};function Gx(s,t,e,n,i,r,a){let o=new Ea,l=new Yl,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,E,U,N){let B=U.fog,X=N.geometry,q=S.isMeshStandardMaterial?U.environment:null,ot=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),j=ot&&ot.mapping===Za?ot.image.height:null,gt=f[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let _t=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Tt=_t!==void 0?_t.length:0,Bt=0;X.morphAttributes.position!==void 0&&(Bt=1),X.morphAttributes.normal!==void 0&&(Bt=2),X.morphAttributes.color!==void 0&&(Bt=3);let Jt,G,ct,Rt;if(gt){let jt=Cn[gt];Jt=jt.vertexShader,G=jt.fragmentShader}else Jt=S.vertexShader,G=S.fragmentShader,l.update(S),ct=l.getVertexShaderID(S),Rt=l.getFragmentShaderID(S);let ht=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),Ot=N.isInstancedMesh===!0,Ut=N.isBatchedMesh===!0,Qt=!!S.map,rt=!!S.matcap,ft=!!ot,D=!!S.aoMap,It=!!S.lightMap,dt=!!S.bumpMap,At=!!S.normalMap,xt=!!S.displacementMap,H=!!S.emissiveMap,F=!!S.metalnessMap,M=!!S.roughnessMap,y=S.anisotropy>0,P=S.clearcoat>0,k=S.dispersion>0,z=S.iridescence>0,W=S.sheen>0,et=S.transmission>0,Q=y&&!!S.anisotropyMap,nt=P&&!!S.clearcoatMap,vt=P&&!!S.clearcoatNormalMap,J=P&&!!S.clearcoatRoughnessMap,lt=z&&!!S.iridescenceMap,Lt=z&&!!S.iridescenceThicknessMap,zt=W&&!!S.sheenColorMap,Et=W&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,$t=!!S.specularColorMap,te=!!S.specularIntensityMap,O=et&&!!S.transmissionMap,yt=et&&!!S.thicknessMap,K=!!S.gradientMap,it=!!S.alphaMap,Mt=S.alphaTest>0,wt=!!S.alphaHash,Ht=!!S.extensions,ee=fi;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ee=s.toneMapping);let Re={shaderID:gt,shaderType:S.type,shaderName:S.name,vertexShader:Jt,fragmentShader:G,defines:S.defines,customVertexShaderID:ct,customFragmentShaderID:Rt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ks,alphaToCoverage:!!S.alphaToCoverage,map:Qt,matcap:rt,envMap:ft,envMapMode:ft&&ot.mapping,envMapCubeUVHeight:j,aoMap:D,lightMap:It,bumpMap:dt,normalMap:At,displacementMap:u&&xt,emissiveMap:H,normalMapObjectSpace:At&&S.normalMapType===Xf,normalMapTangentSpace:At&&S.normalMapType===Kd,metalnessMap:F,roughnessMap:M,anisotropy:y,anisotropyMap:Q,clearcoat:P,clearcoatMap:nt,clearcoatNormalMap:vt,clearcoatRoughnessMap:J,dispersion:k,iridescence:z,iridescenceMap:lt,iridescenceThicknessMap:Lt,sheen:W,sheenColorMap:zt,sheenRoughnessMap:Et,specularMap:Zt,specularColorMap:$t,specularIntensityMap:te,transmission:et,transmissionMap:O,thicknessMap:yt,gradientMap:K,opaque:S.transparent===!1&&S.blending===_s&&S.alphaToCoverage===!1,alphaMap:it,alphaTest:Mt,alphaHash:wt,combine:S.combine,mapUv:Qt&&x(S.map.channel),aoMapUv:D&&x(S.aoMap.channel),lightMapUv:It&&x(S.lightMap.channel),bumpMapUv:dt&&x(S.bumpMap.channel),normalMapUv:At&&x(S.normalMap.channel),displacementMapUv:xt&&x(S.displacementMap.channel),emissiveMapUv:H&&x(S.emissiveMap.channel),metalnessMapUv:F&&x(S.metalnessMap.channel),roughnessMapUv:M&&x(S.roughnessMap.channel),anisotropyMapUv:Q&&x(S.anisotropyMap.channel),clearcoatMapUv:nt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(S.sheenRoughnessMap.channel),specularMapUv:Zt&&x(S.specularMap.channel),specularColorMapUv:$t&&x(S.specularColorMap.channel),specularIntensityMapUv:te&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:yt&&x(S.thicknessMap.channel),alphaMapUv:it&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(At||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(Qt||it),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Pt,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Bt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:ee,decodeVideoTexture:Qt&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:H&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ce,flipSided:S.side===$e,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ht&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&S.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function g(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)w.push(E),w.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(b(w,S),v(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function b(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function v(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let w=f[S.type],E;if(w){let U=Cn[w];E=kp.clone(U.uniforms)}else E=S.uniforms;return E}function T(S,w){let E;for(let U=0,N=h.length;U<N;U++){let B=h[U];if(B.cacheKey===w){E=B,++E.usedTimes;break}}return E===void 0&&(E=new Vx(s,w,S,r),h.push(E)),E}function A(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function Wx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function qx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function wd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Md(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,p,f,x,m){let g=s[t];return g===void 0?(g={id:d.id,object:d,geometry:u,material:p,groupOrder:f,renderOrder:d.renderOrder,z:x,group:m},s[t]=g):(g.id=d.id,g.object=d,g.geometry=u,g.material=p,g.groupOrder=f,g.renderOrder=d.renderOrder,g.z=x,g.group=m),t++,g}function o(d,u,p,f,x,m){let g=a(d,u,p,f,x,m);p.transmission>0?n.push(g):p.transparent===!0?i.push(g):e.push(g)}function l(d,u,p,f,x,m){let g=a(d,u,p,f,x,m);p.transmission>0?n.unshift(g):p.transparent===!0?i.unshift(g):e.unshift(g)}function c(d,u){e.length>1&&e.sort(d||qx),n.length>1&&n.sort(u||wd),i.length>1&&i.sort(u||wd)}function h(){for(let d=t,u=s.length;d<u;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Xx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Md,s.set(n,[a])):i>=r.length?(a=new Md,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Yx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Vt};break;case"SpotLight":e={position:new I,direction:new I,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Zx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var jx=0;function Kx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Jx(s){let t=new Yx,e=Zx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new pe,a=new pe;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,f=0,x=0,m=0,g=0,b=0,v=0,_=0,T=0,A=0,C=0;c.sort(Kx);for(let S=0,w=c.length;S<w;S++){let E=c[S],U=E.color,N=E.intensity,B=E.distance,X=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=U.r*N,d+=U.g*N,u+=U.b*N;else if(E.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(E.sh.coefficients[q],N);C++}else if(E.isDirectionalLight){let q=t.get(E);if(q.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ot=E.shadow,j=e.get(E);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=E.shadow.matrix,b++}n.directional[p]=q,p++}else if(E.isSpotLight){let q=t.get(E);q.position.setFromMatrixPosition(E.matrixWorld),q.color.copy(U).multiplyScalar(N),q.distance=B,q.coneCos=Math.cos(E.angle),q.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),q.decay=E.decay,n.spot[x]=q;let ot=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,ot.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[x]=ot.matrix,E.castShadow){let j=e.get(E);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=X,_++}x++}else if(E.isRectAreaLight){let q=t.get(E);q.color.copy(U).multiplyScalar(N),q.halfWidth.set(E.width*.5,0,0),q.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=q,m++}else if(E.isPointLight){let q=t.get(E);if(q.color.copy(E.color).multiplyScalar(E.intensity),q.distance=E.distance,q.decay=E.decay,E.castShadow){let ot=E.shadow,j=e.get(E);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,j.shadowCameraNear=ot.camera.near,j.shadowCameraFar=ot.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=X,n.pointShadowMatrix[f]=E.shadow.matrix,v++}n.point[f]=q,f++}else if(E.isHemisphereLight){let q=t.get(E);q.skyColor.copy(E.color).multiplyScalar(N),q.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[g]=q,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.directionalLength!==p||L.pointLength!==f||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==g||L.numDirectionalShadows!==b||L.numPointShadows!==v||L.numSpotShadows!==_||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=f,n.hemi.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=p,L.pointLength=f,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=g,L.numDirectionalShadows=b,L.numPointShadows=v,L.numSpotShadows=_,L.numSpotMaps=T,L.numLightProbes=C,n.version=jx++)}function l(c,h){let d=0,u=0,p=0,f=0,x=0,m=h.matrixWorldInverse;for(let g=0,b=c.length;g<b;g++){let v=c[g];if(v.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=n.rectArea[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),f++}else if(v.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Sd(s){let t=new Jx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Qx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Sd(s),t.set(i,[o])):r>=a.length?(o=new Sd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jl=class extends Kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kl=class extends Kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`;function n_(s,t,e){let n=new pr,i=new st,r=new st,a=new fe,o=new jl({depthPacking:qf}),l=new Kl,c={},h=e.maxTextureSize,d={[mi]:$e,[$e]:mi,[Ce]:Ce},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new Me;f.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new at(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Od;let g=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=s.getRenderTarget(),w=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ui),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=g!==Gn&&this.type===Gn,B=g===Gn&&this.type!==Gn;for(let X=0,q=A.length;X<q;X++){let ot=A[X],j=ot.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);let gt=j.getFrameExtents();if(i.multiply(gt),r.copy(j.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/gt.x),i.x=r.x*gt.x,j.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/gt.y),i.y=r.y*gt.y,j.mapSize.y=r.y)),j.map===null||N===!0||B===!0){let Tt=this.type!==Gn?{minFilter:an,magFilter:an}:{};j.map!==null&&j.map.dispose(),j.map=new Zn(i.x,i.y,Tt),j.map.texture.name=ot.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();let _t=j.getViewportCount();for(let Tt=0;Tt<_t;Tt++){let Bt=j.getViewport(Tt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),U.viewport(a),j.updateMatrices(ot,Tt),n=j.getFrustum(),_(C,L,j.camera,ot,this.type)}j.isPointLightShadow!==!0&&this.type===Gn&&b(j,L),j.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(S,w,E)};function b(A,C){let L=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Zn(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,L,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,L,p,x,null)}function v(A,C,L,S){let w=null,E=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)w=E;else if(w=L.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let U=w.uuid,N=C.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let X=B[N];X===void 0&&(X=w.clone(),B[N]=X,C.addEventListener("dispose",T)),w=X}if(w.visible=C.visible,w.wireframe=C.wireframe,S===Gn?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:d[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=s.properties.get(w);U.light=L}return w}function _(A,C,L,S,w){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Gn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let N=t.update(A),B=A.material;if(Array.isArray(B)){let X=N.groups;for(let q=0,ot=X.length;q<ot;q++){let j=X[q],gt=B[j.materialIndex];if(gt&&gt.visible){let _t=v(A,gt,S,w);A.onBeforeShadow(s,A,C,L,N,_t,j),s.renderBufferDirect(L,null,N,_t,A,j),A.onAfterShadow(s,A,C,L,N,_t,j)}}}else if(B.visible){let X=v(A,B,S,w);A.onBeforeShadow(s,A,C,L,N,X,null),s.renderBufferDirect(L,null,N,X,A,null),A.onAfterShadow(s,A,C,L,N,X,null)}}let U=A.children;for(let N=0,B=U.length;N<B;N++)_(U[N],C,L,S,w)}function T(A){A.target.removeEventListener("dispose",T);for(let L in c){let S=c[L],w=A.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var i_={[el]:nl,[il]:al,[sl]:ol,[ws]:rl,[nl]:el,[al]:il,[ol]:sl,[rl]:ws};function s_(s,t){function e(){let O=!1,yt=new fe,K=null,it=new fe(0,0,0,0);return{setMask:function(Mt){K!==Mt&&!O&&(s.colorMask(Mt,Mt,Mt,Mt),K=Mt)},setLocked:function(Mt){O=Mt},setClear:function(Mt,wt,Ht,ee,Re){Re===!0&&(Mt*=ee,wt*=ee,Ht*=ee),yt.set(Mt,wt,Ht,ee),it.equals(yt)===!1&&(s.clearColor(Mt,wt,Ht,ee),it.copy(yt))},reset:function(){O=!1,K=null,it.set(-1,0,0,0)}}}function n(){let O=!1,yt=!1,K=null,it=null,Mt=null;return{setReversed:function(wt){if(yt!==wt){let Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let ee=Mt;Mt=null,this.setClear(ee)}yt=wt},getReversed:function(){return yt},setTest:function(wt){wt?ht(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(wt){K!==wt&&!O&&(s.depthMask(wt),K=wt)},setFunc:function(wt){if(yt&&(wt=i_[wt]),it!==wt){switch(wt){case el:s.depthFunc(s.NEVER);break;case nl:s.depthFunc(s.ALWAYS);break;case il:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case sl:s.depthFunc(s.EQUAL);break;case rl:s.depthFunc(s.GEQUAL);break;case al:s.depthFunc(s.GREATER);break;case ol:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=wt}},setLocked:function(wt){O=wt},setClear:function(wt){Mt!==wt&&(yt&&(wt=1-wt),s.clearDepth(wt),Mt=wt)},reset:function(){O=!1,K=null,it=null,Mt=null,yt=!1}}}function i(){let O=!1,yt=null,K=null,it=null,Mt=null,wt=null,Ht=null,ee=null,Re=null;return{setTest:function(jt){O||(jt?ht(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(jt){yt!==jt&&!O&&(s.stencilMask(jt),yt=jt)},setFunc:function(jt,en,Fn){(K!==jt||it!==en||Mt!==Fn)&&(s.stencilFunc(jt,en,Fn),K=jt,it=en,Mt=Fn)},setOp:function(jt,en,Fn){(wt!==jt||Ht!==en||ee!==Fn)&&(s.stencilOp(jt,en,Fn),wt=jt,Ht=en,ee=Fn)},setLocked:function(jt){O=jt},setClear:function(jt){Re!==jt&&(s.clearStencil(jt),Re=jt)},reset:function(){O=!1,yt=null,K=null,it=null,Mt=null,wt=null,Ht=null,ee=null,Re=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],f=null,x=!1,m=null,g=null,b=null,v=null,_=null,T=null,A=null,C=new Vt(0,0,0),L=0,S=!1,w=null,E=null,U=null,N=null,B=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ot=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=ot>=2);let gt=null,_t={},Tt=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),Jt=new fe().fromArray(Tt),G=new fe().fromArray(Bt);function ct(O,yt,K,it){let Mt=new Uint8Array(4),wt=s.createTexture();s.bindTexture(O,wt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<K;Ht++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(yt+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return wt}let Rt={};Rt[s.TEXTURE_2D]=ct(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[s.TEXTURE_2D_ARRAY]=ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(ws),dt(!1),At(Ah),ht(s.CULL_FACE),D(ui);function ht(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Pt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ot(O,yt){return d[O]!==yt?(s.bindFramebuffer(O,yt),d[O]=yt,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=yt),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function Ut(O,yt){let K=p,it=!1;if(O){K=u.get(yt),K===void 0&&(K=[],u.set(yt,K));let Mt=O.textures;if(K.length!==Mt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,Ht=Mt.length;wt<Ht;wt++)K[wt]=s.COLOR_ATTACHMENT0+wt;K.length=Mt.length,it=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,it=!0);it&&s.drawBuffers(K)}function Qt(O){return f!==O?(s.useProgram(O),f=O,!0):!1}let rt={[Di]:s.FUNC_ADD,[yf]:s.FUNC_SUBTRACT,[vf]:s.FUNC_REVERSE_SUBTRACT};rt[bf]=s.MIN,rt[wf]=s.MAX;let ft={[Mf]:s.ZERO,[Sf]:s.ONE,[Ef]:s.SRC_COLOR,[Qo]:s.SRC_ALPHA,[If]:s.SRC_ALPHA_SATURATE,[Cf]:s.DST_COLOR,[Af]:s.DST_ALPHA,[Tf]:s.ONE_MINUS_SRC_COLOR,[tl]:s.ONE_MINUS_SRC_ALPHA,[Pf]:s.ONE_MINUS_DST_COLOR,[Rf]:s.ONE_MINUS_DST_ALPHA,[Lf]:s.CONSTANT_COLOR,[Df]:s.ONE_MINUS_CONSTANT_COLOR,[kf]:s.CONSTANT_ALPHA,[Nf]:s.ONE_MINUS_CONSTANT_ALPHA};function D(O,yt,K,it,Mt,wt,Ht,ee,Re,jt){if(O===ui){x===!0&&(Pt(s.BLEND),x=!1);return}if(x===!1&&(ht(s.BLEND),x=!0),O!==_f){if(O!==m||jt!==S){if((g!==Di||_!==Di)&&(s.blendEquation(s.FUNC_ADD),g=Di,_=Di),jt)switch(O){case _s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ya:s.blendFunc(s.ONE,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ch:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case _s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ya:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ch:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,v=null,T=null,A=null,C.set(0,0,0),L=0,m=O,S=jt}return}Mt=Mt||yt,wt=wt||K,Ht=Ht||it,(yt!==g||Mt!==_)&&(s.blendEquationSeparate(rt[yt],rt[Mt]),g=yt,_=Mt),(K!==b||it!==v||wt!==T||Ht!==A)&&(s.blendFuncSeparate(ft[K],ft[it],ft[wt],ft[Ht]),b=K,v=it,T=wt,A=Ht),(ee.equals(C)===!1||Re!==L)&&(s.blendColor(ee.r,ee.g,ee.b,Re),C.copy(ee),L=Re),m=O,S=!1}function It(O,yt){O.side===Ce?Pt(s.CULL_FACE):ht(s.CULL_FACE);let K=O.side===$e;yt&&(K=!K),dt(K),O.blending===_s&&O.transparent===!1?D(ui):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let it=O.stencilWrite;o.setTest(it),it&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),H(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function dt(O){w!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),w=O)}function At(O){O!==gf?(ht(s.CULL_FACE),O!==E&&(O===Ah?s.cullFace(s.BACK):O===xf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),E=O}function xt(O){O!==U&&(q&&s.lineWidth(O),U=O)}function H(O,yt,K){O?(ht(s.POLYGON_OFFSET_FILL),(N!==yt||B!==K)&&(s.polygonOffset(yt,K),N=yt,B=K)):Pt(s.POLYGON_OFFSET_FILL)}function F(O){O?ht(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function M(O){O===void 0&&(O=s.TEXTURE0+X-1),gt!==O&&(s.activeTexture(O),gt=O)}function y(O,yt,K){K===void 0&&(gt===null?K=s.TEXTURE0+X-1:K=gt);let it=_t[K];it===void 0&&(it={type:void 0,texture:void 0},_t[K]=it),(it.type!==O||it.texture!==yt)&&(gt!==K&&(s.activeTexture(K),gt=K),s.bindTexture(O,yt||Rt[O]),it.type=O,it.texture=yt)}function P(){let O=_t[gt];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function k(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(O){Jt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Jt.copy(O))}function Et(O){G.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),G.copy(O))}function Zt(O,yt){let K=c.get(yt);K===void 0&&(K=new WeakMap,c.set(yt,K));let it=K.get(O);it===void 0&&(it=s.getUniformBlockIndex(yt,O.name),K.set(O,it))}function $t(O,yt){let it=c.get(yt).get(O);l.get(yt)!==it&&(s.uniformBlockBinding(yt,it,O.__bindingPointIndex),l.set(yt,it))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},gt=null,_t={},d={},u=new WeakMap,p=[],f=null,x=!1,m=null,g=null,b=null,v=null,_=null,T=null,A=null,C=new Vt(0,0,0),L=0,S=!1,w=null,E=null,U=null,N=null,B=null,Jt.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Pt,bindFramebuffer:Ot,drawBuffers:Ut,useProgram:Qt,setBlending:D,setMaterial:It,setFlipSided:dt,setCullFace:At,setLineWidth:xt,setPolygonOffset:H,setScissorTest:F,activeTexture:M,bindTexture:y,unbindTexture:P,compressedTexImage2D:k,compressedTexImage3D:z,texImage2D:lt,texImage3D:Lt,updateUBOMapping:Zt,uniformBlockBinding:$t,texStorage2D:vt,texStorage3D:J,texSubImage2D:W,texSubImage3D:et,compressedTexSubImage2D:Q,compressedTexSubImage3D:nt,scissor:zt,viewport:Et,reset:te}}function Ed(s,t,e,n){let i=r_(n);switch(e){case Wd:return s*t;case Xd:return s*t;case Yd:return s*t*2;case Ac:return s*t/i.components*i.byteLength;case Rc:return s*t/i.components*i.byteLength;case Zd:return s*t*2/i.components*i.byteLength;case Cc:return s*t*2/i.components*i.byteLength;case qd:return s*t*3/i.components*i.byteLength;case Xe:return s*t*4/i.components*i.byteLength;case Pc:return s*t*4/i.components*i.byteLength;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ul:case pl:return Math.max(s,16)*Math.max(t,8)/4;case dl:case fl:return Math.max(s,8)*Math.max(t,8)/2;case ml:case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case _a:case Ll:case Dl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case jd:case kl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Nl:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r_(s){switch(s){case Xn:case Vd:return{byteLength:1,components:1};case ur:case $d:case Tr:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case Fi:case Sc:case Pn:return{byteLength:4,components:1};case Gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function a_(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(M,y){return p?new OffscreenCanvas(M,y):wa("canvas")}function x(M,y,P){let k=1,z=F(M);if((z.width>P||z.height>P)&&(k=P/Math.max(z.width,z.height)),k<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let W=Math.floor(k*z.width),et=Math.floor(k*z.height);d===void 0&&(d=f(W,et));let Q=y?f(W,et):d;return Q.width=W,Q.height=et,Q.getContext("2d").drawImage(M,0,0,W,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+W+"x"+et+")."),Q}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),M;return M}function m(M){return M.generateMipmaps}function g(M){s.generateMipmap(M)}function b(M){return M.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?s.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(M,y,P,k,z=!1){if(M!==null){if(s[M]!==void 0)return s[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let W=y;if(y===s.RED&&(P===s.FLOAT&&(W=s.R32F),P===s.HALF_FLOAT&&(W=s.R16F),P===s.UNSIGNED_BYTE&&(W=s.R8)),y===s.RED_INTEGER&&(P===s.UNSIGNED_BYTE&&(W=s.R8UI),P===s.UNSIGNED_SHORT&&(W=s.R16UI),P===s.UNSIGNED_INT&&(W=s.R32UI),P===s.BYTE&&(W=s.R8I),P===s.SHORT&&(W=s.R16I),P===s.INT&&(W=s.R32I)),y===s.RG&&(P===s.FLOAT&&(W=s.RG32F),P===s.HALF_FLOAT&&(W=s.RG16F),P===s.UNSIGNED_BYTE&&(W=s.RG8)),y===s.RG_INTEGER&&(P===s.UNSIGNED_BYTE&&(W=s.RG8UI),P===s.UNSIGNED_SHORT&&(W=s.RG16UI),P===s.UNSIGNED_INT&&(W=s.RG32UI),P===s.BYTE&&(W=s.RG8I),P===s.SHORT&&(W=s.RG16I),P===s.INT&&(W=s.RG32I)),y===s.RGB_INTEGER&&(P===s.UNSIGNED_BYTE&&(W=s.RGB8UI),P===s.UNSIGNED_SHORT&&(W=s.RGB16UI),P===s.UNSIGNED_INT&&(W=s.RGB32UI),P===s.BYTE&&(W=s.RGB8I),P===s.SHORT&&(W=s.RGB16I),P===s.INT&&(W=s.RGB32I)),y===s.RGBA_INTEGER&&(P===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),P===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),P===s.UNSIGNED_INT&&(W=s.RGBA32UI),P===s.BYTE&&(W=s.RGBA8I),P===s.SHORT&&(W=s.RGBA16I),P===s.INT&&(W=s.RGBA32I)),y===s.RGB&&P===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),y===s.RGBA){let et=z?ja:ie.getTransfer(k);P===s.FLOAT&&(W=s.RGBA32F),P===s.HALF_FLOAT&&(W=s.RGBA16F),P===s.UNSIGNED_BYTE&&(W=et===de?s.SRGB8_ALPHA8:s.RGBA8),P===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),P===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(M,y){let P;return M?y===null||y===Fi||y===Es?P=s.DEPTH24_STENCIL8:y===Pn?P=s.DEPTH32F_STENCIL8:y===ur&&(P=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fi||y===Es?P=s.DEPTH_COMPONENT24:y===Pn?P=s.DEPTH_COMPONENT32F:y===ur&&(P=s.DEPTH_COMPONENT16),P}function T(M,y){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==an&&M.minFilter!==je?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function A(M){let y=M.target;y.removeEventListener("dispose",A),L(y),y.isVideoTexture&&h.delete(y)}function C(M){let y=M.target;y.removeEventListener("dispose",C),w(y)}function L(M){let y=n.get(M);if(y.__webglInit===void 0)return;let P=M.source,k=u.get(P);if(k){let z=k[y.__cacheKey];z.usedTimes--,z.usedTimes===0&&S(M),Object.keys(k).length===0&&u.delete(P)}n.remove(M)}function S(M){let y=n.get(M);s.deleteTexture(y.__webglTexture);let P=M.source,k=u.get(P);delete k[y.__cacheKey],a.memory.textures--}function w(M){let y=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(y.__webglFramebuffer[k]))for(let z=0;z<y.__webglFramebuffer[k].length;z++)s.deleteFramebuffer(y.__webglFramebuffer[k][z]);else s.deleteFramebuffer(y.__webglFramebuffer[k]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[k])}else{if(Array.isArray(y.__webglFramebuffer))for(let k=0;k<y.__webglFramebuffer.length;k++)s.deleteFramebuffer(y.__webglFramebuffer[k]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let k=0;k<y.__webglColorRenderbuffer.length;k++)y.__webglColorRenderbuffer[k]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[k]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let P=M.textures;for(let k=0,z=P.length;k<z;k++){let W=n.get(P[k]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(P[k])}n.remove(M)}let E=0;function U(){E=0}function N(){let M=E;return M>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+i.maxTextures),E+=1,M}function B(M){let y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function X(M,y){let P=n.get(M);if(M.isVideoTexture&&xt(M),M.isRenderTargetTexture===!1&&M.version>0&&P.__version!==M.version){let k=M.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(P,M,y);return}}e.bindTexture(s.TEXTURE_2D,P.__webglTexture,s.TEXTURE0+y)}function q(M,y){let P=n.get(M);if(M.version>0&&P.__version!==M.version){G(P,M,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,P.__webglTexture,s.TEXTURE0+y)}function ot(M,y){let P=n.get(M);if(M.version>0&&P.__version!==M.version){G(P,M,y);return}e.bindTexture(s.TEXTURE_3D,P.__webglTexture,s.TEXTURE0+y)}function j(M,y){let P=n.get(M);if(M.version>0&&P.__version!==M.version){ct(P,M,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+y)}let gt={[Ye]:s.REPEAT,[Ni]:s.CLAMP_TO_EDGE,[hl]:s.MIRRORED_REPEAT},_t={[an]:s.NEAREST,[Gf]:s.NEAREST_MIPMAP_NEAREST,[Fr]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[yo]:s.LINEAR_MIPMAP_NEAREST,[Ui]:s.LINEAR_MIPMAP_LINEAR},Tt={[Yf]:s.NEVER,[tp]:s.ALWAYS,[Zf]:s.LESS,[Jd]:s.LEQUAL,[jf]:s.EQUAL,[Qf]:s.GEQUAL,[Kf]:s.GREATER,[Jf]:s.NOTEQUAL};function Bt(M,y){if(y.type===Pn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===je||y.magFilter===yo||y.magFilter===Fr||y.magFilter===Ui||y.minFilter===je||y.minFilter===yo||y.minFilter===Fr||y.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(M,s.TEXTURE_WRAP_S,gt[y.wrapS]),s.texParameteri(M,s.TEXTURE_WRAP_T,gt[y.wrapT]),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,gt[y.wrapR]),s.texParameteri(M,s.TEXTURE_MAG_FILTER,_t[y.magFilter]),s.texParameteri(M,s.TEXTURE_MIN_FILTER,_t[y.minFilter]),y.compareFunction&&(s.texParameteri(M,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(M,s.TEXTURE_COMPARE_FUNC,Tt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===an||y.minFilter!==Fr&&y.minFilter!==Ui||y.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");s.texParameterf(M,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Jt(M,y){let P=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",A));let k=y.source,z=u.get(k);z===void 0&&(z={},u.set(k,z));let W=B(y);if(W!==M.__cacheKey){z[W]===void 0&&(z[W]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,P=!0),z[W].usedTimes++;let et=z[M.__cacheKey];et!==void 0&&(z[M.__cacheKey].usedTimes--,et.usedTimes===0&&S(y)),M.__cacheKey=W,M.__webglTexture=z[W].texture}return P}function G(M,y,P){let k=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(k=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(k=s.TEXTURE_3D);let z=Jt(M,y),W=y.source;e.bindTexture(k,M.__webglTexture,s.TEXTURE0+P);let et=n.get(W);if(W.version!==et.__version||z===!0){e.activeTexture(s.TEXTURE0+P);let Q=ie.getPrimaries(ie.workingColorSpace),nt=y.colorSpace===hi?null:ie.getPrimaries(y.colorSpace),vt=y.colorSpace===hi||Q===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let J=x(y.image,!1,i.maxTextureSize);J=H(y,J);let lt=r.convert(y.format,y.colorSpace),Lt=r.convert(y.type),zt=v(y.internalFormat,lt,Lt,y.colorSpace,y.isVideoTexture);Bt(k,y);let Et,Zt=y.mipmaps,$t=y.isVideoTexture!==!0,te=et.__version===void 0||z===!0,O=W.dataReady,yt=T(y,J);if(y.isDepthTexture)zt=_(y.format===Ts,y.type),te&&($t?e.texStorage2D(s.TEXTURE_2D,1,zt,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,zt,J.width,J.height,0,lt,Lt,null));else if(y.isDataTexture)if(Zt.length>0){$t&&te&&e.texStorage2D(s.TEXTURE_2D,yt,zt,Zt[0].width,Zt[0].height);for(let K=0,it=Zt.length;K<it;K++)Et=Zt[K],$t?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Et.width,Et.height,lt,Lt,Et.data):e.texImage2D(s.TEXTURE_2D,K,zt,Et.width,Et.height,0,lt,Lt,Et.data);y.generateMipmaps=!1}else $t?(te&&e.texStorage2D(s.TEXTURE_2D,yt,zt,J.width,J.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,J.width,J.height,lt,Lt,J.data)):e.texImage2D(s.TEXTURE_2D,0,zt,J.width,J.height,0,lt,Lt,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){$t&&te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,zt,Zt[0].width,Zt[0].height,J.depth);for(let K=0,it=Zt.length;K<it;K++)if(Et=Zt[K],y.format!==Xe)if(lt!==null)if($t){if(O)if(y.layerUpdates.size>0){let Mt=Ed(Et.width,Et.height,y.format,y.type);for(let wt of y.layerUpdates){let Ht=Et.data.subarray(wt*Mt/Et.data.BYTES_PER_ELEMENT,(wt+1)*Mt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,wt,Et.width,Et.height,1,lt,Ht)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Et.width,Et.height,J.depth,lt,Et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,zt,Et.width,Et.height,J.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Et.width,Et.height,J.depth,lt,Lt,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,zt,Et.width,Et.height,J.depth,0,lt,Lt,Et.data)}else{$t&&te&&e.texStorage2D(s.TEXTURE_2D,yt,zt,Zt[0].width,Zt[0].height);for(let K=0,it=Zt.length;K<it;K++)Et=Zt[K],y.format!==Xe?lt!==null?$t?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Et.width,Et.height,lt,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,K,zt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Et.width,Et.height,lt,Lt,Et.data):e.texImage2D(s.TEXTURE_2D,K,zt,Et.width,Et.height,0,lt,Lt,Et.data)}else if(y.isDataArrayTexture)if($t){if(te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,zt,J.width,J.height,J.depth),O)if(y.layerUpdates.size>0){let K=Ed(J.width,J.height,y.format,y.type);for(let it of y.layerUpdates){let Mt=J.data.subarray(it*K/J.data.BYTES_PER_ELEMENT,(it+1)*K/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,J.width,J.height,1,lt,Lt,Mt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,Lt,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,zt,J.width,J.height,J.depth,0,lt,Lt,J.data);else if(y.isData3DTexture)$t?(te&&e.texStorage3D(s.TEXTURE_3D,yt,zt,J.width,J.height,J.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,Lt,J.data)):e.texImage3D(s.TEXTURE_3D,0,zt,J.width,J.height,J.depth,0,lt,Lt,J.data);else if(y.isFramebufferTexture){if(te)if($t)e.texStorage2D(s.TEXTURE_2D,yt,zt,J.width,J.height);else{let K=J.width,it=J.height;for(let Mt=0;Mt<yt;Mt++)e.texImage2D(s.TEXTURE_2D,Mt,zt,K,it,0,lt,Lt,null),K>>=1,it>>=1}}else if(Zt.length>0){if($t&&te){let K=F(Zt[0]);e.texStorage2D(s.TEXTURE_2D,yt,zt,K.width,K.height)}for(let K=0,it=Zt.length;K<it;K++)Et=Zt[K],$t?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,lt,Lt,Et):e.texImage2D(s.TEXTURE_2D,K,zt,lt,Lt,Et);y.generateMipmaps=!1}else if($t){if(te){let K=F(J);e.texStorage2D(s.TEXTURE_2D,yt,zt,K.width,K.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,Lt,J)}else e.texImage2D(s.TEXTURE_2D,0,zt,lt,Lt,J);m(y)&&g(k),et.__version=W.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function ct(M,y,P){if(y.image.length!==6)return;let k=Jt(M,y),z=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,M.__webglTexture,s.TEXTURE0+P);let W=n.get(z);if(z.version!==W.__version||k===!0){e.activeTexture(s.TEXTURE0+P);let et=ie.getPrimaries(ie.workingColorSpace),Q=y.colorSpace===hi?null:ie.getPrimaries(y.colorSpace),nt=y.colorSpace===hi||et===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let vt=y.isCompressedTexture||y.image[0].isCompressedTexture,J=y.image[0]&&y.image[0].isDataTexture,lt=[];for(let it=0;it<6;it++)!vt&&!J?lt[it]=x(y.image[it],!0,i.maxCubemapSize):lt[it]=J?y.image[it].image:y.image[it],lt[it]=H(y,lt[it]);let Lt=lt[0],zt=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),Zt=v(y.internalFormat,zt,Et,y.colorSpace),$t=y.isVideoTexture!==!0,te=W.__version===void 0||k===!0,O=z.dataReady,yt=T(y,Lt);Bt(s.TEXTURE_CUBE_MAP,y);let K;if(vt){$t&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Zt,Lt.width,Lt.height);for(let it=0;it<6;it++){K=lt[it].mipmaps;for(let Mt=0;Mt<K.length;Mt++){let wt=K[Mt];y.format!==Xe?zt!==null?$t?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,0,0,wt.width,wt.height,zt,wt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,Zt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,0,0,wt.width,wt.height,zt,Et,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,Zt,wt.width,wt.height,0,zt,Et,wt.data)}}}else{if(K=y.mipmaps,$t&&te){K.length>0&&yt++;let it=F(lt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Zt,it.width,it.height)}for(let it=0;it<6;it++)if(J){$t?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,lt[it].width,lt[it].height,zt,Et,lt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,lt[it].width,lt[it].height,0,zt,Et,lt[it].data);for(let Mt=0;Mt<K.length;Mt++){let Ht=K[Mt].image[it].image;$t?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,0,0,Ht.width,Ht.height,zt,Et,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,Zt,Ht.width,Ht.height,0,zt,Et,Ht.data)}}else{$t?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,zt,Et,lt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,zt,Et,lt[it]);for(let Mt=0;Mt<K.length;Mt++){let wt=K[Mt];$t?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,0,0,zt,Et,wt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,Zt,zt,Et,wt.image[it])}}}m(y)&&g(s.TEXTURE_CUBE_MAP),W.__version=z.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function Rt(M,y,P,k,z,W){let et=r.convert(P.format,P.colorSpace),Q=r.convert(P.type),nt=v(P.internalFormat,et,Q,P.colorSpace),vt=n.get(y),J=n.get(P);if(J.__renderTarget=y,!vt.__hasExternalTextures){let lt=Math.max(1,y.width>>W),Lt=Math.max(1,y.height>>W);z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?e.texImage3D(z,W,nt,lt,Lt,y.depth,0,et,Q,null):e.texImage2D(z,W,nt,lt,Lt,0,et,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,M),At(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,k,z,J.__webglTexture,0,dt(y)):(z===s.TEXTURE_2D||z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,k,z,J.__webglTexture,W),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(M,y,P){if(s.bindRenderbuffer(s.RENDERBUFFER,M),y.depthBuffer){let k=y.depthTexture,z=k&&k.isDepthTexture?k.type:null,W=_(y.stencilBuffer,z),et=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=dt(y);At(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,W,y.width,y.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,W,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,W,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,M)}else{let k=y.textures;for(let z=0;z<k.length;z++){let W=k[z],et=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),nt=v(W.internalFormat,et,Q,W.colorSpace),vt=dt(y);P&&At(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,nt,y.width,y.height):At(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,nt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,nt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(M,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(y.depthTexture);k.__renderTarget=y,(!k.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);let z=k.__webglTexture,W=dt(y);if(y.depthTexture.format===ys)At(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,z,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,z,0);else if(y.depthTexture.format===Ts)At(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,z,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Ot(M){let y=n.get(M),P=M.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==M.depthTexture){let k=M.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),k){let z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,k.removeEventListener("dispose",z)};k.addEventListener("dispose",z),y.__depthDisposeCallback=z}y.__boundDepthTexture=k}if(M.depthTexture&&!y.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");Pt(y.__webglFramebuffer,M)}else if(P){y.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[k]),y.__webglDepthbuffer[k]===void 0)y.__webglDepthbuffer[k]=s.createRenderbuffer(),ht(y.__webglDepthbuffer[k],M,!1);else{let z=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer[k];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,W)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),ht(y.__webglDepthbuffer,M,!1);else{let k=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,z),s.framebufferRenderbuffer(s.FRAMEBUFFER,k,s.RENDERBUFFER,z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(M,y,P){let k=n.get(M);y!==void 0&&Rt(k.__webglFramebuffer,M,M.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),P!==void 0&&Ot(M)}function Qt(M){let y=M.texture,P=n.get(M),k=n.get(y);M.addEventListener("dispose",C);let z=M.textures,W=M.isWebGLCubeRenderTarget===!0,et=z.length>1;if(et||(k.__webglTexture===void 0&&(k.__webglTexture=s.createTexture()),k.__version=y.version,a.memory.textures++),W){P.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps&&y.mipmaps.length>0){P.__webglFramebuffer[Q]=[];for(let nt=0;nt<y.mipmaps.length;nt++)P.__webglFramebuffer[Q][nt]=s.createFramebuffer()}else P.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){P.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)P.__webglFramebuffer[Q]=s.createFramebuffer()}else P.__webglFramebuffer=s.createFramebuffer();if(et)for(let Q=0,nt=z.length;Q<nt;Q++){let vt=n.get(z[Q]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),a.memory.textures++)}if(M.samples>0&&At(M)===!1){P.__webglMultisampledFramebuffer=s.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Q=0;Q<z.length;Q++){let nt=z[Q];P.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,P.__webglColorRenderbuffer[Q]);let vt=r.convert(nt.format,nt.colorSpace),J=r.convert(nt.type),lt=v(nt.internalFormat,vt,J,nt.colorSpace,M.isXRRenderTarget===!0),Lt=dt(M);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,lt,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,P.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),M.depthBuffer&&(P.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(P.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps&&y.mipmaps.length>0)for(let nt=0;nt<y.mipmaps.length;nt++)Rt(P.__webglFramebuffer[Q][nt],M,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else Rt(P.__webglFramebuffer[Q],M,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);m(y)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){for(let Q=0,nt=z.length;Q<nt;Q++){let vt=z[Q],J=n.get(vt);e.bindTexture(s.TEXTURE_2D,J.__webglTexture),Bt(s.TEXTURE_2D,vt),Rt(P.__webglFramebuffer,M,vt,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,0),m(vt)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Q=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,k.__webglTexture),Bt(Q,y),y.mipmaps&&y.mipmaps.length>0)for(let nt=0;nt<y.mipmaps.length;nt++)Rt(P.__webglFramebuffer[nt],M,y,s.COLOR_ATTACHMENT0,Q,nt);else Rt(P.__webglFramebuffer,M,y,s.COLOR_ATTACHMENT0,Q,0);m(y)&&g(Q),e.unbindTexture()}M.depthBuffer&&Ot(M)}function rt(M){let y=M.textures;for(let P=0,k=y.length;P<k;P++){let z=y[P];if(m(z)){let W=b(M),et=n.get(z).__webglTexture;e.bindTexture(W,et),g(W),e.unbindTexture()}}}let ft=[],D=[];function It(M){if(M.samples>0){if(At(M)===!1){let y=M.textures,P=M.width,k=M.height,z=s.COLOR_BUFFER_BIT,W=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=n.get(M),Q=y.length>1;if(Q)for(let nt=0;nt<y.length;nt++)e.bindFramebuffer(s.FRAMEBUFFER,et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let nt=0;nt<y.length;nt++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(z|=s.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(z|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,et.__webglColorRenderbuffer[nt]);let vt=n.get(y[nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,vt,0)}s.blitFramebuffer(0,0,P,k,0,0,P,k,z,s.NEAREST),l===!0&&(ft.length=0,D.length=0,ft.push(s.COLOR_ATTACHMENT0+nt),M.depthBuffer&&M.resolveDepthBuffer===!1&&(ft.push(W),D.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let nt=0;nt<y.length;nt++){e.bindFramebuffer(s.FRAMEBUFFER,et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,et.__webglColorRenderbuffer[nt]);let vt=n.get(y[nt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let y=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function dt(M){return Math.min(i.maxSamples,M.samples)}function At(M){let y=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function xt(M){let y=a.render.frame;h.get(M)!==y&&(h.set(M,y),M.update())}function H(M,y){let P=M.colorSpace,k=M.format,z=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||P!==ks&&P!==hi&&(ie.getTransfer(P)===de?(k!==Xe||z!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),y}function F(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=ot,this.setTextureCube=j,this.rebindTextures=Ut,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=At}function o_(s,t){function e(n,i=hi){let r,a=ie.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===Ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vd)return s.BYTE;if(n===$d)return s.SHORT;if(n===ur)return s.UNSIGNED_SHORT;if(n===Sc)return s.INT;if(n===Fi)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===Tr)return s.HALF_FLOAT;if(n===Wd)return s.ALPHA;if(n===qd)return s.RGB;if(n===Xe)return s.RGBA;if(n===Xd)return s.LUMINANCE;if(n===Yd)return s.LUMINANCE_ALPHA;if(n===ys)return s.DEPTH_COMPONENT;if(n===Ts)return s.DEPTH_STENCIL;if(n===Ac)return s.RED;if(n===Rc)return s.RED_INTEGER;if(n===Zd)return s.RG;if(n===Cc)return s.RG_INTEGER;if(n===Pc)return s.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===ul||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_l||n===yl||n===vl||n===bl||n===wl||n===Ml||n===Sl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_a)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jd||n===kl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Jl=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},he=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},l_={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ke,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tc=class extends Yn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,x=new Ql,m=e.getContextAttributes(),g=null,b=null,v=[],_=[],T=new st,A=null,C=new Ve;C.viewport=new fe;let L=new Ve;L.viewport=new fe;let S=[C,L],w=new Jl,E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ct=v[G];return ct===void 0&&(ct=new cr,v[G]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(G){let ct=v[G];return ct===void 0&&(ct=new cr,v[G]=ct),ct.getGripSpace()},this.getHand=function(G){let ct=v[G];return ct===void 0&&(ct=new cr,v[G]=ct),ct.getHandSpace()};function N(G){let ct=_.indexOf(G.inputSource);if(ct===-1)return;let Rt=v[ct];Rt!==void 0&&(Rt.update(G.inputSource,G.frame,c||a),Rt.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",X);for(let G=0;G<v.length;G++){let ct=_[G];ct!==null&&(_[G]=null,v[G].disconnect(ct))}E=null,U=null,x.reset(),t.setRenderTarget(g),p=null,u=null,d=null,i=null,b=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",B),i.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Zn(p.framebufferWidth,p.framebufferHeight,{format:Xe,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,Rt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?Ts:ys,Rt=m.stencil?Es:Fi);let Pt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Pt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Zn(u.textureWidth,u.textureHeight,{format:Xe,type:Xn,depthTexture:new Ia(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(G){for(let ct=0;ct<G.removed.length;ct++){let Rt=G.removed[ct],ht=_.indexOf(Rt);ht>=0&&(_[ht]=null,v[ht].disconnect(Rt))}for(let ct=0;ct<G.added.length;ct++){let Rt=G.added[ct],ht=_.indexOf(Rt);if(ht===-1){for(let Ot=0;Ot<v.length;Ot++)if(Ot>=_.length){_.push(Rt),ht=Ot;break}else if(_[Ot]===null){_[Ot]=Rt,ht=Ot;break}if(ht===-1)break}let Pt=v[ht];Pt&&Pt.connect(Rt)}}let q=new I,ot=new I;function j(G,ct,Rt){q.setFromMatrixPosition(ct.matrixWorld),ot.setFromMatrixPosition(Rt.matrixWorld);let ht=q.distanceTo(ot),Pt=ct.projectionMatrix.elements,Ot=Rt.projectionMatrix.elements,Ut=Pt[14]/(Pt[10]-1),Qt=Pt[14]/(Pt[10]+1),rt=(Pt[9]+1)/Pt[5],ft=(Pt[9]-1)/Pt[5],D=(Pt[8]-1)/Pt[0],It=(Ot[8]+1)/Ot[0],dt=Ut*D,At=Ut*It,xt=ht/(-D+It),H=xt*-D;if(ct.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(H),G.translateZ(xt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Pt[10]===-1)G.projectionMatrix.copy(ct.projectionMatrix),G.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let F=Ut+xt,M=Qt+xt,y=dt-H,P=At+(ht-H),k=rt*Qt/M*F,z=ft*Qt/M*F;G.projectionMatrix.makePerspective(y,P,k,z,F,M),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function gt(G,ct){ct===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ct.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let ct=G.near,Rt=G.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),w.near=L.near=C.near=ct,w.far=L.far=C.far=Rt,(E!==w.near||U!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,U=w.far),C.layers.mask=G.layers.mask|2,L.layers.mask=G.layers.mask|4,w.layers.mask=C.layers.mask|L.layers.mask;let ht=G.parent,Pt=w.cameras;gt(w,ht);for(let Ot=0;Ot<Pt.length;Ot++)gt(Pt[Ot],ht);Pt.length===2?j(w,C,L):w.projectionMatrix.copy(C.projectionMatrix),_t(G,w,ht)};function _t(G,ct,Rt){Rt===null?G.matrix.copy(ct.matrixWorld):(G.matrix.copy(Rt.matrixWorld),G.matrix.invert(),G.matrix.multiply(ct.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ct.projectionMatrix),G.projectionMatrixInverse.copy(ct.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=fr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let Tt=null;function Bt(G,ct){if(h=ct.getViewerPose(c||a),f=ct,h!==null){let Rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let ht=!1;Rt.length!==w.cameras.length&&(w.cameras.length=0,ht=!0);for(let Ot=0;Ot<Rt.length;Ot++){let Ut=Rt[Ot],Qt=null;if(p!==null)Qt=p.getViewport(Ut);else{let ft=d.getViewSubImage(u,Ut);Qt=ft.viewport,Ot===0&&(t.setRenderTargetTextures(b,ft.colorTexture,u.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(b))}let rt=S[Ot];rt===void 0&&(rt=new Ve,rt.layers.enable(Ot),rt.viewport=new fe,S[Ot]=rt),rt.matrix.fromArray(Ut.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Ut.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Ot===0&&(w.matrix.copy(rt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ht===!0&&w.cameras.push(rt)}let Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){let Ot=d.getDepthInformation(Rt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,i.renderState)}}for(let Rt=0;Rt<v.length;Rt++){let ht=_[Rt],Pt=v[Rt];ht!==null&&Pt!==void 0&&Pt.update(ht,ct,c||a)}Tt&&Tt(G,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),f=null}let Jt=new iu;Jt.setAnimationLoop(Bt),this.setAnimationLoop=function(G){Tt=G},this.dispose=function(){}}},Ii=new Ln,d_=new pe;function u_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,b,v,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$e&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$e&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),v=b.envMap,_=b.envMapRotation;v&&(m.envMap.value=v,Ii.copy(_),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(Ii)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,b){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function f_(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let _=v.program;n.uniformBlockBinding(b,_)}function c(b,v){let _=i[b.id];_===void 0&&(f(b),_=h(b),i[b.id]=_,b.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(b,T);let A=t.render.frame;r[b.id]!==A&&(u(b),r[b.id]=A)}function h(b){let v=d();b.__bindingPointIndex=v;let _=s.createBuffer(),T=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let v=i[b.id],_=b.uniforms,T=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,C=_.length;A<C;A++){let L=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,w=L.length;S<w;S++){let E=L[S];if(p(E,A,S,T)===!0){let U=E.__offset,N=Array.isArray(E.value)?E.value:[E.value],B=0;for(let X=0;X<N.length;X++){let q=N[X],ot=x(q);typeof q=="number"||typeof q=="boolean"?(E.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,U+B,E.__data)):q.isMatrix3?(E.__data[0]=q.elements[0],E.__data[1]=q.elements[1],E.__data[2]=q.elements[2],E.__data[3]=0,E.__data[4]=q.elements[3],E.__data[5]=q.elements[4],E.__data[6]=q.elements[5],E.__data[7]=0,E.__data[8]=q.elements[6],E.__data[9]=q.elements[7],E.__data[10]=q.elements[8],E.__data[11]=0):(q.toArray(E.__data,B),B+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(b,v,_,T){let A=b.value,C=v+"_"+_;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{let L=T[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return T[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function f(b){let v=b.uniforms,_=0,T=16;for(let C=0,L=v.length;C<L;C++){let S=Array.isArray(v[C])?v[C]:[v[C]];for(let w=0,E=S.length;w<E;w++){let U=S[w],N=Array.isArray(U.value)?U.value:[U.value];for(let B=0,X=N.length;B<X;B++){let q=N[B],ot=x(q),j=_%T,gt=j%ot.boundary,_t=j+gt;_+=gt,_t!==0&&T-_t<ot.storage&&(_+=T-_t),U.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=ot.storage}}}let A=_%T;return A>0&&(_+=T-A),b.__size=_,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}var La=class{constructor(t={}){let{canvas:e=xp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this.toneMapping=fi,this.toneMappingExposure=1;let _=this,T=!1,A=0,C=0,L=null,S=-1,w=null,E=new fe,U=new fe,N=null,B=new Vt(0),X=0,q=e.width,ot=e.height,j=1,gt=null,_t=null,Tt=new fe(0,0,q,ot),Bt=new fe(0,0,q,ot),Jt=!1,G=new pr,ct=!1,Rt=!1,ht=new pe,Pt=new pe,Ot=new I,Ut=new fe,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ft(){return L===null?j:1}let D=n;function It(R,V){return e.getContext(R,V)}try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),D===null){let V="webgl2";if(D=It(V,R),D===null)throw It(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let dt,At,xt,H,F,M,y,P,k,z,W,et,Q,nt,vt,J,lt,Lt,zt,Et,Zt,$t,te,O;function yt(){dt=new Cg(D),dt.init(),$t=new o_(D,dt),At=new Mg(D,dt,t,$t),xt=new s_(D,dt),At.reverseDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),H=new Lg(D),F=new Wx,M=new a_(D,dt,xt,F,At,$t,H),y=new Eg(_),P=new Rg(_),k=new Op(D),te=new bg(D,k),z=new Pg(D,k,H,te),W=new kg(D,z,k,H),zt=new Dg(D,At,M),J=new Sg(F),et=new Gx(_,y,P,dt,At,te,J),Q=new u_(_,F),nt=new Xx,vt=new Qx(dt),Lt=new vg(_,y,P,xt,W,p,l),lt=new n_(_,W,At),O=new f_(D,H,At,xt),Et=new wg(D,dt,H),Zt=new Ig(D,dt,H),H.programs=et.programs,_.capabilities=At,_.extensions=dt,_.properties=F,_.renderLists=nt,_.shadowMap=lt,_.state=xt,_.info=H}yt();let K=new tc(_,D);this.xr=K,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=dt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=dt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(q,ot,!1))},this.getSize=function(R){return R.set(q,ot)},this.setSize=function(R,V,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,ot=V,e.width=Math.floor(R*j),e.height=Math.floor(V*j),Y===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(q*j,ot*j).floor()},this.setDrawingBufferSize=function(R,V,Y){q=R,ot=V,j=Y,e.width=Math.floor(R*Y),e.height=Math.floor(V*Y),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(Tt)},this.setViewport=function(R,V,Y,Z){R.isVector4?Tt.set(R.x,R.y,R.z,R.w):Tt.set(R,V,Y,Z),xt.viewport(E.copy(Tt).multiplyScalar(j).round())},this.getScissor=function(R){return R.copy(Bt)},this.setScissor=function(R,V,Y,Z){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,V,Y,Z),xt.scissor(U.copy(Bt).multiplyScalar(j).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(R){xt.setScissorTest(Jt=R)},this.setOpaqueSort=function(R){gt=R},this.setTransparentSort=function(R){_t=R},this.getClearColor=function(R){return R.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(R=!0,V=!0,Y=!0){let Z=0;if(R){let $=!1;if(L!==null){let pt=L.texture.format;$=pt===Pc||pt===Cc||pt===Rc}if($){let pt=L.texture.type,St=pt===Xn||pt===Fi||pt===ur||pt===Es||pt===Ec||pt===Tc,Dt=Lt.getClearColor(),kt=Lt.getClearAlpha(),Gt=Dt.r,qt=Dt.g,Nt=Dt.b;St?(f[0]=Gt,f[1]=qt,f[2]=Nt,f[3]=kt,D.clearBufferuiv(D.COLOR,0,f)):(x[0]=Gt,x[1]=qt,x[2]=Nt,x[3]=kt,D.clearBufferiv(D.COLOR,0,x))}else Z|=D.COLOR_BUFFER_BIT}V&&(Z|=D.DEPTH_BUFFER_BIT),Y&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),nt.dispose(),vt.dispose(),F.dispose(),y.dispose(),P.dispose(),W.dispose(),te.dispose(),O.dispose(),et.dispose(),K.dispose(),K.removeEventListener("sessionstart",yh),K.removeEventListener("sessionend",vh),Ei.stop()};function it(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=H.autoReset,V=lt.enabled,Y=lt.autoUpdate,Z=lt.needsUpdate,$=lt.type;yt(),H.autoReset=R,lt.enabled=V,lt.autoUpdate=Y,lt.needsUpdate=Z,lt.type=$}function wt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ht(R){let V=R.target;V.removeEventListener("dispose",Ht),ee(V)}function ee(R){Re(R),F.remove(R)}function Re(R){let V=F.get(R).programs;V!==void 0&&(V.forEach(function(Y){et.releaseProgram(Y)}),R.isShaderMaterial&&et.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Y,Z,$,pt){V===null&&(V=Qt);let St=$.isMesh&&$.matrixWorld.determinant()<0,Dt=ff(R,V,Y,Z,$);xt.setMaterial(Z,St);let kt=Y.index,Gt=1;if(Z.wireframe===!0){if(kt=z.getWireframeAttribute(Y),kt===void 0)return;Gt=2}let qt=Y.drawRange,Nt=Y.attributes.position,se=qt.start*Gt,xe=(qt.start+qt.count)*Gt;pt!==null&&(se=Math.max(se,pt.start*Gt),xe=Math.min(xe,(pt.start+pt.count)*Gt)),kt!==null?(se=Math.max(se,0),xe=Math.min(xe,kt.count)):Nt!=null&&(se=Math.max(se,0),xe=Math.min(xe,Nt.count));let ye=xe-se;if(ye<0||ye===1/0)return;te.setup($,Z,Dt,Y,kt);let Ze,oe=Et;if(kt!==null&&(Ze=k.get(kt),oe=Zt,oe.setIndex(Ze)),$.isMesh)Z.wireframe===!0?(xt.setLineWidth(Z.wireframeLinewidth*ft()),oe.setMode(D.LINES)):oe.setMode(D.TRIANGLES);else if($.isLine){let Ft=Z.linewidth;Ft===void 0&&(Ft=1),xt.setLineWidth(Ft*ft()),$.isLineSegments?oe.setMode(D.LINES):$.isLineLoop?oe.setMode(D.LINE_LOOP):oe.setMode(D.LINE_STRIP)}else $.isPoints?oe.setMode(D.POINTS):$.isSprite&&oe.setMode(D.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)oe.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))oe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ft=$._multiDrawStarts,zn=$._multiDrawCounts,le=$._multiDrawCount,gn=kt?k.get(kt).bytesPerElement:1,ji=F.get(Z).currentProgram.getUniforms();for(let nn=0;nn<le;nn++)ji.setValue(D,"_gl_DrawID",nn),oe.render(Ft[nn]/gn,zn[nn])}else if($.isInstancedMesh)oe.renderInstances(se,ye,$.count);else if(Y.isInstancedBufferGeometry){let Ft=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,zn=Math.min(Y.instanceCount,Ft);oe.renderInstances(se,ye,zn)}else oe.render(se,ye)};function jt(R,V,Y){R.transparent===!0&&R.side===Ce&&R.forceSinglePass===!1?(R.side=$e,R.needsUpdate=!0,Ur(R,V,Y),R.side=mi,R.needsUpdate=!0,Ur(R,V,Y),R.side=Ce):Ur(R,V,Y)}this.compile=function(R,V,Y=null){Y===null&&(Y=R),g=vt.get(Y),g.init(V),v.push(g),Y.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),R!==Y&&R.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();let Z=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let pt=$.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let Dt=pt[St];jt(Dt,Y,$),Z.add(Dt)}else jt(pt,Y,$),Z.add(pt)}),v.pop(),g=null,Z},this.compileAsync=function(R,V,Y=null){let Z=this.compile(R,V,Y);return new Promise($=>{function pt(){if(Z.forEach(function(St){F.get(St).currentProgram.isReady()&&Z.delete(St)}),Z.size===0){$(R);return}setTimeout(pt,10)}dt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let en=null;function Fn(R){en&&en(R)}function yh(){Ei.stop()}function vh(){Ei.start()}let Ei=new iu;Ei.setAnimationLoop(Fn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(R){en=R,K.setAnimationLoop(R),R===null?Ei.stop():Ei.start()},K.addEventListener("sessionstart",yh),K.addEventListener("sessionend",vh),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(V),V=K.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,V,L),g=vt.get(R,v.length),g.init(V),v.push(g),Pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),G.setFromProjectionMatrix(Pt),Rt=this.localClippingEnabled,ct=J.init(this.clippingPlanes,Rt),m=nt.get(R,b.length),m.init(),b.push(m),K.enabled===!0&&K.isPresenting===!0){let pt=_.xr.getDepthSensingMesh();pt!==null&&_o(pt,V,-1/0,_.sortObjects)}_o(R,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(gt,_t),rt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,rt&&Lt.addToRenderList(m,R),this.info.render.frame++,ct===!0&&J.beginShadows();let Y=g.state.shadowsArray;lt.render(Y,R,V),ct===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,$=m.transmissive;if(g.setupLights(),V.isArrayCamera){let pt=V.cameras;if($.length>0)for(let St=0,Dt=pt.length;St<Dt;St++){let kt=pt[St];wh(Z,$,R,kt)}rt&&Lt.render(R);for(let St=0,Dt=pt.length;St<Dt;St++){let kt=pt[St];bh(m,R,kt,kt.viewport)}}else $.length>0&&wh(Z,$,R,V),rt&&Lt.render(R),bh(m,R,V);L!==null&&(M.updateMultisampleRenderTarget(L),M.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(_,R,V),te.resetDefaultState(),S=-1,w=null,v.pop(),v.length>0?(g=v[v.length-1],ct===!0&&J.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function _o(R,V,Y,Z){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||G.intersectsSprite(R)){Z&&Ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pt);let St=W.update(R),Dt=R.material;Dt.visible&&m.push(R,St,Dt,Y,Ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||G.intersectsObject(R))){let St=W.update(R),Dt=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ut.copy(R.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ut.copy(St.boundingSphere.center)),Ut.applyMatrix4(R.matrixWorld).applyMatrix4(Pt)),Array.isArray(Dt)){let kt=St.groups;for(let Gt=0,qt=kt.length;Gt<qt;Gt++){let Nt=kt[Gt],se=Dt[Nt.materialIndex];se&&se.visible&&m.push(R,St,se,Y,Ut.z,Nt)}}else Dt.visible&&m.push(R,St,Dt,Y,Ut.z,null)}}let pt=R.children;for(let St=0,Dt=pt.length;St<Dt;St++)_o(pt[St],V,Y,Z)}function bh(R,V,Y,Z){let $=R.opaque,pt=R.transmissive,St=R.transparent;g.setupLightsView(Y),ct===!0&&J.setGlobalState(_.clippingPlanes,Y),Z&&xt.viewport(E.copy(Z)),$.length>0&&Nr($,V,Y),pt.length>0&&Nr(pt,V,Y),St.length>0&&Nr(St,V,Y),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function wh(R,V,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Z.id]===void 0&&(g.state.transmissionRenderTarget[Z.id]=new Zn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Tr:Xn,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let pt=g.state.transmissionRenderTarget[Z.id],St=Z.viewport||E;pt.setSize(St.z,St.w);let Dt=_.getRenderTarget();_.setRenderTarget(pt),_.getClearColor(B),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),rt&&Lt.render(Y);let kt=_.toneMapping;_.toneMapping=fi;let Gt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),g.setupLightsView(Z),ct===!0&&J.setGlobalState(_.clippingPlanes,Z),Nr(R,Y,Z),M.updateMultisampleRenderTarget(pt),M.updateRenderTargetMipmap(pt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Nt=0,se=V.length;Nt<se;Nt++){let xe=V[Nt],ye=xe.object,Ze=xe.geometry,oe=xe.material,Ft=xe.group;if(oe.side===Ce&&ye.layers.test(Z.layers)){let zn=oe.side;oe.side=$e,oe.needsUpdate=!0,Mh(ye,Y,Z,Ze,oe,Ft),oe.side=zn,oe.needsUpdate=!0,qt=!0}}qt===!0&&(M.updateMultisampleRenderTarget(pt),M.updateRenderTargetMipmap(pt))}_.setRenderTarget(Dt),_.setClearColor(B,X),Gt!==void 0&&(Z.viewport=Gt),_.toneMapping=kt}function Nr(R,V,Y){let Z=V.isScene===!0?V.overrideMaterial:null;for(let $=0,pt=R.length;$<pt;$++){let St=R[$],Dt=St.object,kt=St.geometry,Gt=Z===null?St.material:Z,qt=St.group;Dt.layers.test(Y.layers)&&Mh(Dt,V,Y,kt,Gt,qt)}}function Mh(R,V,Y,Z,$,pt){R.onBeforeRender(_,V,Y,Z,$,pt),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(_,V,Y,Z,R,pt),$.transparent===!0&&$.side===Ce&&$.forceSinglePass===!1?($.side=$e,$.needsUpdate=!0,_.renderBufferDirect(Y,V,Z,$,R,pt),$.side=mi,$.needsUpdate=!0,_.renderBufferDirect(Y,V,Z,$,R,pt),$.side=Ce):_.renderBufferDirect(Y,V,Z,$,R,pt),R.onAfterRender(_,V,Y,Z,$,pt)}function Ur(R,V,Y){V.isScene!==!0&&(V=Qt);let Z=F.get(R),$=g.state.lights,pt=g.state.shadowsArray,St=$.state.version,Dt=et.getParameters(R,$.state,pt,V,Y),kt=et.getProgramCacheKey(Dt),Gt=Z.programs;Z.environment=R.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(R.isMeshStandardMaterial?P:y).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",Ht),Gt=new Map,Z.programs=Gt);let qt=Gt.get(kt);if(qt!==void 0){if(Z.currentProgram===qt&&Z.lightsStateVersion===St)return Eh(R,Dt),qt}else Dt.uniforms=et.getUniforms(R),R.onBeforeCompile(Dt,_),qt=et.acquireProgram(Dt,kt),Gt.set(kt,qt),Z.uniforms=Dt.uniforms;let Nt=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Nt.clippingPlanes=J.uniform),Eh(R,Dt),Z.needsLights=mf(R),Z.lightsStateVersion=St,Z.needsLights&&(Nt.ambientLightColor.value=$.state.ambient,Nt.lightProbe.value=$.state.probe,Nt.directionalLights.value=$.state.directional,Nt.directionalLightShadows.value=$.state.directionalShadow,Nt.spotLights.value=$.state.spot,Nt.spotLightShadows.value=$.state.spotShadow,Nt.rectAreaLights.value=$.state.rectArea,Nt.ltc_1.value=$.state.rectAreaLTC1,Nt.ltc_2.value=$.state.rectAreaLTC2,Nt.pointLights.value=$.state.point,Nt.pointLightShadows.value=$.state.pointShadow,Nt.hemisphereLights.value=$.state.hemi,Nt.directionalShadowMap.value=$.state.directionalShadowMap,Nt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Nt.spotShadowMap.value=$.state.spotShadowMap,Nt.spotLightMatrix.value=$.state.spotLightMatrix,Nt.spotLightMap.value=$.state.spotLightMap,Nt.pointShadowMap.value=$.state.pointShadowMap,Nt.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.currentProgram=qt,Z.uniformsList=null,qt}function Sh(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=bs.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Eh(R,V){let Y=F.get(R);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function ff(R,V,Y,Z,$){V.isScene!==!0&&(V=Qt),M.resetTextureUnits();let pt=V.fog,St=Z.isMeshStandardMaterial?V.environment:null,Dt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ks,kt=(Z.isMeshStandardMaterial?P:y).get(Z.envMap||St),Gt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Nt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,xe=!!Y.morphAttributes.color,ye=fi;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ye=_.toneMapping);let Ze=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,oe=Ze!==void 0?Ze.length:0,Ft=F.get(Z),zn=g.state.lights;if(ct===!0&&(Rt===!0||R!==w)){let cn=R===w&&Z.id===S;J.setState(Z,R,cn)}let le=!1;Z.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==zn.state.version||Ft.outputColorSpace!==Dt||$.isBatchedMesh&&Ft.batching===!1||!$.isBatchedMesh&&Ft.batching===!0||$.isBatchedMesh&&Ft.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ft.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ft.instancing===!1||!$.isInstancedMesh&&Ft.instancing===!0||$.isSkinnedMesh&&Ft.skinning===!1||!$.isSkinnedMesh&&Ft.skinning===!0||$.isInstancedMesh&&Ft.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ft.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ft.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ft.instancingMorph===!1&&$.morphTexture!==null||Ft.envMap!==kt||Z.fog===!0&&Ft.fog!==pt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==J.numPlanes||Ft.numIntersection!==J.numIntersection)||Ft.vertexAlphas!==Gt||Ft.vertexTangents!==qt||Ft.morphTargets!==Nt||Ft.morphNormals!==se||Ft.morphColors!==xe||Ft.toneMapping!==ye||Ft.morphTargetsCount!==oe)&&(le=!0):(le=!0,Ft.__version=Z.version);let gn=Ft.currentProgram;le===!0&&(gn=Ur(Z,V,$));let ji=!1,nn=!1,Xs=!1,ve=gn.getUniforms(),Rn=Ft.uniforms;if(xt.useProgram(gn.program)&&(ji=!0,nn=!0,Xs=!0),Z.id!==S&&(S=Z.id,nn=!0),ji||w!==R){xt.buffers.depth.getReversed()?(ht.copy(R.projectionMatrix),yp(ht),vp(ht),ve.setValue(D,"projectionMatrix",ht)):ve.setValue(D,"projectionMatrix",R.projectionMatrix),ve.setValue(D,"viewMatrix",R.matrixWorldInverse);let ni=ve.map.cameraPosition;ni!==void 0&&ni.setValue(D,Ot.setFromMatrixPosition(R.matrixWorld)),At.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ve.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,nn=!0,Xs=!0)}if($.isSkinnedMesh){ve.setOptional(D,$,"bindMatrix"),ve.setOptional(D,$,"bindMatrixInverse");let cn=$.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),ve.setValue(D,"boneTexture",cn.boneTexture,M))}$.isBatchedMesh&&(ve.setOptional(D,$,"batchingTexture"),ve.setValue(D,"batchingTexture",$._matricesTexture,M),ve.setOptional(D,$,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",$._indirectTexture,M),ve.setOptional(D,$,"batchingColorTexture"),$._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",$._colorsTexture,M));let Ys=Y.morphAttributes;if((Ys.position!==void 0||Ys.normal!==void 0||Ys.color!==void 0)&&zt.update($,Y,gn),(nn||Ft.receiveShadow!==$.receiveShadow)&&(Ft.receiveShadow=$.receiveShadow,ve.setValue(D,"receiveShadow",$.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Rn.envMap.value=kt,Rn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(Rn.envMapIntensity.value=V.environmentIntensity),nn&&(ve.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&pf(Rn,Xs),pt&&Z.fog===!0&&Q.refreshFogUniforms(Rn,pt),Q.refreshMaterialUniforms(Rn,Z,j,ot,g.state.transmissionRenderTarget[R.id]),bs.upload(D,Sh(Ft),Rn,M)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(bs.upload(D,Sh(Ft),Rn,M),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ve.setValue(D,"center",$.center),ve.setValue(D,"modelViewMatrix",$.modelViewMatrix),ve.setValue(D,"normalMatrix",$.normalMatrix),ve.setValue(D,"modelMatrix",$.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let cn=Z.uniformsGroups;for(let ni=0,ii=cn.length;ni<ii;ni++){let Th=cn[ni];O.update(Th,gn),O.bind(Th,gn)}}return gn}function pf(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function mf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,V,Y){F.get(R.texture).__webglTexture=V,F.get(R.depthTexture).__webglTexture=Y;let Z=F.get(R);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){let Y=F.get(R);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,Y=0){L=R,A=V,C=Y;let Z=!0,$=null,pt=!1,St=!1;if(R){let kt=F.get(R);if(kt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(kt.__webglFramebuffer===void 0)M.setupRenderTarget(R);else if(kt.__hasExternalTextures)M.rebindTextures(R,F.get(R.texture).__webglTexture,F.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Nt=R.depthTexture;if(kt.__boundDepthTexture!==Nt){if(Nt!==null&&F.has(Nt)&&(R.width!==Nt.image.width||R.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(R)}}let Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(St=!0);let qt=F.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?$=qt[V][Y]:$=qt[V],pt=!0):R.samples>0&&M.useMultisampledRTT(R)===!1?$=F.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?$=qt[Y]:$=qt,E.copy(R.viewport),U.copy(R.scissor),N=R.scissorTest}else E.copy(Tt).multiplyScalar(j).floor(),U.copy(Bt).multiplyScalar(j).floor(),N=Jt;if(xt.bindFramebuffer(D.FRAMEBUFFER,$)&&Z&&xt.drawBuffers(R,$),xt.viewport(E),xt.scissor(U),xt.setScissorTest(N),pt){let kt=F.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,kt.__webglTexture,Y)}else if(St){let kt=F.get(R.texture),Gt=V||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,Y||0,Gt)}S=-1},this.readRenderTargetPixels=function(R,V,Y,Z,$,pt,St){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=F.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0&&(Dt=Dt[St]),Dt){xt.bindFramebuffer(D.FRAMEBUFFER,Dt);try{let kt=R.texture,Gt=kt.format,qt=kt.type;if(!At.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Z&&Y>=0&&Y<=R.height-$&&D.readPixels(V,Y,Z,$,$t.convert(Gt),$t.convert(qt),pt)}finally{let kt=L!==null?F.get(L).__webglFramebuffer:null;xt.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,V,Y,Z,$,pt,St){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=F.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0&&(Dt=Dt[St]),Dt){let kt=R.texture,Gt=kt.format,qt=kt.type;if(!At.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-Z&&Y>=0&&Y<=R.height-$){xt.bindFramebuffer(D.FRAMEBUFFER,Dt);let Nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Nt),D.bufferData(D.PIXEL_PACK_BUFFER,pt.byteLength,D.STREAM_READ),D.readPixels(V,Y,Z,$,$t.convert(Gt),$t.convert(qt),0);let se=L!==null?F.get(L).__webglFramebuffer:null;xt.bindFramebuffer(D.FRAMEBUFFER,se);let xe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await _p(D,xe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pt),D.deleteBuffer(Nt),D.deleteSync(xe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,Y=0){R.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);let Z=Math.pow(2,-Y),$=Math.floor(R.image.width*Z),pt=Math.floor(R.image.height*Z),St=V!==null?V.x:0,Dt=V!==null?V.y:0;M.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,St,Dt,$,pt),xt.unbindTexture()},this.copyTextureToTexture=function(R,V,Y=null,Z=null,$=0){R.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1],V=arguments[2],$=arguments[3]||0,Y=null);let pt,St,Dt,kt,Gt,qt,Nt,se,xe,ye=R.isCompressedTexture?R.mipmaps[$]:R.image;Y!==null?(pt=Y.max.x-Y.min.x,St=Y.max.y-Y.min.y,Dt=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,Gt=Y.min.y,qt=Y.isBox3?Y.min.z:0):(pt=ye.width,St=ye.height,Dt=ye.depth||1,kt=0,Gt=0,qt=0),Z!==null?(Nt=Z.x,se=Z.y,xe=Z.z):(Nt=0,se=0,xe=0);let Ze=$t.convert(V.format),oe=$t.convert(V.type),Ft;V.isData3DTexture?(M.setTexture3D(V,0),Ft=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(M.setTexture2DArray(V,0),Ft=D.TEXTURE_2D_ARRAY):(M.setTexture2D(V,0),Ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let zn=D.getParameter(D.UNPACK_ROW_LENGTH),le=D.getParameter(D.UNPACK_IMAGE_HEIGHT),gn=D.getParameter(D.UNPACK_SKIP_PIXELS),ji=D.getParameter(D.UNPACK_SKIP_ROWS),nn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ye.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt);let Xs=R.isDataArrayTexture||R.isData3DTexture,ve=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Rn=F.get(R),Ys=F.get(V),cn=F.get(Rn.__renderTarget),ni=F.get(Ys.__renderTarget);xt.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<Dt;ii++)Xs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,F.get(R).__webglTexture,$,qt+ii),R.isDepthTexture?(ve&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,F.get(V).__webglTexture,$,xe+ii),D.blitFramebuffer(kt,Gt,pt,St,Nt,se,pt,St,D.DEPTH_BUFFER_BIT,D.NEAREST)):ve?D.copyTexSubImage3D(Ft,$,Nt,se,xe+ii,kt,Gt,pt,St):D.copyTexSubImage2D(Ft,$,Nt,se,xe+ii,kt,Gt,pt,St);xt.bindFramebuffer(D.READ_FRAMEBUFFER,null),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ve?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Ft,$,Nt,se,xe,pt,St,Dt,Ze,oe,ye.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,$,Nt,se,xe,pt,St,Dt,Ze,ye.data):D.texSubImage3D(Ft,$,Nt,se,xe,pt,St,Dt,Ze,oe,ye):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,$,Nt,se,pt,St,Ze,oe,ye.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,$,Nt,se,ye.width,ye.height,Ze,ye.data):D.texSubImage2D(D.TEXTURE_2D,$,Nt,se,pt,St,Ze,oe,ye);D.pixelStorei(D.UNPACK_ROW_LENGTH,zn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le),D.pixelStorei(D.UNPACK_SKIP_PIXELS,gn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ji),D.pixelStorei(D.UNPACK_SKIP_IMAGES,nn),$===0&&V.generateMipmaps&&D.generateMipmap(Ft),xt.unbindTexture()},this.copyTextureToTexture3D=function(R,V,Y=null,Z=null,$=0){return R.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,R=arguments[2],V=arguments[3],$=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,Y,Z,$)},this.initRenderTarget=function(R){F.get(R).__webglFramebuffer===void 0&&M.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?M.setTextureCube(R,0):R.isData3DTexture?M.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?M.setTexture2DArray(R,0):M.setTexture2D(R,0),xt.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,xt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}},Da=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ka=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zl,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},We=new I,mr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wn=class extends Kn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ds,Qs=new I,us=new I,fs=new I,ps=new st,tr=new st,lu=new pe,sa=new I,er=new I,ra=new I,Td=new st,Xo=new st,Ad=new st,kn=class extends Pe{constructor(t=new wn){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ka(e,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new mr(n,3,0,!1)),ds.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=ds,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),lu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-fs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;aa(sa.set(-.5,-.5,0),fs,a,us,i,r),aa(er.set(.5,-.5,0),fs,a,us,i,r),aa(ra.set(.5,.5,0),fs,a,us,i,r),Td.set(0,0),Xo.set(1,0),Ad.set(1,1);let o=t.ray.intersectTriangle(sa,er,ra,!1,Qs);if(o===null&&(aa(er.set(-.5,.5,0),fs,a,us,i,r),Xo.set(0,1),o=t.ray.intersectTriangle(sa,ra,er,!1,Qs),o===null))return;let l=t.ray.origin.distanceTo(Qs);l<t.near||l>t.far||e.push({distance:l,point:Qs.clone(),uv:di.getInterpolation(Qs,sa,er,ra,Td,Xo,Ad,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function aa(s,t,e,n,i,r){ps.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(tr.x=r*ps.x-i*ps.y,tr.y=i*ps.x+r*ps.y):tr.copy(ps),s.copy(t),s.x+=tr.x,s.y+=tr.y,s.applyMatrix4(lu)}var zi=class extends Ke{constructor(t=null,e=1,n=1,i,r,a,o,l,c=an,h=an,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ms=new pe,Rd=new pe,oa=[],Cd=new jn,p_=new pe,nr=new at,ir=new gi,Na=class extends at{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,p_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Cd.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(Cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),ir.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ms),Rd.multiplyMatrices(n,ms),nr.matrixWorld=Rd,nr.raycast(t,oa);for(let a=0,o=oa.length;a<o;a++){let l=oa[a];l.instanceId=r,l.object=this,e.push(l)}oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(i*this.count),i,this.count,Ac,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var xr=class extends Kn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pd=new pe,ec=new As,la=new gi,ca=new I,Ua=class extends Pe{constructor(t=new Me,e=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(i),la.radius+=r,t.ray.intersectsSphere(la)===!1)return;Pd.copy(i).invert(),ec.copy(t.ray).applyMatrix4(Pd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=u,x=p;f<x;f++){let m=c.getX(f);ca.fromBufferAttribute(d,m),Id(ca,m,l,i,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=u,x=p;f<x;f++)ca.fromBufferAttribute(d,f),Id(ca,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Id(s,t,e,n,i,r,a){let o=ec.distanceSqToPoint(s);if(o<e){let l=new I;ec.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Le=class extends Ke{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,p=(a-h)/u;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new st:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,i=[],r=[],a=[],o=new I,l=new pe;for(let p=0;p<=t;p++){let f=p/t;i[p]=this.getTangentAt(f,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Fe(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Fe(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},_r=class extends dn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nc=class extends _r{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,i(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var ha=new I,Yo=new Dc,Zo=new Dc,jo=new Dc,xi=class extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(ha.subVectors(i[0],i[1]).add(i[0]),c=ha);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ha.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ha),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),Yo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,f,x,m),Zo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,f,x,m),jo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(Yo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Zo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),jo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Yo.calc(l),Zo.calc(l),jo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ld(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function m_(s,t){let e=1-s;return e*e*t}function g_(s,t){return 2*(1-s)*s*t}function x_(s,t){return s*s*t}function hr(s,t,e,n){return m_(s,t)+g_(s,e)+x_(s,n)}function __(s,t){let e=1-s;return e*e*e*t}function y_(s,t){let e=1-s;return 3*e*e*s*t}function v_(s,t){return 3*(1-s)*s*s*t}function b_(s,t){return s*s*s*t}function dr(s,t,e,n,i){return __(s,t)+y_(s,e)+v_(s,n)+b_(s,i)}var Fa=class extends dn{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,i.x,r.x,a.x,o.x),dr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ic=class extends dn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,i.x,r.x,a.x,o.x),dr(t,i.y,r.y,a.y,o.y),dr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends dn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends dn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends dn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(hr(t,i.x,r.x,a.x),hr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Is=class extends dn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(hr(t,i.x,r.x,a.x),hr(t,i.y,r.y,a.y),hr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Ld(o,l.x,c.x,h.x,d.x),Ld(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},Ha=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:xi,CubicBezierCurve:Fa,CubicBezierCurve3:ic,EllipseCurve:_r,LineCurve:za,LineCurve3:sc,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Is,SplineCurve:Ba}),rc=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ha[i.type]().fromJSON(i))}return this}},Va=class extends rc{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new za(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Oa(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Fa(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ba(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new _r(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var $a=class s extends Me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oe=class s extends Me{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],p=[],f=0,x=[],m=n/2,g=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(p,2));function b(){let _=new I,T=new I,A=0,C=(e-t)/n;for(let L=0;L<=r;L++){let S=[],w=L/r,E=w*(e-t)+t;for(let U=0;U<=i;U++){let N=U/i,B=N*l+o,X=Math.sin(B),q=Math.cos(B);T.x=E*X,T.y=-w*n+m,T.z=E*q,d.push(T.x,T.y,T.z),_.set(X,C,q).normalize(),u.push(_.x,_.y,_.z),p.push(N,1-w),S.push(f++)}x.push(S)}for(let L=0;L<i;L++)for(let S=0;S<r;S++){let w=x[S][L],E=x[S+1][L],U=x[S+1][L+1],N=x[S][L+1];(t>0||S!==0)&&(h.push(w,E,N),A+=3),(e>0||S!==r-1)&&(h.push(E,U,N),A+=3)}c.addGroup(g,A,0),g+=A}function v(_){let T=f,A=new st,C=new I,L=0,S=_===!0?t:e,w=_===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,m*w,0),u.push(0,w,0),p.push(.5,.5),f++;let E=f;for(let U=0;U<=i;U++){let B=U/i*l+o,X=Math.cos(B),q=Math.sin(B);C.x=S*q,C.y=m*w,C.z=S*X,d.push(C.x,C.y,C.z),u.push(0,w,0),A.x=X*.5+.5,A.y=q*.5*w+.5,p.push(A.x,A.y),f++}for(let U=0;U<i;U++){let N=T+U,B=E+U;_===!0?h.push(B,B+1,N):h.push(B+1,B,N),L+=3}c.addGroup(g,L,_===!0?1:2),g+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yr=class s extends Oe{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ac=class s extends Me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new I,_=new I,T=new I;for(let A=0;A<e.length;A+=3)p(e[A+0],v),p(e[A+1],_),p(e[A+2],T),l(v,_,T,b)}function l(b,v,_,T){let A=T+1,C=[];for(let L=0;L<=A;L++){C[L]=[];let S=b.clone().lerp(_,L/A),w=v.clone().lerp(_,L/A),E=A-L;for(let U=0;U<=E;U++)U===0&&L===A?C[L][U]=S:C[L][U]=S.clone().lerp(w,U/E)}for(let L=0;L<A;L++)for(let S=0;S<2*(A-L)-1;S++){let w=Math.floor(S/2);S%2===0?(u(C[L][w+1]),u(C[L+1][w]),u(C[L][w])):(u(C[L][w+1]),u(C[L+1][w+1]),u(C[L+1][w]))}}function c(b){let v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(b),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let b=new I;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let _=m(b)/2/Math.PI+.5,T=g(b)/Math.PI+.5;a.push(_,1-T)}f(),d()}function d(){for(let b=0;b<a.length;b+=6){let v=a[b+0],_=a[b+2],T=a[b+4],A=Math.max(v,_,T),C=Math.min(v,_,T);A>.9&&C<.1&&(v<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function p(b,v){let _=b*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function f(){let b=new I,v=new I,_=new I,T=new I,A=new st,C=new st,L=new st;for(let S=0,w=0;S<r.length;S+=9,w+=6){b.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),A.set(a[w+0],a[w+1]),C.set(a[w+2],a[w+3]),L.set(a[w+4],a[w+5]),T.copy(b).add(v).add(_).divideScalar(3);let E=m(T);x(A,w+0,b,E),x(C,w+2,v,E),x(L,w+4,_,E)}}function x(b,v,_,T){T<0&&b.x===1&&(a[v]=b.x-1),_.x===0&&_.z===0&&(a[v]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var un=class extends Va{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Va().fromJSON(i))}return this}},w_={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=cu(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,p;if(n&&(r=A_(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let f=e;f<i;f+=e)d=s[f],u=s[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return vr(r,a,e,o,l,p,0),a}};function cu(s,t,e,n,i){let r,a;if(i===z_(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Dd(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Dd(r,s[r],s[r+1],a);return a&&Ja(a,a.next)&&(wr(a),a=a.next),a}function Oi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ja(e,e.next)||Te(e.prev,e,e.next)===0)){if(wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&L_(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?S_(s,n,i,r):M_(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),wr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=E_(Oi(s),t,e),vr(s,t,e,n,i,r,2)):a===2&&T_(s,t,e,n,i,r):vr(Oi(s),t,e,n,i,r,1);break}}}function M_(s){let t=s.prev,e=s,n=s.next;if(Te(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=i>r?i>a?i:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&xs(i,o,r,l,a,c,f.x,f.y)&&Te(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function S_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Te(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,g=oc(p,f,t,e,n),b=oc(x,m,t,e,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=g&&_&&_.z<=b;){if(v.x>=p&&v.x<=x&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&xs(o,h,l,d,c,u,v.x,v.y)&&Te(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&xs(o,h,l,d,c,u,_.x,_.y)&&Te(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=x&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&xs(o,h,l,d,c,u,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&xs(o,h,l,d,c,u,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function E_(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ja(i,r)&&hu(i,n,n.next,r)&&br(i,r)&&br(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),wr(n),wr(n.next),n=s=r),n=n.next}while(n!==s);return Oi(n)}function T_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&N_(a,o)){let l=du(a,o);a=Oi(a,a.next),l=Oi(l,l.next),vr(a,t,e,n,i,r,0),vr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function A_(s,t,e,n){let i=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=cu(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(k_(c));for(i.sort(R_),r=0;r<i.length;r++)e=C_(i[r],e);return e}function R_(s,t){return s.x-t.x}function C_(s,t){let e=P_(s,t);if(!e)return t;let n=du(e,s);return Oi(n,n.next),Oi(e,e.next)}function P_(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,l=i.x,c=i.y,h=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&xs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),br(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&I_(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function I_(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function L_(s,t,e,n){let i=s;do i.z===0&&(i.z=oc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,D_(i)}function D_(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function oc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function k_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function xs(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function N_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!U_(s,t)&&(br(s,t)&&br(t,s)&&F_(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||Ja(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ja(s,t){return s.x===t.x&&s.y===t.y}function hu(s,t,e,n){let i=ua(Te(s,t,e)),r=ua(Te(s,t,n)),a=ua(Te(e,n,s)),o=ua(Te(e,n,t));return!!(i!==r&&a!==o||i===0&&da(s,e,t)||r===0&&da(s,n,t)||a===0&&da(e,s,n)||o===0&&da(e,t,n))}function da(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ua(s){return s>0?1:s<0?-1:0}function U_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&hu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function br(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function F_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function du(s,t){let e=new lc(s.i,s.x,s.y),n=new lc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Dd(s,t,e,n){let i=new lc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function z_(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var pi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];kd(t),Nd(n,t);let a=t.length;e.forEach(kd);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Nd(n,e[l]);let o=w_.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function kd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Nd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var _i=class s extends Me{constructor(t=new un([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Kt(i,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:O_,v,_=!1,T,A,C,L;g&&(v=g.getSpacedPoints(h),_=!0,u=!1,T=g.computeFrenetFrames(h,!1),A=new I,C=new I,L=new I),u||(m=0,p=0,f=0,x=0);let S=o.extractPoints(c),w=S.shape,E=S.holes;if(!pi.isClockWise(w)){w=w.reverse();for(let rt=0,ft=E.length;rt<ft;rt++){let D=E[rt];pi.isClockWise(D)&&(E[rt]=D.reverse())}}let N=pi.triangulateShape(w,E),B=w;for(let rt=0,ft=E.length;rt<ft;rt++){let D=E[rt];w=w.concat(D)}function X(rt,ft,D){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(ft,D)}let q=w.length,ot=N.length;function j(rt,ft,D){let It,dt,At,xt=rt.x-ft.x,H=rt.y-ft.y,F=D.x-rt.x,M=D.y-rt.y,y=xt*xt+H*H,P=xt*M-H*F;if(Math.abs(P)>Number.EPSILON){let k=Math.sqrt(y),z=Math.sqrt(F*F+M*M),W=ft.x-H/k,et=ft.y+xt/k,Q=D.x-M/z,nt=D.y+F/z,vt=((Q-W)*M-(nt-et)*F)/(xt*M-H*F);It=W+xt*vt-rt.x,dt=et+H*vt-rt.y;let J=It*It+dt*dt;if(J<=2)return new st(It,dt);At=Math.sqrt(J/2)}else{let k=!1;xt>Number.EPSILON?F>Number.EPSILON&&(k=!0):xt<-Number.EPSILON?F<-Number.EPSILON&&(k=!0):Math.sign(H)===Math.sign(M)&&(k=!0),k?(It=-H,dt=xt,At=Math.sqrt(y)):(It=xt,dt=H,At=Math.sqrt(y/2))}return new st(It/At,dt/At)}let gt=[];for(let rt=0,ft=B.length,D=ft-1,It=rt+1;rt<ft;rt++,D++,It++)D===ft&&(D=0),It===ft&&(It=0),gt[rt]=j(B[rt],B[D],B[It]);let _t=[],Tt,Bt=gt.concat();for(let rt=0,ft=E.length;rt<ft;rt++){let D=E[rt];Tt=[];for(let It=0,dt=D.length,At=dt-1,xt=It+1;It<dt;It++,At++,xt++)At===dt&&(At=0),xt===dt&&(xt=0),Tt[It]=j(D[It],D[At],D[xt]);_t.push(Tt),Bt=Bt.concat(Tt)}for(let rt=0;rt<m;rt++){let ft=rt/m,D=p*Math.cos(ft*Math.PI/2),It=f*Math.sin(ft*Math.PI/2)+x;for(let dt=0,At=B.length;dt<At;dt++){let xt=X(B[dt],gt[dt],It);ht(xt.x,xt.y,-D)}for(let dt=0,At=E.length;dt<At;dt++){let xt=E[dt];Tt=_t[dt];for(let H=0,F=xt.length;H<F;H++){let M=X(xt[H],Tt[H],It);ht(M.x,M.y,-D)}}}let Jt=f+x;for(let rt=0;rt<q;rt++){let ft=u?X(w[rt],Bt[rt],Jt):w[rt];_?(C.copy(T.normals[0]).multiplyScalar(ft.x),A.copy(T.binormals[0]).multiplyScalar(ft.y),L.copy(v[0]).add(C).add(A),ht(L.x,L.y,L.z)):ht(ft.x,ft.y,0)}for(let rt=1;rt<=h;rt++)for(let ft=0;ft<q;ft++){let D=u?X(w[ft],Bt[ft],Jt):w[ft];_?(C.copy(T.normals[rt]).multiplyScalar(D.x),A.copy(T.binormals[rt]).multiplyScalar(D.y),L.copy(v[rt]).add(C).add(A),ht(L.x,L.y,L.z)):ht(D.x,D.y,d/h*rt)}for(let rt=m-1;rt>=0;rt--){let ft=rt/m,D=p*Math.cos(ft*Math.PI/2),It=f*Math.sin(ft*Math.PI/2)+x;for(let dt=0,At=B.length;dt<At;dt++){let xt=X(B[dt],gt[dt],It);ht(xt.x,xt.y,d+D)}for(let dt=0,At=E.length;dt<At;dt++){let xt=E[dt];Tt=_t[dt];for(let H=0,F=xt.length;H<F;H++){let M=X(xt[H],Tt[H],It);_?ht(M.x,M.y+v[h-1].y,v[h-1].x+D):ht(M.x,M.y,d+D)}}}G(),ct();function G(){let rt=i.length/3;if(u){let ft=0,D=q*ft;for(let It=0;It<ot;It++){let dt=N[It];Pt(dt[2]+D,dt[1]+D,dt[0]+D)}ft=h+m*2,D=q*ft;for(let It=0;It<ot;It++){let dt=N[It];Pt(dt[0]+D,dt[1]+D,dt[2]+D)}}else{for(let ft=0;ft<ot;ft++){let D=N[ft];Pt(D[2],D[1],D[0])}for(let ft=0;ft<ot;ft++){let D=N[ft];Pt(D[0]+q*h,D[1]+q*h,D[2]+q*h)}}n.addGroup(rt,i.length/3-rt,0)}function ct(){let rt=i.length/3,ft=0;Rt(B,ft),ft+=B.length;for(let D=0,It=E.length;D<It;D++){let dt=E[D];Rt(dt,ft),ft+=dt.length}n.addGroup(rt,i.length/3-rt,1)}function Rt(rt,ft){let D=rt.length;for(;--D>=0;){let It=D,dt=D-1;dt<0&&(dt=rt.length-1);for(let At=0,xt=h+m*2;At<xt;At++){let H=q*At,F=q*(At+1),M=ft+It+H,y=ft+dt+H,P=ft+dt+F,k=ft+It+F;Ot(M,y,P,k)}}}function ht(rt,ft,D){l.push(rt),l.push(ft),l.push(D)}function Pt(rt,ft,D){Ut(rt),Ut(ft),Ut(D);let It=i.length/3,dt=b.generateTopUV(n,i,It-3,It-2,It-1);Qt(dt[0]),Qt(dt[1]),Qt(dt[2])}function Ot(rt,ft,D,It){Ut(rt),Ut(ft),Ut(It),Ut(ft),Ut(D),Ut(It);let dt=i.length/3,At=b.generateSideWallUV(n,i,dt-6,dt-3,dt-2,dt-1);Qt(At[0]),Qt(At[1]),Qt(At[3]),Qt(At[1]),Qt(At[2]),Qt(At[3])}function Ut(rt){i.push(l[rt*3+0]),i.push(l[rt*3+1]),i.push(l[rt*3+2])}function Qt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return B_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ha[i.type]().fromJSON(i)),new s(n,t.options)}},O_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],p=t[i*3+1],f=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-d),new st(u,1-f),new st(x,1-g)]:[new st(o,1-l),new st(h,1-d),new st(p,1-f),new st(m,1-g)]}};function B_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ls=class s extends ac{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Mr=class s extends Me{constructor(t=new un([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Kt(i,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(a,2));function c(h){let d=i.length/3,u=h.extractPoints(e),p=u.shape,f=u.holes;pi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let b=f[m];pi.isClockWise(b)===!0&&(f[m]=b.reverse())}let x=pi.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let b=f[m];p=p.concat(b)}for(let m=0,g=p.length;m<g;m++){let b=p[m];i.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,g=x.length;m<g;m++){let b=x[m],v=b[0]+d,_=b[1]+d,T=b[2]+d;n.push(v,_,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return H_(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function H_(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Je=class s extends Me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],v=g/n,_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let A=T/e;d.x=-t*Math.cos(i+A*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(i+A*r)*Math.sin(a+v*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(A+_,1-v),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let v=h[g][b+1],_=h[g][b],T=h[g+1][b],A=h[g+1][b+1];(g!==0||a>0)&&p.push(v,_,A),(g!==n-1||l<Math.PI)&&p.push(_,T,A)}this.setIndex(p),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bi=class s extends Me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new I,d=new I,u=new I;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let x=f/i*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let x=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,g=(i+1)*(p-1)+f,b=(i+1)*p+f;a.push(x,m,b),a.push(m,g,b)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Jn=class s extends Me{constructor(t=new Is(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new st,h=new I,d=[],u=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(p,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),b(),g()}function m(v){h=t.getPointAt(v/e,h);let _=a.normals[v],T=a.binormals[v];for(let A=0;A<=i;A++){let C=A/i*Math.PI*2,L=Math.sin(C),S=-Math.cos(C);l.x=S*_.x+L*T.x,l.y=S*_.y+L*T.y,l.z=S*_.z+L*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let _=1;_<=i;_++){let T=(i+1)*(v-1)+(_-1),A=(i+1)*v+(_-1),C=(i+1)*v+_,L=(i+1)*(v-1)+_;f.push(T,A,L),f.push(A,C,L)}}function b(){for(let v=0;v<=e;v++)for(let _=0;_<=i;_++)c.x=v/e,c.y=_/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wt=class extends Kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kd,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function fa(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function V_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ds=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cc=class extends Ds{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,o=2*e-n;break;case Lh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:a=t,l=2*n-e;break;case Lh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),x=f*f,m=x*f,g=-u*m+2*u*x-u*f,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*f+1,v=(-1-p)*m+(1.5+p)*x+.5*f,_=p*m-p*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+b*a[c+T]+v*a[l+T]+_*a[d+T];return r}},hc=class extends Ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},dc=class extends Ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Mn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fa(e,this.TimeBufferType),this.values=fa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fa(t.times,Array),values:fa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case Fl:e=this.InterpolantFactoryMethodLinear;break;case vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&V_(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let f=0;f!==n;++f){let x=e[d+f];if(x!==e[u+f]||x!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Fl;var Hi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=va;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Mn{};uc.prototype.ValueTypeName="color";var fc=class extends Mn{};fc.prototype.ValueTypeName="number";var pc=class extends Ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ga=class extends Mn{InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=va;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Mn{};mc.prototype.ValueTypeName="vector";var gc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},$_=new gc,xc=class{constructor(t){this.manager=t!==void 0?t:$_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Wa=class extends Sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ko=new pe,Ud=new I,Fd=new I,qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ud),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),Ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ko),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zd=new pe,sr=new I,Jo=new I,_c=class extends qa{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sr.setFromMatrixPosition(t.matrixWorld),n.position.copy(sr),Jo.copy(n.position),Jo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Jo),n.updateMatrixWorld(),i.makeTranslation(-sr.x,-sr.y,-sr.z),zd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd)}},fn=class extends Sr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _c}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yc=class extends qa{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kc="\\[\\]\\.:\\/",G_=new RegExp("["+kc+"]","g"),Nc="[^"+kc+"]",W_="[^"+kc.replace("\\.","")+"]",q_=/((?:WC+[\/:])*)/.source.replace("WC",Nc),X_=/(WCOD+)?/.source.replace("WCOD",W_),Y_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),Z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),j_=new RegExp("^"+q_+X_+Y_+Z_+"$"),K_=["material","materials","bones","map"],vc=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G_,"")}static parseTrackName(t){let e=j_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);K_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=vc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zy=new Float32Array(1);var Er=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ya=class extends Yn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);var uu={type:"change"},Fc={type:"start"},pu={type:"end"},Qa=new As,fu=new vn,J_=Math.cos(70*Qd.DEG2RAD),Ne=new I,Qe=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uc=1e-6,to=class extends Ya{constructor(t,e=null){super(t,e),this.state=me.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new on,this._lastTargetPosition=new I,this._quat=new on().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Er,this._sphericalDelta=new Er,this._scale=1,this._panOffset=new I,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new I,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ty.bind(this),this._onPointerDown=Q_.bind(this),this._onPointerUp=ey.bind(this),this._onContextMenu=ly.bind(this),this._onMouseWheel=sy.bind(this),this._onKeyDown=ry.bind(this),this._onTouchStart=ay.bind(this),this._onTouchMove=oy.bind(this),this._onMouseDown=ny.bind(this),this._onMouseMove=iy.bind(this),this._interceptControlDown=cy.bind(this),this._interceptControlUp=hy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(uu),this.update(),this.state=me.NONE}update(t=null){let e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Qe:n>Math.PI&&(n-=Qe),i<-Math.PI?i+=Qe:i>Math.PI&&(i-=Qe),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ne.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Qa.origin.copy(this.object.position),Qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qa.direction))<J_?this.object.lookAt(this.target):(fu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qa.intersectPlane(fu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uc||this._lastTargetPosition.distanceToSquared(this.target)>Uc?(this.dispatchEvent(uu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qe/60*this.autoRotateSpeed*t:Qe/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Ne.copy(i).sub(this.target);let r=Ne.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new st,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Q_(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function ty(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function ey(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pu),this.state=me.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ny(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=me.DOLLY;break;case $i.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=me.ROTATE}break;case $i.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Fc)}function iy(s){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function sy(s){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(s.preventDefault(),this.dispatchEvent(Fc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(pu))}function ry(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function ay(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=me.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=me.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Fc)}function oy(s){switch(this._trackPointer(s),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=me.NONE}}function ly(s){this.enabled!==!1&&s.preventDefault()}function cy(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hy(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var eo=class extends Ps{constructor(){super();let t=new _e;t.deleteAttribute("uv");let e=new Wt({side:$e}),n=new Wt,i=new fn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new at(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new at(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new at(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new at(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new at(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new at(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new at(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new at(t,Fs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new at(t,Fs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let f=new at(t,Fs(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let x=new at(t,Fs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new at(t,Fs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new at(t,Fs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Fs(s){let t=new Ge;return t.color.setScalar(s),t}var Ar=new I;function pn(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Ar.copy(t),Ar[n]=0,Ar.normalize();let c=.5*a/(a+o),h=1-Ar.angleTo(s)/l;return Math.sign(Ar[e])===1?h*c:o/(a+o)+c+c*(1-h)}var yi=class extends _e{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,f=new I,x=.5/i;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:f.set(1,0,0),u[g+0]=pn(f,l,"z","y",r,n),u[g+1]=1-pn(f,l,"y","z",r,e);break;case 1:f.set(-1,0,0),u[g+0]=1-pn(f,l,"z","y",r,n),u[g+1]=1-pn(f,l,"y","z",r,e);break;case 2:f.set(0,1,0),u[g+0]=1-pn(f,l,"x","z",r,t),u[g+1]=pn(f,l,"z","x",r,n);break;case 3:f.set(0,-1,0),u[g+0]=1-pn(f,l,"x","z",r,t),u[g+1]=1-pn(f,l,"z","x",r,n);break;case 4:f.set(0,0,1),u[g+0]=1-pn(f,l,"x","y",r,t),u[g+1]=1-pn(f,l,"y","x",r,e);break;case 5:f.set(0,0,-1),u[g+0]=pn(f,l,"x","y",r,t),u[g+1]=1-pn(f,l,"y","x",r,e);break}}};var be=(s,t={})=>new Wt(Object.assign({color:s,roughness:.8},t));function gu(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}function mu(s,t){let e=document.createElement("canvas");e.width=256,e.height=256;let n=e.getContext("2d"),i=gu(21);for(let a=0;a<8;a++){let o=.9+i()*.18;n.fillStyle=`rgb(${205*o|0},${160*o|0},${112*o|0})`,n.fillRect(0,a*32,256,32);for(let l=0;l<6;l++){n.strokeStyle=`rgba(120,78,40,${.05+i()*.08})`,n.beginPath();let c=a*32+i()*32;n.moveTo(0,c),n.bezierCurveTo(80,c+3,170,c-3,256,c+1),n.stroke()}n.fillStyle="rgba(80,50,25,.45)",n.fillRect(0,a*32,256,1.5),n.fillRect(i()*256|0,a*32,1.5,32)}let r=new Le(e);return r.colorSpace=ue,r.wrapS=r.wrapT=Ye,r.repeat.set(s,t),r.anisotropy=4,r}function xu(s,t){let e=new he;s.add(e);let n={},i=(f,x,m,g,b,v,_,T=e,A=!0)=>{let C=new at(new _e(f,x,m),_);return C.position.set(g,b,v),C.castShadow=A,C.receiveShadow=!0,T.add(C),C},r=(f,x,m,g,b,v,_,T,A=e)=>{let C=new at(new yi(f,x,m,3,g),T);return C.position.set(b,v,_),C.castShadow=C.receiveShadow=!0,A.add(C),C},a=(f,x,m,g,b,v,_,T=e)=>{let A=new at(new Oe(f,x,m,20),_);return A.position.set(g,b,v),A.castShadow=!0,A.receiveShadow=!0,T.add(A),A},o=f=>{let x=new Wt({color:16181974,roughness:.7,emissive:16761466,emissiveIntensity:.2});return(n[f]=n[f]||[]).push(x),x},l={oak:be(16777215,{map:mu(3,3),roughness:.7}),oakK:be(16777215,{map:mu(2,4),roughness:.7}),plaster:be(15392717,{roughness:.95}),panel:be(13145186,{roughness:.8}),wood:be(11565642,{roughness:.7}),woodD:be(8016434,{roughness:.7}),linen:be(15722975,{roughness:1}),linen2:be(14274496,{roughness:1}),throw:be(12166540,{roughness:1}),cream:be(15656406,{roughness:1}),rug:be(14208445,{roughness:1}),stone:be(15197148,{roughness:.4}),black:be(1908256,{roughness:.5,metalness:.3}),steel:be(12172480,{metalness:.7,roughness:.3}),white:be(15987439,{roughness:.5}),tile:be(14672868,{roughness:.35}),glass:new Wt({color:13624042,transparent:!0,opacity:.25,roughness:.05,depthWrite:!1}),leaf:be(6261322,{roughness:.9,flatShading:!0}),pot:be(13220258,{roughness:.9}),screen:be(2106929,{emissive:7180223,emissiveIntensity:.35}),book:[be(9067068),be(4151915),be(12094026),be(7031386),be(14207925)]},c=2.75,h=(f,x,m,g=1)=>{a(.16*g,.12*g,.3*g,f,x+.15*g,m,l.pot);for(let b=0;b<5;b++){let v=new at(new Ls(.16*g,0),l.leaf);v.position.set(f+Math.cos(b*1.3)*.12*g,x+(.4+b%3*.12)*g,m+Math.sin(b*1.3)*.12*g),v.castShadow=!0,e.add(v)}};i(5.6,.04,4,2.94,.08,2.13,l.oak,e,!1),i(1.95,.04,4.1,4.78,.08,6.36,l.oakK,e,!1),i(1.95,.04,.95,4.78,.08,9.05,l.tile,e,!1),i(4.9,.22,t,2.45,c-.11,t/2,l.woodD),i(.98,.22,3.15,5.39,c-.11,1.575,l.woodD),i(4.8,.03,4,2.45,c+.015,2.13,l.oak,e,!1),i(.9,.03,3,5.39,c+.015,1.55,l.oak,e,!1),i(.03,2.6,4,5.73,1.4,2.13,l.plaster),i(.03,2.4,4,5.73,1.3,6.36,l.plaster),i(.1,2.6,2.43,4.92,1.4,1.22,l.plaster),i(.96,2.6,.1,5.4,1.4,2.43,l.plaster),i(2.2,2.45,.1,4.78,1.3,8.5,l.plaster);let d=f=>new un(f.map(x=>new st(x[0],x[1])));{let f=d([[0,0],[t,0],[t,1.05],[0,1.05]]),x=new at(new _i(f,{depth:.1,bevelEnabled:!1}),l.plaster);x.rotation.y=-Math.PI/2,x.position.set(2.3,c,0),x.castShadow=x.receiveShadow=!0,e.add(x)}{let f=d([[2.35,0],[5.88,0],[5.88,.45],[2.94,3.6],[2.35,3]]),x=new at(new _i(f,{depth:.1,bevelEnabled:!1}),l.panel);x.position.set(0,c,3.1),x.castShadow=x.receiveShadow=!0,e.add(x)}i(.16,.04,t,2.25,c+1.07,t/2,l.wood);{let f=Math.atan2(3.65,3.29),x=Math.hypot(3.4,2.94),m=new he;m.position.set(4.41,c+.45+3.4/2-.12,t/2),m.rotation.z=-f,e.add(m),i(x,.03,t-.3,0,0,0,l.panel,m);for(let g=0;g<6;g++)i(x,.08,.06,0,-.04,-t/2+.4+g*.7,l.wood,m)}for(let f=0;f<10;f++)i(.9,.05,.28,5.35,.27*(f+1),2.75+f*.15,l.wood),i(.9,.27*(f+1),.03,5.35,.135*(f+1),2.62+f*.15,l.woodD,e,!1);{let f=Math.hypot(1.5,2.7),x=Math.atan2(2.7,1.5),m=i(.05,.05,f,4.88,1.5+.9,3.43,l.woodD);m.rotation.x=-x}for(let f=0;f<7;f++)i(.03,.9,.03,4.88,.27*(f*1.4+1)+.45,2.75+f*.21,l.woodD,e,!1);i(.04,.9,1.1,4.88,c+.45,3.7,l.woodD);for(let f=0;f<6;f++)i(.03,.9,.03,4.88,c+.45,3.2+f*.2,l.wood,e,!1);i(2.6,.02,1.8,1.9,.11,2,l.rug,e,!1),r(2.3,.42,.9,.12,1.9,.32,2.95,l.cream),r(2.3,.5,.22,.1,1.9,.7,3.33,l.cream),r(.22,.55,.9,.1,.8,.45,2.95,l.cream),r(.22,.55,.9,.1,3,.45,2.95,l.cream),r(.4,.32,.14,.06,1.3,.72,3.15,l.linen2),r(.4,.32,.14,.06,2.5,.72,3.15,l.throw),r(1,.08,.55,.03,1.9,.42,1.9,l.wood);for(let f of[-.42,.42])for(let x of[-.2,.2])i(.05,.32,.05,1.9+f,.24,1.9+x,l.woodD,e,!1);a(.06,.05,.14,1.75,.53,1.85,l.white),a(.015,.015,1.5,.45,.85,3.2,l.black),a(.16,.22,.26,.45,1.65,3.2,o("woonkamer")),a(.16,.16,.03,.45,.11,3.2,l.black),i(.55,.6,.45,4.25,.45,.55,l.black),a(.07,.07,2,4.25,1.75,.55,l.black);let u={mat:new Wt({color:2762018,emissive:16742938,emissiveIntensity:0}),light:new fn(16747066,0,3.5,2)};{let f=new at(new ze(.32,.2),u.mat);f.position.set(4.25,.42,.785),e.add(f),u.light.position.set(4.25,.5,1),e.add(u.light)}i(.9,.06,.55,4.25,.13,.55,l.stone,e,!1),i(1.5,.42,.38,1.8,.32,.35,l.wood),i(1.1,.62,.04,1.8,.95,.25,l.screen),i(1.2,.05,.8,3.6,.76,3.55,l.wood);for(let f of[-.52,.52])for(let x of[-.33,.33])i(.05,.7,.05,3.6+f,.41,3.55+x,l.woodD,e,!1);for(let[f,x]of[[-.3,-.6],[.3,-.6],[-.3,.6],[.3,.6]])i(.42,.05,.42,3.6+f,.47,3.55+x,l.wood),i(.42,.42,.04,3.6+f,.7,3.55+x+(x>0?.19:-.19),l.wood);a(.18,.05,.16,3.6,2,3.55,o("woonkamer")),a(.005,.005,.6,3.6,2.4,3.55,l.black),h(.4,.1,.4,1.4),i(.5,.02,.8,5.4,.11,.6,l.throw,e,!1),i(.6,.05,.25,5.4,1.7,2.3,l.wood);for(let f of[-.2,0,.2])i(.04,.1,.04,5.4+f,1.62,2.25,l.black,e,!1);r(.35,.8,.2,.05,5.25,1.25,2.25,l.throw),a(.12,.12,.05,5.4,2.55,1.2,o("entree")),i(.62,.86,3,5.4,.53,5.9,l.wood),i(.66,.04,3,5.38,.98,5.9,l.stone);for(let f=0;f<5;f++)i(.02,.7,.01,5.08,.5,4.5+f*.6,l.woodD,e,!1);i(.5,.02,.55,5.35,1,5.2,l.black,e,!1),i(.4,.05,.5,5.4,.99,6.6,l.steel,e,!1),i(.25,.4,.5,5.6,1.9,5.2,l.steel);for(let f of[1.45,1.8])i(.28,.03,1.4,5.58,f,6.4,l.wood);for(let f=0;f<6;f++)a(.05,.05,.12,5.58,1.53,5.9+f*.2,f%2?l.white:l.pot);i(.7,1.85,.65,5.45,1.03,7.75,l.steel),i(.6,.85,.6,4.05,.53,8.1,l.white),i(.6,.85,.6,4.05,1.4,8.1,l.white),a(.18,.18,.02,4.05,.55,7.79,l.glass).rotation.x=Math.PI/2,a(.18,.18,.02,4.05,1.42,7.79,l.glass).rotation.x=Math.PI/2,a(.35,.35,.04,4.3,.76,5.6,l.wood),a(.04,.04,.7,4.3,.42,5.6,l.woodD);for(let f of[-.45,.45])a(.16,.16,.45,4.2,.32,5.6+f,l.wood);for(let f of[5.3,6.6])a(.13,.05,.14,4.9,2.05,f,o("keuken")),a(.005,.005,.35,4.9,2.3,f,l.black);h(3.95,.1,4.55,1),i(.85,.05,.9,5.4,.12,9.05,l.tile,e,!1),i(.02,2,.9,4.97,1.1,9.05,l.glass,e,!1),i(.85,2,.02,5.4,1.1,8.6,l.glass,e,!1),a(.1,.1,.02,5.7,2,9.05,l.steel),a(.01,.01,.6,5.78,1.7,9.05,l.steel),r(.38,.4,.55,.1,4.2,.3,9.25,l.white),i(.38,.35,.15,4.2,.6,9.5,l.white),i(.6,.45,.4,4.6,.6,9.4,l.wood),i(.6,.04,.42,4.6,.84,9.4,l.white),i(.5,.6,.02,4.6,1.45,9.55,be(11978447,{metalness:.8,roughness:.1})),a(.1,.1,.04,4.6,2.3,9.05,o("badkamer"));let p=c+.03;i(1.9,.02,2.3,4.6,p+.01,1.55,l.rug,e,!1),r(1.7,.3,2.05,.06,4.75,p+.2,1.55,l.wood),r(1.6,.22,1.95,.1,4.75,p+.45,1.55,l.linen),r(1.62,.06,.9,.04,4.45,p+.58,1.55,l.throw);for(let f of[-.4,.4])r(.45,.16,.6,.07,5.35,p+.62,1.55+f,l.linen2);i(.12,.7,1.9,5.68,p+.5,1.55,l.panel);for(let f of[-1.25,1.25])i(.4,.45,.4,5.45,p+.23,1.55+f,l.wood),a(.04,.06,.15,5.45,p+.53,1.55+f,l.white),a(.12,.15,.17,5.45,p+.68,1.55+f,o("slaapkamer"));i(.55,1.9,1.2,2.72,p+.95,.7,l.wood),i(.01,1.8,.01,2.99,p+.95,.7,l.woodD,e,!1),h(3,p,2.75,1),i(.7,.04,1.6,1.85,p+.74,2.1,l.wood);for(let f of[-.75,.75])i(.65,.72,.04,1.85,p+.37,2.1+f,l.woodD);i(.06,.4,.65,2.05,p+1,2.1,l.screen),i(.15,.03,.2,2,p+.77,2.1,l.black),i(.25,.02,.4,1.7,p+.77,2.1,l.black,e,!1),r(.5,.08,.5,.04,1.3,p+.48,2.1,l.black),r(.08,.55,.45,.04,1.05,p+.8,2.1,l.black),a(.03,.03,.42,1.3,p+.22,2.1,l.steel),a(.1,.12,.12,1.9,p+.85,2.75,o("kantoor")),i(1.6,1.6,.32,1.25,p+.8,.3,l.wood);{let f=gu(9);for(let x=0;x<4;x++){let m=.55;for(;m<1.9;){let g=.04+f()*.05,b=.22+f()*.12;i(g,b,.22,m,p+.12+x*.38+b/2,.34,l.book[f()*5|0],e,!1),m+=g+.01}}}return i(1.4,.02,1.2,1.4,p+.01,2.1,l.rug,e,!1),h(2.75,p,3.9,.9),a(.1,.1,.04,3,c+2.35,3.7,o("overloop")),e.visible=!1,{group:e,lamps:n,fire:u}}function Sn(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Me,c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let p=s[u].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=_u(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let f=_u(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function _u(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ae(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=h.count;u<p;u++)for(let f=0;f<e;f++){let x=h.getComponent(u,f);o.setComponent(u+d,f,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function yu(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,a=0,o=Object.keys(s.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,v=o.length;b<v;b++){let _=o[b],T=s.attributes[_];l[_]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);let A=s.morphAttributes[_];A&&(c[_]||(c[_]=[]),A.forEach((C,L)=>{let S=new C.array.constructor(C.count*C.itemSize);c[_][L]=new C.constructor(S,C.itemSize,C.normalized)}))}let p=t*.5,f=Math.log10(1/t),x=Math.pow(10,f),m=p*x;for(let b=0;b<r;b++){let v=n?n.getX(b):b,_="";for(let T=0,A=o.length;T<A;T++){let C=o[T],L=s.getAttribute(C),S=L.itemSize;for(let w=0;w<S;w++)_+=`${~~(L[d[w]](v)*x+m)},`}if(_ in e)h.push(e[_]);else{for(let T=0,A=o.length;T<A;T++){let C=o[T],L=s.getAttribute(C),S=s.morphAttributes[C],w=L.itemSize,E=l[C],U=c[C];for(let N=0;N<w;N++){let B=d[N],X=u[N];if(E[X](a,L[B](v)),S)for(let q=0,ot=S.length;q<ot;q++)U[q][X](a,S[q][B](v))}}e[_]=a,h.push(a),a++}}let g=s.clone();for(let b in s.attributes){let v=l[b];if(g.setAttribute(b,new v.constructor(v.array.slice(0,a*v.itemSize),v.itemSize,v.normalized)),b in c)for(let _=0;_<c[b].length;_++){let T=c[b][_];g.morphAttributes[b][_]=new T.constructor(T.array.slice(0,a*T.itemSize),T.itemSize,T.normalized)}}return g.setIndex(h),g}function tn(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}var zs=(s,t=!0)=>{let e=new Le(s);return t&&(e.colorSpace=ue),e.wrapS=e.wrapT=Ye,e.anisotropy=8,e},vu=.3;function dy(){let e=tn(5),n=document.createElement("canvas"),i=document.createElement("canvas");n.width=n.height=i.width=i.height=512;let r=n.getContext("2d"),a=i.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,512,512);for(let c=0;c<4;c++)for(let h=0;h<4;h++){let d=h*128,u=c*128,p=58+e()*22;r.fillStyle=`rgb(${p|0},${p+3|0},${p+4|0})`,r.fillRect(d,u,128,128);for(let f=0;f<5;f++){let x=r.createRadialGradient(0,0,0,0,0,1),m=e()<.6;x.addColorStop(0,m?`rgba(15,18,16,${.25+e()*.3})`:`rgba(55,75,40,${.2+e()*.25})`),x.addColorStop(1,"rgba(0,0,0,0)"),r.save(),r.translate(d+e()*128,u+e()*128),r.scale(10+e()*40,8+e()*34),r.fillStyle=x,r.beginPath(),r.arc(0,0,1,0,7),r.fill(),r.restore()}a.fillStyle="#bbb",a.fillRect(d+3,u+3,122,122),a.fillStyle="#fff",a.fillRect(d+7,u+7,114,114)}let o=r.getImageData(0,0,512,512),l=o.data;for(let c=0;c<512*512;c++){let h=(e()-.5)*18;l[c*4]+=h,l[c*4+1]+=h,l[c*4+2]+=h}r.putImageData(o,0,0);for(let c=0;c<=4;c++)for(let[h,d,u,p]of[[c*128-3,0,6,512],[0,c*128-3,512,6]])r.fillStyle="#23261f",r.fillRect(h,d,u,p);for(let c=0;c<260;c++){let h=e()*512,d=Math.round(e()*4)*128,u=e()<.5,p=u?d:h,f=u?h:d;r.fillStyle=e()<.7?`rgba(${45+e()*30|0},${62+e()*35|0},${30+e()*15|0},.75)`:"rgba(95,85,60,.5)",r.beginPath(),r.ellipse(p,f,u?2.5+e()*2:3+e()*9,u?3+e()*9:2.5+e()*2,0,0,7),r.fill()}return{map:zs(n),bump:zs(i,!1)}}var bu;function Hc(s,t,e,n,i,r=-1.3,a=0){bu||(bu=new Wt({...(()=>{let f=dy();return{map:f.map,bumpMap:f.bump}})(),bumpScale:1.2,roughness:.93,color:16777215}));let o=e-s,l=n-t,c=new ze(o,l);c.rotateX(-Math.PI/2),c.translate((s+e)/2,.05,(t+n)/2);let h=c.attributes.position,d=c.attributes.uv;for(let f=0;f<h.count;f++)d.setXY(f,(h.getX(f)-r)/(4*vu),(h.getZ(f)-a)/(4*vu));let u=new at(c,bu);u.receiveShadow=!0,i.add(u);let p=new at(new _e(o,.05,l),new Wt({color:3816510,roughness:1}));return p.position.set((s+e)/2,.024,(t+n)/2),p.receiveShadow=!0,i.add(p),u}function uy(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=tn(23);e.fillStyle="#b4b1a9",e.fillRect(0,0,256,256);let i=256/15,r=256/4.6;for(let o=0;o<15;o++)for(let l=-1;l<6;l++){let c=l*r+(o%2?r/2:0),h=200+n()*26;e.fillStyle=`rgb(${h|0},${h-3|0},${h-9|0})`,e.fillRect(c+1.5,o*i+1.5,r-3,i-3)}for(let o=0;o<70;o++)e.fillStyle=`rgba(${n()<.6?"110,115,95":"80,80,78"},${.05+n()*.08})`,e.beginPath(),e.arc(n()*256,n()*256,3+n()*18,0,7),e.fill();for(let o=0;o<14;o++){let l=n()*256;e.fillStyle=`rgba(70,72,68,${.05+n()*.07})`,e.fillRect(l,0,2+n()*6,256)}return zs(t)}function Eu(s,t,e,n,i){let r=uy(),a=r.clone();a.needsUpdate=!0,a.repeat.set(s,t);let o=new Wt({map:a,roughness:.95}),l=new at(new _e(.22,t,s),o);l.position.set(e,t/2,n),l.castShadow=l.receiveShadow=!0,i.add(l);let c=document.createElement("canvas");c.width=4,c.height=64;let h=c.getContext("2d"),d=h.createLinearGradient(0,64,0,0);d.addColorStop(0,"rgba(70,82,52,.55)"),d.addColorStop(.35,"rgba(90,95,70,.18)"),d.addColorStop(1,"rgba(90,95,70,0)"),h.fillStyle=d,h.fillRect(0,0,4,64);let u=new Wt({map:new Le(c),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2});for(let f of[-1,1]){let x=new at(new ze(s,.5),u);x.rotation.y=f*Math.PI/2,x.position.set(e+f*.111,.3,n),l.userData.grime=(l.userData.grime||[]).concat(x),i.add(x)}let p=new at(new _e(.3,.06,s+.04),new Wt({color:9342086,roughness:.9}));return p.position.set(e,t+.03,n),p.castShadow=p.receiveShadow=!0,i.add(p),l.userData.cap=p,l}var zc;function Tu(){if(zc)return zc;let s=256,t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d"),n=tn(61);e.fillStyle="#c9c9c9",e.fillRect(0,0,s,s);for(let i=0;i<60;i++){let r=e.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,n()<.5?"rgba(40,40,30,.45)":"rgba(150,170,90,.35)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(n()*s,n()*s),e.scale(8+n()*30,15+n()*50),e.fillStyle=r,e.beginPath(),e.arc(0,0,1,0,7),e.fill(),e.restore()}for(let i=0;i<40;i++)e.fillStyle=`rgba(30,30,25,${.1+n()*.2})`,e.fillRect(n()*s,n()*s,1+n()*2,20+n()*80);return zc=zs(t)}function Au(s,t,e,n,i,r=4020791){let a=new he;a.position.set(s,0,t),i.add(a);let o=tn(41),l=Math.round(e/.125),c=e/l;for(let x=0;x<l;x++){let m=new Vt(r).offsetHSL(0,(o()-.5)*.04,(o()-.5)*.04),g=new at(new _e(c-.012,n-o()*.02,.022),new Wt({color:m,map:Tu(),roughness:.9}));g.position.set(-e/2+c*(x+.5),n/2+.04,0),g.castShadow=g.receiveShadow=!0,a.add(g)}let h=new Wt({color:new Vt(r).offsetHSL(0,0,-.04),roughness:.8});for(let x of[.3,n-.25]){let m=new at(new _e(e-.06,.12,.03),h);m.position.set(0,x,-.027),m.castShadow=!0,a.add(m)}let d=Math.hypot(e-.2,n-.8),u=new at(new _e(d,.11,.03),h);u.rotation.z=Math.atan2(n-.8,e-.2),u.position.set(0,n/2+.02,-.027),a.add(u);let p=new Wt({color:1447704,roughness:.5,metalness:.5});for(let x of[.3,n-.25]){let m=new at(new _e(.45,.035,.01),p);m.position.set(-e/2+.25,x,.016),a.add(m)}let f=new at(new _e(.03,.14,.03),p);return f.position.set(e/2-.12,1.05,-.05),a.add(f),a}var Oc;function Bc(){if(Oc)return Oc;let s=256,t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d"),n=tn(71);e.fillStyle="#b8b8b8",e.fillRect(0,0,s,s);for(let r=0;r<2600;r++){let a=120+n()*135|0;e.fillStyle=`rgb(${a},${a},${a})`,e.save(),e.translate(n()*s,n()*s),e.rotate(n()*6.28),e.beginPath(),e.ellipse(0,0,2+n()*3,1+n()*1.5,0,0,7),e.fill(),e.restore()}for(let r=0;r<500;r++)e.fillStyle="rgba(40,40,40,.3)",e.beginPath(),e.arc(n()*s,n()*s,.8+n()*1.5,0,7),e.fill();let i=zs(t);return i.repeat.set(3,2),Oc=new Wt({vertexColors:!0,map:i,bumpMap:i,bumpScale:1.2,roughness:1})}function Vc(s,t,e,n={}){let i=tn(t),r=new Ls(s,n.detail??3);r.deleteAttribute("uv"),r.deleteAttribute("normal");let a=yu(r),o=Array.from({length:6},(g,b)=>({d:new I(i()-.5,i()-.5,i()-.5).normalize(),f:(b<2?2+i()*2:b<4?6+i()*4:13+i()*8)/s,a:(b<2?.14:b<4?.07:.035)*s,p:i()*6})),l=a.attributes.position,c=new I,h=new Float32Array(l.count*3),d=new Vt,u=n.flat??.35,p=new Vt(e[0]),f=new Vt(e[1]),x=new Vt(e[2]??e[0]).multiplyScalar(.45);for(let g=0;g<l.count;g++){c.fromBufferAttribute(l,g);let b=c.clone().normalize(),v=1;for(let A of o)v+=Math.sin(b.dot(A.d)*A.f*s+A.p)*A.a/s;c.multiplyScalar(v),c.y<-s*u&&(c.y=-s*u+(c.y+s*u)*.25),l.setXYZ(g,c.x,c.y,c.z);let _=(b.y+1)/2;d.copy(x).lerp(p,Math.min(1,_*1.6)).lerp(f,Math.max(0,_-.45)*(.6+i()*.8));let T=.82+i()*.3;h[g*3]=d.r*T,h[g*3+1]=d.g*T,h[g*3+2]=d.b*T}a.setAttribute("color",new Ae(h,3)),a.computeVertexNormals();let m=new Float32Array(l.count*2);for(let g=0;g<l.count;g++)c.fromBufferAttribute(l,g).normalize(),m[g*2]=.5+Math.atan2(c.z,c.x)/(2*Math.PI),m[g*2+1]=.5+Math.asin(Math.max(-1,Math.min(1,c.y)))/Math.PI;return a.setAttribute("uv",new Ae(m,2)),a}function wu(s,t,e,n,i){let r=tn(n),a=[],o=2+Math.floor(r()*3);for(let l=0;l<o;l++){let c=e*(.55+r()*.45),h=r()*6.28,d=l?e*.55:0,u=Vc(c,n*7+l,i,{detail:3});u.scale(1,.8+r()*.25,1),u.translate(s+Math.cos(h)*d,c*.55,t+Math.sin(h)*d),a.push(u)}return a}var Rr={green:[5007923,8230224,3953960],dark:[3428394,6060606,2900512],bramble:[4872752,7301692,3819046],autumn:[7035438,10123838,4866600],ivy:[3099174,5073462,2242076]},fy=new I(0,1,0);function no(s,t,e,n,i,r,a,o){let l=a>1?3:5,c=new Oe(r*.65,r,i,l,1,!0);if(c.deleteAttribute("uv"),c.translate(0,i/2,0),c.applyQuaternion(new on().setFromUnitVectors(fy,n)),c.translate(e.x,e.y,e.z),s.push(c),a<=0)return;let h=e.clone().addScaledVector(n,i),d=a>2?2+(t()<.5):3;for(let u=0;u<d;u++){let p=n.clone().add(new I((t()-.5)*o.spread,(t()-.2)*.5,(t()-.5)*o.spread)).normalize();p.y<.15&&(p.y=.15,p.normalize());let f=u===0?h:e.clone().lerp(h,.55+t()*.4);no(s,t,f,p,i*(.6+t()*.15),r*.62,a-1,o)}}var py=()=>{let s=new Date().getMonth();return s>=3&&s<=9};function my(s,t,e,n,i,r,a,o,l){let c=tn(r),h=[],d=[],u=n*.45;for(let x=0;x<5;x++){let m=c()*6.28,g=new I(Math.cos(m)*.35,1,Math.sin(m)*.35).normalize(),b=new I((c()-.5)*.2,0,(c()-.5)*.2),v=u*(.8+c()*.4);no(h,c,b,g,v,.035+c()*.015,0,{});let _=b.clone().addScaledVector(g,v).sub(new I(0,u,0));no(d,c,_,g,(n-u)*.55,.022,3,{spread:1.1*i/n+.5})}let p=new at(Sn(h),l.clone());p.position.set(s,t,e),p.castShadow=!0,o.add(p);let f;if(py()){let x=[];for(let m=0;m<8;m++){let g=i*(.38+c()*.2),b=m/8*6.28+c()*.6,v=m?i*(.35+c()*.25):0,_=Vc(g,r*11+m,a,{detail:3,flat:.5});_.translate(Math.cos(b)*v,n*.15+(c()-.5)*n*.35,Math.sin(b)*v),x.push(_)}f=new at(Sn(x),Bc().clone())}else f=new at(Sn(d),l.clone());return f.position.set(s,t+u,e),f.castShadow=!0,f.receiveShadow=!0,o.add(f),{crown:f,trunk:p}}function Mu(s,t,e,n,i,r,a=1.4,o=4){let l=tn(r);for(let c=0;c<o;c++){let h=l()*6.28,d=new I(Math.cos(h)*.5,1,Math.sin(h)*.5).normalize();no(s,l,new I(t+(l()-.5)*.2,e,n+(l()-.5)*.2),d,i*.42,.018,2,{spread:a})}}function gy(){let s=[],t=tn(9);for(let e=0;e<7;e++){let n=.18+t()*.16,i=.025,r=new Me;r.setAttribute("position",new Kt([-i,0,0,i,0,0,(t()-.5)*.08,n,(t()-.5)*.06],3)),r.setAttribute("color",new Kt([.45,.5,.4,.45,.5,.4,1,1,1],3)),r.rotateY(t()*3.14),r.translate((t()-.5)*.08,0,(t()-.5)*.08),r.computeVertexNormals(),s.push(r)}return Sn(s)}function Su(s,t,e,n,i={}){let r=tn(e),a=new Wt({vertexColors:!0,side:Ce,roughness:1}),o=new Na(gy(),a,t),l=new Pe,c=new Vt,h=i.cols||[7178821,8952142,10787420,5798458,11576170];for(let d=0;d<t;d++){let[u,p,f,x]=typeof s=="function"?s(r):s;{let g=u+r()*(f-u),b=p+r()*(x-p);l.position.set(g,i.yAt?i.yAt(g,b)-.01:i.y??.04,b)}l.rotation.y=r()*6.28;let m=(i.scale??1)*(.6+r()*.9);l.scale.set(m,m*(.7+r()*.8),m),l.updateMatrix(),o.setMatrixAt(d,l.matrix),o.setColorAt(d,c.setHex(h[Math.floor(r()*h.length)]))}return o.receiveShadow=!0,n.add(o),o}var xy=1.75;function Ru(s,t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),r=tn(13);i.fillStyle="#5c6e3c",i.fillRect(0,0,512,512);for(let E=0;E<30;E++){let U=i.createRadialGradient(0,0,0,0,0,1),N=r();U.addColorStop(0,N<.45?"rgba(105,85,58,.6)":N<.7?"rgba(145,135,85,.45)":"rgba(55,85,40,.5)"),U.addColorStop(1,"rgba(0,0,0,0)"),i.save(),i.translate(r()*512,r()*512),i.scale(20+r()*70,20+r()*60),i.fillStyle=U,i.beginPath(),i.arc(0,0,1,0,7),i.fill(),i.restore()}for(let E=0;E<9e3;E++){let U=r();i.fillStyle=U<.55?`rgba(${70+r()*50|0},${100+r()*50|0},${45+r()*25|0},.6)`:U<.8?`rgba(${140+r()*40|0},${125+r()*30|0},${70+r()*20|0},.5)`:"rgba(90,68,45,.5)",i.save(),i.translate(r()*512,r()*512),i.rotate(r()*6.28),i.fillRect(0,0,1+r()*1.5,3+r()*6),i.restore()}let a=zs(n);a.repeat.set(3,2);let o=-1.56,l=7.44,c=9.66,h=15.2,d=xy,u=(E,U)=>d+.18*Math.min(1,(U-c)/3)+.1*Math.sin(E*.9+1)*Math.sin(U*1.3)+.06*Math.sin(E*2.1+U*.7),p=45,f=28,x=new ze(l-o,h-c,p,f);x.rotateX(-Math.PI/2),x.translate((o+l)/2,0,(c+h)/2);let m=x.attributes.position;for(let E=0;E<m.count;E++)m.setY(E,u(m.getX(E),m.getZ(E)));x.computeVertexNormals();let g=new at(x,new Wt({map:a,roughness:1}));g.receiveShadow=!0,s.add(g);let b=new Wt({color:12033138,roughness:1,side:Ce});for(let E of[o,l]){let U=[new st(c,0)];for(let B=0;B<=f;B++){let X=c+B/f*(h-c);U.push(new st(X,u(E,X)))}U.push(new st(h,0));let N=new Mr(new un(U));N.rotateY(-Math.PI/2),N.translate(E,0,0),s.add(new at(N,b))}{let E=[];for(let N=0;N<=p;N++){let B=o+N/p*(l-o);E.push(new st(B,u(B,h)))}E.push(new st(l,0),new st(o,0));let U=new Mr(new un(E));U.translate(0,0,h),s.add(new at(U,b))}{let E=Tu().clone();E.needsUpdate=!0,E.repeat.set(4,1);let U=new Wt({color:7305810,map:E,roughness:1}),N=new at(new _e(l-o,d+.12,.08),U);N.position.set((o+l)/2,(d+.12)/2,c+.01),N.castShadow=N.receiveShadow=!0,s.add(N);let B=new Wt({color:5130812,roughness:1});for(let X of[-1.25,1.35]){let q=new at(new _e(.1,d+.2,.1),B);q.position.set(X,(d+.2)/2,c-.06),q.castShadow=!0,s.add(q)}}Su(E=>{let U=o+.05+E()*(l-o-.1),N=c+.1+E()*(h-c-.2);return[U,N,U,N]},1700,21,s,{scale:.75,yAt:u,cols:[6258490,7178821,8033352,10130008,5403450]}),Su(E=>{let U=E();return U<.5?[-1.25,4.4,-1.2,9.5]:U<.8?[-1.25,9.45,1.4,9.5]:[-1.25,.1,-1.2,4.2]},160,33,s,{scale:.45,cols:[6257978,7309893,8359754]});let v=[5916210,8413766,3813412],_=[],T=[];[[-.2,10.05,.55],[.9,10,.5],[2.2,10.2,.6],[3.4,10.1,.45],[4.6,11.4,.7],[5.6,12,.6],[2.8,12.6,.5],[6.8,13.2,.55],[.3,13.8,.45]].forEach(([E,U,N],B)=>{let X=u(E,U);for(let q of wu(E,U,N*.8,300+B,v))q.scale(1,.4,1),q.translate(0,X-.04,0),_.push(q);Mu(T,E,X+N*.05,U,N*1.4,400+B,2.6,6)});for(let E=0;E<14;E++){let U=-1.2+E/13*2.6,N=(r()-.5)*.6,B=.5+r()*.5,X=new Oe(.008,.015,B,3,1,!0);X.deleteAttribute("uv"),X.translate(0,B/2,0),X.rotateX(-1.1-r()*.6),X.rotateY(N),X.translate(U,d+.1,c+.15),T.push(X)}let C=new at(Sn(_),Bc());C.receiveShadow=!0,s.add(C),[[-.9,11,1.2],[1.7,11.3,1.4],[3,11.2,1.1],[5,10.6,1],[6.5,11.6,1.3],[-.6,12.9,1.5],[3.6,14.4,1.4],[5.6,14,1.2],[1.6,14.6,1.6],[7,14.6,1.3]].forEach(([E,U,N],B)=>Mu(T,E,u(E,U)-.03,U,N,500+B,1.5,5));let S=new Wt({color:5917502,roughness:1}),w=new at(Sn(T),S);s.add(w);{let E=[];[[3.3,10,.55],[4.1,10.2,.65],[5,10,.6],[5.9,10.3,.7],[6.9,10.2,.65],[6.6,11.3,.6],[7.1,12.4,.55]].forEach(([N,B,X],q)=>{for(let ot of wu(N,B,X,700+q,Rr.ivy))ot.scale(1,.7,1),ot.translate(0,u(N,B)-.08,0),E.push(ot)});for(let[N,B]of[[2.5,1],[3.4,.5]]){let X=Vc(.35,790+N*10,Rr.ivy,{detail:2,flat:.1});X.scale(B/.35,.9,.5),X.translate(N,d-.15,c-.05),E.push(X)}let U=new at(Sn(E),Bc());U.receiveShadow=!0,s.add(U)}{let E=[],U=[],N=tn(81),B=-.9,X=14.2,q=u(B,X);for(let gt=0;gt<22;gt++){let _t=2+N()*1.3,Tt=(N()-.5)*.22,Bt=(N()-.5)*.22,Jt=B+(N()-.5)*.6,G=X+(N()-.5)*.6,ct=new Oe(.011,.016,_t,4,1,!0);ct.deleteAttribute("uv"),ct.translate(0,_t/2,0),ct.rotateZ(Tt),ct.rotateX(Bt),ct.translate(Jt,q,G),E.push(ct);for(let Rt=0;Rt<14;Rt++){let ht=.45+N()*.55,Pt=new ze(.035,.2);Pt.deleteAttribute("uv"),Pt.translate(0,-.1,0),Pt.rotateZ(1+N()*.9),Pt.rotateY(N()*6.28);let Ot=Jt+Math.sin(Tt)*-_t*ht,Ut=G+Math.sin(Bt)*_t*ht;Pt.translate(Ot,q+_t*ht*Math.cos(Tt),Ut),U.push(Pt)}}let ot=new at(Sn(E),new Wt({color:9083474,roughness:.8}));ot.castShadow=!0,s.add(ot);let j=new at(Sn(U),new Wt({color:7309884,roughness:.8,side:Ce}));j.castShadow=!0,s.add(j)}{let E=[],U=tn(91);for(let B=o+.05;B<l;B+=.11){let X=.95+U()*.12,q=new _e(.035,X,.025);q.deleteAttribute("uv"),q.rotateZ((U()-.5)*.06),q.translate(B,u(B,h-.1)+X/2-.05,h-.1),E.push(q)}for(let B of[.25,.75]){let X=new _e(l-o,.012,.012);X.deleteAttribute("uv"),X.translate((o+l)/2,u(2,h-.1)+B,h-.115),E.push(X)}let N=new at(Sn(E),new Wt({color:9075302,roughness:1}));N.castShadow=!0,s.add(N)}for(let[E,U,N,B,X,q]of[[1,12.6,3,1.6,3,Rr.green],[3.9,13.2,3.3,1.8,4,Rr.dark],[6.1,11.9,2.8,1.5,5,Rr.green]])t.push(my(E,u(E,U)-.05,U,N,B,X,q,s,S))}var mt=(s,t={})=>new Wt(Object.assign({color:s,roughness:.85},t));function Os(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}function $c(s,t){let n=document.createElement("canvas");n.width=n.height=300;let i=n.getContext("2d"),r=i.createImageData(300,300),a=Os(17);for(let l=0;l<300;l++)for(let c=0;c<300;c++){let h=c%100/100,d=l%100/100,u=58+15*Math.sin(d*2*Math.PI)+10*h+(a()*8-4);h<.1&&(u-=26*(1-h/.1)),d<.03&&(u-=10);let p=(l*300+c)*4;r.data[p]=u,r.data[p+1]=u+1,r.data[p+2]=u+4,r.data[p+3]=255}i.putImageData(r,0,0);for(let l=0;l<70;l++)i.fillStyle=a()<.7?"rgba(196,186,70,.85)":"rgba(150,150,130,.7)",i.beginPath(),i.arc(a()*300,a()*300,1+a()*2.2,0,7),i.fill();let o=new Le(n);return o.colorSpace=ue,o.wrapS=o.wrapT=Ye,o.repeat.set(s,t),o.anisotropy=4,o}function Gc(s,t,e){let n=document.createElement("canvas");n.width=256,n.height=256;let i=n.getContext("2d"),r=Os(s&65535);i.fillStyle="#7a5a4a",i.fillRect(0,0,256,256);let a=16,o=52,l={r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255};for(let h=0;h<256/a;h++)for(let d=-1;d<6;d++){let u=d*o+(h%2?o/2:0),p=.82+r()*.3;i.fillStyle=`rgb(${l.r*255*p|0},${l.g*255*p|0},${l.b*255*p|0})`,i.fillRect(u+1,h*a+1,o-2,a-2)}let c=new Le(n);return c.colorSpace=ue,c.wrapS=c.wrapT=Ye,c.repeat.set(t,e),c.anisotropy=4,c}function _y(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256),i=Os(31);for(let a=0;a<256*256;a++){let o=236+(i()*16-8);n.data[a*4]=o,n.data[a*4+1]=o-5,n.data[a*4+2]=o-20,n.data[a*4+3]=255}e.putImageData(n,0,0);for(let a=0;a<40;a++)e.fillStyle=`rgba(${i()<.5?"255,250,235":"200,190,165"},.12)`,e.beginPath(),e.arc(i()*256,i()*256,6+i()*22,0,7),e.fill();let r=new Le(t);return r.colorSpace=ue,r.wrapS=r.wrapT=Ye,r.anisotropy=4,r}function yy(){let s=document.createElement("canvas");s.width=256,s.height=256;let t=s.getContext("2d"),e=Os(77);for(let i=0;i<256;i+=16){let r=66+e()*8;t.fillStyle=`hsl(${40+e()*15},${5+e()*5}%,${r}%)`,t.fillRect(0,i,256,16);for(let a=0;a<6;a++)t.fillStyle=`rgba(90,85,75,${.08+e()*.1})`,t.fillRect(0,i+2+e()*12,256,1);for(let a=0;a<2;a++)t.fillStyle="rgba(110,95,75,.35)",t.beginPath(),t.ellipse(e()*256,i+8,3,2,0,0,7),t.fill();t.fillStyle="rgba(60,58,52,.7)",t.fillRect(0,i+14,256,2)}let n=new Le(s);return n.colorSpace=ue,n.wrapS=n.wrapT=Ye,n.anisotropy=4,n}function tt(s,t,e,n,i,r,a,o,l=!0){let c=new at(new _e(s,t,e),a);return c.position.set(n,i,r),c.castShadow=l,c.receiveShadow=!0,o.add(c),c}function Wi(s,t,e,n,i,r,a,o=0,l=.25){return t===n?tt(Math.abs(e-s)+l,i,l,(s+e)/2,o+i/2,t,r,a):tt(l,i,Math.abs(n-t)+l,s,o+i/2,(t+n)/2,r,a)}var Wc={woonkamer:{f:0,x:0,z:0,w:4.92,d:4.27},entree:{f:0,x:4.92,z:0,w:.96,d:2.43},keuken:{f:0,x:3.68,z:4.27,w:2.2,d:4.23},badkamer:{f:0,x:3.68,z:8.5,w:2.2,d:1.1},berging:{f:0,x:1.555,z:7.6,w:2,d:2},kantoor:{f:1,x:0,z:0,w:2.31,d:4.27},overloop:{f:1,x:2.39,z:3.18,w:1.15,d:1.07},slaapkamer:{f:1,x:2.39,z:0,w:3.45,d:3.12}};function Cu(){let s=new he,t=new he;t.position.set(2.94,0,-4.8),t.scale.x=-1,s.add(t);let e=4.27,n=3.2,i=6.6,r={brick:mt(16777215,{map:Gc(10113590,3,2.2)}),brick2:mt(16777215,{map:Gc(8799533,2,2.2)}),render:mt(16777215,{map:_y(),roughness:.95}),yellow:mt(15917736,{roughness:.7}),roof:mt(16777215,{roughness:.92}),frame:mt(16053231),pave:mt(7168601),road:mt(2829617,{roughness:.95}),tilesG:mt(4540492,{roughness:.95}),wood:mt(8017464),slab:mt(3814704),tile:mt(16777215,{roughness:.9}),panel:new Wt({color:460810,roughness:.22,metalness:.45,emissive:1845824,emissiveIntensity:0})},a={root:s,H:t,rooms:{},wins:{},panels:[],mat:r,neighbour:null,lamps:{},trees:[]},o=new he;t.add(o),tt(9.3,.06,2.6,2.87,.03,-1.5,r.pave,o,!1);{tt(9.3,.08,.9,2.87,.04,-3.3,mt(5204792,{roughness:1}),o,!1),tt(9.3,.12,.08,2.87,.06,-2.84,mt(9276036,{roughness:.9}),o,!1);let H=[6126142,4876852,7309893,5599813].map(y=>mt(y,{roughness:1})),F=[15913323,15044528,16777215,11902184].map(y=>mt(y,{roughness:.8})),M=y=>{let P=Math.sin(y*91.7)*43758.5;return P-Math.floor(P)};for(let y=0;y<22;y++){let P=-1.55+y*.41+(M(y)-.5)*.2,k=-3.3+(M(y+40)-.5)*.45,z=.09+M(y+7)*.1,W=new at(new Je(z,10,7),H[y%4]);if(W.position.set(P,.08+z*.6,k),W.scale.y=.8,W.castShadow=!0,o.add(W),y%3!==1)for(let et=0;et<3;et++){let Q=new at(new Je(.025,6,4),F[(y+et)%4]),nt=M(y*3+et)*6.28;Q.position.set(P+Math.cos(nt)*z*.6,.08+z*1.15,k+Math.sin(nt)*z*.6),o.add(Q)}}}Hc(-1.3,0,0,4.27,o),Hc(-1.3,4.27,3.68,9.6,o);let l=Eu(9.7,1.9,-1.42,4.75,o);{let H=mt(3103290);tt(1.2,1.85,.07,-.68,.95,-.05,H,o);let F=mt(13619924,{metalness:.7,roughness:.3});for(let M of[-.1,0])tt(.05,.2,.02,-.22,1.05,M,F,o,!1),tt(.03,.03,.14,-.22,1.1,M+(M<0?-.06:.06),F,o,!1),tt(.14,.03,.03,-.28,1.1,M+(M<0?-.12:.12),F,o,!1)}Au(0,9.63,2.6,1.9,o),Ru(o,a.trees);{let H=mt(9077108,{roughness:1}),F=mt(7300956,{roughness:1}),M=1.9,y=5.35;for(let k=0;k<5;k++)tt(.135,.05,1.8,M-.3+k*.15,.75,y,k%2?F:H,o);for(let k of[-.6,.6])tt(.27,.05,1.8,M+k,.45,y,H,o),tt(.02,.051,1.8,M+k,.45,y,F,o,!1);for(let k of[-.6,.6]){tt(1.5,.07,.08,M,.4,y+k,F,o);for(let z of[-1,1]){let W=tt(.08,.86,.06,M+z*.33,.38,y+k,F,o);W.rotation.z=z*.52}}let P=new at(new Je(.1,14,10),mt(15238698,{roughness:.6}));P.scale.set(.85,.8,1.2),P.position.set(M-.05,.855,y-.2),P.castShadow=!0,o.add(P)}{let H=mt(2500908,{roughness:.6});[[8.06,14178346],[8.67,2961460],[9.28,5212750]].forEach(([F,M],y)=>{if(tt(.68,.98,.58,1.19,.49,F,H,o),tt(.74,.07,.61,1.2,1,F,mt(M,{roughness:.55}),o),tt(.05,.05,.5,1.5,.93,F,H,o,!1),y===2&&tt(.005,.07,.16,.847,.72,F,mt(13120046),o,!1),y===1){let P=document.createElement("canvas");P.width=P.height=64;let k=P.getContext("2d");k.translate(64,0),k.scale(-1,1),k.fillStyle="#fff",k.font="bold 50px sans-serif",k.textAlign="center",k.textBaseline="middle",k.fillText("2",32,34);let z=new Le(P),W=new at(new ze(.16,.16),new Ge({map:z,transparent:!0}));W.rotation.set(-Math.PI/2,0,-Math.PI/2),W.position.set(1.03,1.04,F),o.add(W)}})}let c=(H,F,M)=>{let y=mt(1579291,{metalness:.4,roughness:.5}),P=new he;P.position.set(H,0,F),P.rotation.y=M,o.add(P);for(let k of[-.52,.52]){let z=new at(new Bi(.33,.025,6,24),y);z.position.set(0,.35,k),z.rotation.y=Math.PI/2,P.add(z)}tt(.03,.04,.9,0,.62,0,y,P),tt(.03,.5,.03,0,.55,-.2,y,P),tt(.05,.04,.25,0,.84,-.22,y,P),tt(.4,.03,.03,0,.92,.48,y,P);for(let k of[-.52,.52]){let z=new at(new Bi(.37,.015,4,16,Math.PI*.8),y);z.position.set(0,.35,k),z.rotation.set(0,Math.PI/2,Math.PI*.1),P.add(z)}};c(-.95,8.2,0),c(-.6,8.05,0);{let H=mt(5209397,{roughness:.9,side:Ce}),F=mt(4155947,{roughness:.9,side:Ce});for(let M=0;M<16;M++){let y=M/16*Math.PI*2+M%3*.2,P=.55+M%4*.12,k=new at(new ze(.16,P),M%2?H:F);k.geometry.translate(0,P/2,0);let z=new he;z.position.set(1.15,.05,7.3),z.rotation.y=y,k.rotation.x=.75+M%3*.15,z.add(k),o.add(z)}}{[[-1,6.6,.22,mt(2772874)],[-.95,7.05,.16,mt(10510910)],[-1.05,6.2,.14,mt(14209736)]].forEach(([M,y,P,k])=>{let z=new at(new Oe(P,P*.8,P*1.4,14),k);z.position.set(M,P*.7,y),z.castShadow=!0,o.add(z)});let F=new at(new Je(.5,10,8),mt(10836012,{roughness:1}));F.position.set(-.85,1,7),F.scale.set(.8,1.2,.8),F.castShadow=!0,o.add(F)}let h=new Wt({color:16773840,emissive:16761707,emissiveIntensity:0});{let H=[-.05,2.5,4.4],F=[[3.4,2.3,7.55],[1.52,2.3,7.56]];for(let M of F){let y=new I(...H),P=new I(...M),k=new Is(y,y.clone().lerp(P,.5).add(new I(0,-.3,0)),P);o.add(new at(new Jn(k,16,.008,4,!1),mt(1118481)));for(let z=1;z<6;z++){let W=k.getPoint(z/6),et=new at(new Je(.045,8,6),h);et.position.copy(W).add(new I(0,-.06,0)),o.add(et)}}}let d=new fn(16761707,0,7,1.6);d.position.set(1.6,2,6.7),t.add(d),a.lamps.tuin={mat:h,light:d,base:5};let u=new Wt({color:9147546,roughness:.2,metalness:.2,emissive:16761707,emissiveIntensity:0});{let y=mt(1447962,{roughness:.45,metalness:.5});tt(.13,.17,.13,4.53,1.98,-.32,u,t,!1);for(let z of[-.07,.07])for(let W of[-.07,.07])tt(.015,.19,.015,4.53+z,1.98,-.32+W,y,t,!1);tt(.16,.03,.16,4.53,1.98-.1,-.32,y,t,!1);let P=new at(new yr(.13,.09,4),y);P.rotation.y=Math.PI/4,P.position.set(4.53,1.98+.14,-.32),P.castShadow=!0,t.add(P),tt(.03,.03,.03,4.53,1.98+.2,-.32,y,t,!1);let k=new at(new Bi(.1,.012,6,18,Math.PI*1.3),y);k.rotation.y=Math.PI/2,k.rotation.x=.2,k.position.set(4.53,1.98+.2,-.32+.09),t.add(k),tt(.05,.12,.03,4.53,1.98+.12,-.14,y,t,!1)}let p=new fn(16761707,0,5,1.6);p.position.set(4.6,1.9,-.9),t.add(p),a.lamps.voordeur={mat:u,light:p,base:4};{let F=document.createElement("canvas");F.width=256,F.height=Math.round(256*1.2);let M=F.getContext("2d"),y=F.height;M.translate(256,0),M.scale(-1,1),M.fillStyle="#2b2f5c",M.fillRect(0,0,256,y),M.fillStyle="#e9b93a",M.fillRect(8,8,240,y-16);let P=42;M.fillStyle="#d98a2b";for(let Q=0;Q<8;Q++){let nt=(Q+.5)/8;for(let[vt,J]of[[8+nt*240,8+P/2],[8+nt*240,y-8-P/2],[8+P/2,8+nt*(y-16)],[248-P/2,8+nt*(y-16)]])M.beginPath(),M.arc(vt,J,7,0,7),M.fill()}M.fillStyle="#2f4fa8";for(let Q=0;Q<8;Q++){let nt=Q/8;for(let[vt,J]of[[8+nt*240,8+P/2],[8+nt*240,y-8-P/2],[8+P/2,8+nt*(y-16)],[248-P/2,8+nt*(y-16)]])M.beginPath(),M.arc(vt,J,5,0,7),M.fill()}M.fillStyle="#4caf6a";for(let[Q,nt]of[[8+P/2,8+P/2],[248-P/2,8+P/2],[8+P/2,y-8-P/2],[248-P/2,y-8-P/2]])M.beginPath(),M.arc(Q,nt,10,0,7),M.fill();M.fillStyle="#2b2f5c",M.fillRect(8+P,8+P,240-2*P,y-16-2*P),M.fillStyle="#fbfaf5",M.fillRect(12+P,12+P,232-2*P,y-24-2*P),M.font='bold italic 150px Georgia, "Times New Roman", serif',M.textAlign="center",M.textBaseline="middle",M.lineWidth=6,M.strokeStyle="#6f86c9",M.strokeText("2",256/2,y/2+6),M.fillStyle="#1c2552",M.fillText("2",256/2,y/2+6);let k=new Le(F);k.colorSpace=ue,k.anisotropy=4;let z=mt(15317306,{roughness:.3}),W=new Wt({map:k,roughness:.22,metalness:.05});tt(.15,.18,.015,4.8,1.68,-.133,z,t);let et=new at(new ze(.15,.18),W);et.rotation.y=Math.PI,et.position.set(4.8,1.68,-.1415),t.add(et)}{let H=mt(1316118,{roughness:.4,metalness:.3}),F=new at(new Oe(.065,.065,.05,24),H);F.rotation.x=Math.PI/2,F.position.set(4.63,1.28,-.15),F.castShadow=!0,t.add(F),tt(.03,.05,.004,4.63,1.28,-.177,mt(7041141,{metalness:.6,roughness:.3}),t,!1),tt(.055,.1,.03,5.86,1.45,-.225,H,t,!1),tt(.02,.02,.004,5.86,1.43,-.242,mt(10133670),t,!1)}let f=new he;t.add(f),tt(5.88,.12,4.27,2.94,0,2.13,r.slab,f,!1),tt(2.2,.12,5.33,4.78,0,6.93,r.slab,f,!1),Wi(0,0,5.88,0,n,r.brick,f);let x=Wi(.125,e,3.68,e,n,r.render,f,0,.27);tt(3.805,.4,.29,1.9025,.2,e,mt(3882304,{roughness:.9}),f);let m=Wi(0,0,0,e,n,r.brick,f);Wi(5.88,0,5.88,e,n,r.brick2,f);let g=Wi(3.68,e,3.68,9.6,2.5,r.render,f);Wi(5.88,e,5.88,9.6,3.2,r.brick2,f);let b=Wi(3.68,9.6,5.63,9.6,2.5,r.render,f),v=tt(2.7,.12,5.6,4.7,2.88,6.93,r.tile,f);v.rotation.z=.29;let _=tt(.13,.12,5.6,3.42,2.5,6.93,mt(14080214,{roughness:.5}),f,!1),T=[];{let H=Math.tan(.29),F=z=>2.817+(z-4.7)*H-.01,M=z=>2.943+(z-4.7)*H,y=(z,W,et)=>{let Q=new at(new _i(new un(z.map(([nt,vt])=>new st(nt,vt))),{depth:et,bevelEnabled:!1}),r.render);Q.position.z=W-et/2,Q.castShadow=Q.receiveShadow=!0,f.add(Q),T.push(Q)},P=3.68+(2.5-F(3.68))/H;y([[P,2.5],[5.755,2.5],[5.755,F(5.755)]],9.6,.25);let k=4.7+(n-2.943)/H;y([[3.805,M(3.805)-.02],[k,n],[3.805,n]],e,.27)}{let H=yy(),F=(ee,Re)=>{let jt=H.clone();return jt.needsUpdate=!0,jt.repeat.set(ee/1.2,Re/1.2),mt(16777215,{map:jt,roughness:1})},M=1.555,y=3.555,P=7.6,k=9.6,z=2.3,W=(M+y)/2,et=(P+k)/2,Q=tt(y-M,z,k-P,W,z/2,et,F(2,z),f),nt=mt(9209725,{roughness:1});tt(.06,z,.06,M,z/2,P,nt,f,!1);let vt=.08;tt(y-M+2*vt,.16,k-P+2*vt,W,z+.08,et,F(2.2,.16),f),tt(y-M+2*vt+.02,.03,k-P+2*vt+.02,W,z+.175,et,mt(1710877,{roughness:.85}),f),tt(y-M+2*vt+.04,.025,.04,W,z+.18,P-vt-.01,mt(12172994,{metalness:.5,roughness:.4}),f,!1),tt(.04,.025,k-P+2*vt+.04,M-vt-.01,z+.18,et,mt(12172994,{metalness:.5,roughness:.4}),f,!1);let J=mt(1447704,{roughness:.6});tt(.8,2,.05,3.05,1,P-.02,mt(1315860),f,!1),tt(.04,.12,.04,2.73,1,P-.06,mt(10133154,{metalness:.7}),f,!1);let lt=mt(11901554,{roughness:1}),Lt=2.05,zt=1.6,Et=P-.03,Zt=new at(new Bi(.16,.025,6,24),lt);Zt.position.set(Lt,zt,Et),f.add(Zt);let $t=new at(new $a(.14,24),mt(10466240,{metalness:.8,roughness:.1}));$t.position.set(Lt,zt,Et-.005),$t.rotation.y=Math.PI,f.add($t);for(let ee=0;ee<28;ee++){let Re=ee/28*Math.PI*2,jt=ee%2?.14:.2,en=tt(.012,jt,.012,Lt+Math.cos(Re)*(.18+jt/2),zt+Math.sin(Re)*(.18+jt/2),Et,lt,f,!1);en.rotation.z=Re-Math.PI/2}let te=8.67,O=1.52,yt=1.05,K=.62,it=M-.03;tt(.02,K,yt,M-.005,O,te,mt(3883336,{roughness:.2,metalness:.3}),f,!1),tt(.06,.06,yt+.12,it,O+K/2+.03,te,J,f,!1),tt(.06,.06,yt+.12,it,O-K/2-.03,te,J,f,!1),tt(.06,K,.06,it,O,te-yt/2-.03,J,f,!1),tt(.06,K,.06,it,O,te+yt/2+.03,J,f,!1);for(let ee=1;ee<6;ee++)tt(.03,K,.02,it,O,te-yt/2+ee*yt/6,J,f,!1);tt(.03,.02,yt,it,O,te,J,f,!1);let Mt=mt(9069638,{roughness:1});for(let ee of[-.25,.25])tt(.16,.14,.46,M-.11,O-K/2-.02,te+ee,Mt,f);let wt=mt(11120048,{roughness:.5});tt(.14,.14,.2,M-.08,2.18,7.7,wt,f);let Ht=new at(new Oe(.04,.04,2.1,10),wt);Ht.position.set(M-.08,1.05,7.7),Ht.castShadow=!0,f.add(Ht),a.shed=Q}r.brickGable=mt(16777215,{map:Gc(10113590,3/6.13,2.2/n)});let A=new un([[0,n],[5.88,n],[2.94,i]].map(H=>new st(H[0],H[1]))),C=[];for(let H of[-.125,e-.135]){let F=H>0,M=new at(new _i(A,{depth:F?.27:.25,bevelEnabled:!1}),F?r.render:r.brickGable);M.position.z=H,M.castShadow=M.receiveShadow=!0,f.add(M),C.push(M)}let L=Math.atan2(i-n+.25,2.94+.35),S=Math.hypot(i-n+.25,3.29),w=e+.7;r.roof.map=$c(S,w/.9),r.tile.map=$c(2.7,5.6/.9);function E(H,F,M=r.roof){let y=new he;y.position.set(H?(2.94-.35)/2:(2.94+6.23)/2,(n-.25+i)/2+.05,e/2),y.rotation.z=H?L:-L,tt(S,.14,w,0,0,0,M,y);for(let P of[-w/2,w/2])tt(S,.32,.07,0,-.08,P,r.yellow,y);return F.add(y),y}let U=E(!0,f),N=E(!1,f),B=[];{let H=mt(1908256,{roughness:.7}),F=e/2+.24;for(let M of[U,N]){tt(S-.1,.02,.2,.05,-.08,F,r.yellow,M,!1);for(let y of[-.32,-.08,.16,.38])tt(.13,.16,.24,y*S,-.17,F,H,M)}}{let H=mt(9278102,{metalness:.35,roughness:.5}),F=mt(14474973,{roughness:.45});B.push(tt(.2,.16,w,-.42,2.92,e/2,H,f)),B.push(tt(.3,.24,.26,-.4,2.8,e+.18,H,f));let M=new xi([[-.4,2.68,e+.2],[-.4,2.45,e+.22],[-.1,2.25,e+.22],[.25,2.05,e+.22],[.27,1.7,e+.22],[.27,.05,e+.22]].map(z=>new I(...z))),y=new at(new Jn(M,40,.045,10,!1),F);y.castShadow=!0,f.add(y),B.push(y);for(let z of[.6,1.4,2])B.push(tt(.12,.03,.09,.27,z,e+.18,mt(7041141),f,!1));let P=mt(6968384,{roughness:1}),k=Os(91);for(let z=0;z<11;z++){let W=[],et=.27+(k()-.5)*.3,Q=.05,nt=e+.2,vt=1.2+k()*2;for(;Q<vt;)W.push(new I(et,Q,nt)),Q+=.15+k()*.15,et+=(k()-.5)*.45,et=Math.max(-.05,Math.min(1.4,et)),nt=e+.16+k()*.08;for(let lt=0;lt<4;lt++)et+=(k()-.5)*.5,Q+=(k()-.6)*.3,W.push(new I(et,Q,e+.16+k()*.1));let J=new at(new Jn(new xi(W),W.length*4,.004+k()*.006,4,!1),P);f.add(J),B.push(J)}}let X=mt(16777215,{map:$c(1,w/.42),roughness:.92});(H=>{let F=new at(new Oe(.13,.13,w,10,1,!1,0,Math.PI),X);F.rotation.x=Math.PI/2,F.rotation.y=Math.PI/2,F.position.set(2.94,i+.12,e/2),F.castShadow=!0,H.add(F)})(f);let ot=mt(12112096,{roughness:.06,metalness:.35}),j=mt(3817028,{roughness:.55,metalness:.3}),gt=(H,F,M)=>{tt(.78-2*.07,.04,.5-2*.07,H,.11,F,ot,M,!1),tt(.78,.08,.07,H,.12,F-.5/2+.07/2,j,M),tt(.78,.08,.07,H,.12,F+.5/2-.07/2,j,M),tt(.07,.08,.5-2*.07,H-.78/2+.07/2,.12,F,j,M),tt(.07,.1,.5-2*.07,H+.78/2-.07/2,.12,F,j,M)};gt(.2,-1.5,U),gt(-.1,.27,N),tt(.1,1.3,.08,2.94,5.75,-.36,r.yellow,f),tt(1.7,.1,.08,2.94,5.35,-.36,r.yellow,f);let _t=new he;f.add(_t);{let H=mt(1842464,{roughness:.45,metalness:.45}),F=2.53,M=.4,y=6.28,P=(W,et,Q,nt,vt=H)=>{let J=new at(new Oe(W,et,Q,20),vt);return J.position.set(F,nt,M),J.castShadow=!0,_t.add(J),J};P(.095,.095,.75,y+.175),P(.1,.22,.4,y),P(.135,.135,.05,y+.3),P(.105,.105,.07,y+.53);for(let W of[0,2.1,4.2]){let et=new at(new Oe(.008,.008,.1,4),H);et.position.set(F+Math.cos(W)*.09,y+.61,M+Math.sin(W)*.09),_t.add(et)}let k=new at(new yr(.2,.1,20),H);k.position.set(F,y+.7,M),k.castShadow=!0,_t.add(k);let z=new Pe;z.position.set(F,y+.62,M),_t.add(z),a.chimneyTop=z,tt(.75,.02,.62,(F-1.295)/Math.cos(L)-.02,.08,M-e/2,mt(8225415,{roughness:.6,metalness:.3}),U,!1)}let Tt=tt(1.3,1.35,1.47,.85,3.95,2.4,r.render,f),Bt=tt(1.5,.12,1.7,.8,4.68,2.4,mt(2895668),f),Jt=mt(1447706,{roughness:.4,metalness:.5});for(let H=0;H<4;H++){let F=(H-1.5)*1.15;tt(1.72,.05,1.11,-1.55,.11,F,Jt,N),a.panels.push(tt(1.66,.052,1.05,-1.55,.112,F,r.panel,N,!1))}{let H=(y,P,k)=>new I(y,P,k);N.updateMatrix();let F=(y,P)=>H(y,.13,P).applyMatrix4(N.matrix),M=e-.25;a.flows={solar:[F(-.6,-2.25),F(-.6,M-e/2),F(S/2-.12,M-e/2),H(6.08,n-.45,M),H(6.08,.55,M),H(5.8,.55,M)],grid:[H(4.65,.08,-3),H(4.65,.08,-.42),H(4.65,.5,-.22),H(4.65,.5,.02)],solarLabel:H(6.1,1.9,M),gridLabel:H(4.65,.35,-1.4)}}let G=new he;t.add(G);let ct=[],Rt=[],ht=(H,F,M,y,P,k,z)=>{let W=new Wt({color:1844786,roughness:.2,metalness:.3,emissive:16757596,emissiveIntensity:0}),et=z==="z"?[P+.14,k+.14,.05]:[.05,k+.14,P+.14],Q=z==="z"?[P,k,.07]:[.07,k,P],nt=tt(...et,F,M,y,z==="z"?r.yellow:r.frame,G,!1),vt=tt(...Q,F,M,y,W,G,!1);(a.wins[H]=a.wins[H]||[]).push(W);let J={room:H,m:W,gl:vt,fr:nt};return Rt.push(J),J},Pt=mt(14263610);ht("woonkamer",1.43,1.6,-.14,1.13,1.55,"z"),ht("woonkamer",3.17,1.6,-.14,.96,1.55,"z");for(let H of[.95,1.43,1.9,2.75,3.17,3.6])tt(.16,.3,.04,H,2.62,-.15,Pt,G,!1);ht("entree",5.42,2.47,-.14,.8,.36,"z");{let M=mt(1784370,{roughness:.45}),y=-.15-.035;tt(.8,2.15,.07,5.42,1.075,-.15,M,G,!1),tt(.58,.62,.02,5.42,1.73,y-.002,mt(14673384,{roughness:.6,metalness:.05}),G,!1);for(let[z,W,et,Q]of[[.66,.05,0,2.065],[.66,.05,0,1.395],[.05,.72,-.31,1.73],[.05,.72,.31,1.73],[.5,.04,0,.98],[.5,.04,0,.5],[.04,.5,-.23,.74],[.04,.5,.23,.74]])tt(z,W,.025,5.42+et,Q,y-.01,M,G,!1);tt(.3,.32,.03,5.42,.74,y-.008,M,G,!1);let P=mt(14014682,{metalness:.85,roughness:.25});tt(.34,.07,.015,5.42,1.3,y-.008,P,G,!1),tt(.28,.02,.01,5.42,1.3,y-.017,mt(10133154,{metalness:.8,roughness:.3}),G,!1);let k=new at(new Je(.035,14,10),P);k.position.set(5.42-.3,1.3,y-.05),G.add(k),tt(.025,.03,.035,5.42-.3,1.3,y-.02,P,G,!1),tt(.02,.06,.01,5.42-.33,1.15,y-.005,P,G,!1),tt(.11,2.75,.09,5.42-.46,1.375,-.165,r.yellow,G,!1),tt(.06,2.75,.09,5.42+.43,1.375,-.165,r.yellow,G,!1),tt(.975,.08,.09,5.42-.0275,2.2,-.165,r.yellow,G,!1),tt(.975,.1,.09,5.42-.0275,2.75,-.165,r.yellow,G,!1),tt(1.15,.14,.38,5.42,.07,-.32,mt(9407352,{roughness:1}),G)}let Ot=(H,F,M,y)=>{let P=M*.9;for(let k=0;k<y;k++){let z=(k-(y-1)/2)/(y-1)*.95*Math.asin(M/2/P)*2,W=tt(.1,.24,.04,H+Math.sin(z)*P,F+Math.cos(z)*P-P,-.14,Pt,G,!1);W.rotation.z=-z}};Ot(5.42,2.98,1.1,5),Ot(2.94,4.82,.75,3);for(let[H,F]of[[1.43,1.13],[3.17,.96]])tt(F+.24,.06,.13,H,.8,-.19,mt(2500650,{roughness:.6}),G);tt(.8,.05,.1,2.94,3.4,-.18,mt(2500650,{roughness:.6}),G);{let H=new he;t.add(H);let F=mt(10262672,{roughness:.95});tt(4.55,.1,.06,2.45,.1,-.68,F,H),tt(.06,.1,.55,.2,.1,-.41,F,H),tt(.06,.1,.55,4.7,.1,-.41,F,H),tt(4.44,.06,.5,2.45,.08,-.4,mt(4010023,{roughness:1}),H,!1);let M=[7307364,6452566,8096368].map(z=>mt(z,{roughness:1})),y=mt(10190800,{roughness:.8}),P=mt(6969928,{roughness:1}),k=z=>{let W=Math.sin(z*57.3)*9731.7;return W-Math.floor(W)};for(let z=0;z<12;z++){let W=.45+z*.36+(k(z)-.5)*.12,et=-.4+(k(z+9)-.5)*.14,Q=.12+k(z+3)*.07,nt=new at(new Je(Q,9,7),z%6===4?P:M[z%3]);if(nt.position.set(W,.11+Q*.55,et),nt.scale.y=.75,nt.castShadow=!0,H.add(nt),z%6!==4)for(let vt=0;vt<9;vt++){let J=k(z*11+vt)*6.28,lt=.25+k(z*7+vt)*.5,Lt=new at(new Oe(.012,.016,.09,5),y);Lt.position.set(W+Math.cos(J)*Q*lt,.11+Q*.95+.03,et+Math.sin(J)*Q*lt),Lt.rotation.set(Math.sin(J)*.3,0,Math.cos(J)*.3),H.add(Lt)}}}ht("slaapkamer",2.94,4,-.14,.6,1.15,"z"),ht("overloop",3.2,3.95,e+.14,.5,.9,"z");let Ut=1.9;ht("woonkamer",Ut,1.55,e+.14,1.5,1.4,"z");let Qt=(()=>{let H=document.createElement("canvas");H.width=128,H.height=256;let F=H.getContext("2d"),M=Os(5);for(let P=0;P<256;P+=4){let k=48+M()*14;F.fillStyle=`hsl(${32+M()*6},${48+M()*12}%,${k}%)`,F.fillRect(0,P,128,3),F.fillStyle="rgba(60,35,15,.55)",F.fillRect(0,P+3,128,1)}F.fillStyle="rgba(70,45,20,.35)";for(let P of[30,98])F.fillRect(P,0,2,256);let y=new Le(H);return y.colorSpace=ue,y.wrapS=y.wrapT=Ye,y})(),rt=(H,F,M,y,P,k,z)=>{let W=F-M/2,et=M*.34,Q=M*.14,nt=M-et-Q,vt=W+Q+nt/2;z.fr.visible=!1;let J=y+k*.03;tt(P+.14,.07,.06,H,F+M/2+.035,J,r.yellow,G,!1),tt(P+.14,.07,.06,H,F-M/2-.035,J,r.yellow,G,!1),tt(.07,M,.06,H-P/2-.035,F,J,r.yellow,G,!1),tt(.07,M,.06,H+P/2+.035,F,J,r.yellow,G,!1),z.gl.position.z=y+k*.004,z.gl.scale.z=.1;let lt=Qt.clone();lt.needsUpdate=!0,lt.repeat.set(1,nt/.5);let Lt=new Wt({map:lt,roughness:.95,emissive:16757596,emissiveMap:lt,emissiveIntensity:0});a.wins[z.room].push(Lt);let zt=tt(P,nt,.012,H,vt,y+k*.016,Lt,G,!1),Et=tt(P,.04,.02,H,vt+nt/2,y+k*.02,mt(9069622),G,!1),Zt=tt(P,.03,.02,H,vt-nt/2,y+k*.02,mt(9069622),G,!1);(a.blinds=a.blinds||[]).push({pane:zt,rt:Et,rb:Zt,t:lt,y0:W,h:M,top:et,bot:Q,bh0:nt}),tt(P,M,.01,H,F,y+k*.05,new Wt({color:11125462,transparent:!0,opacity:.18,roughness:.05,metalness:.3,depthWrite:!1}),G,!1)};a.setBlinds=H=>{for(let F of a.blinds||[]){let M=F.top*(1-H)+.02*H,y=F.bot*(1-H)+.02*H,P=F.h-M-y,k=F.y0+y+P/2;F.pane.scale.y=P/F.bh0,F.pane.position.y=k,F.t.repeat.y=P/.5,F.rt.position.y=k+P/2,F.rb.position.y=k-P/2}};let ft=Rt.filter(H=>H.room==="woonkamer");rt(1.43,1.6,1.55,-.125,1.13,-1,ft[0]),rt(3.17,1.6,1.55,-.125,.96,-1,ft[1]),rt(Ut,1.55,1.4,e+.135,1.5,1,ft[2]);let D=ht("keuken",3.53,1.08,5,.8,2.05,"x"),It=ht("keuken",3.53,1.6,6.72,.95,1,"x");{let H=mt(2044720,{roughness:.5}),F=mt(2303014,{roughness:.6}),M=(et,Q,nt,vt,J,lt=.05)=>{tt(nt,lt,.03,et,Q+vt/2-lt/2,J,H,G,!1),tt(nt,lt,.03,et,Q-vt/2+lt/2,J,H,G,!1),tt(lt,vt,.03,et-nt/2+lt/2,Q,J,H,G,!1),tt(lt,vt,.03,et+nt/2-lt/2,Q,J,H,G,!1)},y=(et,Q,nt,vt,J,lt=.05)=>{tt(.03,lt,nt,J,Q+vt/2-lt/2,et,H,G,!1),tt(.03,lt,nt,J,Q-vt/2+lt/2,et,H,G,!1),tt(.03,vt,lt,J,Q,et-nt/2+lt/2,H,G,!1),tt(.03,vt,lt,J,Q,et+nt/2-lt/2,H,G,!1)},P=e+.205;M(Ut,1.55,1.5,1.4,P,.06),tt(.05,1.4,.03,Ut+.37,1.55,P,H,G,!1),tt(.38,.05,.03,Ut+.56,1.95,P,H,G,!1),M(Ut+.56,1.55,.32,1.28,P+.01,.035),tt(1.74,.06,.16,Ut,.8,e+.21,F,G),M(3.2,3.95,.5,.9,e+.19,.045),tt(.66,.05,.12,3.2,3.45,e+.2,F,G),D.fr.material=r.yellow,It.fr.material=r.yellow;let k=3.475;y(6.72,1.6,.95,1,k),tt(.03,1,.05,k,1.6,6.72,H,G,!1),tt(.1,.05,1.17,3.46,1.06,6.72,F,G),y(5,1.08,.8,2.05,k,.08),tt(.03,.82,.72,k,.47,5,H,G,!1);let z=mt(13619924,{metalness:.8,roughness:.3});tt(.02,.22,.04,k-.025,1.05,4.7,z,G,!1),tt(.07,.02,.02,k-.06,1.1,4.7,z,G,!1),tt(.07,.02,.14,k-.09,1.1,4.76,z,G,!1),tt(.03,.35,5.33,3.535,.175,6.94,F,G,!1);let W=mt(9069638,{roughness:1});for(let et of[1.4,1.78])tt(.14,.13,.5,3.47,et,5.88,W,G),tt(.02,.02,.02,3.53,et+.12,5.7,F,G,!1),tt(.02,.02,.02,3.53,et+.12,6.06,F,G,!1);B.forEach(et=>ct.push(et))}ht("kantoor",.18,3.95,2.4,1.1,.85,"x");let dt=xu(t,e),At=[m,g,v,_,...T,C[1],U,_t,Tt,Bt,...ct];G.children.forEach(H=>{let F=H.position;(F.z>e-.3||F.z>0&&F.x>3.4&&F.x<3.7||F.x<.4&&F.y>3)&&At.push(H)});let xt=[[x,1],[b,1],[l,.6]];xt.forEach(([H])=>{H.userData.h0=H.scale.y,H.userData.y0=H.position.y}),a.interior=dt,a.setInterior=H=>{At.forEach(M=>{M.visible=!H}),xt.forEach(([M,y])=>{let P=M.geometry.parameters.height;M.scale.y=H?y/P:1,M.position.y=H?y/2:M.userData.y0}),dt.group.visible=H;let F=l.userData.cap;F&&(F.position.y=(H?.6:1.9)+.03)};for(let[H,F]of Object.entries(Wc)){let M=new fn(16758887,0,6,1.8);M.position.set(F.x+F.w/2,(F.f?2.75:0)+1.6,F.z+F.d/2),t.add(M),a.rooms[H]={light:M,base:H==="berging"?3:5}}return a.panelTilt=L*180/Math.PI,a.panelAzimuth=270,a}var vi={x0:-4.55,x1:4.75,z0:-8.45,z1:10.4};function vy(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let i=0;i<64;i++){let r=Math.hypot(i-32+.5,n-32+.5)/32,a=r>=1?0:Math.pow(1-r,1.8),o=(n*64+i)*4;t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(a*255)}let e=new zi(t,64,64,Xe);return e.magFilter=e.minFilter=je,e.generateMipmaps=!1,e.needsUpdate=!0,e}var io=6.5,Pu=24,so=class{constructor(t,e){this.world=t,this.anchor=e,this.on=!1,this.g=new he,this.g.visible=!1,t.add(this.g);let n=vy();this.v=new I,this.P=[];for(let i=0;i<Pu;i++){let r=new wn({map:n,color:14473426,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),a=new kn(r);a.visible=!1,this.g.add(a),this.P.push({s:a,m:r,age:i/Pu*io,live:!1,dx:0,dz:0,sp:1})}}set(t){this.on=!!t}tick(t,e,n=0,i=250,r=!1,a=!1){let o=this.P.some(m=>m.live);if(!this.on&&!o){this.g.visible=!1;return}this.g.visible=!a;let l=this.anchor.getWorldPosition(this.v);this.world.worldToLocal(l);let c=(i+180)*Math.PI/180,h=Math.sin(c),d=-Math.cos(c),u=.8+.2*Math.sin(t/900),p=(.12+1.5*n)*u,f=.5*(1-.45*n),x=r?8159110:14473426;for(let m of this.P){if(m.age+=e,m.age>=io&&(m.age-=io,m.live=this.on,m.live&&(m.s.position.copy(l),m.dx=(Math.random()-.5)*.12,m.dz=(Math.random()-.5)*.12,m.sp=.8+Math.random()*.4)),m.s.visible=m.live,!m.live)continue;let g=m.age/io;m.s.position.x+=(h*p*g+m.dx)*e,m.s.position.z+=(d*p*g+m.dz)*e,m.s.position.y+=f*m.sp*(1-.5*g)*e;let b=.25+g*1.9;m.s.scale.set(b,b,1),m.m.opacity=.55*Math.pow(Math.sin(Math.PI*Math.min(1,g*1.15)),.8)*(r?.6:1),m.m.color.setHex(x)}}};var re=(s,t)=>s+Math.random()*(t-s);function by(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let i=0;i<64;i++){let r=Math.hypot(i-32+.5,n-32+.5)/32,a=r>=1?0:Math.pow(1-r,1.6),o=(n*64+i)*4;t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(a*255)}let e=new zi(t,64,64,Xe);return e.magFilter=e.minFilter=je,e.generateMipmaps=!1,e.needsUpdate=!0,e}var Cr=class{constructor(t,e,n){this.n=t,this.w=e/2;let i=new Me;this.pos=new Float32Array(t*8*3);let r=new(t*8>65535?Uint32Array:Uint16Array)(t*12);for(let a=0;a<t;a++)for(let o=0;o<2;o++){let l=a*8+o*4,c=a*12+o*6;r.set([l,l+1,l+2,l+2,l+1,l+3],c)}i.setAttribute("position",new Ae(this.pos,3)),i.setIndex(new Ae(r,1)),this.mesh=new at(i,n),this.mesh.frustumCulled=!1}update(t,e=this.n){let n=this.pos,i=this.w;for(let r=0;r<this.n;r++){let a=r*24;if(r>=e){n.fill(0,a,a+24);continue}let o=t[r*6],l=t[r*6+1],c=t[r*6+2],h=t[r*6+3],d=t[r*6+4],u=t[r*6+5],p=h-o,f=d-l,x=u-c,m=-x,g=0,b=p,v=Math.hypot(m,b);v<1e-6&&(m=1,b=0,v=1),m*=i/v,b*=i/v;let _=f*b-x*g,T=x*m-p*b,A=p*g-f*m;v=Math.hypot(_,T,A)||1,_*=i/v,T*=i/v,A*=i/v,n[a]=o+m,n[a+1]=l+g,n[a+2]=c+b,n[a+3]=o-m,n[a+4]=l-g,n[a+5]=c-b,n[a+6]=h+m,n[a+7]=d+g,n[a+8]=u+b,n[a+9]=h-m,n[a+10]=d-g,n[a+11]=u-b,n[a+12]=o+_,n[a+13]=l+T,n[a+14]=c+A,n[a+15]=o-_,n[a+16]=l-T,n[a+17]=c-A,n[a+18]=h+_,n[a+19]=d+T,n[a+20]=u+A,n[a+21]=h-_,n[a+22]=d-T,n[a+23]=u-A}this.mesh.geometry.attributes.position.needsUpdate=!0}},qc=(s,t={})=>new Ge({color:s,transparent:!0,opacity:0,depthWrite:!1,fog:!1,side:Ce,...t}),ro=class{constructor(t,e,n,i){this.scene=t,this.world=e,this.B=n,this.trees=i||[],this.s={rain:0,snow:0,hail:0,fog:0,wind:0,windDir:250,clouds:0,lightning:0},this.cur={rain:0,snow:0,hail:0,fog:0,wind:0,clouds:0},this.trees.forEach(u=>{u.bx=u.crown.position.x,u.bz=u.crown.position.z,u.ph=Math.random()*6});let r=1.2;this.box={x0:n.x0-r,x1:n.x1+r,z0:n.z0-r,z1:n.z1+r,y0:-.1,y1:9.2},this.N=1400,this.drops=new Float32Array(this.N*3),this.speed=new Float32Array(this.N);for(let u=0;u<this.N;u++)this._spawn(u,!0);this.rainPos=new Float32Array(this.N*6),this.rainMat=qc(12375807),this.rainR=new Cr(this.N,.022,this.rainMat),this.rain=this.rainR.mesh,this.rain.visible=!1,e.add(this.rain),this.M=46,this.streak=[],this.strPos=new Float32Array(this.M*6),this.strMat=qc(16777215),this.strR=new Cr(this.M,.022,this.strMat),this.streaks=this.strR.mesh,this.streaks.visible=!1,e.add(this.streaks);for(let u=0;u<this.M;u++)this.streak.push({u:re(-1,1),v:re(-1,1),y:re(.6,9),len:re(1.2,3.2),sp:re(.7,1.3)});let a=by();this.puffs=[];for(let u=0;u<16;u++){let p=new kn(new wn({map:a,color:14673388,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));p.userData={kind:"fog",x:re(this.box.x0,this.box.x1),z:re(this.box.z0,this.box.z1),y:re(.3,2.6),s:re(6,10),sp:re(.15,.4)},p.visible=!1,e.add(p),this.puffs.push(p)}for(let u=0;u<9;u++){let p=new kn(new wn({map:a,color:13226202,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));p.userData={kind:"cloud",x:re(this.box.x0-3,this.box.x1+3),z:re(this.box.z0-3,this.box.z1+3),y:re(10.5,12.5),s:re(7,11),sp:re(.3,.6)},p.renderOrder=5,p.visible=!1,e.add(p),this.puffs.push(p)}this.fogObj=new Da(10134445,0),this.flash=new fn(14214399,0,120,1.2),this.flash.position.set(0,16,0),e.add(this.flash),this.boltMat=qc(15922943,{toneMapped:!1}),this.boltR=new Cr(16,.07,this.boltMat),this.boltSeg=new Float32Array(16*6),this.bolt=this.boltR.mesh,this.bolt.visible=!1,e.add(this.bolt),this.nextFlash=0,this.flashT=-1e9;let o=220,l=new Float32Array(o*3),c=(n.x0+n.x1)/2,h=(n.z0+n.z1)/2;for(let u=0;u<o;u++){let p=re(0,Math.PI*2),f=re(13,17);l[u*3]=c+Math.sin(p)*f,l[u*3+1]=re(5,11),l[u*3+2]=h-Math.cos(p)*f}let d=new Me;d.setAttribute("position",new Ae(l,3)),this.starMat=new xr({color:16777215,size:.09,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}),this.stars=new Ua(d,this.starMat),this.stars.visible=!1,e.add(this.stars)}_strike(t){let e=this.box,n=re(e.x0-4,e.x1+4),i=re(e.z0-4,e.z0+2),r=[],a=n,o=i;for(let c=15;c>6;c-=re(.6,1.3))r.push(a,c,o),a+=re(-.6,.6),o+=re(-.4,.4);let l=Math.min(16,r.length/3-1);for(let c=0;c<l;c++)this.boltSeg.set(r.slice(c*3,c*3+6),c*6);this.boltR.update(this.boltSeg,l),this.flash.position.set(n,13,i),this.flashT=t}_spawn(t,e){let n=this.box,i=this.drops;i[t*3]=re(n.x0,n.x1),i[t*3+1]=e?re(n.y0,n.y1):n.y1+re(0,.6),i[t*3+2]=re(n.z0,n.z1),this.speed[t]=re(.85,1.15)}set(t){Object.assign(this.s,t)}get active(){let t=this.cur;return t.rain+t.snow+t.fog+t.wind+t.clouds>.01}tick(t,e,n){let i=this.s,r=this.cur,a=Math.min(1,e*.8);for(let _ of Object.keys(r))r[_]+=((i[_]||0)-r[_])*a;let o=this.box,l=(i.windDir+180)*Math.PI/180,c=Math.sin(l),h=-Math.cos(l),d=.75+.25*Math.sin(t/900)+.15*Math.sin(t/310),u=Math.max(r.rain,r.snow,r.hail),p=r.snow>Math.max(r.rain,r.hail),f=!p&&r.hail>r.rain;if(this.rain.visible=u>.02,this.rain.visible){let _=Math.floor(this.N*Math.min(1,u)*(f?.6:1)),T=p?2.2:f?20:15,A=(p?1.6:4)*r.wind*d,C=p?.08:f?.14:.45,L=this.rainPos,S=this.drops;this.rainMat.color.set(p||f?16777215:n?9413832:12375807),this.rainMat.opacity=(p?.85:f?.9:.4)*Math.min(1,u*1.5);for(let w=0;w<this.N;w++){if(w>=_){L.fill(0,w*6,w*6+6);continue}let E=this.speed[w];S[w*3+1]-=T*E*e,S[w*3]+=A*c*e,S[w*3+2]+=A*h*e,p&&(S[w*3]+=Math.sin(t/500+w)*.3*e),(S[w*3+1]<o.y0||S[w*3]<o.x0-2||S[w*3]>o.x1+2||S[w*3+2]<o.z0-2||S[w*3+2]>o.z1+2)&&this._spawn(w,!1);let U=S[w*3],N=S[w*3+1],B=S[w*3+2],X=C/T;L[w*6]=U,L[w*6+1]=N,L[w*6+2]=B,L[w*6+3]=U-A*c*X*1.5,L[w*6+4]=N+C,L[w*6+5]=B-A*h*X*1.5}this.rainR.update(this.rainPos,_)}i.lightning>0&&t>this.nextFlash&&(this._strike(t),this.nextFlash=t+re(3500,9e3));let x=t-this.flashT,m=x<420,g=m?x<80?1:x<140?.25:x<220?.9:Math.max(0,1-(x-220)/200):0;this.flash.intensity=g*900,this.bolt.visible=m&&x<260,this.boltMat.opacity=g;let b=n?Math.max(0,1-r.clouds*1.6)*(1-r.fog):0;if(this.stars.visible=b>.02,this.stars.visible&&(this.starMat.opacity=b*(.75+.25*Math.sin(t/700))),this.streaks.visible=r.wind>.05,this.streaks.visible){this.strMat.opacity=.32*Math.min(1,r.wind*1.4)*(n?.5:1);let _=14,T=(o.x0+o.x1)/2,A=(o.z0+o.z1)/2,C=this.strPos,L=-h,S=c;for(let w=0;w<this.M;w++){let E=this.streak[w];E.u+=e*E.sp*(.35+.9*r.wind)*d/1.2,E.u>1&&(E.u=-1,E.v=re(-1,1),E.y=re(.6,9));let U=T+c*E.u*_+L*E.v*_*.8,N=A+h*E.u*_+S*E.v*_*.8,B=E.y+Math.sin(t/400+w)*.15;C[w*6]=U,C[w*6+1]=B,C[w*6+2]=N,C[w*6+3]=U-c*E.len,C[w*6+4]=B,C[w*6+5]=N-h*E.len}this.strR.update(this.strPos)}let v=.04+.32*r.wind;for(let _ of this.trees){let T=Math.sin(t/(520-200*r.wind)+_.ph)*v*d;_.crown.position.x=_.bx+c*(v*.6+T),_.crown.position.z=_.bz+h*(v*.6+T)}for(let _ of this.puffs){let T=_.userData,A=T.kind==="cloud",C=A?r.clouds:r.fog;if(_.visible=C>.02,!_.visible)continue;T.x+=c*T.sp*(.4+r.wind)*e,T.z+=h*T.sp*(.4+r.wind)*e;let L=o.x1-o.x0+8,S=o.z1-o.z0+8;T.x>o.x1+4&&(T.x-=L),T.x<o.x0-4&&(T.x+=L),T.z>o.z1+4&&(T.z-=S),T.z<o.z0-4&&(T.z+=S),_.position.set(T.x,T.y,T.z),_.scale.setScalar(T.s),_.material.opacity=(A?.5:.28)*C,_.material.color.set(n?A?3817808:4870752:A?r.rain>.2?10134189:14870510:14673388)}r.fog>.02?(this.fogObj.color.set(n?1777704:8226449),this.fogObj.density=.018*r.fog,this.scene.fog=this.fogObj):this.scene.fog&&(this.scene.fog=null)}};function Xc(s,t={}){if(!s)return{rain:0,snow:0,hail:0,fog:0,wind:0,clouds:0,lightning:0};let e=s.state,n=s.attributes||{},i=Number(t.windKmh??n.wind_speed);!t.windKmh&&/m\/s/.test(n.wind_speed_unit||"")&&(i*=3.6);let r={rain:0,snow:0,hail:0,fog:0,wind:0,clouds:0,lightning:0,windDir:Number(n.wind_bearing)||250,sunny:!1};["rainy","lightning-rainy"].includes(e)&&(r.rain=.55),e==="pouring"&&(r.rain=1),e==="snowy"&&(r.snow=.8),e==="snowy-rainy"&&(r.rain=.4,r.snow=.4),e==="hail"&&(r.hail=.9),["lightning","lightning-rainy"].includes(e)&&(r.lightning=1),e==="fog"&&(r.fog=1),["cloudy","rainy","pouring","lightning-rainy","snowy","snowy-rainy","hail","lightning"].includes(e)&&(r.clouds=.9),["partlycloudy","windy-variant"].includes(e)&&(r.clouds=.45),["sunny","clear-night"].includes(e)&&(r.sunny=!0),isNaN(i)||(r.wind=Math.max(0,Math.min(1,(i-25)/40))),["windy","windy-variant"].includes(e)&&(r.wind=Math.max(r.wind,.6));let a=Number(n.visibility);return!isNaN(a)&&a<2&&!r.fog&&(r.fog=Math.min(1,(2-a)/1.5)),r}var jc=1.5,Yc=[(vi.x0+vi.x1)/2*jc,0,(vi.z0+vi.z1)/2*jc],ao=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Qn=(s,t,e)=>s+(t-s)*e,Zc=(s,t)=>{let e=s*Math.PI/180,n=t*Math.PI/180;return new I(Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n))},Iu={house:{pos:[14,40,42],target:[0,1.6,1.2]},garden:{pos:[14,40,42],target:[0,1.6,1.2]},street:{pos:[19.5,13.5,-31.5],target:[0,4.2,-3]},solar:{pos:[-38,32,6],target:[0,4.2,-2.5]},top:{pos:[2,46,10],target:[0,0,0]},sun:{pos:[-10,40,-50],target:[0,3,3]},interior:{pos:[27,27,17],target:[-.6,2.2,-.8]}},oo=class{constructor(t){this.container=t,this.solarLevel=0,this.night=!1,this.view="house",this._anim=null,this._running=!1,this.levels={};let e=this.renderer=new La({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.outputColorSpace=ue,e.toneMapping=Mc,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=wc,t.appendChild(e.domElement),e.domElement.style.display="block",this.scene=new Ps,this.camera=new Ve(32,1,.5,400);let n=this.controls=new to(this.camera,e.domElement);n.enableDamping=!0,n.dampingFactor=.08,n.minDistance=14,n.maxDistance=80,n.maxPolarAngle=Math.PI*.47,n.enablePan=!1,n.autoRotateSpeed=.35,n.addEventListener("start",()=>{this._userTs=performance.now(),n.autoRotate=!1}),n.addEventListener("change",()=>{this._userTs&&performance.now()-this._userTs<3e3&&(this._userTs=performance.now())});let i=new Cs(e);this.scene.environment=i.fromScene(new eo,.04).texture,i.dispose(),this.scene.environmentIntensity=.45,this.hemi=new Wa(14674175,4864552,1.1),this.scene.add(this.hemi);let r=this.sun=new Xa(16773336,2.4),a=!!(window.matchMedia&&matchMedia("(pointer:coarse)").matches);r.position.set(14,30,22),r.castShadow=!0,r.shadow.mapSize.setScalar(Math.min(a?2048:4096,e.capabilities.maxTextureSize||4096)),Object.assign(r.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:110}),r.shadow.bias=-2e-4,r.shadow.normalBias=.045,r.target.position.set(...Yc),this.scene.add(r),this.scene.add(r.target),this._buildWorld(),this._buildSky();try{this.fx=new ro(this.scene,this.world,vi,this.house.trees)}catch{this.fx=null}this.wx={clouds:0,rain:0,fog:0};try{this.smoke=this.house.chimneyTop?new so(this.world,this.house.chimneyTop):null}catch{this.smoke=null}this.fire=!1,this._buildFlows(),this._buildSunViz(),this.setNight(!1),this.setView("house",!0),this._ro=new ResizeObserver(()=>this.resize()),this._ro.observe(t),this.resize()}_buildWorld(){let t=this.world=new he;t.scale.setScalar(jc),this.scene.add(t);let e=vi,n=e.x1-e.x0+.6,i=e.z1-e.z0+.6,r=(e.x0+e.x1)/2,a=(e.z0+e.z1)/2,o=new at(new yi(n+1.2,1.1,i+1.2,6,.5),new Wt({color:15330545,roughness:.55}));o.position.set(r,-.85,a),o.receiveShadow=!0,t.add(o);let l=new at(new yi(n+.2,.55,i+.2,4,.2),new Wt({color:5915442,roughness:1}));l.position.set(r,-.27,a),t.add(l);let c=new at(new yi(n,.1,i,3,.05),new Wt({color:3817027,roughness:.95}));c.position.set(r,-.05,a),c.receiveShadow=!0,t.add(c);let h=this.house=Cu();t.add(h.root),h.root.traverse(d=>{d.isMesh&&d.material&&d.material.userData.cloned})}_glowTex(t,e){let n=document.createElement("canvas");n.width=n.height=128;let i=n.getContext("2d"),r=i.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,t),r.addColorStop(.22,t),r.addColorStop(.3,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let a=new Le(n);return a.colorSpace=ue,a}_buildSky(){let t=(e,n)=>{let i=new kn(new wn({map:e,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return i.scale.setScalar(n),i.visible=!1,i.renderOrder=-1,this.scene.add(i),i};this.sunSprite=t(this._glowTex("rgba(255,236,170,1)","rgba(255,200,87,.28)"),7),this._moonCanvas=document.createElement("canvas"),this._moonCanvas.width=this._moonCanvas.height=128,this._moonTex=new Le(this._moonCanvas),this._moonTex.colorSpace=ue,this.moonSprite=t(this._moonTex,3.4),this.moonGlow=t(this._glowTex("rgba(220,230,255,.0)","rgba(190,210,255,.16)"),9),this._moonPhase=-1}_drawMoon(t){let e=this._moonCanvas.getContext("2d"),n=46,i=64,r=Math.cos(2*Math.PI*t),a=t<.5;e.clearRect(0,0,128,128),e.beginPath(),e.arc(i,i,n,0,Math.PI*2),e.fillStyle="rgba(60,70,95,.55)",e.fill();let o=`M${i} ${i-n} A${n} ${n} 0 0 ${a?1:0} ${i} ${i+n} A${Math.abs(r)*n} ${n} 0 0 ${a?r>0?0:1:r>0?1:0} ${i} ${i-n}Z`,l=e.createRadialGradient(i-12,i-14,4,i,i,n);l.addColorStop(0,"#fffbe9"),l.addColorStop(1,"#ddd3b0"),e.fillStyle=l,e.fill(new Path2D(o)),this._moonTex.needsUpdate=!0}_skyPos(t,e){let n=t*Math.PI/180,i=Math.max(e,4)*Math.PI/180,r=18;return new I(Math.sin(n)*Math.cos(i)*r,5+Math.sin(i)*5.5,-Math.cos(n)*Math.cos(i)*r)}setSky(t,e){if(this._lastSky=[t,e],!this.sunSprite)return;let n=this.wx||{},i=!!t&&t.alt>-1&&(n.clouds||0)<.6&&(n.fog||0)<.4&&Math.max(n.rain||0,n.snow||0,n.hail||0)<.2;this.sunSprite.visible=i&&!this.sunViz?.visible,i&&this.sunSprite.position.copy(this._skyPos(t.az,t.alt));let r=!!e&&e.alt>0&&(this.night||t&&t.alt<12);if(this.moonSprite.visible=this.moonGlow.visible=r,r){let a=this._skyPos(e.az,e.alt);this.moonSprite.position.copy(a),this.moonGlow.position.copy(a),Math.abs(e.phase-this._moonPhase)>.01&&(this._moonPhase=e.phase,this._drawMoon(e.phase))}if(this.night&&e&&e.alt>0){let a=e.az*Math.PI/180,o=Math.max(e.alt,8)*Math.PI/180;this.sun.position.set(Math.sin(a)*Math.cos(o)*45,Math.sin(o)*45,-Math.cos(a)*Math.cos(o)*45),this.sun.intensity=.15+.45*Math.sin(Math.PI*e.phase)}else this.night&&(this.sun.intensity=.12)}_flowTex(){let t=document.createElement("canvas");t.width=128,t.height=8;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,128,0);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.55,"rgba(255,255,255,.15)"),n.addColorStop(.82,"rgba(255,255,255,1)"),n.addColorStop(.9,"rgba(255,255,255,.9)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,8);let i=new Le(t);return i.wrapS=i.wrapT=Ye,i}_roundPts(t,e=.18){let n=[t[0]];for(let i=1;i<t.length-1;i++){let r=t[i],a=t[i-1].clone().sub(r),o=t[i+1].clone().sub(r);n.push(r.clone().add(a.setLength(Math.min(e,a.length()/2))),r.clone(),r.clone().add(o.setLength(Math.min(e,o.length()/2))))}return n.push(t[t.length-1]),n}_buildFlows(){let t=this.house.flows;if(this.flows={},!t)return;let e=(n,i)=>{let r=new xi(this._roundPts(n),!1,"centripetal"),a=r.getLength(),o=new Jn(r,Math.max(60,Math.round(a*24)),.032,8,!1),l=new at(o,new Wt({color:1777446,roughness:.5,emissive:i,emissiveIntensity:.35,side:Ce})),c=this._flowTex();c.repeat.set(Math.max(1,Math.round(a/.9)),1);let h=new at(new Jn(r,Math.max(60,Math.round(a*24)),.048,8,!1),new Ge({color:i,map:c,transparent:!0,blending:ya,depthWrite:!1,toneMapped:!1,side:Ce})),d=new he;return d.add(l,h),d.visible=!1,this.house.H.add(d),{g:d,tex:c,speed:0}};this.flows.solar=e(t.solar,3462041),this.flows.grid=e(t.grid,16762967)}setFlows(t={}){let e=n=>Math.sign(n)*(.35+Math.min(1.8,Math.abs(n)/900));for(let n of["solar","grid"]){let i=this.flows?.[n];if(!i)continue;let r=t[n];i.g.visible=r!=null&&Math.abs(r)>=1,i.speed=i.g.visible?e(r):0}}projectFlows(){let t=this.house.flows;if(!t)return{};let e=this.container.clientWidth,n=this.container.clientHeight,i={};this.house.H.updateMatrixWorld(!0);let r={solar:new I(-1,.15,0),grid:new I(0,.7,-1)};for(let a of["solar","grid"]){if(!this.flows?.[a]?.g.visible)continue;let l=t[a+"Label"].clone();this.house.H.localToWorld(l);let c=r[a].clone().normalize().dot(this.camera.position.clone().sub(l).normalize());l.project(this.camera),i[a]={x:(l.x*.5+.5)*e,y:(-l.y*.5+.5)*n,vis:l.z<1?Math.max(0,Math.min(1,c*3-.1)):0}}return i}setNight(t){this.night=t,this.hemi.intensity=t?.22:1.1,this.hemi.color.set(t?5925529:14674175),this.sun.intensity=t?.3:2.4,this.sun.color.set(t?9085183:16773336),this.renderer.toneMappingExposure=t?1.3:1.05,this.scene.environmentIntensity=t?.1:.45,this._applyWx(),this._applyLights(),this._blindTarget=t?1:0}setWeather(t){this.wx={...this.wx,...t},this.fx?.set(t),this._applyWx(),this._lastSky&&this.setSky(...this._lastSky)}_applyWx(){if(this.night)return;let t=this.clearSky?{}:this.wx||{},e=(1-.65*(t.clouds||0))*(1-.4*(t.fog||0))*(1-.25*Math.max(t.rain||0,t.snow||0)),n=this._alt??35,i=ao(-1,10,n),r=ao(1,32,n);this.sun.intensity=2.6*i*Qn(.55,1,r)*e*(t.sunny?1.15:1),this.sun.color.setRGB(1,Qn(.52,.94,r),Qn(.28,.85,r)),this.hemi.intensity=Qn(.42,1.1,ao(-4,26,n))*(1-.15*(t.clouds||0)),(t.clouds||0)>.5?this.hemi.color.set(13226202):this.hemi.color.setRGB(Qn(.66,.87,r),Qn(.6,.91,r),Qn(.74,1,r)),this.scene.environmentIntensity=Qn(.2,.45,r),this.renderer.toneMappingExposure=Qn(1.2,1.05,r),this.sunSprite&&(this.sunSprite.material.opacity=1-.85*(t.clouds||0))}setSunPosition(t,e){t==null||e==null||(this._az=t,this._alt=e,this.night||(this.sun.position.copy(this.sun.target.position).addScaledVector(Zc(t,Math.max(e,.7)),45),this._applyWx()),this._placeSunViz())}_buildSunViz(){this._pathR=21;let t=this.sunViz=new he;t.visible=!1,this.scene.add(t),this._pathG=new he,t.add(this._pathG),this._dotGeo=new Je(.14,8,6),this._hourGeo=new Je(.3,12,8),this._dotMat=new Ge({color:16762480,transparent:!0,opacity:.7,toneMapped:!1}),this._hourMat=new Ge({color:16768160,transparent:!0,opacity:.95,toneMapped:!1}),this._disc=new at(new Je(1,24,16),new Ge({color:16773584,toneMapped:!1})),t.add(this._disc);{let o=new kn(new wn({map:this._glowTex("rgba(255,236,170,1)","rgba(255,190,90,.3)"),transparent:!0,depthWrite:!1,toneMapped:!1}));o.scale.set(8,8,1),this._disc.add(o)}let e=vi,n=(e.x0+e.x1)/2,i=(e.z0+e.z1)/2,r=(o,l)=>{let c=document.createElement("canvas");c.width=c.height=256;let h=c.getContext("2d");h.fillStyle="rgba(70,78,92,.85)",h.font="700 150px system-ui,-apple-system,Segoe UI,Roboto,sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(o,128,l?150:134),l&&(h.beginPath(),h.moveTo(128,8),h.lineTo(166,62),h.lineTo(90,62),h.closePath(),h.fillStyle="#e0a02a",h.fill());let d=new Le(c);return d.colorSpace=ue,d},a=(o,l,c,h,d)=>{let u=new at(new ze(.95,.95),new Ge({map:r(o,l),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));u.position.set(c,-.83,h),u.rotation.y=d,this.world.add(u)};a("N",!0,n,e.z0-.9-.012,Math.PI),a("Z",!1,n,e.z1+.9+.012,0),a("O",!1,e.x1+.9+.012,i,Math.PI/2),a("W",!1,e.x0-.9-.012,i,-Math.PI/2)}_placeSunViz(){if(!this._disc)return;let t=this._alt??35,e=new I(...Yc).addScaledVector(Zc(this._az??180,t),this._pathR);this._disc.position.copy(e),this._disc.visible=t>-1;let n=ao(0,20,t);this._disc.material.color.setRGB(1,.62+.36*n,.35+.55*n)}setSunPath(t){let e=this._pathG;if(!e)return;for(;e.children.length;)e.remove(e.children[0]);let n=new I(...Yc);for(let[i,r,a]of t||[]){if(r<-.5)continue;let o=new at(a?this._hourGeo:this._dotGeo,a?this._hourMat:this._dotMat);o.position.copy(n).addScaledVector(Zc(i,r),this._pathR),e.add(o)}}setSunViz(t){t=!!t,this.sunViz&&(this.sunViz.visible=t,this.clearSky=t,this._lastSky&&this.setSky(...this._lastSky),this.night||this._applyWx())}setRoomLights(t){this.levels=t||{},this._applyLights()}_applyLights(){let t=this.house;if(!t)return;let e=this.night?1:.3,n=this.levels,i=this.interior;for(let[r,a]of Object.entries(t.rooms))a.light.intensity=(n[r]||0)*a.base*e*(i?1.6:1)+(i?this.night?1.2:.5:0);for(let[r,a]of Object.entries(t.interior?.lamps||{}))for(let o of a)o.emissiveIntensity=.1+(n[r]||0)*2.2;for(let[r,a]of Object.entries(t.wins))for(let o of a)o.emissiveIntensity=(n[r]||0)*(this.night?1.6:.25);for(let[r,a]of Object.entries(t.lamps)){let o=n[r]||0;a.mat.emissiveIntensity=o*(this.night?3:.8),a.light.intensity=o*a.base*e}}setFire(t){if(t=!!t,t===this.fire)return;this.fire=t,this.smoke?.set(t);let e=this.house?.interior?.fire;e&&e.mat.color.setHex(t?16752704:2762018)}setInterior(t){this.interior=!!t,this.house.setInterior?.(this.interior),this._applyLights()}projectRooms(){let t=[],e=this.container.clientWidth,n=this.container.clientHeight;this.house.H.updateMatrixWorld(!0);for(let[i,r]of Object.entries(Wc)){let a=new I(r.x+r.w/2,(r.f?2.75:0)+1,r.z+r.d/2);this.house.H.localToWorld(a),a.project(this.camera),t.push({id:i,x:(a.x*.5+.5)*e,y:(-a.y*.5+.5)*n,visible:a.z<1,floor:r.f})}return t}setSolar(t){this.solarLevel=Math.max(0,Math.min(1,t||0))}setNeighbour(t="solid"){this._nbMode=t,this._applyNeighbour()}_applyNeighbour(){let t=this._nbMode||"solid";this.view==="solar"&&t==="solid"&&(t="ghost");let e=this.house?.neighbour;e&&(e.visible=t!=="hidden",e.traverse(n=>{if(!n.isMesh)return;n.userData.ownMat||(n.material=n.material.clone(),n.userData.ownMat=!0);let i=n.material;i.transparent=t==="ghost",i.opacity=t==="ghost"?.22:1,i.depthWrite=t!=="ghost",n.castShadow=t!=="hidden",i.needsUpdate=!0}))}setView(t,e){this.view=t,this._applyNeighbour();let n=Iu[t]||Iu.house,i={pos:new I(...n.pos),target:new I(...n.target)};if(e){this.camera.position.copy(i.pos),this.controls.target.copy(i.target),this._anim=null;return}this._anim={t0:performance.now(),dur:1400,from:{pos:this.camera.position.clone(),target:this.controls.target.clone()},to:i}}setAutoRotate(t){this._autoRotate=t,this.controls.autoRotate=t}resize(){let t=this.container.clientWidth,e=this.container.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width=t+"px",this.renderer.domElement.style.height=e+"px",this.camera.aspect=t/e,this.camera.fov=t/e<1?30/Math.max(.55,t/e):32,this.camera.updateProjectionMatrix(),this.renderOnce())}start(){this._want=!0,this._sync()}stop(){this._want=!1,this._sync()}hold(t){!!t!=!!this._held&&(this._held=!!t,this._sync(),t&&this.renderOnce())}get held(){return!!this._held}_sync(){let t=this._want&&!this._held;if(t===this._running)return;if(this._running=t,!t){cancelAnimationFrame(this._raf);return}this._lt=0,this._lf=0;let e=n=>{if(!this._running)return;this._raf=requestAnimationFrame(e);let i=this._userTs&&n-this._userTs<1500,r=this._anim||this.controls.autoRotate||this.fx?.rain?.visible||this.fire,a=i?60:r?30:12;this._lf&&n-this._lf<1e3/a-2||(this._lf=n,this._tick(n))};this._raf=requestAnimationFrame(e)}_tick(t){if(this._anim){let a=this._anim,o=Math.min(1,(t-a.t0)/a.dur),l=o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2;this.camera.position.lerpVectors(a.from.pos,a.to.pos,l),this.controls.target.lerpVectors(a.from.target,a.to.target,l),o>=1&&(this._anim=null)}this._autoRotate&&!this.controls.autoRotate&&this._userTs&&t-this._userTs>15e3&&(this.controls.autoRotate=!0);let e=.75+.25*Math.sin(t/600);this.house.mat.panel.emissiveIntensity=this.solarLevel*(this.view==="solar"?.9*e:.25);let n=this._lt?Math.min(.1,(t-this._lt)/1e3):0;this._lt=t;for(let a of Object.values(this.flows||{}))a.g.visible&&(a.tex.offset.x-=a.speed*n);this.fx?.tick(t,n,this.night),this.smoke?.tick(t,n,this.fx?.cur.wind||0,this.fx?.s.windDir??250,this.night,this.interior);{let a=this.house?.interior?.fire;if(a){let o=this.fire?.8+.15*Math.sin(t/90)+.1*Math.sin(t/37+1):0;a.mat.emissiveIntensity=1.8*o,a.light.intensity=o*(this.night?1.8:.9)}}let i=this._blindTarget??0,r=this._blindK??0;(Math.abs(i-r)>.001||this._blindK==null)&&(this._blindK=this._blindK==null?i:r+Math.sign(i-r)*Math.min(Math.abs(i-r),n*.25),this.house.setBlinds?.(this._blindK)),this.controls.update(),this._fadeTrees(),this.renderer.render(this.scene,this.camera),this.onFrame?.(),this.onFlows?.()}_fadeTrees(){let t=this.house?.trees;if(!t?.length)return;let e=this.camera.position,n=this.controls.target,i=n.clone().sub(e),r=i.length();i.divideScalar(r);let a=new I;for(let{crown:o,trunk:l}of t){o.getWorldPosition(a);let c=a.clone().sub(e).dot(i),h=c>0&&c<r?a.clone().sub(e).addScaledVector(i,-c).length():1/0,d=e.distanceTo(a)<4||h<2.8?0:1;for(let u of[o,l]){let p=u.material,f=d>.1;if(u.visible=f,!f)continue;let x=d<.99;p.transparent!==x&&(p.transparent=x,p.needsUpdate=!0),p.opacity=d,p.depthWrite=d>=.99}}for(let o of[this.sunSprite,this.moonSprite,this.moonGlow]){if(!o?.visible)continue;let l=Math.max(0,Math.min(1,(e.distanceTo(o.position)-r+2)/5));o.material.opacity=l}}renderOnce(){this.controls.update(),this._fadeTrees(),this.renderer.render(this.scene,this.camera)}dispose(){this.stop(),this._ro.disconnect(),this.controls.dispose(),this.scene.traverse(t=>{t.geometry?.dispose?.()}),this.renderer.dispose(),this.renderer.domElement.remove()}};var ge=Math.PI/180,qi=ge*23.4397,Lu=s=>s/864e5-.5+2440588-2451545;function En(s,t,e){let n=Lu(+s),i=ge*(357.5291+.98560028*n),r=ge*(1.9148*Math.sin(i)+.02*Math.sin(2*i)+3e-4*Math.sin(3*i)),a=i+r+ge*102.9372+Math.PI,o=Math.asin(Math.sin(0)*Math.cos(qi)+Math.cos(0)*Math.sin(qi)*Math.sin(a)),l=Math.atan2(Math.sin(a)*Math.cos(qi),Math.cos(a)),c=ge*(280.16+360.9856235*n)+ge*e-l,h=ge*t,d=Math.asin(Math.sin(h)*Math.sin(o)+Math.cos(h)*Math.cos(o)*Math.cos(c)),u=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(h)-Math.tan(o)*Math.cos(h));return{alt:d/ge,az:((u/ge+180)%360+360)%360}}function Pr(s,t){let{alt:e,az:n}=En(s,t.lat,t.lon);if(e<=0)return 0;let i=1/Math.max(Math.sin(e*ge),.05),r=1e3*Math.pow(.7,Math.pow(i,.678)),a=t.tilt*ge,o=t.azimuth*ge,l=[Math.sin(o)*Math.sin(a),Math.cos(a),-Math.cos(o)*Math.sin(a)],c=[Math.sin(n*ge)*Math.cos(e*ge),Math.sin(e*ge),-Math.cos(n*ge)*Math.cos(e*ge)],h=Math.max(0,l[0]*c[0]+l[1]*c[1]+l[2]*c[2]),d=.1*r*(1+Math.cos(a))/2;return Math.max(0,t.peak*(t.efficiency??.85)*(r*h+d)/1e3)}function Bs(s,t,e=10){let n=new Date(s);n.setHours(0,0,0,0);let i=[];for(let r=0;r<=1440;r+=e){let a=new Date(+n+r*6e4);i.push([+a,Pr(a,t)])}return i}function Hs(s,t=1/0){let e=0;for(let n=1;n<s.length&&!(s[n][0]>t);n++)e+=(s[n][1]+s[n-1][1])/2*((s[n][0]-s[n-1][0])/36e5);return e/1e3}function Du(s,t,e){let n=Lu(+s),i=ge*(218.316+13.176396*n),r=ge*(134.963+13.064993*n),a=ge*(93.272+13.22935*n),o=i+ge*6.289*Math.sin(r),l=ge*5.128*Math.sin(a),c=Math.atan2(Math.sin(o)*Math.cos(qi)-Math.tan(l)*Math.sin(qi),Math.cos(o)),h=Math.asin(Math.sin(l)*Math.cos(qi)+Math.cos(l)*Math.sin(qi)*Math.sin(o)),d=ge*(280.16+360.9856235*n)+ge*e-c,u=ge*t,p=Math.asin(Math.sin(u)*Math.sin(h)+Math.cos(u)*Math.cos(h)*Math.cos(d)),f=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(u)-Math.tan(h)*Math.cos(u)),x=29.530588853,m=((+s-Date.UTC(2e3,0,6,18,14))/864e5%x/x+1)%1;return{alt:p/ge,az:((f/ge+180)%360+360)%360,phase:m}}var bi=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),co=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:t}),Jc=s=>s&&s.state!==""&&!isNaN(Number(s.state))?Number(s.state):null,ku={comfort:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",eco:"M5 19c0-9 6-14 15-15-1 9-6 15-15 15z M5 19l7-7",sleep:"M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z",away:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",power:"M12 3v9 M6.3 7a8 8 0 1 0 11.4 0",drop:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",temp:"M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7",bulb:"M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",bolt:"M13 2L4 14h7l-1 8 9-12h-7z",plug:"M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5",flame:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",door:"M6 21V3h12v18 M3 21h18 M14 12h.01",wash:"M5 3h14v18H5z M5 7h14 M8 5h.01 M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",solar:"M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15",sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1",minus:"M6 12h12",plus:"M12 6v12 M6 12h12",fan:"M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M12 10c0-4 1-7 4-7s3 4-4 7 M14 12c4 0 7 1 7 4s-4 3-7-4 M12 14c0 4-1 7-4 7s-3-4 4-7 M10 12c-4 0-7-1-7-4s4-3 7 4"};function mn(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${(ku[s]||ku.temp).split(" M").map((e,n)=>`<path d="${n?"M"+e:e}"/>`).join("")}</svg>`}var lo={comfort:{label:"Comfort",icon:"comfort",color:"#ff9f5a"},eco:{label:"Eco",icon:"eco",color:"#6fdc9a"},sleep:{label:"Slapen",icon:"sleep",color:"#a99bff"},away:{label:"Weg",icon:"away",color:"#8fb4ff"}},wy={heating:"Verwarmt",idle:"Op temperatuur",off:"Uit",cooling:"Koelt",fan:"Ventileert"},ho=100,Ir=80,Nn=-135,Vs=135,$s=(s,t=Ir)=>{let e=s*Math.PI/180;return[ho+Math.sin(e)*t,ho-Math.cos(e)*t]},Kc=(s,t,e=Ir)=>{let[n,i]=$s(s,e),[r,a]=$s(t,e);return`M${n.toFixed(2)} ${i.toFixed(2)} A${e} ${e} 0 ${t-s>180?1:0} 1 ${r.toFixed(2)} ${a.toFixed(2)}`};function Nu(s,t,e){let n=Lr(s),i=Array.from({length:10},(r,a)=>{let o=Nn+a*270/9,[l,c]=$s(o,Ir+11),[h,d]=$s(o,Ir+15);return`<line x1="${l.toFixed(1)}" y1="${c.toFixed(1)}" x2="${h.toFixed(1)}" y2="${d.toFixed(1)}"/>`}).join("");return`
  <div class="glass card thermo" data-idx="${t}">
    <div class="thh"><span class="thn">${bi(s.name||"Thermostaat")}</span><button class="thpw" title="Verwarming aan of uit">${mn("power")}</button></div>
    ${n.length>1?`<div class="thz">${n.map((r,a)=>`<button data-z="${a}" class="${a===e?"on":""}">${bi(r.name)}</button>`).join("")}</div>`:""}
    <div class="dialw">
      <svg class="dial" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="thg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#5aa9ff"/><stop offset=".55" stop-color="#ffc857"/><stop offset="1" stop-color="#ff7a45"/></linearGradient>
          <filter id="thglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <g class="tks">${i}</g>
        <path class="trk" d="${Kc(Nn,Vs)}"/>
        <path class="val" d="${Kc(Nn,Vs)}" pathLength="100"/>
        <circle class="cur" r="3.2"/>
        <circle class="knob" r="10"/>
        <path class="hit" d="${Kc(Nn,Vs)}"/>
      </svg>
      <div class="dc">
        <div class="dl">Ingesteld</div>
        <div class="dt"><span class="dv">\u2014</span><span class="du">\xB0C</span></div>
        <div class="dn"></div>
      </div>
      <button class="thb minus" aria-label="Lager">${mn("minus")}</button>
      <button class="thb plus" aria-label="Hoger">${mn("plus")}</button>
    </div>
    <div class="thp"></div>
  </div>`}function Lr(s){let t=s.thermostat||{};return Array.isArray(t.zones)&&t.zones.length?t.zones.map(e=>({...e,entities:[].concat(e.entities||e.entity||[])})):[{name:s.name||"Thermostaat",entities:[].concat(t.entities||t.entity||s.entity||[])}]}function Uu(s,t,e){let n=t.querySelector(".dial"),i=()=>Lr(e)[s._thZone||0]||Lr(e)[0],r=()=>s._st(i().entities[0]),a=()=>{let f=r()?.attributes||{},x=e.thermostat||{},m=x.min??Math.max(f.min_temp??7,5),g=x.max??Math.min(f.max_temp??30,28);return{min:m,max:Math.max(g,m+1),step:x.step??f.target_temp_step??.5}},o=f=>{for(let x of i().entities){let m=s._st(x)?.attributes||{},g=Math.min(m.max_temp??99,Math.max(m.min_temp??-99,f));s._hass?.callService("climate","set_temperature",{entity_id:x,temperature:g})}},l=f=>{s._thPending={temp:f,until:Date.now()+6e3,zone:s._thZone||0},uo(s,t,e)},c=f=>{let x=n.getBoundingClientRect(),m=(f.clientX-x.left)/x.width*200-ho,g=(f.clientY-x.top)/x.height*200-ho,b=Math.atan2(m,-g)*180/Math.PI;(b>Vs||b<Nn)&&(b=b>0?Vs:Nn);let{min:v,max:_,step:T}=a(),A=v+(b-Nn)/(Vs-Nn)*(_-v);return Math.round(A/T)*T},h=!1;n.addEventListener("pointerdown",f=>{f.target.closest(".hit, .knob, .val, .trk")&&(h=!0,n.setPointerCapture(f.pointerId),t.classList.add("drag"),l(c(f)),f.preventDefault(),f.stopPropagation())}),n.addEventListener("pointermove",f=>{h&&(l(c(f)),f.preventDefault())});let d=()=>{h&&(h=!1,t.classList.remove("drag"),s._thPending&&o(s._thPending.temp))};n.addEventListener("pointerup",d),n.addEventListener("pointercancel",d),["touchstart","touchmove"].forEach(f=>n.addEventListener(f,x=>{(h||x.target.closest(".hit, .knob"))&&x.stopPropagation()},{passive:!0}));let u,p=f=>{let{min:x,max:m,step:g}=a(),b=s._thPending&&s._thPending.zone===(s._thZone||0)&&s._thPending.until>Date.now()?s._thPending.temp:Number(r()?.attributes.temperature??x);l(Math.min(m,Math.max(x,Math.round((b+f*g)/g)*g))),clearTimeout(u),u=setTimeout(()=>o(s._thPending.temp),700)};t.querySelector(".minus").addEventListener("click",f=>{f.stopPropagation(),p(-1)}),t.querySelector(".plus").addEventListener("click",f=>{f.stopPropagation(),p(1)}),t.querySelectorAll(".thz button").forEach(f=>f.addEventListener("click",()=>{s._thZone=+f.dataset.z,s._thPending=null,t.querySelectorAll(".thz button").forEach(x=>x.classList.toggle("on",x===f)),t.dataset.pk="",uo(s,t,e);try{localStorage.setItem("huis3d-thzone",String(s._thZone))}catch{}})),t.querySelector(".thpw").addEventListener("click",()=>{let f=r()?.state==="off";for(let x of i().entities)s._hass?.callService("climate","set_hvac_mode",{entity_id:x,hvac_mode:f?"heat":"off"})}),t.querySelector(".thp").addEventListener("click",f=>{let x=f.target.closest("button[data-p]");if(x){s._thPending=null;for(let m of i().entities)(s._st(m)?.attributes.preset_modes||[]).includes(x.dataset.p)&&s._hass?.callService("climate","set_preset_mode",{entity_id:m,preset_mode:x.dataset.p});t.querySelectorAll(".thp button").forEach(m=>m.classList.toggle("on",m===x))}}),t.querySelector(".dc").addEventListener("click",()=>i().entities[0]&&s._moreInfo(i().entities[0]))}function uo(s,t,e){let n=Lr(e)[s._thZone||0]||Lr(e)[0],i=s._st(n.entities[0]),r=i?.attributes||{},a=e.thermostat||{},o=a.min??Math.max(r.min_temp??7,5),l=a.max??Math.min(r.max_temp??30,28),c=Math.max(l,o+1),h=s._thPending,d=h&&h.zone===(s._thZone||0)&&h.until>Date.now();h&&!d&&(s._thPending=null),d&&!t.classList.contains("drag")&&Number(r.temperature)===h.temp&&(s._thPending=null);let u=d?h.temp:r.temperature!=null?Number(r.temperature):null,p=i?.state==="off",f=u==null?0:Math.max(0,Math.min(1,(u-o)/(c-o)));t.querySelector(".val").style.strokeDasharray=`${(f*100).toFixed(2)} 100`;let[x,m]=$s(Nn+f*270),g=t.querySelector(".knob");g.setAttribute("cx",x.toFixed(2)),g.setAttribute("cy",m.toFixed(2));let b=r.current_temperature!=null?Number(r.current_temperature):null,v=t.querySelector(".cur");if(b!=null){let U=Math.max(0,Math.min(1,(b-o)/(c-o))),[N,B]=$s(Nn+U*270,Ir-14);v.setAttribute("cx",N.toFixed(2)),v.setAttribute("cy",B.toFixed(2)),v.style.display=""}else v.style.display="none";let _=a.step??r.target_temp_step??.5;t.querySelector(".dv").textContent=i?p?"Uit":u!=null?co(u,_<1?1:0):"\u2014":"\u2014",t.querySelector(".du").style.display=p||!i?"none":"";let T=r.hvac_action;t.querySelector(".dn").innerHTML=i?`${b!=null?`<span>Nu <b>${co(b,1)}\xB0</b></span>`:""}<span class="act ${T||""}">${wy[T]||(p?"Uit":"Aan")}</span>`:`<span>${bi(n.entities[0]||"geen thermostaat")}</span>`,t.classList.toggle("off",p),t.classList.toggle("heating",T==="heating"),t.querySelector(".thpw").classList.toggle("on",!p&&!!i);let A=a.presets||["comfort","eco","sleep"],C=r.preset_modes||[],L=A.filter(U=>C.includes(U)),S=L.join(),w=t.querySelector(".thp");t.dataset.pk!==S&&(t.dataset.pk=S,w.innerHTML=L.map(U=>{let N=lo[U]||{label:U,icon:"temp",color:"#fff"};return`<button data-p="${bi(U)}" style="--pc:${N.color}">${mn(N.icon)}<span>${bi(N.label)}</span></button>`}).join(""),w.style.display=L.length?"":"none"),w.querySelectorAll("button").forEach(U=>U.classList.toggle("on",U.dataset.p===r.preset_mode));let E=lo[r.preset_mode]?.color;t.style.setProperty("--glow",E||(T==="heating"?"#ff9f5a":"transparent")),t.querySelector(".dl").textContent=lo[r.preset_mode]?lo[r.preset_mode].label:d?"Nieuw doel":"Ingesteld"}function Fu(s,t){return`
  <div class="glass card clim" data-idx="${t}">
    <div class="clh"><span>${bi(s.name||"Binnenklimaat")}</span><span class="clhu">${mn("temp")}<i></i>${mn("drop")}</span></div>
    ${s.climate.map((e,n)=>`<button class="clr" data-i="${n}"><span class="cln">${bi(e.name)}</span><span class="clt"><b>\u2014</b>\xB0</span><span class="clv"><i class="clb"><i></i></i><span>\u2014</span></span></button>`).join("")}
  </div>`}function zu(s,t,e){t.querySelectorAll(".clr").forEach(n=>n.addEventListener("click",()=>{let i=e.climate[+n.dataset.i];s._moreInfo(i.temperature||i.humidity)}))}function Ou(s,t,e){t.querySelectorAll(".clr").forEach(n=>{let i=e.climate[+n.dataset.i],r=Jc(s._st(i.temperature)),a=Jc(s._st(i.humidity));n.querySelector(".clt b").textContent=r!=null?co(r,1):"\u2014",n.querySelector(".clv span").textContent=a!=null?`${co(a,0)}%`:"\u2014",n.querySelector(".clb i").style.width=a!=null?`${Math.min(100,a)}%`:"0",n.classList.toggle("humid",a!=null&&a>=(i.humid_above??70)),n.querySelector(".clt").style.color=r==null?"":r<(i.cold_below??16)?"#8cc4ff":r>(i.warm_above??23)?"#ffb26b":""})}function Bu(s,t){return`<button class="chip" data-idx="${t}"><span class="chi">${mn(s.icon||"bolt")}</span><span class="cht"><b>\u2014</b><small>${bi(s.name||"")}</small></span></button>`}function Hu(s,t){let e=t.show_when;if(!e)return!0;let n=s._st(e.entity||t.entity),i=Jc(n);return n?e.state!=null?[].concat(e.state).includes(n.state):!(e.above!=null&&!(i!=null&&i>e.above)||e.below!=null&&!(i!=null&&i<e.below)):!1}var My={KLM:"#00a1de",KLC:"#00a1de",MPH:"#00a1de",TRA:"#00d36b",TVF:"#00d36b",EZY:"#ff6600",EJU:"#ff6600",EZS:"#ff6600",RYR:"#073590",RUK:"#073590",DLH:"#05164d",BAW:"#2a5ca8",TFL:"#70cbf4",TUI:"#70cbf4",TOM:"#70cbf4",CND:"#e30613",CAI:"#e30613",SAS:"#000f9f",NOZ:"#d81939",NSZ:"#d81939",AFR:"#002157",DAL:"#c01933",UAL:"#005daa",UAE:"#d71a21",QTR:"#5c0632",THY:"#c8102e",VLG:"#ffcc00",WZZ:"#c6007e",FIN:"#0b1560",IBE:"#d7192d",SWR:"#e2001a",AUA:"#e1001a",BEL:"#00235f",EWG:"#a5027d",AEE:"#0a2240",TAP:"#e31a22",LOT:"#11397e",ICE:"#004785",ETD:"#bd8b13",CPA:"#00645a",SIA:"#f99f1c"},Gs=s=>My[s?.airline_icao]||"#9fb3c8";var ut=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ct=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:t}),ln=s=>s&&s.state!==""&&!isNaN(Number(s.state))?Number(s.state):null,Tn=s=>new Date(s).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),qu=["N","NNO","NO","ONO","O","OZO","ZO","ZZO","Z","ZZW","ZW","WZW","W","WNW","NW","NNW"],Sy=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],Ey=["Windstil","Zwak","Zwak","Matig","Matig","Vrij krachtig","Krachtig","Hard","Stormachtig","Storm","Zware storm","Zeer zware storm","Orkaan"],Qc=[0,3,9,15,24,34,44,56,68,82,96,110,125],Dr={"clear-night":"Helder",cloudy:"Bewolkt",fog:"Mist",hail:"Hagel",lightning:"Onweer","lightning-rainy":"Onweersbuien",partlycloudy:"Half bewolkt",pouring:"Stortregen",rainy:"Regen",snowy:"Sneeuw","snowy-rainy":"Natte sneeuw",sunny:"Zonnig",windy:"Winderig","windy-variant":"Winderig",exceptional:"Uitzonderlijk"};function eh(s){if(s==null)return null;let t=Number(s);if(s!==""&&!isNaN(t))return t;let e=String(s).trim().toUpperCase(),n=qu.indexOf(e);return n<0&&(n=Sy.indexOf(e)),n<0?null:n*22.5}var Mi=s=>qu[Math.round(s/22.5)%16],Vu={siren:"M7 18v-6a5 5 0 0 1 10 0v6 M5 21h14v-3H5z M12 2v2 M4.2 5.2l1.4 1.4 M19.8 5.2l-1.4 1.4 M2 11h2 M20 11h2",boat:"M3 16l2 4h14l2-4z M6 16V11h12v5 M9 11V7h6v4 M12 3v4 M2 22c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1",bolt:"M13 2L4 14h7l-1 8 9-12h-7z",flame:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",plug:"M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5",sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1",drop:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",gauge:"M4 18a9 9 0 1 1 16 0 M12 13l4-4",wind:"M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8",wave:"M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 7c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0",camera:"M3 8h4l2-3h6l2 3h4v11H3z M12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z",temp:"M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7",down:"M12 5v14 M5 12l7 7 7-7",up:"M12 19V5 M5 12l7-7 7 7",solar:"M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15 M12 2v3 M5 4l1.5 1.5 M19 4l-1.5 1.5",bulb:"M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",sofa:"M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3 M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z M5 18v2 M19 18v2",pan:"M3 11h13a0 0 0 0 1 0 0 5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z M16 12h5 M7 7c0-1 1-1 1-2 M11 7c0-1 1-1 1-2",door:"M6 21V3h12v18 M3 21h18 M14 12h.01",home:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",tree:"M12 3l6 8h-3l4 6H5l4-6H6z M12 17v4",power:"M12 3v9 M6.3 7a8 8 0 1 0 11.4 0",string:"M2 6c5 5 15 5 20 0 M6 9v2 M12 10.5v2 M18 9v2 M5.2 11h1.6v3H5.2z M11.2 12.5h1.6v3h-1.6z M17.2 11h1.6v3h-1.6z",plane:"M21 15.5l-8-5V4.5a1.5 1.5 0 0 0-3 0v6l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4.5l8 2.5z",fin:"M2 17c3 2 7 2 10 0s7-2 10 0 M5 15c1-5 4-9 9-10-1 3-1 6 1 9",moon:"M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z",water:"M7 14a5 5 0 0 0 10 0c0-3-5-9-5-9s-5 6-5 9z"};function ne(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${(Vu[s]||Vu.sun).split(" M").map((e,n)=>`<path d="${n?"M"+e:e}"/>`).join("")}</svg>`}function Si(s,t){let e=(o="#e4eaf3",l="")=>`<path transform="${l}" d="M14 37h21a8 8 0 0 0 1.2-15.9A10.5 10.5 0 0 0 16.2 19.4 9 9 0 0 0 14 37z" fill="${o}"/>`,n=(o=24,l=24,c=8.5)=>`<g stroke="#ffc857" stroke-width="2.6" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(h=>{let d=Math.sin(h*Math.PI/180),u=Math.cos(h*Math.PI/180);return`<line x1="${o+d*(c+4)}" y1="${l-u*(c+4)}" x2="${o+d*(c+7.5)}" y2="${l-u*(c+7.5)}"/>`}).join("")}</g><circle cx="${o}" cy="${l}" r="${c}" fill="#ffc857"/>`,i=(o="")=>`<path transform="${o}" d="M31 30.5A12 12 0 1 1 20.5 13a10 10 0 0 0 10.5 17.5z" fill="#efe6c4"/>`,r=(o,l="#6fb2ff")=>`<g stroke="${l}" stroke-width="2.4" stroke-linecap="round">${Array.from({length:o},(c,h)=>{let d=17+h*(14/Math.max(1,o-1));return`<line x1="${d}" y1="40" x2="${d-2}" y2="45"/>`}).join("")}</g>`,a;switch(s){case"sunny":a=t?i("translate(4 2)"):n();break;case"clear-night":a=i("translate(4 2)");break;case"partlycloudy":a=(t?i("translate(-3 -6) scale(.8)"):n(18,17,7))+e("#e4eaf3","translate(4 3)");break;case"cloudy":a=e("#9aa7bb","translate(-6 -6) scale(.85)")+e();break;case"rainy":a=e("#c9d3e1","translate(0 -4)")+r(3);break;case"pouring":a=e("#9aa7bb","translate(0 -4)")+r(5);break;case"lightning":case"lightning-rainy":a=e("#9aa7bb","translate(0 -4)")+'<path d="M25 33l-5 8h5l-2 6 7-9h-5l2-5z" fill="#ffc857"/>';break;case"snowy":case"snowy-rainy":case"hail":a=e("#e4eaf3","translate(0 -4)")+'<g fill="#fff">'+[16,23,30].map(o=>`<circle cx="${o}" cy="42" r="2"/>`).join("")+"</g>";break;case"fog":a='<g stroke="#c9d3e1" stroke-width="3" stroke-linecap="round"><line x1="8" y1="18" x2="40" y2="18"/><line x1="12" y1="25" x2="36" y2="25"/><line x1="8" y1="32" x2="40" y2="32"/><line x1="14" y1="39" x2="34" y2="39"/></g>';break;case"windy":case"windy-variant":a='<g fill="none" stroke="#c9d3e1" stroke-width="3" stroke-linecap="round"><path d="M6 18h22a5 5 0 1 0-5-5"/><path d="M6 26h30a5 5 0 1 1-5 5"/><path d="M6 34h14"/></g>';break;default:a=e()}return`<svg viewBox="0 0 48 48" class="wx">${a}</svg>`}function hh(s){if(!(s>0))return 1;let t=Math.pow(10,Math.floor(Math.log10(s))),e=s/t;return(e<=1?1:e<=2?2:e<=2.5?2.5:e<=5?5:10)*t}function dh(s,t,e,n,i){let r=n/Math.pow(10,Math.floor(Math.log10(n))),a=r===2||r===4?4:5,o="";for(let l=0;l<=a;l++){let c=n/a*l,h=t-e.b-(t-e.t-e.b)*l/a;o+=`<line class="gl" x1="${e.l}" x2="${s-e.r}" y1="${h}" y2="${h}"/><text class="yt" x="${e.l-6}" y="${h+3.5}" text-anchor="end">${i(c)}</text>`}return o}function Xu(s,t,{x0:e,x1:n,series:i,fmt:r=c=>Ct(c,0),xticks:a=[],now:o,max:l}){let c={l:40,r:10,t:10,b:22},h=hh(l??Math.max(1,...i.flatMap(f=>f.pts.map(x=>x[1])))),d=f=>c.l+(f-e)/(n-e)*(s-c.l-c.r),u=f=>t-c.b-f/h*(t-c.t-c.b),p=`<svg width="${s}" height="${t}" class="chart">`+dh(s,t,c,h,r);return p+=a.map(([f,x])=>`<text class="xt" x="${d(f)}" y="${t-6}" text-anchor="middle">${x}</text>`).join(""),i.forEach((f,x)=>{let m=f.pts.filter(b=>b[0]>=e&&b[0]<=n&&b[1]!=null);if(m.length<2)return;let g="";m.forEach((b,v)=>{let _=d(b[0]).toFixed(1),T=u(Math.max(0,b[1])).toFixed(1);g+=v?f.step?`H${_}V${T}`:`L${_} ${T}`:`M${_} ${T}`}),f.fill&&(p+=`<defs><linearGradient id="g${x}${f.color.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.color}" stop-opacity="${f.fill}"/><stop offset="1" stop-color="${f.color}" stop-opacity="0"/></linearGradient></defs><path d="${g} L${d(m[m.length-1][0]).toFixed(1)} ${u(0)} L${d(m[0][0]).toFixed(1)} ${u(0)} Z" fill="url(#g${x}${f.color.slice(1)})"/>`),p+=`<path d="${g}" fill="none" stroke="${f.color}" stroke-width="${f.width||2}" ${f.dash?'stroke-dasharray="4 4"':""} stroke-linejoin="round"/>`}),o!=null&&o>e&&o<n&&(p+=`<line class="nowl" x1="${d(o)}" x2="${d(o)}" y1="${c.t}" y2="${t-c.b}"/>`),p+"</svg>"}function Ty(s,t,e,{color:n="#6fb2ff",fmt:i=o=>Ct(o,0),avg:r=!0,top:a}={}){let o={l:40,r:10,t:16,b:22},l=hh(Math.max(.001,...e.map(x=>x.v||0))*1.08),c=e.length,h=(s-o.l-o.r)/c,d=x=>t-o.b-x/l*(t-o.t-o.b),u=`<svg width="${s}" height="${t}" class="chart">`+dh(s,t,o,l,i),p=Math.ceil(c/Math.max(1,Math.floor((s-50)/34)));e.forEach((x,m)=>{let g=o.l+m*h+h*.18,b=h*.64,v=x.v||0,_=d(v);u+=`<rect x="${g.toFixed(1)}" y="${_.toFixed(1)}" width="${b.toFixed(1)}" height="${Math.max(0,d(0)-_).toFixed(1)}" rx="${Math.min(4,b/3)}" fill="${n}" opacity="${x.hi?1:.55}"><title>${ut(x.title||x.label)}: ${i(v)}</title></rect>`,x.hi&&a&&(u+=`<text class="bt" x="${g+b/2}" y="${_-5}" text-anchor="middle">${a(v)}</text>`),(c-1-m)%p===0&&(u+=`<text class="xt" x="${g+b/2}" y="${t-6}" text-anchor="middle">${ut(x.label)}</text>`)});let f=e.filter(x=>x.v!=null&&!x.hi).map(x=>x.v);if(r&&f.length){let x=f.reduce((m,g)=>m+g,0)/f.length;u+=`<line class="avg" x1="${o.l}" x2="${s-o.r}" y1="${d(x)}" y2="${d(x)}"/>`}return u+"</svg>"}function Ay(s,t,e,n,{dec:i=0,minLabel:r=0}={}){let a={l:44,r:10,t:12,b:22},o=hh(Math.max(1,...n.flatMap(f=>f.vals.map(x=>x||0)))*1.05),l=e.length,c=(s-a.l-a.r)/l,h=Math.max(1,n.length),d=Math.min(46,c*.86/h),u=f=>t-a.b-f/o*(t-a.t-a.b),p=`<svg width="${s}" height="${t}" class="chart">`+dh(s,t,a,o,f=>Ct(f,0));return e.forEach((f,x)=>{let m=a.l+x*c+(c-d*h)/2;n.forEach((g,b)=>{let v=g.vals[x];if(v==null)return;let _=m+b*d+1,T=u(v),A=Math.max(0,u(0)-T);p+=`<rect x="${_.toFixed(1)}" y="${T.toFixed(1)}" width="${(d-2).toFixed(1)}" height="${A.toFixed(1)}" rx="3" fill="${g.color}"><title>${ut(g.name)} ${f}: ${Ct(v,i)}</title></rect>`,v>=r&&d>=15&&A>34&&(p+=`<text class="vl" transform="translate(${_+d/2+3.5} ${T+A/2}) rotate(-90)" text-anchor="middle">${Ct(v,i)}</text>`)}),p+=`<text class="xt" x="${a.l+x*c+c/2}" y="${t-6}" text-anchor="middle">${f}</text>`}),p+"</svg>"}var fo=29.530588853,Ry=Date.UTC(2e3,0,6,18,14);function Cy(s){let t=(+s-Ry)/864e5%fo/fo;return t<0?t+1:t}function Py(s){let t=Math.floor(s*8+.5)%8;return["Nieuwe maan","Wassende sikkel","Eerste kwartier","Wassende maan","Volle maan","Afnemende maan","Laatste kwartier","Afnemende sikkel"][t]}function Iy(s,t=34){let e=t+2,n=Math.cos(2*Math.PI*s),i=s<.5,r=`M${e} ${e-t} A${t} ${t} 0 0 ${i?1:0} ${e} ${e+t} A${Math.abs(n)*t} ${t} 0 0 ${i?n>0?0:1:n>0?1:0} ${e} ${e-t}Z`;return`<svg viewBox="0 0 ${2*e} ${2*e}" class="moon"><defs><radialGradient id="mg" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fbf6e2"/><stop offset="1" stop-color="#d8cfae"/></radialGradient></defs><circle cx="${e}" cy="${e}" r="${t}" fill="#2a3244"/><path d="${r}" fill="url(#mg)"/></svg>`}function uh(s,t,e){let n=new Date(s);n.setHours(0,0,0,0);let i=null,r=null,a=En(n,t,e).alt,o=[0,-90];for(let l=2;l<=1440;l+=2){let c=new Date(+n+l*6e4),h=En(c,t,e).alt;a<-.833&&h>=-.833&&!i&&(i=+c),a>=-.833&&h<-.833&&(r=+c),h>o[1]&&(o=[+c,h]),a=h}return{rise:i,set:r,noon:o[0],maxAlt:o[1]}}var ti=class{constructor(t,e,n){this.card=t,this.cfg=e,this.el=n,this.cache={}}get hass(){return this.card._hass}st(t){return this.card._st(t)}now(){return this.card._now()}head(t,e){return`<header class="ph"><div><div class="title">${ut(t)}</div><div class="sub">${ut(e||"")}</div></div><div class="clock"><div class="time ptime"></div><div class="date pdate"></div></div></header>`}panel(t,e,n,i=""){return`<section class="glass pn ${t}">${e?`<div class="pt"><span>${e}</span>${i}</div>`:""}${n}</section>`}tile(t,e,n,i){return`<div class="glass tile" data-k="${t}" tabindex="0"><div class="ic" style="color:${i}">${ne(e)}</div><div class="txt"><div class="name">${ut(n)}</div><div class="val"><span class="v">\u2014</span><span class="u"></span></div><div class="sec"></div></div></div>`}setTile(t,e,n,i){let r=this.el.querySelector(`.tile[data-k="${t}"]`);r&&(r.querySelector(".v").textContent=e,r.querySelector(".u").textContent=n||"",r.querySelector(".sec").textContent=i||"")}fmtEnt(t,e){let n=this.st(t),i=ln(n);if(i==null)return{v:n?n.state:"\u2014",u:"",n:null};let r=n.attributes.unit_of_measurement||"",a=i;return r==="W"&&Math.abs(i)>=1e3&&(a=i/1e3,r="kW"),{v:Ct(a,e??(Math.abs(a)>=100?0:Math.abs(a)<10?2:1)),u:r,n:i}}w(t){let e=this.el.querySelector(t);return e?Math.max(200,e.clientWidth):600}onClickMore(t,e){let n=this.el.querySelector(t);n&&e&&n.addEventListener("click",()=>this.card._moreInfo(e))}async history(t,e){let n="h"+t,i=this.cache[n];if(i&&Date.now()-i.ts<5*6e4)return i.pts;let r=[];try{if(this.hass?.demoHistory)r=this.hass.demoHistory(t,e);else if(this.hass?.callApi){let a=await this.hass.callApi("GET",`history/period/${new Date(e).toISOString()}?filter_entity_id=${encodeURIComponent(t)}&minimal_response&no_attributes`),o=this.st(t)?.attributes.unit_of_measurement==="kW";r=(a&&a[0]||[]).map(l=>[new Date(l.last_changed||l.lu*1e3).getTime(),Number(l.state??l.s)*(o?1e3:1)]).filter(l=>!isNaN(l[1]))}}catch{r=[]}return this.cache[n]={ts:Date.now(),pts:r},r}async daily(t,e){let n="d"+t.join()+e,i=this.cache[n];if(i&&Date.now()-i.ts<15*6e4)return i.res;let r=new Date(this.now());r.setHours(0,0,0,0);let a=new Date(+r-e*864e5),o={};try{let l={type:"recorder/statistics_during_period",start_time:a.toISOString(),end_time:r.toISOString(),statistic_ids:t,period:"day",types:["change","max"]},c=this.hass?.demoWS?this.hass.demoWS(l):this.hass?.callWS?await this.hass.callWS(l):{};for(let h of t)o[h]=(c[h]||[]).map(d=>({t:typeof d.start=="number"?d.start:Date.parse(d.start),v:d.change??d.max}))}catch{o={}}return this.cache[n]={ts:Date.now(),res:o},o}_wind(){let t=this.cfg,e=this.st(t.weather)?.attributes||{},n=t.wind_direction?eh(this.st(t.wind_direction)?.state):null;if(n==null){let p=this.st(t.wind_bearing||t.weather);n=eh(p?.attributes?.wind_bearing??(p&&p.state!==""&&!isNaN(Number(p.state))?p.state:null))}let i=p=>{let f=Qc.findIndex((x,m)=>p<(x+(Qc[m+1]??999))/2);return f<0?12:f},r=ln(this.st(t.wind_speed)),a=ln(this.st(t.wind_kmh)),o=ln(this.st(t.wind_gust)),l=this.st(t.wind_speed)?.attributes.unit_of_measurement;r!=null&&l&&/km|m\/s|kn/.test(l)&&(a=a??(l==="m/s"?r*3.6:l==="kn"?r*1.852:r),r=null),a==null&&e.wind_speed!=null&&(a=Number(e.wind_speed)*(e.wind_speed_unit==="m/s"?3.6:1)),r==null&&a!=null&&(r=i(a)),a==null&&r!=null&&(a=Qc[Math.min(12,Math.round(r))]),o==null&&e.wind_gust_speed!=null&&(o=Number(e.wind_gust_speed));let c=ln(this.st(t.wind_sea_angle)),h=c==null?null:[[135,"#d4a24c","aflandig"],[105,"#e0c48a","schuin aflandig"],[75,"#bdbdbd","langs de kust"],[45,"#81d4fa","schuin aanlandig"],[0,"#29b6f6","aanlandig"]].find(p=>c>=p[0]),d=this.st(t.wind_type),u=d&&!["unknown","unavailable",""].includes(d.state)?d.state:h?.[2];return{b:r!=null?Math.round(r):null,deg:n,kmh:a,gust:o,ang:c,color:h?.[1]||"#7fd1ff",type:u}}compass(){let t=this.el.querySelector(".compass");if(!t)return;let{b:e,deg:n,kmh:i,gust:r,color:a,type:o}=this._wind(),l=58,c=70,h=Array.from({length:16},(f,x)=>{let m=x*22.5*Math.PI/180,g=x%4===0?l-9:l-5;return`<line x1="${c+Math.sin(m)*g}" y1="${c-Math.cos(m)*g}" x2="${c+Math.sin(m)*(l-1)}" y2="${c-Math.cos(m)*(l-1)}"/>`}).join(""),d=[["N",0,"#e57373"],["O",90,"rgba(255,255,255,.6)"],["Z",180,"rgba(255,255,255,.6)"],["W",270,"#4fc3f7"]].map(([f,x,m])=>{let g=x*Math.PI/180;return`<text x="${c+Math.sin(g)*(l-18)}" y="${c+4-Math.cos(g)*(l-18)}" text-anchor="middle" fill="${m}">${f}</text>`}).join(""),u=this.cfg.compass_image?`<clipPath id="cc"><circle cx="${c}" cy="${c}" r="${l}"/></clipPath><image href="${ut(this.cfg.compass_image)}" x="${c-l}" y="${c-l}" width="${2*l}" height="${2*l}" clip-path="url(#cc)" preserveAspectRatio="xMidYMid slice" opacity=".55" onerror="this.remove()"/>`:"",p=n!=null?`<g transform="rotate(${n} ${c} ${c})"><path d="M${c} ${c-l+26} L${c-9} ${c-l-2} L${c} ${c-l+4} L${c+9} ${c-l-2} Z" fill="${a}" style="filter:drop-shadow(0 0 6px ${a})"/><line x1="${c}" y1="${c-l+26}" x2="${c}" y2="${c-22}" stroke="${a}" stroke-width="2" stroke-dasharray="2 3" opacity=".7"/></g>`:"";t.innerHTML=`<svg viewBox="0 0 140 140" class="cmp">${u}<circle cx="${c}" cy="${c}" r="${l}" fill="none" stroke="${a}" stroke-width="3" opacity=".85"/><g class="tk">${h}</g>${d}${p}<circle cx="${c}" cy="${c}" r="20" fill="#1b2232" stroke="rgba(255,255,255,.15)"/><text x="${c}" y="${c+6}" text-anchor="middle" class="bf">${e??"\u2014"}</text></svg>
      <div class="wtxt"><div class="big2">${e!=null?`${e} Bft`:"\u2014"}</div><div class="sec">${e!=null?Ey[Math.min(12,e)]:""}${n!=null?` \xB7 uit het ${Mi(n)}`:""}</div>
      <div class="sec">${i!=null?`${Ct(i,0)} km/u`:""}${r!=null?` \xB7 stoten ${Ct(r,0)} km/u`:""}</div>${o?`<div class="wtype" style="color:${a};border-color:${a}">${ut(o)}</div>`:""}</div>`}destroy(){this._ro?.disconnect()}watchSize(){this._ro=new ResizeObserver(()=>{clearTimeout(this._rt),this._rt=setTimeout(()=>this.draw?.(),120)}),this._ro.observe(this.el)}},nh=class extends ti{render(){let t=this.cfg;this.range=this.range||14,this.ym=this.ym||"el",this.el.innerHTML=this.head(t.name||"Energie","Stroom, gas en zonnepanelen")+`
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
      </div>`;let e={power:t.power,el:t.electricity_today,gas:t.gas_today,sol:t.solar_today};for(let[n,i]of Object.entries(e))this.onClickMore(`.tile[data-k="${n}"]`,i);this.el.querySelectorAll(".seg button").forEach(n=>n.addEventListener("click",()=>{let i=this.el.closest(".dash")?.scrollTop??this.el.scrollTop;n.dataset.g==="range"?this.range=+n.dataset.v:(this.ym=n.dataset.v,this.hidden=new Set),this.render(),this.update(),this.el.scrollTop=i})),this.watchSize(),this.load()}seg(t="range",e=[[7,"7 dagen"],[14,"14 dagen"],[30,"30 dagen"]],n=this.range){return`<div class="seg">${e.map(([i,r])=>`<button data-g="${t}" data-v="${i}" class="${n===i?"on":""}">${r}</button>`).join("")}</div>`}hasStats(){let t=this.cfg;return!!(t.electricity_stats||t.gas_stats||t.history_before)}notes(t){let e=(n,i)=>`<table class="nt"><thead><tr>${n.map(r=>`<th>${ut(r)}</th>`).join("")}</tr></thead><tbody>${i.map(r=>`<tr>${[].concat(r.when??r[0],r.what??r[1],r.effect??r[2]??[]).slice(0,n.length).map(a=>`<td>${ut(a)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;return`<div class="notes">${t.changes?`<div>${e(["Wanneer","Wijziging","Effect"],t.changes)}</div>`:""}${t.away?`<div><div class="nsub">Afwezig (lager verbruik in die periode)</div>${e(["Wanneer","Reis"],t.away)}</div>`:""}</div>`}async dayMap(t,e,n){let i=this.cfg,r=[].concat(i[(t==="el"?"electricity":"gas")+"_stats"]||[]),a=i.history_before||{},o=a[t==="el"?"electricity":"gas"];if(!r.length&&!o)return null;let l=`m${t}${e}-${n}`;if(this.cache[l]&&Date.now()-this.cache[l].ts<30*6e4)return this.cache[l].m;let c=a.date?new Date(a.date+"T00:00:00").getTime():-1/0,h={type:"recorder/statistics_during_period",start_time:new Date(e).toISOString(),end_time:new Date(n).toISOString(),statistic_ids:[...r,...o?[o]:[]],period:"day",types:["change"]},d=new Map;try{let u=this.hass?.demoWS?this.hass.demoWS(h):this.hass?.callWS?await this.hass.callWS(h):{},p=(f,x)=>(u[f]||[]).forEach(m=>{let g=typeof m.start=="number"?m.start:Date.parse(m.start);if(g<c===x&&m.change!=null){let b=new Date(g);b.setHours(0,0,0,0),d.set(+b,(d.get(+b)||0)+m.change)}});r.forEach(f=>p(f,!1)),o&&p(o,!0)}catch{}return this.cache[l]={ts:Date.now(),m:d},d}async loadYears(){let t=new Date(this.now()),e=this.ym||"el",n,i=+t,r=[],a;if(e==="el"){let h=t.getMonth()>=6?t.getFullYear():t.getFullYear()-1;n=+new Date(h-2,9,1),a=["okt","nov","dec","jan","feb","mrt","apr"],r=[2,1,0].map(d=>({y:h-d,s0:+new Date(h-d,9,1),name:`${String(h-d).slice(2)}/${String(h-d+1).slice(2)}`,vals:Array(7).fill(null)}));var o=await this.dayMap("el",n,i);if(!o)return;for(let[d,u]of o){let p=new Date(d),f=r.find(m=>p>=new Date(m.y,9,1)&&p<new Date(m.y+1,4,1));if(!f)continue;let x=(p.getFullYear()-f.y)*12+p.getMonth()-9;f.vals[x]=(f.vals[x]||0)+u}}else{let h=t.getFullYear();n=+new Date(h-2,0,1),a=["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],r=[2,1,0].map(u=>({y:h-u,s0:+new Date(h-u,0,1),name:String(h-u),vals:Array(12).fill(null)}));var o=await this.dayMap("gas",n,i);if(!o)return;for(let[u,p]of o){let f=new Date(u),x=r.find(m=>m.y===f.getFullYear());x&&(x.vals[f.getMonth()]=(x.vals[f.getMonth()]||0)+p)}}["#90a4ae","#ffa726","#43a047"].forEach((h,d)=>{r[d].color=h});let l=r[r.length-1],c=Math.floor((+t-l.s0)/864e5);for(let h of r){let d=new Date(h.s0),u=new Date(d);u.setDate(u.getDate()+c);let p=0,f=0,x=1/0;for(let[m,g]of o)m<h.s0||!(e==="el"?m<+new Date(h.y+1,4,1):new Date(m).getFullYear()===h.y)||(p+=g,m<+u&&(f+=g),x=Math.min(x,m));Object.assign(h,{tot:p,same:f,complete:x-h.s0<3*864e5})}this.years={mode:e,cats:a,series:r,unit:e==="el"?"kWh":"m\xB3",until:new Date(l.s0+c*864e5)},this.drawYears()}drawYears(){let t=this.years,e=this.el.querySelector('[data-ch="years"]');if(!e||!t)return;this.hidden=this.hidden||new Set;let n=this.el.querySelector(".ylg");n.innerHTML=t.series.map((l,c)=>`<button data-i="${c}" class="${this.hidden.has(c)?"off":""}"><i style="background:${l.color}"></i>${ut(l.name)}</button>`).join("")+"<span>Tik om een "+(t.mode==="el"?"seizoen":"jaar")+" aan of uit te zetten</span>",n.querySelectorAll("button").forEach(l=>l.addEventListener("click",()=>{let c=+l.dataset.i;this.hidden.has(c)?this.hidden.delete(c):this.hidden.add(c),this.drawYears()}));let i=t.series.filter((l,c)=>!this.hidden.has(c));e.innerHTML=Ay(this.w('[data-ch="years"]'),300,t.cats,i,{dec:t.mode==="el"?0:1,minLabel:t.mode==="el"?120:6});let r=t.series[t.series.length-1],a=t.until.toLocaleDateString("nl-NL",{day:"numeric",month:"short"}),o=t.series.map((l,c)=>{let h=c===t.series.length-1,d=!h&&l.complete&&l.same>0?Math.round((r.same-l.same)/l.same*100):null;return`<tr><td><i style="background:${l.color}"></i>${ut(l.name)}</td><td>${l.tot?Ct(l.tot,0)+" "+t.unit:"\u2014"}${l.tot&&!l.complete?' <span class="nowtag">onvolledig</span>':""}</td><td>${l.same?Ct(l.same,0)+" "+t.unit:"\u2014"}</td><td>${h?'<span class="nowtag">lopend</span>':d!=null?`<span class="${d>0?"more":"less"}">nu ${d>0?"+":""}${d}%</span>`:""}</td></tr>`}).join("");this.el.querySelector(".ytot").innerHTML=`<table class="tt"><thead><tr><th>${t.mode==="el"?"Seizoen":"Jaar"}</th><th>Totaal</th><th>Zelfde periode (t/m ${a})</th><th>Verschil</th></tr></thead><tbody>${o}</tbody></table>`}async load(){let t=this.cfg,e=new Date(this.now());e.setHours(0,0,0,0),this.pw=t.power?await this.history(t.power,+e):[];let n=[t.electricity_today,t.gas_today].filter(Boolean);this.days=n.length?await this.daily(n,this.range):{};for(let[i,r]of[["el",t.electricity_today],["gas",t.gas_today]]){let a=await this.dayMap(i,+e-this.range*864e5,+e);a&&a.size&&(this.days[r]=[...a].map(([o,l])=>({t:o,v:l})))}this.hasStats()&&this.loadYears(),this._lt=Date.now(),this.draw(),this.update()}update(){let t=this.cfg,e=this.card._solarCfg();this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.load());let n=this.fmtEnt(t.power,0);this.setTile("power",n.v,n.u,n.n!=null&&n.n<0?"teruglevering":"afname van het net");let i=this.fmtEnt(t.electricity_today,2);this.setTile("el",i.v,i.u,this._cmp("el",i.n,"kWh"));let r=this.fmtEnt(t.gas_today,2);if(this.setTile("gas",r.v,r.u,this._cmp("gas",r.n,"m\xB3")),t.solar_today){let c=this.fmtEnt(t.solar_today,2);this.setTile("sol",c.v,c.u,"")}else if(e){let c=Bs(this.now(),e);this.setTile("sol",Ct(Hs(c,+this.now()),2),"kWh",`van ${Ct(Hs(c),1)} kWh bij heldere lucht`)}let a=(t.devices||[]).map(c=>({...c,n:ln(this.st(c.entity))??0})).sort((c,h)=>h.n-c.n),o=Math.max(50,...a.map(c=>c.n)),l=this.el.querySelector(".devs");l&&(l.innerHTML=a.map(c=>`<div class="dev" data-e="${ut(c.entity)}"><div class="dn"><span>${ut(c.name)}</span><b>${c.n>=1e3?Ct(c.n/1e3,2)+" kW":Ct(c.n,0)+" W"}</b></div><div class="db"><i style="width:${Math.min(100,c.n/o*100)}%;${c.n<1?"opacity:.25":""}"></i></div></div>`).join("")||'<div class="empty">Voeg <code>devices</code> toe in de configuratie.</div>',l.querySelectorAll(".dev").forEach(c=>c.addEventListener("click",()=>this.card._moreInfo(c.dataset.e))))}_cmp(t,e,n){let i=t==="el"?this.cfg.electricity_today:this.cfg.gas_today,r=(this.days?.[i]||[]).map(o=>o.v).filter(o=>o!=null);if(!r.length||e==null)return"";let a=r.reduce((o,l)=>o+l,0)/r.length;return`gemiddeld ${Ct(a,1)} ${n} per dag`}draw(){this.drawYears();let t=this.cfg,e=+this.now(),n=new Date(e);n.setHours(0,0,0,0);let i=this.card._solarCfg(),r=this.el.querySelector('[data-ch="day"]');if(r){let a=[{pts:this.pw||[],color:"#7fd1ff",fill:.35,step:!0}];i&&a.push({pts:Bs(e,i,15),color:"#ffc857",fill:.18,dash:!0}),r.innerHTML=Xu(this.w('[data-ch="day"]'),210,{x0:+n,x1:+n+864e5,series:a,now:e,fmt:o=>o>=1e3?Ct(o/1e3,1)+"k":Ct(o,0),xticks:[0,3,6,9,12,15,18,21,24].map(o=>[+n+o*36e5,String(o).padStart(2,"0")])})}for(let[a,o,l,c,h]of[["el",t.electricity_today,"#ffd27a","kWh",1],["gas",t.gas_today,"#ff9f6b","m\xB3",1]]){let d=this.el.querySelector(`[data-ch="${a}"]`);if(!d)continue;let u=this.days?.[o]||[],p=ln(this.st(o)),f=[];for(let b=this.range-1;b>=0;b--){let v=+n-(b+1)*864e5,_=u.find(T=>Math.abs(T.t-v)<6*36e5);f.push({label:new Date(v).toLocaleDateString("nl-NL",{day:"numeric",month:this.range>14?"numeric":"short"}).replace(".",""),title:new Date(v).toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"}),v:_?.v??null})}f.push({label:"vandaag",v:p,hi:!0}),d.innerHTML=Ty(this.w(`[data-ch="${a}"]`),180,f,{color:l,fmt:b=>Ct(b,Number.isInteger(Math.round(b*1e3)/1e3)?0:1),top:b=>Ct(b,2)});let x=f.slice(0,-1).map(b=>b.v).filter(b=>b!=null),m=x.reduce((b,v)=>b+v,0),g=this.el.querySelector(`.sum[data-s="${a}"]`);g&&(g.innerHTML=x.length?`Totaal ${this.range} dagen: <b>${Ct(m,h)} ${c}</b> \xB7 gemiddeld <b>${Ct(m/x.length,2)} ${c}</b> per dag`:"Nog geen statistieken beschikbaar")}}},ih=class extends ti{render(){let t=this.cfg;this.el.innerHTML=this.head(t.name||"Weer",t.subtitle||"Egmond aan Zee")+`
      <div class="grid g4">
        ${this.panel("s2 wnow","",'<div class="now"></div>')}
        ${this.panel("s1 wwind","Wind op het strand",'<div class="compass"></div>')}
        ${this.panel("s1 wsun","Zon",'<div class="sunbox"></div>')}
        ${this.panel("s3 whour","Komende 24 uur",'<div class="hrs"></div><div class="ch" data-ch="hr"></div>')}
        ${this.panel("s1 wmoon","Maan",'<div class="moonbox"></div>')}
        ${this.panel("s4 wdays","Komende dagen",'<div class="days"></div>')}
        ${t.wind_kmh||t.wind_gust?this.panel("s4 whist","Wind afgelopen 24 uur",'<div class="ch" data-ch="wh"></div><div class="lg"><i style="background:#7fd1ff"></i>Wind <i style="background:#ffa94d"></i>Stoten <span class="whs"></span></div>'):""}
      </div>`,this.onClickMore(".wnow",t.weather),this.onClickMore(".wwind",t.wind_type||t.wind_speed||t.weather),this.onClickMore(".wsun",t.sun||"sun.sun"),this.watchSize(),this.subscribe(),this.loadWind()}async loadWind(){let t=this.cfg,e=+this.now()-24*36e5;this.wh={kmh:t.wind_kmh?await this.history(t.wind_kmh,e):[],gust:t.wind_gust?await this.history(t.wind_gust,e):[]},this._lt=Date.now(),this.drawWind()}drawWind(){let t=this.el.querySelector('[data-ch="wh"]');if(!t||!this.wh)return;let e=+this.now(),n=e-24*36e5,i=new Date(n);i.setMinutes(0,0,0);let r=[];for(let c=+i+36e5;c<=e;c+=36e5)new Date(c).getHours()%3===0&&r.push([c,String(new Date(c).getHours()).padStart(2,"0")+":00"]);t.innerHTML=Xu(this.w('[data-ch="wh"]'),170,{x0:n,x1:e,now:e,series:[{pts:this.wh.kmh,color:"#7fd1ff",fill:.3},{pts:this.wh.gust,color:"#ffa94d",width:1.6}],fmt:c=>Ct(c,0),xticks:r});let a=Math.max(0,...this.wh.gust.map(c=>c[1])),o=this.wh.kmh.length?this.wh.kmh.reduce((c,h)=>c+h[1],0)/this.wh.kmh.length:null,l=this.el.querySelector(".whs");l&&(l.innerHTML=`${o!=null?`\xB7 gemiddeld <b>${Ct(o,0)} km/u</b>`:""}${a?` \xB7 hardste stoot <b>${Ct(a,0)} km/u</b>`:""}`)}async subscribe(){this.unsub();let t=this.cfg.weather;if(!t)return;let e=this.hass?.connection,n=async i=>{if(this.hass?.demoForecast){this.fc={...this.fc,[i]:this.hass.demoForecast(i)},this.draw();return}if(e?.subscribeMessage)try{let r=await e.subscribeMessage(a=>{this.fc={...this.fc,[i]:a.forecast||[]},this.draw()},{type:"weather/subscribe_forecast",forecast_type:i,entity_id:t});this._unsubs.push(r)}catch{}};this._unsubs=[],this.fc={daily:this.st(t)?.attributes.forecast||[]},await n("daily"),await n("hourly")}unsub(){(this._unsubs||[]).forEach(t=>{try{t()}catch{}}),this._unsubs=[]}destroy(){super.destroy(),this.unsub()}update(){let t=this.cfg,e=this.st(t.weather),n=e?.attributes||{},i=this.st(t.sun||"sun.sun")?.state==="below_horizon",r=ln(this.st(t.temperature))??n.temperature,a=this.el.querySelector(".now");if(a){let o=(this.fc?.daily||[])[0];a.innerHTML=`<div class="nowl">${Si(e?.state,i)}<div><div class="big">${r!=null?Ct(r,1):"\u2014"}<span>\xB0C</span></div><div class="cond">${ut(Dr[e?.state]||e?.state||"")}${o?` \xB7 max ${Ct(o.temperature,0)}\xB0 min ${Ct(o.templow??o.temperature,0)}\xB0`:""}</div></div></div>
        <div class="facts">
          ${n.humidity!=null?`<div>${ne("drop")}<span>Vocht</span><b>${Ct(n.humidity,0)} %</b></div>`:""}
          ${n.pressure!=null?`<div>${ne("gauge")}<span>Luchtdruk</span><b>${Ct(n.pressure,0)} hPa</b></div>`:""}
          ${o?.precipitation!=null?`<div>${ne("water")}<span>Neerslag vandaag</span><b>${Ct(o.precipitation,1)} mm</b></div>`:""}
          ${n.uv_index!=null?`<div>${ne("sun")}<span>UV-index</span><b>${Ct(n.uv_index,0)}</b></div>`:""}
          ${n.visibility!=null?`<div>${ne("wave")}<span>Zicht</span><b>${Ct(n.visibility,0)} km</b></div>`:""}
        </div>`}this.compass(),this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.loadWind()),this.sun(),this.moon()}sun(){let t=this.el.querySelector(".sunbox");if(!t)return;let e=this.hass?.config||{},n=e.latitude??52.62,i=e.longitude??4.63,r=+this.now(),a=uh(r,n,i),o=En(new Date(r),n,i),l=200,c=92,h=a.rise&&a.set?Math.max(0,Math.min(1,(r-a.rise)/(a.set-a.rise))):0,d=16+h*(l-32),u=c-14-Math.sin(h*Math.PI)*(c-30),p=r>a.rise&&r<a.set,f=a.set-a.rise,x=Math.floor(f/36e5),m=Math.round(f%36e5/6e4);t.innerHTML=`<svg viewBox="0 0 ${l} ${c}" class="sarc"><line x1="6" x2="${l-6}" y1="${c-14}" y2="${c-14}" class="hz"/><path d="M16 ${c-14} Q ${l/2} ${-c+42} ${l-16} ${c-14}" class="arc0"/>${p?`<circle cx="${d}" cy="${u}" r="7" fill="#ffc857" class="sdot"/>`:""}</svg>
      <div class="srow"><div><span>Op</span><b>${a.rise?Tn(a.rise):"\u2014"}</b></div><div><span>Onder</span><b>${a.set?Tn(a.set):"\u2014"}</b></div><div><span>Daglicht</span><b>${x}u ${m}m</b></div></div>
      <div class="sec c">${p?`Nu ${Ct(o.alt,0)}\xB0 boven de horizon`:`Hoogste stand vandaag ${Ct(a.maxAlt,0)}\xB0`}</div>`}moon(){let t=this.el.querySelector(".moonbox");if(!t)return;let e=+this.now(),n=Cy(e),i=(1-Math.cos(2*Math.PI*n))/2,r=o=>{let l=(o-n+1)%1*fo;return l<.5&&(l+=fo),new Date(e+l*864e5)},a=o=>o.toLocaleDateString("nl-NL",{weekday:"short",day:"numeric",month:"short"});t.innerHTML=`<div class="mrow">${Iy(n)}<div><div class="big2">${ut(Py(n))}</div><div class="sec">${Ct(i*100,0)}% verlicht</div></div></div>
      <div class="srow"><div><span>Volle maan</span><b>${a(r(.5))}</b></div><div><span>Nieuwe maan</span><b>${a(r(0))}</b></div></div>`}draw(){this.drawWind(),this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.loadWind());let t=this.st(this.cfg.sun||"sun.sun")?.state==="below_horizon",e=(this.fc?.hourly||[]).filter(o=>Date.parse(o.datetime)>=+this.now()-36e5).slice(0,25),n=this.el.querySelector(".hrs"),i=this.el.querySelector('[data-ch="hr"]');if(n&&i)if(e.length>1){let o=this.w('[data-ch="hr"]'),l=Date.parse(e[0].datetime),c=Date.parse(e[e.length-1].datetime),h=o<560?4:3;n.innerHTML=e.filter((S,w)=>w%h===0).map(S=>{let w=Date.parse(S.datetime),E=new Date(w).getHours();return`<div style="left:${40+(w-l)/(c-l)*(o-50)}px"><div class="hh">${String(E).padStart(2,"0")}</div>${Si(S.condition,E<8||E>17)}<b>${Ct(S.temperature,0)}\xB0</b></div>`}).join("");let d=e.map(S=>[Date.parse(S.datetime),S.temperature]),u=e.map(S=>[Date.parse(S.datetime),S.precipitation||0]),p=Math.floor(Math.min(...d.map(S=>S[1]))-1),f=Math.ceil(Math.max(...d.map(S=>S[1]))+1),x=Math.max(2,...u.map(S=>S[1])),m={l:40,r:10,t:8,b:20},g=130,b=S=>m.l+(S-l)/(c-l)*(o-m.l-m.r),v=S=>m.t+(1-(S-p)/(f-p))*(g-m.t-m.b),_=S=>g-m.b-S/x*(g-m.t-m.b)*.7,T=Math.max(3,(o-50)/e.length*.6),A=`<svg width="${o}" height="${g}" class="chart">`;for(let S=0;S<=3;S++){let w=p+(f-p)*S/3,E=v(w);A+=`<line class="gl" x1="${m.l}" x2="${o-m.r}" y1="${E}" y2="${E}"/><text class="yt" x="${m.l-6}" y="${E+3.5}" text-anchor="end">${Ct(w,0)}\xB0</text>`}A+=u.map(([S,w])=>w>0?`<rect x="${b(S)-T/2}" y="${_(w)}" width="${T}" height="${g-m.b-_(w)}" rx="2" fill="#6fb2ff" opacity=".75"><title>${Ct(w,1)} mm</title></rect>`:"").join("");let C=d.map(([S,w],E)=>`${E?"L":"M"}${b(S).toFixed(1)} ${v(w).toFixed(1)}`).join(" ");A+=`<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb26b" stop-opacity=".35"/><stop offset="1" stop-color="#ffb26b" stop-opacity="0"/></linearGradient></defs><path d="${C} L${b(c)} ${g-m.b} L${b(l)} ${g-m.b}Z" fill="url(#tg)"/><path d="${C}" fill="none" stroke="#ffb26b" stroke-width="2.2"/>`;let L=u.reduce((S,w)=>S+w[1],0);A+=`<text class="xt" x="${o-m.r}" y="${g-5}" text-anchor="end">${L>0?`${Ct(L,1)} mm regen verwacht`:"droog"}</text></svg>`,i.innerHTML=A}else n.innerHTML="",i.innerHTML='<div class="empty">Geen uurverwachting beschikbaar voor deze weer-entity.</div>';let r=(this.fc?.daily||[]).slice(0,7),a=this.el.querySelector(".days");if(a)if(r.length){let o=Math.min(...r.map(h=>h.templow??h.temperature)),l=Math.max(...r.map(h=>h.temperature)),c=Math.max(1,l-o);a.innerHTML=r.map((h,d)=>{let u=new Date(h.datetime),p=h.templow??h.temperature;return`<div class="day"><div class="dname">${d===0?"Vandaag":u.toLocaleDateString("nl-NL",{weekday:"short"})}</div>${Si(h.condition,!1)}<div class="tr"><span>${Ct(p,0)}\xB0</span><div class="rgb"><i style="left:${(p-o)/c*100}%;right:${100-(h.temperature-o)/c*100}%"></i></div><b>${Ct(h.temperature,0)}\xB0</b></div><div class="dmeta">${h.precipitation?`${Ct(h.precipitation,1)} mm`:"droog"}${h.wind_speed!=null?` \xB7 ${Mi(eh(h.wind_bearing)??0)} ${Ct(h.wind_speed,0)}`:""}</div></div>`}).join("")}else a.innerHTML='<div class="empty">Geen dagverwachting beschikbaar.</div>'}};function Ly(s,t,{x0:e,x1:n,fc:i,astro:r,past:a,now:o,events:l}){let c={l:44,r:12,t:26,b:22},h=[...i,...r,...a].filter(_=>_[0]>=e&&_[0]<=n).map(_=>_[1]),d=Math.min(-100,Math.floor((Math.min(...h,0)-10)/50)*50),u=Math.max(150,Math.ceil((Math.max(...h,0)+25)/50)*50),p=_=>c.l+(_-e)/(n-e)*(s-c.l-c.r),f=_=>c.t+(1-(_-d)/(u-d))*(t-c.t-c.b),x=`<svg width="${s}" height="${t}" class="chart">`;for(let _=d;_<=u;_+=50)x+=`<line class="gl" x1="${c.l}" x2="${s-c.r}" y1="${f(_)}" y2="${f(_)}"/><text class="yt" x="${c.l-6}" y="${f(_)+3.5}" text-anchor="end">${_}</text>`;x+=`<text class="yt" x="4" y="${c.t-12}">cm NAP</text>`,x+=`<line x1="${c.l}" x2="${s-c.r}" y1="${f(0)}" y2="${f(0)}" stroke="#9e9e9e" stroke-dasharray="4 4" opacity=".7"/><text class="yt" x="${c.l+6}" y="${f(0)-4}">NAP</text>`;let m=s<560?6:(n-e)/36e5>20?3:2,g=new Date(e);g.setMinutes(0,0,0);for(let _=+g;_<=n;_+=36e5){let T=new Date(_);T.getHours()%m||_<e||(x+=`<text class="xt" x="${p(_)}" y="${t-6}" text-anchor="middle">${T.getHours()===0?T.toLocaleDateString("nl-NL",{weekday:"short"}):String(T.getHours()).padStart(2,"0")+":00"}</text>`)}let b=_=>_.filter(T=>T[0]>=e&&T[0]<=n).map((T,A)=>`${A?"L":"M"}${p(T[0]).toFixed(1)} ${f(T[1]).toFixed(1)}`).join(" "),v=(_,T,A)=>{let C=_.filter(S=>S[0]>=e&&S[0]<=n);if(C.length<2)return"";let L=b(C);return`<defs><linearGradient id="${T}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa3ff" stop-opacity="${A}"/><stop offset="1" stop-color="#4fa3ff" stop-opacity="0"/></linearGradient></defs><path d="${L} L${p(C[C.length-1][0])} ${t-c.b} L${p(C[0][0])} ${t-c.b}Z" fill="url(#${T})"/><path d="${L}" fill="none" stroke="#4fa3ff" stroke-width="2.2"/>`};x+=v(a,"tp",.18),x+=v(i.filter(_=>_[0]>=o-6e5),"tf",.38),r.length>1&&(x+=`<path d="${b(r)}" fill="none" stroke="#b0b8c4" stroke-width="1.3" stroke-dasharray="4 4"/>`);for(let _ of l){if(_.t<e||_.t>n)continue;let T=p(_.t),A=f(_.v),C=_.hw;x+=`<circle cx="${T}" cy="${A}" r="3.5" fill="#fff"/><text class="ev" x="${T}" y="${C?A-9:A+17}" text-anchor="middle">${C?"HW":"LW"} ${Tn(_.t)} \xB7 ${Math.round(_.v)}</text>`}return o>e&&o<n&&(x+=`<line x1="${p(o)}" x2="${p(o)}" y1="${c.t-6}" y2="${t-c.b}" stroke="#e53935" stroke-width="1.5"/><text x="${p(o)}" y="${c.t-10}" text-anchor="middle" class="nowt">Nu</text>`),x+"</svg>"}function fh(s){let t=[];for(let n=1;n<s.length-1;n++){let[i,r]=s[n],a=!0,o=!0;for(let l=n-1;l>=0&&i-s[l][0]<=54e5;l--)s[l][1]>r&&(a=!1),s[l][1]<r&&(o=!1);for(let l=n+1;l<s.length&&s[l][0]-i<=54e5;l++)s[l][1]>=r&&(a=!1),s[l][1]<=r&&(o=!1);(a||o)&&!t.some(l=>Math.abs(l.t-i)<3*36e5)&&t.push({t:i,v:r,hw:a})}return t}var po=s=>(s?.attributes?.Forecast||s?.attributes?.forecast||[]).map(t=>[Date.parse(t.Time??t.time??t.datetime),Number(t.Value??t.value)]).filter(t=>!isNaN(t[0])&&!isNaN(t[1])).sort((t,e)=>t[0]-e[0]),$u=(s,t)=>`https://www.youtube-nocookie.com/embed/${encodeURIComponent(s)}?autoplay=1&mute=1&controls=${t?1:0}&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${encodeURIComponent(s)}`,Dy=[["dolfijn",/^(Tursiops|Lagenorhynchus|Leucopleurus|Delphinus|Stenella|Grampus|Globicephala|Orcinus|Pseudorca)\b/i,/dolfijn|tuimelaar|griend|orka|zwaardwalvis/i],["walvis",/^(Megaptera|Balaenoptera|Physeter|Hyperoodon|Mesoplodon|Ziphius|Eubalaena|Delphinapterus|Monodon)\b/i,/walvis|bultrug|vinvis|potvis|butskop/i],["bruinvis",/^Phocoena\b/i,/bruinvis/i],["zeehond",/^(Phoca|Halichoerus|Pusa|Cystophora|Erignathus|Odobenus)\b/i,/zeehond|walrus/i]];function ky(s){let t=s?.attributes?.sightings;return Array.isArray(t)?t.map(e=>{let n=Dy.find(([,r,a])=>r.test(e.scientific||"")||a.test(e.species||"")),i=typeof e.ts=="number"?e.ts<1e12?e.ts*1e3:e.ts:Date.parse(e.observed_at||e.ts||"");return n?{...e,kind:n[0],t:isNaN(i)?null:i}:null}).filter(Boolean).sort((e,n)=>(n.t||0)-(e.t||0)):[]}var Ny={dolfijn:"Dolfijnen",walvis:"Walvissen",bruinvis:"Bruinvissen",zeehond:"Zeehonden"};function wi(s,t){if(!s)return"";let e=Math.round((t-s)/6e4);if(e<60)return`${Math.max(1,e)} min geleden`;if(e<12*60)return`${Math.round(e/60)} uur geleden`;let n=new Date(s),i=new Date(t);return i.setHours(0,0,0,0),`${+n>=+i?"vandaag":+n>=+i-864e5?"gisteren":n.toLocaleDateString("nl-NL",{weekday:"short",day:"numeric",month:"short"})} ${Tn(s)}`}var sh=class extends ti{render(){let t=this.cfg,e=t.webcams||[],n=[];e.forEach((i,r)=>{let a=i.group||"Webcams",o=n.find(l=>l.name===a);o||n.push(o={name:a,items:[]}),o.items.push(r)}),this.el.innerHTML=this.head(t.name||"Zee",t.subtitle||"Strand Egmond aan Zee")+`
      <div class="grid g4">
        ${this.panel("s3 stide",`${ne("wave")} Eb en vloed`,'<div class="tsum"></div><div class="ch" data-ch="tide"></div><div class="lg"><i style="background:#4fa3ff"></i>Verwacht, incl. wind <i style="background:#b0b8c4"></i>Astronomisch getij <i style="background:#e53935"></i>Nu</div>')}
        ${this.panel("s1 swind","Wind op het strand",'<div class="compass vert"></div>')}
        ${t.sightings?this.panel("s4 smam",`${ne("fin")} Gespot voor de kust`,'<div class="mam"></div>','<span class="matt">bron: waarneming.nl</span>'):""}
        ${n.map(i=>`<div class="gh s4">${ut(i.name)}</div>`+i.items.map(r=>this.panel("s2 cam",`${ne("camera")} ${ut(e[r].name||"Webcam")}`,`<div class="cbox" data-i="${r}"></div>`,`<button class="fs" data-i="${r}" title="Groot bekijken"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`)).join("")).join("")||this.panel("s4","Webcams",'<div class="empty">Nog geen webcams ingesteld. Zet ze onder <code>webcams</code> in de configuratie.</div>')}
      </div>`,this.el.querySelectorAll(".cbox").forEach(i=>{let r=e[+i.dataset.i];r.youtube?(i.style.backgroundImage=`url(https://i.ytimg.com/vi/${encodeURIComponent(r.youtube)}/hqdefault.jpg)`,i.innerHTML=`<iframe src="${$u(r.youtube)}" allow="autoplay; encrypted-media; picture-in-picture" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" title="${ut(r.name||"Webcam")}"></iframe>`):r.entity?(i.innerHTML='<img alt="">',i.addEventListener("click",()=>this.card._moreInfo(r.entity))):r.iframe?i.innerHTML=`<iframe src="${ut(r.iframe)}" allow="autoplay; fullscreen" loading="lazy" referrerpolicy="no-referrer"></iframe>`:r.url?i.innerHTML=`<img alt="" src="${ut(r.url)}">`:i.innerHTML='<div class="camph">'+ne("camera")+"<span>Webcam</span></div>"}),this.el.querySelectorAll(".fs").forEach(i=>i.addEventListener("click",r=>{r.stopPropagation(),this.big(e[+i.dataset.i])})),this.onClickMore(".swind",t.wind_type||t.wind_speed),this.onClickMore(".tsum",t.tide_now),this._mk=null,this.watchSize(),this.load()}big(t){let e=document.createElement("div");e.className="ovl";let n=t.youtube?$u(t.youtube,!0):ut(t.iframe||t.url||"");e.innerHTML=`<div class="ovw"><div class="ovh"><span>${ut(t.name||"Webcam")}</span><button class="x" title="Sluiten">\u2715</button></div><iframe src="${n}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;let i=()=>e.remove();e.addEventListener("click",r=>{(r.target===e||r.target.closest(".x"))&&i()}),this.el.getRootNode().querySelector(".root").appendChild(e),this._ovl=e}destroy(){super.destroy(),this._ovl?.remove()}async load(){this.cfg.tide_now&&(this.past=await this.history(this.cfg.tide_now,+this.now()-7*36e5)),this._lt=Date.now(),this.draw()}update(){this._lt&&Date.now()-this._lt>5*6e4&&(this._lt=Date.now(),this.load()),this.compass(),(this.cfg.webcams||[]).forEach((t,e)=>{let n=this.el.querySelector(`.cbox[data-i="${e}"] img`);if(n&&t.entity){let i=this.st(t.entity)?.attributes.entity_picture;i&&n.dataset.p!==i&&(n.dataset.p=i,n.src=i)}}),this.summary(),this.mammals()}mammals(){let t=this.el.querySelector(".mam");if(!t)return;let e=this.st(this.cfg.sightings),n=e?e.last_updated+e.state:"x",i=+this.now(),r=n+"|"+Math.floor(i/6e4);if(this._mk===r)return;if(this._mk=r,!e){t.innerHTML=`<div class="empty">Sensor <code>${ut(this.cfg.sightings)}</code> niet gevonden. Installeer de waarneming.nl-integratie (ha-waarneming) met soortgroep zoogdieren.</div>`;return}if(e.state==="unavailable"){t.innerHTML='<div class="empty">waarneming.nl is nu niet bereikbaar.</div>';return}let a=ky(e),o=e.attributes.days,l=e.attributes.radius_km,c=`${o?`afgelopen ${o===1?"24 uur":o+" dagen"}`:"recent"}${l?` \xB7 binnen ${Ct(l,0)} km`:""}`;if(!a.length){t.innerHTML=`<div class="mnone">${ne("fin")}<span>Niets gespot ${ut(c)}. Blijf kijken!</span></div>`;return}let h={};a.forEach(u=>{h[u.kind]=(h[u.kind]||0)+(Number(u.count)||1)});let d=["dolfijn","walvis","bruinvis","zeehond"];t.innerHTML=`<div class="chips mchips">${d.filter(u=>h[u]).map(u=>`<div class="${u==="dolfijn"||u==="walvis"?"hot":""}"><span>${Ny[u]}</span><b>${h[u]}</b></div>`).join("")}<div class="mspan"><span>Periode</span><b><small>${ut(c)}</small></b></div></div>
      <div class="mlist">${a.map(u=>`<a class="mrow ${u.kind}" ${u.url?`href="${ut(u.url)}" target="_blank" rel="noopener"`:""}><i></i><span class="mn"><b>${ut(u.species)}${Number(u.count)>1?` <small>\xD7 ${ut(u.count)}</small>`:""}</b><small>${ut(u.place||"")}${u.distance_km!=null?` \xB7 ${Ct(u.distance_km,1)} km`:""}</small></span><span class="mt">${ut(wi(u.t,i))}</span></a>`).join("")}</div>`}_tide(){let t=this.cfg,e=+this.now(),n=po(this.st(t.tide_forecast)),i=po(this.st(t.tide_astro_forecast)),r=ln(this.st(t.tide_now))??(n.length?n.reduce((d,u)=>Math.abs(u[0]-e)<Math.abs(d[0]-e)?u:d)[1]:null),a=n.find(d=>d[0]>=e+30*6e4),o=a&&r!=null?a[1]>r:null,l=ln(this.st(t.tide_astro_now)),c=[];for(let[d,u]of[[t.high_water,!0],[t.low_water,!1]]){let p=this.st(d),f=Date.parse(p?.attributes?.Expected_Peak_Time||"");p&&!isNaN(f)&&c.push({t:f,v:ln(p),hw:u})}let h=fh([...(this.past||[]).filter(d=>d[0]<(n[0]?.[0]??1/0)),...n]);return{fc:n,astro:i,cur:r,rising:o,surge:r!=null&&l!=null?r-l:null,evs:c.sort((d,u)=>d.t-u.t),ext:h,now:e}}summary(){let t=this.el.querySelector(".tsum");if(!t)return;let e=this.cfg,n=this._tide(),i=this.st(e.tide_phase)?.state,r=n.evs.length?n.evs:n.ext.filter(l=>l.t>n.now).slice(0,2),a=this.fmtEnt(e.sea_temperature,1);t.innerHTML=`<div class="tstat ${n.rising?"up":"down"}"><div class="tico">${n.rising==null?ne("wave"):n.rising?ne("up"):ne("down")}</div><div><div class="big2">${n.rising==null?ut(i||"\u2014"):n.rising?"Vloed":"Eb"}<span class="tsub">${n.rising==null?"":n.rising?" \xB7 opkomend":" \xB7 afgaand"}</span></div><div class="sec">${i&&n.rising!=null?ut(i)+" \xB7 ":""}${n.surge!=null?`wind-opzet ${n.surge>0?"+":""}${Ct(n.surge,0)} cm t.o.v. astronomisch`:""}</div></div></div>
      <div class="chips"><div><span>Waterstand nu</span><b>${n.cur!=null?Ct(n.cur,0):"\u2014"} <small>cm NAP</small></b></div>${r.map(l=>`<div><span>${l.hw?"Hoogwater":"Laagwater"}</span><b>${Tn(l.t)} <small>${l.v!=null?Ct(l.v,0)+" cm":""}</small></b></div>`).join("")}${e.sea_temperature?`<div class="seat"><span>Zeewater</span><b>${a.v} <small>${a.u||"\xB0C"}</small></b></div>`:""}</div>`;let o=t.querySelector(".seat");o&&o.addEventListener("click",l=>{l.stopPropagation(),this.card._moreInfo(e.sea_temperature)})}draw(){this.summary();let t=this.el.querySelector('[data-ch="tide"]');if(!t)return;let e=this._tide();if(!e.fc.length&&!(this.past||[]).length){t.innerHTML='<div class="empty">Geen getijverwachting gevonden. Controleer <code>tide_forecast</code> in de configuratie.</div>';return}let n=new Date(e.now);n.setMinutes(0,0,0);let i=+n-6*36e5,r=i+30*36e5,a=e.ext.map(o=>{let l=e.evs.find(c=>Math.abs(c.t-o.t)<72e5&&c.hw===o.hw);return l&&l.v!=null?l:o});t.innerHTML=Ly(this.w('[data-ch="tide"]'),250,{x0:i,x1:r,fc:e.fc,astro:e.astro,past:(this.past||[]).filter(o=>o[0]<=e.now),now:e.now,events:a})}},Xi={brandweer:{l:"Brandweer",c:"#ff6b5b",h:"Brandweer uitgerukt"},ambulance:{l:"Ambulance",c:"#ffc857",h:"Ambulance uitgerukt"},politie:{l:"Politie",c:"#5b9bff",h:"Politie uitgerukt"},knrm:{l:"KNRM",c:"#ff9a3c",h:"KNRM-reddingboot uitgerukt"}},th=s=>Xi[s]||{l:s||"Melding",c:"#b0b8c4",h:"Melding"},Ws={EAZ:"Egmond aan Zee",WAZ:"Wijk aan Zee",IJM:"IJmuiden",PET:"Petten",CAL:"Callantsoog",DHE:"Den Helder",TXO:"Texel",DCO:"De Cocksdorp",ZVT:"Zandvoort",ZAN:"Zandvoort",BLD:"Bloemendaal",HUI:"Huizen",MKN:"Marken",VOL:"Volendam",AND:"Andijk",MBK:"Medemblik",ENK:"Enkhuizen",HRN:"Hoorn",DOE:"Den Oever",NAZ:"Noordwijk",KAZ:"Katwijk",SCH:"Scheveningen",LLS:"Lelystad",URK:"Urk",TEH:"Terschelling",VLI:"Vlieland",AME:"Ameland",HAR:"Harlingen",LWO:"Lauwersoog",EEM:"Eemshaven"},Uy=["IJmuiden","Velsen-Noord","Velsen-Zuid","Wijk aan Zee","Beverwijk","Heemskerk","Castricum","Bakkum","Egmond aan Zee","Egmond-Binnen","Egmond aan den Hoef","Bergen aan Zee","Bergen","Schoorl","Groet","Hargen","Camperduin","Petten"],Fy=/contact kwc|graag contact|pager ?test|paging test|testbericht|proefalarm|testoproep|^prio\s*:/i,Gu=s=>String(s||"").replace(/^\s*\d{4}\s*[A-Z]{0,2}\s+/,"").toLowerCase().replace(/(^|[\s-])(\S)/g,(t,e,n)=>e+n.toUpperCase()).replace(/^Ij/,"IJ");function rh(s){let t=[];for(let e of String(s||"").split(/[\s,]+/)){let n=/^([A-Z]{3})(\d|khv|bi|bu|rba)?$/.exec(e);n&&Ws[n[1]]&&!t.includes(n[1])&&t.push(n[1])}return t}function zy(s){let t=s.pager_text||s.melding||"",e=Date.parse(s.published),n=/knrm/i.test(s.discipline||"")?"knrm":/brand/i.test(s.discipline||"")?"brandweer":/ambu/i.test(s.discipline||"")?"ambulance":/polit/i.test(s.discipline||"")?"politie":"anders",i=/^alarm ingetrokken/i.test(t),r="",a=[],o=null,l=/^prio\s*(\d)\s*:\s*(.*?)\s*\/\s*(.+)$/i.exec(t);if(l)o=+l[1],r=l[2],a=rh(l[3]);else if(i)a=rh(t.replace(/^alarm ingetrokken/i,""));else{let c=/^P\s?(\d)/.exec(t);o=c?+c[1]:null,r=t.replace(/^P\s?\d\s+/,"").replace(/^\([^)]*\)\s*/,"").replace(/^[A-Z]{3}-\d{2}\s*(\(\d+\)\s*)?/,"").replace(/(\s\d{6})+\s*$/,"");let h=Gu(s.city);r=r.replace(/\s+(WTR|Noordzee|Waddenzee|IJsselmeer|Markermeer)\b.*$/i,"").replace(/\s+\(A\d+\)\s*$/,""),h&&(r=r.replace(new RegExp(`\\s*${h}\\s*$`,"i"),""))}return{id:"pm"+(s.message_id||s.api_id||e),t:e,dienst:n,ing:i,codes:a,desc:r.trim(),prio:o,spoed:o===1,city:Gu(s.city),street:s.street||"",regio:s.regio_name||"",pager:t,src:"pm"}}function Oy(s){let t=Date.parse(s.tijd),e=rh(s.plaats);return{id:"112"+s.id,t,dienst:s.dienst,ing:!1,codes:e,desc:"",prio:null,spoed:!!s.spoed,uitleg:s.urgentie_uitleg,city:e.length?"":s.plaats||"",street:s.straat||"",regio:s.regio||"",url:s.url,incident:s.incident?.samenvatting,tekst:s.tekst,src:"112"}}var ah=class extends ti{render(){let t=this.cfg;this.el.innerHTML=this.head(t.name||"Alarm",t.subtitle||"De KNRM langs de kust en hulpdiensten in Egmond")+`
      <div class="grid g4">
        <section class="glass pn s4 astat"></section>
        ${this.panel("s2 aknrm",`${ne("boat")} ${ut(t.knrm_name||"KNRM IJmuiden \u2013 Petten")}`,'<div class="aboats"></div><div class="chips achips"></div><div class="alist"></div>','<span class="matt">bron: P2000 + AIS</span>')}
        ${this.panel("s2 aloc",`${ne("siren")} ${ut(t.local_name||"Egmond aan Zee")}`,'<div class="chips achips"></div><div class="alist"></div>','<span class="matt">bron: 112hier.nl</span>')}
      </div>`,this._k=null}_ids(t){return[].concat(t||[]).filter(Boolean)}_rx(t){let e=this.st(t)?.attributes?.ontvanger;return{storing:!!e?.storing,sinds:e?.storing_sinds}}_knrm(){let t=[],e=0;for(let l of this._ids(this.cfg.knrm)){let c=this.st(l);if(!c)continue;e++;let h=c.attributes||{};Array.isArray(h.meldingen)&&h.meldingen.length&&"published"in h.meldingen[0]?t.push(...h.meldingen.map(zy)):Array.isArray(h.meldingen)&&t.push(...h.meldingen.map(Oy))}t=t.filter(l=>!isNaN(l.t)&&l.dienst==="knrm"&&!Fy.test(l.pager||l.tekst||"")).sort((l,c)=>l.t-c.t);let n=[],i=(l,c)=>Math.abs(l.t-c.t)<30*6e4&&(l.codes.some(h=>c.codes.includes(h))||l.city&&(l.city===c.city||c.codes.some(h=>Ws[h]===l.city))||c.city&&l.codes.some(h=>Ws[h]===c.city)||l.src!==c.src&&l.desc===""&&c.desc===""&&l.city===c.city);for(let l of t){if(l.ing){let h=[...n].reverse().find(d=>l.t-d.t<54e5&&(!l.codes.length||d.codes.some(u=>l.codes.includes(u))));if(h){h.ing=!0,h.tIng=l.t;continue}}let c=[...n].reverse().find(h=>i(h,l));if(c){for(let h of l.codes)c.codes.includes(h)||c.codes.push(h);c.desc=c.desc||l.desc,c.city=c.city||l.city,c.street=c.street||l.street,c.url=c.url||l.url,c.spoed=c.spoed||l.spoed,c.prio=c.prio??l.prio,c.uitleg=c.uitleg||l.uitleg,c.n=(c.n||1)+1;continue}n.push({...l,codes:[...l.codes]})}let r=this._stations(),a=(this.cfg.knrm_places||Uy).map(l=>l.toLowerCase()),o=l=>l.codes.length?l.codes.some(c=>r.includes(c)):a.some(c=>(l.city||"").toLowerCase()===c||`${l.desc} ${l.street} ${l.tekst||""}`.toLowerCase().includes(c));return{found:e,items:n.filter(o).map(l=>({...l,codes:l.codes.filter(c=>r.includes(c)).concat(l.codes.filter(c=>!r.includes(c)))})).reverse()}}_stations(){return this.cfg.knrm_stations||["IJM","WAZ","EAZ","PET"]}async _aisLoad(t){let e=this.cfg.ais===!1?null:this.cfg.ais?.url||"https://alarmeringenp2000.nl/api/public/knrm";if(!e||this._aisBusy)return;let n=Date.now(),i=this.ais||(this.ais={trips:{},stations:null,tSt:0});if(!t&&n-i.tSt<6e4)return;this._aisBusy=!0;let r=this._stations(),a=async l=>{let c=await fetch(e+l);if(!c.ok)throw new Error(c.status);return c.json()},o=l=>new Date(l).toLocaleDateString("sv-SE",{timeZone:"Europe/Amsterdam"});try{let l=await a("/stations");i.stations=(l.data||[]).filter(h=>r.includes(h.station)),i.tSt=n,i.err=null;let c=Array.from({length:8},(h,d)=>o(n-d*864e5));for(let h of c){let d=i.trips[h];if(d&&(h!==c[0]||n-d.ts<12e4)&&(h!==c[1]||n-d.ts<30*6e4))continue;let u=await a(`/vaarten?dag=${h}`);i.trips[h]={ts:n,data:(u.data||[]).filter(p=>r.includes(p.station)||r.includes(p.naarStation))}}for(let h of Object.keys(i.trips))c.includes(h)||delete i.trips[h]}catch(l){i.err=String(l.message||l),i.tSt=n}this._aisBusy=!1,this._k=null,this.update()}_aisTrips(){return Object.values(this.ais?.trips||{}).flatMap(t=>t.data).map(t=>({...t,t0:Date.parse(t.vertrokken),t1:t.terug?Date.parse(t.terug):null})).filter(t=>!isNaN(t.t0)).sort((t,e)=>e.t0-t.t0)}_atSea(){let t=[];for(let e of this.ais?.stations||[])for(let n of e.boten||[])(n.vertrokken||!["aan_de_kade","niet_in_beeld"].includes(n.status))&&t.push({station:e.station,plaats:e.naam,boot:n.naam,t0:n.vertrokken?Date.parse(n.vertrokken):null});return t}_tripFor(t,e){return e.find(n=>(t.codes.includes(n.station)||Ws[n.station]===t.city)&&n.t0>=t.t-15*6e4&&n.t0<=t.t+60*6e4)}_knrmWhere(t){return t.codes.length?t.codes.map(e=>Ws[e]).join(" + "):t.city||t.regio||"Onbekende plek"}_local(){let t=this.cfg.local,e=this.st(t);return e?{items:(e.attributes?.meldingen||[]).map(i=>({...i,t:Date.parse(i.tijd)})).filter(i=>!isNaN(i.t)).sort((i,r)=>r.t-i.t)}:{missing:!0,items:[]}}_short(t){let e=t.tekst||th(t.dienst).l;return t.plaats&&(e=e.replace(new RegExp(`\\s*\xB7\\s*naar ${t.plaats}$`),"").replace(new RegExp(`,\\s*${t.plaats}$`),"")),t.straat&&!e.includes(t.straat)&&(e+=` \xB7 ${t.straat}`),e}_drawKnrm(t,e){let n=this.el.querySelector(".aknrm");if(!n)return;let i=n.querySelector(".achips"),r=n.querySelector(".alist");if(!t.found){i.innerHTML="",r.innerHTML='<div class="empty">Geen KNRM-sensoren gevonden. Controleer <code>knrm</code> in de configuratie.</div>';return}let a=new Date(e);a.setDate(1),a.setHours(0,0,0,0);let o=t.items.filter(f=>!f.ing),l=o.filter(f=>f.t>=+a).length,c=o.filter(f=>e-f.t<30*864e5).length,h=this.cfg.home_station||"EAZ",d=o.find(f=>f.codes.includes(h)),u=this._aisTrips(),p=(this.ais?.stations||[]).reduce((f,x)=>f+(x.week?.vaarten||0),0);i.innerHTML=`<div class="dchip" style="--dc:${Xi.knrm.c}"><span>Alarmen deze maand</span><b>${l}</b></div><div><span>Afgelopen 30 dagen</span><b>${c}</b></div>${this.ais?.stations?`<div title="Alle vaarten volgens AIS, ook oefeningen"><span>Vaarten 7 dagen</span><b>${p}</b></div>`:""}<div class="dchip home" style="--dc:#4fc3f7"><span>${ut(Ws[h]||h)}</span><b><small>${d?ut(wi(d.t,e)):"niet in de lijst"}</small></b></div>`,this._drawBoats(e),r.innerHTML=t.items.length?t.items.map(f=>{let x=this._tripFor(f,u),m=x?x.t1?`uitgevaren ${Tn(x.t0)}\u2013${Tn(x.t1)}${x.afstandKm?` \xB7 ${Ct(x.afstandKm,0)} km`:""}`:`op zee sinds ${Tn(x.t0)}`:"",g=[f.desc||f.uitleg||"",f.street&&!f.codes.length&&!(f.desc||"").includes(f.street)?f.street:"",f.ing?"alarm ingetrokken":"",m,f.incident||""].filter(Boolean).join(" \xB7 "),b=f.codes.includes(h);return`<a class="arow${f.ing?" ing":""}${b?" home":""}" style="--dc:${Xi.knrm.c}" ${f.url?`href="${ut(f.url)}" target="_blank" rel="noopener"`:""}><i></i><span class="mn"><b>${ut(this._knrmWhere(f))}</b><small>${ut(g)}</small></span><span class="mt">${f.spoed&&!f.ing?"<em>spoed</em>":""}${ut(wi(f.t,e))}</span></a>`}).join(""):`<div class="mnone">${ne("boat")}<span>Nog geen KNRM-uitrukken bewaard.</span></div>`}_drawBoats(t){let e=this.el.querySelector(".aboats");if(!e)return;if(this.cfg.ais===!1){e.innerHTML="";return}let n=this.ais?.stations;if(!n){e.innerHTML=`<div class="bnone">${this.ais?.err?"Bootstatus (AIS) nu niet bereikbaar":"Bootstatus laden\u2026"}</div>`;return}let i=this._stations();e.innerHTML=n.slice().sort((r,a)=>i.indexOf(r.station)-i.indexOf(a.station)).map(r=>{let a=(r.boten||[]).filter(l=>l.status!=="niet_in_beeld"||l.vertrokken),o=a.length?a:(r.boten||[]).slice(0,1);return`<div class="bst${r.station===(this.cfg.home_station||"EAZ")?" home":""}"><span>${ut(r.naam)}</span>${o.map(l=>{let c=l.vertrokken||!["aan_de_kade","niet_in_beeld"].includes(l.status),h=l.vertrokken?Date.parse(l.vertrokken):null,d=c?`op zee${h?" \xB7 "+Math.max(1,Math.round((t-h)/6e4))+" min":""}`:l.status==="aan_de_kade"?"aan de kade":"niet in beeld";return`<b class="${c?"sea":l.status==="aan_de_kade"?"kade":"nib"}"><i></i>${ut(l.naam)} <small>${ut(d)}</small></b>`}).join("")}</div>`}).join("")}_drawLocal(t,e){let n=this.el.querySelector(".aloc");if(!n)return;let i=n.querySelector(".achips"),r=n.querySelector(".alist");if(t.missing){i.innerHTML="",r.innerHTML=`<div class="empty">Sensor <code>${ut(this.cfg.local||"\u2014")}</code> niet gevonden. Controleer de 112hier-integratie.</div>`;return}let a={};t.items.filter(o=>e-o.t<30*864e5).forEach(o=>{a[o.dienst]=(a[o.dienst]||0)+1}),i.innerHTML=Object.keys(Xi).filter(o=>a[o]).map(o=>`<div style="--dc:${Xi[o].c}" class="dchip"><span>${Xi[o].l}</span><b>${a[o]}</b></div>`).join("")+'<div class="mspan"><span>Periode</span><b><small>afgelopen 30 dagen</small></b></div>',r.innerHTML=t.items.length?t.items.map(o=>{let l=th(o.dienst),c=[o.urgentie_uitleg,o.incident?.samenvatting].filter(Boolean).join(" \xB7 ");return`<a class="arow" style="--dc:${l.c}" ${o.url?`href="${ut(o.url)}" target="_blank" rel="noopener"`:""}><i></i><span class="mn"><b>${ut(this._short(o))}</b><small>${ut(c)}</small></span><span class="mt">${o.spoed?"<em>spoed</em>":""}${ut(wi(o.t,e))}</span></a>`}).join(""):`<div class="mnone">${ne("siren")}<span>Nog geen meldingen in Egmond bewaard.</span></div>`}_status(t,e,n){let i=this.el.querySelector(".astat");if(!i)return;let r=(this.cfg.recent_minutes||120)*6e4,a=this._rx(this.cfg.local),o=[...t.items.filter(d=>!d.ing&&n-d.t<r).map(d=>({t:d.t,dienst:"knrm",where:this._knrmWhere(d),spoed:d.spoed,info:d.desc||d.uitleg})),...e.items.filter(d=>d.dienst!=="knrm"&&n-d.t<r).map(d=>({t:d.t,dienst:d.dienst,where:d.straat?`${d.straat}, ${d.plaats}`:d.plaats,spoed:d.spoed,info:[d.urgentie_uitleg,d.incident?.samenvatting].filter(Boolean).join(" \xB7 ")}))].sort((d,u)=>u.t-d.t),l=this._atSea();if(l.length&&!(o[0]&&o[0].dienst!=="knrm"&&n-o[0].t<15*6e4)){let d=l[0],u=Xi.knrm,p=t.items.find(f=>!f.ing&&f.codes.includes(d.station)&&n-f.t<3*36e5);i.className="glass pn s4 astat on",i.style.setProperty("--dc",u.c),i.innerHTML=`<div class="aico">${ne("boat")}</div><div class="atx"><div class="big2">Reddingboot ${ut(d.boot)} op zee</div><div class="sec">Vertrokken uit ${ut(d.plaats)}${d.t0?` om ${Tn(d.t0)} (${ut(wi(d.t0,n))})`:""}${p?` \xB7 ${ut(p.desc||"alarm "+Tn(p.t))}`:" \xB7 geen alarm gezien, mogelijk een oefening"}</div></div>${l.length>1?`<div class="amore">+${l.length-1} andere boot${l.length>2?"en":""} op zee</div>`:""}`;return}if(o.length){let d=o[0],u=th(d.dienst);i.className="glass pn s4 astat on",i.style.setProperty("--dc",u.c),i.innerHTML=`<div class="aico">${ne(d.dienst==="knrm"?"boat":"siren")}</div><div class="atx"><div class="big2">${ut(u.h)}${d.spoed?" <em>spoed</em>":""}</div><div class="sec">${ut(d.where||"")} \xB7 ${Tn(d.t)} (${ut(wi(d.t,n))})${d.info?" \xB7 "+ut(d.info):""}</div></div>${o.length>1?`<div class="amore">+${o.length-1} andere melding${o.length>2?"en":""}</div>`:""}`;return}let c=t.items.find(d=>!d.ing),h=e.items[0];i.style.removeProperty("--dc"),i.className=`glass pn s4 astat ${a.storing?"off":"ok"}`,i.innerHTML=`<div class="aico">${ne("siren")}</div><div><div class="big2">Rustig</div><div class="sec">Geen meldingen in de afgelopen ${Math.round(r/36e5)||1} uur${c?` \xB7 laatste KNRM-uitruk: ${ut(wi(c.t,n))} (${ut(this._knrmWhere(c))})`:""}${h?` \xB7 laatste in Egmond: ${ut(wi(h.t,n))}`:""}${a.storing?" \xB7 let op: 112hier-ontvanger in storing":""}</div></div>`}update(){let t=+this.now(),e=[...this._ids(this.cfg.knrm),this.cfg.local].map(r=>this.st(r)?.last_updated).join("|")+"|"+Math.floor(t/6e4);if(e===this._k)return;this._k=e,this._aisLoad();let n=this._knrm(),i=this._local();this._status(n,i,t),this._drawKnrm(n,t),this._drawLocal(i,t)}},oh=class extends ti{constructor(...t){super(...t),this.opt={}}ents(){return(this.cfg.rooms||[]).flatMap(t=>(t.lights||[]).map(e=>typeof e=="string"?{entity:e}:e))}ls(t){let e=this.st(t),n=this.opt[t];if(n&&n.until>Date.now())return{on:n.on,pct:n.pct??(e?.attributes.brightness!=null?Math.round(e.attributes.brightness/2.55):null),st:e};delete this.opt[t];let i=e?.attributes.brightness;return{on:e?.state==="on",pct:e?.state==="on"&&i!=null?Math.max(1,Math.round(i/2.55)):null,st:e}}dimmable(t){let e=this.st(t),n=e?.attributes.supported_color_modes;return/^light\./.test(t)&&!!e&&(!n||n.some(i=>i!=="onoff"))}render(){let t=this.cfg.rooms||[],e=t.map((r,a)=>[r,a]).filter(([r])=>!r.outside),n=t.map((r,a)=>[r,a]).filter(([r])=>r.outside),i=([r,a])=>`
      <section class="glass lroom" data-r="${a}">
        <div class="lrh"><span class="lri">${ne(r.icon||(r.outside?"tree":"bulb"))}</span><span class="lrn"><b>${ut(r.name)}</b><small></small></span>
          <button class="sw" aria-label="${ut(r.name)} aan of uit"><i></i></button></div>
        <div class="lgrid">${(r.lights||[]).map(o=>{let l=typeof o=="string"?{entity:o}:o;return`
          <button class="lt" data-e="${ut(l.entity)}"><span class="lf"></span><span class="lti">${ne(l.icon||(/^switch\./.test(l.entity)?"string":"bulb"))}</span><span class="ltt"><b>${ut(l.name||l.entity)}</b><small></small></span></button>`}).join("")}</div>
      </section>`;this.el.innerHTML=`${this.head(this.cfg.title||"Lichten","")}
      <div class="lbar"><div class="lsum"></div><button class="alloff">${ne("power")}<span>Alles uit</span></button></div>
      ${e.length?`<div class="gh">Binnen</div><div class="lrooms">${e.map(i).join("")}</div>`:""}
      ${n.length?`<div class="gh">Buiten</div><div class="lrooms">${n.map(i).join("")}</div>`:""}
      <div class="lhint">Tik om aan of uit te zetten \xB7 sleep opzij om te dimmen \xB7 houd vast voor meer</div>`,this.el.querySelector(".alloff").addEventListener("click",()=>this.set(this.ents().map(r=>r.entity).filter(r=>this.ls(r).on),!1)),this.el.querySelectorAll(".lroom").forEach(r=>{let a=t[+r.dataset.r],o=(a.lights||[]).map(l=>typeof l=="string"?l:l.entity);r.querySelector(".sw").addEventListener("click",()=>{let l=o.some(c=>this.ls(c).on);this.set(o,!l)})}),this.el.querySelectorAll(".lt").forEach(r=>this.bindTile(r))}set(t,e,n){if(!t.length)return;let i={};t.forEach(r=>{(i[r.split(".")[0]]=i[r.split(".")[0]]||[]).push(r),this.opt[r]={on:e,pct:e?n:null,until:Date.now()+4e3}});for(let[r,a]of Object.entries(i)){let o={entity_id:a};e&&n!=null&&r==="light"&&(o.brightness_pct=n),this.hass?.callService(r,e?"turn_on":"turn_off",o)}this.update()}bindTile(t){let e=t.dataset.e,n=null,i=0,r=!1,a=null,o=1,l=!1;t.addEventListener("pointerdown",h=>{n=h.clientX;let d=this.ls(e);i=d.on?d.pct??100:0,r=!1,l=!1,o=t.clientWidth,a=setTimeout(()=>{a=null,l||(n=null,this.card._moreInfo(e))},550)}),t.addEventListener("pointermove",h=>{if(n==null)return;let d=h.clientX-n;if(!r&&Math.abs(d)>10&&this.dimmable(e)&&(r=!0,t.setPointerCapture(h.pointerId),t.classList.add("dimming")),Math.abs(d)>6&&(l=!0,clearTimeout(a),a=null),r){let u=Math.max(1,Math.min(100,Math.round(i+d/o*100)));this.opt[e]={on:!0,pct:u,until:Date.now()+4e3},this.paint(t)}});let c=h=>{if(clearTimeout(a),a=null,n==null)return;if(n=null,t.classList.remove("dimming"),r){this.set([e],!0,this.opt[e]?.pct??100);return}if(l||h.type==="pointercancel")return;let d=this.ls(e);d.st&&d.st.state!=="unavailable"&&this.set([e],!d.on)};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("contextmenu",h=>h.preventDefault())}paint(t){let e=t.dataset.e,n=this.ls(e),i=!n.st||n.st.state==="unavailable";t.classList.toggle("on",n.on),t.classList.toggle("un",i),t.querySelector(".lf").style.width=n.on?`${n.pct??100}%`:"0%",t.querySelector("small").textContent=i?n.st?"Niet bereikbaar":"Niet gevonden":n.on?n.pct!=null?`${n.pct}%`:"Aan":"Uit"}update(){if(!this.hass)return;this.el.querySelectorAll(".lt").forEach(a=>this.paint(a));let t=this.cfg.rooms||[],e=0,n=0,i=0,r=0;this.el.querySelectorAll(".lroom").forEach(a=>{let o=t[+a.dataset.r],l=(o.lights||[]).map(h=>typeof h=="string"?h:h.entity),c=l.filter(h=>this.ls(h).on).length;e+=c,n+=l.length,o.outside?r+=c:i+=c,a.classList.toggle("on",c>0),a.querySelector(".sw").classList.toggle("on",c>0),a.querySelector(".lrn small").textContent=c?`${c} van ${l.length} aan`:l.length>1?"Alles uit":"Uit"}),this.el.querySelector(".ph .sub").textContent=e?`${e} van ${n} lampen aan`:"Alle lampen zijn uit",this.el.querySelector(".lsum").innerHTML=`<span class="${i?"lit":""}"><i></i>Binnen <b>${i?i+" aan":"uit"}</b></span><span class="${r?"lit":""}"><i></i>Buiten <b>${r?r+" aan":"uit"}</b></span>`,this.el.querySelector(".alloff").disabled=!e}},lh=.3048,By=1.852,ae={ent:"input_text.vliegtuig_passage",rows:new Map,at:0,busy:null,last:null,subs:new Set,days:9};function Yu(s,t){if(!s||s[0]!=="#")return null;let e;try{e=JSON.parse(s.slice(1))}catch{return null}return!e||!e.i?null:{id:e.i,t,n:e.n||"?",a:e.a||"",i:e.ai||"",m:e.m||"",o:e.o||e.oc||"",oc:e.oc||"",ds:e.ds||e.dc||"",dc:e.dc||"",x:e.x|0,d:e.d!=null?e.d:99,s:e.s!=null?e.s:99,h:e.h!=null?e.h:null}}function Hy(){let s=Date.now()-ae.days*864e5;for(let[t,e]of ae.rows)e.t<s&&ae.rows.delete(t)}async function Wu(s,t){if(!s?.callWS||ae.busy)return ae.busy;let e=t?new Date(t-6e4):new Date(Date.now()-ae.days*864e5);return ae.busy=(async()=>{try{let n=await s.callWS({type:"history/history_during_period",start_time:e.toISOString(),entity_ids:[ae.ent],minimal_response:!0,no_attributes:!0,significant_changes_only:!1});for(let i of n?.[ae.ent]||[]){let r=i.s??i.state,a=i.lu!=null?i.lu*1e3:Date.parse(i.last_changed||i.last_updated),o=Yu(r,a);o&&!ae.rows.has(o.id)&&ae.rows.set(o.id,o)}Hy(),ae.at=Date.now(),ae.subs.forEach(i=>{try{i()}catch{}})}catch{}finally{ae.busy=null}})(),ae.busy}function Zu(s){let t=s?.states?.[ae.ent];if((!ae.at||Date.now()-ae.at>15*6e4)&&Wu(s),!t||t===ae.last)return;let e=ae.last;ae.last=t;let n=Yu(t.state,Date.parse(t.last_changed));n&&!ae.rows.has(n.id)&&(ae.rows.set(n.id,n),ae.subs.forEach(i=>{try{i()}catch{}})),e&&ae.at&&setTimeout(()=>Wu(s,Date.parse(e.last_changed)),4e3)}var mo=()=>[...ae.rows.values()];try{localStorage.removeItem("huis3d-flights")}catch{}function Yi(s){let t=String(s&&(s.aircraft_model||s.aircraft_code)||"").trim(),e=t.match(/^(Airbus A3\d\d)-\d{2,3}(N)?/);return e?e[1]+(e[2]?"neo":""):(e=t.match(/^(Boeing 7\d7)-(\d)[0-9A-Z]{2}(\(ER\)|ER)?/),e?`${e[1]}-${e[2]}00${e[3]?"ER":""}`:(e=t.match(/^(Boeing 737 MAX \d+)/),e?e[1]:t.replace(/STD$|LR$/,"")))}function Un(s){return s&&s.distance!=null?Math.hypot(s.distance,(s.altitude||0)*lh/1e3):null}var ch=class extends ti{constructor(...t){super(...t),this.range=7,this.sel=null,this.only=!0}aud(){return this.cfg.audible_km||5}hears(t){let e=Un(t);return!t.on_ground&&e!=null&&e<=this.aud()}ent(){return this.cfg.entity||"sensor.flightradar24_current_in_area"}flights(){return(this.st(this.ent())?.attributes.flights||[]).filter(t=>t&&t.latitude!=null)}render(){let t=this.cfg;this.el.innerHTML=this.head(t.name||"Vliegtuigen","")+`
      <div class="grid g4">
        ${this.panel("s2 fnow",`${ne("plane")} Nu boven ons`,'<div class="fnw"><div class="fstage"></div><div class="finfo"></div></div>','<span class="fsrc"></span>')}
        ${this.panel("s2 fradar",`${ne("gauge")} Radar`,'<div class="frw"><svg class="frs" viewBox="-110 -110 220 220"><defs><clipPath id="frc"><circle r="100"/></clipPath><radialGradient id="frbg"><stop offset="0" stop-color="#1d3a2c" stop-opacity=".25"/><stop offset="1" stop-color="#0c1512" stop-opacity=".1"/></radialGradient></defs><g class="frmap"></g><g class="frsw" clip-path="url(#frc)"></g><g class="frdyn"></g><g class="frwind"></g></svg><div class="flist"></div></div>','<div class="seg frf"><button data-f="1" class="on">Hoorbaar</button><button data-f="0">Alles</button></div>')}
        ${this.tile("cnt","plane","Nu boven huis","#ffc857")}
        ${this.tile("today","chart","Vandaag hoorbaar","#ffc857")}
        ${this.tile("low","down","Laagste vandaag","#ffc857")}
        ${this.tile("busy","sun","Drukste uur vandaag","#ffc857")}
        ${this.panel("s2 ftop",`${ne("chart")} Vaakst overgekomen`,'<div class="ftl"></div>','<div class="seg frng"><button data-r="1">24 u</button><button data-r="7" class="on">7 d</button></div>')}
        ${this.panel("s1 fair",`${ne("plane")} Maatschappijen`,'<div class="fal"></div>')}
        ${this.panel("s1 fams",`${ne("wind")} Schiphol`,'<div class="fap"></div>')}
        ${this.panel("s4 fmon",`${ne("chart")} Per maand`,'<div class="fmo"></div>','<span class="fmt"></span>')}
      </div>
      <div class="lhint">Data: Flightradar24, bijgehouden door Home Assistant (op elk apparaat hetzelfde) \xB7 hoorbaar = binnen 5 km schuine afstand van het huis \xB7 hoog over = wel boven of naast het huis, maar hoger</div>`,this._flogSub=this._flogSub||(()=>{this.el.isConnected&&(this.updTop(),this.update())}),ae.subs.add(this._flogSub),this._monAt=0,this.el.querySelectorAll(".frf button").forEach(e=>e.addEventListener("click",()=>{this.only=e.dataset.f==="1",this.el.querySelectorAll(".frf button").forEach(n=>n.classList.toggle("on",n===e)),this.update()})),this._mapKey="",this.el.querySelectorAll(".frng button").forEach(e=>e.addEventListener("click",()=>{this.range=+e.dataset.r,this.el.querySelectorAll(".frng button").forEach(n=>n.classList.toggle("on",n===e)),this.updTop()})),this.el.querySelector(".flist").addEventListener("click",e=>{let n=e.target.closest("[data-id]");n&&(this.sel=n.dataset.id===this.sel?null:n.dataset.id,this.update())}),this.el.querySelector(".frs").addEventListener("click",e=>{let n=e.target.closest("[data-id]");n&&(this.sel=n.dataset.id,this.update())}),this.el.querySelector(".fstage").addEventListener("click",()=>this.card._moreInfo(this.ent())),this.updTop()}cur(t){if(this.sel){let e=t.find(n=>n.id===this.sel);if(e)return e;this.sel=null}return t.filter(e=>!e.on_ground).sort((e,n)=>Un(e)-Un(n))[0]||null}update(){if(!this.hass)return;if(!this.st(this.ent())){this.el.querySelector(".finfo").innerHTML=`<div class="empty">Sensor <code>${ut(this.ent())}</code> niet gevonden. Installeer de Flightradar24-integratie.</div>`;return}let e=this.flights(),n=e.filter(x=>!x.on_ground),i=this.cur(e);this.el.querySelector(".ph .sub").textContent=n.length?`${n.filter(x=>this.hears(x)).length} boven het huis \xB7 ${n.length} in de buurt`:"Even geen vliegtuigen in de buurt",this.stage(i),this.el.querySelector(".fsrc").textContent=i?this.sel?"gekozen":"dichtstbij":"";let r=this.el.querySelector(".finfo");if(!i)r.innerHTML='<div class="empty">Er vliegt nu niets binnen de straal. Zodra er een vliegtuig in de buurt is, verschijnt het hier.</div>';else{let x=Gs(i),m=i.altitude!=null?Math.round(i.altitude*lh):null,g=i.vertical_speed||0,b=i.ground_speed!=null?Math.round(i.ground_speed*By):null;r.innerHTML=`
        <div class="fhd"><span class="fal1" style="background:${x}"></span><div><div class="fcs">${ut(i.flight_number||i.callsign||"\u2014")}</div><div class="sec">${ut(i.airline_short||i.airline||"")}${i.callsign&&i.flight_number?" \xB7 "+ut(i.callsign):""}</div></div></div>
        <div class="froute"><div><b>${ut(i.airport_origin_code_iata||"\u2014")}</b><small>${ut(i.airport_origin_city||"")}</small></div><div class="fline">${ne("plane")}</div><div><b>${ut(i.airport_destination_code_iata||"\u2014")}</b><small>${ut(i.airport_destination_city||"")}</small></div></div>
        <div class="fgrid">
          <div><span>Hoogte</span><b>${m!=null?Ct(m,0)+" m":"\u2014"}</b><small>${g>300?"\u2197 stijgt":g<-300?"\u2198 daalt":"kruist"}</small></div>
          <div><span>Snelheid</span><b>${b!=null?Ct(b,0)+" km/u":"\u2014"}</b><small>${i.heading!=null?"koers "+Mi(i.heading):""}</small></div>
          <div><span>Afstand</span><b>${i.distance!=null?Ct(i.distance,1)+" km":"\u2014"}</b><small>${i.closest_distance!=null?"dichtstbij "+Ct(i.closest_distance,1):""}</small></div>
          <div><span>Toestel</span><b>${ut(i.aircraft_code||"\u2014")}</b><small>${ut(i.aircraft_registration||"")}</small></div>
        </div>`}this.radar(e,i);let a=mo(),o=new Date(this.now());o.setHours(0,0,0,0);let l=a.filter(x=>x.t>=+o),c=l.filter(x=>x.x===1),h=l.filter(x=>x.x===2).length,d=n.filter(x=>this.hears(x));this.setTile("cnt",String(d.length),"",`${n.length} in de buurt`),this.setTile("today",String(c.length),"vluchten",ae.at||l.length?`${h} hoog over \xB7 ${l.length-c.length-h} verder weg`:"laden\u2026");let u=l.filter(x=>x.x>0&&x.h!=null&&x.h>0).sort((x,m)=>x.h-m.h)[0];this.setTile("low",u?Ct(u.h,0):"\u2014",u?"m":"",u?`${u.n}${u.ds?" \u2192 "+u.ds:""}`:"");let p=new Array(24).fill(0);l.forEach(x=>p[new Date(x.t).getHours()]++);let f=p.indexOf(Math.max(...p));this.setTile("busy",l.length?`${String(f).padStart(2,"0")}:00`:"\u2014","",l.length?`${p[f]} vluchten in de buurt`:""),this.updAirport(),Date.now()-(this._topAt||0)>6e4&&this.updTop(),Date.now()-(this._monAt||0)>30*6e4&&this.updMonth()}stage(t){let e=this.el.querySelector(".fstage"),n=t&&(t.aircraft_photo_large||t.aircraft_photo_medium||t.aircraft_photo_small),i=t?t.id+"|"+(n||""):"";if(i===this._stageKey)return;if(this._stageKey=i,!t){e.innerHTML=`<div class="fpic"><div class="fsil">${ne("plane")}</div></div>`;return}let r=`<div class="fcap"><div class="fty1">${ut(Yi(t)||"Onbekend toestel")}</div><div class="sec">${ut([t.aircraft_model!==Yi(t)?t.aircraft_model:"",t.aircraft_registration,t.airline_short].filter(Boolean).join(" \xB7 "))}</div></div>`;e.innerHTML=n?`${r}<div class="fpic has"><img class="fbig" src="${ut(n)}" alt="" referrerpolicy="no-referrer" onerror="this.parentNode.classList.remove('has');this.remove()"><div class="fsil" style="color:${Gs(t)}">${ne("plane")}</div></div>`:`${r}<div class="fpic"><div class="fsil" style="color:${Gs(t)}">${ne("plane")}</div></div>`}proj(){let t=this.cfg.radar_km||55,e=this.hass.config||{},n=e.latitude??52.62,i=e.longitude??4.63,r=111.32*Math.cos(n*Math.PI/180),a=110.57,o=(d,u)=>[(u-i)*r,-(d-n)*a],l=Math.log(1+t/3),c=d=>100*Math.log(1+d/3)/l;return{R:t,lat0:n,lon0:i,km:o,m:(d,u)=>{let[p,f]=o(d,u),x=Math.hypot(p,f);if(x<1e-6)return[0,0];let m=c(x);return[p/x*m,f/x*m]},rk:c}}drawMap(t){let{m:e,rk:n,lat0:i,lon0:r}=t,a=_=>_.map(T=>T.toFixed(1)).join(","),o=(_,T=6)=>{let A=[];for(let C=0;C<_.length-1;C++)for(let L=0;L<T;L++){let S=L/T;A.push(e(_[C][0]+(_[C+1][0]-_[C][0])*S,_[C][1]+(_[C+1][1]-_[C][1])*S))}return A.push(e(..._[_.length-1])),A.map(a).join(" ")},l=[[53.3,4.85],[52.96,4.72],[52.77,4.655],[52.7,4.638],[52.62,4.622],[52.54,4.596],[52.46,4.565],[52.37,4.52],[52.24,4.43],[52,4.2]];{let _=r-.004-4.622;Math.abs(i-52.62)<.08&&Math.abs(_)<.05&&l.forEach(T=>{T[1]+=_})}let h=`<g clip-path="url(#frc)"><circle r="100" fill="url(#frbg)"/>
      <polygon points="${o(l,10)} -400,400 -400,-400" fill="rgba(60,130,210,.07)"/>
      <polyline points="${o([[52.468,4.58],[52.47,4.66],[52.43,4.75],[52.415,4.85],[52.38,4.92]],6)}" fill="none" stroke="rgba(60,130,210,.18)" stroke-width="1.4"/>`,d=e(52.3086,4.7639),u=t.km(52.3086,4.7639),p=1.5,f=(_,T)=>{let A=t.km(_,T);return[d[0]+(A[0]-u[0])*p,d[1]+(A[1]-u[1])*p]},x=[[52.3629,4.7119,52.3286,4.7089,1],[52.3313,4.74,52.2905,4.7373,1],[52.3211,4.7802,52.2907,4.7778],[52.288,4.7342,52.3043,4.7777],[52.3166,4.7463,52.3184,4.7972],[52.3001,4.7832,52.3135,4.8028]],m="",g="";for(let[_,T,A,C,L]of x){let S=f(_,T),w=f(A,C);m+=`<line class="frw1" x1="${S[0].toFixed(1)}" y1="${S[1].toFixed(1)}" x2="${w[0].toFixed(1)}" y2="${w[1].toFixed(1)}"/>`}h+=`${g}<circle cx="${d[0].toFixed(1)}" cy="${d[1].toFixed(1)}" r="${(5.2*p).toFixed(1)}" fill="rgba(255,255,255,.07)"/>${m}<text x="${(d[0]+10).toFixed(1)}" y="${(d[1]-3).toFixed(1)}" class="frap">Schiphol</text></g>`;let b=this.aud();h+=`<circle r="${n(b).toFixed(1)}" fill="rgba(255,200,87,.035)" stroke="rgba(255,200,87,.25)" stroke-dasharray="2 2"/>`;for(let _ of[1,10,25])h+=`<circle r="${n(_).toFixed(1)}" fill="none" stroke="rgba(255,255,255,.1)"/>${_===1?"":`<text x="${(n(_)*.7071+1.5).toFixed(1)}" y="${(-n(_)*.7071).toFixed(1)}" class="frk">${_} km</text>`}`;h+=`<circle r="100" fill="none" stroke="rgba(120,255,170,.15)"/>
      ${Array.from({length:36},(_,T)=>{let A=T*10*Math.PI/180,C=T%9===0?6:3;return`<line x1="${(Math.sin(A)*100).toFixed(1)}" y1="${(-Math.cos(A)*100).toFixed(1)}" x2="${(Math.sin(A)*(100-C)).toFixed(1)}" y2="${(-Math.cos(A)*(100-C)).toFixed(1)}" stroke="rgba(120,255,170,.18)" stroke-width=".6"/>`}).join("")}
      <text x="0" y="-103" class="frn">N</text>
      <g class="frhome"><circle r="2.6" fill="#ffc857"/><text x="4" y="-4" class="frt home">Thuis</text></g>`,this.el.querySelector(".frmap").innerHTML=h;let v="";for(let _=0;_<18;_++){let T=-(_+1)*2.2*Math.PI/180,A=-_*2.2*Math.PI/180;v+=`<path d="M0 0 L${(Math.sin(T)*100).toFixed(2)} ${(-Math.cos(T)*100).toFixed(2)} A100 100 0 0 1 ${(Math.sin(A)*100).toFixed(2)} ${(-Math.cos(A)*100).toFixed(2)} Z" fill="rgba(120,255,170,${(.09*(1-_/18)).toFixed(3)})"/>`}this.el.querySelector(".frsw").innerHTML=`<g>${v}<line x1="0" y1="0" x2="0" y2="-100" stroke="rgba(160,255,190,.35)" stroke-width=".7"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${this.cfg.sweep_s||9}s" repeatCount="indefinite"/></g>`}radar(t,e){let n=this.proj(),i=[n.R,n.lat0,n.lon0,this.aud()].join("|");i!==this._mapKey&&(this._mapKey=i,this.drawMap(n));let r=c=>n.m(c.latitude,c.longitude),a="",o=t.filter(c=>!this.only||this.hears(c)||e&&c.id===e.id);for(let c of o){let[h,d]=r(c);if(Math.hypot(h,d)>104)continue;let u=e&&c.id===e.id,p=Gs(c),f=this.hears(c),x=(c.coordinates||[]).slice(-25).map(m=>n.m(m[0],m[1]));x.length>1&&(a+=`<polyline points="${x.map(m=>m.map(g=>g.toFixed(1)).join(",")).join(" ")} ${h.toFixed(1)},${d.toFixed(1)}" fill="none" stroke="${u?p:"rgba(255,255,255,.18)"}" stroke-width="${u?1.4:.8}" clip-path="url(#frc)"/>`),f&&(a+=`<circle cx="${h.toFixed(1)}" cy="${d.toFixed(1)}" r="5" fill="none" stroke="#ffc857" stroke-width=".8"><animate attributeName="r" values="5;13" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="1.6s" repeatCount="indefinite"/></circle>`),a+=`<g data-id="${ut(c.id)}" class="frp${u?" on":""}" transform="translate(${h.toFixed(1)} ${d.toFixed(1)}) rotate(${c.heading||0})" opacity="${f||u?1:.55}"><circle r="9" fill="transparent"/><path d="M0 -6 L1.2 -1.5 L6 1.5 L6 2.6 L1.2 1.4 L1 4.4 L2.6 5.6 L2.6 6.4 L0 5.6 L-2.6 6.4 L-2.6 5.6 L-1 4.4 L-1.2 1.4 L-6 2.6 L-6 1.5 L-1.2 -1.5 Z" fill="${u?"#fff":c.on_ground?"#777":p}" stroke="rgba(0,0,0,.5)" stroke-width=".5" transform="scale(${u?1.3:1})"/></g>`,(u||f)&&(a+=`<text x="${(h+8).toFixed(1)}" y="${(d-6).toFixed(1)}" class="frl">${ut(c.flight_number||c.callsign||"")}</text>`)}this.el.querySelector(".frdyn").innerHTML=a,this.windMark();let l=t.filter(c=>!c.on_ground&&(!this.only||this.hears(c))).sort((c,h)=>Un(c)-Un(h));this.el.querySelector(".flist").innerHTML=l.length?l.slice(0,8).map(c=>`
      <button data-id="${ut(c.id)}" class="${e&&c.id===e.id?"on":""}"><i style="background:${Gs(c)}"></i><b>${ut(c.flight_number||c.callsign||"\u2014")}${this.hears(c)?" <em>hoorbaar</em>":""}</b>
      <span>${ut(c.airport_origin_code_iata||"?")} \u2192 ${ut(c.airport_destination_code_iata||"?")}</span><small>${c.altitude!=null?Ct(c.altitude*lh,0)+" m hoog":""} \xB7 ${Ct(c.distance||0,1)} km</small>${Yi(c)?`<small class="fty">${ut(Yi(c))}</small>`:""}</button>`).join(""):`<div class="empty">${this.only?"Nu niets hoorbaar boven het huis.":"Geen vliegtuigen"}</div>`}windMark(){let t=this.el.querySelector(".frwind");if(!t)return;let e=this.cfg.weather||this.cfg.wind_direction?this.cfg:this.card._wxCfg?.()||{},{deg:n,b:i,color:r}=this._wind.call({cfg:e,st:h=>this.st(h)});if(n==null){let h=this.st((this.cfg.airport_prefix||"sensor.flightradar24_")+"airport_wind_direction"),d=Number(h?.state);h&&h.state!==""&&!isNaN(d)&&(n=d)}let a=this.el.querySelector(".frn");a&&(a.style.opacity=n!=null&&(n<14||n>346)?0:"");let o=`${n}|${i}|${r}`;if(o===this._windKey)return;if(this._windKey=o,n==null){t.innerHTML="";return}let l=`${Mi(n)}${i!=null?` ${i}`:""}`,c=n>90&&n<270;t.innerHTML=`<g transform="rotate(${n})"><path d="M0 -91 L-5 -106 L0 -102.5 L5 -106 Z" fill="${r}" stroke="rgba(0,0,0,.45)" stroke-width=".5" style="filter:drop-shadow(0 0 3px ${r})"/>
      <text y="${c?-82:-84}" class="frwl" fill="${r}" transform="${c?"rotate(180 0 -85)":""}">${ut(l)}</text></g><title>Wind uit het ${Mi(n)}${i!=null?`, ${i} Bft`:""}</title>`}updTop(){this._topAt=Date.now();let t=Date.now()-this.range*864e5,e=mo().filter(h=>h.t>=t&&h.x===1),n={};for(let h of e){let d=h.n,u=n[d]=n[d]||{n:h.n,a:h.a,i:h.i,o:h.o,ds:h.ds,m:h.m,k:0,last:0,d:99};u.k++,u.last=Math.max(u.last,h.t),u.d=Math.min(u.d,h.d),h.m&&(u.m=h.m)}let i=Object.values(n).sort((h,d)=>d.k-h.k||d.last-h.last).slice(0,10),r=h=>{let d=Math.round((Date.now()-h)/6e4);return d<60?`${d} min geleden`:d<1440?`${Math.round(d/60)} uur geleden`:`${Math.round(d/1440)} d geleden`},a=Math.max(1,...i.map(h=>h.k));this.el.querySelector(".ftl").innerHTML=i.length?`<table class="nt ftt"><tr><th>Vlucht</th><th>Route</th><th>Toestel</th><th>Keer</th><th>Laatst</th></tr>${i.map(h=>`
      <tr><td><i style="background:#ffc857"></i><b>${ut(h.n)}</b><small>${ut(h.a)}</small></td><td>${ut(h.o||"?")} \u2192 ${ut(h.ds||"?")}</td><td>${ut(h.m)}</td>
      <td><span class="fk"><i style="width:${h.k/a*100}%"></i></span>${h.k}\xD7</td><td>${r(h.last)}</td></tr>`).join("")}</table>`:`<div class="empty">${ae.at?"Nog niets hoorbaar overgekomen in deze periode. Home Assistant telt elke vlucht die dicht over het huis komt; na een paar dagen zie je hier de vaste gasten.":"Logboek laden\u2026"}</div>`;let o={};e.forEach(h=>{let d=h.a||h.i||"?";(o[d]=o[d]||{k:0,i:h.i}).k++});let l=Object.entries(o).sort((h,d)=>d[1].k-h[1].k).slice(0,6),c=Math.max(1,...l.map(h=>h[1].k));this.el.querySelector(".fal").innerHTML=l.length?`<div class="devs">${l.map(([h,d])=>`<div class="dev"><div class="dn"><span>${ut(h)}</span><b>${d.k}</b></div><div class="db"><i style="width:${d.k/c*100}%;background:#ffc857"></i></div></div>`).join("")}</div>`:'<div class="empty">Nog geen data</div>'}async updMonth(){this._monAt=Date.now();let t=this.el.querySelector(".fmo");if(!t||!this.hass?.callWS)return;let e={1:"sensor.vliegtuigen_hoorbaar_totaal",2:"sensor.vliegtuigen_hoog_over_totaal",0:"sensor.vliegtuigen_verder_weg_totaal"},n=new Date(this.now()),i=new Date(n.getFullYear(),n.getMonth()-11,1),r={};try{r=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:i.toISOString(),end_time:n.toISOString(),statistic_ids:Object.values(e),period:"month",types:["change","sum"]})}catch{}let a=[];for(let u=0;u<12;u++){let p=new Date(i.getFullYear(),i.getMonth()+u,1);a.push({d:p,k:p.getFullYear()*12+p.getMonth(),v:{0:0,1:0,2:0}})}for(let[u,p]of Object.entries(e)){let f=null;for(let g of r?.[p]||[]){let b=new Date(g.start),v=a.find(_=>_.k===b.getFullYear()*12+b.getMonth());v&&(v.v[u]+=Math.max(0,g.change||0)),g.sum!=null&&(f=g.sum)}let x=ln(this.st(p)),m=a[a.length-1];x!=null&&(m.v[u]+=f!=null?Math.max(0,x-f):r?.[p]?.length?0:x)}let o=a.findIndex(u=>u.v[0]+u.v[1]+u.v[2]>0),l=a.slice(o<0?a.length-1:o),c=Math.max(1,...l.map(u=>u.v[1]+u.v[2])),h=u=>ln(this.st(e[u]))??0;this.el.querySelector(".fmt").textContent=`totaal ${Ct(h(1),0)} hoorbaar \xB7 ${Ct(h(2),0)} hoog over \xB7 ${Ct(h(0),0)} verder weg`;let d=u=>u.toLocaleDateString("nl-NL",{month:"short"}).replace(".","");t.innerHTML=`<div class="fmb">${l.map(u=>`<div class="fmc"><div class="fmv"><span>${Ct(u.v[1],0)}</span><small>${Ct(u.v[2],0)}</small></div>
      <div class="fms"><i class="h2" style="height:${u.v[2]/c*100}%"></i><i class="h1" style="height:${u.v[1]/c*100}%"></i></div><div class="fml">${d(u.d)}${u.d.getMonth()===0||u===l[0]?` ${String(u.d.getFullYear()).slice(2)}`:""}</div></div>`).join("")}</div>
      <div class="fmk"><span><i class="h1"></i>Hoorbaar boven het huis</span><span><i class="h2"></i>Hoog over</span>${l.length<2?"<em>Telt sinds 12 december; elke maand komt er een staaf bij.</em>":""}</div>`}updAirport(){let t=this.cfg.airport_prefix||"sensor.flightradar24_",e=h=>this.st(t+h),n=h=>{let d=e(h);return d&&!["unknown","unavailable"].includes(d.state)?d.state:null},i=this.el.querySelector(".fap");if(n("airport_arrivals_on_time")==null){i.innerHTML='<div class="empty">Kies een luchthaven in de Flightradar24-integratie (bijv. AMS).</div>';return}let r=(h,d)=>{let u=Number(h),p=Number(d);return u+p?Math.round(u/(u+p)*100):0},a=r(n("airport_arrivals_on_time"),n("airport_arrivals_delayed")),o=r(n("departures_on_time"),n("departures_delayed")),l=Number(n("airport_wind_direction")),c=n("airport_wind_speed");i.innerHTML=`
      <div class="apr"><span>Aankomsten op tijd</span><b>${a}%</b></div><div class="db"><i style="width:${a}%;background:#ffc857"></i></div>
      <div class="apr"><span>Vertrek op tijd</span><b>${o}%</b></div><div class="db"><i style="width:${o}%;background:#ffc857"></i></div>
      <div class="apg"><div><span>Gem. vertraging</span><b>${n("departures_delay_average")??"\u2014"} min</b></div><div><span>Geannuleerd</span><b>${(Number(n("arrivals_canceled"))||0)+(Number(n("departures_canceled"))||0)}</b></div>
      <div><span>Wind</span><b>${isNaN(l)?"\u2014":Mi(l)} ${c!=null?Ct(c,0):""}</b></div><div><span>Zicht</span><b>${n("airport_visibility")!=null?Ct(n("airport_visibility"),1)+" km":"\u2014"}</b></div></div>`}},Vy={alarm:ah,flights:ch,lights:oh,energy:nh,weather:ih,sea:sh};function ju(s,t){return ti.prototype._wind.call({cfg:t,st:e=>s._st(e)})}function Ku(s,t,e){let n=Vy[t.type];return n?new n(s,t,e):null}var Ju=`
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
.astat { display:flex; align-items:center; gap:16px; padding:16px 20px; } .astat .aico { flex:none; width:48px; height:48px; border-radius:15px; display:grid; place-items:center; background: rgba(255,255,255,.08); } .astat .aico svg { width:26px; height:26px; }
.astat.ok .aico { color:#7ed99b; } .astat.off .aico { color:#b0b8c4; } .astat .atx { flex:1; min-width:0; }
.astat.on { background: linear-gradient(90deg, color-mix(in srgb, var(--dc) 30%, transparent), rgba(255,255,255,.06)); box-shadow: inset 4px 0 0 var(--dc); } .astat.on .aico { color:var(--dc); background: color-mix(in srgb, var(--dc) 22%, transparent); animation: apulse 1.6s ease-in-out infinite; }
@keyframes apulse { 50% { box-shadow: 0 0 0 8px color-mix(in srgb, var(--dc) 0%, transparent), 0 0 18px var(--dc); } }
.astat em, .arow em { font-style:normal; font-size:10.5px; font-weight:600; text-transform:uppercase; letter-spacing:.06em; padding:2px 6px; border-radius:6px; background: rgba(255,90,80,.25); color:#ff8a80; margin-right:6px; vertical-align:2px; }
.arow.ing { opacity:.55; } .arow.ing i { background:transparent; box-shadow:none; border:2px solid var(--dc); width:5px; height:5px; } .arow.home { background: rgba(79,195,247,.10); box-shadow: inset 3px 0 0 #4fc3f7; }
.aboats { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; } .bst { display:flex; flex-direction:column; gap:3px; padding:7px 11px; border-radius:12px; background: rgba(255,255,255,.05); min-width:0; } .bst > span { font-size:11px; opacity:.6; } .bst.home { box-shadow: inset 3px 0 0 #4fc3f7; }
.bst b { font-size:12.5px; font-weight:600; display:flex; align-items:center; gap:6px; white-space:nowrap; } .bst b small { font-weight:400; opacity:.6; font-size:11px; } .bst b i { width:7px; height:7px; border-radius:50%; flex:none; background:#7ed99b; }
.bst b.nib i { background:#6b7380; } .bst b.sea i { background:#ff9a3c; box-shadow:0 0 8px #ff9a3c; animation: apulse 1.6s infinite; --dc:#ff9a3c; } .bst b.sea small { color:#ffb874; opacity:1; } .bnone { font-size:12px; opacity:.5; padding:2px 2px 8px; }
.amore { font-size:12px; opacity:.7; white-space:nowrap; }
.achips { margin-bottom:10px; } .dchip { box-shadow: inset 3px 0 0 var(--dc); } .dchip b { color:var(--dc); }
.alist { display:flex; flex-direction:column; gap:6px; max-height:420px; overflow-y:auto; }
.arow { display:flex; align-items:center; gap:10px; padding:8px 12px; border-radius:12px; background: rgba(255,255,255,.05); color:inherit; text-decoration:none; min-width:0; }
.arow i { flex:none; width:9px; height:9px; border-radius:50%; background:var(--dc); box-shadow:0 0 8px var(--dc); }
.arow .mn { display:flex; flex-direction:column; min-width:0; flex:1; } .arow .mn b { font-size:13.5px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.arow .mn small { font-size:11.5px; opacity:.6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .arow .mt { font-size:11.5px; opacity:.65; white-space:nowrap; text-align:right; }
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
.fmb { display:flex; gap:10px; align-items:flex-end; height:150px; padding-top:4px; } .fmc { flex:1; max-width:70px; display:flex; flex-direction:column; align-items:center; height:100%; }
.fmv { font-size:12px; text-align:center; line-height:1.15; font-variant-numeric: tabular-nums; } .fmv span { display:block; font-weight:600; color:#ffc857; } .fmv small { opacity:.55; font-size:10.5px; }
.fms { flex:1; width:22px; display:flex; flex-direction:column; justify-content:flex-end; gap:2px; margin:4px 0; } .fms i { display:block; width:100%; border-radius:3px; min-height:0; transition:height .6s; }
.fms i.h1, .fmk i.h1 { background:#ffc857; } .fms i.h2, .fmk i.h2 { background: rgba(255,255,255,.28); }
.fml { font-size:11px; opacity:.65; white-space:nowrap; } .fmt { font-size:11.5px; opacity:.6; font-weight:400; }
.fmk { display:flex; gap:16px; flex-wrap:wrap; font-size:11.5px; opacity:.75; margin-top:8px; align-items:center; } .fmk i { display:inline-block; width:9px; height:9px; border-radius:2px; margin-right:6px; vertical-align:-1px; } .fmk em { opacity:.7; }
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
`;var Qu=[["Do not go gentle into that good night.","Dylan Thomas \xB7 Interstellar"],["Rage, rage against the dying of the light.","Dylan Thomas \xB7 Interstellar"],["We used to look up at the sky and wonder at our place in the stars.","Cooper \xB7 Interstellar"],["Mankind was born on Earth. It was never meant to die here.","Cooper \xB7 Interstellar"],["We've always defined ourselves by the ability to overcome the impossible.","Cooper \xB7 Interstellar"],["Love is the one thing we're capable of perceiving that transcends time and space.","Brand \xB7 Interstellar"],["You mustn't be afraid to dream a little bigger, darling.","Eames \xB7 Inception"],["Dreams feel real while we're in them.","Cobb \xB7 Inception"],["Why do we fall? So we can learn to pick ourselves up.","Alfred \xB7 Batman Begins"],["It's not who I am underneath, but what I do that defines me.","Batman Begins"],["The night is darkest just before the dawn.","Harvey Dent \xB7 The Dark Knight"],["All we did is survive. \u2014 That's enough.","Dunkirk"],["Despite knowing the journey and where it leads, I embrace it, and I welcome every moment of it.","Louise Banks \xB7 Arrival"],["If you could see your whole life from start to finish, would you change things?","Louise Banks \xB7 Arrival"],["I must not fear. Fear is the mind-killer.","Paul Atreides \xB7 Dune"],["The mystery of life isn't a problem to solve, but a reality to experience.","Dune"],["Dreams make good stories, but everything important happens when we're awake.","Dune"],["A great man doesn't seek to lead. He's called to it.","Duke Leto \xB7 Dune"],["My road leads into the desert.","Paul Atreides \xB7 Dune"],["What we do in life echoes in eternity.","Maximus \xB7 Gladiator"],["Bring me that horizon.","Jack Sparrow \xB7 Pirates of the Caribbean"],["What a ship is... what the Black Pearl really is... is freedom.","Jack Sparrow \xB7 Pirates of the Caribbean"],["Not all treasure is silver and gold, mate.","Jack Sparrow \xB7 Pirates of the Caribbean"],["The problem is not the problem. The problem is your attitude about the problem.","Jack Sparrow \xB7 Pirates of the Caribbean"],["Remember who you are.","Mufasa \xB7 The Lion King"],["Everything the light touches is our kingdom.","Mufasa \xB7 The Lion King"],["The past can hurt. But you can either run from it, or learn from it.","Rafiki \xB7 The Lion King"],["Yesterday is history, tomorrow is a mystery, but today is a gift.","Oogway \xB7 Kung Fu Panda"],["It's not the plane, it's the pilot.","Maverick \xB7 Top Gun: Maverick"],["I must go down to the seas again, to the lonely sea and the sky.","John Masefield"],["The sea, once it casts its spell, holds one in its net of wonder forever.","Jacques Cousteau"],["The cure for anything is salt water: sweat, tears or the sea.","Isak Dinesen"],["A ship in harbor is safe, but that is not what ships are built for.","John A. Shedd"],["I am not afraid of storms, for I am learning how to sail my ship.","Louisa May Alcott"],["Man cannot discover new oceans unless he has the courage to lose sight of the shore.","Andr\xE9 Gide"],["The voice of the sea speaks to the soul.","Kate Chopin"],["The sea is everything.","Jules Verne"],["To travel is to live.","Hans Christian Andersen"],["Travel is fatal to prejudice, bigotry, and narrow-mindedness.","Mark Twain"],["One's destination is never a place, but a new way of seeing things.","Henry Miller"],["The journey of a thousand miles begins with one step.","Lao Tzu"],["I am no bird; and no net ensnares me.","Charlotte Bront\xEB"],["Life is either a daring adventure, or nothing.","Helen Keller"],["Freedom lies in being bold.","Robert Frost"],["The mountains are calling and I must go.","John Muir"],["In every walk with nature one receives far more than he seeks.","John Muir"],["I went to the woods because I wished to live deliberately.","Henry David Thoreau"],["In wildness is the preservation of the world.","Henry David Thoreau"],["The woods are lovely, dark and deep, but I have promises to keep.","Robert Frost"],["Tell me, what is it you plan to do with your one wild and precious life?","Mary Oliver"]];function tf(s,t=new Date){if(!s.length)return null;let e=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5),n=37;for(;ef(n,s.length)!==1;)n++;return s[e*n%s.length]}function ef(s,t){return t?ef(t,s%t):s}var $y={users:["ipad"],style:"dim",dim_after:120,dim_level:.75,deep_after:600,deep_level:.93,night_start:"23:00",night_end:"06:30",night_after:30,night_entity:null,home_after:300,solar_min:20,appliances:[],done_hours:3},nf=["pointerdown","touchstart","keydown","wheel"],ei=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:t}),qs=s=>String(s).padStart(2,"0"),sf=s=>{let[t,e]=String(s||"0:0").split(":").map(Number);return(t||0)*60+(e||0)},go=class{constructor(t){this.card=t,this.mode="awake",this.last=Date.now(),this._onAct=()=>{this.last=Date.now()}}get cfg(){return{...$y,...this.card._config?.idle||{}}}get enabled(){let t=this.card._config?.idle;if(t===!1||t?.enabled===!1)return!1;if(/[?&](wall|kiosk)\b/.test(location.search))return!0;let e=String(this.card._hass?.user?.name||"").toLowerCase();return[].concat(this.cfg.users||[]).some(n=>String(n).toLowerCase()===e)}attach(t){this.el=document.createElement("div"),this.el.className="h3-idle",this.el.innerHTML=`
      <div class="h3-ss">
        <div class="h3-aur"><i></i><i></i><i></i></div>
        <div class="h3-sc">
          <div class="h3-st"></div>
          <div class="h3-sd"></div>
          <div class="h3-si">
            <div class="h3-sw"><span class="h3-wi"></span><div><b></b><small></small></div></div>
            <div class="h3-sin"><span class="h3-ic">${mn("temp")}</span><div><b></b><small>Binnen</small></div></div>
            <div class="h3-ssol"><span class="h3-dot"></span><span class="h3-ic">${mn("sun")}</span><div><b></b><small></small></div></div>
            <div class="h3-spw"><span class="h3-ic">${mn("bolt")}</span><div><b></b><small>Verbruik nu</small></div></div>
          </div>
          <div class="h3-done"></div>
          <figure class="h3-sq"><blockquote></blockquote><figcaption></figcaption></figure>
        </div>
      </div>
      <div class="h3-iclock"><div class="h3-it"></div><div class="h3-id"></div></div>`;let e=n=>{n.preventDefault(),n.stopPropagation(),this.wake()};this.el.addEventListener("pointerdown",e),this.el.addEventListener("click",n=>{n.preventDefault(),n.stopPropagation()}),t.appendChild(this.el),this._set(this.mode,!0)}start(){nf.forEach(t=>window.addEventListener(t,this._onAct,{capture:!0,passive:!0})),this.last=Date.now(),clearInterval(this._t),this._t=setInterval(()=>this.tick(),5e3)}stop(){nf.forEach(t=>window.removeEventListener(t,this._onAct,{capture:!0})),clearInterval(this._t)}isNight(t=new Date){let e=this.cfg;if(e.night_entity){let a=this.card._hass?.states?.[e.night_entity]?.state;if(a==="on")return!0;if(a==="off")return!1}let n=t.getHours()*60+t.getMinutes(),i=sf(e.night_start),r=sf(e.night_end);return i<=r?n>=i&&n<r:n>=i||n<r}tick(){if(!this.el)return;if(!this.enabled){this.mode!=="awake"&&this._set("awake");return}let t=this.cfg,e=(Date.now()-this.last)/1e3,n=this.isNight();t.home_after>0&&e>=t.home_after&&this.card._page!==0&&this.card._goHome?.();let i="awake";n&&e>=t.night_after?i="night":!n&&t.deep_after>0&&e>=t.deep_after?i="deep":!n&&e>=t.dim_after&&(i="dim"),i!==this.mode&&this._set(i),this.mode==="night"&&this._clock(),this._ss()&&this._saver()}observe(t){let e=this.cfg.appliances||[];if(!e.length||!t)return;if(!this._done)try{this._done=JSON.parse(localStorage.getItem("huis3d-done")||"{}")}catch{this._done={}}this._prev=this._prev||{};let n=!1;for(let i of e){let r=t.states?.[i.entity]?.state;if(r==null)continue;let a=[].concat(i.running||["on"]).includes(r),o=this._prev[i.entity];a&&this._done[i.entity]&&(delete this._done[i.entity],n=!0),o===!0&&!a&&!["unavailable","unknown"].includes(r)&&(this._done[i.entity]=Date.now(),n=!0),["unavailable","unknown"].includes(r)||(this._prev[i.entity]=a)}if(n)try{localStorage.setItem("huis3d-done",JSON.stringify(this._done))}catch{}}doneItems(){if(!this._done)try{this._done=JSON.parse(localStorage.getItem("huis3d-done")||"{}")}catch{this._done={}}let t=Number(this.cfg.done_hours)||3,e=this._done;return(this.cfg.appliances||[]).filter(n=>e[n.entity]&&Date.now()-e[n.entity]<t*36e5).map(n=>({a:n,t:new Date(e[n.entity])}))}solarNow(){return this._solar()}wake(){this.last=Date.now(),this._set("awake")}_clock(){let t=new Date,e=i=>String(i).padStart(2,"0");this.el.querySelector(".h3-it").textContent=`${e(t.getHours())}:${e(t.getMinutes())}`,this.el.querySelector(".h3-id").textContent=t.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"});let n=Math.floor(t.getTime()/6e5);this.el.style.setProperty("--dx",`${n*37%31-15}%`),this.el.style.setProperty("--dy",`${n*53%25-12}%`)}_ss(){return this.cfg.style==="screensaver"&&(this.mode==="dim"||this.mode==="deep")}_saver(){let t=this.card,e=this.el,n=new Date,i=w=>e.querySelector(w),r=`${qs(n.getHours())}${qs(n.getMinutes())}`;i(".h3-st").dataset.t!==r&&(i(".h3-st").dataset.t=r,i(".h3-st").innerHTML=`<b>${qs(n.getHours())}</b><i>:</i><span>${qs(n.getMinutes())}</span>`),i(".h3-sd").textContent=n.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"});let a=w=>{let E=Number(t._st(w)?.state);return w&&t._st(w)&&!isNaN(E)?E:null},o=t._wxCfg?.()||{},l=t._st(o.weather),c=t._st(t._config?.sun_entity||"sun.sun")?.state==="below_horizon",h=a(o.temperature)??(l?.attributes.temperature!=null?Number(l.attributes.temperature):null),d=`${l?.state}${c}`;i(".h3-wi").dataset.k!==d&&(i(".h3-wi").dataset.k=d,i(".h3-wi").innerHTML=l?Si(l.state,c):"");let u=(t._fc?.daily||[])[0];i(".h3-sw b").textContent=h!=null?`${ei(h,0)}\xB0`:"\u2014",i(".h3-sw small").textContent=`${Dr[l?.state]||l?.state||"Buiten"}${u?` \xB7 ${ei(u.templow??u.temperature,0)}\xB0/${ei(u.temperature,0)}\xB0`:""}`;let p=(t._config?.slides||[]).flatMap(w=>w.cards||[]),f=p.find(w=>w.climate)?.climate?.[0],x=p.find(w=>w.thermostat)?.thermostat,m=x?.zones?.[0]?.entities?.[0]||x?.entity,g=a(f?.temperature)??t._st(m)?.attributes.current_temperature??null;i(".h3-sin b").textContent=g!=null?`${ei(g,1)}\xB0`:"\u2014",i(".h3-sin small").textContent=f?.name||"Binnen",i(".h3-sin").style.display=g!=null?"":"none";let b=a(t._config?.pages?.find(w=>w.type==="energy")?.power);i(".h3-spw b").textContent=b!=null?Math.abs(b)>=1e3?`${ei(b/1e3,1)} kW`:`${ei(b,0)} W`:"\u2014",i(".h3-spw").style.display=b!=null&&b>=0?"":"none";let v=this._solar();i(".h3-ssol").style.display=v?"":"none",v&&(i(".h3-ssol b").textContent=v.w>=1e3?`${ei(v.w/1e3,2)} kW`:`${ei(v.w,0)} W`,i(".h3-ssol small").textContent=v.back>0?`Zon \xB7 ${ei(v.back,0)} W terug`:v.estimate?"Zon (geschat)":"Zonnepanelen");let T=this.doneItems().map(({a:w,t:E})=>`<div class="h3-dn"><span class="h3-dot"></span><span class="h3-ic">${mn(w.icon||"wash")}</span><span><b>${w.name||w.entity} is klaar</b><small>sinds ${qs(E.getHours())}:${qs(E.getMinutes())}</small></span></div>`).join("");i(".h3-done").dataset.h!==T&&(i(".h3-done").dataset.h=T,i(".h3-done").innerHTML=T);let A=[...this.cfg.quotes_replace?[]:Qu,...this.cfg.quotes||[]],C=tf(A,n),L=C?C.join("|"):"";i(".h3-sq").dataset.k!==L&&(i(".h3-sq").dataset.k=L,i(".h3-sq").style.display=C?"":"none",C&&(i(".h3-sq blockquote").textContent=C[0],i(".h3-sq figcaption").textContent=C[1]||""));let S=Math.floor(n.getTime()/6e4);e.style.setProperty("--sx",`${Math.sin(S/7)*6}%`),e.style.setProperty("--sy",`${Math.cos(S/11)*7}%`)}_solar(){let t=this.card,e=t._solarNow?.();if(!e)return null;let n=e.w;if(e.estimate){let a=Number(t._st(t._wxCfg?.().weather)?.attributes.cloud_coverage);isNaN(a)||(n*=1-.85*Math.pow(Math.min(100,Math.max(0,a))/100,3.4))}let i=Number(t._st(t._config?.pages?.find(a=>a.type==="energy")?.power)?.state),r=!isNaN(i)&&i<0?-i:0;return n=Math.max(n,r),n>=(Number(this.cfg.solar_min)||15)?{w:n,back:r,estimate:e.estimate}:null}_set(t,e){let n=this.mode;if(this.mode=t,!this.el)return;this.el.dataset.mode=t,this.el.dataset.style=this.cfg.style==="screensaver"?"ss":"dim";let i=a=>String(Math.min(1,Math.max(0,Number(a)||0)));if(this.el.style.setProperty("--dim",i(this.cfg.dim_level)),this.el.style.setProperty("--deep",i(this.cfg.deep_level)),t==="night"&&this._clock(),this._ss()&&this._saver(),e||n===t)return;let r=this.card._config?.pages?.[this.card._page]?.type==="house";t==="awake"?r&&this.card.isConnected&&this.card._scene?.start():this.card._scene?.stop()}},rf=`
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
`;var xo=s=>s==null||isNaN(s)?1:1-.85*Math.pow(Math.min(100,Math.max(0,s))/100,3.4),ph=864e5,Zi=s=>{let t=new Date(s);return t.setHours(0,0,0,0),+t};function Gy(s,t,e){let n=0,i=s.length-1,r=-1;for(;n<=i;){let a=n+i>>1;s[a][0]<=t?(r=a,n=a+1):i=a-1}return r>=0?s[r][1]:s.length?s[0][1]:e}function gh(s,t,e,n,i){let r=0,a=0,o=null,l=[];for(let c=0;c<=1440;c+=10){let h=s+c*6e4;if(h>n)break;let d=Pr(new Date(h),t),u=d*xo(Gy(e,h,i));l.push([h,u,d]),o&&(r+=(u+o[1])/2/6,a+=(d+o[2])/2/6),o=[h,u,d]}return{kwh:r/1e3,clear:a/1e3,pts:l}}function mh(s,t){let e={};for(let n of s?.[t]||[]){let i=typeof n.start=="number"?n.start:Date.parse(n.start);e[Zi(i)]=(e[Zi(i)]||0)+(Number(n.change)||0)}return e}async function af(s,t){let e={imp:{1:t.price_import??.31,2:t.price_import??.31},exp:{1:t.price_export??.18,2:t.price_export??.18}};try{let n=s?.callWS?await s.callWS({type:"energy/get_prefs"}):null;for(let i of n?.energy_sources||[]){if(i.type!=="grid")continue;let r=/tarief_?1|t1\b/.test(i.stat_energy_from||"")?1:/tarief_?2|t2\b/.test(i.stat_energy_from||"")?2:0;for(let a of r?[r]:[1,2])i.number_energy_price!=null&&(e.imp[a]=i.number_energy_price),i.number_energy_price_export!=null&&(e.exp[a]=i.number_energy_price_export)}}catch{}return e}async function of(s,t,e,n=10){let i=s._hass,r=+s._now(),a=Zi(r)-(n-1)*ph,o=t.weather||s._wxCfg?.().weather||"weather.thuis",l=Number(s._st(o)?.attributes.cloud_coverage),c=[];try{let g={type:"history/history_during_period",start_time:new Date(a-108e5).toISOString(),entity_ids:[o],minimal_response:!1,no_attributes:!1,significant_changes_only:!1},b=i?.demoWS?i.demoWS(g):i?.callWS?await i.callWS(g):{},v=null;for(let _ of b?.[o]||[]){let T=_.a||_.attributes;T&&T.cloud_coverage!=null&&(v=Number(T.cloud_coverage));let A=_.lu!=null?_.lu*1e3:Date.parse(_.last_updated||_.last_changed);v!=null&&!isNaN(A)&&c.push([A,v])}}catch{c=[]}let h=[t.export_stat||"sensor.hal_p1_meter_energie_export",t.import_stat||"sensor.hal_p1_meter_energie_import"];t.energy_stat&&h.push(t.energy_stat);let d={};try{let g={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(r).toISOString(),statistic_ids:h,period:"day",types:["change"]};d=i?.demoWS?i.demoWS(g):i?.callWS?await i.callWS(g):{}}catch{d={}}let u=mh(d,h[0]),p=mh(d,h[1]),f=t.energy_stat?mh(d,t.energy_stat):null,x=[],m=null;for(let g=0;g<n;g++){let b=a+g*ph,v=g===n-1,_=gh(b,e,c,v?r:b+ph-1,l);v&&(m=_),x.push({d0:b,est:_.kwh,clear:_.clear,exp:u[b]??null,imp:p[b]??null,gen:f?f[b]??null:null,today:v})}return{ts:Date.now(),days:x,today:m,rows:c,ccNow:l}}function lf(s,t,e,n,i){let r=_=>{let T=Number(s._st(_)?.state);return _&&s._st(_)&&!isNaN(T)?T:null},a=+s._now(),o=r(t.export_today||"sensor.hal_p1_meter_stroom_teruggeleverd_vandaag"),l=r(t.import_today||"sensor.hal_p1_meter_stroom_afgenomen_vandaag"),c,h;if(n?.today&&Zi(a)===Zi(n.today.pts[0]?.[0]??0)){let _=gh(Zi(a),e,n.rows,a,n.ccNow);c=_.kwh,h=_.clear}else{let _=Number(s._st(t.weather||s._wxCfg?.().weather)?.attributes.cloud_coverage),T=gh(Zi(a),e,_>=0?[[0,_]]:[],a,_);c=T.kwh,h=T.clear}let d=r(t.energy_today),u=d??Math.max(c,o||0),p=Math.max(0,u-(o||0)),f=l!=null?l+p:null,x=l!=null?l-(o||0):null,m=String(s._st(t.tariff||"sensor.hal_p1_meter_tarief")?.state||"2")==="1"?1:2,g=i?.imp?.[m]??.31,b=i?.exp?.[m]??.18,v=p*g+(o||0)*b;return{gen:u,est:c,clear:h,measured:d!=null,self:p,exp:o,imp:l,use:f,net:x,saved:v,pI:g,pE:b}}function xh(s,t){let e=((t?.imp?.[1]??.31)+(t?.imp?.[2]??.31))/2,n=((t?.exp?.[1]??.18)+(t?.exp?.[2]??.18))/2,i=s.gen??Math.max(s.est,s.exp||0),r=Math.max(0,i-(s.exp||0));return{gen:i,self:r,exp:s.exp||0,eur:r*e+(s.exp||0)*n}}var Wy="4.7.0",cf={home:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",temp:"M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7",sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1",bolt:"M13 2L4 14h7l-1 8 9-12h-7z",plug:"M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5",battery:"M6 7h11a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z M21 10v4 M8 10v4 M11 10v4",drop:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",wind:"M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8",lock:"M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4",flame:"M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z",leaf:"M5 19c0-9 6-14 15-15-1 9-6 15-15 15z M5 19l7-7",grid:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",chart:"M3 20h18 M6 16l4-5 4 3 5-7",solar:"M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15 M12 2v3 M5 4l1.5 1.5 M19 4l-1.5 1.5",car:"M5 16h14 M5 16v3h3v-3 M16 16v3h3v-3 M4 16l2-6h12l2 6 M7 13h.01 M17 13h.01",water:"M7 14a5 5 0 0 0 10 0c0-3-5-9-5-9s-5 6-5 9z",door:"M6 21V3h12v18 M3 21h18 M14 12h.01",wifi:"M2 8.5a15 15 0 0 1 20 0 M5 12a10 10 0 0 1 14 0 M8.5 15.5a5 5 0 0 1 7 0 M12 19h.01",cloud:"M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 11a3.5 3.5 0 0 0 1 7z",up:"M12 19V5 M5 12l7-7 7 7",down:"M12 5v14 M5 12l7 7 7-7",rotate:"M20 12a8 8 0 1 1-2.3-5.6 M20 4v5h-5",pause:"M9 5v14 M15 5v14",wave:"M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 7c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0",bulb:"M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",plane:"M21 15.5l-8-5V4.5a1.5 1.5 0 0 0-3 0v6l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4.5l8 2.5z",euro:"M17 6.5A6.5 6.5 0 1 0 17 17.5 M4 10.5h9 M4 13.5h9",camera:"M3 8h4l2-3h6l2 3h4v11H3z M12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"},kr={title:"Thuis",subtitle:"",slides:[{name:"Huis",view:"house",icon:"home",cards:[{name:"Thermostaat",position:"left",thermostat:{zones:[{name:"Woon + keuken",entities:["climate.verwarming_woonkamer","climate.verwarming_keuken"]},{name:"Badkamer",entities:["climate.thermostaat_badkamer"]}],presets:["comfort","eco","sleep"]}},{name:"Binnenklimaat",position:"left",climate:[{name:"Woonkamer",temperature:"sensor.woonkamer_temperatuur_kamer_temperatuur",humidity:"sensor.woonkamer_temperatuur_kamer_luchtvochtigheid"},{name:"Keuken",temperature:"sensor.keuken_temperatuur_keuken_temperatuur",humidity:"sensor.keuken_temperatuur_keuken_luchtvochtigheid"},{name:"Badkamer",temperature:"sensor.overloop_temperatuur_overloop_temperatuur_2",humidity:"sensor.badkamer_luchtvochtigheid"}]},{summary:"weather",name:"Weer",position:"right"},{persons:"auto",name:"Wie is er thuis",position:"right"},{entity:"sensor.hal_p1_meter_vermogen",name:"Verbruik nu",export_name:"Teruglevering",warn_above:3e3,icon:"bolt",position:"bottom"},{entity:"sensor.hal_p1_meter_stroom_afgenomen_vandaag",name:"Stroom vandaag",icon:"plug",tone:"blue",position:"bottom"},{entity:"sensor.hal_gas_meter_gas_vandaag",name:"Gas vandaag",icon:"flame",tone:"hot",position:"bottom"},{source:"lights_on",name:"Lampen",icon:"bulb",page:"lights",position:"bottom"},{entity:"sensor.keuken_wasmachine_vermogen",name:"Wasmachine draait",icon:"wash",tone:"violet",show_when:{above:5},position:"bottom"},{entity:"sensor.keuken_droger_vermogen",name:"Droger draait",icon:"wash",tone:"violet",show_when:{above:5},position:"bottom"},{entity:"binary_sensor.schuurtje_deur_schuurtje_deur",name:"Deur schuurtje",icon:"door",show_when:{state:"on"},position:"bottom"}]},{name:"Zonnepanelen",view:"solar",icon:"solar",solar:{power_entity:"",peak_power:1720,panels:4,tilt:48,azimuth:270},cards:[{source:"sol_gen",name:"Opgewekt vandaag",icon:"sun",position:"left"},{source:"sol_self",name:"Zelf gebruikt",icon:"home",position:"left"},{source:"sol_export",name:"Teruggeleverd",icon:"up",position:"left"},{source:"use_today",name:"Verbruikt vandaag",icon:"plug",position:"right"},{source:"net_today",name:"Van het net (netto)",icon:"down",position:"right"},{source:"saved_today",name:"Bespaard vandaag",icon:"euro",position:"right"}]}],lights:{woonkamer:["light.woonkamer_voor","light.woonkamer_achter_1","light.woonkamer_achter_2","light.staand_naast_bank"],entree:"light.hal",keuken:"light.keuken",berging:"light.schuurtje_licht_schuurtje",tuin:"switch.buitenlampjes_stopcontact",voordeur:"light.buitenlamp_voordeur"},sun_entity:"sun.sun",pages:[{type:"house",name:"Huis",icon:"home"},{type:"lights",name:"Lichten",icon:"bulb",rooms:[{name:"Woonkamer",icon:"sofa",lights:[{entity:"light.woonkamer_voor",name:"Voor"},{entity:"light.woonkamer_achter_1",name:"Achter 1"},{entity:"light.woonkamer_achter_2",name:"Achter 2"},{entity:"light.staand_naast_bank",name:"Staande lamp"}]},{name:"Keuken",icon:"pan",lights:[{entity:"light.keuken_1",name:"Keuken 1"},{entity:"light.keuken_2",name:"Keuken 2"}]},{name:"Hal",icon:"door",lights:[{entity:"light.hal",name:"Hal"}]},{name:"Voortuin",icon:"home",outside:!0,lights:[{entity:"light.buitenlamp_voordeur",name:"Voordeur"}]},{name:"Achtertuin",icon:"tree",outside:!0,lights:[{entity:"switch.buitenlampjes_stopcontact",name:"Lichtsnoer"},{entity:"light.schuurtje_licht_schuurtje",name:"Schuurtje"}]}]},{type:"energy",name:"Energie",icon:"bolt",power:"sensor.hal_p1_meter_vermogen",electricity_today:"sensor.hal_p1_meter_stroom_afgenomen_vandaag",gas_today:"sensor.hal_gas_meter_gas_vandaag",electricity_stats:["sensor.hal_p1_meter_energie_import_tarief_1","sensor.hal_p1_meter_energie_import_tarief_2"],gas_stats:["sensor.hal_gas_meter_gas"],history_before:{date:"2026-11-30",electricity:"greenchoice:stroomverbruik",gas:"greenchoice:gasverbruik"},devices:[{entity:"sensor.keuken_wasmachine_vermogen",name:"Wasmachine"},{entity:"sensor.keuken_droger_vermogen",name:"Droger"},{entity:"sensor.ir_paneel_keuken_vermogen",name:"IR-paneel keuken"},{entity:"sensor.badkamer_badkamer_verwarming_plug_vermogen",name:"Verwarming badkamer"},{entity:"sensor.stekker_verwarming_vermogen",name:"Verwarming stekker"},{entity:"sensor.buitenlampjes_vermogen",name:"Lichtsnoer tuin"},{entity:"sensor.smart_switch_vermogen",name:"Smart switch"}]},{type:"weather",name:"Weer",icon:"cloud",weather:"weather.thuis",temperature:"sensor.buitentemperatuur",wind_speed:"sensor.strand_windkracht",wind_kmh:"sensor.strand_windsnelheid",wind_gust:"sensor.strand_windstoten",wind_type:"sensor.strand_windtype",wind_sea_angle:"sensor.strand_windhoek_tov_zee",compass_image:"/local/egmond-kompas.png"},{type:"sea",name:"Zee",icon:"wave",weather:"weather.thuis",wind_speed:"sensor.strand_windkracht",wind_kmh:"sensor.strand_windsnelheid",wind_gust:"sensor.strand_windstoten",wind_type:"sensor.strand_windtype",wind_sea_angle:"sensor.strand_windhoek_tov_zee",compass_image:"/local/egmond-kompas.png",tide_now:"sensor.getij_waterstand_verwacht",tide_astro_now:"sensor.getij_waterstand_astronomisch",tide_phase:"sensor.getij_fase",tide_forecast:"sensor.ijmuiden_buitenhaven_waterhoogte_verwacht",tide_astro_forecast:"sensor.ijmuiden_buitenhaven_waterhoogte_berekend",high_water:"sensor.ijmuiden_buitenhaven_verwacht_hoogwater",low_water:"sensor.ijmuiden_buitenhaven_verwacht_laagwater",sea_temperature:"sensor.ijmuiden_buitenhaven_temperatuur",webcams:[{name:"Golfzang, boulevard",youtube:"mI1Os7TFdGc",group:"Zee"},{name:"Bad Egmond",youtube:"UVgQgjdHQzQ",group:"Zee"},{name:"Strandopgang",youtube:"ZbosQLpsfRU",group:"Drukte in het dorp"},{name:"Pompplein",youtube:"ITk70lBHSvI",group:"Drukte in het dorp"}]}],rooms:{slaapkamer:{name:"Slaapkamer"},kantoor:{name:"Kantoor"},overloop:{name:"Overloop",temperature:"sensor.overloop_temperatuur_overloop_temperatuur",humidity:"sensor.overloop_temperatuur_overloop_luchtvochtigheid"},woonkamer:{name:"Woonkamer",temperature:"sensor.woonkamer_temperatuur_kamer_temperatuur",humidity:"sensor.woonkamer_temperatuur_kamer_luchtvochtigheid"},entree:{name:"Hal",temperature:"sensor.slaapkamer_temperatuur_slaapkamer_temperatuur"},keuken:{name:"Keuken",temperature:"sensor.keuken_temperatuur_keuken_temperatuur",humidity:"sensor.keuken_temperatuur_keuken_luchtvochtigheid"},badkamer:{name:"Badkamer",temperature:"sensor.overloop_temperatuur_overloop_temperatuur_2",humidity:"sensor.badkamer_luchtvochtigheid"}}},hf={"clear-night":"Helder",cloudy:"Bewolkt",fog:"Mist",hail:"Hagel",lightning:"Onweer","lightning-rainy":"Onweersbuien",partlycloudy:"Half bewolkt",pouring:"Stortregen",rainy:"Regen",snowy:"Sneeuw","snowy-rainy":"Natte sneeuw",sunny:"Zonnig",windy:"Winderig","windy-variant":"Winderig",exceptional:"Uitzonderlijk"},df={door:["Dicht","Open"],window:["Dicht","Open"],opening:["Dicht","Open"],garage_door:["Dicht","Open"],motion:["Geen beweging","Beweging"],occupancy:["Vrij","Bezet"],presence:["Afwezig","Aanwezig"],moisture:["Droog","Nat"]},qy={on:"Aan",off:"Uit",locked:"Op slot",unlocked:"Open",open:"Open",closed:"Dicht",home:"Thuis",not_home:"Weg",unavailable:"Niet beschikbaar",unknown:"Onbekend",heat:"Verwarmen",idle:"Inactief",auto:"Auto"},Ee=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Se=(s,t)=>Number(s).toLocaleString("nl-NL",{maximumFractionDigits:t,minimumFractionDigits:0}),_h=class extends HTMLElement{static getStubConfig(){return JSON.parse(JSON.stringify(kr))}constructor(){super(),this.attachShadow({mode:"open"}),this._slide=0,this._history={},this._idle=new go(this)}setConfig(t){if(t&&t.remote&&!t.__merged){this._local=t;let e=null;try{e=JSON.parse(localStorage.getItem("huis3d-config")||"null")}catch{}this._loadRemote(),t=uf(e||{},t)}(!t||!Array.isArray(t.slides)||!t.slides.length)&&(t={...kr,...t||{},slides:t&&t.slides||kr.slides}),Array.isArray(t.pages)||(t={...t,pages:t.pages===!1?[]:kr.pages}),!t.pages.some(e=>e.type==="house")&&t.pages.length&&(t={...t,pages:[{type:"house",name:"Huis",icon:"home"},...t.pages]}),this._config=t,this._page=0,this._slide=Math.min(this._slide,t.slides.length-1),this._built=!1,this.isConnected&&(this._build(),this._fit())}async _loadRemote(){let t=window.HUIS3D_BASE;if(t)try{let e=await fetch(`${t}/dashboard.json`);if(!e.ok)return;let n=await e.text(),i=JSON.parse(n);try{localStorage.setItem("huis3d-config",n)}catch{}this.setConfig({...uf(i,this._local),__merged:!0})}catch{}}_personIds(t){if(t.persons!=="auto")return[].concat(t.persons);let e=this._hass?.states||{};return Object.keys(e).filter(n=>n.startsWith("person.")&&!["unknown","unavailable"].includes(e[n].state)&&(e[n].attributes.device_trackers||[]).length).sort()}set hass(t){this._hass=t,this._idle?.observe(t),this._config?.pages?.some(e=>e.type==="flights")&&Zu(t),this._built||(this._build(),this._fit()),this._update(),this._pageObj?.update(),this._fcSubbed||this._subForecast()}getCardSize(){return 12}getGridOptions(){return{columns:"full",rows:12}}connectedCallback(){!this._built&&this._config&&this._build(),this._built&&this._page?this._goPage(this._page,!0):this._scene?.start(),this._clock=setInterval(()=>this._tickClock(),15e3),this._idle.start(),this._startRest(),this._onFit||(this._onFit=()=>this._fit()),window.addEventListener("resize",this._onFit),window.visualViewport?.addEventListener("resize",this._onFit),this._fit(),setTimeout(this._onFit,300),setTimeout(this._onFit,1500)}disconnectedCallback(){this._hro?.disconnect(),(this._fcUnsub||[]).forEach(t=>{try{t()}catch{}}),this._fcUnsub=[],this._fcSubbed=!1,this._scene?.stop(),this._pageObj?.destroy(),this._pageObj=null,clearInterval(this._clock),this._idle.stop(),this._stopRest(),this._onFit&&(window.removeEventListener("resize",this._onFit),window.visualViewport?.removeEventListener("resize",this._onFit))}_fit(){if(!this._built||this._config?.height)return;let t=this.shadowRoot?.querySelector(".root");t&&requestAnimationFrame(()=>{let e=Math.max(0,t.getBoundingClientRect().top+(window.scrollY||0)),n=window.innerHeight||document.documentElement.clientHeight;n>0&&t.style.setProperty("--h",Math.round(n-e)+"px")})}_build(){let t=this._config;if(!t)return;this._built=!0;let e=t.height||"calc(100dvh - var(--header-height, 56px))";this.shadowRoot.innerHTML=`
      <style>${Yy}</style>
      <ha-card class="root" style="--h:${Ee(e)}">
        <div class="bg"></div>
        ${t.pages.length>1?`<div class="rail glass"><button class="rlogo${t.pages[0]?.type==="house"?" active":""}" data-p="${t.pages.findIndex(r=>r.type==="house")}" title="Home">${An("home")}</button>${t.pages.map((r,a)=>r.type==="house"?"":`<button class="rb${a===0?" active":""}" data-p="${a}" title="${Ee(r.name||"")}">${r.icon&&String(r.icon).startsWith("mdi:")?`<ha-icon icon="${Ee(r.icon)}"></ha-icon>`:An(r.icon||{house:"home",lights:"bulb",flights:"plane",energy:"bolt",weather:"cloud",sea:"wave"}[r.type]||"grid")}<span>${Ee(r.name||r.type)}</span></button>`).join("")}</div>`:""}
        <div class="main${t.pages.length>1?" hasrail":""}">
        <div class="page house on">
        <div class="stage"></div>
        <div class="labels"><svg class="lines"></svg></div>
        <div class="ui">
          <header>
            <div class="brand">
              <div class="logo">${An("home")}</div>
              <div><div class="title">${Ee(t.title||"Ons huis")}</div><div class="sub">${Ee(t.subtitle||"")}</div></div>
            </div>
            <div class="navs"><nav>${t.slides.map((r,a)=>`<button data-i="${a}">${r.icon&&!String(r.icon).startsWith("mdi:")?An(r.icon):r.icon?`<ha-icon icon="${Ee(r.icon)}"></ha-icon>`:""}<span>${Ee(r.name||"Slide "+(a+1))}</span></button>`).join("")}</nav>
            <nav class="io"><button data-io="0" class="active">${An("home")}<span>Buiten</span></button><button data-io="1">${An("door")}<span>Binnen</span></button></nav>
            <div class="pres"><span class="pav"></span><button class="rotb" title="Huis laten draaien of stilzetten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="9.5" ry="4" opacity=".45"/><path d="M12 4.5l5 2.7v5.6l-5 2.7-5-2.7V7.2z"/><path d="M7 7.2l5 2.7 5-2.7 M12 9.9v5.6"/></svg></button><button class="sunb" title="Zonnestand en schaduw door de dag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg></button></div></div>
            <div class="clock"><div class="time"></div><div class="date"></div></div>
          </header>
          <aside class="col left"></aside>
          <aside class="col right"></aside>
          <section class="hero"></section>
          <footer class="row bottom"></footer>
        </div>
        <div class="sunpanel glass" hidden>
          <div class="sph"><span class="spr"></span><button class="spx" title="Sluiten">\xD7</button></div>
          <div class="spd"><button data-d="0">Vandaag</button><button data-d="3-20">20 mrt</button><button data-d="6-21">21 jun</button><button data-d="9-22">22 sep</button><button data-d="12-21">21 dec</button></div>
          <div class="spt"><span class="sprise"></span><input type="range" min="0" max="1439" step="1" aria-label="Tijd van de dag"><span class="spset"></span></div>
          <div class="spb"><button class="spplay">\u25B6 Dag afspelen</button><button class="spnow">Nu</button></div>
        </div>
        </div>
        <div class="page dash"></div>
        </div>
      </ha-card>`;let n=this.shadowRoot;n.querySelectorAll("nav button[data-i]").forEach(r=>r.addEventListener("click",()=>this._go(+r.dataset.i))),n.querySelectorAll("nav.io button").forEach(r=>r.addEventListener("click",()=>this._setInside(r.dataset.io==="1"))),n.querySelectorAll(".rail .rb, .rail .rlogo").forEach(r=>r.addEventListener("click",()=>this._goPage(+r.dataset.p))),n.querySelector(".rotb").addEventListener("click",()=>this._setRotate(!this._rotate)),this._bindSun(),this._buildLabels();let i=null;n.querySelector(".ui").addEventListener("touchstart",r=>{r.target.closest(".glass")&&!r.target.closest(".thermo, .row")&&(i=r.touches[0].clientX)},{passive:!0}),n.querySelector(".ui").addEventListener("touchend",r=>{if(i==null)return;let a=r.changedTouches[0].clientX-i;i=null,Math.abs(a)>60&&this._go(this._slide+(a<0?1:-1))});try{this._thZone=+(localStorage.getItem("huis3d-thzone")||0)||0}catch{this._thZone=0}this._scene?.dispose();try{this._scene=new oo(n.querySelector(".stage"));let r=null;try{r=localStorage.getItem("huis3d-rotate")}catch{}this._setRotate(r!=null?r==="1":t.auto_rotate!==!1,!0),this._scene.setView(this._viewOf(this._slide),!0),this.isConnected&&this._scene.start(),this._buildFlowLabels(n.querySelector(".stage"))}catch(r){n.querySelector(".stage").innerHTML=`<div class="err">3D kon niet starten: ${Ee(r.message)}</div>`}this._idle.attach(n.querySelector(".root")),this._renderSlide(),this._tickClock()}_goHome(){let t=this._config.pages.findIndex(e=>e.type==="house");t>=0&&this._page!==t&&this._goPage(t),this._inside&&this._setInside(!1),this._slide!==0&&this._go(0)}_wxCfg(){return this._config.pages.find(t=>t.type==="weather")||{weather:"weather.thuis"}}async _subForecast(){if(this._fcSubbed||!this._hass)return;let t=this._wxCfg().weather;if(t){this._fcSubbed=!0,this._fc={daily:this._st(t)?.attributes.forecast||[]},this._fcUnsub=[];for(let e of["hourly","daily"]){if(this._hass.demoForecast){this._fc[e]=this._hass.demoForecast(e);continue}try{this._fcUnsub.push(await this._hass.connection.subscribeMessage(n=>{this._fc[e]=n.forecast||[],this._update()},{type:"weather/subscribe_forecast",forecast_type:e,entity_id:t}))}catch{}}this._update()}}_updWeather(t){let e=this._wxCfg(),n=this._st(e.weather),i=n?.attributes||{},r=+this._now(),a=this._st(this._config.sun_entity||"sun.sun")?.state==="below_horizon",o=Number(this._st(e.temperature)?.state??i.temperature);t.dataset.cond!==`${n?.state}${a}`&&(t.dataset.cond=`${n?.state}${a}`,t.querySelector(".wsi").innerHTML=Si(n?.state,a)),t.querySelector(".wst .v").textContent=isNaN(o)?"\u2014":Se(o,0);let l=(this._fc?.daily||[])[0];t.querySelector(".wsc").textContent=`${Dr[n?.state]||n?.state||""}${l?` \xB7 ${Se(l.templow??l.temperature,0)}\xB0 / ${Se(l.temperature,0)}\xB0`:""}`;let c=ju(this,e);t.querySelector(".wsa").innerHTML=c.deg!=null?`<svg viewBox="0 0 20 20"><g transform="rotate(${c.deg} 10 10)"><path d="M10 17 L6 5 L10 7.5 L14 5 Z" fill="currentColor"/></g></svg>`:"",t.querySelector(".wswt").textContent=c.b!=null?`${c.b} Bft${c.deg!=null?" "+Mi(c.deg):""}${c.kmh!=null?` \xB7 ${Se(c.kmh,0)} km/u`:""}`:"";let h=(this._fc?.hourly||[]).filter(m=>Date.parse(m.datetime)>r).filter((m,g)=>g%2===0).slice(0,5);t.querySelector(".wshr").innerHTML=h.map(m=>{let g=new Date(m.datetime).getHours();return`<div><span>${String(g).padStart(2,"0")}</span>${Si(m.condition,g<8||g>17)}<b>${Se(m.temperature,0)}\xB0</b></div>`}).join("");let d=(this._fc?.hourly||[]).filter(m=>{let g=Date.parse(m.datetime);return g>r&&g<r+12*36e5&&(m.precipitation||0)>=.2}),u=this._hass?.config||{},p=uh(r,u.latitude??52.62,u.longitude??4.63),f=m=>new Date(m).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),x=r<p.rise?`zon op ${f(p.rise)}`:r<p.set?`zon onder ${f(p.set)}`:`zon op ${f(p.rise+864e5)}`;t.querySelector(".wsf").innerHTML=`<span class="${d.length?"rain":"dry"}">${d.length?`Regen vanaf ${f(Date.parse(d[0].datetime))}`:"Droog komende 12 uur"}</span><span>${x}</span>`}_syncHeights(){this._hro?.disconnect();let t=this.shadowRoot,e=t.querySelector(".col.left .card.thermo"),n=t.querySelector(".col.right .card.wsum");if(!e||!n)return;let i=()=>{if(e.style.minHeight="",n.style.minHeight="",window.matchMedia("(max-width: 900px)").matches)return;let a=Math.max(e.offsetHeight,n.offsetHeight);e.style.minHeight=n.style.minHeight=a+"px"},r=0;this._hro=new ResizeObserver(()=>{cancelAnimationFrame(r),r=requestAnimationFrame(i)}),this._hro.observe(e),this._hro.observe(n),i()}_updPresence(){let t=this.shadowRoot.querySelector(".pav");if(!t)return;let e=this._config.slides.flatMap(r=>r.cards||[]).find(r=>r.persons)||{persons:"auto"},n=this._personIds(e).map(r=>[r,this._st(r)]).filter(([,r])=>r?.state==="home"),i=n.map(([r,a])=>r+"|"+(a.attributes.entity_picture||"")).join(",");t.dataset.k!==i&&(t.dataset.k=i,t.innerHTML=n.map(([r,a])=>{let o=a.attributes,l=o.friendly_name||r.split(".")[1].replace(/_/g," ");return`<button class="pav1" data-e="${Ee(r)}" title="${Ee(l)} is thuis"${o.entity_picture?` style="background-image:url(&quot;${Ee(o.entity_picture)}&quot;)"`:""}>${o.entity_picture?"":Ee(l.charAt(0).toUpperCase())}</button>`}).join(""),t.querySelectorAll(".pav1").forEach(r=>r.addEventListener("click",()=>this._moreInfo(r.dataset.e))))}_sunLL(){let t=this._solarCfg();return t?{lat:t.lat,lon:t.lon}:{lat:this._hass?.config?.latitude??52.62,lon:this._hass?.config?.longitude??4.63}}_sunDay(){if(this._sunT)return this._sunT.day;let t=new Date(this._now());return t.setHours(0,0,0,0),+t}_sunTime(){return this._sunT?new Date(this._sunT.day+this._sunT.min*6e4):this._now()}_sunRiseSet(t){let{lat:e,lon:n}=this._sunLL(),i=null,r=null,a=En(new Date(t),e,n).alt;for(let o=2;o<=1440;o+=2){let l=En(new Date(t+o*6e4),e,n).alt;a<-.833&&l>=-.833&&i==null&&(i=o),a>=-.833&&l<-.833&&(r=o),a=l}return{rise:i,set:r}}_applySun(){let t=this._config;if(!t||!this._hass)return;let{lat:e,lon:n}=this._sunLL(),i=this._sunTime(),r=En(i,e,n),a=this._st(t.sun_entity||"sun.sun"),o=t.night===!0||t.night!==!1&&(this._sunT||!a?r.alt<-.833:a.state==="below_horizon");o!==this._night&&(this._night=o,this.shadowRoot.querySelector(".root")?.classList.toggle("night",o)),this._scene&&this._scene.night!==o&&this._scene.setNight(o),this._scene?.setSunPosition(r.az,r.alt),this._scene?.setSky(r,Du(i,e,n));let l=this._sunDay(),c=l+"|"+e;if(this._pathKey!==c){this._pathKey=c;let h=[];for(let d=0;d<=1440;d+=10){let u=En(new Date(l+d*6e4),e,n);h.push([u.az,u.alt,d%60===0])}this._scene?.setSunPath(h),this._rs=this._sunRiseSet(l)}this._sunUI(r,i)}_sunUI(t,e){let n=this.shadowRoot.querySelector(".sunpanel");if(!n||n.hidden)return;let i=h=>h==null?"\u2014":`${String(Math.floor(h/60)).padStart(2,"0")}:${String(h%60).padStart(2,"0")}`,r=["N","NNO","NO","ONO","O","OZO","ZO","ZZO","Z","ZZW","ZW","WZW","W","WNW","NW","NNW"],a=e.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),o=e.toLocaleDateString("nl-NL",{day:"numeric",month:"long"}),l=t.alt>0?1/Math.tan(Math.max(t.alt,.5)*Math.PI/180):null;n.querySelector(".spr").innerHTML=t.alt>-.833?`<b>${a}</b> \xB7 ${o} \xB7 zon ${Se(Math.max(t.alt,0),0)}\xB0 hoog uit het ${r[Math.round(t.az/22.5)%16]}${l!=null?` \xB7 schaduw ${l>20?"> 20":Se(l,1)}\xD7 zo lang als hoog`:""}`:`<b>${a}</b> \xB7 ${o} \xB7 zon onder`,n.querySelector(".sprise").textContent="\u2191 "+i(this._rs?.rise),n.querySelector(".spset").textContent=i(this._rs?.set)+" \u2193";let c=n.querySelector("input");this.shadowRoot.activeElement!==c&&(c.value=this._sunT?this._sunT.min:e.getHours()*60+e.getMinutes()),n.querySelector(".spnow").classList.toggle("on",!this._sunT),n.querySelectorAll(".spd button").forEach(h=>h.classList.toggle("on",h.dataset.d===(this._sunChip||"0")))}_toggleSun(t){let e=this.shadowRoot.querySelector(".sunpanel");e&&(e.hidden=!t,this.shadowRoot.querySelector(".sunb")?.classList.toggle("on",t),this._scene?.setSunViz(t),this._scene?.setView(t?"sun":this._inside?"interior":this._viewOf(this._slide)),t||(this._stopPlay(),this._sunT=null,this._sunChip="0"),this._pathKey=null,this._applySun())}_stopPlay(){this._playRaf&&cancelAnimationFrame(this._playRaf),this._playRaf=null;let t=this.shadowRoot.querySelector(".spplay");t&&(t.textContent="\u25B6 Dag afspelen")}_playDay(){if(this._playRaf)return this._stopPlay();let t=this._sunDay(),e=this._sunRiseSet(t),n=Math.max(0,(e.rise??360)-25),i=Math.min(1439,(e.set??1080)+25),r=16e3*Math.sqrt((i-n)/720),a=performance.now(),o=this._sunT&&this._sunT.min>n&&this._sunT.min<i-5?(this._sunT.min-n)/(i-n):0;this.shadowRoot.querySelector(".spplay").textContent="\u275A\u275A Pauze";let l=c=>{let h=Math.min(1,o+(c-a)/r);this._sunT={day:t,min:Math.round(n+(i-n)*h)},this._applySun(),h<1?this._playRaf=requestAnimationFrame(l):this._stopPlay()};this._playRaf=requestAnimationFrame(l)}_bindSun(){let t=this.shadowRoot,e=t.querySelector(".sunpanel");if(!e)return;t.querySelector(".sunb").addEventListener("click",()=>this._toggleSun(e.hidden)),e.querySelector(".spx").addEventListener("click",()=>this._toggleSun(!1));let n=e.querySelector("input");n.addEventListener("input",()=>{this._stopPlay(),this._sunT={day:this._sunDay(),min:+n.value},this._applySun()}),e.querySelectorAll(".spd button").forEach(i=>i.addEventListener("click",()=>{this._stopPlay();let r=this._now(),a;if(i.dataset.d==="0"){let o=new Date(r);o.setHours(0,0,0,0),a=+o}else{let[o,l]=i.dataset.d.split("-").map(Number);a=+new Date(r.getFullYear(),o-1,l)}this._sunChip=i.dataset.d,this._sunT={day:a,min:this._sunT?this._sunT.min:r.getHours()*60+r.getMinutes()},this._pathKey=null,this._applySun()})),e.querySelector(".spplay").addEventListener("click",()=>this._playDay()),e.querySelector(".spnow").addEventListener("click",()=>{this._stopPlay(),this._sunT=null,this._sunChip="0",this._pathKey=null,this._applySun()})}_setRotate(t,e){this._rotate=t,this._scene?.setAutoRotate(t);let n=this.shadowRoot.querySelector(".rotb");if(n&&(n.classList.toggle("on",t),n.title=t?"Huis draait \u2013 tik om te stoppen":"Huis staat stil \u2013 tik om te draaien"),!e)try{localStorage.setItem("huis3d-rotate",t?"1":"0")}catch{}}_goPage(t,e){let n=this._config,i=n.pages[t];if(!i)return;if(i.navigation_path){history.pushState(null,"",i.navigation_path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));return}if(t===this._page&&!e)return;this._page=t;let r=this.shadowRoot;r.querySelectorAll(".rail .rb, .rail .rlogo").forEach(l=>l.classList.toggle("active",+l.dataset.p===t)),this._pageObj?.destroy(),this._pageObj=null;let a=r.querySelector(".page.dash"),o=r.querySelector(".page.house");i.type==="house"?(a.classList.remove("on"),a.innerHTML="",o.classList.add("on"),this.isConnected&&this._idle.mode==="awake"&&this._scene?.start()):(this._scene?.stop(),o.classList.remove("on"),a.classList.add("on"),a.scrollTop=0,this._pageObj=Ku(this,i,a),this._pageObj?.render(),this._hass&&this._pageObj?.update(),this._tickClock()),r.querySelector(".root").dataset.page=i.type}_setInside(t,e){this._inside=!!t;let n=this.shadowRoot;n.querySelectorAll("nav.io button").forEach(i=>i.classList.toggle("active",i.dataset.io==="1"===this._inside)),n.querySelector(".root").classList.toggle("inside",this._inside),this._scene?.setInterior(this._inside),e||this._scene?.setView(this._inside?"interior":this._viewOf(this._slide)),this._scene&&(this._scene.onFrame=this._inside?()=>this._placeLabels():null),this._updateLabels()}_roomCfg(){return this._config.rooms||kr.rooms}_buildLabels(){let t=this.shadowRoot.querySelector(".labels");t.querySelectorAll(".rl").forEach(e=>e.remove()),this._labels={};for(let[e,n]of Object.entries(this._roomCfg())){let i=document.createElement("div");i.className="rl",i.innerHTML=`<div class="rn">${Ee(n.name||e)}</div><div class="rv"></div>`,i.addEventListener("click",()=>n.temperature&&this._moreInfo(n.temperature)),t.appendChild(i),this._labels[e]=i}}_updateLabels(){if(!(!this._labels||!this._hass))for(let[t,e]of Object.entries(this._roomCfg())){let n=this._labels[t];if(!n)continue;let i=[];if(e.temperature){let a=this._fmt({entity:e.temperature,decimals:1});a.raw!=null&&i.push(`${a.v}\xB0`)}if(e.humidity){let a=this._fmt({entity:e.humidity,decimals:0});a.raw!=null&&i.push(`${a.v}% vocht`)}let r=[].concat(this._config.lights?.[t]||[]).some(a=>this._st(a)?.state==="on");r&&i.push("licht aan"),n.querySelector(".rv").textContent=i.join(" \xB7 "),n.classList.toggle("lit",r)}}_placeLabels(){let t=this._scene,e=this.shadowRoot;if(!t||!this._labels)return;let n=t.container.clientWidth,i=t.container.clientHeight,r=t.projectRooms().filter(u=>this._labels[u.id]&&u.visible),a=r.reduce((u,p)=>u+p.x,0)/Math.max(1,r.length),o={l:[],r:[]};r.forEach(u=>o[u.x<a?"l":"r"].push(u));let l="",c=n<700,h=c?70:150;for(let[u,p]of Object.entries(o)){p.sort((x,m)=>x.y-m.y);let f=-1e9;for(let x of p){let m=this._labels[x.id],g=m.offsetWidth||120,b=m.offsetHeight||36,v=Math.max(x.y-b/2-26,f+8,70);f=v+b;let _=u==="l"?Math.max(8,x.x-h-g):Math.min(n-g-8,x.x+h);m.style.transform=`translate(${_|0}px, ${v|0}px)`,m.style.opacity=1;let T=u==="l"?_+g:_,A=v+b-3;l+=`<line x1="${x.x|0}" y1="${x.y|0}" x2="${T|0}" y2="${A|0}"/><line x1="${T|0}" y1="${A|0}" x2="${(u==="l"?_:_+g)|0}" y2="${A|0}"/><circle cx="${x.x|0}" cy="${x.y|0}" r="3"/>`}}for(let u of Object.keys(this._labels))r.find(p=>p.id===u)||(this._labels[u].style.opacity=0);let d=e.querySelector(".labels svg");d.setAttribute("viewBox",`0 0 ${n} ${i}`),d.innerHTML=l}_viewOf(t){return this._config.slides[t]?.view||(t===0?"house":"solar")}_go(t){let e=this._config.slides.length;if(t=(t%e+e)%e,t===this._slide)return;this._slide=t,this._inside&&this._config.slides[t]?.solar&&this._setInside(!1,!0),this._scene?.setView(this._inside?"interior":this._viewOf(t));let n=this.shadowRoot.querySelector(".ui");n.classList.add("switching"),setTimeout(()=>{this._renderSlide(),this._update(),n.classList.remove("switching")},220)}_renderSlide(){let t=this.shadowRoot,e=this._config.slides[this._slide];t.querySelectorAll("nav button[data-i]").forEach((o,l)=>o.classList.toggle("active",l===this._slide)),t.querySelector("nav.io").classList.toggle("off",!!e.solar);let n={left:[],right:[],bottom:[]};(e.cards||[]).forEach((o,l)=>{o.persons||(n[o.position]||n.bottom).push({cd:o,idx:l})});for(let o of["left","right","bottom"])t.querySelector(`.${o}`).innerHTML=n[o].map(({cd:l,idx:c})=>l.thermostat?Nu(l,c,this._thZone||0):l.climate?Fu(l,c):o==="bottom"&&e.bottom_style!=="cards"?Bu(l,c):l.summary==="weather"?`
        <div class="glass card wsum" data-idx="${c}" tabindex="0">
          <div class="wsh"><span>${Ee(l.name||"Weer")}</span><span class="wsgo">\u203A</span></div>
          <div class="wsn"><div class="wsi"></div><div class="wst"><span class="v">\u2014</span><span class="u">\xB0</span></div><div class="wsr"><div class="wsc"></div><div class="wsw"><span class="wsa"></span><span class="wswt"></span></div></div></div>
          <div class="wshr"></div>
          <div class="wsf"></div>
        </div>`:l.persons?`
        <div class="glass card people" data-idx="${c}">
          <div class="pname">${Ee(l.name||"Wie is er thuis")}<span class="pcount"></span></div>
          <div class="plist">${this._personIds(l).map(h=>`<button class="pp" data-e="${Ee(h)}"><span class="av"></span><span class="pt2"><b></b><small></small></span></button>`).join("")}</div>
        </div>`:`
        <div class="glass card" data-idx="${c}" tabindex="0">
          <div class="ic">${Xy(l.icon)}</div>
          <div class="txt">
            <div class="name">${Ee(l.name||l.entity)}</div>
            <div class="val"><span class="v">\u2014</span><span class="u"></span></div>
            <div class="sec"></div>
          </div>
          ${l.bar_max?'<div class="bar"><i></i></div>':""}
        </div>`).join("");let i=this._config.pages?.findIndex(o=>o.type==="flights")??-1;i>=0&&!e.solar&&t.querySelector(".right")&&(t.querySelector(".right").insertAdjacentHTML("beforeend",'<div class="glass card fover" tabindex="0" hidden></div>'),t.querySelector(".card.fover").addEventListener("click",()=>this._goPage(i)));let r=this._config.pages?.findIndex(o=>o.type==="sea"&&o.tide_forecast)??-1;if(r>=0&&!e.solar&&(t.querySelector(".right")||t.querySelector(".left"))){let o=t.querySelector(".right"),l=o?.querySelector(".card.wsum"),c='<div class="glass card ftide" tabindex="0"></div>';l?l.insertAdjacentHTML("afterend",c):(o||t.querySelector(".left")).insertAdjacentHTML("afterbegin",c),t.querySelector(".card.ftide").addEventListener("click",()=>this._goPage(r))}t.querySelectorAll(".card.people .pp").forEach(o=>o.addEventListener("click",()=>this._moreInfo(o.dataset.e))),t.querySelectorAll(".card.wsum .wsi").forEach(o=>o.addEventListener("click",l=>{l.stopPropagation();let c=[["rainy","Regen"],["pouring","Stortbui met wind"],["lightning-rainy","Onweer"],["hail","Hagel"],["snowy","Sneeuw"],["fog","Mist"],["windy","Harde wind"],["cloudy","Bewolkt"],["sunny","Zon"]],h=this._wxDemo&&this._wxDemo.until>Date.now()?this._wxDemo.i+1:0;if(clearTimeout(this._wxDemoT),h>=c.length){this._wxDemo=null,this._toast?.("Weer: live"),this._update();return}this._wxDemo={i:h,state:c[h][0],until:Date.now()+2e4},this._wxDemoT=setTimeout(()=>{this._wxDemo=null,this._update()},20100);let d=o.closest(".wsum").querySelector(".wxdemo");d||(o.closest(".wsum").insertAdjacentHTML("beforeend",'<div class="wxdemo"></div>'),d=o.closest(".wsum").querySelector(".wxdemo")),d.textContent="Demo: "+c[h][1],d.classList.add("on"),clearTimeout(this._tagT),this._tagT=setTimeout(()=>d.classList.remove("on"),2e4),this._update()})),t.querySelectorAll(".card.wsum").forEach(o=>{let l=()=>{let c=this._config.pages.findIndex(h=>h.type==="weather");c>=0?this._goPage(c):this._moreInfo(this._wxCfg().weather)};o.addEventListener("click",l),o.addEventListener("keydown",c=>{c.key==="Enter"&&l()})}),t.querySelectorAll(".card.thermo").forEach(o=>Uu(this,o,e.cards[+o.dataset.idx])),this._syncHeights(),t.querySelectorAll(".card.clim").forEach(o=>zu(this,o,e.cards[+o.dataset.idx])),t.querySelectorAll(".row .chip").forEach(o=>{let l=e.cards[+o.dataset.idx];o.addEventListener("click",()=>{let c=l.page?this._config.pages.findIndex(d=>d.type===l.page):-1,h=l.source==="solar_now"?this._config.slides.findIndex(d=>d.solar):-1;if(l.toggle&&l.entity){this._hass.callService("homeassistant","toggle",{entity_id:l.entity});return}h>=0?this._go(h):c>=0?this._goPage(c):l.entity&&this._moreInfo(l.entity)})}),t.querySelectorAll(".card:not(.people):not(.wsum):not(.thermo):not(.clim):not(.fover):not(.ftide)").forEach(o=>{let l=e.cards[+o.dataset.idx],c=()=>l.entity&&this._moreInfo(l.entity);o.addEventListener("click",c),o.addEventListener("keydown",h=>{h.key==="Enter"&&c()})});let a=t.querySelector(".hero");e.solar?(a.innerHTML=`
        <div class="glass solarhero sh-now">
          <div><div class="gtitle">Opbrengst nu</div><div class="gauge">
            <svg viewBox="0 0 120 70"><path class="track" d="M10 62 A50 50 0 0 1 110 62"/><path class="arc" d="M10 62 A50 50 0 0 1 110 62" pathLength="100"/></svg>
            <div class="gval"><span class="v">\u2014</span><span class="u">kW</span><div class="gl"></div></div>
          </div></div>
          <div class="spark">
            <div class="sl"><span>Vandaag</span><span class="peak"></span></div>
            <svg viewBox="0 0 300 80" preserveAspectRatio="none"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc857" stop-opacity=".55"/><stop offset="1" stop-color="#ffc857" stop-opacity="0"/></linearGradient></defs><path class="clrl"/><path class="area" fill="url(#sg)"/><path class="line"/><line class="now" y1="0" y2="80"/></svg>
            <div class="axis"><span>06</span><span>09</span><span>12</span><span>15</span><span>18</span><span>21</span></div>
          </div>
        </div>
        <div class="glass solarhero sh-days">
          <div class="sdays">
            <div class="sl"><span>Opbrengst per dag</span><span class="sdt"></span></div>
            <div class="sdb"></div>
            <div class="lg"><i class="lself"></i>Zelf gebruikt <i class="lexp"></i>Teruggeleverd (gemeten)<span class="sdn"></span></div>
          </div>
        </div>`,a.querySelector(".solarhero").addEventListener("click",()=>e.solar.power_entity&&this._moreInfo(e.solar.power_entity)),this._loadHistory(e.solar),this._loadSolarDays(!0)):a.innerHTML="",t.querySelector(".root").dataset.view=e.view||""}_st(t){return t&&this._hass?.states?.[t]}_solarCfg(){let t=this._config,e=t.slides.find(i=>i.solar)?.solar||t.solar;if(!e)return null;let n=this._hass?.config||{};return{...e,peak:e.peak_power||1720,tilt:e.tilt??48,azimuth:e.azimuth??270,lat:e.latitude??n.latitude??52.62,lon:e.longitude??n.longitude??4.63}}_solarNow(){let t=this._solarCfg();if(!t)return null;let e=this._st(t.power_entity);if(e&&!isNaN(Number(e.state))){let n=Number(e.state);return e.attributes.unit_of_measurement==="kW"&&(n*=1e3),{w:n,estimate:!1,o:t}}return{w:Pr(this._now(),t),estimate:!0,o:t}}_now(){return this._hass?.demoNow?this._hass.demoNow():new Date}_fmtSource(t){let e=this._solarCfg();if(!e)return{v:"\u2014",u:"",raw:null};let n=this._now(),i=Bs(n,e),r=a=>new Date(a).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"});switch(t.source){case"solar_now":{let a=this._solarNow();return a.w>=1e3?{v:Se(a.w/1e3,2),u:"kW",raw:a.w}:{v:Se(a.w,0),u:"W",raw:a.w,sec:a.estimate?"schatting, heldere lucht":""}}case"solar_today":{let a=Hs(i),o=Hs(i,+n);return{v:Se(o,2),u:"kWh",raw:o,sec:`van ${Se(a,2)} kWh bij heldere lucht`}}case"solar_peak":{let a=i.reduce((o,l)=>l[1]>o[1]?l:o,[0,0]);return{v:Se(a[1]/1e3,2),u:"kW",raw:a[1],sec:a[1]>0?"om "+r(a[0]):""}}case"sun":{let a=this._st(this._config.sun_entity||"sun.sun"),o=a?.attributes.elevation!=null?{alt:a.attributes.elevation,az:a.attributes.azimuth}:En(n,e.lat,e.lon),l=["N","NNO","NO","ONO","O","OZO","ZO","ZZO","Z","ZZW","ZW","WZW","W","WNW","NW","NNW"];return o.alt>0?{v:Se(o.alt,0),u:"\xB0 hoog",raw:o.alt,sec:"uit het "+l[Math.round(o.az/22.5)%16]}:{v:"Onder",u:"",raw:null,sec:"panelen liggen op het westen"}}case"sol_gen":case"sol_self":case"sol_export":case"use_today":case"net_today":case"saved_today":{let a=this._balance();if(!a)return{v:"\u2014",u:"",raw:null};let o=(d,u)=>Number(d).toLocaleString("nl-NL",{minimumFractionDigits:u,maximumFractionDigits:u}),l=d=>d==null?"\u2014":o(d,d>=10?1:2),c=d=>"\u20AC "+o(d,2),h=a.gen>.005?Math.round(a.self/a.gen*100):null;switch(t.source){case"sol_gen":return{v:l(a.gen),u:"kWh",raw:a.gen,sec:a.measured?"gemeten":`schatting \xB7 heldere lucht ${l(a.clear)}`};case"sol_self":return{v:l(a.self),u:"kWh",raw:a.self,sec:h!=null?`${h}% van de opwek`:"nog niets opgewekt"};case"sol_export":return{v:l(a.exp),u:"kWh",raw:a.exp,sec:a.exp!=null?`gemeten \xB7 ${c((a.exp||0)*a.pE)} vergoeding`:"geen meterdata"};case"use_today":return{v:l(a.use),u:"kWh",raw:a.use,sec:a.imp!=null?`${l(a.imp)} van het net + ${l(a.self)} eigen zon`:""};case"net_today":return{v:l(a.net),u:"kWh",raw:a.net,sec:a.use!=null?`${l(a.use)} verbruikt \u2212 ${l(a.gen)} opgewekt`:""};case"saved_today":{let d=this._sdays?.days?.reduce((u,p)=>u+xh(p.today?{...p,est:a.gen,exp:a.exp}:p,this._prices).eur,0);return{v:c(a.saved),u:"",raw:a.saved,sec:d!=null?`${this._sdays.days.length} dagen samen ${c(d)}`:`zon \xD7 \u20AC ${Se(a.pI,2)} per kWh`}}}return{v:"\u2014",u:"",raw:null}}case"solar_info":return{v:`${e.panels||4} \xD7 ${Math.round(e.peak/(e.panels||4))}`,u:"Wp",raw:null,sec:`${Se(e.peak/1e3,2)} kWp \xB7 westdak ${Math.round(e.tilt)}\xB0`}}return{v:"\u2014",u:"",raw:null}}_balance(){let t=this._solarCfg();return t?lf(this,t,t,this._sdays,this._prices):null}async _loadSolarDays(t){let e=this._solarCfg();if(!e||!this._hass||this._sdLoading)return;if(!t&&this._sdays&&Date.now()-this._sdays.ts<10*6e4){this._drawDays();return}this._sdLoading=!0;try{this._prices||(this._prices=await af(this._hass,e)),(!this._sdays||Date.now()-this._sdays.ts>10*6e4)&&(this._sdays=await of(this,e,e,e.days||10))}catch{}this._sdLoading=!1,this._drawDays(),this._update();let n=this._config.slides[this._slide];n?.solar&&this._loadHistory(n.solar)}_drawDays(){let t=this.shadowRoot.querySelector(".sdays");if(!t||!this._sdays)return;let e=this._balance(),n=this._sdays.days.map(h=>h.today&&e?{...h,est:e.gen,exp:e.exp}:h),i=n.map(h=>xh(h,this._prices)),r=Math.max(.3,...i.map(h=>h.gen),...n.map(h=>h.clear)),a=h=>Number(h).toLocaleString("nl-NL",{minimumFractionDigits:h>=1?1:2,maximumFractionDigits:h>=1?1:2}),o=h=>new Date(h).toLocaleDateString("nl-NL",{weekday:"short"}).replace(".","");t.querySelector(".sdb").innerHTML=n.map((h,d)=>{let u=i[d],p=f=>Math.max(0,f/r*100);return`<div class="sdc${h.today?" tod":""}" title="${new Date(h.d0).toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"})}: ${a(u.gen)} kWh opgewekt (${a(u.self)} zelf gebruikt, ${a(u.exp)} teruggeleverd) \xB7 \u20AC ${u.eur.toLocaleString("nl-NL",{minimumFractionDigits:2,maximumFractionDigits:2})} bespaard">
        <div class="sdv">${a(u.gen)}</div>
        <div class="sdbar"><i class="clr" style="height:${p(h.clear).toFixed(1)}%"></i><i class="self" style="height:${p(u.self).toFixed(1)}%"></i><i class="exp" style="height:${p(u.exp).toFixed(1)}%;bottom:${p(u.self).toFixed(1)}%"></i></div>
        <div class="sdd">${h.today?"vandaag":o(h.d0)}</div></div>`}).join("");let l=i.reduce((h,d)=>h+d.gen,0),c=i.reduce((h,d)=>h+d.eur,0);t.querySelector(".sdt").textContent=`${n.length} dagen: ${a(l)} kWh \xB7 \u20AC ${c.toLocaleString("nl-NL",{minimumFractionDigits:2,maximumFractionDigits:2})} bespaard`,t.querySelector(".sdn").textContent=this._solarCfg()?.energy_stat?"":"opwek geschat uit zon en bewolking"}_fmt(t){if(t.source)return this._fmtSource(t);let e=this._st(t.entity);if(!e)return{v:"\u2014",u:"",raw:null,sec:t.entity?"niet gevonden":""};let n=t.attribute?e.attributes[t.attribute]:e.state,i=t.unit??(t.attribute?"":e.attributes.unit_of_measurement||""),r=t.entity.split(".")[0];if(r==="weather"&&!t.attribute){let o=e.attributes.temperature,l=e.attributes.temperature_unit||"\xB0C";return{v:o!=null?Se(o,1):"\u2014",u:l,raw:o,sec:hf[e.state]||e.state}}if(r==="binary_sensor"&&!t.attribute){let o=df[e.attributes.device_class]||df[/deur|door/.test(t.entity)?"door":/beweging|motion|bezetting/.test(t.entity)?"motion":""];if(o&&(n==="on"||n==="off"))return{v:o[n==="on"?1:0],u:"",raw:null}}let a=Number(n);if(n!==""&&n!=null&&!isNaN(a)){let o=a,l=t.decimals;return i==="W"&&Math.abs(a)>=1e3&&!t.unit&&(o=a/1e3,i="kW"),l==null&&(l=Math.abs(o)>=100?0:Math.abs(o)<1&&o!==0?2:1),{v:Se(o,l),u:i,raw:a}}return{v:qy[n]||n,u:"",raw:null}}_updTide(){let t=this.shadowRoot.querySelector(".card.ftide");if(!t)return;let e=this._config.pages.find(E=>E.type==="sea")||{},n=+this._now(),i=E=>{let U=Number(this._st(E)?.state);return isNaN(U)?null:U},r=po(this._st(e.tide_forecast));if(!r.length){t.innerHTML='<div class="fo-h"><span>'+An("wave")+' Eb en vloed</span></div><div class="mrows"><div><span>Geen verwachting</span></div></div>';return}let a=`${r.length}|${r[0][0]}|${Math.floor(n/3e5)}`;if(t.dataset.k===a)return;t.dataset.k=a;let o=i(e.tide_now)??r.reduce((E,U)=>Math.abs(U[0]-n)<Math.abs(E[0]-n)?U:E)[1],l=r.find(E=>E[0]>=n+30*6e4),c=l?l[1]>o:null,h=[];for(let[E,U]of[[e.high_water,!0],[e.low_water,!1]]){let N=this._st(E),B=Date.parse(N?.attributes?.Expected_Peak_Time||"");N&&!isNaN(B)&&h.push({t:B,v:i(E),hw:U})}let d=fh(r),u=(h.length?h:d.filter(E=>E.t>n)).sort((E,U)=>E.t-U.t).slice(0,2),p=E=>new Date(E).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),f=n-6*36e5,x=n+18*36e5,m=r.filter(E=>E[0]>=f-36e5&&E[0]<=x+36e5),g=260,b=34,v=m.map(E=>E[1]),_=Math.min(...v,o),T=Math.max(...v,o),A=E=>(E-f)/(x-f)*g,C=E=>4+(1-(E-_)/(T-_||1))*(b-8),L=m.map(E=>`${A(E[0]).toFixed(1)},${C(E[1]).toFixed(1)}`).join(" "),w=`<svg viewBox="0 0 ${g} ${b}" class="tsp" preserveAspectRatio="none"><polygon points="0,${b} ${L} ${g},${b}" fill="rgba(100,170,255,.08)"/><polyline points="${L}" fill="none" stroke="#7fb8ff" stroke-opacity=".7" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
      <circle cx="${A(n)}" cy="${C(o).toFixed(1)}" r="3" fill="#fff"/></svg>`;t.innerHTML=`<div class="fo-h"><span>${An("wave")} Eb en vloed</span><small>${c==null?"":c?"vloed \xB7 ":"eb \xB7 "}${Math.round(o)} cm</small></div>${w}
      <div class="tnx">${u.map(E=>`<span>${E.hw?"Hoog":"Laag"} <b>${p(E.t)}</b></span>`).join("")}</div>`}_updFlyover(){let t=this.shadowRoot.querySelector(".card.fover");if(!t)return;let e=this._config.pages.find(o=>o.type==="flights")||{},n=e.audible_km||5,i=(this._hass.states[e.entity||"sensor.flightradar24_current_in_area"]?.attributes.flights||[]).filter(o=>o&&!o.on_ground&&Un(o)!=null&&Un(o)<=n).sort((o,l)=>Un(o)-Un(l)),r=i[0];if(t.hidden=!1,!r){let o=this._hass.states[e.entity||"sensor.flightradar24_current_in_area"]?.attributes.flights||[],l=new Date(this._now());l.setHours(0,0,0,0);let c=mo().filter(x=>x.t>=+l),h=c.filter(x=>x.x===1).sort((x,m)=>m.t-x.t),d=h.filter(x=>x.h>0).sort((x,m)=>x.h-m.h)[0],u=h[0],p=x=>new Date(x).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),f=`d|${h.length}|${c.length}|${o.length}|${u?.t}|${ae.at?1:0}`;if(t.dataset.k===f)return;t.dataset.k=f,t.innerHTML=`<div class="fo-h"><span>${An("plane")} Vliegtuigen vandaag</span><small>${o.filter(x=>!x.on_ground).length} in de buurt</small></div>
        <div class="mrows"><div><span>Boven het huis</span><b>${h.length} ${h.length===1?"vlucht":"vluchten"}</b></div><div><span>Laagste</span><b>${d?d.h.toLocaleString("nl-NL")+" m":"\u2014"}</b></div><div><span>Laatste</span><b>${u?p(u.t)+" \xB7 "+Ee(u.n):"\u2014"}</b></div></div>`;return}t.dataset.k="";let a=r.altitude!=null?Math.round(r.altitude*.3048):null;t.innerHTML=`<div class="fo-h"><span>${An("plane")} Nu boven het huis</span>${i.length>1?`<small>+${i.length-1}</small>`:""}</div>
      <div class="fo-b"><i></i><div class="fo-t"><div class="fo-r"><b>${Ee(r.flight_number||r.callsign||"\u2014")}</b><span>${Ee(r.airport_origin_code_iata||"?")} \u2192 ${Ee(r.airport_destination_code_iata||"?")}</span></div>
      <small>${a!=null?a.toLocaleString("nl-NL")+" m hoog \xB7 ":""}${(r.distance||0).toLocaleString("nl-NL",{maximumFractionDigits:1})} km</small>
      ${Yi(r)?`<em>${Ee(Yi(r))}</em>`:""}</div></div>`}_update(){if(!this._built||!this._hass)return;let t=this._config,e=this.shadowRoot,n=t.slides[this._slide];if(this._updFlyover(),this._updTide(),this._updPresence(),e.querySelectorAll(".card.wsum").forEach(a=>this._updWeather(a)),e.querySelectorAll(".card.thermo").forEach(a=>uo(this,a,n.cards[+a.dataset.idx])),e.querySelectorAll(".card.clim").forEach(a=>Ou(this,a,n.cards[+a.dataset.idx])),e.querySelectorAll(".row .chip").forEach(a=>this._updChip(a,n.cards[+a.dataset.idx])),e.querySelectorAll(".card:not(.people):not(.wsum):not(.thermo):not(.clim):not(.fover):not(.ftide)").forEach(a=>{let o=n.cards[+a.dataset.idx],l=this._fmt(o);a.querySelector(".v").textContent=l.v,a.querySelector(".u").textContent=l.u;let c=l.sec||"";if(o.secondary){let u=this._st(o.secondary);if(u&&o.secondary.startsWith("weather."))c=hf[u.state]||u.state;else{let p=this._fmt({entity:o.secondary});c=`${p.v}${p.u?" "+p.u:""}`}}a.querySelector(".sec").textContent=c;let h=this._st(o.entity);a.classList.toggle("alert",!!h&&(["unlocked","open"].includes(h.state)||/^binary_sensor\..*(deur|door|raam|window)/.test(o.entity)&&h.state==="on"));let d=a.querySelector(".bar i");d&&(d.style.width=`${Math.max(0,Math.min(100,(l.raw||0)/o.bar_max*100))}%`)}),this._applySun(),this._scene&&t.weather_fx!==!1){let a=this._st(this._wxCfg().weather),o=this._config.pages.find(u=>u.type==="sea")||{},l=Number(this._st(o.wind_kmh)?.state),c=this._wxDemo&&this._wxDemo.until>Date.now()?this._wxDemo.state:t.weather_demo,h=c?Xc({state:c,attributes:{wind_speed:["windy","pouring","lightning-rainy"].includes(c)?75:10,wind_bearing:250}}):Xc(a,{windKmh:isNaN(l)?void 0:l}),d=JSON.stringify(h);d!==this._scene._wxKey&&(this._scene._wxKey=d,this._scene.setWeather(h))}this._updFlows();let i={};for(let[a,o]of Object.entries(t.lights||{})){let l=0;for(let c of[].concat(o)){let h=this._st(c);h?.state==="on"&&(l=Math.max(l,h.attributes.brightness!=null?Math.max(.25,h.attributes.brightness/255):1))}i[a]=l}this._scene?.setRoomLights(i),t.fireplace?.entity&&this._scene?.setFire(this._st(t.fireplace.entity)?.state==="on"),this._updateLabels(),this._scene?.held&&Date.now()-(this._heldDraw||0)>1e4&&(this._heldDraw=Date.now(),this._scene.renderOnce());let r=this._solarNow();if(r){let a=r.o.peak,o=r.w;this._scene?.setSolar(o/a);let l=e.querySelector(".solarhero");if(l){let c=o;if(r.estimate){let h=Number(this._st(r.o.weather||this._wxCfg?.().weather)?.attributes.cloud_coverage),d=Number(this._st(t.pages?.find(u=>u.type==="energy")?.power)?.state);c=Math.max(o*xo(h),!isNaN(d)&&d<0?-d:0)}l.querySelector(".gval .v").textContent=Se(c/1e3,2),l.querySelector(".arc").style.strokeDasharray=`${Math.min(100,c/a*100)} 100`,l.querySelector(".gl").textContent=r.estimate?c>0?"schatting met bewolking":"geen opwek":`${Math.round(o/a*100)}% van piekvermogen`,this._drawDays()}}}async _loadHistory(t){let e=t?.power_entity;if(!e||!this._st(e)){let a=this._solarCfg();if(!a)return;let o=Bs(this._now(),a),l=this._sdays?.today;if(l&&l.pts.length){let c=Number(this._st(a.weather||this._wxCfg?.().weather)?.attributes.cloud_coverage),h=l.pts[l.pts.length-1][0];this._drawSpark([...l.pts.map(d=>[d[0],d[1]]),...o.filter(d=>d[0]>h).map(d=>[d[0],d[1]*xo(c)])],!0,o)}else this._drawSpark(o,!0);return}let n=Date.now(),i=this._history[e],r=i&&n-i.ts<5*6e4?i.pts:null;if(!r){r=[];let a=new Date;a.setHours(0,0,0,0);try{if(this._hass?.callApi){let o=await this._hass.callApi("GET",`history/period/${a.toISOString()}?filter_entity_id=${encodeURIComponent(e)}&minimal_response&no_attributes`),l=o&&o[0]||[],c=this._st(e)?.attributes.unit_of_measurement==="kW";r=l.map(h=>[new Date(h.last_changed||h.lu*1e3).getTime(),(Number(h.state||h.s)||0)*(c?1e3:1)]).filter(h=>!isNaN(h[1]))}else this._hass?.demoHistory&&(r=this._hass.demoHistory(e))}catch{r=this._hass?.demoHistory?this._hass.demoHistory(e):[]}this._history[e]={ts:n,pts:r}}this._drawSpark(r)}_drawSpark(t,e,n){let i=this.shadowRoot.querySelector(".spark");if(!i)return;let r=this._now();r.setHours(6,0,0,0);let a=r.getTime(),o=a+15*36e5;i.querySelector(".sl span").textContent=e?n?"Vandaag, geschat":"Vandaag, heldere lucht":"Vandaag";let l=Math.max(1,...t.map(v=>v[1]),...(n||[]).map(v=>v[1])),c=v=>(v-a)/(o-a)*300,h=v=>76-v/l*70,d=(n||[]).filter(v=>v[0]>=a&&v[0]<=o);i.querySelector(".clrl")?.setAttribute("d",d.length>1?d.map((v,_)=>`${_?"L":"M"}${c(v[0]).toFixed(1)} ${h(v[1]).toFixed(1)}`).join(" "):"");let u=v=>(v-a)/(o-a)*300,p=v=>76-v/l*70,f=t.filter(v=>v[0]>=a&&v[0]<=o);if(f.length<2){i.querySelector(".line").setAttribute("d",""),i.querySelector(".area").setAttribute("d",""),i.querySelector(".peak").textContent="nog geen data";return}let x=f.map((v,_)=>`${_?"L":"M"}${u(v[0]).toFixed(1)} ${p(v[1]).toFixed(1)}`).join(" ");i.querySelector(".line").setAttribute("d",x),i.querySelector(".area").setAttribute("d",`${x} L${u(f[f.length-1][0]).toFixed(1)} 80 L${u(f[0][0]).toFixed(1)} 80 Z`);let m=u(+this._now()),g=i.querySelector(".now");g.setAttribute("x1",m),g.setAttribute("x2",m);let b=Math.max(...f.map(v=>v[1]));i.querySelector(".peak").textContent=`piek ${Se(b/1e3,2)} kW${n?` \xB7 helder ${Se(l/1e3,2)}`:""}`}_buildFlowLabels(t){t.querySelectorAll(".flab").forEach(e=>e.remove()),this._flab={};for(let e of["solar","grid"]){let n=document.createElement("div");n.className=`flab flab-${e}`,n.innerHTML='<span class="fdot"></span><span class="ft"><b></b><small></small></span>',t.appendChild(n),this._flab[e]=n}this._scene.onFlows=()=>{let e=this._scene.projectFlows();for(let n of["solar","grid"]){let i=this._flab[n],r=e[n];if(!r||this._inside){i.style.opacity="0";continue}let a=this._scene.container.clientWidth,o=this._scene.container.clientHeight,l=(i.offsetWidth||90)/2+6,c=(i.offsetHeight||30)/2+6,h=this._colR-this._colL>2*l?this._colL:0,d=this._colR-this._colL>2*l?this._colR:a,u=Math.min(d-l,Math.max(h+l,r.x)),p=Math.min(o-c-(this._botH||0),Math.max(c,r.y));i.style.transform=`translate(${u.toFixed(1)}px, ${p.toFixed(1)}px) translate(-50%, -50%)`,i.style.opacity=String(r.vis)}}}_updFlows(){let t=this._config;if(!this._scene||!this._flab)return;let e=(this.shadowRoot.querySelector(".sh-now")||this.shadowRoot.querySelector(".row.bottom"))?.getBoundingClientRect(),n=this._scene.container.getBoundingClientRect();this._botH=e&&e.height?Math.max(0,n.bottom-e.top+4):0;let i=this.shadowRoot.querySelector(".col.left")?.getBoundingClientRect(),r=this.shadowRoot.querySelector(".col.right")?.getBoundingClientRect();if(this._colL=i&&i.width?Math.max(0,i.right-n.left+4):0,this._colR=r&&r.width?Math.min(n.width,r.left-n.left-4):n.width,t.flows===!1){this._scene.setFlows({});return}let a=f=>Math.abs(f)>=1e3?`${Se(Math.abs(f)/1e3,2)} kW`:`${Se(Math.abs(f),0)} W`,o=this._idle?.solarNow(),l=o?o.w:null,c=t.pages?.find(f=>f.type==="energy")?.power,h=Number(this._st(c)?.state),d=c&&!isNaN(h)?h:null;this._scene.setFlows({solar:l,grid:d});let u=this._flab.solar,p=this._flab.grid;l!=null&&(u.querySelector("b").textContent=a(l),u.querySelector("small").textContent=o.estimate&&!o.back?"Zon (geschat)":"Zonnepanelen"),d!=null&&(p.querySelector("b").textContent=a(d),p.querySelector("small").textContent=d<0?"Naar het net":"Van het net",p.classList.toggle("back",d<0))}_lightIds(){let t=this._config.pages.find(e=>e.type==="lights");return t?(t.rooms||[]).flatMap(e=>(e.lights||[]).map(n=>typeof n=="string"?n:n.entity)):Object.values(this._config.lights||{}).flat()}_updChip(t,e){if(e.source==="solar_now"||e.source==="done"){let o=null,l=e.name||"";if(e.source==="solar_now"){let c=this._idle?.solarNow();c&&(o=c.w>=1e3?`${Se(c.w/1e3,2)} kW`:`${Se(c.w,0)} W`,l=e.name||"Zon wekt op")}else{let c=this._idle?.doneItems().find(h=>h.a.entity===e.entity);c&&(o=`${c.a.name||e.name||""} klaar`,l=`sinds ${String(c.t.getHours()).padStart(2,"0")}:${String(c.t.getMinutes()).padStart(2,"0")}`)}if(t.style.display=o?"":"none",!o)return;t.querySelector("b").textContent=o,t.querySelector("small").textContent=l,t.dataset.tone=e.tone||(e.source==="solar_now"?"green":"violet"),t.dataset.pulse="1";return}let n=Hu(this,e);if(t.style.display=n?"":"none",!n)return;let i,r=e.name||"",a="";if(e.source==="lights_on"){let o=this._lightIds(),l=o.filter(c=>this._st(c)?.state==="on").length;i=l?`${l} aan`:"Alles uit",a=l?"warm":"dim"}else{let o=this._fmt(e);i=`${o.v}${o.u?" "+o.u:""}`,e.export_name&&o.raw!=null&&o.raw<0?(r=e.export_name,i=`${this._fmt({...e}).v.replace("-","")}${o.u?" "+o.u:""}`,a="green"):e.warn_above!=null&&o.raw!=null&&o.raw>e.warn_above&&(a="hot");let l=this._st(e.entity);if(l&&/^binary_sensor\./.test(e.entity)&&l.state==="on"&&(a="alert"),l&&e.states){let c=l.state==="on";i=e.states[c?1:0]??i,a=c?e.tone_on||"hot":"dim"}}t.querySelector("b").textContent=i,t.querySelector("small").textContent=r,t.dataset.tone=a||e.tone||""}_startRest(){if(this._rest)return;let t=Number(this._config?.rest_after_minutes??3),e=()=>{this._lastAct=Date.now(),this._scene?.held&&document.visibilityState!=="hidden"&&(document.hasFocus?.()??!0)&&this._scene.hold(!1)},n=()=>this._scene?.hold(!0),i=()=>document.visibilityState==="hidden"?n():e(),r=["pointermove","pointerdown","touchstart","keydown","wheel","focus"];r.forEach(o=>window.addEventListener(o,e,{passive:!0,capture:!0})),window.addEventListener("blur",n),document.addEventListener("visibilitychange",i),this._lastAct=Date.now();let a=t>0?setInterval(()=>{Date.now()-this._lastAct>t*6e4&&n()},1e4):null;this._rest=()=>{r.forEach(o=>window.removeEventListener(o,e,{capture:!0})),window.removeEventListener("blur",n),document.removeEventListener("visibilitychange",i),clearInterval(a)}}_stopRest(){this._rest?.(),this._rest=null,this._scene?.hold(!1)}_moreInfo(t){let e=new Event("hass-more-info",{bubbles:!0,composed:!0});e.detail={entityId:t},this.dispatchEvent(e)}_tickClock(){let t=this.shadowRoot;if(!t.querySelector(".time"))return;let e=new Date,n=a=>String(a).padStart(2,"0"),i=`${n(e.getHours())}${n(e.getMinutes())}`;t.querySelectorAll(".time").forEach(a=>{a.dataset.t!==i&&(a.dataset.t=i,a.innerHTML=`<b>${n(e.getHours())}</b><i>:</i><span>${n(e.getMinutes())}</span>`)}),t.querySelectorAll(".date").forEach(a=>{a.textContent=e.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"})}),this._pageObj&&this._hass&&this._pageObj.update();let r=this._config?.slides[this._slide];r?.solar&&(this._loadHistory(r.solar),this._loadSolarDays())}};function uf(s,t){let{remote:e,type:n,page_overrides:i,__merged:r,...a}=t||{},o={...s,...a};return i&&Array.isArray(o.pages)&&(o.pages=o.pages.map(l=>i[l.type]?{...l,...i[l.type]}:l)),o}function An(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${(cf[s]||cf.home).split(" M").map((e,n)=>`<path d="${n?"M"+e:e}"/>`).join("")}</svg>`}function Xy(s){return s&&String(s).startsWith("mdi:")?`<ha-icon icon="${Ee(s)}"></ha-icon>`:An(s)}var Yy=`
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
.spark .clrl { fill:none; stroke: rgba(255,200,87,.45); stroke-width:1.2; stroke-dasharray: 3 3; vector-effect: non-scaling-stroke; }
.solarhero { flex-wrap:wrap; justify-content:center; box-sizing:border-box; width:100%; max-width:560px; row-gap:10px; column-gap:16px; }
.solarhero .spark { flex:1 1 220px; width:auto; min-width:0; } .solarhero .spark svg { width:100%; }
@media (max-height: 900px) { .solarhero .gauge { width:150px; height:94px; } .solarhero .gauge svg { width:150px; height:82px; } .sdb { height:84px; } .solarhero { padding:12px 16px; } }
.sdays { flex: 1 0 100%; border-top:1px solid rgba(255,255,255,.08); padding-top:10px; }
.sdb { display:flex; gap:6px; height:104px; align-items:stretch; }
.sdc { flex:1; display:flex; flex-direction:column; align-items:center; min-width:0; }
.sdv { font-size:10.5px; font-variant-numeric: tabular-nums; opacity:.8; height:14px; }
.sdbar { position:relative; flex:1; width:100%; max-width:30px; border-radius:6px 6px 3px 3px; background: rgba(255,255,255,.05); overflow:hidden; }
.sdbar i { position:absolute; left:0; right:0; bottom:0; display:block; }
.sdbar .clr { border-top:1px dashed rgba(255,200,87,.45); background:none; }
.sdbar .self { background: linear-gradient(#ffc857, rgba(255,200,87,.55)); border-radius:4px 4px 0 0; box-shadow: 0 0 10px rgba(255,200,87,.35); }
.sdbar .exp { background:#fff1c9; }
.sdc.tod .sdbar { box-shadow: inset 0 0 0 1px rgba(255,255,255,.25); }
.sdc.tod .sdd { color:#ffc857; opacity:1; }
.sdd { font-size:10.5px; opacity:.55; margin-top:4px; text-transform:lowercase; }
.sdays .lg { display:flex; align-items:center; gap:6px; font-size:10.5px; opacity:.6; margin-top:6px; }
.sdays .lg i { width:9px; height:9px; border-radius:2px; display:inline-block; } .sdays .lg .lself { background:#ffc857; } .sdays .lg .lexp { background:#fff1c9; margin-left:8px; }
.sdn { margin-left:auto; }
/* zonne-slide: twee panelen onderin over de volle breedte, links nu/vandaag, rechts per dag, even hoog */
.hero .solarhero { flex:1 1 0; max-width:none; min-width:0; }
.sh-now { flex-wrap:nowrap; align-items:center; }
.sh-now .spark { flex:1 1 auto; }
.sh-days { flex-direction:column; align-items:stretch; }
.sh-days .sdays { border-top:0; padding-top:0; flex:1; display:flex; flex-direction:column; }
.sh-days .sdb { flex:1; min-height:84px; }
@media (min-width: 901px) {
  .root[data-view="solar"] .ui { grid-template-areas: "head head head" "left mid right" "hero hero hero"; }
  .root[data-view="solar"] .hero { grid-area: hero; align-items:stretch; justify-content:stretch; gap:14px; }
  .root[data-view="solar"] .row.bottom { display:none; }
}
.navs { display:flex; gap:8px; align-items:center; pointer-events:auto; }
.pres { display:flex; align-items:center; gap:10px; margin-left:6px; }
.pav { display:flex; gap:10px; } .pav:empty { display:none; }
.pav1, .rotb, .sunb { all:unset; box-sizing:border-box; cursor:pointer; width:38px; height:38px; border-radius:50%; display:grid; place-items:center; flex:none; transition: box-shadow .3s, opacity .3s, color .3s, filter .3s; }
.pav1 { background: rgba(255,255,255,.12) center/cover; color:#dfe6ef; font-weight:600; font-size:14px; box-shadow: 0 0 0 2px #ffc857, 0 0 10px rgba(255,200,87,.35); animation: pavin .35s ease-out; }
@keyframes pavin { from { opacity:0; transform: scale(.85); } to { opacity:1; transform:none; } }
.rotb { background: rgba(23,25,29,.55); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); color:#8a93a2; box-shadow: 0 0 0 2px rgba(255,255,255,.14); opacity:.6; }
.rotb svg { width:20px; height:20px; }
.rotb.on { color:#fff; opacity:1; box-shadow: 0 0 0 2px #ffc857, 0 0 10px rgba(255,200,87,.35); }
.rotb.on svg { animation: spin360 7s linear infinite; }
@keyframes spin360 { from { transform: rotateY(0deg); } to { transform: rotateY(360deg); } }
@media (prefers-reduced-motion: reduce) { .rotb.on svg { animation:none; } }
.sunb { background: rgba(23,25,29,.55); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); color:#8a93a2; box-shadow: 0 0 0 2px rgba(255,255,255,.14); opacity:.6; } .sunb svg { width:20px; height:20px; }
.sunb.on { color:#ffc857; opacity:1; box-shadow: 0 0 0 2px #ffc857, 0 0 10px rgba(255,200,87,.35); }
.sunpanel { position:absolute; z-index:4; left:50%; transform:translateX(-50%); top:86px; width:min(600px, calc(100% - 28px)); box-sizing:border-box; padding:12px 16px; display:flex; flex-direction:column; gap:10px; color:#e6ebf3; font-size:13px; }
.sunpanel[hidden] { display:none !important; }
.sph { display:flex; align-items:flex-start; justify-content:space-between; gap:10px; } .spr { line-height:1.4; opacity:.9; } .spr b { font-size:15px; font-variant-numeric:tabular-nums; }
.spx { all:unset; cursor:pointer; font-size:20px; line-height:1; opacity:.6; padding:0 4px; } .spx:hover { opacity:1; }
.spd, .spb { display:flex; gap:6px; flex-wrap:wrap; } .spb { justify-content:space-between; }
.spd button, .spb button { all:unset; cursor:pointer; padding:6px 11px; border-radius:10px; font-size:12.5px; background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.13); }
.spd button:hover, .spb button:hover { background:rgba(255,255,255,.13); }
.spd button.on, .spb button.on { background:rgba(255,200,87,.22); border-color:rgba(255,200,87,.6); color:#fff; }
.spt { display:flex; align-items:center; gap:10px; font-size:12px; font-variant-numeric:tabular-nums; opacity:.92; } .spt input { flex:1; accent-color:#ffc857; height:22px; }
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
  .sunpanel { top:calc(68px + 52vh - 6px); transform:translate(-50%,-100%); padding:8px 10px; gap:7px; border-radius:14px; } .spr { font-size:12px; } .spr b { font-size:13.5px; } .spd { flex-wrap:nowrap; overflow-x:auto; scrollbar-width:none; } .spd button, .spb button { padding:5px 9px; font-size:12px; white-space:nowrap; } .spt { gap:8px; }
  .ui { position:relative; inset:auto; padding:12px; gap:10px; grid-template-columns:1fr 1fr;
    grid-template-rows: 48px calc(52vh - 4px) auto auto auto; grid-template-areas: "head head" "gap gap" "left right" "mid mid" "bottom bottom"; }
  header { gap:8px; } .sub, .clock, .logo { display:none; } .title { font-size:17px; }
  nav button { padding:8px 10px; font-size:13px; }
  .col { justify-content:flex-start; gap:10px; }
  .card { padding:12px; gap:10px; } .card .v { font-size:19px; } .card .ic { width:32px; height:32px; }
  .hero { justify-content:stretch; align-items:stretch; } .solarhero { flex-direction:column; width:100%; gap:12px; } .spark, .spark svg { width:100%; } .solarhero { max-width:none; } .sdn { display:none; } .hero { flex-direction:column; gap:10px; } .sh-now { flex-direction:column; }
  .row { display:grid; grid-template-columns:1fr 1fr; } .row .card { max-width:none; }
  .hint { display:none; }
  .navs { flex-wrap:nowrap; gap:6px; } nav button > span:not(.orb) { display:none; } nav button { padding:8px 11px; } .pres, .pav { gap:7px; } .pav1, .rotb, .sunb { width:34px; height:34px; }
  .plist { flex-direction:column; gap:6px; } .card.people { min-width:0; }
  header { justify-content:center; } .brand { display:none; }
  .row.bottom { display:flex; flex-wrap:wrap; justify-content:flex-start; overflow:visible; } .chip { padding:6px 12px 6px 6px; } .chi { width:28px; height:28px; }
  .dialw { max-width:200px; }
  .ui { grid-template-columns:1fr 1fr; grid-template-rows: 48px calc(52vh - 4px) auto auto auto auto; grid-template-areas: "head head" "gap gap" "left left" "right right" "mid mid" "bottom bottom"; }
  .labels { height:52vh; top:68px; inset:68px 0 auto 0; }
  .inside .col.left, .inside .col.right { visibility:visible; }
}
`+Ju+rf;customElements.get("huis3d-card")||(customElements.define("huis3d-card",_h),window.customCards=window.customCards||[],window.customCards.push({type:"huis3d-card",name:"Huis 3D",description:"Ons huis in 3D met info-kaartjes en slides (o.a. zonnepanelen).",preview:!1}),console.info(`%c HUIS3D-CARD %c v${Wy} `,"background:#ffc857;color:#111;font-weight:700","background:#222;color:#fff"));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
