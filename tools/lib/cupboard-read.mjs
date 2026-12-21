// R496. Inspect existing recordings without a browser. Compare decoded eye
// pixels with and without the Listener; never infer visibility from range.
// node tools/lib/cupboard-read.mjs EARLY_DIR LATE_DIR [--sealed]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {get,original} from './van-entry-read.mjs';
import {packets,events} from './van-xr-read.mjs';
import {driver} from './van-xr-live.mjs';
import {examine} from './van-xr-pixels.mjs';
import {eye,query} from './van-xr-route.mjs';
import {engine} from './dock-throw-replay.mjs';
import {compareBeats} from './dock-handoff-delay-read.mjs';
import {hash,sha,hz,per,rules} from './listener-walk.mjs';
import {pair,visitPlan} from './cupboard-route.mjs';
import {trial,readHearing} from './cupboard-test.mjs';
import {build} from './cupboard-live.mjs';
import {boards,warning,exposure} from './cupboard-view.mjs';

const eq=assert.deepEqual,round=v=>+v.toFixed(5);
// Gzip fingerprints bind the original visits, not the order in which
// concurrent HTTP requests should arrive on a different machine.
export const pins={
  early:{
    record:'d8c1db21d9e508b4640d373b39b12b9b66a6c9a9251a68f570464d48cda518fb',
    observations:'3e422dcb1e629b22d70101c7c1df105c22e42041450bed7c4191bdef3ec0f324',
    reference:'8170812b3eb13c45e6eff7c654e65424f5284bff0e8af4ff8c684a5225b43111',
    observed:'89542f7bca827a835757321c5d8821ec166e831ddc888e9052f8fa670cd3b4ce'
  },
  late:{
    record:'e8da36e1d047240af5b41764b2f7265e38ca3424ddfe652522e5daa349db2ef3',
    observations:'e26c16902b340140dfee6afab713e66e456fe044a57d5869b7e2b411e6381763',
    reference:'1a1bc31effd6a98e449fa9113597a673f3f6c6f8cede4f4d584d73cdb7deed1a',
    observed:'c0d34998ac7e2e0f51db89231aa1cf90dbf43f2c41da6e8e194a91fdb8fd3f39'
  }
};
export const at=(v,k)=>v.log.find(r=>r.i>=3&&r.game.steps===k);
const tuple=r=>[round(r.game.x),round(r.game.z),r.game.holding,r.game.phase];

function transport(v,{files,summary}){
  eq(v.summary,summary);
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq([v.script,v.iwer,v.query,v.eye],[summary.js,driver,query,eye]);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  assert(v.card.includes('SwiftShader')&&v.version);
  const seen=new Map();
  for(const q of v.requests){
    const f=files.get(q.key);assert(f,q.key);
    const url=q.key==='index.html'?'/?'+new URLSearchParams(query):'/'+q.key;
    eq([q.method,q.url,q.status,q.type,q.n,q.hash,q.rejected],['GET',url,200,f.type,f.b.length,f.hash,null]);
    if(seen.has(q.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(q.key));eq(q,seen.get(q.key));
    }
    seen.set(q.key,q);
  }
  const needed=k=>(!k.startsWith('statues/')||k==='statues/mammoth_play.glb')&&!k.startsWith('assets/bank-worker-');
  eq([...seen.keys()].sort(),[...files.keys()].filter(needed).sort());
  assert(v.requests.length<=seen.size+1);
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  return {requests:v.requests.length,unique:seen.size,files:hash([...seen].sort())};
}

