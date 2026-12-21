export const phoneShell="<div class=\"st-music-sounddeck-fw-shell pp4-mini\" id=\"st-music-sounddeck-fw-pp4\">\n  <div class=\"ppw-scene\" id=\"st-music-sounddeck-ppw-scene\">\n    <div class=\"ppw-phone-rig\">\n      <div class=\"ppw-phone-halo\" aria-hidden=\"true\"></div>\n      <div class=\"ppw-phone-card\" title=\"点击展开 / 收起播放器主面板\">\n        <div class=\"ppw-phone-depth\" aria-hidden=\"true\"></div>\n        <span class=\"ppw-hw-btn v1\" aria-hidden=\"true\"></span>\n        <span class=\"ppw-hw-btn v2\" aria-hidden=\"true\"></span>\n        <span class=\"ppw-hw-btn pw\" aria-hidden=\"true\"></span>\n        <div class=\"ppw-phone-screen\">\n          <img class=\"ppw-tiktok-img\"  alt=\"重音テト TikTok 弹唱卡片\" draggable=\"false\" />\n          <div class=\"ppw-notch\" aria-hidden=\"true\"></div>\n          <div class=\"ppw-live-pill\" aria-hidden=\"true\"><span class=\"ppw-live-dot\"></span><span>17.2k</span></div>\n          <div class=\"ppw-hearts\" aria-hidden=\"true\">\n            <span class=\"ppw-fheart\">&#9829;</span>\n            <span class=\"ppw-fheart\">&#9829;</span>\n            <span class=\"ppw-fheart\">&#9829;</span>\n          </div>\n          <button type=\"button\" class=\"ppw-heart-btn pp4-act\" data-pp4-act=\"like\" title=\"点赞红心\" aria-label=\"点赞红心\">\n            <span class=\"ppw-heart-ring\"></span>\n          </button>\n          <div class=\"ppw-tt-disc\" aria-hidden=\"true\"></div>\n          <div class=\"ppw-tt-prog\" aria-hidden=\"true\"><div class=\"ppw-tt-prog-fill\"></div></div>\n          <div class=\"ppw-glare\" aria-hidden=\"true\"></div>\n        </div>\n      </div>\n    </div>\n\n    <button type=\"button\" class=\"ppw-orb-switch pp4-act\" id=\"st-music-sounddeck-ppw-orb-sw\" data-pp4-act=\"orb-power\" role=\"switch\" aria-checked=\"false\" title=\"舞台灯光与热舞开关（仅控制水晶灯球与Teto舞蹈，不影响歌曲播放）\">\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M12 3v7\"/><path d=\"M6.8 6.8a7.5 7.5 0 1 0 10.4 0\"/></svg>\n    </button>\n\n    <canvas class=\"ppw-stage-cvs\" id=\"st-music-sounddeck-ppw-stage\" width=\"342\" height=\"356\" aria-hidden=\"true\"></canvas>\n\n    <div class=\"ppw-hud02-anchor\">\n      <div class=\"ppw-hud02\">\n        <div class=\"ppw-hud02-top\">\n          <div class=\"ppw-hud02-meta\" title=\"点击展开 / 收起主界面\">\n            <div class=\"ppw-hud02-title\" id=\"st-music-sounddeck-ppw-title\">プアプア</div>\n            <div class=\"ppw-hud02-artist\" id=\"st-music-sounddeck-ppw-sub\">東京真中 feat. 重音テト</div>\n          </div>\n          <button type=\"button\" class=\"ppw-hud02-btn st-music-sounddeck-pill-play\" title=\"播放 / 暂停\" aria-label=\"播放 / 暂停\"></button>\n        </div>\n        <div class=\"ppw-hud02-foot\">\n          <div class=\"ppw-hud02-prog pp4-act\" data-pp4-act=\"seek\" title=\"点击跳转播放进度\">\n            <div class=\"ppw-hud02-track\"><div class=\"ppw-hud02-fill\"></div></div>\n          </div>\n          <span class=\"ppw-hud02-time\" id=\"st-music-sounddeck-ppw-clock\">00:00</span>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>";
import {captionPages} from '../reading.js';
const asset = name => new URL(name, import.meta.url).href;
export const poorPoorEntry = {
  no:'10',id:'poorpoor',en:'TOKYO MANAKA × TETO', name:'プアプア · 紅藍画報',
  sub:'LIVE STAGE // 聚光T台热舞 × 红蓝拼贴画报',cat:'pop',c1:'#5c9bff',c2:'#d9264b',
  cover:asset('cover.webp'),bg:asset('poster.webp'),bgPos:'center 50%',hasVideoBg:true
};
export function mountPoorPoor({panel,toggleBtn,artBox,lyricScroll,skinOverlay,edBg,signal,formatTime,getEffectiveDuration,seekRatio,restore}) {
  const hostDoc=panel.ownerDocument;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const link=hostDoc.createElement('link');
  link.rel='stylesheet';
  link.href=asset('skin.css?v=2');
  link.addEventListener('load',()=>{if(active()) restore();},{signal});
  hostDoc.head.append(link);
  const brandEl = panel.querySelector('.st-music-sounddeck-brand');
  if (brandEl) {
    brandEl.insertAdjacentHTML(
      'afterbegin',
      '<span class="pp-only pp-pwr-emblem" aria-hidden="true">' +
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round">' +
      '<path d="M12 3v7" stroke="#FF5478"/><path d="M6.8 6.8a7.5 7.5 0 1 0 10.4 0"/></svg></span>'
    );
  }
  panel.querySelectorAll('.st-music-sounddeck-tab[data-tab]').forEach((tabBtn, idx) => {
    tabBtn.insertAdjacentHTML('afterbegin', '<span class="pp-only pp-tab-no">0' + (idx + 1) + '</span>');
  });

  const artStageEl = panel.querySelector('.st-music-sounddeck-art-stage');
  if (artStageEl) {
    artStageEl.insertAdjacentHTML(
      'beforebegin',
      '<div class="pp-only pp-reality-kicker"><span><i></i>REALITY SIDE // 现实端播控</span><em id="st-music-sounddeck-pp-seg-pill">TIME-SYNC</em></div>'
    );
  }
  if (artBox) {
    artBox.insertAdjacentHTML('beforebegin', '<div class="pp-only pp-obi-strip" aria-hidden="true">POOR POOR // 10</div>');
  }

  const ppSegPill = hostDoc.getElementById('st-music-sounddeck-pp-seg-pill');

  // Inject 03 Street Zine Full-Bleed Artwork + Chromatic Ghost Layers into lyricStage
  const lyricStage = lyricScroll.parentElement;
  lyricStage.insertAdjacentHTML(
    'afterbegin',
    '<div class="pp-only pp-zine-art-host" aria-hidden="true">' +
      '<div class="pp-zine-mover">' +
        '<img class="pp-zine-img" alt="" draggable="false" />' +
        '<img class="pp-zine-chroma cyan" alt="" draggable="false" />' +
        '<img class="pp-zine-chroma crimson" alt="" draggable="false" />' +
      '</div>' +
    '</div>' +
    '<div class="pp-only pp-zine-scrim" aria-hidden="true"></div>'
  );
  const root=toggleBtn.querySelector('.pp4-mini');
  const scene=root.querySelector('.ppw-scene');
  const canvas=root.querySelector('canvas');
  const orb=root.querySelector('.ppw-orb-switch');
  const clock=root.querySelector('.ppw-hud02-time');
  const sub=root.querySelector('.ppw-hud02-artist');
  const showSub=captionPages(sub,signal);
  const phone=root.querySelector('.ppw-tiktok-img');
  const titleEl=root.querySelector('.ppw-hud02-title');
  const video=hostDoc.createElement('video');
  video.className='sd-ed-vid';
  video.id='st-music-sounddeck-ed-vid';
  video.muted=video.defaultMuted=video.loop=video.playsInline=true;
  video.preload='none';
  video.setAttribute('aria-hidden','true');
  edBg.after(video);
  let stage=null, pending=false, disposed=false, power=false, previous=-1, lastState=null;
  const active=()=>!disposed && !signal.aborted && toggleBtn.dataset.theme==='poorpoor';
  const visible=()=>active() && !hostDoc.hidden && toggleBtn.isConnected && !toggleBtn.classList.contains('is-docked');
  const preview=()=>!disposed && !signal.aborted && !hostDoc.hidden && !reduced.matches &&
    skinOverlay.classList.contains('open') && skinOverlay.dataset.edTheme==='poorpoor';
  video.addEventListener('playing',()=>{if(preview()) video.classList.add('is-active');},{signal});
  video.addEventListener('error',()=>video.classList.remove('is-active'),{signal});
  function videoState() {
    if (preview()) {
      if (!video.hasAttribute('src')) {
        video.src=asset('preview.mp4');
        video.play().catch(()=>video.classList.remove('is-active'));
      }
    } else if (video.hasAttribute('src')) {
      video.classList.remove('is-active');
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
  }
  function setOrb(value) {
    power=value;
    orb.classList.toggle('is-on',power);
    orb.setAttribute('aria-checked',String(power));
  }
  function stageState() {
    if (!active()) {
      stage?.dispose();
      stage=null;
      previous=-1;
      lastState=null;
      setOrb(false);
      showSub(null,0,false,'東京真中 feat. 重音テト');
      titleEl.textContent='プアプア';
      clock.textContent='00:00';
      toggleBtn.style.removeProperty('--pp4-done');
      lyricStage.classList.remove('is-pp-breaching');
      return;
    }
    if (!phone.hasAttribute('src')) {
      phone.src=asset('phone.webp');
      for(const image of lyricStage.querySelectorAll('.pp-zine-art-host img')) image.src=asset('zine.webp');
    }
    if (visible() && !stage && !pending) {
      pending=true;
      import('./stage.js?v=2').then(({createStage})=>{
        if (!visible()) return;
        stage=createStage(canvas,reason=>{
          if (reason==='dance') {setOrb(false);stage?.update(visible(),false,reduced.matches);}
          console.warn('[SoundDeck] PoorPoor missing artwork:',reason);
        });
        stage.update(true,power,reduced.matches);
      }).catch(e=>console.warn('[SoundDeck] PoorPoor preview unavailable',e)).finally(()=>{pending=false;});
    } else stage?.update(visible(),power,reduced.matches);
  }
  function refresh() {videoState();stageState();}
  const obs=new MutationObserver(refresh);
  obs.observe(toggleBtn,{attributes:true,attributeFilter:['data-theme','class']});
  obs.observe(skinOverlay,{attributes:true,attributeFilter:['data-ed-theme','class']});
  hostDoc.addEventListener('visibilitychange',refresh,{signal});
  reduced.addEventListener('change',refresh,{signal});
  function parallax(el,paint) {
    el.addEventListener('pointermove',e=>{
      if (!active() || reduced.matches || e.pointerType==='touch') return;
      const r=el.getBoundingClientRect();
      if (r.width && r.height) paint((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5);
    },{signal});
    el.addEventListener('pointerleave',()=>{ if (active()) paint(0,0); },{signal});
  }
  parallax(root,(x,y)=>{scene.style.transform=x||y?'perspective(1050px) rotateY('+x*8+'deg) rotateX('+(-y*5)+'deg)':'';});
  parallax(lyricStage,(x,y)=>{
    lyricStage.style.setProperty('--pp-pan-x',x*7+'px');
    lyricStage.style.setProperty('--pp-pan-y',y*7+'px');
  });
  function sync(s) {
    const {playing,cur,dur,pct,loaded,title,line,index,total}=s;
    lastState=s;
    const name=loaded && title ? title : 'プアプア';
    if(titleEl.textContent!==name)titleEl.textContent=name;
    showSub(line,cur,playing,playing?'♪ 再生中':power?'STAGE ON · 灯光与舞蹈已开启':'東京真中 feat. 重音テト');
    ppSegPill.textContent=index<0?'TIME-SYNC':'SEG '+String(index+1).padStart(2,'0')+'/'+String(total).padStart(2,'0');
    if (dur>0 || !power) {
      toggleBtn.style.setProperty('--pp4-done',pct+'%');
      clock.textContent=formatTime(cur);
    }
    if (previous>=0 && index!==previous && index>=0 && playing && !reduced.matches && panel.classList.contains('open')) {
      lyricStage.classList.remove('is-pp-breaching');
      void lyricStage.offsetWidth;
      lyricStage.classList.add('is-pp-breaching');
    }
    previous=index;
  }
  function action(el,x) {
    if (!active()) return;
    switch(el.dataset.pp4Act) {
      case 'like':
        el.setAttribute('aria-pressed',String(el.classList.toggle('liked')));
        break;
      case 'orb-power':
        setOrb(!power);
        stageState();
        if (lastState) sync(lastState);
        break;
      case 'seek': {
        const rect=el.getBoundingClientRect();
        const fraction=Math.min(1,Math.max(0,(x-rect.left)/rect.width));
        if (getEffectiveDuration()>0) seekRatio(fraction);
        else if (stage) {
          clock.textContent=formatTime(stage.seek(fraction));
          toggleBtn.style.setProperty('--pp4-done',fraction*100+'%');
        }
        break;
      }
    }
  }
  function dispose() {
    if(disposed) return;
    disposed=true;
    obs.disconnect();
    refresh();
    video.remove();
    link.remove();
  }
  signal.addEventListener('abort',dispose,{once:true});
  refresh();
  return {sync,action,dispose};
}
