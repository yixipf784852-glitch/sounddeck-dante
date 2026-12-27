// Fold the two real page textures about the binding. Coordinates are viewport pixels.
export function binding(host,signal){
  const doc=host.ownerDocument,win=doc.defaultView;
  let last=null,was=null,cover,frame,animations=[];
  const save=()=>{
    const r=host.getBoundingClientRect();
    if(r.width&&r.height)last=r;
  };
  const clean=()=>{
    win.cancelAnimationFrame(frame);
    animations.forEach(a=>a.cancel());animations=[];
    cover?.remove();cover=null;host.removeAttribute('data-amr-folding');
  };
  function sync(active,docked,motion){
    if(!active){clean();was=null;last=null;return}
    if(!motion)clean();
    if(docked===was)return;
    const old=last;
    clean();was=docked;
    if(old&&motion)host.setAttribute('data-amr-folding','');
    frame=win.requestAnimationFrame(()=>{
      save();if(!last||!old||!motion||signal.aborted)return;
      const from=docked?old:last,to=docked?last:old;
      if(from.width<120||to.width>80){clean();return}
      const mirrored=host.querySelector('.amr-mini').classList.contains('amr-mirror');
      const anchor=mirrored?.35:.65;
      const dx=to.left+to.width/2-from.left-from.width*anchor,dy=to.top+to.height/2-from.top-from.height*.74;
      const item=cover=doc.createElement('div');
      item.className='amr-fold';item.setAttribute('aria-hidden','true');
      item.innerHTML='<span></span><i></i><i></i>';
      Object.assign(item.style,{left:from.x+'px',top:from.y+'px',width:from.width+'px',height:from.height+'px',
        transformOrigin:anchor*100+'% 74%'});
      if(mirrored)item.firstElementChild.style.scale='-1 1';
      for(const leaf of item.querySelectorAll('i'))Object.assign(leaf.style,{width:'42%',left:(anchor-.21)*100+'%',top:'4%',height:'88%'});
      doc.body.append(item);
      function run(el,frames){
        const a=el.animate(frames,{duration:475,direction:docked?'normal':'reverse',
          easing:'cubic-bezier(.45,.12,.25,1)',fill:'both'});
        animations.push(a);return a;
      }
      const dematerialize=run(item,[{transform:'none',opacity:1},
        {transform:`translate(${dx*.35}px,${dy*.5-9}px) scale(.84)`,opacity:1,offset:.55},
        {transform:`translate(${dx}px,${dy}px) scale(.43,.82)`,opacity:0}]);
      run(item.firstElementChild,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(35px) scale(.5)',offset:.56},{opacity:0}]);
      item.querySelectorAll('i').forEach((leaf,i)=>{
        run(leaf,[{transform:'rotateY(0deg)',opacity:0},{transform:'rotateY(12deg)',opacity:1,offset:.35},{transform:`rotateY(${i?-89:89}deg)`,opacity:1}]);
      });
      run(host.querySelector(docked?'.amr-bookmark':'.amr-codex'),docked
       ?[{opacity:0},{opacity:0,offset:.6},{opacity:1}]:[{opacity:1},{opacity:0,offset:.24},{opacity:0}]);
      host.removeAttribute('data-amr-folding');
      dematerialize.onfinish=()=>{if(item===cover)clean()};
    });
  }
  for(const type of ['pointerup','resize'])win.addEventListener(type,()=>{if(was!=null)save()},{capture:true,signal});
  signal.addEventListener('abort',clean,{once:true});
  return {sync,clean};
}
