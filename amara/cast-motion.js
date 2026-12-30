import {contours} from './contours.js';
// ÅMARA • five independent small performances. Values are authored in the
// mesh's own rig. Use the same performance clock in the editor take and live UI.
const sat=x=>Math.max(0,Math.min(1,x));
const ease=x=>(x=sat(x),x*x*(3-2*x));
const ramp=(t,a,b)=>ease((t-a)/(b-a));
const pulse=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d));
const {sin,PI}=Math;
export function castMotion(){
 let id,t,age,ptr,last,pose,vel,blinkN,next,turn,follow,notice,ask,turnAgain,phase;
 const waits=[4.86,3.57,5.61,4.23,3.96,5.29];
 function enter(key){
   id=key;t=0;age=-.38;ptr=null;pose={};vel={};blinkN=0;next=key==='mirror'?1.69:2.03;
   turn=-8;follow=0;notice=-9;ask=false;last=-1;turnAgain=false;phase='';
 }
 function point(x,y){if(id==='menu'){ptr=[x,y];last=t}}
 function poke(){
   if(id==='threshold'||ask)return;
   // Re-entrant clicks queue a single new action after the hand has settled.
   if(age<0)return;
   if(age<({stacks:3.62,atlas:2.8,mirror:3.33,menu:2.42})[id]){turnAgain=true;return}
   turn=t;age=0;
 }
 function connection(kind){
   if(id!=='mirror')return;
   ask=kind==='pending';
   if(ask){
     turnAgain=false;
     if(age>3.32||age<0){turn=t;age=0}
   }
   if(kind==='success'){notice=t;next=t+.12}
 }
 function step(delta){
   const dt=Math.min(.05,Math.max(0,delta));
   t+=dt;age+=dt;
   // Exact damped solution. Small dt, tab suspension and 120 Hz are equivalent.
   function damp(k,to,w=10,initial=0){
     const a=(pose[k]??initial)-to,b=(vel[k]||0)+w*a,e=Math.exp(-dt*w);
     vel[k]=((vel[k]||0)-w*b*dt)*e;
     return pose[k]=to+(a+b*dt)*e;
   }
   if(age>({stacks:3.75,atlas:2.9,mirror:3.47,menu:2.64})[id]&&turnAgain&&!ask){turn=t;age=0;turnAgain=false}
   if(age>[8.2,10.4,7.73,9.68][follow%4]&&id!=='threshold'&&!ask){age=0;follow++}
   if(t>next+.4)next+=waits[blinkN++%waits.length];
   const eye=pulse(t-next,0,.098,.139,.321);
   const tide=q=>.62*sin(t*1.27-q)+.38*sin(t*.91+.33-q*.63);
   const breath=.8*sin(t*1.48-.18)+.2*sin(t*2.15+.8);
   let glance=0,lift=0,lean=0,accent=0;
   const p={Close:eye};
   if(id==='threshold'){
     const move=ramp(t,.15,2.98),s=2*PI*(.94*ramp(t,.22,2.72)+.06*ramp(t,2.72,3.08));
     const weight=sin(s)*pulse(t,.2,.54,2.33,2.87);
     const walk=.53*ramp(t,.24,1.27)+.47*ramp(t,1.28,2.63);
     p.Walk=walk;p.Pace=.92*weight;p.Stride=.98*sin(2*PI*move);
     p.Door=ramp(t,.46,3.14);
     const current=pulse(t,.7,2.25,3.1,5);
     p.Breeze=.54*weight+.35*tide(.3)+.1*current;
     p.Stream=.40*tide(.72)+.5*current+.09*sin(2*s-.5);
     p.Tail=.43*tide(1.18)+.46*current-.08*weight;
     phase=t<.45?'step':p.Door<1?'unseal':'light';
   }else if(id==='menu'){
     const look=ptr&&t-last<3.25?ptr:null;
     const f=pulse(age,.2,.93,1.35,2.34);
     const k=follow%2?-.32:.44;
     glance=look?look[0]:-.18-.43*f+k*sin(.83*t);
     lift=look?look[1]:.74*f+.14*sin(t*.95);
     lean=.36*breath+.52*f+.22*glance;
     p.Leaf=pulse(age,.45,.99,1.04,1.86);
     p.Wrist=pulse(age,.13,.83,1.2,2.09);
     accent=f;
     phase=look?'watch':p.Wrist>.12?'leaf':'seat';
   }else if(id==='stacks'){
     const take=pulse(age,.04,1.38,2.23,3.59),head=pulse(age,.69,1.58,2.43,3.48);
     p.Pull=take; p.Grip=pulse(age,-.16,.6,2.47,3.53);
     p.Balance=pulse(age,.45,1.41,2.11,3.52);
     glance=.45-.98*head;lift=-.47+1.44*head;
     lean=.31*breath-.60*take;accent=take;
     phase=take>.93?'inspect':take>.01?'reach':'shelf';
   }else if(id==='atlas'){
     const line=pulse(age,-.27,1.3,1.55,2.81);
     // Disengage the folio at its fully seated, invisible endpoint.
     p.Trace=line;p.Turn=age<2.72?ramp(age,1.29,2.68):0;
     p.Lift=pulse(age,1.04,1.61,1.79,2.61);
     p.Pin=pulse(age,.16,.69,1.94,2.72);
     lift=.56*line+.12*breath-.3*p.Lift;glance=.6-line;
     lean=.28*breath+.55*line;accent=p.Lift;
     phase=p.Turn>.01?'turn':line>.05?'trace':'meditate';
   }else if(id==='mirror'){
     const ok=pulse(t-notice,.04,.72,1.84,3.19);
     const contact=pulse(age,.09,1.13,2.14,3.31);
     const hold=damp('response',ask?1:ok,9);
     p.Reach=1-Math.max(contact,hold);
     p.Fingers=1-Math.max(pulse(age,.29,1.02,2.18,3.16),hold);
     p.Tips=1-Math.max(pulse(age,.52,1.17,2.12,2.99),hold);
     // Both extremes are invisible. Never traverse the visible keys backward.
     p.Ring=age>2.38?0:ramp(age,1.09,2.34);
     p.Answer=ok;
     p.Glass=sat(.56*contact+.34*hold+.14*(1+tide(.12))+.35*ok);
     glance=.28+.4*contact;lift=.13+.36*contact-1.34*ok;
     lean=.29*breath+.60*(1-p.Reach);accent=1-p.Reach;
     phase=ok>.01?'answer':ask?'listen':p.Reach<.08?'contact':'approach';
   }
   const seated=id==='menu';
   p.LookX=damp('x',glance*(seated?.80:1),20);p.LookY=damp('y',lift,19);
   // A pointer can cross all four rows before a neck has time to turn.
   // Follow it with the eyes first, keeping the chin close to the collar.
   p.Nod=damp('nod',seated?.53*p.LookY+.072*breath:
     p.LookY*.86+.12*breath+(id==='atlas'?.27*p.LookX:0),seated?6.6:8);
   p.Roll=damp('roll',.49*p.LookX+.29*p.LookY+.17*breath,6.7);
   p.Weight=damp('weight',lean,7.4);
   p.Breath=breath;
   const lag=p.Nod-damp('hang',p.Nod,5)+.65*(p.Roll-damp('lock',p.Roll,4));
   p.Locks=.56*tide(.35)+.63*lag+.14*accent;
   p.Fringe=.5*tide(.15)+.55*lag;
   p.Lace=.52*tide(.74)+.22*accent+.57*lag;
   p.Fall=.67*tide(.94)+.18*accent+.42*lag;
   p.Trail=.75*tide(1.38)+.14*accent+.38*lag;
   p.Gold=.32*tide(1.44)+.33*lag+.28*(p.Weight-damp('still',p.Weight,3));
   p.Skirt=.58*tide(1.84)+.29*accent;
   p.Blade=.49*tide(1.07)+.25*accent;
   for(const k in p)p[k]=Math.max(-1,Math.min(p[k],1));
   return p;
 }
 return {step,enter,point,poke,connection,lean(){},get phase(){return phase}};
}
// The seated model's jaw straddles Head (15) and Blouse (25); the hair
// behind the ear is on Veil (37). Register their common edge to the same
// three points on Head, leaving the lower collar and long strands free.
function bindSeatedHead(p){
 const fringe=p.meshes[4];
 if(p.width!==1024||p.height!==585||p.meshes.length!==39||
    p.meshes[15].vertices!==90||fringe.vertices!==37)return null;
 // Two disconnected iris flecks are the final five triangles in Fringe.
 // Shorten only the draw count; the uploaded element buffer stays intact.
 const ix=fringe.indices;
 if(ix.length===93&&ix.subarray(0,78).every(i=>i<28)&&
    ix.subarray(78).every(i=>i>=28))fringe.indices=ix.subarray(0,78);
 const head=p.meshVertices(15),B=32,C=72;
 const bx=head[B]-head[0],by=head[B+1]-head[1],cx=head[C]-head[0],cy=head[C+1]-head[1];
 const det=bx*cy-by*cx;
 if(Math.abs(det)<1)return null;
 // Precompute local coordinates once. Never retain WASM views across updates.
 const seams=[];
 for(const i of [25,37,7,8,9]){
   const v=p.meshVertices(i),links=[];
   for(let j=0;j<v.length;j+=2){
     const x=v[j],y=v[j+1],dx=x-head[0],dy=y-head[1];
     const w=i===25?(1-ramp(y,174,222))*(1-ramp(x,718,747)):
       i===37?1-ramp(y,178,227):i===7?1-ramp(y,143,178):1-ramp(y,174,230);
     if(w>0)links.push(j,w,(dx*cy-dy*cx)/det,(dy*bx-dx*by)/det);
   }
   seams.push({i,links:new Float32Array(links)});
 }
 return function align(){
   const h=p.meshVertices(15);
   const a=h[B]-h[0],b=h[B+1]-h[1],c=h[C]-h[0],d=h[C+1]-h[1];
   for(const {i,links} of seams){
     const v=p.meshVertices(i);
     for(let k=0;k<links.length;k+=4){
       const j=links[k],w=links[k+1],s=links[k+2],t=links[k+3];
       v[j]+=w*(h[0]+a*s+c*t-v[j]);
       v[j+1]+=w*(h[1]+b*s+d*t-v[j+1]);
     }
   }
 };
}

