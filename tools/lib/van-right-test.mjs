// Read-only adverse checks. Modify independent copies only, never the
// photographs or a running game. Arguments are the same as van-right-pair.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {hash} from './listener-walk.mjs';
import {packets} from './van-xr-read.mjs';
import {right} from './van-right-route.mjs';
import {at,images,bands,view,row} from './van-right-read.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {pane,corners} from './van-right-field.mjs';
import {pair,together,baseline,behavior} from './van-right-pair.mjs';

export async function test(...args){
  const eq=assert.deepEqual,failed=[],positive=[];
  const {a,b,o,result}=await pair(...args);
  const seal=()=>[a,b,o].map(({v,photos})=>[hash(v),hash(photos)]);
  const before=seal();
  function bad(name,edit,check,src=b){
    const tmp=structuredClone(src);
    edit(tmp);assert.throws(()=>check(tmp),{name:'AssertionError'},name);
    failed.push(name);
  }
  const check=q=>together(a,q),timeline=q=>packets(q.v,q.route);
  assert.throws(()=>together(a,b,{strictTitle:true}),/observations at packet 0/);
  positive.push('whole title comparison remains non-exact');
  eq(result.matched.title.fullMatch,false);
  for(const [name,edit] of [
    ['other warmup capture',q=>q.record='1'.repeat(64)],
    ['different initial hand height',q=>q.v.log[0].fit.lowest.left+=.00001],
    ['wrong initial curl',q=>q.v.log[0].fit.curls.right[0]+=.01],
    ['initial controller mismatch',q=>q.v.log[0].controls.left.pos[0]+=.001],
    ['delayed gloves',q=>q.v.log[1].gloves='blocks'],
    ['gloves lost in play',q=>q.v.log[180].gloves='blocks'],
    ['changed glove after launch',q=>q.v.log[2].fit.lowest.left+=.00001]
  ])bad(name,edit,check);
  for(const [name,edit] of [
    ['second hand lost',r=>r.wish.hands=1],
    ['eye lost',r=>r.views=1],
    ['no tracking',r=>r.seen='hidden'],
    ['changed grip',r=>r.controls.left.buttons[1]=1],
    ['wrong angle',r=>r.controls.head[3]+=.1],
    ['changed duration',r=>r.controls.n++],
    ['body step',r=>r.game.steps++],
    ['clock drift',r=>r.clock++],
    ['extra drawing',r=>r.count++]
  ])bad(name,q=>edit(at(q,3582)),timeline);
  for(const [name,edit] of [
    ['wrong device',q=>q.v.device='other'],
    ['wrong renderer',q=>q.v.card='different'],
    ['wrong route',q=>q.v.commands=q.v.tape],
    ['missing picture',q=>q.v.shots.shift()],
    ['extra frame',q=>q.v.shots[1].frames.push(q.v.shots[1].frames[0])],
    ['moved projection',q=>q.v.shots.find(s=>s.step===3582).head[0].push([1,1])],
    ['unmatched repeat',q=>q.v.shots[0].frames[2].image.rgb='0'.repeat(64)],
    ['moved guard',q=>q.v.beats.at(-1).witness.guard[1]+=.01],
    ['different wake',q=>q.v.beats[5].awake.push('listener')],
    ['heard noise',q=>q.v.beats[241].witness.heard=60],
    ['wrong patrol',q=>q.v.beats[260].witness.mode='patrol'],
    ['different light',q=>at(q,3582).player.flashlight=true],
    ['early leave',q=>q.v.beats[260].input.leave=true],
    ['lost prompt',q=>at(q,3582).lines=[]],
    ['hand mismatch',q=>at(q,4380).fit.inRig.right[0]-=.01],
    ['moved eye',q=>at(q,3582).head.z+=.01],
    ['early fade',q=>at(q,3582).veil.dark=1],
    ['changed camera',q=>at(q,3582).rig.yaw+=2],
    ['moving shell',q=>at(q,3582).hide.place[0]-=.1],
    ['second opening',q=>at(q,3477).hide.side={}],
    ['invisible right rule',q=>at(q,3582).hide.side=null],
    ['new catch',q=>q.v.final.result={reason:'caught'}]
  ])bad(name,edit,check);
  for(const [name,edit] of [
    ['wrong archived visit',q=>q.record='1'.repeat(64)],
    ['sprint packet unpinned',q=>q.v.commands=q.v.tape],
    ['old exit instead of entry',q=>at(q,3460).last.mode='out'],
    ['moved control after entry',q=>at(q,3582).controls.left.pos[0]+=.01],
    ['changed head position',q=>at(q,3582).controls.head[0]+=.01],
    ['earlier AI event',q=>q.v.beats[238].witness.mode='hunt'],
    ['altered grip picture',q=>q.v.shots.find(s=>s.step===3460).frames[0].image.rgb='0'.repeat(64)],
    ['false downward sighting',q=>view(q,3582).eyes[0].changed=1]
  ])bad(name,edit,q=>baseline(q,a),o);
  for(const [name,edit] of [
    ['lost glove',q=>at(q,4380).fit.leftShown=false],
    ['left below floor',q=>at(q,4380).fit.lowest.left=.04],
    ['right below floor',q=>at(q,4380).fit.lowest.right=.04],
    ['floor offset',q=>at(q,4380).fit.floor+=.001],
    ['exit text too high',q=>at(q,3582).board.y+=.01],
    ['wrong wall',q=>at(q,3582).board.wall='front'],
    ['covered search',q=>view(q,3582).black=true],
    ['wrong eye height',q=>at(q,4395).head.y=.3],
    ['left grip off target',q=>at(q,4500).hand[0]-=.001],
    ['stuck grip',q=>at(q,4502).controls.left.buttons[1]=1],
    ['folded shell',q=>at(q,4380).hide.side.soft.under+=.001],
    ['dark end',q=>at(q,4590).veil.dark=.5]
  ])bad(name,edit,behavior);
  for(const e of [0,1]){
    bad('forged corner '+e,q=>at(q,3435).inside[e].whole=true,q=>corners(at(q,3435),e));
    bad('wrong lens '+e,q=>at(q,3460).inside[e].across[1]-=.005,q=>corners(at(q,3460),e));
  }
  const k=3582,s=b.v.shots.find(u=>u.step===k),n=b.v.eye,r=at(b,k);
  const [withActor,empty,repeat]=await images(b,k);
  assert(withActor.equals(repeat));
  const get=f=>read(join(b.dir,f));
  for(const f of ['rgb','webp']){
    const copy=structuredClone(s);copy.frames[0].image[f]='f'.repeat(64);
    await assert.rejects(()=>unpack(copy,get,n),{name:'AssertionError'});failed.push('changed '+f);
  }
  for(const e of [0,1]){
    const pixels=Buffer.from(repeat);pixels[e*n*3]^=1;
    assert.throws(()=>score(withActor,empty,pixels,n,s.head,r.rays),{name:'AssertionError'});
    failed.push('one changed pixel on restore in eye '+e);
    const got=pane(r,e,repeat,pixels,n),untouched=pane(r,1-e,repeat,pixels,n);
    eq([got.different,got.footprintsOut,untouched.different],[1,1,0]);
    positive.push('isolated one outside pixel in eye '+e);
  }
  const moments=result.trial.snapshots;
  eq(moments.map(s=>s.step),moments.map((_,i)=>3582+i*15));
  eq(row(view(b,k)),moments[0]);eq(bands(moments),result.trial.search);
  // Make the two eyes disagree at one time and include a missing moment.
  const list=[0,1,2,4].map(i=>({t:1+i/4,clears:[true,i!==1],diff:[1,i===1?0:1],inside:[0,0]}));
  const stats=bands(list);
  eq([stats.any.n,stats.both.n,stats.overHead.n,stats.oneContrast.n,stats.bothContrast.n,
    stats.bothContrast.groups.length,stats.any.groups.length],[4,3,0,1,3,3,2]);
  positive.push('one eye is not two','a missing moment splits the group');
  eq(before,seal());eq(new Set(failed).size,failed.length);
  assert.throws(()=>right('sprint'),{name:'AssertionError'});failed.push('wrong visit selector');
  return {refused:failed.length,controls:positive.length,failed,positive,identical:before};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  assert.equal(process.argv.length,7);console.log(JSON.stringify(await test(...process.argv.slice(2))));
}
