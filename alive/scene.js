import {SDReading,readPace} from '../reading.js';
import {clamp,layoutOf,letters,stretch} from './director.js';
const markup="<svg aria-hidden=\"true\" width=\"0\" height=\"0\" style=\"position:absolute\">\n<defs>\n<filter id=\"pen0\" x=\"-25%\" y=\"-35%\" width=\"150%\" height=\"170%\" color-interpolation-filters=\"sRGB\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".042 .065\" numOctaves=\"2\" seed=\"11\" result=\"n\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"n\" scale=\"2.3\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter>\n<filter id=\"pen1\" x=\"-25%\" y=\"-35%\" width=\"150%\" height=\"170%\" color-interpolation-filters=\"sRGB\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".042 .065\" numOctaves=\"2\" seed=\"47\" result=\"n\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"n\" scale=\"2.3\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter>\n<filter id=\"pen2\" x=\"-25%\" y=\"-35%\" width=\"150%\" height=\"170%\" color-interpolation-filters=\"sRGB\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".042 .065\" numOctaves=\"2\" seed=\"87\" result=\"n\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"n\" scale=\"2.3\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter>\n<filter id=\"rim\"><feTurbulence baseFrequency=\".039\" numOctaves=\"2\" seed=\"21\" result=\"s\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"s\" scale=\"1.9\" xChannelSelector=\"R\" yChannelSelector=\"B\"/></filter>\n<filter id=\"scratch\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"120%\"><feTurbulence baseFrequency=\".085\" numOctaves=\"3\" seed=\"8\" result=\"s\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"s\" scale=\"5\" xChannelSelector=\"R\" yChannelSelector=\"B\"/></filter>\n</defs></svg><article id=\"deck\" data-size=\"desk\" data-palette=\"lilac\" data-page=\"player\" data-actor=\"yes\" data-mode=\"stage\">\n<div class=\"exhibit\">\n<div id=\"frame\">\n<canvas class=\"wind\" id=\"breeze\" aria-hidden=\"true\"></canvas>\n<div class=\"inkArea under\"><svg id=\"threads\" aria-hidden=\"true\"></svg><div id=\"underwords\" lang=\"ja\"></div></div>\n<div id=\"easel\"><div id=\"rei\"><img alt=\"\"><canvas></canvas></div></div><canvas class=\"wind\" id=\"gusts\" aria-hidden=\"true\"></canvas>\n<div class=\"inkArea\"><div id=\"words\" lang=\"ja\" aria-live=\"off\"></div><div id=\"wipe\" aria-hidden=\"true\"></div></div>\n</div></div><div id=\"reiControl\" hidden><output id=\"reiStatus\"></output></div></article>";
const brushes={
  pen:{font:'SenPen,SenBook',cn:'SenBook,SenPen',weight:1,tilt:1,bend:1,pressure:1},
  pencil:{font:'SenBook,SenPen',cn:'SenBook,SenPen',weight:.81,tilt:.5,bend:.66,pressure:.63}
};

// Anchors use fractional centres followed by width, height, tilt, vertical and max em in pixels.
function compose(layout,actor,size,solo,hasTail){
  if(size==='mini')return Array.from({length:3},()=>[.5,.45,.275,.234,0,0,19]);
  if(size==='phone')return [
    [[.108,.489,.16,.09,-9,0,39],[.322,.219,.52,.085,-8,0,29],[.62,.302,.67,.08,-5,0,26]],
    [[.11,.431,.156,.43,-4,1,29],[.895,.48,.155,.46,3,1,29]],
    [[.315,.229,.44,.09,-12,0,37],[.723,.303,.382,.084,-9,0,30],[.108,.535,.135,.31,-4,1,28]],
    [[.115,.408,.177,.41,-5,1,40],[.88,.48,.177,.44,4,1,40]],
    [[.286,.242,.42,.074,-7,0,30],[.89,.444,.14,.40,3,1,28]]
  ][layout];
  if(!actor)return [
    [[.174,.33,.2,.16,-6,0,69],[.34,.491,.51,.15,3,0,57],[.60,.67,.68,.155,-3,0,68]],
    [[.30,.423,.23,.475,-2,1,56],[.68,.478,.24,.52,4,1,58]],
    [[.247,.304,.315,.128,-11,0,56],[.56,.502,.476,.16,-8,0,64],[.68,.688,.415,.132,-9,0,59]],
    [[.5,.32,.75,.18,3,0,102],[.5,.595,.74,.22,-4,0,110]],
    [[.23,.38,.32,.16,-4,0,48],[.72,.63,.36,.17,3,0,51]]
  ][layout];
  return [
    [[.138,.339,.16,.175,-8,0,86],[.173,.581,.267,.156,-7,0,49],[.827,.517,.252,.234,5,0,51]],
    [[.207,.435,.16,.462,-5,1,52],[.8,.48,.155,.498,4,1,52]],
    [[.181,.355,.23,.16,-14,0,57],[.826,.457,.244,.165,-9,0,56],[.191,.646,.212,.14,-8,0,51]],
    [[.188,.453,.181,.505,-5,1,82],[.813,.454,.18,.52,4,1,84]],
    [[.174,.413,.249,.142,-6,0,49],[.828,.537,.245,.163,5,0,46]]
  ][layout];
}
function drawSeed(s){
  let h=2166136261;
  for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);
  return ()=>{h=(Math.imul(1664525,h)+1013904223)>>>0;return h/4294967296};
}
function splitForStage(text,box,size,span){
  const v=box[5],a=size==='mini'?SDReading.glyphsOf(text):letters(text).map((c,i)=>({c,i})).filter(x=>!stretch.test(x.c));
  if(size==='mini'){
    const page=SDReading.banks(a,6.1);
    return {...page,span:span/page.pages};
  }
  const max=v?9:size==='desk'&&box[3]>.21&&box[2]<.4?6:11;
  const rows=[];
  while(a.length){
    let take=max;
    if(max===6&&a.length>6&&a.length<=12){
      const boundary=a.slice(0,max).findLastIndex(o=>/[年、。！]/.test(o.c));
      if(boundary>=a.length-max-1)take=boundary+1;
    }
    rows.push(a.splice(0,take));
  }
  const depth=size==='desk'&&box[3]>.21&&!v&&box[2]<.4?2:1;
  const pages=Math.max(1,Math.ceil(rows.length/depth));
  return {rows,depth,pages,span:span/pages};
}

