// R684. A clear centre and an unchanged head do not mean that the
// hands stayed in view. Read the original output of wrist-sight.mjs.
// node tools/lib/wrist-palms.mjs path/to/sight.log
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {proof} from './wrist-check.mjs';
import {playback} from './wrist-motion.mjs';
import {end,impact,sampled,size as n} from './dusk-replay.mjs';
import {coverage} from './dusk-exposure.mjs';
import {trace} from './wrist-sight.mjs';

const eq=assert.deepStrictEqual;
const instants=[-1,...sampled],pairs=[['A','B'],['S','C']];
const sum=o=>Object.values(o).reduce((s,x)=>s+x,0);
function evidence(file,report){
  const lines=readFileSync(file,'utf8').split('\n');
  const get=key=>lines.filter(s=>s.startsWith(key+' {')).map(s=>JSON.parse(s.slice(key.length+1)));
  const rows=get('Pose'),views=get('View'),checks=get('Screen'),result=get('Measured');
  eq(result.length,1);const [r]=result;
  eq(lines.filter(x=>x.startsWith('Sight ')),['Sight '+hash(r)]);
  eq([r.visits,r.poses,r.views,r.checks],[report.visits,hash(rows),hash(views),hash(checks)]);
  eq(views.map(v=>v.k),instants);eq(checks.map(c=>[c.x,c.y]),pairs);
  eq(rows.map(t=>t.k),Array.from({length:end+2},(_,j)=>j-1));
  for(const row of rows){
    eq(row.recorded,instants.includes(row.k));
    for(const p of row.pairs)eq(p.map(e=>e.i),[0,1]);
    if(row.k>=0)eq(row.pairs[0],row.pairs[1]);
  }
  return {rows,views,checks,sight:hash(r)};
}
// Keep intervals inclusive. A sample at -1 belongs to the run, not the
// flash. A gain in the other eye, hand or interval cannot offset a loss.
function spans(ticks){
  const out=[];
  for(const k of ticks){
    const v=out.at(-1);
    if(v&&v[1]+1===k)v[1]=k;else out.push([k,k]);
  }
  return out;
}
function classify({hits,area,changed}){
  assert([hits,area,changed].every(Number.isSafeInteger)&&hits>=area&&area>=changed&&changed>=0);
  if(!hits)return 'no projection';
  if(!area)return 'behind another part';
  return changed?'different RGB':'unchanged RGB';
}
function assess(p,rows,views,check){
  const [x,y]=pairs[p],hands=[];
  eq([check.x,check.y,check.clear],[x,y,!check.flags.length]);
  for(const eye of [0,1])for(const hand of [0,1]){
    const missing=[],samples=[],lane=2*hand+1;
    for(const {k,pairs:both} of rows){
      if(k<0)continue;
      const {old,test}=both[p][eye];
      const before=old.arms[lane],after=test.arms[lane];
      assert([before,after].every(v=>Number.isSafeInteger(v)&&v>=0));
      if(before&&!after)missing.push(k);
    }
    for(const {k,versions:v} of views){
      if(k<0)continue;
      const a=v[x].eyes[eye].hands[hand],b=v[y].eyes[eye].hands[hand];
      const {old,test}=rows[k+1].pairs[p][eye];
      eq([old.arms[lane],test.arms[lane]],[a.area,b.area]);
      const was=classify(a),now=classify(b);
      if(was==='different RGB'&&now!==was)samples.push({k,now});
    }
    hands.push({eye,hand,missing:spans(missing),samples});
  }
  return {x,y,headAndMotion:check.clear,hands,
    clear:check.clear&&!hands.some(t=>t.missing.length||t.samples.length)};
}
// Isolate each hand in each eye. Include a one-tick hole between taps,
// an off-screen hand, identical colours and a loss already in the game.
function challenge(){
  const eye=i=>({i,old:{arms:[0,4,0,4]},test:{arms:[0,4,0,4]}});
  const row=k=>({k,pairs:[[eye(0),eye(1)]]});
  const part=()=>({hits:5,area:4,changed:4});
  const side=()=>({hands:[part(),part()]});
  const view=()=>({eyes:[side(),side()]});
  const checks={x:'A',y:'B',clear:true,flags:[]},failures=[];
  for(const i of [0,1])for(const h of [0,1]){
    const rows=[-1,0,1,2].map(row),v={A:view(),B:view()},j=h*2+1;
    const run=()=>assess(0,rows,[{k:0,versions:v}],checks);
    eq(run().clear,true);
    const expect=(missing,samples)=>{
      const r=run();eq(r.clear,false);
      eq(r.hands.filter(t=>t.missing.length||t.samples.length),[{eye:i,hand:h,missing,samples}]);
      failures.push([i,h,missing,samples]);
    };
    const step=rows[2].pairs[0][i];
    step.test.arms[j]=0;expect([[1,1]],[]);
    step.old.arms[j]=0;eq(run().clear,true);
    const t=rows[1].pairs[0][i],b=v.B.eyes[i].hands[h];
    b.changed=0;expect([],[{k:0,now:'unchanged RGB'}]);
    b.area=t.test.arms[j]=0;expect([[0,0]],[{k:0,now:'behind another part'}]);
    b.hits=0;expect([[0,0]],[{k:0,now:'no projection'}]);
  }
  eq(spans([0,1,2,4,6,7]),[[0,2],[4,4],[6,7]]);
  return {count:failures.length,hash:hash(failures)};
}
// Rebuild the masks from the actual moving poses, then raycast every
// projected hand pixel with Three.js. Count RGB only at the hand surface
// nearest the eye. An unchanged RGB value cannot identify a room blocker.
function inspect(a,lens,b,i,record){
  eq([lens.vp,record.i],[[n*i,0,n,n],i]);
  const d=coverage(a,lens);
  eq(sha(d.front),record.mask);
  return record.hands.map(({hits,area,changed},hand)=>{
    const name='hands '+hand,id=d.names.indexOf(name),points=[];
    assert(id>=0&&id<16);
    let visible=0,different=0;
    for(let j=0;j<n*n;j++){
      if(!(d.cover[j]&(1<<id)))continue;
      points.push(j);
      if(d.front[j]!==id)continue;
      visible++;
      const off=3*(Math.floor(j/n)*2*n+i*n+j%n);
      different+=+(b.live.readUIntBE(off,3)!==b.pursuer.readUIntBE(off,3));
    }
    const first=trace(a,lens,d,points);
    eq([points.length,visible,different,sum(first),first[name]??0],[hits,area,changed,hits,area]);
    return {eye:i,hand,hits,area,changed,first};
  });
}
async function audit(file){
  const {libs,report}=proof(),{rows,views,checks,sight}=evidence(file,report);
  const decisions=checks.map((check,p)=>assess(p,rows,views,check));
  eq(decisions[0].hands,decisions[1].hands);
  const {m}=await playback('B'),rays=[];
  for(const k of [0,1,12]){
    const j=instants.indexOf(k),v=views[j].versions.B;
    const {s,r,b}=await libs.B.get(j+3);
    eq([s.step,r.catch.steps,s.age,sha(b.live),sha(b.pursuer)],
       [impact,k,k||undefined,v.live,v.removed]);
    assert(b.live.equals(b.held)&&b.live.equals(b.again));
    m.a.at(m.saved.get(k).pose);
    const parts=s.draw.eyes.flatMap((e,i)=>inspect(m.a,e,b,i,v.eyes[i]));
    eq(parts.length,4);
    rays.push({k,parts});console.log('Surfaces',JSON.stringify({k,parts}));
  }
  const count=rays.flatMap(r=>r.parts).reduce((v,q)=>v+q.hits,0);
  const result={sight,controls:challenge(),decisions,rays:hash(rays),count};
  console.log('Hands',JSON.stringify(result));console.log('Palms',hash(result));
}
const [file,...extra]=process.argv.slice(2);eq(extra,[]);assert(file);
sharp.cache(false);sharp.concurrency(1);
if(file==='challenge')console.log('Hand controls',JSON.stringify(challenge()));
else await audit(file);
