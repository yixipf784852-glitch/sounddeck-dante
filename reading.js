// Shared by the native deck, R06 and M01. No media clocks or playback state here.
const SDReading = (() => {
  const tempos = {
    gentle:   {rise:.29, spacing:.31, depart:.54, trail:.26, wash:.34, stage:1.29, share:1},
    standard: {rise:.22, spacing:.24, depart:.42, trail:.21, wash:.23, stage:1.08, share:.89}
  };
  const pace = value => tempos[value==='standard'?'standard':'gentle'];
  const segments = new Map();
  function split(str,unit,lang='ja'){
    const key=lang+unit;
    if(!Intl.Segmenter)return unit==='grapheme'?Array.from(str):str.match(/[\p{Script=Latin}\p{N}]+|./gu)||[];
    if(!segments.has(key))segments.set(key,new Intl.Segmenter(lang,{granularity:unit}));
    return Array.from(segments.get(key).segment(str),s=>s.segment);
  }
  const join = a => a.map(g=>g.c).join('');
  // Keep the original grapheme indices for accents and pen anchors.
  function wrap(glyphs,limit,width){
    const rows=[];
    let paragraph=[];
    function flush(){
      const str=join(paragraph);
      if(!str.trim()){paragraph=[];return}
      const lang=/[\u3040-\u30ff]/u.test(str)?'ja':'zh';
      const tokens=split(str,'word',lang);
      let i=0, row=[], gap=[];
      const push=()=>{if(row.length)rows.push(row);row=[]};
      for(let j=0;j<tokens.length;j++){
        let word=tokens[j];
        if(/^\d+$/.test(word)&&/^[年月時日秒分]$/u.test(tokens[j+1]||''))word+=tokens[++j];
        while(/^[,.;:!?、。！？：，…」』）】]$/u.test(tokens[j+1]||''))word+=tokens[++j];
        let chars=[], len=0;
        while(i<paragraph.length&&len<word.length){
          const g=paragraph[i++];chars.push(g);len+=g.c.length;
        }
        if(!word.trim()){gap=chars;continue}
        const fits=a=>width(join(a))<=limit;
        if(row.length&&!fits([...row,...gap,...chars]))push();
        if(row.length)row.push(...gap);
        gap=[];
        // The only in-word fallback is a token wider than the whole bank.
        if(!fits(chars)){
          for(const g of chars){
            if(row.length&&!fits([...row,g]))push();
            row.push(g);
          }
        }else row.push(...chars);
      }
      push();paragraph=[];
    }
    for(const g of glyphs){
      if(/[\r\n]/.test(g.c))flush();
      else paragraph.push(g);
    }
    flush();
    return rows;
  }
  function glyphsOf(text){
    // Preserve the Japanese vowel mark inside words. Only sung tails become ink.
    const a=split(text,'grapheme').map((c,i)=>({c,i}));
    const tail=text.match(/[ー—～〜]+$/u)?.[0];
    if(tail && tail!==text && !(tail==='ー'&&/[ァ-ヺ]ー$/u.test(text)))a.length-=tail.length;
    return a;
  }
  function banks(glyphs,columns){
    const rows=wrap(glyphs,columns,s=>split(s,'grapheme').reduce((w,c)=>w+(/[ -~]/.test(c)?.63:1),0));
    return {rows,depth:2,pages:Math.max(1,Math.ceil(rows.length/2))};
  }
  // Lay concurrent voices out on one reading lane. Each deadline reserves
  // space for all intervening pages. Never advance a start or cross a gap.
  function timeline(seg,offset,layout,tempo){
    const list=[];
    for(const [idx,l] of seg.lines.entries()){
      const {rows,pages}=layout(l);
      if(rows.length)list.push({idx,l,pages});
    }
    const cues=[];
    let cursor=seg.start_sec;
    for(let i=0;i<list.length;i++){
      const {idx,l,pages}=list[i],next=list[i+1]?.l;
      const start=Math.max(cursor,l.start_sec);
      let stop=l.end_sec;
      if(next&&next.start_sec<stop){
        let count=pages, share=(stop-start)/pages;
        for(let j=i+1;j<list.length;j++){
          const other=list[j];
          count+=other.pages;
          share=Math.min(share,(other.l.end_sec-start)/count);
        }
        stop=Math.min(stop,Math.max(next.start_sec,start+share*pages*tempo.share));
      }
      const span=(stop-start)/pages;
      for(let page=0;page<pages;page++){
        const end=page===pages-1?stop:start+span*(page+1);
        cues.push({idx,l,page,pages,slot:(offset+cues.length)%4,start:start+page*span,end,span,
          hold:end,depart:Math.min(tempo.depart,span*.235),tempo});
      }
      cursor=stop;
    }
    return cues;
  }

  // Track the intrinsic, untransformed width, even inside a scaled preview.
  // Listen only to the title, never to rapidly changing lyrics or clock nodes.
  function title(el,signal,{host=el,track=null,still=()=>false,report=()=>{}}={}){
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const focusTarget=host.closest('button,a[href]')||host;
    const originalTab=focusTarget.getAttribute('tabindex');
    let anim=null, signature='',over=false,through=false;
    const resize=new ResizeObserver(refresh);
    const changes=new MutationObserver(refresh);
    const opts={signal};
    const pause=()=>{
      if(!anim)return;
      if(over||host.matches(':hover')||focusTarget.matches(':focus-within')||document.hidden)anim.pause();
      else if(anim.playState==='paused')anim.play();
    };
    function hover(e){
      if(!anim)return;
      const r=host.getBoundingClientRect();
      const inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
      if(over!==inside){over=inside;pause()}
    }
    function refresh(){
      if(signal.aborted)return;
      const value=el.textContent;
      if(!track||track.parentNode!==el){
        if(track)resize.unobserve(track);
        anim?.cancel();anim=null;signature='';
        track=document.createElement('span');
        track.textContent=value;el.replaceChildren(track);
        resize.observe(track);
      }
      track.classList.add('sd-read-track');
      if(host.title!==value)host.title=value;
      const css=getComputedStyle(el);
      const avail=el.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight);
      const distance=avail>0?Math.max(0,Math.ceil(track.offsetWidth-avail)):0;
      const motion=distance>0&&!media.matches&&!still();
      const key=JSON.stringify([value,distance,motion]);
      if(key===signature)return;
      signature=key;
      anim?.cancel();anim=null;over=false;
      report(distance);
      el.classList.toggle('sd-read-long',distance>0);
      el.classList.toggle('sd-read-move',motion);
      if(originalTab===null&&focusTarget.tabIndex<0&&distance>0)focusTarget.tabIndex=0;
      else if(originalTab===null&&!distance)focusTarget.removeAttribute('tabindex');
      if(!motion)return;
      if(!through&&getComputedStyle(host).pointerEvents==='none'){
        through=true;
        document.addEventListener('pointermove',hover,{signal,passive:true});
        document.addEventListener('pointerleave',()=>{over=false;pause()},opts);
      }
      const edge=Math.min(6,avail*.05),hold=1600;
      const travel=Math.max(1600,(distance+edge*2)/26*1000);
      const duration=2*(hold+travel), stop=hold/duration;
      const from='translateX('+edge+'px)',to='translateX('+(-distance-edge)+'px)';
      anim=track.animate([
        {offset:0,transform:from},{offset:stop,transform:from,easing:'ease-in-out'},
        {offset:.5,transform:to},{offset:.5+stop,transform:to,easing:'ease-in-out'},
        {offset:1,transform:from}
      ],{duration,iterations:Infinity});
      pause();
    }
    for(const event of ['pointerenter','pointerleave','focusin','focusout'])
      (event.startsWith('focus')?focusTarget:host).addEventListener(event,()=>queueMicrotask(pause),opts);
    media.addEventListener('change',refresh,opts);
    document.addEventListener('visibilitychange',pause,opts);
    changes.observe(el,{childList:true,subtree:true,characterData:true});
    resize.observe(el);
    if(track)resize.observe(track);
    signal.addEventListener('abort',()=>{changes.disconnect();resize.disconnect();anim?.cancel()},{once:true});
    refresh();
    return refresh;
  }
  return {pace,split,wrap,join,glyphsOf,banks,timeline,title};
})();

