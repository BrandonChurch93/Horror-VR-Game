// R413. Re-create the N29/N7 step with the game's body and session. Optionally replay
// the body choices from the other recorded crossings. No XR reader or rendering.
// The single case uses the printed coordinates. The larger set reconstructs placements
// from the original grid. Neither simulates the preceding drop, tracking or failure rates.
// Usage: node tools/lib/grab-choice-check.mjs GAME [--before] [--receipt xranchor-pair.json.gz]
// GAME: clean game checkout or archive, with package.json, src, data, config and tools/lib.
// Exit 2: contract failed. Exit 1: fixture or input mismatch, not a contract verdict.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';

const {positionals,values}=parseArgs({allowPositionals:true,options:{before:{type:'boolean'},receipt:{type:'string'}}});
assert.equal(positionals.length,1);
const root=resolve(positionals[0]);
const load=p=>import(pathToFileURL(resolve(root,p)).href);
const read=p=>readFileSync(resolve(root,p)),json=p=>JSON.parse(read(p));
const sha=b=>createHash('sha256').update(b).digest('hex');
const {loadWorld}=await load('tools/lib/world-node.mjs');
const {createSim}=await load('src/sim/night.js');
const {openSession}=await load('src/game/session.js');
const {makeBody}=await load('src/game/body.js');
const {blankIntent}=await load('src/game/input.js');
const {BODY_DT}=await load('src/core/time.js');
const map=json('data/map.json'),rules=json('config/rules.json');
const world=loadWorld(resolve(root,'data'),{losTable:false,keep:1500});
const {nav,sight}=world,sim=createSim(world),free=new Uint8Array(read('data/free.u8'));
rules.wakes=rules.wakes.map(()=>1e6);
const start=[25.7,34.55],lie={N29:[25.5,34.5],N7:[25.941261,34.588252]};
const hand=[25.490194,.6,34.498039],held=[25.490194,.3,34.498039];
const box=nav.noise.findIndex(m=>m.code==='N29'),tins=nav.noise.findIndex(m=>m.code==='N7');
assert.deepEqual([box,tins],[28,6]);
let crossings;
if(values.receipt){
  const bytes=gunzipSync(readFileSync(values.receipt));
  assert.equal(sha(bytes),'73675b87113b37212096d8459c85f5aa4997c3b7b32818ba2f2d561796a4dc1a');
  const data=JSON.parse(bytes),rows=data.cases.two.crossings;
  assert.equal(data.head,'cc647d0c66dc41ca5633f0f7b99bf7067baf3d64');
  const match=rows.filter(x=>x.hand==='left'&&x.pace==='walk'&&x.feet==='step'&&x.where==='at the offered thing only'&&
    x.pair.join(',')==='N7,N29'&&x.bodyFrom.every((c,i)=>c===start[i])&&x.bodyTo[0]===25.733333&&x.bodyTo[1]===start[1]);
  assert.equal(match.length,1);assert.equal(rows.length,2304);
  for(const r of match){
    assert.deepEqual(r.lie,lie);assert.deepEqual(r.hand3,hand);assert.deepEqual(r.step.held,held);
    assert.deepEqual([r.before.takeable,r.before.offered,r.step.grab,r.after.accepted,r.after.next],[box,box,true,tins,tins]);
    assert.deepEqual([r.handFarCm.N29,r.handFarCm.N7,r.handReachCm.N7],[1,46,35]);
    assert.deepEqual([r.before.lit,r.before.buzz,r.after.buzz,r.after.drawn],[true,0,0,tins]);
  }
  console.log('Pinned VR 203 crossing rows:',match.length,'buzz in these rows:',match.map(r=>r.before.buzz));
  crossings=rows;
}
const wrong=[];
const byCode=i=>i===-1?'none':nav.noise[i]?.code;
const body=makeBody({map,nav,rules,free,sight});
console.log('Body SHA-256',sha(read('src/game/body.js')),'mode',values.before?'before':'veto');
const run=(pace,extra)=>{
  const step=pace!=='still';
  let intent=blankIntent();
  const s=openSession({sim,nav,map,rules,body,seed:1,source:{read:()=>intent}});
  const a=body.makers[tins],b=body.makers[box];
  assert(a.canThrow&&b.canThrow&&!a.air&&!b.air);
  assert.deepEqual([b.x,b.z],lie.N29);
  [a.x,a.z]=lie.N7;a.moved=true;
  assert(body.put(...start,start[0]+1,start[1]));
  assert.equal(body.takeable(),box);
  const snapshot=()=>JSON.stringify([body.state,body.makers]);
  intent={...blankIntent(),pace:step?pace:'walk',move:[0,step?1:0],hand:[...hand],held:[...held],grab:true,...extra};
  assert.equal(Object.hasOwn(intent,'want'),Object.hasOwn(extra,'want'));
  s.step();
  const st=body.state;
  const x=start[0]+(step?rules.player[pace]*BODY_DT:0);
  assert(Math.abs(st.x-x)<1e-9&&Math.abs(st.z-start[1])<1e-9);
  if(pace==='walk')assert.equal(+st.x.toFixed(6),25.733333);
  const heldIndex=st.holding,anchor=st.held,after=snapshot();
  if(heldIndex===-1){
    assert.equal(anchor,null);assert.deepEqual([a.x,a.z],lie.N7);assert.deepEqual([b.x,b.z],lie.N29);
  }
  // No new grab. This tests latent behaviour of the body, not trigger-edge detection by a device.
  intent={...blankIntent(),hand:[...hand]};
  const later=createHash('sha256');
  for(let i=0;i<30;i++){s.step();assert.equal(st.holding,heldIndex);later.update(snapshot());}
  return {x,heldIndex,anchor,after,later:later.digest('hex')};
};
let total=0;
for(const pace of ['still','walk','run']){
  const no=run(pace,{grab:false}),legacy=run(pace,{}),own=pace==='still'?box:tins;
  assert.equal(no.heldIndex,-1);assert.equal(legacy.heldIndex,own);assert.deepEqual(legacy.anchor,held);
  for(const [name,extra] of [
    ['offered',{want:box}],['tins',{want:tins}],['none',{want:-1}],['other',{want:2}],
    ['null',{want:null}],['string',{want:String(own)}],['false',{want:false}],['NaN',{want:NaN}],
    ['fraction',{want:own+.5}],['undefined',{want:undefined}],['no-grab',{grab:false,want:own}]
  ]){
    const got=run(pace,extra);
    const expected=extra.grab===false?no:values.before||extra.want===own?legacy:no;
    const ok=got.after===expected.after&&got.later===expected.later;
    total++;
    if(!ok)wrong.push(pace+':'+name);
    if(!ok||['offered','tins','undefined'].includes(name))console.log(JSON.stringify({
      pace,name,x:got.x,omitted:byCode(legacy.heldIndex),took:byCode(got.heldIndex),
      anchor:got.anchor,expected:byCode(expected.heldIndex),ok}));
  }
}
if(crossings){
  // The saved positions have six decimal places. Validate the reconstruction against
  // each original choice BEFORE comparing the veto. Never infer a pass from a skip.
  const s=openSession({sim,nav,map,rules,body,seed:1,source:{read:()=>blankIntent()}});
  s.step();
  const night=Object.assign(Object.create(s.night),{R:sim.R});
  const index=new Map(body.makers.map(m=>[m.code,m.i]));
  const counts={};
  const printed=v=>+v.toFixed(6);
  // VR 203, xranchor.mjs setup and candidate grid. Exact tie breaks are sensitive
  // to rounding. Derive from the destination node and grid BEFORE reading the choice.
  // Do not nudge a point in favour of either object if this reconstruction fails.
  const place=(r,b)=>{
    const dx=nav.x[b.node]-b.x,dz=nav.y[b.node]-b.z,l=Math.hypot(dx,dz)||1;
    const d=Math.min(.6,Math.max(l,.45)),drop=[b.x+dx/l*d,b.z+dz/l*d];
    assert.deepEqual(drop.map(printed),r.lie[r.pair[0]]);
    const [x,z]=r.bodyFrom.map((v,i)=>{
      const home=i===0?b.x:b.z;
      for(let p=Math.min(drop[i],home)-1.2;p<=Math.max(drop[i],home)+1.2;p+=.05)
        if(printed(p)===v)return p;
      assert.fail('body not on original grid');
    });
    const distance=r.feet==='step'?rules.player[r.pace]*BODY_DT:0;
    const choices=[];
    for(let j=0;j<(distance?8:1);j++){
      const ux=Math.cos(j*Math.PI/4),uz=Math.sin(j*Math.PI/4);
      if(printed(x+ux*distance)===r.bodyTo[0]&&printed(z+uz*distance)===r.bodyTo[1])
        choices.push({x,z,ux,uz,drop});
    }
    assert.equal(choices.length,1);
    return choices[0];
  };
  const replay=(r,mode)=>{
    body.start();
    const [a,b]=r.pair.map(code=>body.makers[index.get(code)]);
    assert(a.canThrow&&b.canThrow&&a!==b);
    assert.deepEqual([b.x,b.z],r.lie[b.code]);
    const {x,z,ux,uz,drop}=place(r,b);
    [a.x,a.z]=drop;a.moved=true;
    const moving=r.feet==='step';
    assert(body.put(x,z,x+ux,z+uz));
    const before=body.takeable();
    const intent={...blankIntent(),pace:r.pace,move:[0,+moving],hand:r.hand3,
      grab:mode!=='idle'&&r.step.grab,held:r.step.held};
    if(mode==='named'&&r.step.grab)intent.want=r.before.offered;
    body.step(intent,night);
    const st=body.state;
    assert.deepEqual([printed(st.x),printed(st.z)],r.bodyTo);
    return {before,took:st.holding,held:st.held,objects:JSON.stringify([a,b]),bumps:body.human().bumps};
  };
  let mismatch=0;
  for(const r of crossings){
    const key=r.feet+':'+r.pace+':'+r.hand;
    const c=counts[key]??={rows:0,unconfirmed:0,noGrab:0,same:0,other:0,outside:0,buzz:0,took:0,errors:0};
    c.rows++;
    const legacy=replay(r,'omit');
    if(legacy.before!==r.before.takeable||legacy.took!==r.after.accepted){
      if(!c.unconfirmed)console.error('First unreproduced row',key,r.pair,r.bodyFrom,legacy.before,r.before.takeable,legacy.took,r.after.accepted);
      c.unconfirmed++;continue;
    }
    const named=replay(r,'named'),eligible=r.step.grab&&r.before.offered===legacy.took;
    if(!r.step.grab)c.noGrab++;
    else{
      assert.equal(r.before.offered,legacy.before);assert(legacy.took>=0);
      if(eligible)c.same++;else c.other++;
      if(r.acceptedOutsideHand)c.outside++;
      if(r.before.buzz)c.buzz++;
    }
    if(named.took>=0)c.took++;
    const expected=values.before||eligible?legacy:replay(r,'idle');
    if(JSON.stringify(named)!==JSON.stringify(expected)){
      if(mismatch++===0)console.error('First inconsistent result',key,r.pair,r.bodyFrom,expected,named);
      c.errors++;
    }
  }
  const sum=Object.values(counts).reduce((a,c)=>{for(const k in c)a[k]=(a[k]??0)+c[k];return a;},{});
  console.log('Reconstructed body choices, not new headset samples',JSON.stringify(counts));
  console.log('Totals',JSON.stringify(sum));
  assert.equal(sum.unconfirmed,0,'recorded choices not all reproducible; no all-row verdict');
  assert.deepEqual([sum.rows,sum.noGrab,sum.same,sum.other,sum.outside],[2304,768,768,768,384]);
  if(mismatch)wrong.push('crossings:'+mismatch);
}
console.log(JSON.stringify({mode:values.before?'before':'veto',total,wrong}));
if(wrong.length)process.exitCode=2;
