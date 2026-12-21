// A conservative fit test, not a layout or a simulation of the player.
// node tools/lib/tablet-motion-height.mjs R505_EARLY EARLY LEFT RIGHT
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {plane} from './tablet-motion-pixels.mjs';
import {readCase} from './tablet-motion-read.mjs';
import {readControl} from './tablet-motion-control.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
const grid=Array.from({length:241},(_,j)=>j-120);
function runs(positions){
  const out=[];
  for(const h of positions){
    if(out.length&&out.at(-1)[1]+1===h)out.at(-1)[1]=h;else out.push([h,h]);
  }
  return out;
}
// Strictly the bounds of the complete surface, even the transparent
// border, against the full slab. Not a pixel overlap or sight-line test.
const separate=([l,t,r,b],[u,v,x,y])=>r<=u||b<=v||x<=l||y<=t;
export function height({v,rows}){
  const prior=hash(v.shots),n=v.eye,byStep=[];
  for(const [i,s] of v.shots.entries()){
    const d=s.frames[0].draw;
    eq(d.mode,'moving');eq(s.step,rows[i].k);
    if(!d.drawn||!d.board)continue;
    assert(rows[i].repair);
    const tablet=d.eyes.map(e=>plane(e,d.faces.slab,n).box);
    const clear=grid.filter(h=>{
      const board={...d.board,world:d.board.world.slice()};
      board.world[13]+=h/100;
      if(board.world[13]<.3)return false;
      return d.eyes.every((e,side)=>{
        const b=plane(e,board,n);
        return b.worst<=1&&separate(b.box,tablet[side]);
      });
    });
    byStep.push({k:s.step,up:rows[i].up,clear});
  }
  eq(hash(v.shots),prior);
  function intersection(list){
    assert(list.length);
    return runs(grid.filter(h=>list.every(q=>q.clear.includes(h))));
  }
  const key=v.mode==='early',wanted=key?[7203,7204,7205]:[185,196,242,243];
  const samples=Object.fromEntries(wanted.map(k=>[k,runs(byStep.find(q=>q.k===k).clear)]));
  return {mode:v.mode,positions:grid.length,count:byStep.length,all:intersection(byStep),
    up:intersection(byStep.filter(q=>q.up)),samples,series:hash(byStep)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [old,early,left,right,...more]=process.argv.slice(2);eq(more,[]);
  const key=height(await readCase('early',old,early));
  eq([key.count,key.all,key.up],[47,[],[]]);
  eq(key.samples,{7203:[[-94,-22]],7204:[[-94,-51]],7205:[[16,40]]});
  const l=height(await readControl('left',left)),r=height(await readControl('right',right));
  eq([l.count,l.all,r.count,r.all],[17,[[29,45]],17,[[26,45]]]);
  console.log('Heights',JSON.stringify([key,l,r]));
}
