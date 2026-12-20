import {createThreadWeave} from './weave.js';

// The deck owns media and the playback cursor. This view previews the user's
// gesture locally, committing exactly once through the original seek action.
export function attachLetter(toggle, signal, seek, format) {
    const root=toggle.querySelector('.dn-letter');
    const find=s=>root.querySelector(s);
    const plate=find('.dn-plate'), progress=find('.dn-scrub'), thumb=find('.dn-butterfly');
    const fill=find('#sd09-played'), thread=find('#sd09-thread');
    const clock=find('.hs-clock'), lyric=find('.dn-caption'), title=find('.st-music-sounddeck-fw-title');
    const button=find('.hs-quick'), meter=find('.dn-bars');
    const left=find('#sd09-leftBeam'), right=find('#sd09-rightBeam');
    const showWeave=createThreadWeave(find('#sd09-waves'),signal);
    const bars=Array.from({length:9},(_,i)=>{
        const bar=document.createElement('i');
        bar.style.height=(19+26*Math.sin(2.2*i)**2)+'%';
        meter.append(bar);
        return bar;
    });
    fill.setAttribute('d',thread.getAttribute('d'));
    fill.setAttribute('pathLength','100');
    find('.dn-scrub path').setAttribute('d',thread.getAttribute('d'));
    const clamp=x=>Math.max(0,Math.min(1,x));
    let drag=null, dur=0, current=0, time=0, live=false, chorus=false;
    let eye=0, flash=0, start=-Infinity, lastRatio=-1, fixed=false;
    const write=(el,s)=>{if(el.textContent!==s)el.textContent=s};
    function paint(cursor) {
        const p=dur?clamp(cursor/dur):0;
        if(p!==lastRatio){
            // Invert x(t) of the quadratic string to keep the moth on the
            // exact pointer x even at the two ends, regardless of CSS zoom.
            const dx=284*p, t=2*dx/(348+Math.sqrt(348*348-256*dx));
            const y=74+40*t-37*t*t;
            thumb.style.left=(100*(14+dx)/312)+'%';
            thumb.style.top=(100*y/168)+'%';
            fill.setAttribute('stroke-dasharray',(p*100).toFixed(3)+' 101');
            lastRatio=p;
        }
        const text=dur?format(cursor)+' / '+format(dur):'STANDBY';
        write(clock,text);
        clock.classList.toggle('dn-long-clock',text.length>14);
        if(progress.getAttribute('aria-valuetext')!==text){
            progress.setAttribute('aria-valuetext',text);
            progress.setAttribute('aria-valuenow',String(Math.floor(cursor)));
        }
    }
    function cancel(){
        drag=null;root.removeAttribute('data-scrub');
        paint(current);
    }
    function update(cur,duration,playing,caption,strong,hasFile,ended) {
        if(drag && (duration!==dur || toggle.dataset.theme!=='haraguchi'))cancel();
        current=cur;dur=duration;live=playing;chorus=strong;
        progress.setAttribute('aria-valuemax',String(Math.ceil(dur)));
        progress.setAttribute('aria-disabled',String(!dur));
        progress.tabIndex=dur?0:-1;
        if(!drag)paint(cur);
        const label=String(caption||'').replace(/\s+/g,' ').trim();
        write(lyric,ended?'':label);
        lyric.title=lyric.textContent;
        button.setAttribute('aria-label',!hasFile?'选择本地音乐':playing?'暂停':'播放');
        if(title.dataset.value!==title.textContent){
            title.dataset.value=title.textContent;
            const size=Array.from(title.textContent).reduce((a,c)=>a+(/[ -~]/.test(c)?.57:1),0);
            title.classList.toggle('dn-long',size>7.1);
        }
    }
    function preview(e) {
        const box=plate.getBoundingClientRect();
        if(!box.width)return;
        drag.ratio=clamp(((e.clientX-box.left)/box.width*312-14)/284);
        paint(drag.ratio*dur);
    }
    progress.addEventListener('pointerdown',e=>{
        if(!dur||e.button!==0||!e.isPrimary||drag)return;
        e.stopPropagation();
        progress.setPointerCapture(e.pointerId);
        drag={id:e.pointerId,ratio:0};
        root.setAttribute('data-scrub','');preview(e);
    },{signal});
    progress.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId)preview(e)},{signal});
    progress.addEventListener('pointerup',e=>{
        if(drag?.id!==e.pointerId)return;
        preview(e);
        const ratio=drag.ratio;
        drag=null;root.removeAttribute('data-scrub');seek(ratio);
    },{signal});
    for(const event of ['lostpointercapture','pointercancel']){
        progress.addEventListener(event,e=>{if(e.pointerId===drag?.id)cancel()},{signal});
    }
    progress.addEventListener('click',e=>e.stopPropagation(),{signal});
    progress.addEventListener('keydown',e=>{
        if(e.key==='Escape'&&drag){cancel();return}
        const jump={ArrowLeft:-5,ArrowRight:5,ArrowDown:-5,ArrowUp:5,End:dur,Home:-dur}[e.key];
        if(!dur||typeof jump!=='number')return;
        e.preventDefault();e.stopPropagation();seek(clamp((current+jump)/dur));
    },{signal});
    function greet(){
        start=performance.now();
        root.toggleAttribute('data-wave');
    }
    function setMotion(on) {
        if(fixed===on)return;
        fixed=on;
        root.toggleAttribute('data-live',on);
        showWeave(on);
        if(!on){
            flash=0;eye=0;
            root.style.removeProperty('--dn-bloom');
            thumb.firstElementChild.style.transform='';
        }
    }
    function frame(dt,energy,pose,now,sourceTime) {
        time+=dt;
        if(!drag && live && Number.isFinite(sourceTime))paint(sourceTime);
        eye+=((drag?Math.max(-1,Math.min(1,(drag.ratio-.76)*3)):0)-eye)*(1-Math.exp(-dt/.135));
        pose.lookAt=eye;
        pose.ParamPalmGaze=Math.min(1,pose.ParamPalmGaze+.74*Math.abs(eye));
        const age=(now-start)*.001;
        const pet=age<0||age>.65?0:Math.sin(Math.PI*Math.min(1,age/.65))**2;
        pose.ParamAngleZ+=eye*.41+pet*1.26;
        pose.ParamSmile=Math.min(1,pose.ParamSmile+pet);
        pose.ParamEyeLOpen*=1-pet;pose.ParamEyeROpen*=1-pet;
        pose.ParamNod=pose.ParamNod*.92+pet*.22;

        const target=Math.max(pet,live&&chorus?1:0);
        flash+=(target-flash)*(1-Math.exp(-dt/(target>flash?.27:.14)));
        if(flash<.014)flash=0;
        root.style.setProperty('--dn-bloom',flash.toFixed(3));
        if(flash){
            const angle=(8*Math.sin(time*2.1)+6*energy).toFixed(1);
            left.setAttribute('transform','rotate('+angle+' -32 0)');
            right.setAttribute('transform','rotate('+(-angle)+' 32 0)');
        }
        thumb.firstElementChild.style.transform=live?'scaleX('+(.82+.18*Math.sin(time*14)).toFixed(2)+')':'';
        const kick=live?Math.min(1,pose.ParamNod+.44*energy):0;
        bars.forEach((el,i)=>el.style.transform='scaleY('+(1+kick*(.52+1.45*Math.sin(i*1.3+time*5)**2)).toFixed(2)+')');
    }
    return {root,update,greet,frame,setMotion};
}
