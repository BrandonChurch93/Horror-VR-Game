// R658. An on-screen projection is not a clear path through a solid wall.
// Check a conservative enclosure of every piece, not the patrol's node.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Matrix4,Vector3} from 'three';
import {hash,map,sha} from './listener-walk.mjs';
import {game} from './shroud-id.mjs';
import {game as stock} from './impact-id.mjs';
const eq=assert.deepStrictEqual,w='out/work/',fmt=x=>+x.toFixed(6);
const [mode,...args]=process.argv.slice(2);
eq(args,[]);assert(['software','paired'].includes(mode));
const [s,t]=['storage','workshop'].map(k=>map.rooms.find(o=>o.id===k));
const doors=map.doors.filter(d=>[d.a,d.b].sort().join(':')==='storage:workshop');
eq(doors.length,1);
const d=doors[0];
eq([s.rects,t.rects,d.code,d.wall,d.x,d.y,d.w,map.wall],[[[12,0,30,10]],[[30,0,42,10]],'D7','v',30,5,1.4,.15]);
const first=d.y-d.w/2,ceiling=Math.min(t.ceil,s.ceil);
const edge=[d.x-map.wall/2,d.x,d.x+map.wall/2];
const envelope=rig=>{
  eq(rig.length,9);
  const corners=[];
  for(const {bounds,world,shown} of rig){
    assert(shown&&world.length===16&&[1,3].includes(bounds.length));
    const [x,y,z]=bounds.length===1?Array(3).fill(bounds[0]):bounds.map(b=>b/2);
    assert([x,y,z].every(v=>v>0));
    const M=new Matrix4().fromArray(world);
    for(const X of [-x,x])for(const Y of [-y,y])for(const Z of [-z,z])
      corners.push(new Vector3(X,Y,Z).applyMatrix4(M));
  }
  return corners;
};
function check(v){
  const shot=v.shots.find(x=>x.step===9436),q=v.log[shot.index];
  eq([v.first.seed,q.actors[2].room,q.actors[2].mode,q.player.hidden,q.game.phase,q.veil.dark,shot.shown],
    [1180,'workshop','patrol','H4','hidden',0,true]);
  const box=envelope(shot.rig);
  assert(box.every(p=>p.x>edge.at(-1)));
  const eyes=shot.draw.eyes.map(({view},i)=>{
    const [x,y,z]=view.slice(12,15);assert(x<edge[0]);
    const planes=edge.map(wall=>{
      // For x strictly beyond the plane, each requirement is a linear
      // inequality after multiplying through by (p.x-x)>0. If all corners
      // satisfy it then every point inside the transformed box does too.
      const hits=box.map(p=>{
        const u=(wall-x)/(p.x-x);
        assert(u>0&&u<1);
        return [y+(p.y-y)*u,z+(p.z-z)*u];
      });
      const height=hits.map(pt=>pt[0]),along=hits.map(pt=>pt[1]);
      assert(Math.min(...height)>0&&Math.max(...height)<ceiling);
      assert(Math.min(...along)>0&&Math.max(...along)<first);
      return [wall,Math.min(...height),Math.max(...height),Math.min(...along),Math.max(...along),first-Math.max(...along)].map(fmt);
    });
    return {i,planes};
  });
  eq([eyes.length,box.length],[2,72]);
  return {step:shot.step,parts:shot.rig.length,door:d.code,first,eyes};
}
if(mode==='software'){
  const v=JSON.parse(gunzipSync(read(w+'shroud505-live/hide-visit.json.gz')));
  eq(v.summary.game,game);console.log('Software bounds',JSON.stringify(check(v)));
}else{
  const root=w+'shroud505-cloud/',receipt=read(root+'receipt.json'),seal=JSON.parse(receipt);
  const book=JSON.parse(read(w+'pixels505.json'));
  eq([book.receipt,seal.ok,seal.errors,seal.game],[sha(receipt),true,[],game]);
  const results=[];
  for(const label of ['hide','oldHide']){
    const file=label+'/visit.json.gz',b=read(root+file),v=JSON.parse(gunzipSync(b));
    eq(seal.entries[file],[b.length,sha(b)]);eq(v.summary.game,label==='hide'?game:stock);
    const last=book.views.find(x=>x.m===label&&x.k===9436);
    const shot=v.shots.find(x=>x.step===9436);
    eq([last.lens,last.actor,last.live],[hash(shot.draw.eyes),hash(shot.rig),shot.frames[0].rgb]);
    for(const e of last.study.eyes){
      const a=e.pairs;
      eq([a.live.changed,a.shell.changed,a.loose.changed],[0,0,0]);
      for(const k of ['structure','scenery','both'])assert(a[k].changed>0);
    }
    results.push(check(v));
  }
  eq(results[0],results[1]);console.log('Paired bounds',JSON.stringify(results[0]),hash(results));
}
