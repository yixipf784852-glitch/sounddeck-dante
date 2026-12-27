// A cue is [where to look, vertical sight, roll, hold]. No track is tied
// to a fixed duration of music. The eyes, skull, wrists and hair settle in order.
export function living(){
  const cues={
    threshold:[[-.4,-.8,0,2.7],[.56,-.31,0,3.5],[.18,-.91,0,3.8]],
    menu:[[-.63,.61,-.46,2.6],[-.45,-.24,.32,3.8],[.13,.57,.25,2.2],[-.82,.1,-.37,3.1]],
    stacks:[[.72,-.54,.24,2.9],[.32,.12,-.32,2.45],[-.53,.63,-.52,3.6],[.58,-.35,.18,4.12]],
    atlas:[[-.36,.56,-.47,3.65],[.26,.18,.18,2.7],[.11,.78,.34,4.46],[-.16,-.16,-.2,3]],
    mirror:[[.39,.14,.23,2.74],[.77,-.55,-.38,3.86],[.11,.24,-.12,3.15],[.68,.4,.53,3.7]],
    mini:[[-.51,.43,-.46,2.6],[.38,.7,.22,2.4],[.62,-.37,.55,3.1],[-.16,.12,-.08,2.77]]
  };
  const clamp=(v,lo=-1,hi=1)=>Math.min(hi,Math.max(lo,v));
  const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
  const blink=v=>ease(v/.098)*(1-ease((v-.141)/.185));
  const sin=Math.sin, waits=[4.62,3.45,5.54,3.87,4.16,5.77,3.08];
  let key='',t=0,bAt=1.7,bCount=0,i=0,next=0,age=0,dt=0,phase=0,gesture=-10;
  let music=0,level=.4,drag=0,bend=0,ptr=null,change=-5,ringAt=-4;
  let values={},vel={},px=0,py=0;
  function follow(k,to,rate,from=0){
    return values[k]=to+((values[k]??from)-to)*Math.exp(-dt*rate);
  }
  function spring(k,to,rate){
    const prev=values[k]??0,a=prev-to,b=(vel[k]||0)+a*rate,e=Math.exp(-rate*dt);
    vel[k]=((vel[k]||0)-b*dt*rate)*e;
    return values[k]=to+(a+b*dt)*e;
  }
  function enter(name){
    key=name;t=age=phase=bCount=i=0;next=cues[key][0][3];bAt=1.91;
    values={};vel={};px=py=0;drag=bend=0;ptr=null;gesture=-10;change=-5;
    ringAt=-4;
  }
  function step(elapsed){
    dt=elapsed;t+=dt;age+=dt;
    if(t>=next){i=(i+1)%cues[key].length;age=0;next=t+cues[key][i][3]}
    if(t>bAt+.35)bAt+=waits[bCount++%waits.length];
    const [a,b,c]=cues[key][i];
    const responsive=key==='mini',quiet=key==='atlas';
    const running=responsive?spring('run',music,7.1):.53;
    const force=follow('volume',level,2.7,.27);
    const intensity=responsive?(.15+running*(.47+.44*force)):quiet?.22:.48;
    const turn=follow('lean',bend,11);
    const active=ptr&&ptr.until>t;
    const x=active?ptr.x:responsive?a*running-.43*(1-running):a;
    const y=active?ptr.y:responsive?b*running+.76*(1-running):b;
    const gx=spring('gx',x,29),gy=spring('gy',y,28);
    if(age>.105||active||t-change<1.2){px=x;py=y}
    const look=spring('look',px,7.2),nod=spring('nod',py,6.7);
    const roll=spring('roll',responsive?c*running-.34*(1-running):c,5.6);
    const body=follow('body',look,3.4);
    const pulse=(at,up,hold,down)=>ease(at/up)*(1-ease((at-up-hold)/down));
    const accent=pulse(t-gesture,.18,.01,.52);
    const move=follow('drag',drag,17);drag*=Math.exp(-dt*6);
    const eyelid=d=>Math.max(blink(t-bAt-d),blink(t-change-.074-d),blink(t-gesture-.05-d)*.74);
    const breath=sin(1.38*t+.185*sin(t*.83));
    const inhale=sin(1.38*t-.44+.185*sin(t*.83));
    const inertia=clamp((look-follow('trailing',look,3.3))*1.93+(nod-follow('down',nod,3.8))*.68);
    phase+=dt*(1.31+.69*intensity+.18*sin(t*.72));
    // A travelling wave and an isolated gust. Tips lag, then fall past equilibrium.
    const wave=d=>.64*sin(phase-d)+.24*sin(phase*.61-d*1.23)+.12*sin(phase*1.41-d*.88);
    const wind=d=>wave(d)*(.24+.65*intensity)-.44*inertia+.23*move;
    const reach=pulse(t-.38,.86,.54,1.13)+.71*pulse(age-.32,.93,.27,1.07)*(i!==0&&i%2===0);
    const lift=clamp(.33*breath+.32*inhale+.2*turn);
    const hand=follow('hand',reach+accent*.54,6.8);
    const gaze=eyelid(0);
    const pose={
      GazeX:gx,GazeY:gy,BlinkL:gaze,BlinkR:eyelid(.009),
      Nod:.61*nod+.09*inhale+.073*gaze+.29*turn,
      Look:.68*look-.21*turn,Cant:.74*roll+.065*breath,
      Breath:lift,Shoulder:.54*breath+.2*body-.27*hand,
      Bang:.38*wind(.06)-.2*inertia,Lock:.54*wind(.69)-.16*inertia,
      Plume:wind(.55),Stream:wind(1.17),Curl:wind(1.93),Tassel:.75*wind(1.13),
      Bow:.82*wind(1.51),Hem:.66*wind(2.2),Book:-.16*inhale+.12*hand,
      Elbow:.17*inhale+.45*hand,Wrist:.66*hand+.12*body,Fingers:.73*hand-.095*breath
    };
    if(key==='mini'){
      const flick=Math.max(pulse(t-gesture-.05,.22,.01,.39),.65*pulse(age-.45,.43,0,.71)*running);
      return {
        Read:.57*nod+.09*breath-.42*accent,Glance:.9*roll-.22*inertia,
        Incline:.77*look+.21*move,Torso:.34*body+.48*move+.07*inhale,
        Breath:.47*breath,Inhale:.3*inhale,Hands:.19*inhale+.23*hand-.36*accent,
        Fingers:.58*flick-.21*move,Bow:.72*wind(.42)+.22*move,
        LockL:wind(1.02)-.75*move,LockR:wind(1.54)-.79*move,
        HemL:.59*wind(1.57)+.2*flick,HemR:.54*wind(2.07)+.23*flick,
        Tie:.9*wind(1.62)-.37*move,LeafL:.31*wind(.71)+.76*flick,
        LeafR:.32*wind(1.38)+.66*follow('corner',flick,9), Edge:.91*follow('edge',flick,6.6)
      };
    }
    if(key==='threshold')Object.assign(pose,{
      Balance:.62*body-.21*breath,HairL:wave(.41)*.59+.22,HairR:wave(1.17)*.56+.32,
      Tip:wave(1.68)*.5+.31,Hem:wave(1.86)*.57,Toe:.36*reach,Shadow:.43*body-.17*reach
    });
    if(key==='menu')Object.assign(pose,{
      Fly:.83*wind(.83),Counter:-.72*wind(1.28),Waist:.45*body,
      Fingers:.62*hand+.36*turn,Book:.41*hand+.33*turn-.14*breath
    });
    if(key==='stacks')Object.assign(pose,{
      Take:.74*hand,Hand:.28*body+.21*breath-.36*hand,Wrist:.5*hand,Elbow:.51*hand-.22*breath
    });
    if(key==='atlas')Object.assign(pose,{
      Nod:pose.Nod+.25*hand,Shoulder:.42*breath-.31*hand,Tie:.83*wind(1.66),
      Wrist:.52*hand-.18*inhale,Fingers:.46*hand+.14*inhale,Ruffle:-.65*wind(2)
    });
    if(key==='mirror'&&hand>.48&&t-ringAt>2.9)ringAt=t;
    if(key==='mirror')Object.assign(pose,{
      Echo:(t-ringAt)/1.47,
      Palm:.7*hand,Fingers:-.57*follow('press',hand,5),Elbow:-.44*hand+.09*breath,
      Book:.26*body-.26*inhale,Shoulder:.4*breath+.31*hand
    });
    return pose;
  }
  return {enter,step,energy(v){level=Number.isFinite(v)?clamp(v,0):.3},
    singing(v){if(+!!v!==music){music=+!!v;change=t;}},
    lean(v){bend=v},drag(v){drag=clamp(v)},poke(){gesture=t},
    point(x,y){ptr={x:clamp(x),y:clamp(y),until:t+1.68}}};
}
