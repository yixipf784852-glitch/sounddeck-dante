import {bindMusic} from './rhythm.js';
import {createMiniRig} from './mini-rig.js';

const atlasURL=new URL('./dante.webp',import.meta.url).href;
async function loadMesh(signal){const res=await fetch(new URL('./dante.json',import.meta.url),{signal});if(!res.ok)throw Error('asset '+res.status);return res.json()}
function cycle(time){
 const t=(time%20+20)%20,u=Math.PI*t/10;
 const smooth=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x));
 const pulse=(s,a,b,c,d)=>smooth((s-a)/(b-a))*smooth((d-s)/(d-c));
 const blink=i=>1-Math.max(...[2.06,6.27,6.74,12.48,17.54].map((v,k)=>{
   const dt=t-v-i*(k===1?.011:.007);return pulse(dt,0,.104,k===1?.19:.143,k===1?.39:.325)*(k===2?.7:1);
 }));
 const gaze=pulse(t,5.99,6.55,9.13,10.28)+.57*pulse(t,15.02,15.82,17.28,17.9);
 return {ParamEyeROpen:blink(0)*(1-.19*gaze),ParamEyeLOpen:blink(1)*(1-.17*gaze),ParamPalmGaze:gaze,
 ParamBreath:.76*Math.sin(4*u)+.18*Math.sin(7*u),ParamAngleZ:.56*Math.sin(2*u)-.38*gaze,
 ParamWrist:.26*Math.sin(3*u)+.72*pulse(t,5.7,7.42,9.31,11.6)+.52*pulse(t,14.3,16.3,17.3,19.8),
 ParamFringe:.45*Math.sin(5*u-.55)+.44*Math.sin(2*u-.46),ParamHairRoot:.63*Math.sin(3*u)+.25*Math.sin(5*u),
 ParamHairEnd:.68*Math.sin(3*u-1.25)+.27*Math.sin(5*u-1.4),ParamDepth:.82*Math.sin(u),
 ParamThread:.5*Math.sin(7*u-.92)+.42*Math.sin(3*u-1.17)};
}

// Bind the drawing to a shallow head volume in its own tilted coordinates.
// Pack depth and the pitch lever once. All parts around the eyes share the
// same surface, including the stencil. The collar and the far hair stay put.
function expressionWeights(id,x,y) {
 if(id==='Branches'||id==='Palm'||id==='Thread')return [0,0,0,0];
 const fade=v=>(v=Math.min(1,Math.max(0,v)),v*v*(3-2*v));
 const u=.962*(x-1952)+.273*(y-690),v=.962*(y-690)-.273*(x-1952);
 const joint=fade((x-1120)/460)*fade((2496-x)/175)*fade(y/155)*
    fade((1148-y)/115)*fade((530-v)/188);
 const dome=Math.max(0,1-(u/453)**2-((v+69)/618)**2);
 const nose=Math.exp(-((u-74)**2/12800+(v-125)**2/10900));
 const depth=joint*(62+298*dome+85*nose);
 const lever=joint*v;
 if(id!=='Cloak'||x<1710||x>2110||y<795||y>1050)return [depth,lever,0,0];
 const lip=(cx,cy)=>Math.exp(-.5*((x-cx)**2/1350+(y-cy)**2/1090));
 const l=lip(1847,911),r=lip(1979,950);
 return [depth,lever,-4*l+9*r,-15*l-12*r+3*lip(1911,944)];
}