// Concatenated after src/reading.js by the local extension builder.
const setting='sounddeck-dante.readingPace';
let pacing='gentle';
export function readingSettings(storage,button,signal){
  pacing=storage.getItem(setting)==='standard'?'standard':'gentle';
  const row=document.createElement('label');
  row.id='sounddeck-dante-reading';
  row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px';
  row.textContent='SoundDeck · 歌词节奏';
  const select=document.createElement('select');
  select.style.cssText='width:auto;min-width:6em;margin:0';
  select.append(new Option('舒缓','gentle'),new Option('标准','standard'));
  select.value=pacing;
  select.addEventListener('change',()=>{
    pacing=select.value;
    storage.setItem(setting,pacing);
  },{signal});
  row.append(select);
  button.after(row);
  signal.addEventListener('abort',()=>row.remove(),{once:true});
}

export function captionPages(el,signal){
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const ctx=document.createElement('canvas').getContext('2d');
  let cached='',pages=[],last=null,anim=null;
  function measure(text){
    // Set the non-empty style before measurement. Content width is in CSS pixels,
    // not transformed pixels (both mobile skins can be scaled by the host).
    if(!el.textContent)el.textContent='\u200b';
    const style=getComputedStyle(el);
    const width=el.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)-2;
    if(width<8)return [];
    ctx.font=[style.fontStyle,style.fontWeight,style.fontSize,style.fontFamily].join(' ');
    const spacing=parseFloat(style.letterSpacing)||0;
    const raw=SDReading.split(text,'grapheme').map((c,i)=>({c,i}));
    const rows=SDReading.wrap(raw,width,s=>ctx.measureText(s).width+s.length*spacing);
    const list=[];
    for(let i=0;i<rows.length;i+=2)list.push(rows.slice(i,i+2).map(SDReading.join).join('\n'));
    return list;
  }
  function display(seg,cur,playing,fallback=''){
    last={seg,cur,playing,fallback};
    const text=seg?String(seg.lyrics||seg.label||'').trim():'';
    if(!text){
      cached='';pages=[];anim?.cancel();anim=null;
      if(el.textContent!==fallback)el.textContent=fallback;
      el.removeAttribute('title');
      return;
    }
    if(text!==cached||!pages.length){
      pages=measure(text);cached=text;
    }
    const span=(seg.end_sec-seg.start_sec)/Math.max(1,pages.length);
    const index=Math.min(pages.length-1,Math.max(0,Math.floor((cur-seg.start_sec)/span)));
    const page=pages[index]||'';
    if(el.textContent!==page){
      anim?.cancel();anim=null;
      el.textContent=page;
      el.title=page;
      if(playing&&page&&!media.matches&&span>.6){
        const fade=Math.min(SDReading.pace(pacing).wash,span*.16);
        anim=el.animate([{opacity:.28},{opacity:1}],{duration:fade*1000,easing:'ease-out'});
      }
    }
    if(!playing||media.matches)anim?.cancel();
  }
  let width=-1;
  function refresh(){
    cached='';
    if(last&&!signal.aborted)display(last.seg,last.cur,false,last.fallback);
  }
  const resize=new ResizeObserver(([entry])=>{
    if(width!==entry.contentRect.width){
      width=entry.contentRect.width;
      if(width)refresh();
    }
  });
  resize.observe(el);
  document.fonts?.addEventListener('loadingdone',refresh,{signal});
  media.addEventListener('change',refresh,{signal});
  signal.addEventListener('abort',()=>{resize.disconnect();anim?.cancel();last=null},{once:true});
  return display;
}

