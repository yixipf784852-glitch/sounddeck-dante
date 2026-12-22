import {chapter, liveEnergy} from './director.js';
import {mountAtmosphere} from './stage-art.js';
const gallery=name=>new URL('alive1000_gallery_'+name+'.webp',import.meta.url).href;
const still=gallery('banner_2x1'),animated=gallery('banner_anim');
export const aliveEntry={id:'alive1000',no:'11',cat:'indie',en:'ALIVE 1000',name:'1000年生きてる',sub:'いよわ  /  足立レイ  ·  存活千年',c1:'#ffce66',c2:'#9286fa',bg:still,cover:still};
export const galleryArt=(reduced=false)=>[...(!reduced?[animated]:[]),still].map(url=>'url("'+url+'")').join(',');
export function mountStage({panel,toggleBtn,lyricScroll,audioEl,signal,state,getCurrentPlaybackSec,getEffectiveDuration}){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  panel.style.setProperty('--al-photo','url("'+still+'")');
  panel.style.setProperty('--al-badge','url("'+gallery('badge_rgba')+'")');
  const slot=lyricScroll.parentElement;
  const wrap=document.createElement('div');wrap.className='al-main';
  wrap.innerHTML='<div class="al-canvas"></div><div class="al-plate"><b>1000年生きてる</b><span>足立レイ　／　いよわ</span></div>';
  const toolbar=document.createElement('div');toolbar.className='al-tools';
  toolbar.innerHTML='<output hidden aria-hidden="true"></output><button type="button" title="仅发送节奏摘要与规范化歌词行到副 API">AI 编导</button><button type="button">流动</button><button type="button">纸页</button>';
  const [direct,motion,toggle]=toolbar.querySelectorAll('button');
  const host=wrap.firstElementChild;
  const plateTitle=wrap.querySelector('.al-plate b'),plateSub=wrap.querySelector('.al-plate span');
  const brandEl=panel.querySelector('.st-music-sounddeck-brand');
  const brandIcon=document.createElement('span');brandIcon.className='al-only al-brand-icon';brandIcon.setAttribute('aria-hidden','true');
  if(brandEl)brandEl.prepend(brandIcon);
  slot.append(wrap,toolbar);
  const mini=document.createElement('div');mini.className='al-small';
  mini.innerHTML='<div class="al-bank"></div><canvas class="al-mini-cvs" width="280" height="280" aria-hidden="true"></canvas><button class="st-music-sounddeck-pill-play al-drag-ok" type="button" aria-label="播放或暂停 · 拖动移位"></button><div class="al-spark-btn" role="button" tabindex="0" data-al-spark aria-pressed="false" title="点击切换浮窗微风互动">✦</div><span class="st-music-sounddeck-fw-title">存活千年</span>';
  toggleBtn.append(mini);
  const bank=mini.firstElementChild;
  const overlay=panel.querySelector('[id$="-skin-overlay"]')||document.getElementById('st-music-sounddeck-skin-overlay');
  const bg=document.getElementById('st-music-sounddeck-ed-bg');
  const css=document.createElement('link');
  css.href=new URL('native.css?v=2',import.meta.url).href;css.rel='stylesheet';document.head.append(css);
  const sparkBtn=mini.querySelector('[data-al-spark]');
  const miniCvs=mini.querySelector('.al-mini-cvs');
  const miniBtn=mini.querySelector('button');
  let scene,small,miniRig,miniRigLoading,loading,score,summary,directed=false,revision=0,raf=0,last=0,stopped=false,paper=false,dead=false,stageOn=false,miniOn=false,miniLive=false,miniClock=0,switched=false;
  let smoothE=.48,activePalette='lilac',committedPalette='lilac',paletteHoldUntil=0,lastCueIdx=-1,lastPlateKey='';
  let ptrX=0,ptrY=0,ptrOn=false,stagePtrX=0,stagePtrY=0;
  const atmos=mountAtmosphere(wrap,pal=>{
    committedPalette=pal||'lilac';
    if(wrap.dataset.palette!==committedPalette){wrap.dataset.palette=committedPalette;applyFullAttr()}
  });
  wrap._alInspect=()=>atmos.inspect();
  wrap._alPreview=o=>{atmos.setPreview(o);schedule()};
  panel.addEventListener('pointermove',e=>{
    if(!stageOn||dead)return;
    const r=panel.getBoundingClientRect();
    if(!r.width||!r.height)return;
    stagePtrX=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width)*2-1));
    stagePtrY=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height)*2-1));
  },{passive:true,signal});
  document.addEventListener('pointermove',e=>{
    if(!miniOn||dead||!miniBtn)return;
    const r=miniBtn.getBoundingClientRect();
    if(!r.width)return;
    const cx=r.left+r.width/2,cy=r.top+r.height/2;
    const dist=Math.hypot(e.clientX-cx,e.clientY-cy);
    if(dist<260){
      ptrOn=true;
      ptrX=Math.max(-1,Math.min(1,(e.clientX-cx)/180));
      ptrY=Math.max(-1,Math.min(1,(cy-e.clientY)/180));
    }else ptrOn=false;
  },{passive:true,signal});
  if(miniBtn)miniBtn.addEventListener('pointerdown',()=>{miniRig?.poke();schedule()},{passive:true,signal});
  function ensureMiniRig(){
    if(miniRig||miniRigLoading||dead||reduce.matches||!miniCvs)return;
    miniRigLoading=import('./rig.js').then(({SoundDeckRei})=>{
      if(dead||!SoundDeckRei?.mountMini)return;
      miniRig=SoundDeckRei.mountMini(miniCvs,new URL('mini.p2lrt',import.meta.url).href,()=>{
        if(!dead){mini.setAttribute('data-m01-ready','');schedule()}
      });
      schedule();
    }).catch(()=>{});
  }
  function updatePlate(){
    if(!plateTitle||!plateSub)return;
    const raw=String(state.timeline?.song_title||(state.currentFilename||'').replace(/\.[^.]+$/,'')||'').trim();
    const bpmVal=Math.round(score?.bpm||summary?.bpm||0);
    const key=raw+'|'+bpmVal+'|'+(state.timeline?.is_instrumental?'1':'0');
    if(key===lastPlateKey)return;
    lastPlateKey=key;
    if(!raw){
      plateTitle.textContent='1000年生きてる';
      plateSub.textContent='足立レイ　／　いよわ';
      return;
    }
    const split=raw.match(/^(.+?)\s+[-–—]\s+(.+)$/);
    if(split&&split[1].trim()&&split[2].trim()){
      plateTitle.textContent=split[2].trim();
      plateSub.textContent=split[1].trim();
    }else{
      plateTitle.textContent=raw;
      plateSub.textContent=state.timeline?.is_instrumental?'纯器乐演奏':bpmVal?`${bpmVal} BPM · ALIVE 1000`:'ALIVE 1000';
    }
  }
  function applyFullAttr(){
    if(stageOn&&state.config.theme==='alive1000')panel.dataset.alFull=wrap.dataset.palette||'lilac';
    else delete panel.dataset.alFull;
  }
  function fit(){
    const on=state.config.theme==='alive1000'&&!document.hidden&&!overlay?.classList.contains('open');
    stageOn=Boolean(on&&panel.classList.contains('open')&&state.activeTab==='player'&&!paper);
    miniOn=Boolean(on&&!toggleBtn.classList.contains('is-docked'));
    applyFullAttr();
  }
  function toggleMiniSpark(){
    miniLive=!miniLive;
    mini.toggleAttribute('data-mini-live',miniLive);
    if(sparkBtn)sparkBtn.setAttribute('aria-pressed',String(miniLive));
    miniRig?.poke();
    schedule();
  }
  if(sparkBtn){
    sparkBtn.addEventListener('click',e=>{e.stopPropagation();toggleMiniSpark()},{signal});
    sparkBtn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();toggleMiniSpark()}},{signal});
  }
  function draw(now){
    raf=0;if(dead||(!stageOn&&!miniOn))return;
    const time=getCurrentPlaybackSec(),full=state.config.mode==='full';
    const playing=!!(state.file&&!audioEl.paused&&!audioEl.ended);
    const moving=!reduce.matches&&!stopped;
    const dt=last?Math.max(0,Math.min(.05,(now-last)/1000)):0;last=now;
    const cue=!state.chatDetached&&score?chapter(score,time,full):null;
    if(cue&&!directed&&summary){
      const s=cue.seg,rawE=.7*liveEnergy(summary,time)+.3*s.energy;
      if(dt>0)smoothE+=(rawE-smoothE)*(1-Math.exp(-dt/1.8));
      const segChanged=cue.index!==lastCueIdx;
      lastCueIdx=cue.index;
      if(segChanged||now>=paletteHoldUntil){
        const nextPal=smoothE<(activePalette==='studio'?.30:.22)?'studio':smoothE>(activePalette==='black'?.70:.78)?'black':'lilac';
        if(nextPal!==activePalette){
          activePalette=nextPal;
          paletteHoldUntil=now+5000;
        }
      }
      const nextBeast=activePalette==='black'?'chimera':activePalette==='lilac'?'leviathan':'whale';
      cue.seg={...s,energy:rawE,palette:activePalette,beastMotif:activePalette!==s.palette?nextBeast:(s.beastMotif||nextBeast),wind:{...s.wind,strength:.08+.85*smoothE,streaks:smoothE>.36}};
    }
    if(miniOn&&miniLive&&!playing)miniClock+=dt;
    let settling=false;
    if(stageOn){
      const seg=cue?.seg;
      const hasActiveLyric=Boolean(seg?.lines?.some(l=>l.start_sec<=time&&l.end_sec>time));
      const hitLine=seg?.lines?.find(l=>l.delivery==='impact'&&Math.abs(time-(l.hitAt??l.start_sec+.24))<.09);
      const hitStamp=hitLine?`${cue.index}:${hitLine.start_sec}`:(playing&&seg?.impactAccent&&seg.impactAccent!=='none'&&Math.abs(time-seg.start_sec)<.14?`seg:${cue.index}`:'');
      atmos.update({
        now,
        palette:seg?.palette||'lilac',
        beastMotif:seg?.beastMotif,
        artEra:seg?.artEra||'surreal',
        bgBlurLevel:seg?.bgBlurLevel??(!hasActiveLyric?1.5:0),
        impactAccent:seg?.impactAccent||'none',
        transition:seg?.transition||'deckled_wipe',
        energy:seg?.energy??smoothE,
        windAngle:seg?.wind?.angleDeg??-20,
        windStrength:seg?.wind?.strength??.28,
        quietMode:!hasActiveLyric||(seg?.energy??.35)<.26,
        playing,
        moving,
        pointerX:stagePtrX,
        pointerY:stagePtrY,
        hitStamp,
      });
      if(scene){
        const syncedCue=cue?{...cue,seg:{...cue.seg,palette:committedPalette}}:null;
        settling=Boolean(scene.draw({cue:syncedCue,playing,moving,time,revision,bpm:score?.bpm||summary?.bpm,dt,
          songId:score?.songId||'idle',rms:summary?.rms,full}))||settling;
      }
    }
    if(miniOn){
      if(small){
        const miniCue=cue||(miniLive?{index:0,seed:'breeze',seg:{start_sec:0,end_sec:999,energy:.52,palette:'lilac',wind:{angleDeg:-18,strength:.62,streaks:true},lines:[]}}:null);
        const miniTime=playing?time:miniLive?time+miniClock:time;
        small.draw({cue:miniCue,playing,miniLive,moving,time:miniTime,revision,bpm:score?.bpm||summary?.bpm||120,dt,
          songId:score?.songId||'idle',rms:summary?.rms,full});
        mini.style.setProperty('--progress',(time/Math.max(.1,getEffectiveDuration())*360)+'deg');
      }
      if(miniRig){
        const hasLyric=Boolean(cue?.seg?.lines?.some(l=>l.start_sec<=time&&l.end_sec>time));
        const out=miniRig.frame({
          playing:playing||miniLive,
          singing:playing&&(hasLyric||!score),
          dt,
          energy:cue?.seg?.energy??(miniLive?.68:.24),
          wind:cue?.seg?.wind?.strength??(miniLive?.72:.28),
          reducedMotion:!moving,
          pointerActive:ptrOn,
          pointerX:ptrX,
          pointerY:ptrY,
        });
        if(out)mini.style.setProperty('--m01-float',moving?out.floatY.toFixed(2)+'px':'0px');
        if(miniRig.ready()&&!mini.hasAttribute('data-m01-ready'))mini.setAttribute('data-m01-ready','');
      }
    }
    if(moving&&(playing||settling||miniOn||stageOn))schedule();
  }
  function schedule(){if(!raf&&(stageOn||miniOn)&&!dead)raf=requestAnimationFrame(draw)}
  function sync(){
    if(dead)return;
    updatePlate();
    const wasStage=stageOn,wasMini=miniOn;fit();
    const ed=overlay?.classList.contains('open')&&overlay.dataset.edTheme==='alive1000';
    if(ed&&bg){const art=galleryArt(reduce.matches||document.hidden);if(art!==bg.style.backgroundImage)bg.style.backgroundImage=art}
    else if(switched&&bg&&overlay.dataset.edTheme==='alive1000')bg.style.backgroundImage=galleryArt(true);
    switched=ed;
    if(wasStage&&!stageOn)scene?.stop();
    if(wasMini&&!miniOn)small?.stop();
    if(stageOn!==wasStage||miniOn!==wasMini){
      cancelAnimationFrame(raf);raf=0;last=0;
    }
    if(!stageOn&&!miniOn)return;
    if(miniOn)ensureMiniRig();
    if(!loading)loading=import('./scene.js?v=2').then(({mountScene})=>{
      if(dead)return;
      scene=mountScene(host,false);small=mountScene(bank,true);schedule();
    }).catch(e=>{toolbar.querySelector('output').textContent='舞台加载失败，可切纸页';console.warn('SoundDeck stage',e)});
    schedule();
  }
  const mo=new MutationObserver(sync);
  for(const n of [panel,toggleBtn,overlay].filter(Boolean))mo.observe(n,{attributes:true,attributeFilter:['class','data-theme','data-ed-theme']});
  for(const n of [host,bank])n.addEventListener('ready',schedule,{signal});
  reduce.addEventListener('change',sync,{signal});
  document.addEventListener('visibilitychange',sync,{signal});
  toggle.onclick=()=>{paper=!paper;slot.classList.toggle('al-paper',paper);toggle.textContent=paper?'动字':'纸页';sync()};
  motion.onclick=()=>{stopped=!stopped;motion.textContent=stopped?'静止':'流动';sync()};
  sync();
  return {sync,direct,report:t=>toolbar.querySelector('output').textContent=t,
    sheet(s,r,ai=false){directed=ai;score=s;summary=r;revision++;smoothE=.48;activePalette='lilac';paletteHoldUntil=0;lastCueIdx=-1;updatePlate();schedule()},
    dispose(){dead=true;delete panel.dataset.alFull;mo.disconnect();cancelAnimationFrame(raf);atmos?.dispose();scene?.dispose();small?.dispose();miniRig?.dispose();brandIcon.remove();mini.remove();wrap.remove();toolbar.remove();css.remove()}};
}