export function grips(v,plan){
  const {arrived,leave,pull}=plan;
  eq(tuple(at(v,1578)),[10.6,8.5,-1,'free']);
  eq(tuple(at(v,1581)),[10.6,8.5,2,'free']);
  eq(at(v,1581).hand.map(round),[11.3,1.05,8.5]);
  eq(at(v,1581).player.holding,'N3');eq(at(v,1581).jar.drawn,'in the hand');
  eq(tuple(at(v,1920)),[6,9.5,2,'free']);
  eq(tuple(at(v,1923)),[6,9.5,-1,'free']);
  eq([at(v,1923).throw.thing,at(v,1935).jar.air,at(v,leave).jar.drawn],[2,true,'broken']);
  const {x,y,z}=at(v,leave).jar;eq([x,y,z].map(round),[8.676,0,5.932]);
  const sprint=v.log.filter(r=>r.i>=3&&r.game.steps>leave&&r.game.steps<=arrived);
  eq(sprint.reduce((n,r)=>n+r.controls.n,0),96);
  for(const [i,r] of sprint.entries()){
    const k=r.game.steps-leave,pace=rules.player.run/hz;
    eq(r.controls.left.buttons[3],+(i===0));eq(r.game.pace,'run');
    eq(tuple(r),[round(6+Math.max(0,k-30)*pace),round(9.5+Math.min(k,30)*pace),-1,'free']);
  }
  const reach=v.log.filter(r=>r.i>=3&&r.game.steps>=pull-24&&r.game.steps<=pull);
  eq(reach.length,25);
  const hand=[];
  for(const [i,r] of reach.entries()){
    const k=pull-24+i,held=i>=12,pulse=+(i===24),d=Math.max(0,i-12)*.2/12;
    eq([r.game.steps,r.controls.n,r.controls.left.buttons[1],r.pulses],[k,1,+held,pulse]);
    eq([r.cur?.code,r.cur?.mode,r.cur?.kind,r.cur?.held,r.cur?.spent],['H8','in','shut',held,!!pulse]);
    eq([r.cur.need,r.cur.open,r.cur.way],[.2,true,[0,0,1]]);
    if(held){
      eq(r.hand.map(round),[10.27,1.05,round(10.95+d+pulse*.001)]);
      assert(Math.abs(r.cur.d-d)<.000002);
    }
    if(!pulse)eq(tuple(r),[10.4,11.5,-1,'free']);
    else eq(r.last,{code:'H8',mode:'in',kind:'shut',open:true,step:k-1});
    hand.push([i,r.hand,r.cur.d,r.cur.held,r.cur.spent,r.controls.left.buttons[1]]);
  }
  eq(v.log.filter(r=>r.i>=3&&r.pulses>0)[0].game.steps,pull);
  const steps=v.log.filter(r=>r.i>=3&&r.phase==='night');
  assert(steps.every(r=>r.pulses===+(r.game.steps>=pull)));
  const id=v.beats.filter(b=>b.input.hide>=0);
  eq(id.map(b=>[b.step,b.input.hide]),[[per*Math.ceil(pull/per),7]]);
  return {start:leave,arrived,sprint:sprint.length,positions:hash(sprint.map(tuple)),
    hand:hash(hand),grip:pull-12,pull,near:hand.at(-2)[2],last:hand.at(-1)[2],pulse:id[0].witness.t};
}

export function audit(v,plan){
  eq(v.commands,plan.commands);
  const timing=packets(v,plan),changes=events(v);
  const hearing=readHearing(v.beats),action=grips(v,plan);
  eq([changes.ticks,changes.hand,changes.hides.length,changes.landings.length],
    [v.beats.length,plan.pull,1,1]);
  const early=v.mode==='early',entry=v.beats.find(b=>b.witness.hidden===7);
  const entering=v.beats.filter(b=>b.witness.entering>0);
  eq(entering.map(b=>b.witness.t),Array.from({length:5},(_,i)=>action.pulse+rules.dt*i));
  eq([entering[0].witness.t,hearing.entry.t,hearing.entry.heard,hearing.search,hearing.caught,hearing.until],
    early?[35.5,36.75,false,37.25,null,43.75]:[35.75,37,true,null,'hidden',37]);
  eq([entry.witness.sound.length,entry.witness.hide],[1,early?-1:7]);
  eq([v.final.phase,v.interruption?.step??null,v.final.result?.caughtBy??null],
    early?['night',null,null]:['title',2221,'listener']);
  if(early){
    eq([v.final.player.hidden,v.final.player.flashlight,v.log.at(-1).game.steps],['H8',false,2640]);
    eq(v.beats.find(b=>b.witness.t===37.25).witness.dist,0);
  }else{
    eq([entry.witness.t,entry.caught,v.interruption.t],[37,'hidden',37]);
    eq(v.beats.at(-1).events.slice(-2).map(e=>e.type),['hide','caught']);
    eq(v.log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85,120,179]);
    eq(v.log.at(-1).reports.length,1);
  }
  return {timing,hearing,action,warning:warning(v),boards:boards(v,plan)};
}

