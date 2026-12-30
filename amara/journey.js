// Only artwork is carried across a cut. All forms, clocks and audio remain in the host.
const zoom={opening:'50% 29%',menu:'68% 20%',player:'30% 26%',library:'76% 29%',lore:'50% 35%',settings:'45% 29%'};
const ease=t=>t*t*(3-2*t);
const sat=t=>Math.max(0,Math.min(1,t));
const map=(t,a,b)=>ease(sat((t-a)/(b-a)));
const band=(kind,w,h)=>{
  const r=kind==='player',s=Math.min(w,h);
  const bulge=r?(w<h?.10:.135)*w:kind==='library'?-.031*w:0;
  const bend=t=>bulge*4*t*(1-t);
  const bw=Math.max(24,s*(r?.15:.079));
  const extra=4*bulge*80/h;
  const d=`M${-extra} -80 L0 0 Q${2*bulge} ${h/2} 0 ${h} L${-extra} ${h+80}`;
  const path=(dx,dy,stroke,width,attr='')=>`<path d="${d}" transform="translate(${dx},${dy})" fill="none" stroke="${stroke}" stroke-width="${width}" ${attr}/>`;
  const rim=r?'#422818':'#593a25';
  const light='#ffe3a8';
  const id='amr-metal-'+kind;
  const ticks=Array.from({length:53},(_,i)=>{
    const t=i/52,x=bend(t),y=h*t,a=4*bulge*(1-2*t)/h;
    return `<path transform="translate(${x} ${y}) rotate(${-Math.atan(a)*57.3})" d="M${-bw*.29} 0h${bw*(i%4?.13:.32)}" stroke="${light}" stroke-width="${i%4?1:2}" opacity=".86"/>`;
  }).join('');
  const metal=`<defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1">
    <stop stop-color="${rim}"/><stop offset=".36" stop-color="#aa6942"/><stop offset=".42" stop-color="#ce9764"/>
    <stop offset=".73" stop-color="${rim}"/><stop offset="1" stop-color="#996141"/></linearGradient></defs>`;
  return {bend,bw,svg:metal+path(0,0,rim,bw*1.1)+path(0,0,'url(#'+id+')',bw)
    +path(bw*.36,0,light,1.45)+path(bw*.29,0,'#492817',2)+path(-bw*.40,0,'#ffe2ad',1)
    +path(bw*.65,0,rim,3)+path(-bw*.65,0,'#f5d69e',1.5)+(r?ticks:path(0,0,'#d19860',2))
    +`<g transform="translate(${bend(.35)} ${h*.35})"><circle r="${bw*.41}" fill="${rim}" stroke="${light}"/><circle r="${bw*.34}" fill="none" stroke="#c58252"/>`
    +Array.from({length:12},(_,i)=>`<path fill="${light}" transform="rotate(${30*i}) scale(${bw*.014})" d="M0 -22 3.2 -9 0 -4 -3.2 -9Z"/>`).join('')+'</g>'};
};
// The mirror springs from the painted palm. The mobile plate uses a different crop.
function mirror(w,h){
  const x=w*(w<h?.545:.453),y=h*(w<h?.145:.284),aspect=1.38;
  const reach=Math.hypot(Math.max(w-x,x),Math.max(h-y,y)/aspect)+33;
  const svg=`<g fill="none" transform="translate(${x} ${y})">
    <ellipse stroke="#461c16" stroke-width="17"/>
    <ellipse stroke="#a45230" stroke-width="12"/>
    <ellipse stroke="#ffd699" stroke-width="1.6"/>
    <ellipse stroke="#e8ab6a" stroke-width="6" stroke-dasharray="1 6"/>
    <ellipse stroke="#ffe6ab" stroke-width=".95"/>
    <ellipse stroke="#ffdb8d" stroke-width=".8" opacity=".72"/>
  </g>`;
  const offset=[0,0,-5,1,10,-16];
  return {svg,draw(blade,layer,k,reverse){
    const r=Math.max(1,reach*(reverse?1-k:k));
    const grad=reverse?'#000 calc(100% - 1px),transparent':'transparent calc(100% - 1px),#000';
    layer.style.maskImage=`radial-gradient(ellipse ${r}px ${r*aspect}px at ${x}px ${y}px,${grad} 100%)`;
    blade.querySelectorAll('ellipse').forEach((rim,i)=>{
      rim.setAttribute('rx',Math.max(0,r+offset[i]));
      rim.setAttribute('ry',Math.max(0,r*aspect+offset[i]));
    });
    blade.style.opacity=map(r,1,24);
  }};
}
const inkSelectors={
  opening:'.amr-opening strong,.amr-opening small,.amr-opening span',
  menu:'.amr-menu strong,.amr-menu>small,.amr-menu nav button,[data-amr=intro]',
  player:'.amr-kicker,.amr-title,.amr-verse,.amr-time,.amr-seek,.amr-controls,.amr-links',
  library:'.amr-chapter,[data-pane=library].active',
  settings:'.amr-chapter,[data-pane=settings].active',
  lore:'.amr-chapter,[data-pane=lore].active>.st-music-sounddeck-sec'
};
export function camera({panel,stage,actor,enabled,signal}){
  const doc=panel.ownerDocument;
  const animations=new Set(),props=new Set();
  let raf=0,commit=null,active=false,flight=0;
  const create=(tag,cls,parent=panel)=>{
    const node=doc.createElement(tag);node.className=cls;node.setAttribute('aria-hidden','true');
    parent.append(node);props.add(node);return node;
  };
  const animate=(el,keys,time,delay=0)=>{
    const a=el.animate(keys,{duration:time,delay,fill:'both',easing:'cubic-bezier(.19,.65,.27,1)'});
    animations.add(a);
  };
  function finish(land=true){
    const next=commit;commit=null;active=false;
    cancelAnimationFrame(raf);cancelAnimationFrame(flight);
    for(const a of animations)a.cancel();
    for(const n of props)n.remove();
    animations.clear();props.clear();
    actor.lean(0);delete panel.dataset.amrFx;
    if(land)next?.();
  }
  // Eagerly decode the destination image only once the visitor requests it.
  function turn(from,to,url,swap){
    const rapid=active;
    finish();
    if(!enabled()||!from||from===to||rapid){swap();return}
    const preload=new Image();preload.decoding='async';preload.src=url;
    preload.decode?.().catch(()=>{});
    const kind=[from,to].find(k=>k!=='menu'),reverse=to==='menu'&&from!=='opening'||to==='opening';
    const dual=kind==='opening'||kind==='lore';
    const w=panel.clientWidth,h=panel.clientHeight;
    if(!w||!h){swap();return}
    const tempo=w<h?.88:1, length=(kind==='opening'?1050:kind==='player'?800:710)*tempo;
    const dir=reverse?1:-1;
    const old=stage.querySelector('.amr-scene');
    const b=kind==='settings'?mirror(w,h):band(kind,w,h);
    const start=performance.now();
    const blade=create('div','amr-passage');
    blade.innerHTML=`<svg aria-hidden="true" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><g>${b.svg}</g>${dual?'<g>'+b.svg.slice(b.svg.indexOf('</defs>')+7)+'</g>':''}</svg>`;
    const marks=blade.querySelectorAll('svg>g');
    blade.firstElementChild.style.filter='none';
    blade.hidden=true;panel.dataset.amrFx=kind;
    active=true;commit=swap;actor.lean(1);
    const out=stage.querySelector('.amr-ink');
    animate(out,[{opacity:1},{opacity:0,transform:`translateX(${-dir*17}px)`}],.21*length);
    const body=panel.querySelector('.st-music-sounddeck-body');
    if(from!=='menu'&&from!=='opening')animate(body,[{opacity:1},{opacity:0}],.18*length);
    // Build the two clip paths once, and let the browser interpolate.
    // Keep the metal edge and the outgoing plate on the same timeline.
    function sweep(layer){
      const run=(node,frames)=>{
        const a=node.animate(frames,{duration:.59*length,fill:'both',easing:'cubic-bezier(.333333,0,.666667,1)'});
        animations.add(a);
      };
      const shift=(x,scale=1)=>({transform:'translate3d('+x+'px,0,0) scaleX('+scale+')'});
      if(dual){
        const span=w*.5+b.bw+6;
        const steps=reverse?[span,0]:[0,span];
        run(layer,steps.map(d=>{
          const l=w*.5-d+'px',r=w*.5+d+'px';
          return {clipPath:reverse?'inset(0 '+l+')':
            'polygon(0 0,'+l+' 0,'+l+' 100%,'+r+' 100%,'+r+' 0,100% 0,100% 100%,0 100%)'};
        }));
        marks.forEach((m,i)=>run(m,steps.map(d=>shift(w*.5+(i?d:-d)))));
        run(blade,[{opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.92},{opacity:0}]);
      }else{
        const pad=Math.abs(b.bend(.5))+b.bw;
        const steps=reverse?[-pad,w+pad]:[w+pad,-pad];
        const edge=reverse?'100%':'0%';
        run(layer,steps.map(x=>{
          const line=Array.from({length:25},(_,i)=>(x+dir*b.bend(i/24))+'px '+i*h/24+'px');
          return {clipPath:'polygon('+edge+' 0,'+line.join(',')+','+edge+' 100%)'};
        }));
        run(blade.firstElementChild,steps.map(x=>shift(x,dir)));
        blade.firstElementChild.style.transformOrigin='0 0';
      }
    }
    let overlay,landedAt=0;
    function tick(now){
      if(!active)return;
      const t=sat((now-start)/length);
      if(!enabled()||!panel.classList.contains('open')||doc.hidden){finish();return}
      if(t>=.20&&!overlay){
        // Keep just the old plate and its last rendered pose, never a live form.
        overlay=create('div','amr amr-memory');
        overlay.dataset.art=stage.dataset.art;
        const copy=old.cloneNode(true);copy.querySelectorAll('canvas,.amr-detail').forEach(node=>node.remove());
        actor.freeze(copy.querySelector('.amr-plate'));
        overlay.append(copy);
        copy.style.transformOrigin=zoom[from];
        animate(copy,[{transform:'scale(1)'},{transform:'scale(1.10)'}],length*.61);
        for(const a of animations)if([out,body].includes(a.effect.target))a.cancel();
        commit=null;swap();
        if(!active)return;
        const dest=stage.querySelector('.amr-scene');
        animate(dest,[{transform:'scale(1.095)',transformOrigin:zoom[to]},{transform:'scale(1)',transformOrigin:zoom[to]}],length*.8);
        const inks=panel.querySelectorAll(inkSelectors[to]);
        inks.forEach((el,i)=>{
          const shift=to==='lore'?(i===1?-9:9):dir*-12;
          animate(el,[{opacity:0,translate:shift+'px 6px'},{opacity:1,translate:'0px 0px'}],.215*length,(.29+Math.min(i,6)*.041)*length);
        });
        blade.hidden=false;
        if(kind!=='settings')sweep(overlay);
        // A slow layout pass should not skip the first half of the wipe.
        landedAt=performance.now();
      }
      if(overlay){
        const elapsed=(now-landedAt)/length;
        if(elapsed>=.59){
          if(!overlay.hidden){overlay.hidden=true;blade.hidden=true}
        }else if(kind==='settings')b.draw(blade,overlay,map(elapsed,0,.59),reverse);
        if(elapsed>=.80){finish();return}
      }
      raf=requestAnimationFrame(tick);
    }
    raf=requestAnimationFrame(tick);
  }

  // Project the scene into the actual dragged book's bounds, never into a fixed corner.
  function fly(rect,book,opening,plate){
    finish(false);
    if(!enabled()||!rect?.width||!book.width||doc.hidden)return;
    const cover=create('div','amr-flight',doc.body);
    const focus=plate==='menu'?'68% 24%':plate==='play'||plate==='rest'?'30% 32%':'50% 40%';
    const w=rect.width,h=rect.height,dx=book.left+book.width*.5-rect.left-w*.5,dy=book.top+book.height*.40-rect.top-h*.5;
    Object.assign(cover.style,{left:rect.x+'px',top:rect.y+'px',width:w+'px',height:h+'px',backgroundPosition:focus,
      backgroundColor:plate==='menu'?'#292627':'#d9d5cc',backgroundImage:'url("'+new URL('art/'+plate+'.webp'+(plate==='rest'||plate==='play'?'?v=24':''),import.meta.url).href+'")'});
    const end=`translate(${dx}px,${dy}px) scale(${Math.min(book.width/w,book.height/h)*.8})`;
    const path=[{opacity:opening?0:1,transform:'none',clipPath:'inset(0% round 0%)',offset:0},
      {opacity:.96,transform:'scale(.99)',clipPath:'inset(0% round 0%)',offset:.075},
      {opacity:.97,transform:`translate(${dx*.22}px,${dy*.10-13}px) scale(.63)`,clipPath:'inset(7% 5% round 48%)',offset:.34},
      {opacity:.74,transform:end,clipPath:'inset(12% 15% round 50%)',offset:.85},
      {opacity:0,transform:end,clipPath:'inset(12% 15% round 50%)',offset:1}];
    const options={duration:opening?520:570,fill:'both',direction:opening?'reverse':'normal',easing:'cubic-bezier(.36,.07,.25,1)'};
    const a=cover.animate(path,options);animations.add(a);
    if(opening){
      const fade=panel.animate([{opacity:0,offset:0},{opacity:0,offset:.55},{opacity:1,offset:1}],{duration:520,fill:'both'});
      animations.add(fade);
    }
    a.onfinish=()=>{if(!animations.delete(a))return;
      props.delete(cover);cover.remove();
      for(const f of animations)f.cancel();animations.clear()};
  }
  signal.addEventListener('abort',()=>finish(false),{once:true});
  return {turn,finish,fly};
}