// Derive a stable field for old scores. No knowledge of songs, pages or host state.
const rad=d=>d*Math.PI/180, TAU=Math.PI*2;
function windCue(seg){
  const e=seg?.energy??.15;
  const {strength,angleDeg,streaks}=seg?.wind??{angleDeg:-12-13*e,strength:e*.85,streaks:e>.2};
  return {strength,angleDeg,streaks,tilt:seg?.frameTiltDeg??-2.6,bounce:seg?.bounce??e*.74,
    dx:Math.cos(rad(angleDeg)),dy:Math.sin(rad(angleDeg))};
}
const mod1=x=>x-Math.floor(x);
function penEdge(k){
  const rng=drawSeed('rim'+k),pts=[[12,12],[288,12],[288,328],[12,328],[12,12]];
  let d='M12 12';
  for(let i=1;i<pts.length;i++){
    const [x,y]=pts[i-1],[X,Y]=pts[i];
    for(let j=1;j<=7;j++){
      const step=t=>[x+(X-x)*t+(rng()-.5)*1.45,y+(Y-y)*t+(rng()-.5)*1.5].map(n=>n.toFixed(2)).join(' ');
      d+=' Q'+step((j-.5)/7)+' '+(j===7?X+' '+Y:step(j/7));
    }
  }
  return d+'Z';
}
const rims=[0,1,2].map(penEdge);
class WindStage{
  constructor(root){
    this.root=root;this.rim=root.querySelectorAll('.edge');
    this.layers=['#breeze','#gusts'].map(s=>root.querySelector(s).getContext('2d'));
  }
  clear(){
    if(!this.painted)return;
    for(const c of this.layers)c.clearRect(0,0,c.canvas.width,c.canvas.height);
    this.painted=false;
  }
  prepare(w,h,key){
    this.key=key;this.w=w;this.h=h;
    const d=Math.min(devicePixelRatio,1.75);
    for(const c of this.layers){
      c.canvas.width=Math.ceil(w*d);c.canvas.height=Math.ceil(h*d);c.setTransform(d,0,0,d,0,0);
    }
    const rng=drawSeed(key.split('/')[0]+'wind');
    this.streams=Array.from({length:44},(_,i)=>({
      phase:mod1(i*.618+rng()*.24),rate:.74+rng()*.49,deflect:(rng()-.5)*.245,
      y:rng()-.5,power:rng(),curl:rng()*6
    }));
  }
  update(p){
    const {seg,size,wind:a,beat,moving,boil,seed,revision}=p;
    const time=p.portrait?.clock??p.time;
    const mini=size==='mini',phone=size==='phone',still=!moving,E=seg?.energy??0;
    const {portrait}=p;
    if(portrait){
      this.root.style.setProperty('--rei-rise',portrait.rise.toFixed(4)+'px');
      this.root.style.setProperty('--rei-roll',portrait.roll.toFixed(5)+'deg');
    }else{
      const beatNo=beat/Math.PI;
      // Attack on the downbeat, spring back over the remainder. Dampen every other beat.
      const f=mod1(beatNo),swing=moving?a.bounce*(Math.floor(beatNo)%2?.55:1):0;
      const spring=swing*(Math.sin(f*TAU)*Math.exp(-3.1*f)*1.55+.09*Math.sin(beat*.34));
      const tilt=a.tilt+(moving?Math.sin(time*1.47)*(.46+E*.38)+.95*spring:0);
      this.root.style.setProperty('--spring',px(-spring*(mini?2.4:phone?5:8.5)));
      this.root.style.setProperty('--tilt',tilt.toFixed(3)+'deg');
      this.root.style.setProperty('--nod',(-3.7+spring*2.05+(moving?.94*Math.cos(time*1.76):0))+'deg');
      const k=moving&&boil?Math.floor(time*6.5)%3:0;
      if(this.k!==k){this.k=k;for(const path of this.rim)path.setAttribute('d',rims[k])}
    }
    this.clear();
    if(still||!a.streaks||!a.strength)return;
    const key=[portrait?'rei':seed,size,revision].join('/');
    if(this.key!==key)this.prepare(this.root.clientWidth,this.root.clientHeight,key);
    const w=this.w,h=this.h,q=a.strength;
    const span=Math.abs(w*a.dx)+Math.abs(h*a.dy),cross=mini?124:phone?337:452;
    const speed=.043+q*q*.44+q*.115;
    const cY=h*(mini?.45:phone?.492:.46);
    const cut=mini?.39:phone?.71:1;
    const light=this.root.dataset.palette==='studio'&&!mini;
    // Integrate the speed instead of multiplying a changing speed by the
    // song timestamp. Retain the same trajectories across chapter changes.
    const travel=a.travel??time*speed;
    const density=q<.28?1:Math.min(9,1+(q-.28)*11.11);
    const count=portrait?Math.ceil(density):mini?2+Math.floor(2*q):q<.28?1:Math.round(2+7*q);
    this.painted=true;
    for(const [j,ctx] of this.layers.entries()){
      ctx.save();
      // Keep foreground ink off the portrait's eyes, and away from controls.
      if(j&&p.actor){
        ctx.beginPath();ctx.rect(0,0,w,h);
        if(!mini&&this.root.querySelector('#rei')){
          const width=phone?Math.min(w*.78,273):397;
          ctx.ellipse(w*.5+width*.045,h*(phone?.541:.45)-width*.282,width*.195,width*.132,-.18,0,TAU);
        }else ctx.ellipse(w*.5,cY-(mini?21:phone?5:42),mini?40:phone?82:121,mini?16:phone?36:53,0,0,TAU);
        ctx.clip('evenodd');
      }
      ctx.translate(w*.5,cY);ctx.rotate(rad(a.angleDeg));
      ctx.fillStyle=ctx.strokeStyle='#fff';ctx.lineCap='round';
      for(let i=0;i<count;i++){
        const front=i===1||i===5||i===8;
        if(front!==!!j)continue;
        const r=this.streams[i],u=mod1(travel*r.rate+r.phase);
        const x=(u-.5)*span*2.18;
        const len=span*(.44+.57*r.power);
        const mid=(front?.215+Math.sin(i*3.68+time*.61)*.076:((i*.382+.32)%1-.5)*.93)*cross;
        const height=(front?-.165-.042*Math.sin(time+r.curl):r.deflect*2.2)*cross;
        ctx.globalAlpha=(mini?.56:front?.78:light?.98:.72)*Math.min(1,u*5,(1-u)*5);
        if(portrait)ctx.globalAlpha*=a.opacity*Math.min(1,density-i);
        // Two tapered Bezier edges; adjacent wisp is offset and travels with the main stroke.
        for(let ink=0;ink<(i%3===1&&!mini?2:1);ink++){
          const left=x-len*(ink?.35:.57),right=x+len*(ink?.28:.43),dy=mid+ink*5;
          const a=left+(right-left)*.29,b=left+(right-left)*.66;
          const thick=(ink?1.22:1.62+1.18*r.power)*cut;
          ctx.beginPath();ctx.moveTo(left,dy+height*.5);
          ctx.bezierCurveTo(a,dy-height*1.6,b,dy+height*1.5,right,dy-height*.45);
          ctx.bezierCurveTo(b,dy+height*1.5+thick*.95,a,dy-height*1.6+thick, left,dy+height*.5);ctx.fill();
        }
      }
      const dots=portrait?Math.ceil(7+q*22):mini?7:Math.floor(7+q*22);
      for(let i=0;i<dots;i++){
        const r=this.streams[i+12],u=mod1((time*.03+travel*.49)*r.rate+r.phase);
        if(+(i%6===0)!==j)continue;
        const x=(u-.5)*span*1.42,y=cross*(r.y*1.13+.09*Math.sin(6*u+r.curl));
        ctx.save();ctx.translate(x,y);ctx.rotate(r.curl+u*6);
        ctx.globalAlpha=Math.min(1,u*6,(1-u)*6)*.88;
        if(portrait)ctx.globalAlpha*=a.opacity*Math.min(1,7+q*22-i);
        const z=(.6+r.power*1.9)*cut;
        ctx.scale(z,z);ctx.beginPath();
        if(i%5===1){
          ctx.fillStyle=i%2?'#ffda59':'#f35039';
          ctx.moveTo(-2.5,-.8);ctx.quadraticCurveTo(-1,1,3,-1);ctx.lineTo(2,1.6);ctx.lineTo(-2,1);ctx.fill();
        }else if(i%7===0&&!mini){
          ctx.moveTo(0,0);ctx.bezierCurveTo(-4,-4,-6,4,0,0);ctx.bezierCurveTo(4,-4,6,4,0,0);
          ctx.bezierCurveTo(-4,5,4,6,0,0);ctx.bezierCurveTo(-4,-6,4,-5,0,0);ctx.fill();
        }else{
          ctx.arc(0,0,i%3?.85:1.6,0,TAU);ctx.lineWidth=.6;
          i%3?ctx.fill():ctx.stroke();
        }
        ctx.restore();
      }
      ctx.restore();
    }
  }
  dispose(){this.clear();for(const ctx of this.layers)ctx.canvas.width=0;this.streams=[]}
}

