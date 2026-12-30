// R05D, 2080 × 1188. Evaluates multidimensional WASM keyforms and drives the
// v9 rigid constant-volume right-arm / 3D-bell-capelet WebGL pipeline at 60 FPS.
import {P2LPlayer} from './p2l.js?v=14';
import {EclipseRelic} from './eclipse-relic.js?v=2';

const LIFT=15,SPINE=17;
const pivot=[2*211.87674834,2*262.46078946]; // sewn end of Lift, Book=1
const cos=Math.cos,sin=Math.sin;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const ramp=(x,a,b)=>{
  const u=clamp((x-a)/(b-a),0,1);
  return u*u*(3-2*u);
};
const smoothstep=(a,b,x)=>ramp(x,a,b);

// Unified 320×280 right-arm stage grid [300..620, 365..645] & 160×280 3D bell capelet grid [400..560, 310..590]
const USX=300,USY=365,USW=320,USH=280;
const UCOLS=32,UROWS=28,UVERTS=(UCOLS+1)*(UROWS+1);
const CSX=400,CSY=310,CSW=160,CSH=280;
const CCOLS=14,CROWS=16,CVERTS=(CCOLS+1)*(CROWS+1);

function buildGrid(cols,rows,sx0,sy0,sw,sh){
  const uvs=new Float32Array((cols+1)*(rows+1)*2);
  const restPts=new Float32Array((cols+1)*(rows+1)*2);
  let k=0;
  for(let r=0;r<=rows;r++){
    const v=r/rows;
    for(let c=0;c<=cols;c++){
      const u=c/cols;
      uvs[k]=u;uvs[k+1]=v;
      restPts[k]=sx0+sw*u;restPts[k+1]=sy0+sh*v;
      k+=2;
    }
  }
  const idx=new Uint16Array(cols*rows*6);
  let m=0;
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      const i0=r*(cols+1)+c,i1=i0+1,i2=i0+cols+1,i3=i2+1;
      idx[m++]=i0;idx[m++]=i1;idx[m++]=i2;idx[m++]=i1;idx[m++]=i3;idx[m++]=i2;
    }
  }
  return {uvs,restPts,idx};
}

function tpsKernel(r2){return r2<=1e-8?0:r2*Math.log(r2)}
function invertMatrix(A,n){
  const M=new Float64Array(n*2*n),W=2*n;
  for(let r=0;r<n;r++){
    for(let c=0;c<n;c++)M[r*W+c]=A[r*n+c];
    M[r*W+n+r]=1;
  }
  for(let col=0;col<n;col++){
    let piv=col,maxV=Math.abs(M[col*W+col]);
    for(let r=col+1;r<n;r++){
      const v=Math.abs(M[r*W+col]);
      if(v>maxV){maxV=v;piv=r}
    }
    if(piv!==col){
      for(let c=0;c<W;c++){const tmp=M[col*W+c];M[col*W+c]=M[piv*W+c];M[piv*W+c]=tmp}
    }
    const diag=M[col*W+col]||1e-12;
    for(let c=0;c<W;c++)M[col*W+c]/=diag;
    for(let r=0;r<n;r++){
      if(r===col)continue;
      const f=M[r*W+col];
      if(!f)continue;
      for(let c=0;c<W;c++)M[r*W+c]-=f*M[col*W+c];
    }
  }
  const inv=new Float64Array(n*n);
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)inv[r*n+c]=M[r*W+n+c];
  return inv;
}

function precomputeTpsBasis(srcLandmarks,restPts,lambdas){
  const M=srcLandmarks.length,N=M+3;
  const L=new Float64Array(N*N);
  for(let i=0;i<M;i++){
    const [xi,yi]=srcLandmarks[i];
    const lamI=Array.isArray(lambdas)?lambdas[i]:(i>=M-4?.5:lambdas);
    for(let j=0;j<M;j++){
      if(i===j)L[i*N+j]=lamI;
      else{
        const dx=xi-srcLandmarks[j][0],dy=yi-srcLandmarks[j][1];
        L[i*N+j]=tpsKernel(dx*dx+dy*dy);
      }
    }
    L[i*N+M]=1;L[i*N+M+1]=xi;L[i*N+M+2]=yi;
    L[M*N+i]=1;L[(M+1)*N+i]=xi;L[(M+2)*N+i]=yi;
  }
  const Linv=invertMatrix(L,N);
  const numVerts=restPts.length/2;
  const basis=new Float32Array(numVerts*M);
  const phi=new Float64Array(N);
  for(let v=0;v<numVerts;v++){
    const x=restPts[v*2],y=restPts[v*2+1];
    for(let j=0;j<M;j++){
      const dx=x-srcLandmarks[j][0],dy=y-srcLandmarks[j][1];
      phi[j]=tpsKernel(dx*dx+dy*dy);
    }
    phi[M]=1;phi[M+1]=x;phi[M+2]=y;
    for(let i=0;i<M;i++){
      let s=0;
      for(let k=0;k<N;k++)s+=phi[k]*Linv[k*N+i];
      basis[v*M+i]=s;
    }
  }
  return basis;
}

const BOX_CORNERS=[[300,365],[620,365],[300,645],[620,645]];

function enrichHandLM(core13,exactMidThumb){
  const midIndex=[(core13[1][0]+core13[5][0])*.5,(core13[1][1]+core13[5][1])*.5];
  const midMiddle=[(core13[2][0]+core13[6][0])*.5,(core13[2][1]+core13[6][1])*.5];
  const midRing=[(core13[3][0]+core13[6][0]*.4+core13[7][0]*.6)*.5,(core13[3][1]+core13[6][1]*.4+core13[7][1]*.6)*.5];
  const midPinky=[(core13[4][0]+core13[7][0])*.5,(core13[4][1]+core13[7][1])*.5];
  return [...core13,exactMidThumb,midIndex,midMiddle,midRing,midPinky,...BOX_CORNERS];
}

// Strict 1.000x rigid Euclidean hand kinematics (v9):
//   - s in [0.00..0.18]: rigid 0.985x..1.000x K0 broadside hand sliding on flat front cover
//   - s in [0.21..0.33]: 90-deg corner flip at constant 37.6..39.1px palm width
//   - s in [0.34..1.00]: rigid 1.0000x Plan 1 hand rotating smoothly with opening book (0.0% scaling!)
const CORE_HAND_0=[
  [575,418],[611,426],[618,439],[616,450],[607,466],
  [539,437],[553,455],[555,471],
  [509,461],[520,474],[533,486],
  [495,483],[513,500]
];
const MID_THUMB_0=[546,433];
const SRC_HAND_0=enrichHandLM(CORE_HAND_0,MID_THUMB_0);

