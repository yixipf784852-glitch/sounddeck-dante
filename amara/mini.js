import {chapter,liveEnergy} from '../alive/director.js?v=9';
import {SDReading} from '../reading.js';
import {binding} from './binding.js?v=9';
import {plate} from './plate.js';
import {letterpress} from './letterpress.js';

const clamp=n=>Math.max(0,Math.min(1,n));
const tiltByStyle={plain:0,title:-9,accent:16,echo:-11,rewrite:9};
function instrument(mini){
  const q=id=>mini.querySelector('#sd-amr-'+id);
  const track=q('seekLine'),pen=q('progress'),played=q('played'),sun=q('eclipseStar');
  const trail=mini.querySelector('.amr-trail'),flare=mini.querySelector('.amr-flash');
  const [shade,band,echo,chips,rays]=['shade','band','echo','chips','rays'].map(q);
  function etch(group,attributes){
    const p=mini.ownerDocument.createElementNS('http://www.w3.org/2000/svg','path');
    for(const [key,val] of Object.entries(attributes))p.setAttribute(key,val);
    group.append(p);
  }
  for(let i=0;i<32;i++){
    const angle=3.08+i*.047,r=90+i%5;
    const point=d=>[279+Math.cos(angle)*d,104+Math.sin(angle)*d];
    etch(rays,{d:'M'+point(r)+'L'+point(r+4+i*17%9+(i%7===0?13:0)),stroke:'#f8b477','stroke-width':i%7?.6:1.2,opacity:.22+i%4*.09});
  }
  for(let i=0;i<21;i++)etch(chips,{d:'M-2 0 L.7 -1.45 1.62 1.8 -1 1Z',
    transform:'translate('+(149+i*47%280)+' '+(24+i*23%166)+') rotate('+i*71+') scale('+(i%4*.18+.28)+')',fill:'#ffbe6f',opacity:.4+i%3*.17});
  let arc=0,previous=-1;
  return (t,ratio,cue,energy,motion)=>{
    if(!arc)arc=track.getTotalLength();
    if(arc&&ratio!==previous){
      previous=ratio;
      const p=track.getPointAtLength(ratio*arc);
      pen.setAttribute('transform','translate('+p.x+' '+p.y+')');
      played.setAttribute('stroke-dasharray',ratio*arc+' '+(arc+1));
    }
    const beat=cue?.beat||0,u=cue?.progress||0,kind=cue?.style||'plain';
    const flow=motion?Math.sin(Math.PI*u)**2:0;
    const tilt=flow*tiltByStyle[kind],phase=motion?t:0;
    const heat=motion?clamp(.18+energy*.51+beat*.37):.2;
    shade.setAttribute('cx',291+heat*21+Math.sin(phase*.7)*1.6);
    shade.setAttribute('cy',103+Math.cos(phase*.52)*5.2);
    band.setAttribute('transform','rotate('+(-20+tilt+Math.sin(.66*phase)*2)+' 288 109)');
    echo.setAttribute('transform','rotate('+(24-tilt*1.5)+' 289 108)');
    const a=3.54-tilt*.017;
    sun.setAttribute('transform','translate('+(279+Math.cos(a)*79)+' '+(104+Math.sin(a)*79)+') scale('+(.72+heat*.48)+')');
    chips.setAttribute('transform','translate('+(flow*11)+' '+(-flow*9)+')');
    flare.style.opacity=motion&&['accent','rewrite'].includes(kind)?String(beat*.86):'0';
    flare.setAttribute('transform','translate('+(178+beat*22)+' '+(kind==='accent'?116:86)+') scale(.76)');
    const lingering=kind==='echo'||cue?.delivery==='sustain';
    const a1=cue?.depart||0,reach=lingering?cue?.tail:a1;
    trail.style.opacity=motion&&reach?String((1-a1)*.9):'0';
    if(motion&&reach){
      trail.setAttribute('d',lingering?'M174 114 Q209 135 264 95 T405 109':'M160 143 Q197 156 229 82 T341 61');
      trail.setAttribute('stroke-dasharray',(100*reach)+' 103');
      trail.setAttribute('stroke-dashoffset',lingering?'0':String(-80*a1*a1));
    }
  };
}

