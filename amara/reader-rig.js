// R05D, 2080 × 1188. This player evaluates the authored multidimensional
// keyforms directly. Sampling just +/-1 would lose the handoff at Book=.405.
import {P2LPlayer} from './p2l.js?v=13';
const LIFT=15,SPINE=17;
const pivot=[2*211.87674834,2*262.46078946]; // sewn end of Lift, Book=1
const cos=Math.cos,sin=Math.sin;
const ramp=(x,a,b)=>{
  const u=Math.max(0,Math.min(1,(x-a)/(b-a)));
  return u*u*(3-2*u);
};

// Long11 ... Long0, in draw order. Local root, length, weight and delay.
// Positive weight keeps the dense underlayer behind the shoulder. The
// lighter outer strands catch the draught before the rest of the hair.
const locks=[
  [648,162,378, .03,.42],[518,162,370,.13,.91],[536,164,348,.09,1.21],
  [662,160,558,-.07,.06],[650,162,588,-.04,.39],[638,164,600,-.02,.70],
  [640,160,590, .03,.92],[610,160,588, .09,1.32],[644,170,596,.06,1.14],
  [612,152,576, .15,1.53],[566,164,542, .19,1.87],[540,164,602,.23,2.06]
];
// Bind the phase to the *rest* strand length. Screen-space sampling makes
// the bend run backwards when the head tilts or the wind changes direction.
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

