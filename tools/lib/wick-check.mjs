// R694. Compare a fresh title-to-loss recording against R693 *before*
// inferring anything from the extra photographs. No new rules ticks.
// DIORAMA=out/work/diorama532 node tools/lib/wick-check.mjs [folder]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {observe} from './valve-glance-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {candidate,current} from './sill-build.mjs';
import {paired,handle} from './bolt-check.mjs';
import {schedule as stock} from './bolt-live.mjs';
import {cut} from './bolt-route.mjs';
import {open,previousHash} from './wick-run.mjs';
import {schedule,ages,probes,tests} from './wick-live.mjs';
import {trace} from './wick-eyes.mjs';
import {room} from './wick-track.mjs';
const eq=assert.deepStrictEqual;
const same=(a,b,id)=>eq(hash(a),hash(b),id);
const stamp='549d198f74c4af80c50f3ac12a7f331f414957049d5c0c0b111a50f0aa9ea321';
const original=stock('tablet');
const omit=new Set(probes.flatMap(s=>[s,s+'Lamp']));
const identity=s=>s.step+':'+(s.age??0);

export function compare(v,old){
  const p=schedule('tablet');
  eq([p.program,p.commands,p.eye,p.last,p.rows.length],[stamp,original.commands,640,cut,636]);
  const seen=observe(v,p,current);
  const n=p.rows.length,hit=v.log[n-1],rest=v.log[n];
  eq([hit.game.phase,hit.game.hidden,hit.result.caughtBy,hit.t,hit.rule],['entering',5,'lamp',300.75,1203]);
  for(const k of ['summary','script','version','card','iwer','device','mode','query','eye',
    'commands','before','first','beats','interruption','cameras','final'])same(v[k],old[k],k);
  // observe checks the full ordinal of each rendered exposure
  // independently. The old visit had extra diagnostic draws on approach.
  const state=({count,...rest})=>rest;
  same(v.log.slice(0,n).map(state),old.log.slice(0,n).map(state),'title through contact');
  const before=old.log.slice(n);
  eq(before.map(r=>r.catch.steps),original.ages);
  eq(v.log.slice(n).map(r=>r.catch.steps),ages);
  const history=[];
  for(const r of v.log.slice(n)){
    const age=r.catch.steps,id='held +'+age;
    eq({...r.controls,n:0},{...hit.controls,n:0},id);
    for(const k of ['game','player','rule','actors','result','reports','t','intent','pulses','last'])
      eq(r[k],hit[k],id+' '+k);
    // On the first held pose the headset finishes the current body
    // interpolation. The guard cannot move again on any later sample.
    eq([r.head,r.rig,r.hand],[rest.head,rest.rig,rest.hand],id);
    eq([r.clock,r.caught.black,r.torch.on],[hit.clock+age,age===85,r.caught.beam],id);
    const ref=before.find(q=>q.catch.steps===age);
    if(!ref)continue;
    // Sampling a still hand every tick changes the history length, not
    // a controller, a gesture, or the game. Compare the other fields.
    // Applying the fade one tick at a time instead of in a block
    // changes the final subtraction at +6 and +12 by at most one
    // Number.EPSILON. The edge and every shared image stay exact.
    const limit=age===6||age===12?Number.EPSILON:0;
    for(const k of ['cut','dark'])assert(Math.abs(r.veil[k]-ref.veil[k])<=limit,id+' '+k);
    const key=({i,count,swing,controls,veil,...q})=>({...q,controls:{...controls,n:0},
      veil:{...veil,cut:ref.veil.cut,dark:ref.veil.dark}});
    eq(key(r),key(ref),id);
    if(age>=12)eq([r.swing.v,r.swing.speed,r.swing.far],[[0,0,0],0,0],id);
    if(hash(r.swing)!==hash(ref.swing))history.push([age,r.swing,ref.swing]);
  }
  const common=v.shots.filter(s=>!s.age||original.ages.includes(s.age));
  eq(common.map(identity),old.shots.map(identity));eq(common.length,31);
  const protectedLayers=[];
  for(const [j,s] of common.entries()){
    const ref=old.shots[j],id='same '+identity(s);
    for(const k of ['step','age','actor','label','clock','drawnPose','head'])eq(s[k],ref[k],id+' '+k);
    // Only the noLamp diagnostic counts hidden meshes. The approach
    // still records the actual bulb, light, feet and head projection.
    if(s.step!==cut&&ref.lantern){
      const {parts,...pose}=ref.lantern;
      assert(parts>0);eq(s.lantern,pose,id+' lamp pose');
    }else eq(s.lantern,ref.lantern,id+' lamp');
    eq(s.draw.eyes,ref.draw.eyes,id);
    const layers=s.frames.filter(f=>!omit.has(f.mode));
    const previous=ref.frames.filter(f=>s.step===cut||['live','held','again'].includes(f.mode));
    eq(layers.map(x=>x.mode),previous.map(x=>x.mode),id);
    for(const [i,f] of layers.entries()){
      const g=previous[i];
      eq([f.rgb,f.gl],[g.rgb,g.gl],id+' '+f.mode);
      protectedLayers.push([id,f.mode,f.rgb]);
    }
  }
  const frozen=v.shots.filter(s=>s.age);
  for(const s of frozen)eq(s.draw.eyes,frozen[0].draw.eyes,identity(s));
  return {...seen,aligned:n,common:common.length,protectedLayers:protectedLayers.length,
    exact:hash(protectedLayers),history,beats:hash(v.beats),calls:v.beats.length,feeds:v.cameras.length,
    commands:p.commands,program:p.program,clock:hit.clock,contact:hit.t,black:v.log.at(-1).caught.black};
}
export async function verify(data,site,log=false){
  const {result:{tablet:a},original:old,escape,store}=data,p=schedule('tablet');
  eq([old.visit,sha(JSON.stringify(old.v)+'\n')],[previousHash,previousHash]);
  observe(old.v,original,current);observe(escape.v,stock('dash'),current);
  const replay=compare(a.v,old.v),net=network(a.v,site),run=paired({tablet:a,dash:escape});
  const grip=handle(a.v,p);
  eq(grip,handle(old.v,original));
  if(log)console.log('Replay',JSON.stringify({visit:a.visit,replay,net,common:run.packets}));
  const test=trace(a,p,log);
  // Require the exact GLB indices, not merely the right number of
  // triangles under each name. A consistent wrong mask is still wrong.
  const {groups}=await room();
  for(const o of a.observations.filter(o=>o.s.step===cut&&tests.includes(o.s.age)))
    eq(o.s.faces,groups,'locker omissions differ from the installed room');
  eq(test.rows[12].eyes.map(e=>[e.bulb,e.actor[0]]),[['inside',0],['inside',0]]);
  eq(test.rows[22].eyes.map(e=>e.actor[0]),[227080,223767]);
  const done={replay,net,run:hash(run),grip:hash(grip),test,record:hash(store),visit:a.visit,prior:old.visit};
  if(log)console.log('Wick',hash(done),test.stamp,JSON.stringify(store));
  return done;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const data=await open(process.argv[2]),site=await candidate();
  try{await verify(data,site,true);}finally{site.site.clean();}
}