export function setupTitles(panel,toggleBtn,signal){
  const bind=el=>SDReading.title(el,signal);
  for(const el of panel.querySelectorAll('.st-music-sounddeck-song-title,#st-music-sounddeck-badge-wb'))bind(el);
  for(const el of toggleBtn.querySelectorAll('.st-music-sounddeck-fw-title,.ppw-hud02-title'))bind(el);
  // Native option menus stay native. Only their closed, overflowing labels are
  // mirrored. Focus, keyboard navigation, taps and the tooltip stay on the select.
  for(const select of panel.querySelectorAll('#st-music-sounddeck-wb,#st-music-sounddeck-wb-entry')){
    const box=document.createElement('div'),view=document.createElement('span');
    box.className='sd-read-select';
    view.setAttribute('aria-hidden','true');
    select.before(box);box.append(select,view);
    const refresh=SDReading.title(view,signal,{host:select,report:n=>box.classList.toggle('sd-mirror',n>0)});
    const sync=()=>{
      const next=select.selectedOptions[0]?.textContent||'';
      if(view.textContent!==next)view.textContent=next;
      refresh();
    };
    const changes=new MutationObserver(sync);
    changes.observe(select,{childList:true,subtree:true,characterData:true});
    // Programmatic value changes on chat reset and auto-match have no DOM event.
    changes.observe(panel.querySelector('#st-music-sounddeck-badge-wb'),{childList:true});
    select.addEventListener('change',sync,{signal});
    select.addEventListener('input',sync,{signal});
    signal.addEventListener('abort',()=>changes.disconnect(),{once:true});
    sync();
  }
  function dynamic(root,selector){
    const live=new Map();
    function sync(){
      for(const [el,life] of live)if(!root.contains(el)){life.abort();live.delete(el)}
      for(const el of root.querySelectorAll(selector)){
        if(live.has(el))continue;
        const life=new AbortController();
        live.set(el,life);SDReading.title(el,life.signal);
      }
    }
    const changes=new MutationObserver(sync);
    changes.observe(root,{childList:true});
    signal.addEventListener('abort',()=>{
      changes.disconnect();for(const life of live.values())life.abort();live.clear();
    },{once:true});
    sync();
  }
  dynamic(panel.querySelector('#st-music-sounddeck-lyric-scroll'),'[data-fm-title]');
  dynamic(panel.querySelector('#st-music-sounddeck-lib-grid'),'.st-music-sounddeck-lib-name');
}

export {SDReading}; export const readPace=()=>pacing;
