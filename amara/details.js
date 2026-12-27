// Project the mirror ripple from the authored triangle at the fingertip.
const scaleFor=p=>1040/p.width;
function bind(p,mesh,x,y){
  const idx=p.meshes[mesh].indices,v=p.meshVertices(mesh),s=scaleFor(p);
  for(let j=0;j<idx.length;j+=3){
    const i=idx[j]*2,k=idx[j+1]*2,l=idx[j+2]*2;
    const ux=v[k]-v[i],uy=v[k+1]-v[i+1],vx=v[l]-v[i],vy=v[l+1]-v[i+1];
    const d=ux*vy-uy*vx,rx=x/s-v[i],ry=y/s-v[i+1];
    if(Math.abs(d)<.0001)continue;
    const b=(rx*vy-ry*vx)/d,c=(ry*ux-rx*uy)/d,a=1-b-c;
    if(Math.min(a,b,c)<-.001)continue;
    return ()=>{
      const r=p.meshVertices(mesh);
      return [(r[i]*a+r[k]*b+r[l]*c)*s,(r[i+1]*a+r[k+1]*b+r[l+1]*c)*s];
    };
  }
  return ()=>[x,y];
}
let serial=0;
export function stageDetail(p,scene){
  if(!p.canvas||scene!=='mirror')return null;
  const doc=p.canvas.ownerDocument,layer=doc.createElementNS('http://www.w3.org/2000/svg','svg');
  layer.classList.add('amr-detail');
  layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden';
  layer.setAttribute('aria-hidden','true');layer.setAttribute('viewBox','0 0 1040 594');
  layer.setAttribute('preserveAspectRatio','none');
  p.canvas.after(layer);
  const gid='amr-sheet-'+(++serial);
  const enabled=on=>{
    if(on===layer.hasAttribute('hidden'))layer.toggleAttribute('hidden',!on);
    if(layer.style.display!==(on?'block':'none'))layer.style.display=on?'block':'none';
    return on;
  };
  const init=draw=>({draw,hide(){enabled(false)},remove(){layer.remove()}});
  const finger=bind(p,4,467,141);
    layer.innerHTML=`<defs><radialGradient id="${gid}"><stop stop-color="#ffce83" stop-opacity=".58"/><stop offset="1" stop-color="#f59847" stop-opacity="0"/></radialGradient></defs>
      <g fill="none" stroke="#ffc492" stroke-width=".78"><circle stroke="none" fill="url(#${gid})" r="22"/>
      <ellipse/><ellipse stroke-width=".5" stroke-opacity=".73"/></g>`;
    const group=layer.lastElementChild;
    return init(({Echo:u})=>{
      if(!enabled(u>=0&&u<1))return;
      const [x,y]=finger();
      group.setAttribute('transform',`translate(${x} ${y}) rotate(9)`);
      group.setAttribute('opacity',Math.sin(Math.PI*Math.pow(u,.72))*.75);
      for(let j=0;j<2;j++){
        const ring=group.children[j+1],r=(1-(1-u)**2)*(j?23:34);
        ring.setAttribute('rx',r*.66);ring.setAttribute('ry',r);
      }
    });
}
