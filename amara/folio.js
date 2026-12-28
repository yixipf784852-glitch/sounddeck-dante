import {librarian} from './actor.js?v=11';
import {castMotion,prepareCast,perform} from './cast-motion.js?v=8';
import {readerMotion} from './reader-motion.js?v=13';
import {ReaderRig} from './reader-rig.js?v=13';
import {projection} from './projection.js?v=13';

const SEQ_W=480,SEQ_H=400,SEQ_COLS=6,SEQ_ROWS=5,SEQ_N=SEQ_COLS*SEQ_ROWS;
// Registered to the 2080 x 1188 stage, not to the viewport.
const SEQ_STYLE='position:absolute;left:10.096154%;top:26.936027%;width:23.076923%;height:33.670034%;right:auto;bottom:auto;pointer-events:none;z-index:1';
const seqFrame=b=>Math.min(SEQ_N-1,Math.floor(b*SEQ_N));

// At the closed hinge the upper sleeve is behind the rig's gold-edged cape.
// Keep the cover in front of the trim. Later grips carry their own occlusion.
function stamp(ctx,seq,idx){
  const draw=()=>ctx.drawImage(seq,idx%SEQ_COLS*SEQ_W,Math.floor(idx/SEQ_COLS)*SEQ_H,
    SEQ_W,SEQ_H,0,0,SEQ_W,SEQ_H);
  if(idx!==0)return draw();
  ctx.save();
  try{
    ctx.beginPath();
    ctx.rect(0,0,SEQ_W,SEQ_H);
    ctx.moveTo(277,76);
    ctx.lineTo(267,94);
    ctx.lineTo(275,118);
    ctx.bezierCurveTo(269,136,254,165,241,183);
    ctx.lineTo(227,178);
    ctx.bezierCurveTo(246,141,255,111,271,76);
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
  let seqReady=false,lastIdx=-1,lock=0,useSequence=null,restoreHands=null;
  let seq=null,atlas=null;
  function freeAtlas(){
    if(atlas&&atlas!==seq)atlas.close();
    if(seq)seq.onload=null;
    seq=atlas=null;
    seqReady=false;
  }
  signal.addEventListener('abort',freeAtlas,{once:true});
  function prepareAtlas(){
    if(seq||signal.aborted)return;
    const image=seq=new Image();
    image.decoding='async';
    image.onload=async()=>{
      if(image.naturalWidth!==SEQ_W*SEQ_COLS||image.naturalHeight!==SEQ_H*SEQ_ROWS)return;
      // A gesture during decoding stays entirely on the native hand rig.
      try{if(image.decode)await image.decode()}catch{return}
      if(image!==seq)return;
      let decoded=image;
      // A decode hint can be evicted while browsing other chapters. Hold
      // one ready bitmap only while this theme's animated panel is open.
      if(fctx&&globalThis.createImageBitmap){
        try{decoded=await createImageBitmap(image)}catch{/* HTML image fallback */}
      }
      if(image!==seq){if(decoded!==image)decoded.close();return}
      atlas=decoded;
      seqReady=true;
    };
    image.src=new URL('./art/openbook_seq.webp?v=13',import.meta.url).href;
  }

  function hideSeq(){
    // Never clear a failed context here. A fresh draw always clears the frame first.
    if(!fx.hidden)fx.hidden=true;
    if(lastIdx!==-1)delete fx.dataset.frame;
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
  function selectHands(book,moving){
    // Latch the rendering path for the entire gesture, including mid-turn reversals.
    // A late image may be used on the following gesture, never halfway through this one.
    if(!moving)useSequence=null;
    else if(useSequence===null)useSequence=!!fctx&&seqReady;
    return !!useSequence&&book>.0005&&book<.9995;
  }
  function paintHands(book,selected){
    if(selected&&useSequence){
      try{
        const idx=seqFrame(book);
        if(idx!==lastIdx){
          fctx.clearRect(0,0,SEQ_W,SEQ_H);
          stamp(fctx,atlas,idx);
          fx.dataset.frame=String(idx);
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

  const reader=readerMotion(),cast=castMotion();
  function sample(dt){
    const pose=reader.step(dt),phase=reader.phase;
    const hideBook=selectHands(pose.Book,phase==='opening'||phase==='closing');
    const toLock=useSequence?1:0;
    lock=toLock+(lock-toLock)*Math.exp(-dt/(useSequence ? .065 : .16));
    if(lock>.001){
      pose.Sway*=1-lock;
      pose.Breath*=1-lock;
    }
    return {pose,phase,hideBook,leaf:hideBook?0:reader.leaf,turn:reader.kind};
  }
  const local=librarian(canvas,{
    cast,
    setup(player,name){
      prepareCast(player,name);
      return pose=>perform(player,pose);
    },
    Rig:ReaderRig,
    draw(player,dt){
      const {pose,hideBook}=sample(dt);
      const showSeq=paintHands(pose.Book,hideBook);
      // Omit the rig's hands and book only after their replacement is visible.
      if(showSeq)restoreHands=()=>player.present(pose,reader.leaf,false);
      player.present(pose,showSeq?0:reader.leaf,showSeq);
      if(canvas.dataset.pose!==reader.phase)canvas.dataset.pose=reader.phase;
      if(reader.kind){
        if(canvas.dataset.turn!==reader.kind)canvas.dataset.turn=reader.kind;
      }else if(canvas.dataset.turn)delete canvas.dataset.turn;
    }
  });
  const model=projection(canvas,local,cast,sample,
    frame=>paintHands(frame.pose.Book,frame.hideBook)===frame.hideBook,resetSeq);
  let key='',running=false,lost=false;
  function show(next,motion=true){
    if(next!==key){
      key=next;
      image.src=asset(next);
    }
    running=motion;
    if(motion)prepareAtlas();else freeAtlas();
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
    freeze(plate){
      if(model.freeze?.(plate)&&!fx.hidden){
        const hand=fx.cloneNode(false);
        hand.getContext('2d')?.drawImage(fx,0,0);
        plate.append(hand);
      }
    },
    lean:model.lean,point:model.point,poke:model.poke,connection:model.connection,
    stop(){running=false;hideSeq();model.stop()},
    release(){running=false;resetSeq();model.release();freeAtlas();key=''}
  };
}
