// Local PSD2Live web meshes. One WebGL surface, one active rig, no camera or network service.
import { contours } from './contours.js';
import { P2LPlayer } from './p2l.js?v=14';

import {living} from './motion.js?v=6';
import {stageDetail} from './details.js?v=6';
const binary=async(file,signal)=>{
  const r=await fetch(new URL(file,import.meta.url),{signal});
  if(!r.ok)throw Error(file+' '+r.status);
  return r.arrayBuffer();
};

// Web runtime blends simultaneous keys on a shared surface. Preserve full lid closure
// during head motion by sampling signed, authored end poses once and adding their deltas.
export function mixer(p,scene){
  p.behaviors(0);
  const sample=()=>{p.update(0);return p.meshes.map((_,i)=>p.meshVertices(i).slice())};
  const neutral=sample(),poses=[];
  for(const name of p.parameters){
    const deltas=[];
    for(const sign of [-1,1]){
      p.setParameter(name,sign);
      const key=sample();
      deltas.push(key.map((vertices,i)=>{
        let used=false;
        for(let j=0;j<vertices.length;j++){
          vertices[j]-=neutral[i][j];
          used||=Math.abs(vertices[j])>1e-4;
        }
        return used?vertices:null;
      }));
    }
    p.setParameter(name,0);
    poses.push({name,deltas});
  }
  p.update(0);
  const eyes=contours[scene];
  p.lids={};
  const apertures=[];
  if(eyes?.length)for(const [index,side] of (eyes.length===2?[[1,1],[4,0]]:[[1,0]])){
    // The P2L exporter stacks front-to-back. The last painted eye comes first.
    const edges=eyes[side].slice();
    while(edges.length<8)edges.push(edges.at(-1));
    const v=neutral[index],uv=p.meshes[index].uvs;
    function scale(axis){
      let a=0,b=0;
      for(let j=axis+2;j<v.length;j+=2){
        a+=(v[j]-v[axis])*(uv[j]-uv[axis]);
        b+=(v[j]-v[axis])**2;
      }
      return b>0?a/b:0;
    }
    const span=edges[7][0]-edges[0][0];
    const lid=p.lids[index]={id:side?'BlinkR':'BlinkL',profile:new Float32Array(edges.flat()),
      x:v[0],y:v[1],du:scale(0)*span*.082,dv:scale(1)*span*.061,thick:0,p0x:0,p0y:0,bx:0,by:0,nx:0,ny:0,openArch:-.3,closeBow:.12,closeBase:.04,lowerOpen:.24,outerAtOne:0};
    apertures.push(lid);
  }
  return params=>{
    for(const lid of apertures){
      lid.closed=params[lid.id]||0;
      lid.u=lid.du*(params.GazeX||0);
      lid.v=lid.dv*(params.GazeY||0);
    }
    for(let i=0;i<neutral.length;i++){
      const dst=p.meshVertices(i);
      dst.set(neutral[i]);
      for(const {name,deltas} of poses){
        const value=params[name]||0, weight=Math.min(1,Math.abs(value));
        const d=deltas[value>0?1:0][i];
        if(!weight||!d||(p.lids[i]&&name.startsWith('Blink')))continue;
        for(let j=0;j<dst.length;j++)dst[j]+=d[j]*weight;
      }
    }
    p.draw();
  };
}

// Model clocks are independent from the song clock. A seek cannot skip the pose.
let compiled;
export function librarian(canvas,reader){
  const drive=reader?.cast||living();
  let pending,wasm,player,paint,detail,id='',active=false,last=0,raf=0;
  function tick(now){
    raf=0;
    if(!active||!paint)return;
    const dt=Math.max(0,Math.min(.05,(now-(last||now))/1000));
    last=now;
    if(id==='reader')paint(player,dt);
    else{
      const pose=drive.step(dt);
      paint(pose);detail?.draw(pose);
      if(reader?.cast&&canvas.dataset.pose!==drive.phase)canvas.dataset.pose=drive.phase;
    }
    raf=requestAnimationFrame(tick);
  }
  function stop(){
    active=false;last=0;
    cancelAnimationFrame(raf);raf=0;
    canvas.hidden=true;detail?.hide();
  }
  function release(){
    stop();pending?.abort();pending=null;
    detail?.remove();detail=null;
    player?.dispose();paint=null;player=null;id='';
    delete canvas.dataset.rig;delete canvas.dataset.pose;delete canvas.dataset.turn;
  }
  async function show(name){
    if(!name){release();return}
    if(name===id){
      if(!active&&canvas.dataset.rig!=='fallback'){
        active=true;
        // Restore the reader and its separate hand layer in the same pass.
        if(paint){
          canvas.hidden=false;
          if(id==='reader')tick(performance.now());
          else raf=requestAnimationFrame(tick);
        }
      }
      return;
    }
    release();id=name;if(name!=='reader')drive.enter(id);active=true;
    const job=pending=new AbortController();
    try{
      const rigFile=name==='reader'?'art/reader.p2lrt?v=11':'art/'+name+'.p2lrt';
      const [w,bytes]=await Promise.all([wasm||compiled||binary('p2l_runtime.wasm',job.signal).then(b=>WebAssembly.compile(b)),binary(rigFile,job.signal)]);
      if(job.signal.aborted)return;
      compiled=wasm=w;
      const instance=await WebAssembly.instantiate(w,{});
      if(job.signal.aborted)return;
      const Rig=name==='reader'?reader.Rig:P2LPlayer;
      const next=await Rig.fromBytes(canvas,instance.exports,new Uint8Array(bytes));
      if(job.signal.aborted){next.dispose();return}
      player=next;
      if(name==='reader')paint=reader.draw;
      else if(reader?.cast)paint=reader.setup(player,name);
      else{paint=mixer(player,name);detail=stageDetail(player,name)}
      canvas.dataset.rig=name;
      if(active){canvas.hidden=false;tick(performance.now())}
    }catch(err){
      if(!job.signal.aborted){stop();detail?.remove();detail=null;paint=null;player?.dispose();player=null;canvas.dataset.rig='fallback';console.warn('[ÅMARA] 使用静帧',err)}
    }
  }
  return {show,stop,release,...drive};
}