const CORE_HAND_PLAN1=[
  [406,547],[451,535],[473,538],[480,541],[478,552],
  [428,565],[455,563],[467,568],
  [416,568],[436,582],[454,586],
  [418,598],[448,598]
];
const MID_THUMB_PLAN1=[419,558];
const SRC_HAND_PLAN1=enrichHandLM(CORE_HAND_PLAN1,MID_THUMB_PLAN1);

function rigidTransformLM(core13,midThumb,wx,wy,deg,scale=1,thumbAdductDeg=0){
  const p0x=core13[9][0],p0y=core13[9][1];
  const rad=deg*Math.PI/180,cs=cos(rad)*scale,sn=sin(rad)*scale;
  const tRad=(deg+thumbAdductDeg)*Math.PI/180,tcs=cos(tRad)*scale,tsn=sin(tRad)*scale;
  const outCore=core13.map(([x,y],idx)=>{
    const dx=x-p0x,dy=y-p0y;
    if(idx===0)return [wx+dx*tcs-dy*tsn,wy+dx*tsn+dy*tcs];
    return [wx+dx*cs-dy*sn,wy+dx*sn+dy*cs];
  });
  const mdx=midThumb[0]-p0x,mdy=midThumb[1]-p0y;
  const outMidThumb=[wx+mdx*tcs-mdy*tsn,wy+mdx*tsn+mdy*tcs];
  return enrichHandLM(outCore,outMidThumb);
}

const PATH_KNOTS=[0.00,0.18,0.34,0.54,0.78,1.00];
function evalPathSpline(vals,s){
  const x=clamp(s,0,1),last=PATH_KNOTS.length-1;
  let seg=0;
  while(seg<last-1&&x>PATH_KNOTS[seg+1])seg++;
  const t0=PATH_KNOTS[seg],t1=PATH_KNOTS[seg+1],h=t1-t0,u=(x-t0)/h;
  function slopeAt(k){
    if(k===0)return (vals[1]-vals[0])/(PATH_KNOTS[1]-PATH_KNOTS[0]);
    if(k===last)return (vals[last]-vals[last-1])/(PATH_KNOTS[last]-PATH_KNOTS[last-1]);
    const sL=(vals[k]-vals[k-1])/(PATH_KNOTS[k]-PATH_KNOTS[k-1]);
    const sR=(vals[k+1]-vals[k])/(PATH_KNOTS[k+1]-PATH_KNOTS[k]);
    if(sL*sR<=0)return 0;
    const w1=PATH_KNOTS[k+1]-PATH_KNOTS[k],w2=PATH_KNOTS[k]-PATH_KNOTS[k-1];
    return (w1+w2)/(w1/sL+w2/sR);
  }
  const m0=slopeAt(seg)*h,m1=slopeAt(seg+1)*h,u2=u*u,u3=u2*u;
  return (2*u3-3*u2+1)*vals[seg]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*vals[seg+1]+(u3-u2)*m1;
}

const GUIDE_HAND_6=[
  SRC_HAND_0,
  rigidTransformLM(CORE_HAND_0,MID_THUMB_0,498,505,8.0,0.985,0),
  rigidTransformLM(CORE_HAND_PLAN1,MID_THUMB_PLAN1,474,550,22.5,1.000,15.5),
  rigidTransformLM(CORE_HAND_PLAN1,MID_THUMB_PLAN1,463,563,16.5,1.000,8.5),
  rigidTransformLM(CORE_HAND_PLAN1,MID_THUMB_PLAN1,448,574,6.5,1.000,2.0),
  SRC_HAND_PLAN1
];

const HAND_W_X=GUIDE_HAND_6.map(g=>g[9][0]);
const HAND_W_Y=GUIDE_HAND_6.map(g=>g[9][1]);
const HAND_POLAR_R=[],HAND_POLAR_A=[];
for(let i=0;i<18;i++){
  if(i===9){HAND_POLAR_R.push(null);HAND_POLAR_A.push(null);continue}
  const rs=[],as=[];
  for(let k=0;k<GUIDE_HAND_6.length;k++){
    const dx=GUIDE_HAND_6[k][i][0]-GUIDE_HAND_6[k][9][0];
    const dy=GUIDE_HAND_6[k][i][1]-GUIDE_HAND_6[k][9][1];
    rs.push(Math.hypot(dx,dy));
    let a=Math.atan2(dy,dx);
    if(k>0){
      while(a-as[k-1]>Math.PI)a-=2*Math.PI;
      while(a-as[k-1]<-Math.PI)a+=2*Math.PI;
    }
    as.push(a);
  }
  HAND_POLAR_R.push(rs);HAND_POLAR_A.push(as);
}

function evalTargetHandLM(s){
  const wx=evalPathSpline(HAND_W_X,s),wy=evalPathSpline(HAND_W_Y,s);
  const out=new Array(22);
  out[9]=[wx,wy];
  for(let i=0;i<18;i++){
    if(i===9)continue;
    const r=evalPathSpline(HAND_POLAR_R[i],s),a=evalPathSpline(HAND_POLAR_A[i],s);
    out[i]=[wx+r*cos(a),wy+r*sin(a)];
  }
  for(let c=0;c<4;c++)out[18+c]=BOX_CORNERS[c];
  return out;
}

const SRC_BACK_0=[
  [444,480],[432,505],[423,530],[423,555],
  [432,575],[438,583],[445,586],[464,580],
  [502,485],[509,535],[480,575],
  ...BOX_CORNERS
];
const SRC_BACK_PLAN1=[
  [440,480],[431,505],[419,530],[406,555],
  [397,588],[414,618],[447,635],[473,625],
  [495,485],[488,555],[488,608],
  ...BOX_CORNERS
];
const TRACK_WX=[0.0,0.15,0.35,0.58,0.72,0.74,0.72,0.72,0.0,0.35,0.76];
const TRACK_WY=[0.0,0.12,0.30,0.56,0.80,0.92,0.98,0.98,0.0,0.45,0.96];
const DIP_W=[0.0,0.0,0.15,0.50,0.80,0.92,1.00,0.92,0.0,0.25,0.80];

