// R463 · Two independent walks on the accepted VR 262 package. Observe
// H19 from closing the right grip until releasing it. One request might
// be caused by a turn rather than a pull. Do not assume a green bar is
// proof of the request, or the request is proof of having got outside.
import assert from 'node:assert/strict';
import {mkdirSync,statfsSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {original,stickReturn} from './comfort-release.mjs';
import {digest} from './locker-night.mjs';
import {loadNight} from './xr-shelter-stick.mjs';
import {plan,run} from './xr-shelter-screen.mjs';
import {recorded} from './xr-shelter-rendered.mjs';
import {dualObserver} from './escape-dual.mjs';

const eq=assert.deepEqual;
export const routes=['picture','turn'];
export const keyFor=method=>{assert(routes.includes(method));return 'curtain-'+method;};
export const oldLabel=label=>label.replace(/^out-pivot-\d+$/,'out-pivot');
export const receipts={
  picture:'877da941d260892479165089a9bd91fce4728ed5b6cfc87f925838f14d3ca81d',
  turn:'e873d486b1ceeaf745ca9c848e8d0d566ba8760b0de839c62530878b1b03c27f'
};
export const once=(rows,label)=>{
  const found=rows.filter(c=>c.label===label);
  eq(found.length,1,label);return found[0];
};
export function planCurtain(lab,method){
  eq(lab.identity.game,stickReturn.game);
  const a=plan(lab,keyFor(method)),turn=method==='turn';
  eq(a.test,{code:'H19',seed:3,hand:'right',method});
  eq(a.query,{mode:'live',tier:'quest',seed:a.test.seed,sound:0,xrlight:'left'});
  // Only repeat labels, never the command values, get a suffix. These
  // names do not participate in head pose, squeeze or locking decisions.
  const commands=a.commands.map(c=>c.label==='out-pivot'?{...c,label:c.label+'-'+c.step}:c);
  const input=digest(a.commands);
  eq(digest(commands.map(c=>({...c,label:oldLabel(c.label)}))),input);
  const start=once(commands,'out-squeeze'),end=once(commands,turn?'out-release':'out-let-go');
  const held=commands.filter(c=>c.step>=start.step&&c.step<=end.step);
  const watch=held.map(c=>c.label);
  const tags=['in-cross','in-settle',...watch,'out-end','out-settle'];
  const shots=commands.filter(c=>tags.includes(c.label)).map(c=>c.label);
  eq(shots,tags);eq(new Set(shots).size,shots.length);
  assert(held.every(c=>c.phase==='hidden'&&!c.trigger&&c.pace==='still'));
  const short=once(held,turn?'out-before':'out-short-by-mm');
  const cross=once(held,'out-cross');
  eq([short.step+1,short.pulses,cross.pulses,end.pulses],[cross.step,1,2,2]);
  eq([start.fresh,start.grab,cross.grab,end.grab],[true,true,true,false]);
  if(turn){
    for(const c of held.slice(0,-1)){
      eq([c.raw,c.axes,c.click,c.count,c.turn],[start.raw,[0,0],false,1,Number(c!==start)]);
    }
  }else assert(held.every(c=>!c.turn));
  return {...a,commands,shots,watch,input};
}
export async function history(dir,walk,base){
  const lab=await loadNight(dir,walk),results={};
  try{
    eq(lab.identity.game,original.game);
    for(const method of routes){
      const key=keyFor(method),old=await recorded(lab,base,key,true);
      eq(old.result.receipt,receipts[method]);
      const p=plan(lab,key);
      eq(old.s.plan,digest(p));
      results[method]={input:digest(p.commands),frames:old.s.views.map(v=>[v.label,v.step,v.rgb]),
        s:old.s,result:old.result};
    }
    return results;
  }finally{await lab.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,walk,out,method,...extra]=process.argv.slice(2);
  eq(extra,[]);
  if(out==='--history'){
    const old=await history(dir,walk,method);
    for(const [key,v] of Object.entries(old))console.log(key,v.input,v.result,v.frames);
  }else{
    const lab=await loadNight(dir,walk,stickReturn);
    try{
      for(const which of method?[method]:routes){
        const p=planCurtain(lab,which);
        console.log(p.key,p.input,digest(p),p.commands.length,p.shots.length,
          p.shots.map(k=>[k,once(p.commands,k).step]));
        if(out==='--plan')continue;
        assert(method,'choose one walk per recording');
        const s=statfsSync('.');assert(s.bavail*s.bsize/1024>2101248+16384,'browser working space');
        mkdirSync(out,{recursive:true});
        await run(lab,p.key,out,{plan:p,release:stickReturn,observer:dualObserver});
        lab.m.pkg.site.clean();
        console.log('Saved',join(out,p.key));
      }
    }finally{await lab.close();}
  }
  process.exit(0);
}
