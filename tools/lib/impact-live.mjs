// R653. Reuse the title-to-rail controller recordings. After interruption
// the game stops advancing the night. Hold the actual controls in place;
// ask the same headset for the subsequent pictures on its catch clock.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sha,hash,hz,rules} from './listener-walk.mjs';
import {init,driver,earlier} from './valve-glance-live.mjs';
import {schedule as original,plans as before,controls} from './drape-live.mjs';
const eq=assert.deepStrictEqual;
export {controls};
export const pairs=['flight','again','lunge','releaseLeft','empty','patrol'];
export const order=[...controls,...pairs,...pairs.map(earlier)];
export const base=m=>pairs.find(k=>earlier(k)===m)??m;
const views={
  flight:[2640,2678,2679,2686,2701,2715,2716],
  again:[2670,2679,2681,2692,2702,2715,2716],
  releaseLeft:[2665,2678,2702,2715,2716],
  empty:[2665,2679,2700,2701],
  patrol:[2665,2679,2686,2715,2760,2761,2910,3540]
};
const lastFace=Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
eq([hz,lastFace],[60,84]);
const sequence=[1,4,6,12,16,17,18,22,42,lastFace,lastFace+1];
const ends={flight:sequence,again:sequence,releaseLeft:[22,82,85],empty:[22,82,85]};
export function schedule(mode,options={}){
  assert(order.includes(mode),mode);
  const m=base(mode);
  if(controls.includes(mode))return original(m,options);
  const p=original(m,{...options,marks:options.marks??views[m]});
  if(!ends[m])return {...p,mode};
  eq([p.caught,p.catchDelay],[true,0]);
  const after=options.marks?[1,6,22,82,85]:ends[m];
  return followCatch({...p,mode},after,['flight','again'].includes(m));
}
// Reuse the catch clock in other title-to-contact recordings. The
// cloakroom-only mask comparison is opt-in, not part of ordinary play.
export function followCatch(p,after,measure=false){
  const {mode}=p;
  eq([p.caught,p.catchDelay],[true,0]);
  assert(after.every((k,i)=>k>(after[i-1]??0)&&k-(after[i-1]??0)<=60));
  let code=p.code;
  function change(a,b){
    eq(code.split(a).length,2,a);
    code=code.replace(a,()=>b);
  }
  // The existing after-loop doesn't send a new pose or button state.
  change('"after":[]','"after":'+JSON.stringify(after));
  change('const live=liveAt.has(i);','const live=i===null||liveAt.has(i);');
  change('log.push(r);','if(i===null)r.i=log.length;log.push(r);');
  change('shots.push(await inspect(r,t,b.steps,f,p,draw));',`
      const shot=await inspect(r,t,b.steps,f,p,draw);
      if(!active){
        check(t.phase==='caught' && t.catch.steps===r.clock-interruption.clock,'end clock');
        shot.age=t.catch.steps;
      }
      shots.push(shot);`);
  // Only a stopped diagnostic, bracketed by identical held draws.
  // Observe the unattenuated image (and its own no-Listener image).
  // Never remove darkness in the live view or during a safety cut.
  if(measure){
    change("if(/enemy$/i.test(mode)){",`
        if(mode.startsWith('unveiled')){
          const dark=find('xr dark');
          check(dark.isMesh&&dark.parent.isCamera&&dark.material.opacity===r.veil.dark,'wrong veil');
          mask(dark,undo);
        }
        if(/enemy$/i.test(mode)){`);
    change("await take('again');",`
    if(r.phase==='caught'&&t.catch.steps<17){
      check(!r.caught.black&&r.fit.body.dark===0&&r.game.phase==='entering'&&r.game.hidden===${p.watchSheets?3:20},'unexpected cut');
      await take('unveiled');
      await take('unveiledEnemy');
    }
    await take('again');`);
  }
  new Function('return '+code);
  const marks=[...p.marks,...after.map(()=>p.last)];
  return {...p,mode,ages:after,measure,code,program:sha(code),marks};
}
export const managed=m=>schedule(m,controls.includes(m)?{}:{eye:640,letters:true});
export function plans(){
  const old=before(),cases={};
  eq(sha(JSON.stringify(old)+'\n'),'670b2e99ec4f694dac912a9fddebc8c2df921dafe377ecdb87169e9b71087441');
  for(const m of order){
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=managed(m);
    eq([query.mode,query.tier,query.sound,commands,program],['live','quest',0,hash(rows),sha(code)]);
    const v=cases[m]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
    const source=old.cases[base(m)];
    for(const key of ['query','eye','commands','last','caught'])eq(v[key],source[key],m+' '+key);
    if(controls.includes(m)||base(m)==='lunge')eq(v,source);
    if(base(m)!==m)eq(v,cases[base(m)]);
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  for(const [k,v] of Object.entries(doc.cases))console.log(k,v.query.seed,v.packets,v.last,v.marks.length,managed(k).ages??[]);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),order.length);
}