function evalTargetBackLM(s,wx,wy,settleDipY){
  const wPlan=smoothstep(0.19,0.34,s);
  const dWx=wx-436,dWy=wy-582;
  const earlyFollow=smoothstep(0,0.22,s);
  const out=new Array(15);
  for(let i=0;i<11;i++){
    const p1x=SRC_BACK_PLAN1[i][0]+dWx*TRACK_WX[i];
    const p1y=SRC_BACK_PLAN1[i][1]+dWy*TRACK_WY[i]+settleDipY*DIP_W[i];
    const p0x=SRC_BACK_0[i][0]-1.5*DIP_W[i]*earlyFollow;
    const p0y=SRC_BACK_0[i][1]+2.8*DIP_W[i]*earlyFollow;
    out[i]=[mix(p0x,p1x,wPlan),mix(p0y,p1y,wPlan)];
  }
  for(let c=0;c<4;c++)out[11+c]=BOX_CORNERS[c];
  return out;
}

const E0_X=450,E0_Y=548,W0_X=520,W0_Y=474;
const F0_DX=W0_X-E0_X,F0_DY=W0_Y-E0_Y,F0_LEN=Math.hypot(F0_DX,F0_DY);
const FU0_X=F0_DX/F0_LEN,FU0_Y=F0_DY/F0_LEN;
const FV0_X=-FU0_Y,FV0_Y=FU0_X;
const U_CUFF0=78.0/F0_LEN;

const HAND_LAMBDAS_K0=[1.6,1.6,1.6,1.6,1.6,1.0,1.0,1.0,0.12,0.12,0.12,0.12,0.12,2.0,2.0,2.0,2.0,2.0,0.5,0.5,0.5,0.5];
const HAND_LAMBDAS_K4=[1.5,1.5,1.5,1.5,1.5,0.6,0.6,0.6,0.12,0.12,0.12,0.12,0.12,1.8,1.8,1.8,1.8,1.8,0.5,0.5,0.5,0.5];
const BACK_LAMBDAS=[4.5,4.5,4.5,4.0,2.2,0.7,0.5,0.7,4.5,4.0,0.8,0.5,0.5,0.5,0.5];

const G_ARM_STATIC=buildGrid(UCOLS,UROWS,USX,USY,USW,USH);
const G_CAPE_STATIC=buildGrid(CCOLS,CROWS,CSX,CSY,CSW,CSH);
const HAND_BASES_STATIC=[
  precomputeTpsBasis(SRC_HAND_0,G_ARM_STATIC.restPts,HAND_LAMBDAS_K0),
  precomputeTpsBasis(SRC_HAND_PLAN1,G_ARM_STATIC.restPts,HAND_LAMBDAS_K4)
];
const BACK_BASES_STATIC=[
  precomputeTpsBasis(SRC_BACK_0,G_ARM_STATIC.restPts,BACK_LAMBDAS),
  precomputeTpsBasis(SRC_BACK_PLAN1,G_ARM_STATIC.restPts,BACK_LAMBDAS)
];

function crispMorph2(s){
  if(s<=0.21)return {idxA:0,idxB:0,alpha:0};
  if(s<0.33)return {idxA:0,idxB:1,alpha:smoothstep(0.21,0.33,s)};
  return {idxA:1,idxB:1,alpha:0};
}

// Precompute rest-pose local-head-space eye adjustments (#32..#42) ONCE at neutral Book=0.
function bindRestAdjustments(rig){
  const eyeStatic={},eyeYScale={};
  for(const m of [32,33,34,35,36,38,39,40,41,42]){
    const v=rig.meshVertices(m),d=new Float32Array(v.length);
    const ys=(m===33||m===34||m===36||m===38||m===39||m===41)?new Float32Array(v.length/2):null;
    for(let j=0;j<v.length;j+=2){
      const x=v[j],y=v[j+1];
      let dx=0,dy=0;
      if(m===32){
        dx=-3.3;
        dy=-(.3+.7*ramp(x,648,663));
      }else if(m===33||m===34||m===36){
        dx=(646.3+(x-650.2)*.875)-x;
        dy=-2.15*ramp(x,647,666.5)+.55*(1-ramp(x,637.5,647));
        ys[j/2]=(y-185.6)*-.06;
      }else if(m===35){
        dx=(651.1+(x-651.1)*.90)-x;
        dy=-.65;
      }else if(m===38||m===39||m===41){
        dy=-1.85*(1-ramp(x,567,589))+1.15*ramp(x,591,605.4);
        ys[j/2]=(y-185.4)*-.065;
      }else if(m===40){
        dy=-.45;
      }else if(m===42){
        dx=Math.min(0,-2.5*ramp(x,635,665));
      }
      d[j]=dx;d[j+1]=dy;
    }
    eyeStatic[m]=d;
    if(ys)eyeYScale[m]=ys;
  }
  return {eyeStatic,eyeYScale};
}

// Long11 ... Long0, in draw order.
const locks=[
  [648,162,378, .03,.42],[518,162,370,.13,.91],[536,164,348,.09,1.21],
  [662,160,558,-.07,.06],[650,162,588,-.04,.39],[638,164,600,-.02,.70],
  [640,160,590, .03,.92],[610,160,588, .09,1.32],[644,170,596,.06,1.14],
  [612,152,576, .15,1.53],[566,164,542, .19,1.87],[540,164,602,.23,2.06]
];
function bindLocks(rig){
  return locks.map(([x,y,length,weight,offset],n)=>{
    const v=rig.meshVertices(67+n),basis=new Float32Array(v.length*2);
    for(let j=0;j<v.length;j+=2){
      const s=Math.min(1,Math.hypot(v[j]-x,v[j+1]-y)/length);
      const reach=ramp(s,.18,.98),phase=offset+3.5*s;
      const wing=ramp(s,.15,.8)*(1-.26*s);
      basis[j*2]=weight*reach;
      basis[j*2+1]=wing*cos(phase);
      basis[j*2+2]=wing*sin(phase);
      basis[j*2+3]=reach;
    }
    return basis;
  });
}

function evalCurve100(curve,book){
  const k=clamp(book,0,1)*100,j=Math.min(99,Math.floor(k)),f=k-j;
  return [
    curve[j*2]+(curve[(j+1)*2]-curve[j*2])*f,
    curve[j*2+1]+(curve[(j+1)*2+1]-curve[j*2+1])*f
  ];
}

