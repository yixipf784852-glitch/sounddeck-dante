// Both surfaces read exactly one unlocked chapter. No timers or lyric mutations.
import {SDReading,readPace} from '../reading.js';
import {typeset} from './typeset.js';
import {emphasisIndex} from '../alive/director.js?v=9';

const unit=x=>Math.min(1,Math.max(0,x));
const ease=x=>(x=unit(x),x*x*(3-2*x));
const charList=t=>SDReading.split(t,'grapheme');
function layout(l,choice){
  const glyphs=charList(l.text).map((c,i)=>({c,i}));
  const block=SDReading.banks(glyphs,8.5);
  if(choice.style==='title'&&glyphs.length===4&&glyphs.every(g=>/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u.test(g.c))){
    block.rows=[glyphs.slice(0,2),glyphs.slice(2)];
  }
  block.choice=choice;
  block.from=choice.emph?emphasisIndex(l.text,choice.emph):-1;
  block.to=block.from+charList(choice.emph).length;
  // Let a retraction and its answer share a screen on opposite baselines.
  if(choice.style==='rewrite'&&block.rows.length===1&&block.from===0&&block.to>0&&block.to<glyphs.length-1){
    const tail=glyphs.slice(block.to);
    if(!/^[,，、。!！?？]/u.test(tail[0].c))block.rows=[glyphs.slice(0,block.to),tail];
  }
  return block;
}

function schedule(segment,speed){
  const blocks=new Map();
  const cues=SDReading.timeline(segment,0,l=>{
    const plan=layout(l,typeset(segment,l,segment.lines.indexOf(l)));
    blocks.set(l,plan);
    return plan;
  },SDReading.pace(speed));
  for(const c of cues){
    const block=blocks.get(c.l);
    c.rows=block.rows.slice(c.page*2,c.page*2+2);
    c.style=block.choice.style;
    c.mark=i=>block.from>=0&&i>=block.from&&i<block.to;
    if((c.style==='accent'||c.style==='rewrite')&&!c.rows.some(row=>row.some(g=>c.mark(g.i))))c.style='plain';
  }
  return cues;
}