// Authored in the 2080 × 1188 R05D coordinates. The WASM evaluator restores
// the original keyforms before each pass, so no additive drift accumulates.
// Order is wrist / head -> waist -> weight shift. Do not move the astrolabe.
// Registration of the exposed lace edge to the Omni wrist, measured in
// stage pixels. Keep the elbow on the rig and move only the soft cuff.
// Sampled at Book=0..1; the same curve runs in reverse on closing.
const cuffX=[0,0,0,-1,-1,0,-3,-9,-14,-18,-18,-14,-10,-5,0,4,8,10,11,12,13,14,14,13,10,7,4,3,2,1,0];
const cuffY=[0,-7,-13,-18,-17,-15,-15,-15,-19,-22,-25,-26,-26,-25,-22,-20,-15,-10,-6,-4,-2,0,1,2,1,0,-1,-1,-1,0,0];
function registration(curve,book){
  const k=Math.max(0,Math.min(30,30*book)),j=Math.min(29,Math.floor(k));
  return curve[j]+(k-j)*(curve[j+1]-curve[j]);
}
export function articulate(rig,p){
  const {Incline:bow=0,Attention:gaze=0,Trail:trail=0,
    Carry:carry=0,Lean:lean=0,Balance:weight=0,Cradle:roll=0}=p;
  const trunk=-.072*lean,neck=.122*bow,grip=.147*roll;
  const tc=cos(trunk),ts=sin(trunk),nc=cos(neck),ns=sin(neck),gc=cos(grip),gs=sin(grip);
  const shift=-8*weight;
  const closed=p.Book<.001;
  const laceX=rig.hideBook?registration(cuffX,p.Book):0;
  const laceY=rig.hideBook?registration(cuffY,p.Book):0;
  const pressure=p.Breeze??0,flutter=.008+.061*pressure;
  const waveS=(p.WakeSin??0)*flutter,waveC=(p.WakeCos??0)*flutter;
  const lag=.12*(p.Drag??0);
  for(let i=0;i<83;i++){
    const v=rig.meshVertices(i);
    const hair=i>=67,skirt=i>=55&&!hair,face=i>=27&&i<=48;
    const basis=hair&&rig.lockBasis?.[i-67];
    const arm=i<=26;
    for(let j=0;j<v.length;j+=2){
      const x=v[j],y=v[j+1];
      let u=x,w=y;
      // All parts attached to the spine, including fingers, share a rigid
      // grip. Only the two sleeves give at the elbow/upper arm attachment.
      if(arm){
        const hold=i===12?1-ramp(x,649,789):i===14?ramp(y,420,526):1;
        const dx=x-640,dy=y-530;
        u+=hold*((gc-1)*dx-gs*dy+9*carry);
        w+=hold*(gs*dx+(gc-1)*dy-(closed?9:16)*carry);
      }
      if(i===12&&rig.hideBook){
        const cuff=1-ramp(x,668,770);
        u+=laceX*cuff;w+=laceY*cuff;
      }
      if(face||hair||i===53||i===54){
        const dx=x-605,dy=y-256;
        // Radial distance keeps the far tips soft even at full wind.
        const root=hair?1-ramp(Math.hypot(dx,y-194),109,369):
          i===53?.74:i===54?.65*(1-ramp(y,235,281)):1;
        const tilt=root*bow;
        u+=root*((nc-1)*dx-ns*dy)-5*tilt;
        w+=root*(ns*dx+(nc-1)*dy)+3.6*tilt;
        if(face){
          // The eye whites, lashes, pupils and brows move as one socket.
          if(i>=32&&i<=43)w+=4.4*bow;
          if(i===35||i===40){
            // The painted iris centres start +9.5 and +0.5 px from the
            // sockets. Register both to one sight line in local head space.
            // The authored Sight key still carries the fast scan.
            const aperture=1-(p.Close??0);
            const near=i===40,look=.076-.088*gaze;
            // Allow a slight inward bias in the three-quarter view.
            const horizontal=((near?37:26)*look-(near?7.9:1.3))*aperture;
            const vertical=.82*gaze*aperture;
            u+=nc*horizontal-ns*vertical;
            w+=ns*horizontal+nc*vertical;
          }
          if(i===45||i===46)u+=ramp(y,232,290)*(8*bow+9*trail);
        }else if(hair){
          const tail=1-root;
          u+=tail*trail*14;
          w+=tail*trail*(3+12*p.Breeze);
          if(basis){
            const k=j*2;
            const a=pressure*basis[k]+waveS*basis[k+1]-waveC*basis[k+2]+lag*basis[k+3];
            const [rx,ry]=locks[i-67],ax=x-rx,ay=y-ry;
            // Small rotation with length compensation; no vertical scaling.
            u-=a*(ay+.5*a*ax);
            w+=a*(ax-.5*a*ay);
          }
        }
      }
      // Keep the fitted waist and both skirt seams sewn together. The
      // motion is lost towards the floor, independently of the hem waves.
      const parent=skirt||i===51||i===52?1-ramp(y,550,645):
        hair?1-ramp(Math.hypot(x-600,y-202),190,565):1;
      const dx=u-585,dy=w-596;
      v[j]=u+parent*((tc-1)*dx-ts*dy)+shift*(skirt?1-ramp(y,650,1040):1);
      v[j+1]=w+parent*(ts*dx+(tc-1)*dy+4.8*lean);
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

// Coordinates along the leaf, then across its thickness. The free corner lags
// the binding. This mesh is drawn between the stack and the front board.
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
      p.setParameter('Book',1);p.update(0);
      p.lockBasis=bindLocks(p);
      p.paper=leafSpace(p.meshVertices(LIFT));
      p.cache=new Float32Array(p.paper.length);
      p.anchor=p.meshVertices(SPINE).slice(0,2);
      p.setParameter('Book',0);
      await p.loadTextures();
      return p;
    }catch(e){p.dispose();throw e}
  }
  present(pose,leaf,hideBook=false){
    this.page=leaf;
    this.hideBook=hideBook;
    for(const name of this.parameters)this.setParameter(name,pose[name]);
    this.update(0);
    this.leafAngle=articulate(this,pose);
    this.draw();
  }
  drawCommand(i,target){
    if(this.hideBook&&i<=26&&i!==12)return;
    // These two isolated tips belong to the illustrated storm key. At
    // partial wind their native opacity leaves detached, translucent hooks.
    if(i===79||i===80)return;
    super.drawCommand(i,target);
    if(i!==LIFT||!this.page)return;
    // One extra pass of the original textured leaf. Neither the authoring file
    // nor the underlying keyforms are mutated. Hold the spine through Sway.
    const pin=this.meshVertices(SPINE);
    const v=this.meshVertices(i);
    this.cache.set(v);
    curl(v,this.paper,this.page,pin[0]-this.anchor[0],pin[1]-this.anchor[1]);
    // curl() is in the original leaf basis. Restore the current book's
    // orientation about the translated spine, not the canvas origin.
    const c=cos(this.leafAngle),s=sin(this.leafAngle);
    for(let j=0;j<v.length;j+=2){
      const dx=v[j]-pin[0],dy=v[j+1]-pin[1];
      v[j]=pin[0]+c*dx-s*dy;v[j+1]=pin[1]+s*dx+c*dy;
    }
    try{super.drawCommand(i,target)}
    finally{this.meshVertices(i).set(this.cache)}
  }
}
