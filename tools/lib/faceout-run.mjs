// R704. Keep the exact controller packets through the first hidden step.
// Record every sixty-Hz pose to the final blackout, plus the R702 win.
// DIORAMA=out/work/diorama532 GAME_ROOT=out/work/trial551 node tools/lib/faceout-run.mjs plan|run|read latched|locker
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {mode,hit,marks,tests as old} from './latched-live.mjs';
import {program,archive,dictionary,previous} from './latched-run.mjs';
import {planes,south,control} from './latched-wall.mjs';
import {candidate,current} from './faceout-build.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const ages=Array.from({length:85},(_,i)=>i);
export const tests=[0,1,6,9,12,17,18,22,27,33,38,39,40,42,45,49,55,72,84];
export const folder=id=>'out/work/faceout551-'+id;
export const baseline='c53ff289aa8fa57b741992b5411a0b4a83874bb9ce79f05d442539cbe3862854';
function surfaces(find,check,planes){
  function surface(name){
    const o=find('office_'+name);
    check(o.visible&&o.isMesh&&o.parent.name==='office','wrong room');
    const {side,transparent,depthWrite,depthTest}=o.material;
    return {side,transparent,depthWrite,depthTest,world:o.matrixWorld.toArray(),
      ...planes(o.geometry,name==='metal',check)};
  }
  return {plaster:surface('plaster'),steel:surface('metal')};
}
export function schedule(id=mode){
  if(id==='locker')return program(id);
  eq(id,mode);
  const p=program(),extra=[],after=[];
  let code=p.code,k=0;
  const once=(x,y)=>{eq(code.split(x).length,2,x.slice(0,50));code=code.replace(x,()=>y);};
  // Zero-length start press and all later timing are kept. No new
  // head or controller samples are invented for a split packet.
  for(const row of p.extra){
    const end=k+row.n;
    for(const t of [...ages.filter(t=>t>k&&t<end),end]){
      extra.push({...row,n:t-k});after.push(t);k=t;
    }
  }
  eq([0,...after.filter(t=>t<85)],ages);
  eq(after.slice(84),[85,145,179,180,240,240,255]);
  const expand=a=>a.flatMap(({n,...r})=>n?Array(n).fill(r):[{zero:r}]);
  eq(expand(extra),expand(p.extra));
  once('"after":'+JSON.stringify(p.extra),'"after":'+JSON.stringify(extra));
  once(JSON.stringify(old)+'.includes(t.catch.steps)',JSON.stringify(tests)+'.includes(t.catch.steps)');
  once("check(r.player.room==='office'&&s.head&&s.actor===0,'missing office or actor');",
    "check(r.player.room==='office'&&s.head&&s.actor===0,'missing office or actor');"+
    's.wall=('+surfaces.toString()+')(find,check,('+planes.toString()+'));');
  new Function('return '+code);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  const tail=after.map((age,i)=>i>=after.length-2?age-240:hit);
  const commands=hash([...p.rows,...extra]),script=sha(code);
  eq([commands,script],['71f50f0729a4e87818d9206cdfe54743e8ebc1e972d89eca4820eefec68b147b',
    '3f6f0d857c1c72aa94ffe56bda8072ebf71701708924aa196417488ed895627a']);
  return {...p,extra,code,ages:after,marks:[...marks,...tail],program:script,commands,latched:{...p.latched,tests}};
}
export async function reference(id){
  if(id==='locker')return previous();
  eq(id,mode);
  const q=await archive('before');eq(hash(q.store),control);
  const b=await south(q);eq(hash(b.store),baseline);return b;
}
// Identical pixels can use a storage reference only after the actual
// current capture, GL probe, PNG decode and a complete byte comparison.
export async function action(id,record=false,ref=null){
  const dir=folder(id);
  let digest,dict;
  async function prior(){
    ref??=await reference(id);dict??=dictionary(ref);return ref;
  }
  if(record)await compare(process.env.GAME_ROOT||process.cwd(),dir,[id],candidate,schedule,async v=>{
    await prior();
    eq(v.summary,current);assert(v.card.includes('SwiftShader'));
    await save(dir,[v],dict);digest=hash(v);
  });
  await prior();
  const {store,result}=await restoreBatch(dir,{order:[id],current,schedule,dictionary:dict});
  if(record)eq(hash(result[id].v),digest);
  for(const k of ['mode','version','card','iwer','query','eye','first','beats','nextBeats','interruption'])
    eq(hash(result[id].v[k]),hash(ref.v[k]),k);
  return {...result[id],store};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,...ids]=process.argv.slice(2);
  assert(['plan','run','read'].includes(op)&&ids.length&&new Set(ids).size===ids.length);
  for(const id of ids){
    const p=schedule(id);
    console.log('Plan',id,p.rows.length,p.ages.length,p.marks.length,p.commands,p.program);
    if(op!=='plan'){
      const {store}=await action(id,op==='run');
      console.log('Visit',id,hash(store),JSON.stringify(store));
    }
  }
}