// Keep the dock reader unchanged and retain its rejection. Compare *all*
// keys at the wire boundary, tolerating only the measured pose fields.
// Every rule choice, event, sound, clock, navigation node, actor location
// and outcome must match exactly. Never alter the recorded beats.
export function residuals(expected,observed){
  const a=JSON.parse(JSON.stringify(expected)),b=structuredClone(observed);
  eq(a.length,b.length);
  const fields={},max={beam:0,jar:0,landing:0};
  function delta(x,y,k,name,limit){
    const u=x[k],v=y[k];
    assert(Object.hasOwn(x,k)&&Object.hasOwn(y,k)&&Number.isFinite(u)&&Number.isFinite(v),name);
    const d=Math.abs(u-v);
    assert(d<=limit,name);
    if(d){
      const field=fields[name]??={count:0,max:0};
      field.count++;field.max=Math.max(field.max,d);
      y[k]=u;
    }
    return d;
  }
  for(const [i,x] of a.entries()){
    const y=b[i],p=x.input,q=y.input;
    const axes=i?['fx','fy','fup']:['fx','fy'];
    max.beam=Math.max(max.beam,Math.hypot(...axes.map(k=>delta(p,q,k,'input.'+k,6e-8))));
    delta(p,q,'y','input.y',1e-8);
    delta(x.witness.guard,y.witness.guard,1,'witness.guard.1',1e-8);
    delta(x.witness,y.witness,'dist','witness.dist',1e-8);
    max.jar=Math.max(max.jar,Math.hypot(...[0,1,2].map(k=>delta(x.jar,y.jar,k,'jar.'+k,1.3e-7))));
    eq(p.throws.length,q.throws.length);
    if(p.throws.length){
      eq([i,p.throws.length],[131,1]);
      max.landing=Math.hypot(...['x','y'].map(k=>delta(p.throws[0],q.throws[0],k,'input.throws.0.'+k,1.3e-7)));
    }
    eq(x,y,'other difference at update '+i);
  }
  assert(max.beam<7e-8&&max.jar<2e-7&&max.landing<2e-7);
  return {exact:Object.keys(fields).length===0,fields,max};
}

export function compare(expected,observed,name){
  assert(Object.hasOwn(pins,name));
  const {reference,observed:pin}=pins[name];
  assert.throws(()=>compareBeats(expected,observed),{code:'ERR_ASSERTION',message:'input.fy'});
  const diff=residuals(expected,observed);
  eq([diff.exact,Object.keys(diff.fields).length],[false,11]);
  eq([hash(expected),hash(observed)],[reference,pin]);
  return {reference,observed:pin,dockRejected:'input.fy',...diff};
}

