// Keep WASM rig loading, shader setup and texture uploads out of menu input.
// One outstanding frame at most. A slow GPU cannot accumulate stale poses.
export function projection(canvas,local,drive,sample,commit,reset){
  if(!globalThis.Worker||!globalThis.OffscreenCanvas||!globalThis.ImageBitmapRenderingContext)return local;
  const plate=canvas.parentElement;
  let screen=canvas.ownerDocument.createElement('canvas');
  let output=screen.getContext('bitmaprenderer');
  if(!output)return local;
  let job=null,raf=0,scene='',active=false,disabled=false,ready=false;
  let last=0,pending=null,timer=0,epoch=0;
  // Hand the completed surface to the outgoing plate. No GPU readback
  // or re-render, and no jump back to the neutral portrait on click.
  function freeze(outgoing){
    if(disabled||!active||screen.hidden||!screen.isConnected)return false;
    const next=canvas.ownerDocument.createElement('canvas');
    const ctx=next.getContext('bitmaprenderer');
    if(!ctx)return false;
    screen.replaceWith(canvas);
    outgoing.append(screen);
    screen=next;output=ctx;
    return true;
  }
  function tick(now){
    raf=0;
    if(!active||!ready||pending)return;
    const w=plate.clientWidth,h=plate.clientHeight;
    if(!w||!h){raf=requestAnimationFrame(tick);return}
    const dt=Math.max(0,Math.min(.05,(now-(last||now))/1000));
    last=now;
    const frame=scene==='reader'?sample(dt):{pose:drive.step(dt),phase:drive.phase};
    pending={...frame,epoch};
    job.postMessage({pose:frame.pose,leaf:frame.leaf,hideBook:frame.hideBook,w,h,dpr:globalThis.devicePixelRatio||1});
  }
  function request(){
    if(ready&&active&&!pending&&!raf)raf=requestAnimationFrame(tick);
  }
  function stop(){
    if(disabled){local.stop();return}
    active=false;last=0;epoch++;
    cancelAnimationFrame(raf);raf=0;screen.hidden=true;
  }
  function release(){
    if(disabled){local.release();return}
    stop();clearTimeout(timer);job?.terminate();job=null;
    pending=null;ready=false;scene='';
    if(screen.parentElement===plate)screen.replaceWith(canvas);
    output.transferFromImageBitmap(null);
    delete screen.dataset.rig;delete screen.dataset.pose;delete screen.dataset.turn;
  }
  function fallback(){
    // A blocked worker or unavailable offscreen WebGL should still leave
    // the original canvas, model and controls fully usable.
    const name=scene,resume=active;
    release();reset();disabled=true;
    if(resume)local.show(name);
  }
  function show(name){
    if(disabled)return local.show(name);
    if(scene===name){active=true;request();return}
    release();scene=name;active=true;
    if(name!=='reader')drive.enter(name);
    try{
      const worker=job=new Worker(new URL('./rig-worker.js?v=13',import.meta.url),{type:'module'});
      timer=setTimeout(()=>{if(worker===job)fallback()},12000);
      worker.onerror=e=>{e.preventDefault();if(worker===job)fallback()};
      worker.onmessage=({data})=>{
        if(worker!==job){data.bitmap?.close();return}
        if(data.error){fallback();return}
        if(data.ready){clearTimeout(timer);ready=true;request();return}
        const frame=pending;
        pending=null;
        if(!active||frame?.epoch!==epoch){data.bitmap.close();request();return}
        try{
          if(scene==='reader'&&!commit(frame)){data.bitmap.close();fallback();return}
          output.transferFromImageBitmap(data.bitmap);
          // Exactly one stage canvas before the transparent hand layer.
          if(screen.parentElement!==plate)canvas.replaceWith(screen);
          if(screen.dataset.rig!==scene)screen.dataset.rig=scene;
          if(screen.dataset.pose!==frame.phase)screen.dataset.pose=frame.phase;
          if(frame.turn)screen.dataset.turn=frame.turn;else if(screen.dataset.turn)delete screen.dataset.turn;
          if(screen.hidden)screen.hidden=false;
        }catch{data.bitmap.close();fallback();return}
        request();
      };
      worker.postMessage({scene:name});
    }catch{fallback()}
  }
  return {show,stop,release,freeze,point:drive.point,lean:drive.lean,poke:drive.poke,connection:drive.connection};
}