const NS='http://www.w3.org/2000/svg';
const graphic=(tag,cls)=>{const node=document.createElementNS(NS,tag);if(cls)node.setAttribute('class',cls);return node};
const px=x=>x.toFixed(2)+'px';
const flowFor=size=>size==='mini'?.42:size==='phone'?.49:1;
// Mini captions change banks. Only the nib crosses the picture.
const easeInk=u=>(u=clamp(u),u*u*(3-2*u));
const berth=(slot,bias)=>{
  const left=!(slot%2),top=slot===0||slot===3;
  return {x:(left?53:259)+bias*.5,y:top?47:134};
};
// A drag can squeeze one bank by up to 22px. Leave room for both
// the corner controls and the feathered outer edge of the lyrics mask.
const bankFit=(group,bias)=>Math.min(1,(82+(group.slot%2?-bias:bias))/(group.widthPx||1));
// Keep consecutive phrases apart on the miniature clock. Respect the source
// start and end even for overlapping vocal parts. A sustained note can ring on.
function miniCues(seg,box,offset,tempo){
  return SDReading.timeline(seg,offset,l=>splitForStage(l.text,box,'mini',l.end_sec-l.start_sec),tempo);
}
// Two cubic spans meet above or below the frame. Travel is measured by
// arc length so the nib does not stall at the join. These records are numeric only.
function inkRoute(from,to,bias){
  const s=berth(from.slot,bias),t=berth(to.slot,bias);
  const k=bankFit(from,bias),h=bankFit(to,bias);
  const a=[s.x+from.tipX*k,s.y+from.tipY*k],b=[t.x+to.baseX*h,t.y+to.baseY*h];
  const dir=Math.sign(t.x-s.x),upper=s.y<90,edge=upper?13:166,center=156+bias;
  const bend=upper?-1:1;
  const mid=[center+dir*17,edge];
  const pts=[{x:a[0],y:a[1],d:0}];
  function bez(P,Q,R,S){
    for(let j=1;j<=36;j++){
      const u=j/36,v=1-u,coord=k=>v*v*v*P[k]+3*v*v*u*Q[k]+3*v*u*u*R[k]+u*u*u*S[k];
      const x=coord(0),y=coord(1),p=pts.at(-1);
      pts.push({x,y,d:p.d+Math.hypot(x-p.x,y-p.y)});
    }
  }
  bez(a,[a[0]+dir*36,a[1]+bend*6],[center-dir*44,edge-bend*3],mid);
  const across=s.y!==t.y;
  bez(mid,[mid[0]+dir*(across?80:47),edge+bend*2],
    [b[0]-dir*(across?9:33),b[1]+bend*(across?39:5)],b);
  return {pts,length:pts.at(-1).d};
}
// Draw a moving, tapered section of the curve. No CSS rotation or independent timer.
function strokeSection(route,tail,head,seed){
  const {pts,length}=route;
  const left=[],right=[];
  let k=1;
  const steps=Math.max(6,Math.ceil((head-tail)*length/3.4));
  for(let i=0;i<=steps;i++){
    const u=i/steps,d=(tail+(head-tail)*u)*length;
    while(k+1<pts.length&&pts[k].d<d)k++;
    const a=pts[k-1],b=pts[k],span=b.d-a.d,f=(d-a.d)/span;
    const nx=(a.y-b.y)/span,ny=(b.x-a.x)/span;
    const wave=(Math.sin(d*.17+seed)*.34+Math.sin(d*.41-seed)*.15)*Math.sin(Math.PI*d/length);
    const half=(.38+1.04*u)*Math.pow(Math.sin(Math.PI*u),.46);
    const pt=r=>(a.x+(b.x-a.x)*f+nx*r).toFixed(2)+' '+(a.y+(b.y-a.y)*f+ny*r).toFixed(2);
    left.push(pt(wave+half));right.push(pt(wave-half));
  }
  return 'M'+left.join(' L')+' L'+right.reverse().join(' L')+'Z';
}
function spanAnchor(l){
  if(l.anchorCharIndex!==undefined)return l.anchorCharIndex;
  const a=letters(l.text);
  const i=a.findIndex(c=>stretch.test(c));
  return i===0?1:i>0?i-1:a.length-1;
}
// Filled double cubic. Pressure tapers to a single point at the live tip.
function filament(g,anchor,W,H,t,salt,field,now){
  const v=g.v;
  const length=Math.max(0,(v?H-anchor.y:W-anchor.x)+6)*t;
  const pressure=Math.min(2.8,anchor.size*.049)*g.brush.pressure;
  const steps=Math.max(1,Math.ceil(length/29));
  const step=length/steps;
  const waving=(v?-field.dx:field.dy)*field.strength;
  const bend=(v?H:W)*.08*(.68+field.strength*.6);
  const wave=x=>x*waving*.42+bend*Math.sin(x/(v?H:W)*4.65+now*.83)*Math.sin(x/(v?H:W)*Math.PI)+Math.sin(x*.033+g.phase)*pressure*1.23+Math.sin(x*.083+.6*salt)*pressure*.39+Math.sin(x*.168+salt)*.26;
  const edge=(x,side)=>wave(x)+side*pressure*(1-Math.pow(x/Math.max(length,.01),3))*(.7+.16*Math.sin(.047*x+salt));
  const out=['M0 '+edge(0,-1).toFixed(2)];
  for(const d of [1,-1]){
    for(let j=0;j<steps;j++){
      const x=d===1?j*step:length-j*step;
      out.push('C'+[.33,.66,1].map(k=>{
        const u=clamp(x+d*k*step,0,length);
        return u.toFixed(1)+' '+edge(u,-d).toFixed(2)
      }).join(' '));
    }
  }
  return out.join(' ')+'Z';
}
class KineticLyrics{
  constructor(root){
    this.root=root;this.front=root.querySelector('#words');this.back=root.querySelector('#underwords');
    this.svg=root.querySelector('#threads');this.wipe=root.querySelector('#wipe');this.groups=new Map();this.firstBank=new WeakMap();
  }
  reset(){
    this.key='';this.groups.clear();
    this.parks=this.relay=this.route=this.lastMini=null;
    for(const n of [this.front,this.back,this.svg])if(n.firstChild)n.replaceChildren();
    this.wipe.style.removeProperty('--white');
  }
  dispose(){this.reset()}
  build(l,idx,page,box,seed,size,brush,measure=false){
    const [x,y,w,h,tilt,v,maxSize]=box;
    const W=this.W,H=this.H,rand=drawSeed(seed+'|'+idx+'|'+page);
    const compact=size!=='desk',mini=size==='mini',boost=l.delivery==='impact',fast=l.delivery==='staccato';
    const run=document.createElement('div');
    run.className='phrase'+(v?' upright':'')+(boost?' strong':'');
    const isCn=/[\u3400-\u9fff]/u.test(l.text)&&!/[\u3040-\u30ff]/u.test(l.text);
    run.style.fontFamily=(isCn?brush.cn:brush.font)+',KaiTi,serif';
    run.lang=isCn?'zh-CN':'ja';
    run.style.left=px(W*x);run.style.top=px(H*y);
    const {rows,depth,pages,span}=splitForStage(l.text,box,size,l.end_sec-l.start_sec);
    const visible=rows.slice(page*depth,(page+1)*depth);
    let width=0,height=0,order=0;
    const glyphs=[];
    const anchor=spanAnchor(l);
    const long=l.delivery==='sustain'||(mini?SDReading.glyphsOf(l.text).length<letters(l.text).length:stretch.test(l.text));
    const phrase=letters(l.text),em=l.emph?letters(l.emph):[],emStart=em.length?phrase.findIndex((c,k)=>phrase.slice(k,k+em.length).join('')===l.emph):-1;
    for(const [j,row] of visible.entries()){
      const curve=(rand()-.5)*.51*brush.bend,slope=(rand()-.55)*.33,lean=(rand()-.68)*11;
      let adv=0;const line=[];
      for(const [i,{c,i:original}] of row.entries()){
        const ratio=row.length>1?i/(row.length-1):.5;
        const z=(.844+rand()*.303)*(original>=emStart&&original<emStart+em.length?1.10:1);
        const angle=(rand()-.5)*(fast?15:11)*brush.tilt;
        const skew=lean+(rand()-.5)*8;
        const baseline=(curve*Math.sin(Math.PI*ratio)+slope*(ratio-.5)+.04*(rand()-.5));
        const advance=(v?1.012:/[ -~]/.test(c)?.61:1)*z;
        const pause=/[、。！？ …]/u.test(c);
        const spacing=(pause?.19:fast?-.038:-.016)+rand()*.068;
        const pad=Math.max(0,Math.abs(angle)*.0035+Math.abs(skew)*.0017);
        const center=adv+advance*.5+pad;
        line.push({center,baseline,original,c,z,angle,skew,noise:rand(),at:order});
        adv=center+advance*.5+spacing+pad;
        order+=/[、。！？]/.test(c)?1.7:/[0-9]/.test(c)?.64:1;
      }
      width=Math.max(width,v?1.3:adv);height=Math.max(height,v?adv:1.33*visible.length);
      for(const item of line){
        const offset=(j-(visible.length-1)*.5)*1.33;
        item.dx=v?item.baseline:item.center-adv/2;
        item.dy=v?item.center-adv/2:item.baseline+offset;
        glyphs.push(item);
      }
    }
    const emSize=Math.max(6,Math.min(maxSize,w*W/(width+.15),h*H/(height+.09)));
    const widthPx=(width+.08)*emSize;
    if(measure){
      const a=glyphs[0],b=glyphs.at(-1);
      return {widthPx,baseX:((a?.dx??0)-.29)*emSize,baseY:((a?.dy??0)+.08)*emSize,
        tipX:((b?.dx??0)+.33)*emSize,tipY:((b?.dy??0)+.1)*emSize};
    }
    for(const glyph of glyphs){
      const n=document.createElement('span');
      n.className='letter';
      if(boost&&glyph.original>=emStart&&glyph.original<emStart+em.length)n.classList.add('pressed');
      n.textContent=glyph.c;n.style.fontSize=px(emSize*glyph.z);
      glyph.dx*=emSize;glyph.dy*=emSize;glyph.at/=Math.max(1,order);
      n.style.left='calc(50% + '+px(glyph.dx)+')';n.style.top='calc(50% + '+px(glyph.dy)+')';
      n.style.transform='translate(-50%,-50%) rotate('+glyph.angle.toFixed(1)+'deg) skewX('+glyph.skew.toFixed(1)+'deg)';
      run.append(n);glyph.n=n;
    }
    const stain=document.createElement('i');stain.className='blot';
    const brushline=document.createElement('i');brushline.className='strike';
    run.style.setProperty('--ww',px(widthPx));run.style.setProperty('--hh',px(height*emSize));
    run.append(stain,brushline);
    (l.layer==='behind'?this.back:this.front).append(run);
    const anchored=long&&glyphs.find(g=>g.original===anchor);
    let path;
    if(anchored){path=graphic('path','sustain');this.svg.append(path)}
    return {l,idx,page,span,brush,widthPx,run,stain,brushline,glyphs,tilt,v,path,anchored,emSize,phase:rand()*Math.PI*2,
      x:W*x,y:H*y,flow:flowFor(size),mini,boost,fast,limit:compact?.55:1};
  }
  miniPlan(p,previous){
    const box=compose(p.layout,p.actor,'mini')[0];
    // Re-enter the same bank after pause, docking or resize. Only a number
    // is stored, keyed to the already unlocked segment.
    const offset=previous?(previous.slot+1)%4:(this.firstBank.get(p.seg)??0);
    this.firstBank.set(p.seg,offset);
    const cues=miniCues(p.seg,box,offset,SDReading.pace(p.pace));
    for(let i=0;i<cues.length;i++){
      const c=cues[i],next=cues[i+1],prev=cues[i-1]??previous;
      c.hold=Math.min(c.hold,cues[i+4]?.start??Infinity);
      c.prev=prev&&c.start-prev.end<=.14?prev:null;
      c.cross=next&&next.start-c.end<.14?next:null;
    }
    this.parks=cues;this.miniBox=box;
    this.relay=graphic('path','relay');
    this.relay.setAttribute('fill','currentColor');
    this.relay.setAttribute('pointer-events','none');
    this.svg.append(this.relay);
  }
  miniMetric(c,p){
    if(c.baseX===undefined)Object.assign(c,this.build(c.l,c.idx,c.page,this.miniBox,p.seed,'mini',p.brush,true));
    return c;
  }
  miniUpdate(p,redraw,effect){
    const {time,moving,clearing,bias=0}=p;
    const current=this.parks.findLast(c=>c.start<=time);
    const visible=new Set(this.parks.filter(c=>c.start<=time&&c.hold>time));
    for(const [key,g] of this.groups){
      if(visible.has(g.cue))continue;
      g.run.remove();g.path?.remove();this.groups.delete(key);
    }
    for(const c of visible){
      let g=this.groups.get(c.slot);
      if(!g){
        g=this.build(c.l,c.idx,c.page,this.miniBox,p.seed,'mini',p.brush);
        g.cue=c;g.slot=c.slot;g.span=c.span;
        this.groups.set(c.slot,g);
      }
      if(g.effect!==effect){g.run.style.filter=effect;g.effect=effect}
      this.park(g,p,redraw);
    }
    // Choose a single pen even when several vocals overlap. Resolve both
    // endpoints from the time code so seeking into the middle is repeatable.
    let start=null,end=null;
    if(moving&&current){
      this.miniMetric(current,p);
      if(current.cross&&time>=current.end-current.depart){
        start=current;end=current.cross;
      }else if(current.prev&&time<current.start+current.tempo.trail+.01){
        start=current.prev;end=current;
      }else if(!current.cross&&current===this.parks.at(-1)&&time>=current.end-current.depart&&p.seg.end_sec-current.end<.14){
        // A locked chapter has no readable destination. Fly to a neutral
        // landing point using only the departing bank, never a future line.
        start=current;end={slot:(current.slot+1)%4,start:p.seg.end_sec,baseX:-24,baseY:1};
      }
    }
    if(!start){
      this.relay.removeAttribute('d');
    }else{
      this.miniMetric(start,p);this.miniMetric(end,p);
      const a=start.end-start.depart,b=end.start;
      const head=easeInk((time-a)/(b-a)),tail=easeInk((time-a-current.tempo.trail)/(b-a+.01));
      if(head-tail<.002)this.relay.removeAttribute('d');
      else{
        if(this.route?.start!==start||this.route?.bias!==bias||this.route.end.slot!==end.slot)
          this.route={start,end,bias,...inkRoute(start,end,bias)};
        const d=strokeSection(this.route,tail,head,redraw*2.09);
        this.relay.setAttribute('d',d);
        this.relay.style.opacity=String((1-clamp(clearing*2.1))*Math.min(1,(head-tail)*8));
      }
    }
    if(this.effect!==effect){this.svg.style.filter=effect;this.effect=effect}
  }
  park(g,p,redraw){
    const {moving,time,clearing,bias=0}=p,c=g.cue;
    const {x,y}=berth(c.slot,bias),age=time-c.start;
    const elapsed=moving?age:1,fit=bankFit(g,bias);
    const sustain=c.hold>c.end+.01;
    const out=moving?easeInk(1-(c.end-time)/c.depart):0;
    const dim=sustain?(moving?1-.65*out:1):1;
    const closing=moving?Math.max(sustain?easeInk(1-(c.hold-time)/.22):out,easeInk(clearing*1.42)):0;
    const rise=Math.min(c.tempo.rise,c.span*.14),spacing=Math.min(c.tempo.spacing,c.span*.145);
    const sway=moving?(1-closing)*easeInk(age/.28):0;
    const sx=x+.95*sway*Math.cos(.95*time+g.phase);
    const sy=y+1.52*sway*Math.sin(1.19*time+g.phase);
    g.run.style.scale=String(fit);
    g.run.style.transform='translate('+px(sx-g.x)+','+px(sy-g.y)+')';
    g.run.style.opacity=String(dim*(1-closing**1.35));
    g.stain.hidden=g.brushline.hidden=true;
    const first=g.glyphs[0],last=g.glyphs.at(-1);
    for(const [i,a] of g.glyphs.entries()){
      const phase=clamp((elapsed-a.at*spacing)/rise+(i===0?.18:0));
      const spring=Math.sin(phase*Math.PI)*.114;
      const gather=closing*(.32+.09*a.at);
      const dx=(last.dx-a.dx)*gather+Math.max(-g.emSize,Math.min(g.emSize,first.dx-a.dx))*.16*(1-phase)**2;
      const dy=(last.dy-a.dy)*gather+.61*sway*Math.sin(1.83*time+g.phase-i*.8)-14*spring;
      a.n.style.visibility=phase>0?'visible':'hidden';
      a.n.style.opacity=String(easeInk(phase*1.7));
      a.n.style.translate=px(dx)+' '+px(dy);
      a.n.style.scale=((1-.57*closing)*(.66+.34*easeInk(phase)+spring)).toFixed(3)+' '+((1-.79*closing)*(.33+.67*easeInk(phase)+spring)).toFixed(3);
    }
    if(g.path){
      const a=g.anchored,reverse=x>this.W/2;
      const origin={x:sx+fit*(a.dx+(reverse?-.33:.33)*g.emSize),y:sy+fit*(a.dy+g.emSize*.14),size:g.emSize*fit};
      const length=moving?clamp((elapsed-a.at*spacing)/Math.max(.08,c.l.sustainSec??c.span*.73)):1;
      g.path.setAttribute('transform','translate('+origin.x+' '+origin.y+')'+(reverse?' scale(-1 1)':''));
      g.path.setAttribute('d',filament(g,reverse?{...origin,x:this.W-origin.x}:origin,this.W,this.H,length,redraw,p.wind,moving?time*.35:0));
      g.path.style.opacity=String((1-closing)*dim*.71);
    }
  }
  renderPhrase(g,p,redraw,frame){
    const {time,seg,full,wind:a,clearing}=p,l=g.l,phone=p.size==='phone';
    const moving=p.moving,now=moving?time:0,speed=SDReading.pace(p.pace).stage;
    const elapsed=time-l.start_sec-g.page*g.span;
    const age=clamp(elapsed/g.span),left=g.span-elapsed;
    const exit=l.exit??seg.exit;
    const orbit=l.delivery==='orbit',quiet=l.delivery==='whisper';
    const power=a.strength,flow=g.flow,amp=moving?clamp(l.driftAmp??1,0,1.24):0;
    const strike=moving&&exit==='strike'&&g.idx===0&&left<.5;
    const dr=moving&&exit==='drift'?clamp(1-left/Math.min(1.22*speed,g.span*.27)):0;
    const gust=moving&&exit==='gust'?clamp(1-left/Math.min(.83*speed,g.span*.31)):0;
    const burst=Math.max(clearing,gust);
    const slide=(age-.42)*power*amp,phase=g.phase+now*(.82+power*.79);
    const orbitSize=amp*(orbit?1:quiet?.32:.61);
    const ax=phone?10:34,ay=phone?11:47;
    const arch=phase*.74;
    let xShift=ax*(slide*a.dx*1.55+.65*orbitSize*Math.sin(arch));
    let yShift=ay*(slide*a.dy*1.47+.68*orbitSize*Math.cos(arch));
    let angle=g.tilt+orbitSize*(phone?2.1:3.6)*Math.sin(phase*.82);
    yShift+=dr*dr*12*flow;
    xShift+=dr*flow*11*(g.x>this.W/2?1:-1);
    const dt=time-(l.hitAt??l.start_sec+.24);
    const pop=moving&&g.boost&&dt>=-.067&&dt<.31?(dt<0?1+dt/.067:(1-dt/.31)**2)*.112*flow:0;
    const tr='translate('+px(xShift)+','+px(yShift)+') rotate('+angle.toFixed(2)+'deg) scale('+(1+pop).toFixed(3)+')';
    if(tr!==g.lastTransform){g.run.style.transform=tr;g.lastTransform=tr}
    const duration=Math.min(g.span*.32,speed*(g.fast?.5:g.boost?.31:quiet?1.12:.74));
    const clear=moving&&!full?clamp((time-seg.start_sec-.02)/.345):1;
    const opacity=1-dr*dr;
    g.run.style.opacity=opacity;
    g.stain.hidden=clear===1;
    g.stain.style.transform=clear===1?'':(g.v?'scaleY(':'scaleX(')+(1-clear)+')';
    g.brushline.hidden=!strike;
    if(strike)g.brushline.style.transform='rotate(-18deg) scaleX('+clamp((.5-left)/.21)+')';
    const theta=rad(angle),cos=Math.cos(theta),sin=Math.sin(theta);
    const fx=a.dx*cos+a.dy*sin,fy=-a.dx*sin+a.dy*cos;
    const sway=moving?amp*flow*(quiet?1.6:g.boost?4.5:3.4):0;
    const force=phone?74:171;
    for(const [i,c] of g.glyphs.entries()){
      const onset=elapsed-c.at*duration;
      const rise=moving?clamp(onset/Math.min(.231*speed,g.span*.16)):1;
      const jump=Math.sin(Math.PI*rise)*(.86-rise);
      const ripple=sway*Math.sin(phase*1.73-i*.76);
      const spread=clamp((burst-.14*c.noise-.09*(1-c.at))/.765);
      const fling=spread**2;
      const travel=force*(fling*(.62+.46*c.noise)-.102*(1-rise)**2);
      const fan=(c.noise-.5)*force*.52*fling;
      const gap=fling*.58+dr*.076;
      const dx=c.dx*gap+(g.v?ripple:0)+fx*travel-fy*fan;
      const dy=c.dy*gap+(g.v?0:ripple)+fy*travel+fx*fan-flow*jump*14;
      c.n.style.visibility=onset>=0||!moving?'visible':'hidden';
      c.n.style.translate=px(dx)+' '+px(dy);
      c.n.style.scale=(1+flow*(.38*jump-.49*(1-rise)**3)+.21*fling).toFixed(3);
      c.n.style.rotate=((c.noise-.5)*(fling*57+jump*32)+ripple*.57).toFixed(1)+'deg';
      c.n.style.opacity=(1-spread**1.6).toFixed(3);
      c.tx=dx;c.ty=dy;
    }
    if(g.path){
      const c=g.anchored;
      const dx=c.dx+c.tx+(g.v?0:1)*g.emSize*.31,dy=c.dy+c.ty+g.emSize*(g.v?.34:.16);
      const origin={x:g.x+xShift+dx*cos-dy*sin,y:g.y+yShift+dx*sin+dy*cos,size:g.emSize};
      const start=Math.max(c.at*duration,full?.02:.19);
      const length=moving?clamp((elapsed-start)/Math.max(.02,Math.min(g.span-start-.01,l.sustainSec??g.span*.75))):1;
      const reverse=!g.v&&a.dx<0;
      if(reverse)origin.x-=g.emSize*.6;
      g.path.setAttribute('transform','translate('+origin.x.toFixed(2)+' '+origin.y.toFixed(2)+')'+(g.v?' rotate(90)':reverse?' scale(-1 1)':''));
      g.path.setAttribute('d',filament(g,reverse?{...origin,x:this.W-origin.x}:origin,this.W,this.H,length,redraw,a,now));
      g.path.style.opacity=length>0?opacity*(1-burst):0;
    }
  }
  update(p){
    const {time,seg,seed,layout,actor,size,moving,boil,brush,revision}=p;
    const key=[seed,layout,actor,size,revision,p.pace].join('/');
    const redraw=moving&&boil?Math.floor(time*6.5)%3:0;
    const effect=moving&&boil?'url(#pen'+redraw+')':'none';
    if(size==='mini'){
      if(key!==this.key){
        const old=this.lastMini;
        const prev=old&&old.index+1===p.index&&old.revision===revision&&Math.abs(seg.start_sec-old.end)<.14?old:null;
        this.reset();this.key=key;this.W=this.front.clientWidth;this.H=this.front.clientHeight;
        this.miniPlan(p,prev);
      }
      this.miniUpdate(p,redraw,effect);
      const last=this.parks.at(-1);
      if(last&&time>=last.start){
        const {slot,tipX,tipY,end,depart,widthPx}=this.miniMetric(last,p);
        this.lastMini={slot,tipX,tipY,end,depart,widthPx,index:p.index,revision,baseX:0};
      }else this.lastMini=null;
      return;
    }
    if(key!==this.key){
      this.reset();this.key=key;this.W=this.front.clientWidth;this.H=this.front.clientHeight;
      this.boxes=compose(layout,actor,size);
      if(actor&&size==='phone'&&this.root.querySelector('#rei')){
        // The tip of the R06 ponytail is higher than the old portrait on its right side.
        if(layout===0||layout===2){
          for(const box of this.boxes)if(!box[5]&&box[1]<.33)box[1]=box[1]<.25?.195:.265;
        }
      }
      this.slots=[];
      const ends=this.boxes.map(()=>-1);
      for(const [i,l] of seg.lines.entries()){
        let j=i%ends.length;
        if(ends[j]>l.start_sec)j=ends.indexOf(Math.min(...ends));
        this.slots.push(j);ends[j]=l.end_sec;
      }
    }
    const frame=Math.floor(time*12);
    const live=new Map();
    seg.lines.forEach((l,i)=>{if(l.start_sec<=time&&l.end_sec>time)live.set(this.slots[i],i)});
    for(const [j,g] of this.groups)if(live.get(j)!==g.idx){g.run.remove();g.path?.remove();this.groups.delete(j)}
    for(const [j,i] of live){
      const l=seg.lines[i],box=this.boxes[j];
      let g=this.groups.get(j);
      if(!g||time<l.start_sec+g.page*g.span||time>=l.start_sec+(g.page+1)*g.span){
        g?.run.remove();g?.path?.remove();
        const parts=splitForStage(l.text,box,size,l.end_sec-l.start_sec);
        const page=Math.min(parts.pages-1,Math.floor((time-l.start_sec)/parts.span));
        g=this.build(l,i,page,box,seed,size,brush);g.slot=j;this.groups.set(j,g);
      }
      const filter=p.clearing>0||(l.exit??seg.exit)==='gust'&&l.end_sec-time<.85?'none':effect;
      if(g.effect!==filter){g.run.style.filter=filter;g.effect=filter}
      this.renderPhrase(g,p,redraw,frame);
    }
    if(this.effect!==effect){this.svg.style.filter=effect;this.effect=effect}
    const wipeEnd=seg.exit==='wipe'?seg.end_sec:seg.lines.find(l=>l.exit==='wipe'&&time>=l.start_sec&&time<l.end_sec)?.end_sec;
    this.wipe.style.setProperty('--white',moving&&wipeEnd?clamp((.55-wipeEnd+time)/.4):0);
  }
}

