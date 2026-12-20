// Fanned threads share control points. Swapping their order creates a moving
// crossing without translating the plate, time, or hit areas.
export function createThreadWeave(group, signal) {
    const make = () => document.createElementNS('http://www.w3.org/2000/svg','path');
    const silk = make(), gleam = make();
    group.replaceChildren(silk,gleam);
    group.setAttribute('stroke','url(#sd09-silk)');
    group.setAttribute('stroke-width','.5');
    group.setAttribute('opacity','.69');
    gleam.setAttribute('stroke','#b9f5f1');
    gleam.setAttribute('stroke-width','.69');
    gleam.setAttribute('opacity','.42');
    // Independent visual time. Neither a transport change nor the end of a
    // character pose resets the thread, and hidden time never accumulates.
    const speed=2*Math.PI/16;
    let phase=.32, frameId=null, previous=null;
    const {sin,cos} = Math;
    function draw(){
        const sw=sin(phase), drift=sin(phase*.73+.42);
        const ripple=cos(phase*1.48+.78);
        const k=1.12;
        const ridge=195+21*sw;
        let filaments='',highlight='';
        for(let i=0;i<11;i++){
            const f=i/10,z=f*2-1;
            const x=ridge+z*3,v=139.6+2.65*drift-z*(4.7+1.3*ripple)*k;
            const arc=sin(phase-f*2.7);
            const bendX=95+24*ripple,bendY=151-z*(7+6*drift)+3*arc;
            const coords=[
              14,109+f*37,
              49,91+f*53+5*sw, bendX,bendY, x,v,
              x+24,v+24*(v-bendY)/(x-bendX),
              255+13*drift,128-z*(17+3*sw)*k-10*drift,
              300,112-z*18+6*sw
            ].map(n=>Math.round(n*10)/10);
            const path='M'+coords[0]+' '+coords[1]+'C'+coords.slice(2).join(' ');
            if(i===1) highlight=path; else filaments+=path;
        }
        silk.setAttribute('d',filaments);
        gleam.setAttribute('d',highlight);
    }
    function tick(now){
        if(previous===null)previous=now;
        const elapsed=now-previous;
        if(elapsed>=39){
            phase+=speed*elapsed/1000;
            previous=now;
            draw();
        }
        frameId=requestAnimationFrame(tick);
    }
    function stop(){
        if(frameId!==null)cancelAnimationFrame(frameId);
        frameId=null;
        previous=null;
    }
    draw();
    signal.addEventListener('abort',stop,{once:true});
    return visible=>{
        if(!visible||signal.aborted)stop();
        else if(frameId===null)frameId=requestAnimationFrame(tick);
    };
}
