// R811. Compare two redraw schedules, then two releases. These are
// depth inspections of the running game, NOT light or headset footage.
// node --max-old-space-size=3900 tools/daybreak-views.mjs labels
// node --max-old-space-size=3900 tools/daybreak-views.mjs write|check out/work/daybreak568
import assert from 'node:assert/strict';
import {plates} from './crossfire-views.mjs';
import {fixtures,visit} from './daybreak-depth.mjs';
import {size as n} from './crossfire-depth.mjs';
import {hash} from './lib/listener-walk.mjs';
const eq=assert.deepStrictEqual;
const spec=[
  [1806,'The same short Enter press clearing the alarm or leaving it on in stereo depth at 4x',[
    ['early/25200','Finger on 1   /   Ring moves to 5','Stereo depth 4×   ·   25200',false],
    ['early/25497','Redraw at 25185   /   Alarm off','Stereo depth 4×   ·   25497',false],
    ['late/25497','Redraw at 25186   /   Still on','Stereo depth 4×   ·   25497',true]]],
  [1807,'The Lamplighter on the way back to the office and lunging after contact in stereo depth',[
    ['late/30901','Lamplighter on the right','Stereo depth   ·   515 s',false],
    ['late/30930','Last step   /   Out of view','Stereo depth   ·   30930',true],
    ['late/c18','Lamplighter lunging','Stereo depth   ·   Contact +18',true]]],
  [1808,'Left glove on Restart and two releases one step apart in stereo depth at 4x',[
    ['chained/32018','Holding Restart','Stereo depth 4×   ·   32018',false],
    ['chained/32498','Held to 32489   /   Cameras out','Stereo depth 4×   ·   32498',true],
    ['escape/32498','Held to 32490   /   Restored','Stereo depth 4×   ·   32498',false]]],
  [1809,'Front doors at dawn after two and three repairs in stereo depth at 4x',[
    ['chained/d147','Two repairs   /   Locked','Stereo depth 4×   ·   Dawn +147',true],
    ['escape/d100','Three repairs   /   Falling','Stereo depth 4×   ·   Dawn +100',false],
    ['escape/d147','Three repairs   /   Chain down','Stereo depth 4×   ·   Dawn +147',false]]]
];
const expected={
  early:'f573f017cc882117f60fb0950acea46eff4a7ea87a2cdddec2766ee6bf2da7a2',
  late:'f7650abe019af0780757e31a21ea3abde4269e1b5218e81ca0df7185fe7eed8f',
  chained:'bec533563ce0101dc1938ba294eef0d167c7e039b417716c97686950135ef429',
  escape:'cf2180db9b0f4f3735a4ff5ac3e7fe90b057d67fef7a07c39419e9a74bd96583'
};
const routes=spec.flatMap(([,,rows])=>rows.map(([s])=>s));
const takes=spec.map(([number,,rows])=>[number,hash(rows.map(([s])=>[s,expected[s.split('/')[0]]]))]);
const sameView=(a,b)=>eq([a.control,a.eyes,a.guard,a.heading],[b.control,b.eyes,b.guard,b.heading]);

