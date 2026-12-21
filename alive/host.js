import {chapter, liveEnergy} from './director.js';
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
  toolbar.innerHTML='<output>等待导入音频</output><button type="button" title="仅发送节奏摘要与规范化歌词行到副 API">AI 编导</button><button type="button">流动</button><button type="button">纸页</button>';
  const [direct,motion,toggle]=toolbar.querySelectorAll('button');
  const host=wrap.firstElementChild;
  const plateTitle=wrap.querySelector('.al-plate b'),plateSub=wrap.querySelector('.al-plate span');
  const brandEl=panel.querySelector('.st-music-sounddeck-brand');
  const brandIcon=document.createElement('span');brandIcon.className='al-only al-brand-icon';brandIcon.setAttribute('aria-hidden','true');
  if(brandEl)brandEl.prepend(brandIcon);
  slot.append(wrap,toolbar);
  const mini=document.createElement('div');mini.className='al-small';
  mini.innerHTML='<div class="al-bank"></div><button class="st-music-sounddeck-pill-play al-drag-ok" type="button" aria-label="播放或暂停 · 拖动移位"></button><div class="al-spark-btn" role="button" tabindex="0" data-al-spark aria-pressed="false" title="点击切换浮窗微风互动">✦</div><span class="st-music-sounddeck-fw-title">存活千年</span>';
  toggleBtn.append(mini);
  const bank=mini.firstElementChild;
  const overlay=panel.querySelector('[id$="-skin-overlay"]')||document.getElementById('st-music-sounddeck-skin-overlay');
  const bg=document.getElementById('st-music-sounddeck-ed-bg');
  const css=document.createElement('link');
  css.href=new URL('native.css',import.meta.url).href;css.rel='stylesheet';document.head.append(css);
  const sparkBtn=mini.querySelector('[data-al-spark]');
  let scene,small,loading,score,summary,directed=false,revision=0,raf=0,last=0,stopped=false,paper=false,dead=false,stageOn=false,miniOn=false,miniLive=false,miniClock=0,switched=false;
  let smoothE=.48,activePalette='lilac',paletteHoldUntil=0,lastCueIdx=-1,lastPlateKey='';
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
  function fit(){
    const on=state.config.theme==='alive1000'&&!document.hidden&&!overlay?.classList.contains('open');
    stageOn=Boolean(on&&panel.classList.contains('open')&&state.activeTab==='player'&&!paper);
    miniOn=Boolean(on&&!toggleBtn.classList.contains('is-docked'));
  }
  function toggleMiniSpark(){
    miniLive=!miniLive;
    mini.toggleAttribute('data-mini-live',miniLive);
    if(sparkBtn)sparkBtn.setAttribute('aria-pressed',String(miniLive));
    schedule();
  }
  if(sparkBtn){
    sparkBtn.addEventListener('click',e=>{e.stopPropagation();toggleMiniSpark()},{signal});
    sparkBtn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();toggleMiniSpark()}},{signal});
  }
  function draw(now){
    raf=0;if(dead||(!stageOn&&!miniOn))return;
    if((stageOn&&!scene)&&(miniOn&&!small))return;
    const time=getCurrentPlaybackSec(),full=state.config.mode==='full';
    const playing=!!(state.file&&!audioEl.paused&&!audioEl.ended);
    const moving=!reduce.matches&&!stopped;
    const dt=last?Math.max(0,Math.min(.05,(now-last)/1000)):0;last=now;
    const cue=!state.chatDetached&&score?chapter(score,time,full):null;
    if(cue&&!directed&&summary){
      // Smooth energy & enforce a 5s palette hold so beats never strobe white/black.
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
      cue.seg={...s,energy:rawE,palette:activePalette,wind:{...s.wind,strength:.08+.85*smoothE,streaks:smoothE>.36}};
    }
    if(miniOn&&miniLive&&!playing)miniClock+=dt;
    let settling=false;
    if(stageOn&&scene){
      settling=Boolean(scene.draw({cue,playing,moving,time,revision,bpm:score?.bpm||summary?.bpm,dt,
        songId:score?.songId||'idle',rms:summary?.rms,full}))||settling;
      const color=host.dataset.palette||'lilac';
      if(wrap.dataset.palette!==color)wrap.dataset.palette=color;
    }
    if(miniOn&&small){
      const miniCue=cue||(miniLive?{index:0,seed:'breeze',seg:{start_sec:0,end_sec:999,energy:.52,palette:'lilac',wind:{angleDeg:-18,strength:.62,streaks:true},lines:[]}}:null);
      const miniTime=playing?time:miniLive?time+miniClock:time;
      small.draw({cue:miniCue,playing,miniLive,moving,time:miniTime,revision,bpm:score?.bpm||summary?.bpm||120,dt,
        songId:score?.songId||'idle',rms:summary?.rms,full});
      mini.style.setProperty('--progress',(time/Math.max(.1,getEffectiveDuration())*360)+'deg');
    }
    if(moving&&(playing||settling||(miniOn&&miniLive)))schedule();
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
    if(!loading)loading=import('./scene.js').then(({mountScene})=>{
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
    dispose(){dead=true;mo.disconnect();cancelAnimationFrame(raf);scene?.dispose();small?.dispose();brandIcon.remove();mini.remove();wrap.remove();toolbar.remove();css.remove()}};
}
