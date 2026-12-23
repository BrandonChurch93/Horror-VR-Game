// R602. Project every corner of the inside hand bar. Use the game's
// separately projected instruction board. Compare both padded regions
// in each unaltered eye. These regions include background and gloves:
// equal pixels do not imply that a player could read the instruction.
// node tools/lib/lintel-grip.mjs R601_PREFIX R602_PREFIX [crate]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {camera} from './amphora-sight.mjs';
import {pair} from './lintel-check.mjs';
import {pixels} from './slat-check.mjs';
import {hash} from './listener-walk.mjs';
import {stockIntact} from './slat-live.mjs';

const eq=assert.deepStrictEqual,n=640,{long,thick}=XR.way.bar;
eq([long,thick],[.24,.035]);
const clip=(x,d)=>Math.max(0,Math.min(n,d<0?Math.floor(x*n)-2:Math.ceil(x*n)+2));
const bounds=(x,y)=>[clip(Math.min(...x),-1),clip(Math.min(...y),-1),
                     clip(Math.max(...x),1),clip(Math.max(...y),1)];
function rectangles(r,e){
  eq([r.game.phase,r.cur.kind,r.cur.mode,r.cur.open,r.inner,r.hide.on,r.hide.place],
    ['hidden','shut','out',true,r.cur.handle,true,[16.2,1.48,39]]);
  const cam=camera(r,e),pt=new Vector3(),x=[],y=[],side=[-.5,.5];
  for(const i of side)for(const j of side)for(const k of side){
    pt.set(...r.inner).add(new Vector3(i*thick,j*long,k*thick)).applyMatrix4(cam.matrixWorldInverse);
    assert(pt.z<=-cam.near);
    pt.applyMatrix4(cam.projectionMatrix);
    x.push((1+pt.x)/2);y.push((1-pt.y)/2);
  }
  const {across,down,whole,ahead}=r.inside[e];assert(ahead);
  assert(r.board?.fits&&r.lines.join(' ').includes('get out'));
  return {edge:bounds(x,y),board:bounds(across,down),whole};
}
function region(a,b,e,[x0,y0,x1,y1]){
  let changed=0,peak=0,count=0;
  for(let row=y0;row<y1;row++)for(let x=x0;x<x1;x++){
    const i=((row*2+e)*n+x)*3;
    const d=Math.max(...[0,1,2].map(j=>Math.abs(a[i+j]-b[i+j])));
    changed+=+(d>0);peak=Math.max(peak,d);count++;
  }
  eq(count,(x1-x0)*(y1-y0));
  return {count,changed,peak};
}
export async function compareRegions(a,b,first,last){
  const rows=[];
  for(const [i,s] of a.shots.entries()){
    const t=b.shots[i],r=b.log[s.index];
    eq([t.index,t.step,r.game.steps],[s.index,s.step,s.step]);
    if(!r.hide.on){
      eq(s.frames.map(f=>f.image.rgb),t.frames.map(f=>f.image.rgb),'outside '+s.step);
      continue;
    }
    const before=await pixels(first,s,n),after=await pixels(last,t,n);
    assert(before[0].equals(before[2])&&after[0].equals(after[2]));
    const eyes=[0,1].map(e=>{
      const boxes=rectangles(r,e);
      eq(rectangles(a.log[s.index],e),boxes);
      const {board,edge,whole}=boxes;
      const overlap=Math.max(0,Math.min(board[2],edge[2])-Math.max(board[0],edge[0]))*
        Math.max(0,Math.min(board[3],edge[3])-Math.max(board[1],edge[1]));
      const word=region(before[0],after[0],e,board),handle=region(before[0],after[0],e,edge);
      return {board,edge,whole,overlap,word,handle};
    });
    rows.push({step:s.step,mm:Math.round(r.cur.d*1000),eyes});
  }
  const eyes=rows.flatMap(r=>r.eyes);
  assert(eyes.length);
  const total=part=>eyes.reduce((t,e)=>[t[0]+e[part].count,t[1]+e[part].changed,Math.max(t[2],e[part].peak)],[0,0,0]);
  const report={mode:b.mode,frames:rows.length,word:total('word'),handle:total('handle'),
    notWhole:rows.filter(r=>r.eyes.some(e=>!e.whole)).map(r=>r.step),
    boundsOverlap:rows.filter(r=>r.eyes.some(e=>e.overlap)).map(r=>[r.step,...r.eyes.map(e=>e.overlap)]),rows:hash(rows)};
  console.log('Grip regions',JSON.stringify(report));
  return {rows,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [old,current,only,...args]=process.argv.slice(2);
  eq(args,[]);assert(old&&current&&old!==current);
  if(only)eq(only,'crate');
  for(const mode of only?[only]:['crate','lean']){
    const x=old+'-'+mode,y=current+'-'+mode,{base:a,trial:b}=pair(x,y,mode);
    const {report}=await compareRegions(a.v,b.v,x,y);
    eq(report.frames,mode==='crate'?13:12);
    for(const k of ['word','handle']){
      assert(report[k][0]>0,k);eq(report[k].slice(1),[0,0],k);
    }
  }
  stockIntact();
}
