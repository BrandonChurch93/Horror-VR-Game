// Follow the actual H22 route to the last short push. Hold the controller
// still there. Only the orientation reported by the headset changes.
import assert from 'node:assert/strict';
import {mkdirSync,statfsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {pins} from './comfort-release.mjs';
import {digest} from './locker-night.mjs';
import {loadNight} from './xr-shelter-stick.mjs';
import {planExit} from './escape-live.mjs';
import {run} from './xr-shelter-screen.mjs';

// Positive angles face the grip. Keep both directions separate; the
// placement decision has memory. Include the opposite side as a control.
export const angles=[0,-15,0,8,9,10,11,12,13,14,15,16,17,16,15,14,13,12,11,10,9,8,0];
export const pictures=[0,1,8,9,10,11,17,18,19,20,22];
const eq=assert.deepEqual;
export function planLook(lab,hand){
  const p=planExit(lab,hand),route=p.commands.filter(k=>k.step<=441),stop=route.at(-1);
  eq([stop.label,stop.step,stop.grab,stop.held,stop.pulses,stop.trigger,stop.axes,stop.turn,stop.count],
     ['out-short-by-mm',441,true,true,1,false,[0,0],0,1]);
  assert(Math.abs(stop.d-.149)<1e-6);
  const more=angles.slice(1).map((n,i)=>{
    const yaw=(hand==='left'?1:-1)*n;
    return {...stop,from:441+i,step:442+i,label:'out-look-'+(i+1),gaze:yaw||0,look:stop.look+yaw*Math.PI/180};
  });
  const watch=[stop,...more].map(k=>k.label),shots=pictures.map(i=>watch[i]);
  return {...p,key:'look-'+hand,test:{...p.test,method:'look'},commands:[...route,...more],
    shots,watch,expected:digest({route,angles,pictures})};
}

// Do not alter materials, masks, geometry or camera. Sample both meshes
// after the renderer has drawn them into the eyes on the same display.
function observe(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),seen=new Set();
  hub.addEventListener('observe',({detail:o})=>{if(o.isScene||o.isWebGLRenderer)seen.add(o);});
  const check=(v,why)=>{if(!v)throw new Error('head sweep: '+why);};
  function one(items,name){check(items.length===1,name);return items[0];}
  let serial=-1,draws=[],size,device;
  function attach(){
    const renderer=one([...seen].filter(o=>o.isWebGLRenderer&&o.xr.isPresenting),'renderer');
    const scene=one([...seen].filter(o=>o.isScene&&o.getObjectByName('hiding by hand (headset only)')),'scene');
    const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
    device=gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER);
    const find=name=>{const q=[];scene.traverse(m=>{if(m.name===name&&m.isMesh)q.push(m);});return one(q,name);};
    const inner=find('way edge inside'),board=find('xr words prompt');
    check(inner.geometry.type==='BoxGeometry'&&board.geometry.type==='PlaneGeometry','geometry');
    size=[board.geometry.parameters.width,board.geometry.parameters.height];
    for(const m of [inner,board]){
      const post=m.onAfterRender;
      m.onAfterRender=function(r,room,cam){
        const val=post.apply(this,arguments);
        if(r!==renderer||!r.xr.enabled||room!==scene)return val;
        const eye=r.xr.getCamera().cameras.indexOf(cam);
        if(eye<0)return val;
        const s=window.__gameXR.state();
        if(s.game.steps<441||!s.hide.on||s.veil.cut!==0)return val;
        if(s.counts.pictures!==serial){serial=s.counts.pictures;draws=[];}
        draws.push({eye,name:m.name,order:m.renderOrder,step:s.game.steps,viewport:cam.viewport.toArray(),
          view:cam.matrixWorldInverse.toArray(),projection:cam.projectionMatrix.toArray(),
          matrix:m.matrixWorld.toArray(),color:m.material.color.getHex()});
        return val;
      };
    }
  }
  function read(s){
    check(serial===s.counts.pictures&&s.views===2&&draws.length===4,'not a complete stereo frame');
    check(s.hide.on&&s.game.phase==='hidden'&&s.way.drawn?.held&&s.words.at.prompt,'lost grip');
    return {serial,head:s.head,words:s.words,hide:s.hide,draws,size,device,turn:s.wish.turn,
      move:s.intent.move,tablet:s.game.tablet,asked:s.asked};
  }
  window.__hinge={attach,read};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,id,walk,out,hand,...extra]=process.argv.slice(2);eq(extra,[]);
  const release=pins(id),lab=await loadNight(dir,walk,release);
  try{
    const plan=planLook(lab,hand);
    console.log(plan.key,plan.expected,digest(plan),plan.commands.length,plan.watch.length,plan.shots);
    if(out!=='--plan'){
      const s=statfsSync('.');assert(s.bavail*s.bsize/1024>2101248+16384);
      mkdirSync(out,{recursive:true});
      await run(lab,plan.key,out,{plan,release,observer:observe});
      lab.m.pkg.site.clean();
    }
  }finally{await lab.close();}
  process.exit(0);
}