export function articulate(rig,p){
  const {Incline:bow=0,Attention:gaze=0,Trail:trail=0,
    Carry:carry=0,Lean:lean=0,Balance:weight=0,Cradle:roll=0}=p;
  const trunk=-.072*lean,neck=.122*bow,grip=.046*roll;
  const tc=cos(trunk),ts=sin(trunk),nc=cos(neck),ns=sin(neck),gc=cos(grip),gs=sin(grip);
  const shift=-8*weight;
  const book=clamp(p.Book??0,0,1);
  const carryUp=mix(4.5,6.2,ramp(book,0,.35)),carrySide=3.5;
  const aperture=1-(p.Close??0);
  const pressure=p.Breeze??0,flutter=.008+.061*pressure;
  const waveS=(p.WakeSin??0)*flutter,waveC=(p.WakeCos??0)*flutter;
  const lag=.12*(p.Drag??0);
  const eyeStatic=rig.restAdj?.eyeStatic;
  const eyeYScale=rig.restAdj?.eyeYScale;

  // Exact WASM live Breath / Sway / Orbit deltas on #52 shoulder and #17 book spine BEFORE JS articulation
  const v52pre=rig.meshVertices(52),shIdx=rig.sh52Idx??242;
  const shRest=rig.sh52RestCurve?evalCurve100(rig.sh52RestCurve,book):rig.sh52Base;
  const shDx=shRest?v52pre[shIdx]-shRest[0]:0;
  const shDy=shRest?v52pre[shIdx+1]-shRest[1]:0;

  const spPre=rig.meshVertices(SPINE);
  const spRest=rig.spineRestCurve?evalCurve100(rig.spineRestCurve,book):spPre;
  const bookDx=(spPre[0]-spRest[0])+shDx*0.55;
  const bookDy=(spPre[1]-spRest[1])+shDy*0.55;

  for(let i=0;i<83;i++){
    const v=rig.meshVertices(i);
    const hair=i>=67,skirt=i>=55&&!hair,face=i>=27&&i<=48;
    const basis=hair&&rig.lockBasis?.[i-67];
    const arm=i<=26;
    const eAdj=face?eyeStatic?.[i]:null;
    const eYSc=face?eyeYScale?.[i]:null;
    for(let j=0;j<v.length;j+=2){
      const x=v[j],y=v[j+1];
      let u=x,w=y;
      if(arm){
        const hold=i===12?1-ramp(x,665,792)
          :i===14?ramp(y,478,535)
          :i===13?mix(ramp(y,478,535),1,ramp(x,468,492))
          :1;
        u+=hold*(shDx*0.55);
        w+=hold*(shDy*0.55);
        const dx=u-542,dy=w-545;
        u+=hold*((gc-1)*dx-gs*dy+carrySide*carry);
        w+=hold*(gs*dx+(gc-1)*dy-carryUp*carry);
      }
      if(face||hair||i===53||i===54){
        if(eAdj){
          u+=eAdj[j];
          w+=eAdj[j+1]+(eYSc?eYSc[j/2]*aperture:0);
        }
        const dx=u-605,dy=w-256;
        const root=hair?1-ramp(Math.hypot(x-605,y-194),109,369):
          i===53?.74:i===54?.65*(1-ramp(y,235,281)):1;
        const tilt=root*bow;
        u+=root*((nc-1)*dx-ns*dy)-5*tilt;
        w+=root*(ns*dx+(nc-1)*dy)+3.6*tilt;
        if(face){
          if(i>=32&&i<=43)w+=4.4*bow;
          if(i===35||i===40){
            const near=i===40,look=.076-.088*gaze;
            const horizontal=near
              ?(35*look-6.35)*aperture-3.5*(1-aperture)
              :(24*look-6.35)*aperture-4.45*(1-aperture);
            const vertical=.82*gaze*aperture;
            u+=nc*horizontal-ns*vertical;
            w+=ns*horizontal+nc*vertical;
          }
          if(i===45||i===46)u+=ramp(y,232,290)*(8*bow+9*trail);
        }else if(hair){
          const tail=1-root;
          u+=tail*trail*14;
          w+=tail*trail*(3+12*(p.Breeze??0));
          if(basis){
            const k=j*2;
            const a=pressure*basis[k]+waveS*basis[k+1]-waveC*basis[k+2]+lag*basis[k+3];
            const [rx,ry]=locks[i-67],ax=x-rx,ay=y-ry;
            u-=a*(ay+.5*a*ax);
            w+=a*(ax-.5*a*ay);
          }
        }
      }
      const parent=skirt||i===51||i===52?1-ramp(y,550,645):
        hair?1-ramp(Math.hypot(x-600,y-202),190,565):1;
      const dx=u-585,dy=w-596;
      v[j]=u+parent*((tc-1)*dx-ts*dy)+shift*(skirt?1-ramp(y,650,1040):1);
      v[j+1]=w+parent*(ts*dx+(tc-1)*dy+4.8*lean);
    }
  }

  // Evaluate v9 rigid constant-volume right arm, single-cuff wrist, and 3D sandwich bell capelet
  if(rig.v9Ready&&rig.morphState){
    const ms=rig.morphState;
    const dir=(p.BookDir??1)>=0?1:-1;
    const sHand=clamp(book+0.015*sin(Math.PI*book)*dir,0,1);
    const settleDipY=2.4*sin(Math.PI*smoothstep(0.58,0.99,book))*(1-smoothstep(0.96,1.0,book));
    const capeFollow=sin(Math.PI*smoothstep(0.05,0.92,sHand));

    ms.shDx=shDx;ms.shDy=shDy;
    ms.capeFollow=capeFollow;
    ms.tc=tc;ms.ts=ts;ms.shift=shift;ms.leanY=4.8*lean;

    const xform=(sx,sy,hold,out,k)=>{
      let u=sx+mix(shDx,bookDx,hold);
      let w=sy+mix(shDy,bookDy,hold);
      if(hold>0.0005){
        const dx=u-542,dy=w-545;
        u+=hold*((gc-1)*dx-gs*dy+carrySide*carry);
        w+=hold*(gs*dx+(gc-1)*dy-carryUp*carry);
      }
      const d2x=u-585,d2y=w-596;
      out[k]=u+(tc-1)*d2x-ts*d2y+shift;
      out[k+1]=w+ts*d2x+(tc-1)*d2y+4.8*lean;
    };

    // 1) 3D Bell Capelet (locked 0.000px to #52 upper torso: hold=0)
    const capeVerts=rig.capeVerts;
    let ck=0;
    for(let r=0;r<=CROWS;r++){
      const sy0=CSY+CSH*(r/CROWS);
      const bellY=smoothstep(395,476,sy0);
      for(let c=0;c<=CCOLS;c++){
        const sx0=CSX+CSW*(c/CCOLS);
        const bellX=1-smoothstep(424,478,sx0);
        const w=bellX*bellY*capeFollow;
        xform(sx0-2.2*w,sy0-1.2*w,0,capeVerts,ck);
        ck+=2;
      }
    }

    const targetHandLM=evalTargetHandLM(sHand);
    const wx=targetHandLM[9][0],wy=targetHandLM[9][1];
    const targetBackLM=evalTargetBackLM(sHand,wx,wy,settleDipY);

    // 2) Coaxial welded ForeCuff (#13): distal cuff (uCoord >= 0.70) has hold=1 (locked 0.000px to FrontHand!)
    ms.foreOp=1-smoothstep(0.19,0.31,sHand);
    if(ms.foreOp>0.002){
      const restPts=G_ARM_STATIC.restPts,foreVerts=rig.foreVerts;
      const uElb=smoothstep(0,0.34,sHand);
      const ex=mix(450,439,uElb),ey=mix(548,560,uElb);
      const l11=targetHandLM[11],l12=targetHandLM[12];
      const cx=.5*(l11[0]+l12[0]),cy=.5*(l11[1]+l12[1]);
      const tvx=(l12[0]-l11[0])/24.75,tvy=(l12[1]-l11[1])/24.75;
      const eax=cx-ex,eay=cy-ey,eLen=Math.max(12,Math.hypot(eax,eay));
      const evx=-eay/eLen,evy=eax/eLen;
      for(let v=0;v<UVERTS;v++){
        const sx0=restPts[v*2],sy0=restPts[v*2+1];
        const uCoord=((sx0-E0_X)*FU0_X+(sy0-E0_Y)*FU0_Y)/F0_LEN;
        const vCoord=(sx0-E0_X)*FV0_X+(sy0-E0_Y)*FV0_Y;
        let px,py;
        if(uCoord<=U_CUFF0){
          const t=uCoord/U_CUFF0;
          px=mix(ex,cx,t);py=mix(ey,cy,t);
        }else{
          const t=(uCoord-U_CUFF0)/(1-U_CUFF0);
          px=mix(cx,wx,t);py=mix(cy,wy,t);
        }
        const wTrans=smoothstep(0.25,U_CUFF0,uCoord);
        const vx=mix(evx,tvx,wTrans),vy=mix(evy,tvy,wTrans);
        const hold=mix(0.45,1.0,smoothstep(0.05,0.68,uCoord));
        xform(px+vx*vCoord,py+vy*vCoord,hold,foreVerts,v*2);
      }
    }

    // 3) Rigid constant-volume FrontHand (#10): hold=1.0 (locked 0.000px to Book!)
    const evalArmTps=(basis,landmarks,outVerts,isHand)=>{
      const M=landmarks.length;
      for(let v=0;v<UVERTS;v++){
        let sx=0,sy=0;
        const row=v*M;
        for(let i=0;i<M;i++){
          const bw=basis[row+i];
          sx+=bw*landmarks[i][0];
          sy+=bw*landmarks[i][1];
        }
        const hold=isHand?1.0:mix(0.72,1.0,smoothstep(452,532,sy));
        xform(sx,sy,hold,outVerts,v*2);
      }
    };

    const hSeg=crispMorph2(sHand);
    ms.hIdxA=hSeg.idxA;ms.hIdxB=hSeg.idxB;ms.hAlpha=hSeg.alpha;
    evalArmTps(HAND_BASES_STATIC[hSeg.idxA],targetHandLM,rig.handVertsA,true);
    if(hSeg.alpha>0.001)evalArmTps(HAND_BASES_STATIC[hSeg.idxB],targetHandLM,rig.handVertsB,true);

    // 4) BackSleeve (#14): slides rigidly inside 3D bell capelet (hold=0.72..1.00) with constant fabric length
    const bSeg=crispMorph2(sHand);
    ms.bIdxA=bSeg.idxA;ms.bIdxB=bSeg.idxB;ms.bAlpha=bSeg.alpha;
    evalArmTps(BACK_BASES_STATIC[bSeg.idxA],targetBackLM,rig.backVertsA,false);
    if(bSeg.alpha>0.001)evalArmTps(BACK_BASES_STATIC[bSeg.idxB],targetBackLM,rig.backVertsB,false);
  }

  // Gentle living sway on the original hand-painted #83 bronze astrolabe during playback
  const wheelSpin=p.WheelSpin??0,wheelGlow=p.WheelGlow??0;
  if(rig.astroCenterBase){
    const v83=rig.meshVertices(83);
    const cx=620+(v83[0]-rig.astroCenterBase[0]);
    const cy=390+(v83[1]-rig.astroCenterBase[1]);
    rig.astroCenter[0]=cx;rig.astroCenter[1]=cy;
    const sway=.023*sin(wheelSpin*.42)*wheelGlow;
    if(Math.abs(sway)>1e-5){
      const sc=cos(sway),ss=sin(sway);
      for(let j=0;j<v83.length;j+=2){
        const dx=v83[j]-cx,dy=v83[j+1]-cy;
        const w=1-ramp(Math.hypot(dx,dy),650,760);
        if(w>.001){
          v83[j]=cx+dx+w*((sc-1)*dx-ss*dy);
          v83[j+1]=cy+dy+w*(ss*dx+(sc-1)*dy);
        }
      }
    }
  }
  return grip+trunk;
}

