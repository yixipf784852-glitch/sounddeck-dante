// The clock belongs to the reader. Audio time only selects a currently unlocked cue.
// Reversing the hinge travels through the same 33 authored book positions.
const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
const smooth=(x,a,b)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
// Single smooth C^2 quintic bell-velocity curve (zero mid-turn pause, matching approved v9 50/60FPS Live2D motion).
const span=1.24;
export function hinge(sec){
  if(sec<=0)return 0;
  if(sec>=span)return 1;
  const u=clamp(sec/span);
  return u*u*u*(10+u*(-15+6*u));
}

const blinkGaps=[4.61,3.45,5.23,4.13,3.84,5.67,3.21];
const gazes=[[-.28,3.13],[.42,4.82],[-.53,2.79],[.09,5.25],[.36,3.69]];
const sin=Math.sin;
export function readerMotion(){
  let file=null,hash='',opened=false,running=false,previousHash='',waiting=false;
  let time=0,arm=0,delay=0,velocity=0,filtered={},tempo=0,turn=0,queued=false;
  let nextBlink=2.45,blinkAt=-2,blinkIndex=0,glance=0,nextGlance=2.8;
  let wind=.35,power=.35,chorus=false,impact=0,word=0,phrase=0;
  let readingTime=0,interval=15.4,flips=0,turnKind='',phase='idle';
  let high=false,drift=0,highAge=0,wheelSpin=0,wheelSpeed=0;
  // Poses follow time spent in the state, not the song playhead. A seek,
  // pause or new source cannot jump to a different part of a gesture.
  let seat=0,age=0,state='',verse=0,changeAt=4.1,glanceBack=false;
  function scheduleBlink(inSec){
    if(time-blinkAt>1.4)nextBlink=time+inSec;
  }
  function settle(){
    if(!opened&&arm>0){
      filtered={};high=false;
    }
    wheelSpeed=0;
    arm=opened?span:0;velocity=delay=turn=0;turnKind='';
    phase=opened?running?'reading':'held':'idle';
  }
  // Media source URLs may arrive before their hashes. Resolve an import only once.
  // A new Blob with the same hash (e.g. an IndexedDB reload) is still the same song.
  function transport(source,signature,live,ended,{visible=true,motion=true}={}){
    if(source!==file){
      if(!waiting)previousHash=hash;
      waiting=!!(file&&source&&opened);
      file=source;hash='';readingTime=0;chorus=false;impact=word=phrase=0;
      power=wind=.35;
    }
    if(signature&&source){
      if(waiting&&signature!==previousHash)queued=true;
      waiting=false;hash=signature;
    }
    running=!!(file&&live&&!ended);
    const was=opened;
    if(!file||ended)opened=false;
    else if(running)opened=true;
    if(was!==opened){
      // First the eyes, then the wrists. Never snap while reversing midway.
      delay=opened&&arm===0?.36:!opened&&arm===span?.48:0;
      scheduleBlink(opened?.65:.88);
    }
    if(!opened){queued=waiting=false;readingTime=0}
    if(!motion||!visible){
      settle();seat=0;state='';age=highAge=0;
      if(!motion)queued=waiting=false;
    }
    return opened?'play':'rest';
  }
  function cue(level,segment,line,sec){
    power=clamp(Number.isFinite(level)?level:.38);
    const segEnergy=segment?.energy;
    const intensity=Number.isFinite(segEnergy)?segEnergy:power;
    wind=clamp(segment?.wind?.strength??intensity);
    chorus=/副歌|高潮|サビ|chorus|climax|refrain|drop/i.test(segment?.label||'');
    impact=line?.delivery==='impact'?.11:0;
    const a=line?.start_sec,b=line?.end_sec;
    word=b>a?clamp((sec-a)/(b-a)):0;
    // Do not read ahead for a page cue. Only a phrase actually on screen counts.
    phrase=line?(word>.84?1:0):1;
  }
  function step(elapsed){
    const dt=clamp(elapsed,0,.05);
    time+=dt;
    const follow=(name,to,tau,initial=0)=>{
      const v=filtered[name]??initial;
      return filtered[name]=to+(v-to)*Math.exp(-dt/tau);
    };
    if(time>=nextBlink){
      blinkAt=time;nextBlink=time+blinkGaps[blinkIndex++%blinkGaps.length];
    }
    if(time>=nextGlance){glance=(glance+1)%gazes.length;nextGlance=time+gazes[glance][1]}
    const blink=smooth(time-blinkAt,0,.108)*(1-smooth(time-blinkAt,.152,.341));
    if(turn>0){
      turn+=dt/(turnKind==='track'?1.02:1.29);
      if(turn>=1){turn=0;turnKind=''}
    }
    delay=Math.max(0,delay-dt);
    if(!turn&&!delay){
      const to=opened?1:-1.055;
      velocity=to+(velocity-to)*Math.exp(-dt/.057);
      arm=clamp(arm+dt*velocity,0,span);
      if(arm===0||arm===span)velocity=0;
    }
    const Book=hinge(arm),open=arm===span;
    if(running&&open&&!turn)readingTime+=dt;
    const accent=clamp(.59*power+.41*wind+(chorus?.36:0)+impact);
    const force=follow('level',accent,.31,.34);
    highAge=running?highAge+dt:0;
    const swell=running&&(chorus||force>(high?.61:.73));
    if(swell!==high&&(!running||chorus||highAge>1.55)){
      high=swell;highAge=0;
    }
    const lift=follow('lift',high?1:0,.41);
    // Isolated turns only at readable gaps. Scrubbing cannot skip the timer.
    if(opened&&open&&!turn&&(queued||(running&&!high&&readingTime>=interval&&(phrase||readingTime>interval+4)))){
      turnKind=queued?'track':'phrase';queued=false;
      turn=.0001;readingTime=0;interval=16.7+3.1*sin(++flips*2.17);
    }
    phase=turn?'leaf':!opened?(arm>0?'closing':'idle'):
      !open?'opening':!running?'held':high?'surge':'reading';
    const page=sin(Math.PI*turn);
    const focus=gazes[glance][0],approach=opened?1-smooth(Book,.57,.94):smooth(Book,.05,.53);
    // The shoulders meet the registered Omni grips at the neutral transform.
    // Unweight the elbows *before* the first grip, then settle into a new pose.
    const planted=opened?open:arm===0;
    seat=clamp(seat+dt*(planted?1/.72:opened?-1/.32:-1/.44));
    const grip=smooth(seat,0,1);
    const next=turn?'leaf':!planted?'hinge':phase;
    if(next!==state){
      state=next;age=0;verse=0;glanceBack=false;
      changeAt=state==='surge'?3.1:state==='idle'?3.7:4.15;
      if(state==='surge')scheduleBlink(.13);
    }
    age+=dt;
    // Alternate reading and looking up, with a longer dwell over the page.
    // A sung phrase ending can advance the glance by up to half a second.
    if(age>=changeAt-(phrase&&running?.45:0)){
      glanceBack=!glanceBack;
      changeAt=age+(glanceBack?1.7:4.5)+.62*sin(++verse*1.91);
    }
    const reading=state==='reading',singing=state==='surge',paused=state==='held';
    const listen=state==='idle';
    const turnBack=glanceBack?1:0;
    const scan=word-.5;
    // Positive bend inclines the face towards the book. Read's authored
    // sign is opposite: its positive key tips the chin up in screen space.
    const intent=listen?-.18+.55*turnBack:paused?.61-.36*turnBack:
      singing?-.88+.78*turnBack:reading?.92-.94*turnBack:turn?.62+.34*page:.65*approach;
    const look=clamp(intent+.12*focus,-1,1);
    const Sight=follow('eye',clamp(-.74*look+.45*focus+(reading?.38*scan:0),-1,1),.085);
    const aim=follow('aim',look,.11);
    const nod=follow('nod',aim,.215);
    const dip=follow('dip',nod,.18);
    const relax=paused?smooth(age,.19,.48)*(1-smooth(age,1.14,1.59)):0;
    const lids=follow('restingLids',Math.max(relax,.23*aim),.065);
    const gathered=listen?.18+.22*turnBack:paused?.25-.10*turnBack:
      singing?-.15+.32*turnBack:reading?.46-.30*turnBack:turn?.52:0;
    const carry=follow('carry',follow('elbows',gathered,.16),.23);
    const lean=follow('lean',.76*dip+.16*focus+.15*page,.24);
    const balance=follow('balance',lean,.41);
    const headTrail=follow('headTrail',nod,.26);
    // The skirt can catch a full gust. Holding every lock at the final
    // illustrated Breeze key pins the whole silhouette horizontally.
    const openAir=smooth(Book,.22,.88);
    const target=running?clamp(.29+.37*force+.51*lift):opened?.15:0;
    const fabric=follow('fabric',target*openAir,.35);
    const hem=follow('hem',fabric,.37);
    const front=follow('air',target*openAir,running?.29:.43);
    const trailing=follow('trail',front,.32);
    const air=.58*front+.42*trailing;
    tempo+=dt*(1.42+.54*air+.082*sin(.56*time));
    drift+=dt*(.195+.188*air+.038*lift);
    // Damped heavy-bronze angular physics for the 3D armillary sphere:
    // stationary at standby, smooth spin-up on play, chorus acceleration + page
    // impulse, and stately inertia deceleration on pause/stop (never snaps back).
    const wheelTarget=running?(.48+.54*force+.44*lift+.55*page):0;
    wheelSpeed=wheelTarget+(wheelSpeed-wheelTarget)*Math.exp(-dt/(running?.55:1.15));
    if(wheelSpeed<.0008&&!running)wheelSpeed=0;
    wheelSpin=(wheelSpin+dt*wheelSpeed)%(Math.PI*240);
    const wheelGlow=follow('wheelGlow',running?clamp(.22+.42*force+.36*lift):0,.38);
    const breath=.64*sin(1.45*time-.73+.125*sin(.49*time))+.13*sin(2.35*time)+.18*air;
    const tap=follow('tap',page,.14);
    // Let the wind breathe between accents even with a constant chorus cue.
    // Keep the hair below the baked, upturned gust illustration at .75.
    const breeze=air*(.638+.04*sin(.78*tempo)+.027*sin(tempo*.43+.6))+
      .025*air*lift;
    const pose={
      Book,Close:Math.max(blink,lids),Sight,Read:-.88*nod+.05*sin(1.3*time)+.08*breath,
      Brows:follow('brow',.36*aim-.28*lift+.15*page+.19*focus,.23),
      // Additional weights for the local hierarchy, separate from the file's 21 keys.
      Incline:nod,Attention:aim,Trail:headTrail-nod,
      Carry:grip*(carry+.064*breath+.11*page),Lean:grip*(lean+.073*breath),
      Balance:grip*balance,Cradle:grip*(.72*carry+.28*lean+.095*sin(tempo*.64)),
      Breeze:breeze,WakeSin:sin(tempo),WakeCos:Math.cos(tempo),
      Drag:clamp((front-trailing)*1.3,-1,1),
      Hem:hem*(.952+.045*sin(tempo*.78)),
      Brooch:(.17+.11*air)*sin(tempo-.53)+.49*trailing+.056*sin(tempo*1.7),
      FringeAir:(.105+.128*air)*sin(tempo)+.52*air+.061*sin(tempo*1.52)+.39*(headTrail-nod),
      Breath:breath,Orbit:sin(drift),Sway:.53*sin(time*1.44-.97)+.14*sin(time*2.17)+.18*air+.12*tap,
      Jewel:.195*sin(time*1.81)+.56*sin(tempo*1.32+.24)*hem,
      Folio1:(.66*sin(tempo*1.71)+.20*sin(tempo*2.73))*air-.56*tap,
      Folio2:(.58*sin(tempo*1.71-.84)+.26*sin(tempo*2.34))*air-.43*page
    };
    for(let i=0;i<3;i++)pose['Air'+i]=(.32+.48*air)*(.72*sin(tempo-i*.90)+.24*sin(tempo*.48+i*.54))+.17*(air-trailing);
    for(let i=0;i<4;i++)pose['Cloth'+i]=(.19+.79*hem)*(.71*sin(tempo*.97-i*.44)+.24*sin(tempo*1.19-.34));
    for(const k in pose)pose[k]=clamp(pose[k],-1,1);
    // Unbounded continuous rotation angle for the 3D astrolabe (must stay unclamped).
    pose.WheelSpin=wheelSpin;
    pose.WheelGlow=wheelGlow;
    pose.WheelPulse=page;
    pose.BookDir=opened?1:-1;
    return pose;
  }
  return {transport,cue,step,get phase(){return phase},get leaf(){return turn},get kind(){return turnKind}};
}