// Neither the request time nor a photo's label alone proves a matched
// motion. Align the observed packets; exclude only the photograph counter
// before the fork. After it require the same poses, including both pads.
export function paired(a,b){
  eq([a.mode,b.mode],['early','late']);
  eq([a.summary,a.card,a.version,a.first],[b.summary,b.card,b.version,b.first]);
  const before=v=>v.log.filter(r=>r.i!==null&&r.game.steps<=2076).map(({count,...rest})=>rest);
  const prefix=before(a);
  eq([prefix.length,prefix.at(-1).game.steps],[129,2076]);
  eq(prefix,before(b));
  const common=v=>v.beats.filter(r=>r.witness.t<=35);
  eq(common(a),common(b));eq(common(a).length,141);
  for(const key of ['step-1935','step-1999','step-2076']){
    const frame=v=>v.shots.find(s=>s.label===key).frames[0].image.rgb;
    eq(frame(a),frame(b));
  }
  const start=prefix.length;
  eq([a.log[start].controls.n,b.log[start].controls.n],[29,30]);
  eq({...a.log[start].controls,n:30},b.log[start].controls);
  const motion=v=>v.log.slice(start+1,start+26).map(r=>[r.controls,r.cur,r.hand,r.gloves,r.pulses,r.head]);
  const hand=motion(a);eq(hand.length,25);eq(hand,motion(b));
  for(let j=start+1;j<=start+31;j++){
    const x=a.log[j],y=b.log[j];
    eq(x.controls,y.controls);eq(x.game.steps+1,y.game.steps);
  }
  const enter=v=>v.beats.find(r=>r.witness.entering>0).step;
  const finish=v=>v.beats.find(r=>r.witness.hidden===7).step;
  eq([enter(b)-enter(a),finish(b)-finish(a)],[per,per]);
  // One update, same position, same Listener. Only one entry was heard.
  const [x,y]=[a,b].map(v=>v.beats.find(r=>r.witness.t===37));
  eq([x.witness.guard,x.witness.at,x.witness.dist],[y.witness.guard,y.witness.at,y.witness.dist]);
  eq([x.witness.hidden,y.witness.hidden,x.witness.hide,y.witness.hide,x.caught,y.caught],[7,7,-1,7,null,'hidden']);
  return {packets:prefix.length,prefix:hash(prefix),common:hash(common(a)),motion:hash(hand),
    wait:[29,30],stepDelta:1,ruleDelta:per,near:x.witness.dist,heard:[x.witness.heard,y.witness.heard]};
}

export const compact=p=>[p.label,p.t,p.phase,p.body,p.actor,p.cut,p.black,p.drawn,
  p.eyes?.map(s=>[s.changed,s.projected,s.inside,s.grid.changed,s.grid.meanDifference,s.grid.clears])];

export async function inspect(dir,name,kit,env,sealed=false){
  const {data:v,record}=get(dir,'visit'),raw=get(dir,'observations');
  if(sealed)eq([record,raw.record],[pins[name].record,pins[name].observations]);
  eq(original(v),raw.data);eq(hash(original(v)),hash(raw.data));eq(v.mode,name);
  const net=transport(v,kit),plan=visitPlan(name),checks=audit(v,plan);
  const {r,report}=trial(env,{wait:pair[name].wait});
  eq([report.commands,report.pulse,report.enter,report.caught,report.entry],
    [v.commands,checks.action.pull,checks.action.pulse,checks.hearing.caught,checks.hearing.entry]);
  const diffs=compare(r.beats,v.beats,name);
  const photos=await examine(v,dir);
  const proof={record,observations:raw.record,mode:name,version:v.version,card:v.card,net,
    commands:v.commands,diffs,eyes:hash(photos),view:exposure(v,photos),...checks};
  return {v,dir,plan,photos,proof};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [early,late,opt,...rest]=process.argv.slice(2);eq(rest,[]);assert(early&&late&&(!opt||opt==='--sealed'));
  const kit=await build(),visits=[];
  try{
    const env=await engine();
    for(const [i,dir] of [early,late].entries()){
      const {v,proof,photos}=await inspect(dir,['early','late'][i],kit,env,!!opt);
      visits.push(v);
      console.log('Visit',JSON.stringify(proof));console.log('Eyes',JSON.stringify(photos.map(compact)));
    }
    console.log('Pair',JSON.stringify(paired(...visits)));
  }finally{kit.site.clean();}
}
