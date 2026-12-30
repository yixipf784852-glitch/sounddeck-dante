import {chapter,liveEnergy} from '../alive/director.js?v=10';
import {letterpress} from './letterpress.js';
import {SDReading} from '../reading.js';
import {libraryStage} from './folio.js?v=30';
import {camera} from './journey.js?v=20';
import {companion} from './mini.js?v=12';

const asset=id=>new URL('./art/'+id+'.webp'+(id==='rest'||id==='play'?'?v=30':''),import.meta.url).href;
export const amaraEntry={no:'13',id:'amara',cat:'indie',en:'ÅMARA',name:'大未来電脳',sub:'神谕司书  /  THE LAST ARCHIVE',
  c1:'#ee8039',c2:'#efe4cd',cover:asset('cover'),bg:asset('shelf'),bgPos:'50% 40%'};

const pages=[
  ['player','播放器','PLAYER','I','天球仪'],
  ['library','曲库','LIBRARY','II','藏书廊'],
  ['lore','世界书','WORLD BOOK','III','双页圣典'],
  ['settings','副 API','CONNECTION','IV','朱镜']
];
const scenes={opening:'threshold',menu:'menu',library:'stacks',lore:'atlas',settings:'mirror'};
const flower=`<svg class="amr-seal" viewBox="-24 -24 48 48" fill="currentColor" aria-hidden="true">${Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+')" d="M0-5Q-5-10 0-'+(i%2?19:23)+'Q5-10 0-5"/>').join('')}<circle r="3.4"/></svg>`;
const paths={skin:'M12 2 2 8l10 6 10-6zM2 12l10 6 10-6M2 16l10 6 10-6',close:'M5 5l14 14M5 19 19 5',motion:'M2 12h4l3-8 5 16 3-8h5',
  arrow:'M3 12h17m-6-6 6 6-6 6',back:'M21 12H4m6-6-6 6 6 6',add:'M4 12h16M12 4v16',
  volume:'M3 9v6h4l6 5V4L7 9zM16 8q4 4 0 8M19 5q7 7 0 14',more:'M2 7h5m4 0h11M2 17h11m4 0h5M7 4v6h4V4zM13 14v6h4v-6z',
  book:'M12 6Q6 3 2 5v14q5-2 10 0 5-2 10 0V5q-5-2-10 1v13',play:'M7 4 20 12 7 20Z',pause:'M6 4H10V20H6ZM14 4H18V20H14Z',
  skip:'M5 3v5h5M5 8a9 9 0 1 1-1 8',small:'M5 12h14'};
