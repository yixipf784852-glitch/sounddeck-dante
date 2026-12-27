import {librarian} from './actor.js?v=11';
import {castMotion,prepareCast,perform} from './cast-motion.js?v=7';
import {readerMotion} from './reader-motion.js?v=12';
import {ReaderRig} from './reader-rig.js?v=12';

const SEQ_W=420,SEQ_H=340,SEQ_N=9;
const SEQ_STYLE='position:absolute;left:12.019231%;top:28.619529%;width:20.192308%;height:28.619529%;right:auto;bottom:auto;pointer-events:none;z-index:1';
// Book is the same hinge coordinate in either direction. Spend the middle
// of the lift on releasing the cover, rolling the wrist and taking its weight.
const seqFrame=b=>b<.06?0:b<.165?1:b<.29?2:b<.399?3:b<.493?4:b<.608?5:b<.742?6:b<.876?7:8;

// At the closed hinge the upper sleeve is behind the rig's gold-edged cape.
// Keep the cover in front of the trim. Later grips carry their own occlusion.
function stamp(ctx,seq,idx){
  const draw=()=>ctx.drawImage(seq,idx*SEQ_W,0,SEQ_W,SEQ_H,0,0,SEQ_W,SEQ_H);
  if(idx!==0)return draw();
  ctx.save();
  try{
    ctx.beginPath();
    ctx.rect(0,0,SEQ_W,SEQ_H);
    ctx.moveTo(237,56);
    ctx.lineTo(227,74);
    ctx.lineTo(235,98);
    ctx.bezierCurveTo(229,116,214,145,201,163);
    ctx.lineTo(187,158);
    ctx.bezierCurveTo(206,121,215,91,231,56);
    ctx.closePath();
    ctx.clip('evenodd');
    draw();
  }finally{ctx.restore()}
}

// Both player art keys share a single WebGL surface and one continuous Book axis.
// The two stills are renders for reduced motion, navigation and unsupported GPUs.
export function libraryStage(root,asset,signal){
  const canvas=root.querySelector('canvas'),image=root.querySelector('img');
  const fx=canvas.ownerDocument.createElement('canvas');
  fx.className='amr-open-seq';fx.width=SEQ_W;fx.height=SEQ_H;fx.hidden=true;
  fx.style.cssText=SEQ_STYLE;
  canvas.after(fx);
  let fctx=null;
  try{fctx=fx.getContext('2d')}catch{/* The complete WebGL rig can perform the gesture alone. */}
  const seq=new Image();
  let seqReady=false,lastIdx=-1,lock=0,useSequence=null,restoreHands=null;
  seq.decoding='async';
  seq.onload=()=>{seqReady=seq.naturalWidth===SEQ_W*SEQ_N&&seq.naturalHeight===SEQ_H};
  seq.src=new URL('./art/openbook_seq.webp?v=11',import.meta.url).href;

  function hideSeq(){
    // Never clear a failed context here. A fresh draw always clears the frame first.
    if(!fx.hidden)fx.hidden=true;
    lastIdx=-1;restoreHands=null;
  }
  function resetSeq(){
    hideSeq();useSequence=null;lock=0;
  }
  fx.addEventListener('contextlost',()=>{
    // Context loss can arrive between frames while the WebGL pass omits the hands.
    const restore=restoreHands;
    if(useSequence)useSequence=false;
    hideSeq();
    restore?.();
  },{signal});
  function paintHands(book,moving){
    // Latch the rendering path for the entire gesture, including mid-turn reversals.
    // A late image may be used on the following gesture, never halfway through this one.
    if(!moving)useSequence=null;
    else if(useSequence===null)useSequence=!!fctx&&seqReady;
    if(useSequence&&book>.0005&&book<.9995){
      try{
        const idx=seqFrame(book);
        if(idx!==lastIdx){
          fctx.clearRect(0,0,SEQ_W,SEQ_H);
          stamp(fctx,seq,idx);
          lastIdx=idx;
        }
        if(useSequence&&!fctx.isContextLost?.()){
          if(fx.hidden)fx.hidden=false;
          return true;
        }
      }catch{/* Fall through to the mesh in this same frame. */}
      useSequence=false;
    }
    hideSeq();
    return false;
  }

  const reader=readerMotion();
  const model=librarian(canvas,{
    cast:castMotion(),
    setup(player,name){
      prepareCast(player,name);
      return pose=>perform(player,pose);
    },
    Rig:ReaderRig,
    draw(player,dt){
      const pose=reader.step(dt);
      const moving=reader.phase==='opening'||reader.phase==='closing';
      const showSeq=paintHands(pose.Book,moving);
      const toLock=useSequence?1:0;
      lock=toLock+(lock-toLock)*Math.exp(-dt/(useSequence ? .065 : .16));
      if(lock>.001){
        const keep=1-lock;
        pose.Sway*=keep;
        pose.Breath*=keep;
      }
      // Omit the rig's hands and book only after their replacement is visible.
      if(showSeq)restoreHands=()=>player.present(pose,reader.leaf,false);
      player.present(pose,showSeq?0:reader.leaf,showSeq);
      if(canvas.dataset.pose!==reader.phase)canvas.dataset.pose=reader.phase;
      if(reader.kind){
        if(canvas.dataset.turn!==reader.kind)canvas.dataset.turn=reader.kind;
      }else if(canvas.dataset.turn)delete canvas.dataset.turn;
    }
  });
  let key='',running=false,lost=false;
  function show(next,motion=true){
    if(next!==key){
      key=next;
      image.src=asset(next);
    }
    running=motion;
    const isReader=next==='play'||next==='rest';
    if(!isReader||!motion)resetSeq();
    if(!motion||lost){
      model.release();
      return;
    }
    model.show(isReader?'reader':next);
  }
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();lost=true;hideSeq();model.release();
  },{signal});
  canvas.addEventListener('webglcontextrestored',()=>{
    lost=false;
    if(running&&key)show(key);
  },{signal});
  return {
    show,transport:reader.transport,cue:reader.cue,
    lean:model.lean,point:model.point,poke:model.poke,connection:model.connection,
    stop(){running=false;hideSeq();model.stop()},
    release(){running=false;resetSeq();model.release();key=''}
  };
}
