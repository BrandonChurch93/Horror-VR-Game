// R507. A disposable fifth page, NOT a recovery test for the WebGL
// renderer. Throw from the real security-camera pass at the first lift.
// Observe propagation at the caller of the compiled XR animation callback.
// Do not catch inside the game or try to finish a corrupted WebGL frame.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {sha} from './listener-walk.mjs';
import {runFor,capture} from './tablet-guard-live.mjs';
import {target,pins} from './tablet-guard-target.mjs';
import {driver} from './van-xr-live.mjs';

const eq=assert.deepEqual;
function installBoundary(){
  const api=navigator.xr,request=api.requestSession;
  const boundary=window.__guardFault={caught:0,stopped:false};
  api.requestSession=async function(...args){
    const session=await request.apply(this,args),next=session.requestAnimationFrame;
    session.requestAnimationFrame=function(fn){
      return next.call(this,function(...inputs){
        if(boundary.stopped)return;
        try{return fn.apply(this,inputs);}
        catch(err){
          if(!boundary.error||err!==boundary.error)throw err;
          boundary.caught++;boundary.stopped=true;boundary.observe(err);
        }
      });
    };
    return session;
  };
}
async function interrupt(X,C,tab,log,check){
  const find=name=>{
    const found=[...window.__motionScenes].map(s=>s.getObjectByName(name)).filter(Boolean);
    check(found.length===1,'one '+name);return found[0];
  };
  const h=window.__guardFault,board=find('xr words prompt'),scene=board.parent;
  const holder=find('xr tablet holder'),tablet=holder.getObjectByName('tablet');
  const map=board.material.map,source=map.image,old=scene.onBeforeRender;
  const read=()=>({
    visible:board.visible,world:board.matrixWorld.toArray(),pos:board.position.toArray(),
    q:board.quaternion.toArray(),scale:board.scale.toArray(),ink:map.version,
    same:source===map.image&&map===board.material.map&&scene===board.parent,
    words:structuredClone(X.state().words.promptLines)
  });
  const before=read(),writes=[];
  check(before.visible&&log.at(-1).game.steps===38,'not the visible refusal');
  const prop=Object.getOwnPropertyDescriptor(board,'visible');
  check(prop?.writable&&prop.configurable,'visibility descriptor');
  let value=prop.value,inner=null;
  Object.defineProperty(board,'visible',{configurable:true,enumerable:prop.enumerable,
    get(){return value;},set(next){writes.push(next);value=next;}});
  const fault=h.error=new Error('R507 deliberate shutter interruption');
  const result=new Promise((resolve,reject)=>{
    h.observe=err=>resolve({
      device:window.__headset.name,identity:err===fault,caught:h.caught,
      from:log.map(r=>[r.label,r.game.steps,r.prompt,r.until]),writes,before,inner,after:read()
    });
    const timer=setTimeout(()=>reject(Error('camera interruption not seen')),30000);
    const take=h.observe;h.observe=err=>{clearTimeout(timer);take(err);};
  });
  scene.onBeforeRender=function(renderer,s,camera,target){
    old.apply(this,arguments);
    check(!inner&&target?.texture&&target===renderer.getRenderTarget()&&
      tablet.children.some(m=>m.material?.map===target.texture&&m.material.map.isRenderTargetTexture)&&
      !renderer.xr.enabled&&camera.isPerspectiveCamera,'not the camera');
    inner={step:X.state().game.steps,size:[target.width,target.height],state:read(),writes:[...writes]};
    throw fault;
  };
  X.hold(true,1);C.setButtonValueImmediate(tab,1);
  const unexpected=X.after(1).then(()=>{throw Error('shutter did not throw');});
  return Promise.race([result,unexpected]);
}
export function planThrow(){
  const p=runFor('rail'),key="await toggle('lift');";
  eq(pins.rail.inputs,[p.commands,sha(p.code)]);
  eq(p.code.split(key).length,3);
  const at=p.code.indexOf(key);
  const code=p.code.slice(0,at)+'return await ('+interrupt.toString()+')(X,C,tab,log,check);'+p.code.slice(at);
  const prepare=async page=>{await page.evaluate(installBoundary);await p.prepare(page);};
  return {...p,prepare,mode:'throw',slot:'xrThrow',code};
}
export function verify(v){
  const p=planThrow(),why='Cloakroom rail: rail empty';
  eq([v.summary,v.script,v.version,v.device,v.iwer,v.query,v.commands,v.program],
    [target,target.js,'159.0.8154.6','Meta Quest 3',driver,p.query,p.commands,sha(p.code)]);
  assert(v.card.includes('SwiftShader'));
  eq([v.mode,v.eye,v.errors,v.failed,v.blocked,v.identity,v.caught],['throw',320,[],[],[],true,1]);
  eq(v.from,[['before',36,why,-1],['press',37,why,187],['refusal',38,why,187]]);
  eq([v.before.visible,v.before.same,v.before.words,v.inner.step,v.inner.size],[true,true,[why],39,[480,270]]);
  eq(v.inner.state,{...v.before,visible:false});
  eq([v.writes,v.inner.writes],[[false,true],[false]]);
  eq(v.after,v.before,'failed to put back exactly the previous warning');
  return {at:v.inner.step,writes:v.writes,identity:v.identity,caught:v.caught,before:v.before.visible,
    inside:v.inner.state.visible,after:v.after.visible,warning:v.before.words[0],ink:v.before.ink};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,out,...args]=process.argv.slice(2);eq(args,[]);assert(out&&['record','read'].includes(op));
  if(op==='record')await capture({...planThrow(),out});
  const bytes=readFileSync(out+'/exception.json');
  console.log('Restoration',JSON.stringify({...verify(JSON.parse(bytes)),sha:sha(bytes)}));
}