export function companion({toggleBtn:host,panel,state,audioEl,formatTime,getCurrentPlaybackSec:time,getEffectiveDuration:duration,
  enabled,signal,seekRatio,togglePlayPause,open,dragged,restore,playing,read,songNameEl,skinOverlay,placeTemporarily}){
  const doc=host.ownerDocument,win=doc.defaultView,mini=doc.createElement('div');
  mini.className='amr-mini';mini.innerHTML=plate;host.append(mini);
  const q=s=>mini.querySelector(s),quote=q('.amr-quote'),hit=q('.amr-play'),label=q('strong'),range=q('input'),stamp=q('time');
  const press=letterpress(quote,quote,true),draw=instrument(mini),fold=binding(host,signal);
  const docked=()=>host.classList.contains('is-docked');
  const expand=q('.amr-expand'),fullHint=hit.title;
  const narrow=win.matchMedia('(max-width:767px), (max-width:1024px) and (max-height:530px)');
  let paired=false,compact=false,dragPanel=false,dragHost=false,room='';
  const on=(el,k,fn,more={})=>el.addEventListener(k,fn,{...more,signal});
  let attached=false,shown=false,moving=false,live=false,right=false,lastName='',lastAt=0,raf=0,place=0,scrubbing=false;
  const refresh=SDReading.title(label,signal,{still:()=>!shown||compact||!enabled(),host:q('.amr-label')});
  function side(){
    const bounds=host.getBoundingClientRect();
    const room=win.innerWidth-bounds.width;
    if(room>40)right=bounds.left+bounds.width/2<win.innerWidth/2;
    else if(host.dataset.dockSide)right=host.dataset.dockSide==='left';
    mini.classList.toggle('amr-mirror',right);
    quote.dataset.bank=right?'right':'left';
  }
  function paint(){
    const has=!!state.file&&!state.chatDetached,t=has?time()||0:0,d=has?duration()||0:0;
    const ratio=d?clamp(t/d):0;
    const name=has?(songNameEl.textContent||state.timeline?.song_title||'未命名'):'大未来電脳';
    if(name!==lastName){lastName=name;label.textContent=name;refresh()}
    if(!scrubbing)range.value=String(Math.round(ratio*10000));
    range.disabled=!d;
    const at=formatTime(t),hint=at+' / '+formatTime(d);
    if(stamp.textContent!==at)stamp.textContent=at;
    if(range.getAttribute('aria-valuetext')!==hint)range.setAttribute('aria-valuetext',hint);
    if(compact){
      mini.style.setProperty('--amr-progress',(ratio*100).toFixed(3)+'%');
      const description=name+' · '+hint+' · 拖至屏幕边缘或按左右键收为书签';
      if(hit.title!==description){hit.title=description;hit.setAttribute('aria-description',description)}
      return;
    }
    const {score,summary}=read(),flight=moving&&live;
    const seg=has&&live&&state.timeline&&score&&!audioEl.seeking?chapter(score,t,state.config.mode==='full')?.seg:null;
    const cue=press.show(seg,t,{motion:flight,right});
    const energy=flight?(summary?.rms?.length?liveEnergy(summary,t):seg?.energy??.36):0;
    draw(t,ratio,cue,energy,flight);
  }
  function tick(ms){
    raf=0;
    if(!shown||!live||!moving)return;
    if(ms-lastAt>=30){lastAt=ms;paint()}
    raf=win.requestAnimationFrame(tick);
  }
  // Try the edge of the illustration first. A pinned bookmark must stay
  // on its own edge. Neither automatic move changes the saved drag position.
  function park(a,b,manual){
    const vv=win.visualViewport,pinned=docked(),mobile=win.innerWidth<=767;
    const ox=vv?.offsetLeft||0,oy=vv?.offsetTop||0;
    const left=ox+8,right=ox+(vv?.width||win.innerWidth)-8-a.width;
    const top=oy+(mobile?44:8),bottom=oy+(vv?.height||win.innerHeight)-a.height-(mobile?56:12);
    const blocks=[];
    const avoid=(selector,weight=100)=>{
      for(const el of panel.querySelectorAll(selector)){
        const r=el.getBoundingClientRect();
        if(r.width&&r.height)blocks.push({r,weight});
      }
    };
    avoid('.amr-tools,.amr-index',10000);
    avoid('.amr-menu nav,.amr-menu [data-amr=intro],.amr-player,.st-music-sounddeck-pane.active:not([data-pane=player])');
    avoid('[data-pane=player]>.st-music-sounddeck-left-col,[data-pane=player]>.st-music-sounddeck-lyric-stage');
    avoid('.amr-menu>strong,.amr-chapter,.amr-opening span',5);
    const page=panel.dataset.amr,player=page==='player';
    if(player){
      // The 420 × 340 book zone and face share the actual animated plate
      // transform. They therefore also line up with the still artwork.
      const art=panel.querySelector('.amr-plate').getBoundingClientRect();
      const zone=(x,y,w,h)=>blocks.push({weight:2,r:{
        left:art.left+x*art.width,top:art.top+y*art.height,
        right:art.left+(x+w)*art.width,bottom:art.top+(y+h)*art.height
      }});
      zone(250/2080,340/1188,420/2080,340/1188);
      zone(.213,.04,.15,.275);
    }
    const tryLeft=page==='settings';
    const x0=manual||pinned?a.left:tryLeft?left:right;
    const y0=manual||pinned?a.top:mobile?b.top+b.height*(player?.48:.35)-a.height-8:bottom;
    const xs=pinned?[a.left]:[x0,right,left];
    const ys=[y0,top,bottom];
    for(const {r} of blocks)ys.push(r.bottom+8,r.top-a.height-8);
    let best=Infinity,bx,by;
    for(const x of xs)for(const raw of ys){
      const y=Math.max(top,Math.min(bottom,raw));
      let cost=Math.hypot(x-x0,y-y0);
      for(const {r,weight} of blocks){
        const w=Math.min(x+a.width,r.right+7)-Math.max(x,r.left-7);
        const h=Math.min(y+a.height,r.bottom+7)-Math.max(y,r.top-7);
        if(w>0&&h>0)cost+=w*h*weight;
      }
      if(cost<best){best=cost;bx=x;by=y}
    }
    if(Math.abs(a.left-bx)>.5||Math.abs(a.top-by)>.5)placeTemporarily(bx,by);
  }
  function makeRoom(manual=false){
    if(!paired||(!shown&&!docked())||!placeTemporarily||dragHost)return;
    const a=host.getBoundingClientRect(),b=panel.getBoundingClientRect();
    if(!a.width||!b.width)return;
    if(compact||docked())return park(a,b,manual);
    if(a.right+8<=b.left||a.left>=b.right+8||a.bottom+8<=b.top||a.top>=b.bottom+8)return;
    const vv=win.visualViewport;
    const left=(vv?.offsetLeft||0)+8,top=(vv?.offsetTop||0)+8;
    const right=left+(vv?.width||win.innerWidth)-16-a.width;
    const bottom=(vv?.offsetTop||0)+(vv?.height||win.innerHeight)-a.height-12;
    const choices=[[right,a.top],[left,a.top],[a.left,bottom],[a.left,top]]
      .filter(([x,y])=>x+a.width+8<=b.left||x>=b.right+8||y+a.height+8<=b.top||y>=b.bottom+8);
    const distance=([x,y])=>Math.hypot(x-a.left,y-a.top);
    // On a crowded screen, favor the illustration over the transport controls.
    const fallback=[['menu','library'].includes(panel.dataset.amr)?right:left,bottom];
    placeTemporarily(...(choices.sort((x,y)=>distance(x)-distance(y))[0]||fallback));
  }
  function placeAfterResize(){
    win.cancelAnimationFrame(place);
    place=win.requestAnimationFrame(()=>{
      place=0;if(!attached||signal.aborted||dragHost)return;
      restore();makeRoom();if(shown){side();refresh();paint()}
    });
  }
  function sync(){
    const amara=state.config.theme==='amara',opened=amara&&panel.classList.contains('open');
    const gallery=amara&&!!skinOverlay?.classList.contains('open');
    const visible=amara&&!gallery&&!doc.hidden;
    const small=opened&&narrow.matches;
    if(compact!==small){
      compact=small;host.toggleAttribute('data-amr-compact',compact);
      press.clear();
      if(compact)hit.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight');
      else{
        hit.title=fullHint;hit.removeAttribute('aria-description');hit.removeAttribute('aria-keyshortcuts');
        mini.style.removeProperty('--amr-progress');
      }
    }
    const nextRoom=opened?[panel.dataset.amr,panel.dataset.amrTray,compact,docked(),host.dataset.dockSide].join('/'):'';
    if(nextRoom!==room){
      room=nextRoom;
      if(amara)placeAfterResize();
    }
    panel.toggleAttribute('data-amr-companion',opened);
    if(paired!==opened){
      paired=opened;
      host.toggleAttribute('data-amr-pair',paired);
      expand.title=paired?'收起主舞台':'展开主舞台';
      expand.setAttribute('aria-label',expand.title);
      expand.setAttribute('aria-expanded',String(paired));
    }
    fold.sync(visible,docked(),enabled()&&!compact);
    const show=visible&&!docked(),move=show&&!compact&&enabled(),play=show&&playing();
    if(amara!==attached){
      attached=amara;
      if(amara){
        const doll=q('.amr-doll');
        if(!doll.hasAttribute('src'))doll.src=new URL('art/eclipse.svg?v=14',import.meta.url).href;
        placeAfterResize();
      }
    }
    if(amara){
      host.toggleAttribute('data-amr-away',gallery);
      mini.toggleAttribute('data-quiet',!move);
    }else host.removeAttribute('data-amr-away');
    const justOpened=show&&!shown;
    const change=shown!==show||moving!==move||live!==play;
    if(show){
      const hint=play?'暂停':state.file?'播放':'导入音频';
      if(hit.getAttribute('aria-label')!==hint)hit.setAttribute('aria-label',hint);
    }
    if(!change&&!show)return;
    shown=show;moving=move;live=play;
    if(change){
      press.clear();mini.classList.toggle('amr-on',play);
      win.cancelAnimationFrame(raf);raf=0;refresh();
    }
    if(!show)return;
    if(justOpened){side();placeAfterResize()}
    paint();
    if(!raf&&live&&moving)raf=win.requestAnimationFrame(tick);
  }
  on(panel,'pointerdown',e=>{dragPanel=!!e.target.closest('.st-music-sounddeck-hdr')});
  on(host,'pointerdown',()=>{dragHost=true});
  function finishDrag(){
    const manual=dragHost;
    dragHost=scrubbing=false;
    if(dragPanel||manual&&(compact||docked()))makeRoom(manual);
    dragPanel=false;
    if(shown){side();paint()}
  }
  on(win,'pointerup',finishDrag);
  on(win,'pointercancel',finishDrag);
  on(hit,'keydown',e=>{
    if(!compact||e.altKey||e.metaKey||e.ctrlKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    host.__sounddeckDock(e.key==='ArrowLeft'?'left':'right');q('.amr-bookmark').focus({preventScroll:true});
  });
  on(range,'pointerdown',()=>{scrubbing=true});
  on(range,'input',()=>{seekRatio(+range.value/10000);paint()});
  on(mini,'click',e=>{
    e.stopPropagation();
    if(dragged()&&e.detail)return;
    const hot=e.target.closest('button');
    if(hot?.classList.contains('amr-expand'))open();
    if(hot===hit)togglePlayPause();
    if(hot?.classList.contains('amr-dock'))host.__sounddeckDock(host.getBoundingClientRect().left+host.clientWidth/2>win.innerWidth/2?'right':'left');
    if(hot?.classList.contains('amr-bookmark')){
      host.__sounddeckDock(null);
      if(!e.detail)hit.focus({preventScroll:true});
    }
  });
  const resize=()=>{if(attached){sync();placeAfterResize()}};
  on(win,'resize',resize);
  on(win,'orientationchange',resize);
  if(win.visualViewport)on(win.visualViewport,'resize',resize);
  on(audioEl,'timeupdate',()=>{if(shown&&!moving)paint()});
  for(const k of ['seeking','emptied','loadstart'])on(audioEl,k,()=>press.clear());
  const observe=new MutationObserver(sync);
  observe.observe(host,{attributes:true,attributeFilter:['class','data-theme','data-dock-side']});
  const geometry=new ResizeObserver(()=>{if(attached&&(shown||paired))placeAfterResize()});
  geometry.observe(host);geometry.observe(panel);
  return {sync,box:()=>host.getBoundingClientRect(),dispose(){
    attached=shown=moving=live=false;geometry.disconnect();observe.disconnect();fold.clean();
    panel.removeAttribute('data-amr-companion');host.removeAttribute('data-amr-compact');
    win.cancelAnimationFrame(raf);win.cancelAnimationFrame(place);press.clear();host.removeAttribute('data-amr-away');host.removeAttribute('data-amr-pair');mini.remove()
  }};
}