export function leafSpace(vertices){
  const coordinates=new Float32Array(vertices.length);
  const angle=-2.341;
  for(let i=0;i<vertices.length;i+=2){
    const x=vertices[i]-pivot[0],y=vertices[i+1]-pivot[1];
    coordinates[i]=(cos(angle)*x+sin(angle)*y)/(2*50.8);
    coordinates[i+1]=-sin(angle)*x+cos(angle)*y;
  }
  return coordinates;
}

export function curl(dst,uv,progress,dx,dy){
  const u=progress*progress*(3-2*progress);
  const lift=sin(Math.PI*u),angle=-.53-2.159*u;
  for(let i=0;i<dst.length;i+=2){
    const t=uv[i],q=uv[i+1]*(.30+1.09*lift+.58*u);
    const a=angle+lift*(.39*t-.21);
    const r=(119-5*lift)*t;
    dst[i]=pivot[0]+dx+cos(a)*r-sin(a)*q;
    dst[i+1]=pivot[1]+dy+sin(a)*r+cos(a)*q-3*lift*t;
  }
}

export class ReaderRig extends P2LPlayer{
  static async fromBytes(canvas,rt,bytes){
    const p=new this(canvas,rt,bytes);
    try{
      if(p.width!==2080||p.height!==1188||p.meshes.length!==84||
         p.meshes[LIFT].vertices!==23||p.meshes[SPINE].vertices!==37||
         !p.parameters.includes('Book'))throw Error('R05D rig mismatch');
      p.behaviors(0);

      // Wrap WASM mesh opacity so defective native right-arm meshes (#6..#11, #13, #14) are hidden once v9 is loaded
      const rawOp=p.rt.p2l_mesh_opacity;
      p.rt=Object.assign(Object.create(null),p.rt,{
        p2l_mesh_opacity:(rigPtr,m)=>{
          if(p.v9Ready&&((m>=6&&m<=11)||m===13||m===14))return 0;
          return rawOp(rigPtr,m);
        }
      });

      for(const k of p.parameters)p.setParameter(k,0);
      p.setParameter('Book',1);p.update(0);
      p.lockBasis=bindLocks(p);
      p.paper=leafSpace(p.meshVertices(LIFT));
      p.cache=new Float32Array(p.paper.length);
      p.anchor=p.meshVertices(SPINE).slice(0,2);

      p.setParameter('Book',0);p.update(0);
      p.restAdj=bindRestAdjustments(p);
      {
        const v52=p.meshVertices(52);
        let bestJ=0,bestD=1e9;
        for(let j=0;j<v52.length;j+=2){
          const d=Math.hypot(v52[j]-480,v52[j+1]-380);
          if(d<bestD){bestD=d;bestJ=j}
        }
        p.sh52Idx=bestJ;
        p.sh52Base=[v52[bestJ],v52[bestJ+1]];
      }

      // Sample exact neutral WASM spine (#17) & shoulder (#52) curves across Book=0..1 (all other params=0)
      p.spineRestCurve=new Float32Array(101*2);
      p.sh52RestCurve=new Float32Array(101*2);
      for(let s=0;s<=100;s++){
        p.setParameter('Book',s/100);p.update(0);
        const sp=p.meshVertices(SPINE),v52=p.meshVertices(52);
        p.spineRestCurve[s*2]=sp[0];p.spineRestCurve[s*2+1]=sp[1];
        p.sh52RestCurve[s*2]=v52[p.sh52Idx];p.sh52RestCurve[s*2+1]=v52[p.sh52Idx+1];
      }
      p.setParameter('Book',0);p.update(0);

      p.astroCenterBase=p.meshVertices(83).slice(0,2);
      p.astroCenter=[620,390];
      p.relic=new EclipseRelic(p.gl);
      p.initV9Pipeline();
      await p.loadTextures();
      return p;
    }catch(e){p.dispose();throw e}
  }

