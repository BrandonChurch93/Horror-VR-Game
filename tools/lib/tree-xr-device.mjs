// R556–557. Preserve the R553 reader and the controller tapes. The
// planning model mirrors one offset. The actual Touch Plus translations
// are hand-specific and the emulator's local transforms are Float32.
// Only the use pad is upright throughout these visits. This is NOT an
// orientation conversion for an arbitrary rotating controller.
// Run from the matching original checkout; see FLOWS.md.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {metaQuestTouchPlus as pad} from 'iwer/lib/device/configs/controller/meta.js';
import {hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {production,network} from './tree-xr-live.mjs';
import {examine} from './van-xr-pixels.mjs';
import {saved,controls,gesture,wholePair,replay} from './tree-xr-check.mjs';
import {run,compareRoles} from './tree-xr-replay.mjs';
import {gripOffset,modes} from './tree-xr-route.mjs';

const eq=assert.deepEqual;
eq(sha(read('node_modules/iwer/lib/device/configs/controller/meta.js')),
  '2dc34a146bd924624bd0a15bbd8e87b9b395ff54ef18cdcc04c67c03ce5df144');
eq(sha(read('node_modules/iwer/lib/device/configs/headset/meta.js')),
  '719d4871f2f5f420bdef072fb38db7f8b91a6118985e503a218e73d73de672d6');
eq(pad.profileId,'meta-quest-touch-plus');
export const shift=h=>pad.layout[h].gripOffsetMatrix.slice(12,15);
function center(h,p,q){
  eq(q,[0,0,0,1]);
  const v=shift(h);
  return p.map((x,i)=>Math.fround(x+v[i]));
}
export function rawGrips(v,p){
  const h=p.hand;
  for(const [i,r] of v.log.entries()){
    const c=r.controls[h];
    eq(r.raw,center(h,c.pos,c.rot),p.mode+' grip '+i);
  }
  return {profile:pad.profileId,offset:shift(h),raw:v.log.length,sha:hash(v.log.map(r=>r.raw))};
}
// The real input reader creates one new hand per packet. At its first
// rest() call apply the device transform in place of the planning one,
// before any body step. Keep the ray, aiming hand, buttons, stance,
// grip edge array identity, input packets, old fixture and game intact.
export function device(api,h){
  return {...api,makeHands(args){
    const hands=api.makeHands(args),seen=new WeakSet(),old=gripOffset(h);
    return {...hands,rest(wish,floor){
      const active=wish.hands.left; // use role, not a physical controller
      if(!seen.has(active)){
        assert(active&&!active.at);
        eq(active.grip,active.pos.map((x,i)=>x+old[i]));
        const next=center(h,active.pos,active.turn);
        for(let i=0;i<3;i++)active.grip[i]=next[i];
        seen.add(active);
      }
      hands.rest(wish,floor);
    }};
  }};
}
export function checked(api,v,p){
  const timing=controls(v,p),profile=rawGrips(v,p),hand=gesture(v,p);
  const ref=run(device(api,p.hand),p),path=replay(v,p,ref);
  // Tighter than the legacy comparison: require all tree geometry to
  // match bit for bit. Angles and the beam retain the R553 bounds.
  for(const f of ref.frames){
    const r=v.log[f.i];
    if(r.phase!=='night')continue;
    for(const k of ['cur','bar','inner','panel'])eq(r[k],f[k],p.mode+' '+f.i+' '+k);
  }
  return {timing,profile,hand,ref,path};
}
function rejects(v,p,ref){
  const r=v.log.find(r=>r.game.steps===p.labels.half);
  const at=r.i;
  const replace=(obj,i,a)=>obj.map((x,j)=>j===i?a:x);
  const altered=x=>({...v,log:replace(v.log,at,{...r,...x})});
  const check=delta=>replay(altered(delta),p,ref);
  // Control for each test domain: these are copies, not edits to v.
  assert.throws(()=>rawGrips(altered({raw:r.raw.map((x,i)=>i?x:x+1e-8)}),p),/grip/);
  assert.throws(()=>controls(altered({controls:{...r.controls,n:r.controls.n+1}}),p));
  assert.throws(()=>check({t:r.t+.25}));
  assert.throws(()=>check({game:{...r.game,steps:r.game.steps+1}}));
  assert.throws(()=>check({cur:{...r.cur,d:r.cur.d+.000001}}));
  assert.throws(()=>check({pulses:r.pulses+1}));
  const b=v.beats[1];
  assert.throws(()=>replay({...v,beats:replace(v.beats,1,{...b,events:[{type:'giveup'}]})},p,ref));
  return ['grip','packet','time','step','travel','use','event'];
}
export async function four(left,right){
  const build=await production(),{api}=await engine(),visits={},results=[],refs={};
  try{
    for(const mode of modes){
      const dir=(mode.startsWith('right')?right:left)+'-'+mode;
      const data=visits[mode]=saved(dir,mode),{v,plan:p}=data;
      const net=network(v,build);
      const {timing,profile,hand,ref,path}=checked(api,v,p);
      const plain=run(api,p);eq(ref.summary,plain.summary);eq(ref.beats,plain.beats);
      eq(ref.events,plain.events);eq(ref.steps,plain.steps);
      const tests=rejects(v,p,ref),photos=await examine(v,dir);
      refs[mode]=ref;
      results.push({mode,visit:data.visit,observations:data.observations,net,timing,
        version:v.version,card:v.card,path,hand,photos,profile,tests});
    }
    const pairs=[wholePair(visits.left,visits.later),wholePair(visits.right,visits['right-later'])];
    for(const [a,b] of [['left','right'],['later','right-later']]){
      for(const k of ['version','card','summary'])eq(visits[a].v[k],visits[b].v[k]);
      const l=refs[a],r=refs[b];
      eq(l.steps,r.steps);eq(l.publicResult,r.publicResult);eq(l.summary.result,r.summary.result);
      compareRoles(l.beats,r.beats,l.steps);
      compareRoles(visits[a].v.beats,visits[b].v.beats,l.steps,{browser:true});
    }
    return {build:build.summary,results,pairs};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,2);
  const result=await four(...args);
  console.log(JSON.stringify(result));console.log('Verified device and tree',hash(result));
}