// The character, kinetic lyrics and wind share the player's transport. No preview clock or song list.
export function mountScene(host,mini){
  const shadow=host.attachShadow({mode:'open'});
  const link=document.createElement('link');
  link.rel='stylesheet';link.href=new URL('scene.css',import.meta.url).href;
  shadow.innerHTML=markup;
  shadow.prepend(link);
  const deck=shadow.getElementById('deck');
  if(mini)deck.querySelector('#easel').replaceChildren();
  else shadow.querySelector('#rei img').src=new URL('poster.png',import.meta.url).href;
  const lyric=new KineticLyrics(deck),wind=new WindStage(deck);
  let model=null,disposed=false;
  if(!mini)import('./rig.js').then(({SoundDeckRei})=>{
    if(!disposed){model=SoundDeckRei.mount(deck);host.dispatchEvent(new Event('ready'))}
  }).catch(()=>host.dataset.engine='static');
  let size='',key='';
  function fit(){
    const w=host.clientWidth,h=host.clientHeight;
    if(!w||!h)return;
    size=mini?'mini':w/h<.78?'phone':'desk';
    deck.dataset.size=size;
    const scale=Math.min(w/(mini?312:size==='desk'?960:374),h/(mini?200:size==='desk'?710:717));
    deck.style.transform='scale('+scale+') translate(-50%,-50%)';
    lyric.reset();
  }
  const observer=new ResizeObserver(()=>{fit();host.dispatchEvent(new Event('ready'))});
  observer.observe(host);link.onload=()=>{fit();host.dispatchEvent(new Event('ready'))};fit();
  return {
    stop(){model?.frame({visible:false,size});lyric.reset();wind.clear()},
    draw(data){
      if(!size||!link.sheet)return;
      const {cue,playing,moving,time,revision,bpm}=data,seg=cue?.seg;
      const palette=seg?.palette||'lilac',layout=seg?layoutOf(seg):4;
      if(key!==revision){model?.seek();lyric.reset();key=revision}
      if(deck.dataset.palette!==palette){
        host.dataset.palette=palette;
        deck.dataset.palette=palette;
      }
      const beat=time*Math.PI*(bpm||80)/60;
      const air=windCue(seg);
      const portrait=model?.frame({visible:true,playing,timeSec:time,bpm:bpm||80,songId:data.songId,seg,
        index:cue?.index??-1,dt:data.dt,rms:data.rms,reducedMotion:!moving,wind:air,energy:seg?.energy??.15,mode:'auto',size,revision});
      if(model)host.dataset.engine=deck.querySelector('#reiControl').dataset.engine||'loading';
      const params={...cue,pace:readPace(),seed:cue?.seed??'gap',wind:air,time,size,actor:true,boil:moving,
        revision,brush:brushes.pen,layout,moving,full:data.full,beat,clearing:0,bias:0};
      if(!mini)wind.update({...params,moving:playing&&moving,portrait,wind:portrait?.wind??air});
      else if((playing||data.miniLive)&&moving)wind.update({...params,moving:true,wind:{...air,streaks:true,strength:Math.max(.45,air.strength)}});
      else wind.clear();
      if(seg&&(!mini||playing||data.miniLive))lyric.update(params);else if(lyric.key)lyric.reset();
      return model?.settling();
    },
    dispose(){disposed=true;observer.disconnect();link.onload=null;model?.dispose();lyric.reset();wind.clear();shadow.replaceChildren()}
  };
}