  initV9Pipeline(){
    const gl=this.gl;
    const compile=(vsSrc,fsSrc,bindUv)=>{
      const vs=gl.createShader(gl.VERTEX_SHADER);gl.shaderSource(vs,vsSrc);gl.compileShader(vs);
      if(!gl.getShaderParameter(vs,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(vs));
      const fs=gl.createShader(gl.FRAGMENT_SHADER);gl.shaderSource(fs,fsSrc);gl.compileShader(fs);
      if(!gl.getShaderParameter(fs,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(fs));
      const pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);
      gl.bindAttribLocation(pr,0,'aPos');
      if(bindUv)gl.bindAttribLocation(pr,1,'aUv');
      gl.linkProgram(pr);
      if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
      gl.deleteShader(vs);gl.deleteShader(fs);
      return pr;
    };

    this.v9ArmProg=compile(
      `attribute vec2 aPos;
       attribute vec2 aUv;
       uniform vec4 uXform;
       uniform vec4 uTrunk;
       uniform vec2 uShDelta;
       varying vec2 vUv;
       varying vec2 vCapeLocal;
       void main(){
         vUv=aUv;
         float qx=aPos.x-585.0-uTrunk.z;
         float qy=aPos.y-596.0-uTrunk.w;
         vCapeLocal=vec2(
           585.0+uTrunk.x*qx+uTrunk.y*qy-uShDelta.x,
           596.0-uTrunk.y*qx+uTrunk.x*qy-uShDelta.y
         );
         gl_Position=vec4(aPos.x*uXform.x+uXform.z,aPos.y*uXform.y+uXform.w,0.0,1.0);
       }`,
      `precision mediump float;
       varying vec2 vUv;
       varying vec2 vCapeLocal;
       uniform sampler2D uTex;
       uniform float uWeight;
       uniform float uClipCape;
       uniform float uCapeFollow;
       void main(){
         vec4 col=texture2D(uTex,vUv);
         if(uClipCape>0.5){
           float sx=vCapeLocal.x+2.0*uCapeFollow;
           float sy=vCapeLocal.y+1.1*uCapeFollow;
           float hemY=sx<=427.0?476.6:(sx<=454.0
             ?mix(476.6,465.0,(sx-427.0)/27.0)
             :mix(465.0,444.0,clamp((sx-454.0)/44.0,0.0,1.0)));
           if(sy<hemY+0.4){
             float t=clamp((sy-338.0)/140.0,0.0,1.0);
             float dt=(sy-380.0)/15.0;
             float tab=2.6*exp(-dt*dt);
             float minX=501.0+(420.0-501.0)*pow(t,0.98)+tab+7.2;
             float clipA=clamp((sx-minX)/1.5,0.0,1.0);
             col*=clipA;
           }
         }
         gl_FragColor=col*uWeight;
       }`,
      true
    );

    this.v9BlitProg=compile(
      `attribute vec2 aPos;
       varying vec2 vUv;
       void main(){
         vUv=aPos*0.5+0.5;
         gl_Position=vec4(aPos,0.0,1.0);
       }`,
      `precision mediump float;
       varying vec2 vUv;
       uniform sampler2D uTex;
       uniform float uSharpen;
       uniform float uOpacity;
       void main(){
         vec4 c=texture2D(uTex,vUv);
         if(c.a<=0.004){gl_FragColor=vec4(0.0);return;}
         vec3 fg=min(vec3(1.0),c.rgb/c.a);
         float sharpA=smoothstep(0.47,0.65,c.a);
         float outA=mix(min(1.0,c.a),sharpA,uSharpen)*uOpacity;
         gl_FragColor=vec4(fg*outA,outA);
       }`,
      false
    );

    this.v9ArmLoc={
      uXform:gl.getUniformLocation(this.v9ArmProg,'uXform'),
      uTrunk:gl.getUniformLocation(this.v9ArmProg,'uTrunk'),
      uShDelta:gl.getUniformLocation(this.v9ArmProg,'uShDelta'),
      uTex:gl.getUniformLocation(this.v9ArmProg,'uTex'),
      uWeight:gl.getUniformLocation(this.v9ArmProg,'uWeight'),
      uClipCape:gl.getUniformLocation(this.v9ArmProg,'uClipCape'),
      uCapeFollow:gl.getUniformLocation(this.v9ArmProg,'uCapeFollow')
    };
    this.v9BlitLoc={
      uTex:gl.getUniformLocation(this.v9BlitProg,'uTex'),
      uSharpen:gl.getUniformLocation(this.v9BlitProg,'uSharpen'),
      uOpacity:gl.getUniformLocation(this.v9BlitProg,'uOpacity')
    };

    this.v9PosBuf=gl.createBuffer();
    this.v9UvBuf=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,this.v9UvBuf);
    gl.bufferData(gl.ARRAY_BUFFER,G_ARM_STATIC.uvs,gl.STATIC_DRAW);
    this.v9IdxBuf=gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.v9IdxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,G_ARM_STATIC.idx,gl.STATIC_DRAW);

