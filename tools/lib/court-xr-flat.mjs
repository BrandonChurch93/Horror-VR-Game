// Optional R576 cross-check against the original lead 935 archive. The
// fresh XR replay and its controls do not need the old recordings.
// node tools/lib/court-xr-flat.mjs DIR_WITH_N18_KNOCK_FILES CLATTER_DIR SNEAK_DIR
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {load} from './court-xr-live.mjs';
import {packets,crossing,ear} from './court-xr-check.mjs';
import {dt,per,sha,hash} from './listener-walk.mjs';

const eq=assert.deepEqual,[dir,loud,quiet,...extra]=process.argv.slice(2);
assert(dir&&loud&&quiet);eq(extra,[]);
const results=[];
for(const [flag,mode,folder,digest] of [
  ['on','clatter',loud,'ddaa4b06a41a4f072807a3fa8b1e75f8570d418d178243456461153a4f181dbe'],
  ['off','sneak',quiet,'6dd7c54341f1891a501e9963e71389dee687ff0e2cc8f3f3c3999de0b2a14f5a']]){
  const raw=read(join(dir,'N18-knock-'+flag+'.json.gz'));
  eq(sha(raw),digest);
  const old=JSON.parse(gunzipSync(raw)),{v,visit,plan}=load(folder,mode);
  const {id,pin,query,size}=old.header;
  eq([id,pin.game,query,size],['N18-knock-'+flag,'8ecbec4b6e2a602e7b6b7004517f0bd011d29b61',
    {mode:'live',tier:'quest',seed:19},{width:1280,height:720}]);
  // An unfinished observation has no night report, not a win.
  const brief=e=>e?[e.reason,e.caughtBy,e.endT,e.win,e.bumps]:null;
  eq(brief(old.end),flag==='on'?['caught','listener',131.25,false,1]:null);
  eq(brief(v.interruption?.result),brief(old.end));
  packets(v,plan);crossing(v,plan);ear(v,plan);
  const rows=old.trace.rules,n=rows.length;
  eq([n,rows.at(-1).slice(0,2)],[526,[7875,131.25]]);
  const foot=rows.flatMap(row=>row.at(-1).filter(e=>e.what==='steps').map(e=>[row[1],e]));
  const pads=v.beats.flatMap(r=>r.sounds.filter(e=>e.what==='steps').map(e=>[r.witness.t,e]));
  eq(foot.length,20);eq(pads.map(a=>a[0]),foot.map(a=>a[0]));eq(pads.at(-1),foot.at(-1));
  eq(pads.map(([,e])=>e.wet),foot.map(([,e])=>e.wet));
  const wake=v.beats.find(r=>r.awake.includes('listener')).witness.t;
  const pace=pads.flatMap(([t,e],i)=>foot[i][1].pace===e.pace?[]:[[t,foot[i][1].pace,e.pace]]);
  // Smooth sticks release the sprint latch to line up at the stop.
  // The two input methods do not emit the same approach footfalls.
  eq([wake,pace],[30,[[4.75,'run','sneak']]]);
  eq([rows[19][17],v.beats[19].witness.mode],['dormant','dormant']);
  eq(pads[18],[4.75,{what:'steps',pace:'sneak',x:11.45,z:31.15,wet:false}]);
  eq(foot[18],[4.75,{...pads[18][1],pace:'run'}]);
  // Do not identify the two approaches. The early footfalls have
  // actual coordinates, not just timing, and can differ on the way in.
  const footGaps=pads.map(([,e],i)=>Math.hypot(e.x-foot[i][1].x,e.z-foot[i][1].z));
  let largest=0;
  const trajectory=[];
  for(const [i,row] of rows.entries()){
    const b=v.beats[i],a=b.witness;
    eq([row[0],row[1],b.step,a.t],[per*i,dt*i,per*i,dt*i]);
    eq([a.node,a.mode,a.last,a.heard,a.player], [...row.slice(16,20),!!row[20]],'Listener '+i);
    if(a.t>=129.25){
      const gap=Math.hypot(a.guard[0]-row[2],a.guard[1]-row[3]);
      largest=Math.max(gap,largest);
      assert(gap<2e-8,'guard at '+a.t);eq(b.guardNode,row[14]);
    }
    trajectory.push([a.t,a.node,a.mode,a.last,a.heard,a.player]);
  }
  const positions=old.frames.map(({state:s,label})=>{
    const w=v.beats[s.t/dt].witness;eq(w.at,s.at,label+' Listener position');
    return [label,s.t,s.at];
  });
  eq(positions.map(p=>p[0]),['ready','crossed','sound','turn','incoming','near','answer']);
  eq(footGaps.filter(Boolean).length,18);
  results.push({mode,visit,digest,n,times:foot.map(e=>e[0]),pace,wake,lastStep:pads.at(-1),positions,
    changedFootfalls:footGaps.filter(Boolean).length,largestFootGap:Math.max(...footGaps),
    largestGuardGap:largest,listener:hash(trajectory),caught:v.interruption?.t??null});
}
console.log(JSON.stringify(results));
console.log('Compared flat and stereo',hash(results));