// One fresh run per schedule. Keep both halves of each comparison on
// one page. A mark includes its *own* route even if the step is shared.
async function collect(){
  const f=await fixtures(),pool=new Map(),stamps=new Map();
  eq(new Set(routes).size,12);
  let rays=0;
  for(const key of Object.keys(expected)){
    const names=routes.filter(s=>s.startsWith(key+'/')).map(s=>s.split('/')[1]);
    if(key==='late')names.unshift('25200');
    const r=await visit(f,key,names,({data,notes})=>{
      const mark=key+'/'+notes.mark;
      assert(!pool.has(mark));pool.set(mark,{data,notes:{...notes,mark}});
    });
    eq(r.stamp,expected[key]);stamps.set(key,r.stamp);rays+=r.rays;
  }
  const a=pool.get('early/25200').notes,b=pool.get('late/25200').notes;
  sameView(a,b);
  eq(a.marks.map(m=>[m.mask,m.depth]),b.marks.map(m=>[m.mask,m.depth]));
  eq([a.buttons[0],b.buttons[0]],[['J6',1,0,.25,true],['J6',1,0,.25,false]]);
  pool.delete('late/25200');
  console.log('Pairs',pool.size,'plus the matching keypad control. Rays',rays);
  return {pool,stamps};
}
async function page({pool,stamps},number,marks,accept){
  const frames=[],seen=[];
  for(const mark of marks){
    const r=pool.get(mark);
    assert(r&&pool.delete(mark));eq(r.notes.key,mark.split('/')[0]);
    accept(r);frames.push(r.notes);seen.push([mark,stamps.get(r.notes.key)]);
  }
  if(number===spec.at(-1)[0])eq(pool.size,0);
  return {stamp:hash(seen),frames};
}
function confirm(number,frames){
  const [a,b,c]=frames,counts=k=>frames.map(d=>d.marks.map(m=>m.count[k]??0));
  if(number===1806){
    sameView(b,c);
    eq([b.buttons[0],c.buttons[0]],[['J6',-1,-1,1,false],['J6',3,-1,15/16,false]]);
    eq(counts('J6:ring'),[[56,55],[0,0],[53,53]]);
    eq(counts('J6:green'),[[0,0],[512,517],[0,0]]);
    eq(counts('J6:dim'),[[434,426],[0,0],[506,512]]);
  }else if(number===1807){
    eq([a.time,b.step,c.phase,c.step,c.time,c.age],[515,30930,'caught',30931,515.5,18]);
    eq(frames.map(d=>d.marks.map(m=>m.lamp.shown)),[[1396,1483],[0,0],[67242,68280]]);
    eq(counts('lamp:head'),[[548,543],[0,0],[43092,43442]]);
    eq(counts('lamp:bulb'),[[145,143],[0,0],[316,650]]);
    for(const m of b.marks)eq(m.lamp.head[0],0);
    console.log('Last step',JSON.stringify(b.marks.map(m=>[m.lamp.projected,m.lamp.rigPlane.out,m.lamp.headPlane.out])));
  }else if(number===1808){
    sameView(b,c);
    eq(frames.map(d=>d.buttons[1]),[['J11',0,0,0,true],['J11',0,-1,31/32,false],['J11',-1,-1,1,false]]);
    eq(counts('J11:ring'),[[81,68],[127,124],[0,0]]);
    eq(counts('J11:red'),[[1769,1723],[1923,1926],[0,0]]);
    eq(counts('J11:green'),[[0,0],[0,0],[2046,2045]]);
  }else{
    eq(number,1809);sameView(a,c);
    eq(frames.map(d=>[d.phase,d.age]),[['dawn',147],['dawn',100],['dawn',147]]);
    eq(counts('door:chain'),[[702,699],[654,657],[733,734]]);
    eq(counts('door:lock'),[[208,208],[221,221],[104,104]]);
  }
}
// Fixed, integer, nearest-sample enlargement of the measured picture.
// Both eyes use the same window. Check the whole control, signal, ring
// or door hardware is within the detail. Never crop the pursuit.
function detail(pair,d,number){
  if(number===1807)return pair;
  const [x,y,prefix]=number===1806?[240,396,'J6:']:number===1808?[224,456,'J11:']:[240,304,'door:'];
  const w=160,z=4,out=Buffer.alloc(pair.length);
  eq([w*z,pair.length],[n,6*n*n]);assert(x>=0&&y>=0&&x+w<=n&&y+w<=n);
  for(const [eye,m] of d.marks.entries()){
    const boxes=Object.entries(m.bounds).filter(([k])=>k.startsWith(prefix));
    assert(boxes.length>=2);
    for(const [k,[l,t,r,b]] of boxes)assert(m.count[k]>0&&l>=x&&t>=y&&r<x+w&&b<y+w,k);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const from=3*((y+Math.floor(j/z))*2*n+eye*n+x+Math.floor(i/z));
      const to=3*(j*2*n+eye*n+i);
      out[to]=pair[from];out[to+1]=pair[from+1];out[to+2]=pair[from+2];
    }
  }
  return out;
}
await plates(spec,takes,collect,page,confirm,detail);