    this.v9CapeUvBuf=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,this.v9CapeUvBuf);
    gl.bufferData(gl.ARRAY_BUFFER,G_CAPE_STATIC.uvs,gl.STATIC_DRAW);
    this.v9CapeIdxBuf=gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.v9CapeIdxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,G_CAPE_STATIC.idx,gl.STATIC_DRAW);

    this.v9QuadBuf=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,this.v9QuadBuf);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,-1,1,1,-1,1]),gl.STATIC_DRAW);

    this.capeVerts=new Float32Array(CVERTS*2);
    this.foreVerts=new Float32Array(UVERTS*2);
    this.backVertsA=new Float32Array(UVERTS*2);
    this.backVertsB=new Float32Array(UVERTS*2);
    this.handVertsA=new Float32Array(UVERTS*2);
    this.handVertsB=new Float32Array(UVERTS*2);

    this.morphFbo=null;this.morphFboTex=null;this.morphFboW=0;this.morphFboH=0;
    this.v9Ready=false;
    this.morphState={
      shDx:0,shDy:0,capeFollow:0,tc:1,ts:0,shift:0,leanY:0,
      foreOp:1,bIdxA:0,bIdxB:0,bAlpha:0,hIdxA:0,hIdxB:0,hAlpha:0
    };
  }

  ensureMorphFbo(w,h){
    if(this.morphFbo&&this.morphFboW===w&&this.morphFboH===h)return;
    const gl=this.gl;
    if(this.morphFboTex)gl.deleteTexture(this.morphFboTex);
    if(this.morphFbo)gl.deleteFramebuffer(this.morphFbo);
    this.morphFboW=w;this.morphFboH=h;
    this.morphFboTex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,this.morphFboTex);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    this.morphFbo=gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER,this.morphFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,this.morphFboTex,0);
  }

  async loadTextures(){
    await super.loadTextures();
    await this.loadV9Textures();
  }

  async loadV9Textures(){
    const gl=this.gl,tex0=this.textures?.[0];
    if(!tex0)return;
    const fetchBmp=async rel=>{
      const r=await fetch(new URL(rel,import.meta.url));
      if(!r.ok)throw Error('Missing '+rel);
      // Chromium WebGL ignores UNPACK_PREMULTIPLY_ALPHA_WEBGL when uploading an ImageBitmap created
      // with options; decode directly with premultiplyAlpha:'premultiply' so all semi-transparent
      // edges and alpha=0 texels upload truly premultiplied with zero white halo or additive blowout.
      return createImageBitmap(await r.blob(),{premultiplyAlpha:'premultiply',colorSpaceConversion:'none'});
    };
    const uploadBmp=bmp=>{
      const t=gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D,t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bmp);
      return t;
    };
    const bmps=await Promise.all([
      fetchBmp('./art/patch_52.png?v=11'),
      fetchBmp('./art/capelet_front.png?v=11'),
      fetchBmp('./art/capelet_back.png?v=11'),
      fetchBmp('./art/k0_back.png?v=11'),
      fetchBmp('./art/k0_forecuff.png?v=11'),
      fetchBmp('./art/k0_hand.png?v=11'),
      fetchBmp('./art/k4_back.png?v=11'),
      fetchBmp('./art/k4_hand.png?v=11')
    ]);
    try{
      const [patch52,cFront,cBack,b0,f0,h0,b4,h4]=bmps;
      gl.bindTexture(gl.TEXTURE_2D,tex0);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
      gl.texSubImage2D(gl.TEXTURE_2D,0,415+1688,325+808,gl.RGBA,gl.UNSIGNED_BYTE,patch52);

      this.texCapeFront=uploadBmp(cFront);
      this.texCapeBack=uploadBmp(cBack);
      this.texFore0=uploadBmp(f0);
      this.texBacks=[uploadBmp(b0),uploadBmp(b4)];
      this.texHands=[uploadBmp(h0),uploadBmp(h4)];
      this.v9Ready=true;
    }finally{
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      for(const b of bmps)b.close?.();
    }
  }

  drawMorphedPair(vertsA,texA,vertsB,texB,alpha,opacity,clipCape,uvBuf,idxBuf,idxLen,target){
    if(opacity<=0.002||!texA)return;
    const gl=this.gl,w=this.targetWidth,h=this.targetHeight;
    if(!w||!h)return;
    const [sx,sy,ox,oy]=this.transform;
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
    const scan=v=>{
      for(let k=0;k<v.length;k+=2){
        const x=v[k],y=v[k+1];
        if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      }
    };
    if(alpha<0.999)scan(vertsA);
    if(alpha>0.001)scan(vertsB);
    const fx=x=>((x*sx+ox+1)/2)*w,fy=y=>((y*sy+oy+1)/2)*h;
    const ax=fx(x0),bx=fx(x1),ay=fy(y0),by=fy(y1);
    const r=this.clip([Math.floor(Math.min(ax,bx))-2,Math.floor(Math.min(ay,by))-2,
      Math.ceil(Math.max(ax,bx))+2,Math.ceil(Math.max(ay,by))+2]);
    if(!r)return;

    this.ensureMorphFbo(w,h);
    gl.bindFramebuffer(gl.FRAMEBUFFER,this.morphFbo);
    gl.viewport(0,0,w,h);
    gl.enable(gl.SCISSOR_TEST);
    this.scissor(r);
    gl.clearColor(0,0,0,0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const ms=this.morphState,al=this.v9ArmLoc,bl=this.v9BlitLoc;
    gl.useProgram(this.v9ArmProg);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.blendEquation(gl.FUNC_ADD);
    gl.blendFunc(gl.ONE,gl.ONE);
    gl.uniform4f(al.uXform,sx,sy,ox,oy);
    gl.uniform4f(al.uTrunk,ms.tc,ms.ts,ms.shift,ms.leanY);
    gl.uniform2f(al.uShDelta,ms.shDx,ms.shDy);
    gl.uniform1i(al.uTex,0);
    gl.uniform1f(al.uClipCape,clipCape?1.0:0.0);
    gl.uniform1f(al.uCapeFollow,ms.capeFollow);

    gl.activeTexture(gl.TEXTURE0);
    gl.enableVertexAttribArray(0);
    gl.enableVertexAttribArray(1);
    gl.bindBuffer(gl.ARRAY_BUFFER,uvBuf);
    gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idxBuf);

    if(alpha<0.999){
      gl.uniform1f(al.uWeight,1-alpha);
      gl.bindBuffer(gl.ARRAY_BUFFER,this.v9PosBuf);
      gl.bufferData(gl.ARRAY_BUFFER,vertsA,gl.STREAM_DRAW);
      gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      gl.bindTexture(gl.TEXTURE_2D,texA);
      gl.drawElements(gl.TRIANGLES,idxLen,gl.UNSIGNED_SHORT,0);
    }
    if(alpha>0.001&&texB){
      gl.uniform1f(al.uWeight,alpha);
      gl.bindBuffer(gl.ARRAY_BUFFER,this.v9PosBuf);
      gl.bufferData(gl.ARRAY_BUFFER,vertsB,gl.STREAM_DRAW);
      gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      gl.bindTexture(gl.TEXTURE_2D,texB);
      gl.drawElements(gl.TRIANGLES,idxLen,gl.UNSIGNED_SHORT,0);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER,target.framebuffer);
    this.scissor(r);
    gl.useProgram(this.v9BlitProg);
    gl.disableVertexAttribArray(1);
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.bindBuffer(gl.ARRAY_BUFFER,this.v9QuadBuf);
    gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    gl.bindTexture(gl.TEXTURE_2D,this.morphFboTex);
    gl.uniform1i(bl.uTex,0);
    gl.uniform1f(bl.uSharpen,sin(Math.PI*clamp(alpha,0,1))*0.82);
    gl.uniform1f(bl.uOpacity,opacity);
    gl.drawArrays(gl.TRIANGLES,0,6);

    this.current=null;
    this.blend=-1;
    this.blendFunction(0);
    this.touch(target,r);
  }

  dispose(){
    this.relic?.dispose();this.relic=null;
    const gl=this.gl;
    if(gl){
      const texList=[this.texCapeFront,this.texCapeBack,this.texFore0,this.morphFboTex,
        ...(this.texBacks||[]),...(this.texHands||[])];
      for(const t of texList)if(t)gl.deleteTexture(t);
      this.texCapeFront=this.texCapeBack=this.texFore0=this.morphFboTex=this.texBacks=this.texHands=null;
      if(this.morphFbo){gl.deleteFramebuffer(this.morphFbo);this.morphFbo=null}
      for(const b of [this.v9PosBuf,this.v9UvBuf,this.v9IdxBuf,this.v9CapeUvBuf,this.v9CapeIdxBuf,this.v9QuadBuf]){
        if(b)gl.deleteBuffer(b);
      }
      this.v9PosBuf=this.v9UvBuf=this.v9IdxBuf=this.v9CapeUvBuf=this.v9CapeIdxBuf=this.v9QuadBuf=null;
      if(this.v9ArmProg){gl.deleteProgram(this.v9ArmProg);this.v9ArmProg=null}
      if(this.v9BlitProg){gl.deleteProgram(this.v9BlitProg);this.v9BlitProg=null}
    }
    super.dispose();
  }

  present(pose,leaf,hideBook=false){
    this.page=leaf;
    this.hideBook=hideBook;
    this.curPose=pose;
    for(const name of this.parameters)this.setParameter(name,pose[name]);
    this.update(0);
    this.leafAngle=articulate(this,pose);
    this.draw();
  }

  drawCommand(i,target){
    if(i===79||i===80)return;
    if(this.v9Ready){
      const ms=this.morphState;
      if(i===14)return;
      if(i===13){
        if(ms.foreOp>0.002){
          this.drawMorphedPair(this.foreVerts,this.texFore0,this.foreVerts,this.texFore0,
            0,ms.foreOp,true,this.v9UvBuf,this.v9IdxBuf,G_ARM_STATIC.idx.length,target);
        }
        return;
      }
      if(i===10){
        this.drawMorphedPair(this.handVertsA,this.texHands[ms.hIdxA],this.handVertsB,this.texHands[ms.hIdxB],
          ms.hAlpha,1,false,this.v9UvBuf,this.v9IdxBuf,G_ARM_STATIC.idx.length,target);
        return;
      }
      if(i===52){
        // 1) Hollow back bell underside cavity BEHIND upper bishop sleeve
        this.drawMorphedPair(this.capeVerts,this.texCapeBack,this.capeVerts,this.texCapeBack,
          0,1,false,this.v9CapeUvBuf,this.v9CapeIdxBuf,G_CAPE_STATIC.idx.length,target);
        // 2) Upper & lower bishop sleeve INSIDE 3D bell (in front of back cavity, behind #52 & front capelet)
        this.drawMorphedPair(this.backVertsA,this.texBacks[ms.bIdxA],this.backVertsB,this.texBacks[ms.bIdxB],
          ms.bAlpha,1,true,this.v9UvBuf,this.v9IdxBuf,G_ARM_STATIC.idx.length,target);
      }
    }
    super.drawCommand(i,target);
    if(i===52&&this.v9Ready){
      // 3) Front double-orange 3D bell capelet IN FRONT OF upper sleeve & #52 bodice, BEHIND book
      this.drawMorphedPair(this.capeVerts,this.texCapeFront,this.capeVerts,this.texCapeFront,
        0,1,false,this.v9CapeUvBuf,this.v9CapeIdxBuf,G_CAPE_STATIC.idx.length,target);
      return;
    }
    if(i===83&&target.framebuffer===null&&this.relic){
      this.relic.draw(this.transform,this.targetWidth,this.targetHeight,
        this.astroCenter[0],this.astroCenter[1],this.curPose||{});
      this.current=null;
      this.touch(target,[0,0,this.targetWidth,this.targetHeight]);
      return;
    }
    if(i!==LIFT||!this.page)return;
    const pin=this.meshVertices(SPINE);
    const v=this.meshVertices(i);
    this.cache.set(v);
    curl(v,this.paper,this.page,pin[0]-this.anchor[0],pin[1]-this.anchor[1]);
    const c=cos(this.leafAngle),s=sin(this.leafAngle);
    for(let j=0;j<v.length;j+=2){
      const dx=v[j]-pin[0],dy=v[j+1]-pin[1];
      v[j]=pin[0]+c*dx-s*dy;v[j+1]=pin[1]+s*dx+c*dy;
    }
    try{super.drawCommand(i,target)}
    finally{this.meshVertices(i).set(this.cache)}
  }
}
