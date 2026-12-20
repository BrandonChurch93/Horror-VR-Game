// R489: exact controller changes for a closer tap turn, not a save.
// The two original recordings are optional witnesses, never game state.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {compress,expand,format,pick,readTape} from './night-xr-tape.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual,path='tools/lib/early-xr-inputs.json';
const loss='3d7d1affb66bfed273fa784109364ab0ab419cce8e15b4245765b03c31ca69b8';
const original='8e39c30ea894ef2fdb38bd8394a0fba41d8efbf93aaa1038c87c7ebfe4e76834';
export function encodeNear(a,b){
  const {tape,rows}=readTape();
  eq([a.record,b.record,a.offset,b.offset],[loss,tape.source[1],tape.offset,tape.offset]);
  eq([a.mode,b.mode,a.first.seed,b.first.seed,a.first.brain,b.first.brain],['near','tent',32,32,null,null]);
  const index=(v,tag)=>{
    const found=v.rows.flatMap((r,i)=>r.label===tag?[i]:[]);
    eq(found.length,1,tag);return found[0];
  };
  const start=index(a,'sink')+1,end=index(a,'back'),standing=index(b,'back');
  const controls=a.rows.slice(0,index(a,'interruption')+1).map(pick);
  const mid=controls.slice(start,end);
  eq(hash(controls),original);eq(rows,b.rows.slice(0,index(b,'end-night')+1).map(pick));
  eq(controls.slice(0,start),rows.slice(0,start));
  eq(controls.slice(end),rows.slice(standing,standing+controls.length-end));
  return {base:tape.controls,record:a.record,start,standing,controls:hash(mid),rows:compress(mid)};
}
// Use 1 sneak + 43 walk steps. Delays in the neutral, released pad
// sample before the next rule read are a consequence of the arrival
// step. Never move the squeeze or the release relative to the pull.
export function routes(){
  const {tape,rows}=readTape(),near=JSON.parse(read(path)),middle=expand(near);
  eq(read(path,'utf8').trimEnd(),format(near));
  eq([near.base,near.record,near.controls,near.start,near.standing,middle.length],
    [tape.controls,loss,hash(middle),545,574,33]);
  eq([hz,per,rules.player.sneak,rules.player.walk],[60,15,1,2]);
  const slow=[...rows.slice(0,near.start),...middle,...rows.slice(near.standing)];
  const late=slow.slice(0,609);eq(hash(late),original);
  const rise=near.start+middle.length-2,adjusted=rise+1,back=rise+2;
  const request=back+20,pending=request+1;
  const check=r=>[r.n,...r.left.axes.slice(2),r.right.buttons[3],r.left.buttons[1]];
  eq([rise,adjusted,back,request,pending].map(i=>check(slow[i])),
    [[1,0,.5,1,0],[14,0,.5,0,0],[36,0,1,0,0],[1,0,0,0,1],[11,0,0,0,0]]);
  const early=slow.slice();
  const full=slow[back];
  eq(slow[adjusted],{...full,n:14,left:{...full.left,axes:[null,null,0,.5]}});
  early[adjusted]={...full,n:7};
  const elapsed=(list,i)=>list.slice(3,i+1).reduce((n,r)=>n+r.n,0);
  const left=list=>per-1-(elapsed(list,request)-1)%per;
  eq(left(slow),slow[pending].n);
  early[pending]={...slow[pending],n:left(early)};
  eq(early[pending].n,3);eq(early[pending+1],{...early[pending],n:1});
  eq(elapsed(early,pending),elapsed(rows,pending-4));
  eq(early.slice(pending+1),rows.slice(pending-3));
  return {tape,near,standing:rows,late,early,rise,adjusted,back,request,pending};
}

// The visit only needs the two original records to supply the same
// annotation positions and the held, neutral post-night samples. No
// recorded state, rule inputs, audio or requests enter the page.
export const marks=['adjusted','back','middle',...Array.from({length:8},(_,i)=>'turn-'+(i+1)*22.5),
  'approach','stall','pull-contact','pull-grip','pull-80','pull-160','pull-short','pull-request',
  'pull-pending','pull-accepted','enter-stall-1','enter-stall-3','enter-stall-5','sheltered',
  'waiting','past-catch','watch-23326','watch-23376'];
export function annotated(a,b){
  const {early,near,standing,back,pending}=routes();
  eq(encodeNear(a,b),near);
  const labels=[...a.rows.slice(0,back),...b.rows.slice(near.standing)].map(r=>r.label);
  eq([labels[back],labels[pending],labels[early.length-1],labels.at(-1)],['back','pull-pending','end-night','report']);
  const full=[...early,...b.rows.slice(standing.length).map(pick)];
  const after=labels.indexOf('waiting')+1;
  eq([labels[after],full[after].n],['',hz]);labels[after]='past-catch';
  for(const tag of marks)eq(labels.filter(l=>l===tag).length,1,tag);
  eq(full.length,labels.length);
  return full.map(({n,head,left,right},i)=>({n,label:labels[i],head,left,right}));
}
