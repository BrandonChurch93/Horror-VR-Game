// R690. First accept the real observation, then change one thing on a
// private copy and require an assertion. Never write the original data.
// node tools/lib/awning-guards.mjs [recording] [R688]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {same,grip,activity,paired} from './awning-check.mjs';
import {stereo,notifications} from './awning-eyes.mjs';
import {control,open} from './awning-run.mjs';
import {schedule} from './awning-live.mjs';
import {contact,from} from './awning-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const events=v=>v.beats.flatMap(b=>b.events.map(e=>({step:b.step,t:b.witness.t,...e})));
const row=(v,k)=>v.log.find(r=>r.game.steps===k);
const shot=(v,k)=>v.shots.find(s=>s.step===k);
const rule=(v,k)=>v.beats.find(b=>b.step===k);
export function challenge({result},base){
  const labels=[],pair=paired(result);
  function reject(name,fn){
    assert.throws(fn,{code:'ERR_ASSERTION'},name);
    assert(!labels.includes(name));labels.push(name);
  }
  for(const [id,{v,observations}] of Object.entries(result)){
    const p=schedule(id),sig=hash(v),[touch,take,,slide]=p.flap;
    const test=(check,changes)=>{
      const good=check(v);
      for(const [name,change] of changes){
        const copy=structuredClone(v);
        change(copy);
        assert.notEqual(hash(copy),sig);
        reject(id+': '+name,()=>check(copy));
      }
      eq(check(v),good);eq(hash(v),sig);
    };
    if(id==='run')test(v=>same(v,base.v),[
      ['unlocked box',v=>{row(v,from).prompt='Open';}],
      ['drift at fork',v=>{row(v,from).game.x+=.001;}],
      ['stale camera view',v=>{shot(v,5809).frames[0].rgb=shot(v,7034).frames[0].rgb;}]
    ]);
    test(v=>grip(v,p),[
      ['hand moved before squeeze',v=>{row(v,touch).controls.left.pos[0]+=.001;}],
      ['false grip',v=>{row(v,take).controls.left.buttons[1]=0;}],
      ['stationary bar',v=>{shot(v,slide).edgePose[14]=28;}],
      ['wrong use count',v=>{row(v,slide).pulses++;}],
      ['opposite entry cue',v=>{
        const r=row(v,18211),verb=id==='short'?'get out':'hide in here (Campaign tent)';
        r.prompt='Left grip on the edge, drawn aside: '+verb;
      }],
      ['extra use at rest',v=>{v.log.at(-1).pulses++;}]
    ]);
    test(v=>activity(v,events(v)),[
      ['phone marked repaired',v=>{rule(v,16170).jobs[1][1]=269.5;}],
      ['lost lamp wake',v=>{rule(v,16200).events=rule(v,16200).events.filter(e=>e.type!=='wake');}],
      ['wrong visibility',v=>{const w=rule(v,18195).witness;w.sees=!w.sees;}]
    ]);
    test(notifications,[
      ['old alert still on glove',v=>{row(v,16275).tabletWords.lines[1]=row(v,5809).tabletWords.lines[1];}],
      ['old alert still drawn',v=>{shot(v,16275).draw.strip[1]=shot(v,5809).draw.strip[1];}],
      ['missing camera update',v=>{v.cameras.pop();}]
    ]);
    const at=(k,t=0)=>observations.find(a=>a.s.step===k&&(a.s.age??0)===t);
    const list=id==='run'?[[at(slide),'noFlap'],[at(take),'noGloves']]:
      id==='sneak'?[[at(16275),'noTablet'],[at(18211),'pursuer']]:
      [[at(contact,42),'live'],[at(contact,85),'again']];
    for(const [a,key] of list){
      const original=stereo(a,p),sig=sha(a.b[key]);
      for(const e of [0,1]){
        const changed=Buffer.from(a.b[key]);
        changed[((320*2+e)*640+320)*3+1]^=1;
        reject(id+': '+key+' pixel '+(e?'right':'left'),
          ()=>stereo({...a,b:{...a.b,[key]:changed}},p));
        eq(sha(a.b[key]),sig);
      }
      eq(stereo(a,p),original);
    }
  }
  eq(paired(result),pair);
  return labels;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,...extra]=process.argv.slice(2);eq(extra,[]);
  const base=await control(prior),archive=await open(dir,base),list=challenge(archive,base);
  eq(list.length,51);
  console.log('Refused',list.length,'corruptions',hash(list),JSON.stringify(list));
}