const icon=id=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(['play','pause'].includes(id)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.55"><path d="'+paths[id]+'"/></svg>';
const btn=(cmd,label,content=label)=>'<button type="button" data-amr="'+cmd+'" title="'+label+'" aria-label="'+label+'">'+content+'</button>';
const mark=(id,label)=>btn(id,label,icon(id));
const markup=`
  <div class="amr-scene"><div class="amr-plate"><img alt="" draggable="false"><canvas hidden></canvas></div></div>
  <div class="amr-ink">
    <div class="amr-index">${btn('menu','主菜单',icon('back')+'目录')}<span></span></div>
    <div class="amr-tools">${mark('motion','切换动态')+mark('skin','换肤')+mark('close','收起')}</div>
    <div class="amr-opening">
      ${btn('enter','进入主菜单',flower+'<strong>大未来電脳</strong><small>THE LAST ARCHIVE</small><span>开 卷  '+icon('arrow')+'</span>')}
    </div>
    <div class="amr-menu">
      <div class="amr-edition">${flower} SOUNDDECK <i></i> XIII</div>
      <strong>大未来電脳</strong><small>THE　LAST　ARCHIVE</small>
      <nav aria-label="主菜单">${pages.map(([id,name,en,rom])=>btn(id,name,'<i>'+rom+'</i><b>'+name+'</b><small>'+en+'</small>'+icon('arrow'))).join('')}</nav>
      ${btn('intro','重看开场',icon('book')+'序章')}
    </div>
    <div class="amr-player">
      <div class="amr-track"><div class="amr-kicker">${flower}<span></span><i></i>Ⅰ</div>
        <div class="amr-title">${btn('art','更换封面','')+btn('title','修改曲名','<span></span>')}</div>
      </div>
      <div class="amr-verse"><small></small><div></div></div>
      <div class="amr-transport">
        <div class="amr-time"><time>00:00</time><span>${flower}</span><time>00:00</time></div>
        <input type="range" min="0" max="10000" step="1" value="0" aria-label="播放进度" class="amr-seek">
        <div class="amr-controls">
          ${btn('volume','音量',icon('volume'))+btn('back10','后退 10 秒',icon('skip')+'<span>10</span>')+btn('play','播放',icon('play')+icon('pause'))+btn('fwd10','前进 10 秒',icon('skip')+'<span>10</span>')+mark('more','解析和发送设置')}
        </div>
        <div class="amr-volume" hidden><input type="range" min="0" max="100" step="1" aria-label="音量"><output></output></div>
        <div class="amr-links">${btn('pick-btn','导入音频',icon('add')+'导入音频')+btn('paper','歌词纸页',icon('book')+'<span>歌词纸页</span>')}</div>
      </div>
    </div>
    <div class="amr-chapter">${flower}<div><small></small><strong></strong></div></div>
  </div>`;
export function mountStage({panel,toggleBtn,openPanel,toggleDrag,signal,state,audioEl,getCurrentPlaybackSec:getTime,getEffectiveDuration:duration,seekRatio,formatTime,switchTab,togglePlayPause,skinBtn,skinOverlay,closeBtn,songNameEl,setVolumeRatio}){
  const doc=panel.ownerDocument,el=name=>doc.getElementById('st-music-sounddeck-'+name);
  const libToolbar=panel.querySelector('.st-music-sounddeck-lib-toolbar'),libGrid=el('lib-grid'),libPager=el('lib-pager');
  const css=doc.createElement('link');css.rel='stylesheet';css.href=new URL('skin.css?v=15',import.meta.url).href;doc.head.append(css);
  const stage=doc.createElement('div');stage.className='amr';stage.innerHTML=markup;stage.hidden=true;panel.prepend(stage);
  const tools=doc.createElement('div');tools.className='amr-extra';tools.hidden=true;
  tools.innerHTML=btn('direct','AI 编导')+btn('cover-pick','换封面')+'<output></output>'+btn('dismiss','收起设置',icon('close'));
  panel.querySelector('.st-music-sounddeck-action-bar').prepend(tools);
  const direct=tools.firstElementChild;
  direct.title='按歌词和本地节奏摘要编排主舞台与日蚀浮窗';
  const one=q=>stage.querySelector(q),button=k=>one('[data-amr="'+k+'"]'),
    actor=libraryStage(one('.amr-scene'),asset,signal),seek=one('.amr-seek'),vol=one('.amr-volume input'),volume=one('.amr-volume');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const stacked=doc.defaultView.matchMedia('(max-width:539px), (max-width:767px) and (min-height:531px)');
  const lyricsVisible=()=>!panel.dataset.amrTray||(panel.dataset.amrTray==='more'&&!stacked.matches);
  const isOn=()=>state.config.theme==='amara';
  let score=null,summary=null,dead=false,was=false,page='',scene='',auto=true,still=false,openingTimer,prevTab,lock=false,raf=0,previous=0;
  const enabled=()=>!still&&!motion.matches;
  const play=()=>!!(state.file&&audioEl.src&&!audioEl.paused&&!audioEl.ended);
  const visible=()=>isOn()&&panel.classList.contains('open')&&!doc.hidden&&!skinOverlay.classList.contains('open')&&panel.isConnected;
  const titleEl=button('title').firstElementChild;
  const press=letterpress(one('.amr-verse'),one('.amr-verse div'),false);
  const refreshTitle=SDReading.title(titleEl,signal,{still:()=>!enabled()||!visible()||page!=='player'});
  const text=(e,v)=>{if(e.textContent!==v)e.textContent=v};
  const room=()=>state.activeTab||'player';
  const on=(obj,ev,fn)=>obj.addEventListener(ev,fn,{signal});
  let expanded=false,previousRect=null,lastScoreFile=null,lastTimeline=null;
  const nav=camera({panel,stage,actor,signal,enabled});
  const snapshot=()=>({
    score:lastScoreFile===state.file&&lastTimeline===state.timeline?score:null,
    summary:lastScoreFile===state.file?summary:null
  });
  const mini=companion({toggleBtn,panel,state,audioEl,formatTime,getCurrentPlaybackSec:getTime,
    getEffectiveDuration:duration,enabled,signal,seekRatio,togglePlayPause,skinOverlay,
    open:()=>panel.classList.contains('open')?closeBtn.click():openPanel(),
    placeTemporarily:toggleDrag.placeTemporarily,
    dragged:()=>toggleDrag.wasRecentlyDragged(),restore:()=>toggleDrag.restorePos(),
    playing:play,read:snapshot,songNameEl});
  function tray(name=''){
    panel.dataset.amrTray=panel.dataset.amrTray===name?'':name;
    tools.hidden=panel.dataset.amrTray!=='more';
    for(const k of ['paper','more'])button(k).setAttribute('aria-expanded',String(panel.dataset.amrTray===k));
    text(one('[data-amr=paper] span'),panel.dataset.amrTray==='paper'?'返回舞台':'歌词纸页');
    volume.hidden=true;button('volume').setAttribute('aria-expanded','false');
  }
  // Identity is sufficient. Don't retain a previous audio Blob in a dormant skin.
  const playerArt=()=>actor.transport(!state.file||state.chatDetached?null:audioEl.src,state.fileHash,play(),audioEl.ended,
    {visible:page==='player'&&visible(),motion:enabled()});
  function turn(next){
    if(dead||!isOn())return;
    clearTimeout(openingTimer);openingTimer=null;
    const show=()=>{
      if(dead||!isOn())return;
      page=next;panel.dataset.amr=page;tray();
      const tab=pages.find(p=>p[0]===next);
      if(tab){
        text(one('.amr-index span'),tab[3]+'  /  '+tab[4]);
        text(one('.amr-chapter small'),tab[3]+'     '+tab[2]);
        text(one('.amr-chapter strong'),tab[1]);
        if(next!==room()){prevTab=next;switchTab(next)}
      }
      lock=false;sync();
    };
    const id=next==='player'?playerArt():scenes[next];
    if(!visible()){show();return}
    auto=false;
    nav.turn(page,next,asset(id),show);
  }
  function paintPlayer(){
    const has=!!(state.file||state.timeline)&&!state.chatDetached,t=getTime()||0,d=duration()||0,live=play();
    stage.classList.toggle('amr-playing',live);
    const title=has?(songNameEl.textContent||state.timeline?.song_title||'未命名'):'等待来音';
    if(titleEl.textContent!==title){
      text(titleEl,title);button('title').title=has?title+' · 点击修改曲名':'导入音频';
      titleEl.classList.toggle('long',title.length>14);
    }
    const cover=has?el('cover').style.backgroundImage:'';
    if(cover!==button('art').style.backgroundImage)button('art').style.backgroundImage=cover;
    button('art').hidden=!cover;
    tools.querySelector('[data-amr=cover-pick]').hidden=!has;
    const current=snapshot();
    const seg=has&&current.score&&state.timeline&&!audioEl.seeking?chapter(current.score,t,state.config.mode==='full')?.seg:null;
    const currentLine=seg?.lines?.find(l=>t>=l.start_sec&&t<l.end_sec);
    const strength=live?(current.summary?.rms?.length?liveEnergy(current.summary,t):seg?.energy??.64):.16;
    actor.cue(strength,seg,currentLine,t);
    text(one('.amr-kicker span'),live?'NOW PLAYING':!has?'STANDBY':audioEl.ended?'FINALE':t?'PAUSED':'READY');
    text(one('.amr-verse small'),seg?.label|| (has?'ARCHIVE  /  XIII':'PROLOGUE'));
    const placeholder=has?(state.timeline?'·  ·  ·':'尚未载入歌词'):'导入音频，或从曲库选曲。';
    if(!lyricsVisible())press.clear();
    else press.show(seg,t,{motion:live&&enabled(),placeholder});
    text(one('time:first-child'),formatTime(t));text(one('time:last-child'),formatTime(d));
    seek.value=String(d>0?Math.min(10000,10000*t/d):0);seek.style.setProperty('--p',seek.value/100+'%');
    seek.disabled=!d;
    vol.value=String(Math.round(100*(audioEl.muted?0:audioEl.volume)));
    vol.style.setProperty('--p',vol.value+'%');text(one('.amr-volume output'),vol.value+'%');
    const label=live?'暂停':state.file?'播放':'导入音频';
    if(button('play').title!==label){button('play').title=label;button('play').setAttribute('aria-label',label)}
  }
  function updateScene(){
    const id=page==='player'?playerArt():scenes[page];
    if(!id)return;
    if(scene!==id){scene=id;stage.dataset.art=id}
    if(page==='player')paintPlayer();else press.clear();
    actor.show(id,visible()&&enabled());
    refreshTitle();
  }
  function clock(now){
    raf=0;
    if(dead||!visible()||page!=='player'||!play())return;
    if(now-previous>=(enabled()&&lyricsVisible()?30:84)){previous=now;paintPlayer()}
    raf=requestAnimationFrame(clock);
  }
  function reset(){
    press.clear();
    if(libGrid&&libPager&&libPager.parentElement===libToolbar)libGrid.after(libPager);
    clearTimeout(openingTimer);nav.finish(false);expanded=false;previousRect=null;cancelAnimationFrame(raf);raf=0;
    lock=false;was=false;actor.release();auto=true;openingTimer=null;page=scene='';tray();stage.hidden=true;
    for(const k of ['amr','amrStill','amrFx','amrTray'])delete panel.dataset[k];
  }
  function sync(){
    if(dead)return;
    if(isOn())playerArt();
    mini.sync();
    if(!isOn()){if(was)reset();return}
    was=true;
    if(libToolbar&&libPager&&libPager.parentElement!==libToolbar)libToolbar.append(libPager);
    const open=panel.classList.contains('open'),changed=expanded!==open;
    expanded=open;
    if(!enabled()||doc.hidden||skinOverlay.classList.contains('open'))nav.finish();
    if(!open&&changed){
      nav.finish(false);
      if(previousRect&&scene)nav.fly(previousRect,mini.box(),false,scene);
    }
    if(!visible()){
      press.clear();
      actor.stop();refreshTitle();cancelAnimationFrame(raf);raf=0;clearTimeout(openingTimer);openingTimer=null;
      if(!panel.classList.contains('open'))actor.release();
      return;
    }
    stage.hidden=false;
    const tab=room(),prevArtPage=panel.dataset.amr;
    if(!page){prevTab=tab;page=play()&&tab==='player'?'player':'opening';panel.dataset.amr=page;auto=true}
    if(prevTab!==tab&&!lock){prevTab=tab;page=tab;panel.dataset.amr=page;tray()}
    if(panel.dataset.amr!==prevArtPage)mini.sync();
    panel.dataset.amrStill=enabled()?'no':'yes';
    button('motion').title=motion.matches?'已跟随系统减弱动态':enabled()?'切换到静止':'开启动画';
    button('motion').setAttribute('aria-pressed',String(enabled()));
    if(page==='opening'&&auto&&!lock){
      if(!enabled()){clearTimeout(openingTimer);openingTimer=null}
      else if(!openingTimer)openingTimer=setTimeout(()=>turn('menu'),3900);
    }
    updateScene();
    previousRect=panel.getBoundingClientRect();
    if(changed&&scene&&page!=='opening')nav.fly(previousRect,mini.box(),true,scene);
    if(page==='player'&&play()&&!raf)raf=requestAnimationFrame(clock);
  }
  function interact(e){
    const b=e.target.closest('[data-amr]');if(!b||lock)return;
    const k=b.dataset.amr;
    if(k==='enter'||k==='menu')return turn('menu');
    if(k==='intro'){auto=false;turn('opening');return}
    if(pages.some(p=>p[0]===k))return turn(k);
    if(k==='skin')skinBtn.click();
    else if(k==='close'&&visible())closeBtn.click();
    else if(k==='motion'){still=!still;sync()}
    else if(k==='more'||k==='paper'){tray(k);sync()}
    else if(k==='volume'){volume.hidden=!volume.hidden;button(k).setAttribute('aria-expanded',String(!volume.hidden))}
    else if(k==='play')state.file?togglePlayPause():el('pick-btn').click();
    else if(k==='art')el('art-box').click();
    else if(k==='title')state.file||state.timeline?songNameEl.click():el('pick-btn').click();
    else if(['pick-btn','back10','fwd10'].includes(k))el(k).click();
  }
  on(stage,'click',interact);
  // Some touch hosts suppress the next synthetic click after edge docking.
  // Handle only a stationary single-finger tap, never a drag across the ×.
  const collapse=button('close');
  let tap=null;
  on(collapse,'touchstart',e=>{
    tap=toggleBtn.classList.contains('is-docked')&&e.touches.length===1&&!lock?e.touches[0]:null;
  });
  const near=t=>tap&&t&&tap.identifier===t.identifier&&Math.hypot(t.clientX-tap.clientX,t.clientY-tap.clientY)<10;
  on(collapse,'touchmove',e=>{if(e.touches.length!==1||!near(e.touches[0]))tap=null});
  on(collapse,'touchcancel',()=>{tap=null});
  collapse.addEventListener('touchend',e=>{
    const t=e.changedTouches[0],ok=near(t);
    tap=null;
    if(!ok||e.touches.length||lock||!visible()||!collapse.contains(doc.elementFromPoint(t.clientX,t.clientY)))return;
    if(e.cancelable)e.preventDefault();
    closeBtn.click();
  },{passive:false,signal});
  function followEntry(event){
    const entry=event.target.closest('.amr-menu nav button');
    if(entry&&enabled()&&page==='menu')actor.point(-.8,-.46+Array.from(entry.parentElement.children).indexOf(entry)*.4);
  }
  on(stage,'pointerover',followEntry);on(stage,'focusin',followEntry);
  // Observe only the existing connection outcome. Never read credentials or
  // initiate a request, and never celebrate an empty model list or a save.
  const status=el('conn-status');
  const response=new MutationObserver(()=>{
    if(page!=='settings'||!visible()||!enabled())return;
    const label=status.textContent;
    actor.connection(/^正在连接中转/.test(label)?'pending':
      /^连接成功：拉取到 [1-9]\d* 个模型/.test(label)?'success':'idle');
  });
  if(status)response.observe(status,{childList:true,characterData:true,subtree:true});
  on(panel,'pointerdown',event=>{
    if(enabled()&&visible()&&['library','lore','settings'].includes(page)&&
      event.target.closest('button,input,select,summary,textarea'))actor.poke();
  });
  on(tools.querySelector('[data-amr=cover-pick]'),'click',()=>el('art-box').click());
  on(tools.lastElementChild,'click',()=>{tray();sync()});
  on(seek,'input',()=>{seekRatio(+seek.value/10000);paintPlayer()});
  on(vol,'input',()=>{setVolumeRatio(+vol.value/100);paintPlayer()});
  for(const k of ['play','pause','ended','loadedmetadata','seeking','seeked','volumechange'])on(audioEl,k,sync);
  on(doc,'visibilitychange',sync);on(motion,'change',sync);
  on(panel,'keydown',e=>{
    if(!visible()||e.target.closest('input,textarea,select,button,[contenteditable]'))return;
    if(e.key==='Enter'&&page==='opening'){e.preventDefault();turn('menu')}
  });
  const bounds=()=>{if(expanded&&isOn()&&panel.clientWidth)previousRect=panel.getBoundingClientRect()};
  on(doc.defaultView,'pointerup',bounds);
  on(doc.defaultView,'resize',()=>{nav.finish();bounds();if(visible()&&page==='player')paintPlayer()});
  const observer=new MutationObserver(sync);
  for(const node of [panel,skinOverlay])observer.observe(node,{attributes:true,attributeFilter:['class','data-theme']});
  observer.observe(songNameEl,{childList:true});
  observer.observe(el('cover'),{attributes:true,attributeFilter:['style']});
  const dispose=()=>{if(dead)return;dead=true;observer.disconnect();response.disconnect();reset();mini.dispose();stage.remove();tools.remove();css.remove()};
  on(signal,'abort',dispose);
  return {direct,sync,dispose,report(t){text(tools.querySelector('output'),t)},sheet(s,r){score=s;summary=r;lastScoreFile=state.file;lastTimeline=state.timeline;sync()}};
}