export function letterpress(host,box,mini){
  const doc=box.ownerDocument;
  let previous=null,cues=[],pace='',active=null,letters=[],tokens=[],bands=[],groups=[],pen,canvasWidth,canvasHeight,align;
  function reset(){
    if(active){box.replaceChildren();delete host.dataset.typeset}
    active=pen=null;letters=[];tokens=[];bands=[];groups=[];
  }
  function clear(){
    reset();previous=null;cues=[];
  }
  function node(parent,cls,value=''){
    const el=doc.createElement('span');el.className='amr-'+cls;el.textContent=value;
    parent.appendChild(el);return el;
  }
  function compose(c,w,h,right){
    reset();active=c;canvasWidth=w;canvasHeight=h;align=right;
    box.replaceChildren();host.dataset.typeset=c.style;
    const title=c.style==='title',echo=c.style==='echo',duet=c.rows.length>1;
    let weight=0;
    const typed=(parent,value,marker=false)=>{
      const el=node(parent,marker?'mark':'glyph',value);
      if(marker){el.setAttribute('aria-hidden','true');tokens.push(el)}
      const item={el,marker,value,at:weight};letters.push(item);
      weight+=marker?.78:/[！？。…、?!,，]/u.test(value)?1.55:/^\s$/u.test(value)?.36:1;
      return item;
    };
    const frame=node(box,'script');
    frame.style.alignItems=right?'flex-end':'flex-start';
    for(const [i,row] of c.rows.entries()){
      const band=node(frame,'row');bands.push(band);
      if(echo&&i===c.rows.length-1){
        band.classList.add('amr-echo');
        band.style.paddingBottom=duet?'1.35em':'1.98em';
      }
      if(!i&&(title||echo))typed(band,title?'#\u00a0':'>\u00a0',true);
      if(i)weight+=.56;
      for(let j=0;j<row.length;){
        if(!c.mark(row[j].i)||!['accent','rewrite'].includes(c.style)){
          typed(band,row[j++].c);continue;
        }
        const marker=c.style==='accent'?'**':'~~';
        typed(band,marker,true);
        const group=node(band,'focus');
        while(j<row.length&&c.mark(row[j].i))typed(group,row[j++].c);
        const token=typed(band,marker,true);groups.push({group,token});
      }
      const factor=title?i?.343:.29:echo?.177:c.style==='rewrite'&&i?.26:.188;
      const maxSize=mini?70:title?47:35;
      const gap=i&&duet?(title?.24:c.style==='rewrite'?.16:.08):0;
      let size=Math.min(maxSize,w*factor);
      band.style.fontSize=size+'px';
      const room=w*(1-gap)-5;
      size*=Math.min(1,room/Math.max(1,band.offsetWidth));
      band.style.fontSize=size+'px';
      band.style[right?'marginRight':'marginLeft']=(w*gap)+'px';
    }
    // Limit the entire block, not each line independently. Reserve space for the echo.
    const room=h*.93;
    const scale=Math.min(1,room/Math.max(1,frame.offsetHeight));
    if(scale<1)for(const band of bands)band.style.fontSize=parseFloat(band.style.fontSize)*scale+'px';
    const time=Math.min(c.span*.37,(.32+weight*.104)*c.tempo.stage,2.05);
    for(const o of letters)o.at=time*o.at/weight;
    for(const tok of tokens)tok.style.setProperty('--space',tok.offsetWidth+'px');
    pen=node(frame,'nib');pen.setAttribute('aria-hidden','true');
    c.finish=letters.at(-1).at+Math.min(.078,c.span*.035);
  }

  function show(seg,t,{motion=true,right=false,placeholder=''}={}){
    const tempo=readPace();
    if(previous!==seg||tempo!==pace){
      previous=seg;pace=tempo;cues=seg?schedule(seg,tempo):[];
    }
    const c=cues.find(c=>t>=c.start&&t<c.end);
    if(!c){
      reset();if(box.textContent!==placeholder)box.textContent=placeholder;
      return null;
    }
    const w=box.clientWidth;
    const height=mini?box.clientHeight:Math.min(box.clientHeight||96,Math.max(30,box.closest('.amr-player').querySelector('.amr-transport').getBoundingClientRect().top-box.getBoundingClientRect().top-6));
    if(!w||!height){reset();return null}
    if(c!==active||canvasWidth!==w||Math.abs(height-canvasHeight)>1||align!==right)compose(c,w,height,right);
    const dt=t-c.start,progress=unit(dt/c.span);
    const type=motion&&c.span>=.7;
    const done=type?ease((dt-c.finish)/Math.min(.17,c.span*.09)):1;
    const settle=type?ease((dt-c.finish)/Math.min(.28,c.span*.13)):1;
    const depart=motion&&c.span>1?ease(1-(c.end-t)/Math.min(c.span*.15,c.depart)):0;
    const at=c.l.hitAt>=c.start&&c.l.hitAt<c.end?c.l.hitAt:c.start+c.finish;
    const beat=motion?Math.sin(Math.PI*unit((t-at)/.42)):0;
    const tail=motion?ease((dt-c.finish)/Math.max(.1,c.span-c.finish-.22)):1;
    let last;
    for(const [i,o] of letters.entries()){
      const age=type?dt-o.at:1;
      const show=age>=0&&(!o.marker||done<1);
      if(o.marker&&o.el.textContent!==(show?o.value:''))o.el.textContent=show?o.value:'';
      o.el.style.visibility=show?'visible':'hidden';
      if(!show)continue;
      last=o.el;
      const q=unit(age/.19);
      const delta=motion?Math.sin(i*1.39+(c.style==='echo'?dt:0))*.045:0;
      o.el.style.transform='translateY('+((1-q)**3*.18+delta-depart*.08)+'em) scale('+(1+.072*Math.sin(q*Math.PI))+')';
    }
    for(const tok of tokens){
      tok.style.opacity=String(1-done);
      tok.style.width='calc(var(--space) * '+(1-settle)+')';
    }
    for(const {group,token} of groups){
      group.style.setProperty('--wipe',type?ease((dt-token.at)/Math.min(.31,c.span*.14)):1);
      if(c.style==='accent')group.style.scale=String(1+beat*.045);
    }
    for(const [i,row] of bands.entries()){
      row.style.opacity=String(1-depart);
      row.style.setProperty('--lag',((.74+tail*.28)*(bands.length>1?.68:1))+'em');
      row.style.transform='translateX('+(depart*(right?-7:7))+'px) scale('+(1+(c.style==='title'?beat*.025:0))+')';
    }
    pen.style.opacity=String(1-done);
    if(last&&done<1&&pen.parentNode!==last)last.append(pen);
    return {style:c.style,progress,beat,tail,depart,energy:seg.energy,delivery:c.l.delivery};
  }
  return {show,clear};
}