const EYE_SPECS={
 menu:[
  {eye:13,lash:12,w0:[[4,.84],[3,.15],[5,.01]],w1:[[0,.45],[1,.47],[2,.08]],openArch:-.27,closeBow:.120,closeBase:.045,lowerOpen:.23,outerAtOne:0,thick:.078},
  {eye:11,lash:10,w0:[[6,.46],[5,.54]],w1:[[0,.20],[1,.74],[2,.06]],openArch:-.33,closeBow:.135,closeBase:.055,lowerOpen:.27,outerAtOne:1,thick:.075}
 ],
 stacks:[
  {eye:12,lash:11,w0:[[10,.55],[9,.45]],w1:[[4,.65],[5,.35]],openArch:-.26,closeBow:.150,closeBase:.035,lowerOpen:.26,outerAtOne:0,thick:.072},
  {eye:10,lash:9,w0:[[7,.65],[6,.35]],w1:[[3,.72],[2,.28]],openArch:-.38,closeBow:.135,closeBase:.035,lowerOpen:.26,outerAtOne:1,thick:.080}
 ],
 mirror:[
  {eye:18,lash:17,w0:[[0,1]],w1:[[5,.70],[4,.30]],openArch:-.24,closeBow:.180,closeBase:.040,lowerOpen:.31,outerAtOne:0,thick:.070}
 ]
};