function renderRig(canvas,rig,image){
 const g=canvas.getContext('webgl',{alpha:false,depth:false,stencil:true,antialias:true,powerPreference:'low-power'});
 if(!g||!g.getContextAttributes()?.stencil)throw Error('WebGL stencil unavailable');
 if(g.getParameter(g.MAX_TEXTURE_SIZE)<image.width)throw Error('atlas size');
 const program=g.createProgram();
 function shader(type,code){
  const sh=g.createShader(type);g.shaderSource(sh,code);g.compileShader(sh);
  if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));
  g.attachShader(program,sh);g.deleteShader(sh);
 }
 shader(g.VERTEX_SHADER,`
   attribute vec2 xy,uv,a,b,c;
   attribute vec4 face;
   uniform vec2 action;
   uniform vec3 k;
   uniform vec4 rect;
   varying highp vec2 t;
   void main(){
     t=uv;
     // Small rotation around the ear line with a slight three-quarter turn.
     float a=action.x*.076;
     float arc=face.x*sin(a)+face.y*(cos(a)-1.);
     vec2 pitch=vec2(-.273,.962)*arc - vec2(.0962,.0273)*face.y*sin(a);
     vec2 expression=pitch+face.zw*action.y;
     vec2 v=(xy+a*k.x+b*k.y+c*k.z+expression-rect.xy)/rect.zw;
     gl_Position=vec4(v.x*2.-1.,1.-v.y*2.,0.,1.);
   }`);
 shader(g.FRAGMENT_SHADER,'precision highp float; varying vec2 t; uniform sampler2D art; uniform bool mask; void main(){ vec4 px=texture2D(art,t); if(mask && px.a<.42)discard; gl_FragColor=px; }');
 g.linkProgram(program);if(!g.getProgramParameter(program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(program));
 g.useProgram(program);
 const [rect,k,mask,action]=['rect','k','mask','action'].map(n=>g.getUniformLocation(program,n));
 const tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);
 g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,image);
 for(const a of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,a,g.CLAMP_TO_EDGE);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.generateMipmap(g.TEXTURE_2D);
 if(g.getError()!==g.NO_ERROR)throw Error('texture upload');
 const all=[],indices=[],objects=[];
 const masks=new Set(rig.layers.map(a=>a.clip).filter(Boolean));
 for(const m of rig.layers){
   const first=indices.length,base=all.length/14;
   for(let j=0;j<m.pts.length;j+=2){
     const x=m.pts[j],y=m.pts[j+1];
     all.push(x,y,(x-m.rect[0]+m.at[0])/rig.size,(y-m.rect[1]+m.at[1])/rig.size);
     for(let i=0;i<3;i++){
       const f=m.d[i]?.at(-1);
       if(f&&(m.axes[i].endsWith('Open')))all.push(m.d[i][0][j],m.d[i][0][j+1]);
       else all.push(f?.[j]||0,f?.[j+1]||0);
     }
     all.push(...expressionWeights(m.id,x,y));
   }
   for(const i of m.indices)indices.push(i+base);
   const mult=m.axes.map((a,i)=>({a,key:i,def:rig.params[a][3],closed:a.endsWith('Open')}));
   objects.push({first,count:m.indices.length,mult,clip:m.clip,mask:masks.has(m.id)});
 }
 const verts=g.createBuffer(),tris=g.createBuffer();
 g.bindBuffer(g.ARRAY_BUFFER,verts);g.bufferData(g.ARRAY_BUFFER,new Float32Array(all),g.STATIC_DRAW);
 g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,tris);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),g.STATIC_DRAW);
 for(const [i,n] of ['xy','uv','a','b','c','face'].entries()){
   const loc=g.getAttribLocation(program,n);g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,n==='face'?4:2,g.FLOAT,false,56,i*8);
 }
 g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.enable(g.STENCIL_TEST);
 const flags=new Float32Array(3),full=[0,0,rig.w,rig.h];
 return {paint(p,view=full){
   g.viewport(0,0,canvas.width,canvas.height);g.uniform4fv(rect,view);
   g.uniform2f(action,p.ParamNod||0,p.ParamSmile||0);
   g.stencilMask(255);g.clear(g.COLOR_BUFFER_BIT|g.STENCIL_BUFFER_BIT);
   for(const m of objects){
     if(m.mask){g.stencilMask(255);g.clear(g.STENCIL_BUFFER_BIT)}
     g.stencilMask(m.mask?255:0);
     g.stencilFunc(m.clip?g.EQUAL:g.ALWAYS,1,255);g.stencilOp(g.KEEP,g.KEEP,g.REPLACE);g.uniform1i(mask,m.mask);
     flags.fill(0);
     for(const ch of m.mult)flags[ch.key]=ch.closed?1-(p[ch.a]??ch.def):(p[ch.a]??ch.def);
     g.uniform3fv(k,flags);g.drawElements(g.TRIANGLES,m.count,g.UNSIGNED_SHORT,m.first*2);
   }
 },dispose(){g.deleteTexture(tex);g.deleteBuffer(verts);g.deleteBuffer(tris);g.deleteProgram(program)}};
}

