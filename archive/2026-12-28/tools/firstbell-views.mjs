// R813. Two details before compositing the fade, then both full
// views on the first clear redraw. No HUD, glass or museum lighting.
// node --max-old-space-size=3900 tools/firstbell-views.mjs labels
// node --max-old-space-size=3900 tools/firstbell-views.mjs write|check out/work/firstbell570
import assert from 'node:assert/strict';
import {plates} from './crossfire-views.mjs';
import {size as n} from './crossfire-depth.mjs';
import {hash} from './lib/listener-walk.mjs';
import {matrix} from './firstbell-check.mjs';
import {delta,round} from './firstbell-run.mjs';
const eq=assert.deepStrictEqual;
const spec=[
  [1814,'Right glove at the title and on the start trigger in stereo depth at 2x',[
    ['catch/report','Right glove at the title','Depth 2×   ·   Before fade',false],
    ['catch/press','Trigger down   /   Full blackout','Depth 2×   ·   Before fade',true],
    ['catch/f1','Trigger up   /   No step yet','Depth 2×   ·   Before fade',false]]],
  [1815,'Raising the left glove between steps on Night 2 in stereo depth at 2x',[
    ['win/f2','Left glove   /   First step','Depth 2×   ·   Before fade',false],
    ['win/f18','Raising the glove   /   Step 15','Depth 2×   ·   Before fade',false],
    ['win/f19','Next frame   /   Still step 15','Depth 2×   ·   Before fade',true]]],
  [1816,'Low and raised hands with the flashlight on either side after the fade in stereo depth',[
    ['low/f22','Left glove below view','Stereo depth   ·   Fade clear',false],
    ['left/f22','Left glove raised','Stereo depth   ·   Fade clear',false],
    ['right/f22','Right glove raised','Stereo depth   ·   Fade clear',false]]]
];
// Inspection stamps from the original run. The collector verifies the
// other eleven cases too, including matching clean starts. The three
// full views all follow the same ending and show different inputs.
const expected={
  catch:['right','reach','nine14','2e78c8707ff36c48d460f66a9b689d57b969c19ab7d69fd2b44354a6bbfabc65'],
  win:['left','reach','escape','71f362997ea940b12c690d9dd61f87f9c10621405a636fa799bceb32596620eb'],
  low:['left','low','chained','8add26322b4fb2b7494ad2a748092e4479cf9744a649fa66cd09d79260375f8c'],
  left:['left','reach','chained','9889bc5bc08abbbdff01892c3abbdeca8915cf8455b62ef00eba26a90e975d39'],
  right:['right','reach','chained','15598269c92b5cf557b92e18a474215a1cdcdc373aecc4c6e55017d22ba1bb7d']
};
const picks=spec.flatMap(([,,rows])=>rows.map(([id])=>id));
const takes=spec.map(([number,,rows])=>[number,hash(rows.map(([id])=>[id,expected[id.split('/')[0]][3]]))]);
const label=(hand,mode,key)=>Object.keys(expected).find(k=>{
  const [h,m,q]=expected[k];return h===hand&&m===mode&&q===key;
});
async function collect(){
  const pool=new Map();
  const all=await matrix(null,null,(hand,mode,key,r)=>{
    const id=label(hand,mode,key)+'/'+r.notes.mark;
    if(!picks.includes(id))return;
    assert(!pool.has(id));pool.set(id,r);
  });
  eq(pool.size,picks.length);
  for(const {run:{record:{hand,mode,key},rows},stamp} of all){
    const role=label(hand,mode,key);if(!role)continue;
    eq(stamp,expected[role][3]);
    for(const q of rows){
      const mark=role+'/'+q.mark,r=pool.get(mark);if(!r)continue;
      eq([r.notes.mark,r.notes.step,r.notes.advance],[q.mark,q.k,q.n]);
      eq([q.shown.beam.on,q.contact],[true,[]]);
      const offset=round(1000*delta(q.stored,q.target));
      r.notes={...r.notes,mark,hand,mode,key,stamp,offset,curls:q.shown.curls};
      console.log('Plate',mark,offset,JSON.stringify(r.notes.marks.map(m=>m.bounds)));
    }
  }
  return pool;
}
async function page(pool,number,marks,accept){
  const frames=marks.map(id=>{
    const pair=pool.get(id);assert(pair&&pool.delete(id));
    accept(pair);return pair.notes;
  });
  if(number===spec.at(-1)[0])eq(pool.size,0);
  return {stamp:hash(frames.map(d=>[d.mark,d.stamp])),frames};
}
function confirm(number,frames){
  const [a,b,c]=frames;
  const sequence=frames.map(q=>[q.step,q.advance,q.shade[0]]);
  if(number===1814){
    eq(sequence,[[30931,1,0],[0,0,1],[0,0,.953704]]);
    eq(frames.map(q=>q.curls.left),[[0,0],[1,0],[0,0]]);
    eq(frames.map(q=>q.tip),[.352492,91.847492,.352492]);
    eq([b.offset,c.offset].map(v=>round(v/1000)),[20.490212,20.490626]);
  }else if(number===1815){
    eq(sequence,[[1,1,.907407],[15,1,.166667],[15,0,.12037]]);
    eq(frames.map(q=>q.offset),[0,0,7.957591]);
    eq(b.eyes,c.eyes);
    for(const i of [0,1])assert.notEqual(b.marks[i].feature,c.marks[i].feature);
  }else{
    eq(number,1816);eq(sequence,Array(3).fill([18,1,0]));
    eq([a.eyes,b.eyes],[c.eyes,c.eyes]);
    eq(frames.map(q=>q.hand),['left','left','right']);
    for(const q of frames)for(const m of q.marks){
      eq(q.shade,[0,false,0]);
      eq(m.scan[0].outside,q===a?['bottom']:[]);
      eq(m.count.map(v=>v>0),[q!==a,true,true]);
      eq(m.bounds[2][0]<n/2,q===c);
    }
  }
}
// Fixed lower quadrant in BOTH eyes, preserving every visible working
// glove sample. A sample is repeated in a 2 by 2 block, not interpolated.
function detail(pair,d,number){
  if(number===1816)return pair;
  const w=n/2,x=number===1814?w:0,y=w,stride=6*n,out=Buffer.alloc(pair.length);
  eq([n,pair.length],[640,n*stride]);
  for(const [eye,m] of d.marks.entries()){
    const [l,t,r,b]=m.bounds[0];
    assert(l>=x&&r<x+w&&t>=y&&b<y+w,d.mark);
    for(let j=0;j<w;j++){
      const src=(y+j)*stride+3*(eye*n+x),dest=2*j*stride+3*eye*n;
      for(let i=0;i<w;i++){
        const p=src+3*i,start=dest+6*i;
        out.fill(pair.subarray(p,p+3),start,start+6);
      }
      out.copy(out,dest+stride,dest,dest+3*n);
    }
  }
  return out;
}
await plates(spec,takes,collect,page,confirm,detail);