function sampleAnchor(v,weights){
 let x=0,y=0;
 for(const [idx,w] of weights){x+=v[idx*2]*w;y+=v[idx*2+1]*w}
 return [x,y];
}

// Round irises stay round. Skull-aligned canthus basis tracks head roll/nod while
// upper & lower lids converge strictly parallel to the tilted facial axis.
export function prepareCast(p,scene){
 p.behaviors(0);
 p.update(0);
 p.seatedHead=scene==='menu'?bindSeatedHead(p):null;
 p.lids={};
 for(const spec of (EYE_SPECS[scene]||[])){
   const i=spec.eye,m=p.meshes[i],v=p.meshVertices(i),uv=m.uvs;
   const [p0x,p0y]=sampleAnchor(v,spec.w0),[p1x,p1y]=sampleAnchor(v,spec.w1);
   const span=Math.hypot(p1x-p0x,p1y-p0y)||18;
   function ratio(j){
     let a=0,b=0;
     for(let k=j+2;k<v.length;k+=2){
       a+=(v[k]-v[j])*(uv[k]-uv[j]);b+=(v[k]-v[j])**2;
     }
     return b?a/b:0;
   }
   p.lids[i]={...spec,dx:span*.101*ratio(0),dy:span*.081*ratio(1),
     p0x,p0y,bx:1/span,by:0,nx:0,ny:1/span,closed:0,u:0,v:0};
 }
 p.apertures=Object.values(p.lids);
}
export function perform(p,pose){
 for(const lid of p.apertures){
   lid.closed=pose.Close??0;lid.u=lid.dx*(pose.LookX??0);lid.v=lid.dy*(pose.LookY??0);
 }
 for(const name of p.parameters)p.setParameter(name,name==='Close'?0:pose[name]??0);
 p.update(0);
 p.seatedHead?.();
 for(const lid of p.apertures){
   const ev=p.meshVertices(lid.eye);
   const [p0x,p0y]=sampleAnchor(ev,lid.w0),[p1x,p1y]=sampleAnchor(ev,lid.w1);
   const ex=p1x-p0x,ey=p1y-p0y,L=Math.hypot(ex,ey)||1;
   const tx=ex/L,ty=ey/L,nx=-ty,ny=tx;
   lid.p0x=p0x;lid.p0y=p0y;
   lid.bx=tx/L;lid.by=ty/L;lid.nx=nx/L;lid.ny=ny/L;
   const c=lid.closed;
   if(c>.0005&&lid.lash>=0&&p.meshes[lid.lash]){
     const cUp=c*(1.10-.10*c),lv=p.meshVertices(lid.lash);
     for(let j=0;j<lv.length;j+=2){
       const dx=lv[j]-p0x,dy=lv[j+1]-p0y;
       const ls=(dx*tx+dy*ty)/L,ln=(dx*nx+dy*ny)/L;
       const sc=Math.max(.0001,Math.min(1,ls));
       const arch=Math.sin(PI*Math.pow(sc,.96));
       const sOpen=lid.openArch*Math.pow(Math.max(.0001,arch),.85);
       const sClose=lid.closeBase+lid.closeBow*arch;
       const lnNew=sOpen+(sClose-sOpen)*cUp+(ln-sOpen)*(1-.60*c);
       lv[j]=p0x+ls*L*tx+lnNew*L*nx;
       lv[j+1]=p0y+ls*L*ty+lnNew*L*ny;
     }
   }
 }
 p.draw();
}