function butterfly(el) {
    const paper=el.querySelector('.hs-paper');
    if(!paper)return;
    const left=paper.cloneNode(false),right=paper.cloneNode(false);
    left.classList.add('dn-left');right.classList.add('dn-right');paper.classList.add('dn-mid');
    el.classList.add('dn-fold');el.append(left,right);
    return {
        move(t,running,energy=0){
            el.style.transform=running?'translateY('+(Math.sin(t*1.7)*2.2-3*energy)+'px)':'';
            const lean=running?Math.sin(t*1.42)*2:0;
            const angle=running?10+(21+14*energy)*(.5+.5*Math.sin(t*2.9+energy)):0;
            const common='rotate('+(-13+lean)+'deg)';
            left.style.transform=common+' perspective(280px) rotateY('+angle+'deg)';
            right.style.transform=common+' perspective(280px) rotateY('+(-angle)+'deg)';
            paper.style.transform=common;
        },
        clear(){left.remove();right.remove();el.classList.remove('dn-fold');paper.classList.remove('dn-mid');el.style.transform='';paper.style.transform=''}
    };
}

export function attachPortrait({panel,audioEl,toggleBtn,letter},signal){
 const player=panel.querySelector('[data-pane="player"]');
 const print=player?.querySelector('.dn-scenery'),motion=player?.querySelector('.fm-motion');
 const stage=player?.querySelector('.st-music-sounddeck-lyric-stage');
 if(!print||!motion||!stage||signal.aborted)return;
 const music=bindMusic(audioEl,signal);
 const sprite=toggleBtn?.querySelector('.dn-sprite');
 const mini=createMiniRig(sprite);
 let inView=false, mode='', miniUntil=0;
 const narrow=matchMedia('(max-width:767px)');
 // On phones with lyrics the cover area is collapsed and the illustration
 // lives under the lyrics. Move the same WebGL canvas between the two slots.
 const backdrop=document.createElement('div');
 backdrop.className='dn-lyric-art';
 backdrop.setAttribute('aria-hidden','true');
 stage.append(backdrop);
 let slot=print;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const plane=document.createElement('div');
 plane.hidden=true;plane.className='dn-live-plane';plane.setAttribute('aria-hidden','true');
 print.append(plane);
 const moving=()=>!signal.aborted&&!document.hidden&&!reduce.matches&&panel.dataset.theme==='haraguchi'&&motion.getAttribute('aria-pressed')==='true';
 const active=()=>!failed&&moving()&&visible&&panel.classList.contains('open')&&player.classList.contains('active')&&
    !panel.querySelector('#st-music-sounddeck-skin-overlay.open,.rr-art:not(:has(.hs-poster))')&&
    (slot!==backdrop||(stage.dataset.ln!=='paper'&&!stage.querySelector('.editing')));
 let frame=0,start=0,t=0,space,wing,visible=false,renderer,canvas,loading=false,failed=false,sleepTimer=0;
 function release(){
   renderer?.dispose();renderer=null;
   canvas?.remove();canvas=null;plane.hidden=true;
 }
 async function load(){
   if(loading||renderer||failed||!active())return;
   loading=true;
   try{
     const pic=new Image();
     const [rig]=await Promise.all([loadMesh(signal),(async()=>{pic.src=atlasURL;await pic.decode()})()]);
     if(!active())return;
     canvas=document.createElement('canvas');plane.append(canvas);
     canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;plane.hidden=true;renderer=null},{signal});
     canvas.addEventListener('webglcontextrestored',()=>{if(!signal.aborted){release();failed=false;sync()}},{signal});
     renderer=renderRig(canvas,rig,pic);
     fit();
   }catch(e){
     release();failed=true;
     if(!signal.aborted)console.warn('[DANTE] 主视觉已切回静态原画',e.message);
   }finally{loading=false}
 }
 function fit(){
   if(!canvas||!renderer)return;
   const w=Math.min(1320,Math.max(768,Math.round(slot.clientWidth*Math.min(1.6,devicePixelRatio)/3)*3));
   if(canvas.width!==w){canvas.width=w;canvas.height=w*2/3}
 }
 function tick(now){
   frame=0;
   if(!moving()||(!mode&&!active())){sync();return}
   if(!start||now-start>=32){
      const dt=start?Math.min((now-start)*.001,.09):0;
      t+=dt;start=now;
      const pose=cycle(t);
      const energy=music.apply(pose,t,dt);
      const showStage=active();
      const moonOn=Boolean(letter.isMoonLive?.());
      if(showStage&&renderer){
         renderer.paint(pose);
         plane.hidden=false;
         plane.dataset.blink=(1-pose.ParamEyeROpen).toFixed(2);
         wing?.move(t,true,energy);
      }
      if(mode){
         const miniPose=showStage?{...pose}:pose;
         if(!moonOn){
            const rest=Math.min(1,Math.max(0,1-(miniUntil-now)/680));
            const settle=rest*rest*(3-2*rest);
            if(mode==='pause'){
               miniPose.ParamEyeROpen*=1-.18*settle;miniPose.ParamEyeLOpen*=1-.18*settle;
            }else if(mode==='end'){
               miniPose.ParamEyeROpen*=1-settle;miniPose.ParamEyeLOpen*=1-settle;
               miniPose.ParamSmile+=settle*(.94-miniPose.ParamSmile);
               miniPose.ParamNod+=settle*(.38-miniPose.ParamNod);
            }
         }
         letter.frame(dt,energy,miniPose,now,audioEl.currentTime);
         mini.render(miniPose);
         if(!showStage&&mode!=='play'&&!moonOn&&now>=miniUntil){start=0;return}
      }
   }
   frame=requestAnimationFrame(tick);
 }
 function sync(){
    if(signal.aborted)return;
    const el=player.querySelector('.hs-space');
    if(space!==el){wing?.clear();space=el;wing=el?butterfly(el):null}
    const target=narrow.matches&&!stage.querySelector('.hs-poster')?backdrop:print;
    if(target!==slot){
       io.unobserve(slot);ro.unobserve(slot);
       slot=target;slot.append(plane);visible=false;
       io.observe(slot);ro.observe(slot);
    }
    const enabled=active();
    // Share one analyser and frame clock across both views. The small rig
    // is drawn with paths only, so collapsing never loads the large atlas.
    const pose=toggleBtn?.dataset.dantePose;
    const overlayOpen=Boolean(panel.querySelector('#st-music-sounddeck-skin-overlay.open'));
    const next=mini&&inView&&moving()&&!overlayOpen&&
       !toggleBtn.classList.contains('is-docked')&&['play','pause','idle','end'].includes(pose)?pose:'';
    letter.setMotion(!!next);
    if(sprite)sprite.toggleAttribute('data-still',motion.getAttribute('aria-pressed')!=='true');
    if(next!==mode){
       mode=next;
       miniUntil=performance.now()+680;
       if(!mode)mini?.hide();
    }
    music.show(enabled||mode==='play'||Boolean(letter.isMoonLive?.()));
    if(enabled){
       clearTimeout(sleepTimer);sleepTimer=0;
       load();
    }else{
       plane.hidden=true;
       wing?.move(0,false,false);
       if(renderer&&!sleepTimer)sleepTimer=setTimeout(()=>{sleepTimer=0;if(!active())release()},18000);
    }
    if(enabled||mode){
       if(!frame)frame=requestAnimationFrame(tick);
    }else{
       cancelAnimationFrame(frame);frame=start=0;
    }
 }
 const obs=new MutationObserver(changes=>{
   if(changes.some(r=>r.attributeName==='data-wave'||r.attributeName==='data-moon-live'))miniUntil=performance.now()+680;
   sync();
 });
 obs.observe(letter.root,{attributes:true,attributeFilter:['data-wave','data-moon-live']});
 for(const n of [panel,player,motion,stage,panel.querySelector('#st-music-sounddeck-skin-overlay')])
    if(n)obs.observe(n,{attributes:true,attributeFilter:['class','data-theme','aria-pressed','data-ln']});
 if(mini)obs.observe(toggleBtn,{attributes:true,attributeFilter:['class','data-theme','data-dante-pose']});
 const lyrics=player.querySelector('#st-music-sounddeck-lyric-scroll');
 if(lyrics)obs.observe(lyrics,{childList:true});
 const io=new IntersectionObserver(entries=>{
    for(const e of entries){
       if(e.target===slot)visible=e.isIntersecting;
       if(e.target===sprite)inView=e.isIntersecting;
    }
    sync();
 });io.observe(print);
 if(mini)io.observe(sprite);
 const ro=new ResizeObserver(fit);ro.observe(print);
 narrow.addEventListener('change',sync,{signal});
 reduce.addEventListener('change',sync,{signal});document.addEventListener('visibilitychange',sync,{signal});
 signal.addEventListener('abort',()=>{obs.disconnect();io.disconnect();ro.disconnect();clearTimeout(sleepTimer);cancelAnimationFrame(frame);wing?.clear();mini?.hide();release();plane.remove();backdrop.remove()},{once:true});
 sync();
}
