// One scene per worker. Only numeric poses, viewport dimensions and local
// artwork reach this thread. The book overlay is committed with its bitmap.
import {P2LPlayer} from './p2l.js?v=14';
import {ReaderRig} from './reader-rig.js?v=30';
import {prepareCast,perform} from './cast-motion.js?v=9';

const surface=new OffscreenCanvas(1,1);
let rig,isReader;
const failed=()=>postMessage({error:true});
surface.addEventListener('webglcontextlost',failed);
async function bytes(path){
  const response=await fetch(new URL(path,import.meta.url));
  if(!response.ok)throw Error('Stage asset unavailable');
  return response.arrayBuffer();
}
self.onmessage=async({data})=>{
  try{
    if(data.scene){
      const name=data.scene;
      if(!['threshold','menu','reader','stacks','atlas','mirror'].includes(name))throw Error('Unknown scene');
      isReader=name==='reader';
      const [runtime,art]=await Promise.all([
        bytes('p2l_runtime.wasm').then(binary=>WebAssembly.instantiate(binary,{})),
        bytes(isReader?'art/reader.p2lrt?v=11':'art/'+name+'.p2lrt')
      ]);
      const Player=isReader?ReaderRig:P2LPlayer;
      rig=await Player.fromBytes(surface,runtime.instance.exports,new Uint8Array(art));
      if(!isReader)prepareCast(rig,name);
      postMessage({ready:true});
      return;
    }
    surface.clientWidth=data.w;
    surface.clientHeight=data.h;
    surface.pixelRatio=data.dpr;
    if(isReader)rig.present(data.pose,data.leaf,data.hideBook);
    else perform(rig,data.pose);
    const bitmap=surface.transferToImageBitmap();
    postMessage({bitmap},[bitmap]);
  }catch{failed()}
};
