// R779. Load the unchanged game and a separate test build from pinned
// sources. The only input to the candidate is the launched body and dt.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {hash,hz,map,sha} from './listener-walk.mjs';
import {lab} from './matins-room.mjs';
import {source,load} from './soffit-room.mjs';
import {control} from './soffit-check.mjs';
import {createJamb,limits} from './jamb-contact.mjs';
const eq=assert.deepStrictEqual;
export function replace(text,before,after){
  eq(text.split(before).length,2,before);
  return text.replace(before,after);
}
export function readModule(file,digest){
  const r=source(file,digest);r.url=r.url.replace('?lintel','?jamb');
  return r;
}
export function costs(log){
  const high=[0,0,0],sum=[0,0,0];
  for(const row of log.cost)for(let i=0;i<3;i++){
    sum[i]+=row[i];high[i]=Math.max(high[i],row[i]);
    assert(row[i]<=[limits.nodes,limits.pairs,limits.contacts][i]);
  }
  return {high,sum,active:log.cost.filter(r=>r[0]).length,trace:hash(log.cost)};
}
export async function room(){
  const stock=await lab(),jamb=createJamb(stock.pool,map);
  eq(jamb.triangles,[688,337]);
  const body=readModule('../../src/game/body.js','3b1e6bb3b762dc0fa6396cd193b7d53cda486a63f23d6e732c9a62f2546e8fea');
  const game=readModule('../../src/game/game.js','4024d1b3245f5c84e761f9eba6fe801cc71dc51f328f933db5d0d69521275488');
  const controls=readModule('clink-check.mjs','8f7f6c94afb61abb89041f72326a251b3dc3a437edb14b811d1aba7837cd7d8b');
  const checks=await load({...controls,text:controls.text+'\nexport {footwork,outcome,caught};'});
  const start=body.text.indexOf('      if (blocked(nx, nz))');
  const last='      p.y += p.vy * BODY_DT;',end=body.text.indexOf(last,start)+last.length;
  assert(start>body.text.indexOf('function advanceFlying()')&&end>start&&end<body.text.indexOf('function step(i, night)'));
  const orig=body.text.slice(start,end);
  // Test the swept body before the coarse point grid. Grid physics still
  // owns every free step, every other prop and the single floor event.
  const patched=replace(body.text,orig,[
    '      if (makers[p.i].code !== "N31" || !ceramic(p,BODY_DT,s.steps,blocked)) {',
    orig,'      }'].join('\n'))+'\nlet ceramic;export function bindCeramic(fn){ceramic=fn;}';
  const {bindCeramic}=await load({...body,text:patched});
  const changed=replace(game.text,"from './body.js'","from './body.js?jamb'");
  const {makeGame}=await load({...game,text:changed});
  assert.notEqual(makeGame,stock.lib.makeGame);
  const trial={...stock,lib:{...stock.lib,makeGame}};
  const code=sha(readFileSync(new URL('./jamb-contact.mjs',import.meta.url)));
  let log;
  bindCeramic((body,dt,k,blocked)=>{
    eq([body.i,dt],[30,1/hz]);assert(log);
    const e=jamb.advance(body,dt);
    assert(!e?.refused,k+' '+e?.refused);
    log.stepped.push(k);
    log.cost.push([jamb.work.nodes,jamb.work.pairs,e?.hits.length??0]);
    if(!e)return false;
    assert(!blocked(e.end[0],e.end[2]),'response outside free grid');
    log.events.push(...e.hits.map(h=>({k,...h})));
    [body.x,body.y,body.z]=e.end;
    [body.vx,body.vy,body.vz]=e.velocity;
    return true;
  });
  return {stock,trial,checks,code,change:hash([patched,changed,code]),
    reset(){return log={events:[],stepped:[],cost:[]};},log:()=>log};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...keys]=process.argv.slice(2),f=await room();
  assert(['left','right'].includes(hand)&&keys.length&&keys.length<=2);
  for(const key of keys){
    assert(['cast','short','last','late'].includes(key));
    const r=await control(f,hand,key);
    console.log('Control',JSON.stringify({...r,work:costs(f.log()),code:f.code}));
  }
}
