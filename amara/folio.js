import {librarian} from './actor.js?v=12';
import {castMotion,prepareCast,perform} from './cast-motion.js?v=9';
import {readerMotion} from './reader-motion.js?v=16';
import {ReaderRig} from './reader-rig.js?v=30';
import {projection} from './projection.js?v=30';

// Both player art keys share a single 60 FPS WebGL surface and one continuous Book axis.
// The two stills are renders for reduced motion, navigation and unsupported GPUs.
export function libraryStage(root,asset,signal){
  const canvas=root.querySelector('canvas'),image=root.querySelector('img');
  const reader=readerMotion(),cast=castMotion();

  function sample(dt){
    const pose=reader.step(dt),phase=reader.phase;
    return {pose,phase,hideBook:false,leaf:reader.leaf,turn:reader.kind};
  }

  const local=librarian(canvas,{
    cast,
    setup(player,name){
      prepareCast(player,name);
      return pose=>perform(player,pose);
    },
    Rig:ReaderRig,
    draw(player,dt){
      const {pose,leaf}=sample(dt);
      player.present(pose,leaf,false);
      if(canvas.dataset.pose!==reader.phase)canvas.dataset.pose=reader.phase;
      if(reader.kind){
        if(canvas.dataset.turn!==reader.kind)canvas.dataset.turn=reader.kind;
      }else if(canvas.dataset.turn)delete canvas.dataset.turn;
    }
  });

  const model=projection(canvas,local,cast,sample,()=>true,()=>{});
  let key='',running=false,lost=false;
  function show(next,motion=true){
    if(next!==key){
      key=next;
      image.src=asset(next);
    }
    running=motion;
    const isReader=next==='play'||next==='rest';
    if(!motion||lost){
      model.release();
      return;
    }
    model.show(isReader?'reader':next);
  }
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();lost=true;model.release();
  },{signal});
  canvas.addEventListener('webglcontextrestored',()=>{
    lost=false;
    if(running&&key)show(key);
  },{signal});
  return {
    show,transport:reader.transport,cue:reader.cue,
    freeze(plate){model.freeze?.(plate)},
    lean:model.lean,point:model.point,poke:model.poke,connection:model.connection,
    stop(){running=false;model.stop()},
    release(){running=false;model.release();key=''}
  };
}
