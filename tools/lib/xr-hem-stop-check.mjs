// R425, VR 231. Read the three original histories only. A passing table of
// actions does not say whether the player's hand was still with the cloth.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const folder=process.argv[2];
assert(folder,'pass the directory with all three VR 231 xrown files');
const first='03269a80311f6cbb9f3be5c39b463bd61d316f24';
const last='57f9bf9d4c07f3e0410757076ca17fbe087535a1';
const inputs=[
 ['before',first,'05ecb02a477a1a194b15a6aa5b7fabc1c346d1c9c3e2661307efba399a16eae0'],
 ['control','418086661aa015a24dda4e85abca693a764f5fa3','b3871efd3f660fbdb52993a0e6fdfd8a76f856d123f9af16c5cf15ecc93ef941'],
 ['after',last,'a150d21066ef3573fc9cba7bf4d1d2e51ec7ad3af344729023843dab12e9d85c']
];
const eps=1e-8,near=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<eps,a+' != '+b);
const signal=p=>p.phase==='free'&&p.use;
const path=r=>r.pictures.map(p=>[p.tag,p.n,p.steps,p.stick,p.pace,p.cross,p.holding,p.padStill]);
const actions=r=>r.pictures.map(p=>[p.focus,p.held,p.use,p.pulses,p.pull]);
const id=r=>JSON.stringify([r.group,r.run,r.hand]);
const data=inputs.map(([name,xr,sha],i)=>{
 const b=gunzipSync(readFileSync(join(folder,'xrown-'+name+'.json.gz')));
 assert.equal(createHash('sha256').update(b).digest('hex'),sha);
 const g=JSON.parse(b);
 assert.deepEqual([g.xr,g.base,g.dirty],[xr,i===2?last:first,false]);
 assert.deepEqual(g.replaced,['data/rooms.json',...(i===1?
  ['body','fix','hands','hide','input','numbers','way'].map(k=>'src/xr/'+k+'.js'):[])]);
 assert.deepEqual([true,false,null].map(t=>g.lines.filter(l=>l.ok===t).length),[[16,22,22],[26,12,22],[38,0,22]][i]);
 assert.equal(g.runs.length,200);assert.equal(new Set(g.runs.map(id)).size,200);
 return g;
});
function measure(rows){
 const over=[],slow=[],contact=[],plain=[],stops=[];
 let events=0,other=0,taps=0,later=0,seen=0;
 for(const [i,r] of rows.entries()){
  const p=r.pictures,original=data[0].runs[i];
  assert.equal(id(r),id(original));assert.deepEqual(path(r),path(original));
  assert.equal(r.thrown,0);seen+=p.length;
  if(r.group.startsWith('not the hem,')){
   other++;assert.deepEqual(actions(r),actions(original));continue;
  }
  const indices=p.flatMap((q,n)=>signal(q)?[n]:[]);
  assert(indices.length<=1);
  if(r.group==='the slow walk'){
   // Take these results from contact and use transitions, not the textual note.
   const loss=p.findIndex((q,j)=>j>0&&p[j-1].held&&!q.held&&q.phase==='free'&&!q.pulses);
   assert((loss>=0)!==!!indices.length);
   if(loss>=0)assert.equal(loss,r.lost.picture);
   slow.push([r.hand,indices.length,loss]);
  }
  if(['arm alone','arm alone, a thing in the hand','a real step in the room'].includes(r.group)){
   const mm=parseInt(r.run,10);
   assert([199,200,201].includes(mm));assert.equal(indices.length,Number(mm>=200));
   plain.push(mm);
  }
  for(const q of p)if(q.use&&q.phase!=='free')later++;
  if(!indices.length)continue;
  const j=indices[0],q=p[j];
  assert(q.held&&q.pulses===1&&q.focus==='H19');events++;
  if(!q.aKnown||q.a<=0||q.w<=0)taps++;
  if(q.earned===null)continue; // before and the earlier design did not track this
  assert(q.aKnown&&q.a>0&&q.w>0);
  near(q.pull,.2);near(q.earned,.2);
  // A new grip can begin farther along than the old one. Rebase, rather
  // than subtracting 200 mm from an absolute coordinate at the request.
  let k=j;while(k&&p[k-1].held)k--;
  assert(k<j);const start=p[k];
  near(start.pull,0);
  // An unchanged request flag could also mask a short stroke. Check signed
  // travel before clipping it, and compare with the last real body sample.
  let prev=j-1;while(prev>=k&&!p[prev].n)prev--;
  assert(prev>=k&&q.n===1&&p[prev].held&&q.steps===p[prev].steps+1);
  const previous=p[prev];
  near(q.world-previous.world,q.w);near(q.arm-previous.arm,q.a);
  // Crossing the stop in the last sample is not the same as asking the
  // player to keep moving after the curtain has already stopped.
  const priorTravel=previous.world-start.world;
  near(previous.pull,Math.min(.2,Math.max(0,priorTravel)));
  assert(previous.earned!==null&&previous.earned<.2);
  const travel=q.world-start.world;
  assert(travel>=q.pull-eps);
  const excess=Math.max(0,travel-q.pull);
  near(excess,q.past);
  if(excess>eps)over.push(excess);
  stops.push({hand:r.hand,prior:priorTravel>=.2-eps,excess});
  if(r.group==='let go and taken again'){
   near(start.world,.1);near(excess,0);contact.push(r.hand);
  }
 }
 assert.equal(other,72);assert.equal(plain.length,18);assert.equal(seen,4812);
 assert.equal(slow.length,16);
 const lost=slow.filter(([,uses])=>!uses).length;
 return {events,taps,later,other,seen,lost,contact,over,stops};
}
for(const [i,g] of data.entries()){
 const s=measure(g.runs);
 assert.deepEqual([s.events,s.taps,s.later,s.lost],[[94,34,38,0],[64,18,0,10],[52,0,0,10]][i]);
 console.log(inputs[i][0],s.events,'H19 requests;',s.taps,'without a positive arm and world step;',
  s.later,'later trigger levels;',s.lost,'of 16 slow-walk grips lost;',s.other,'other paths unchanged');
 if(i!==2)continue;
 assert.deepEqual(s.contact.sort(),['left','right']);
 const rounding=s.over.filter(x=>Math.abs(x-.001)<eps).length;
 assert.equal(s.over.length,30);assert.equal(rounding,6);near(Math.max(...s.over),.3);
 const atLeast100=s.over.filter(x=>x>=.1-eps).length;assert.equal(atLeast100,16);
 console.log(s.over.length,'past the stop;',rounding,'by 1 mm;',atLeast100,'by at least 100 mm; largest travel beyond stop (mm)',Math.round(1000*Math.max(...s.over)));
 for(const hand of ['left','right']){
  const rows=s.stops.filter(v=>v.hand===hand);
  const exact=rows.filter(v=>v.excess<=eps),past=rows.filter(v=>v.excess>eps);
  const prior=past.filter(v=>v.prior),crossed=past.filter(v=>!v.prior);
  assert(exact.every(v=>!v.prior));
  assert.deepEqual([rows.length,exact.length,crossed.length,prior.length,prior.filter(v=>v.excess>=.1-eps).length],[26,11,4,11,8]);
  console.log(hand,exact.length,'at stop,',crossed.length,'crossed on final step,',prior.length,'cloth already stopped');
 }
}
// Challenge original observations while leaving all grades and notes alone.
for(const change of ['still hand','false rest','stale grip','missing sample','false world step','false arm step','early stop']){
 const rows=structuredClone(data[2].runs),r=rows.find(v=>v.group==='let go and taken again');
 const q=r.pictures.find(signal);
 if(change==='still hand')q.a=0;
 if(change==='false rest')q.world-=.01;
 if(change==='stale grip')r.pictures[r.pictures.findIndex(signal)-1].held=false;
 if(change==='missing sample')r.pictures.pop();
 if(change==='false world step')q.w+=.02;
 if(change==='false arm step')q.a+=.02;
 if(change==='early stop')r.pictures[r.pictures.findIndex(signal)-1].pull=.2;
 assert.throws(()=>measure(rows),assert.AssertionError);
 console.log('Rejected',change);
}
