// R781. Isolate the sprint switch. Both hands follow the recorded paths.
// Every tilt, turn and grip sample must match, even after the earlier loss.
// node tools/lib/evensong-pair.mjs inputs
// node tools/lib/evensong-pair.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per} from './listener-walk.mjs';
import {swap} from './tins-route.mjs';
import {first,dawn,record} from './evensong-input.mjs';
import {lab} from './matins-room.mjs';
import {replay} from './evensong-run.mjs';

const eq=assert.deepStrictEqual;
export const pair=['onBeat','after'];
export function inputs(hand){
  const frames=pair.map(k=>record(hand,k));
  const [a,b]=frames;
  for(const prop of ['marks','prefixCount','prefixToHide','legs','baseEye'])eq(a[prop],b[prop],prop);
  const rows=frames.map(p=>hand==='left'?p.rows:p.rows.map(swap));
  const [early,late]=rows;
  eq(early.length,late.length);
  const edges=[],prefix=a.prefixCount;
  const digests=rows.map(hash);
  eq(hash(early.slice(0,prefix)),hash(late.slice(0,prefix)));
  let k=first;
  for(let i=prefix;i<early.length;i++){
    const x=early[i],y=late[i];
    eq(x.n,1);k+=x.n;
    if(x.left.buttons[3]!==y.left.buttons[3]){
      edges.push([k,x.left.buttons[3],y.left.buttons[3]]);
      const expected=structuredClone(y);
      expected.left.buttons[3]=x.left.buttons[3];
      eq(x,expected);
    }else eq(x,y);
  }
  eq([k,hz,per,edges],[dawn,60,15,[[43080,1,0],[43081,0,1]]]);
  eq(edges[0][0]%per,0);
  return {hand,edges,digests,commands:frames.map(p=>p.commands),turn:a.marks.free+a.legs[0][0]+a.legs[1][0]+1};
}
export function compare(runs){
  const [a,b]=runs;
  eq(runs.map(r=>r.key),pair);
  for(const key of ['hand','prefix','prefixPad','air','press','exit','free','firstClear','firstTilt','next'])
    eq(a[key],b[key],key);
  const control=inputs(a.hand);
  eq(runs.map(r=>r.commands),control.commands);
  eq(runs.map(r=>r.pad),control.digests);
  eq([a.free,a.firstClear,control.turn],[42991,43008,43133]);
  eq([a.cross,b.cross],[[43132,37.5],[43132,37.5]]);
  eq([a.strides,b.strides,a.stop,a.metres],[150,195,43141,5.6]);
  eq([a.arrival,b.arrival],[null,null]);
  eq(runs.map(r=>r.modes),[43081,43096].map(k=>[[first,'hunt'],[42496,'search'],[k,'hunt']]));
  eq([a.finish,b.finish,b.hit,b.stop,b.metres],['caught','dawn',null,dawn,8.55]);
  assert(a.hit&&a.hit.mode==='hunt'&&a.hit.rule===a.stop-1);
  return control;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...extra]=process.argv.slice(2);
  eq(extra,[]);
  if(hand==='inputs'){
    for(const h of ['left','right'])console.log('Switch',JSON.stringify(inputs(h)));
  }else{
    const pool=await lab(),runs=[];
    for(const key of pair){
      const run=await replay(pool,hand,key);
      runs.push(run);console.log('Verified',JSON.stringify(run));
    }
    const check=compare(runs);
    console.log('Matched',hash(runs),JSON.stringify(check));
  }
}
