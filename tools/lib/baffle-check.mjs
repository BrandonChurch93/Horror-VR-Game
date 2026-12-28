// R788. Replay the dry room control, one step across the dryer detector,
// sneaking and sprinting, at either side of the physical H23 handle stop.
// node tools/lib/baffle-check.mjs [brush|wide|quiet|dash]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {room,visit,routes} from './baffle-room.mjs';
import {hash,hz,rules} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const keys=['brush','wide','quiet','dash'],hands=['left','right'],pulls=[199,200,201];
export const at=(r,k)=>r.positions.find(q=>q.k===k);
const common=['stop','events','changes','calls','positions','screens','report','clear',
  'tail','length','night','states','seal','end','assets'];
const project=r=>common.map(k=>r[k]);
const distance=q=>[q.k,q.mode,q.entry>0,q.direct,q.path,q.rule,q.body,q.listener,q.anchor,q.gap];
const baseline=q=>[q.step,q.mode,q.entering,q.direct,q.range,q.rule,q.body,q.listener,q.anchor,q.shown];

export function control(o){
  const {hand,key,travel,ear,arm,expected,positions}=o;
  assert(hands.includes(hand)&&pulls.includes(travel));
  const which=key==='short'?'brush':key;assert(keys.includes(which));
  const active=['brush','dash'].includes(which),run=which==='dash';
  const fire=active?3180:null,hunt=run?3165:fire;
  eq([ear.bump,ear.hunt,ear.redirect,ear.first],[fire,hunt,run,run?'approach':fire?'dryer':null]);
  eq(arm.map(r=>r.slice(0,1)),[[3285],[3297],[3298],[3299]]);
  eq(arm.map(r=>r[2]),[true,true,true,false]);
  eq(arm.map(r=>Math.round(r[5])),[Math.round(arm[0][5]),199,travel,travel]);
  assert(Math.abs(arm[0][5])<.0001);
  for(const [j,r] of arm.entries()){
    assert(Math.abs(r[5]-[0,199,travel,travel][j])<.0001);
    if(j<3)eq(r[1],Math.min(200,Math.max(0,r[5])));
  }
  const caught=p=>p&&active,hidden=p=>p&&!active;
  const used=arm[2][5]>=200-.000001;
  eq(used,travel>200||travel===200&&hand==='left');
  eq(arm.map(a=>a.slice(3,5)),[[false,0],[false,0],[used,Number(used)],[false,Number(used)]]);
  eq(o.calls,used?[[3298,'H23','in']]:[]);
  const precise=travel>=200;
  eq(expected,{use:precise?3298:null,enter:precise?3300:null,hide:hidden(precise)?3375:null,
    catch:caught(precise)?3315:null,last:caught(precise)?3315:4065});
  const events=[];
  if(run)events.push([3165,'hunt','listener']);
  if(fire)events.push([3180,'bump','N32']);
  if(active&&!run)events.push([3180,'hunt','listener']);
  if(caught(used))events.push([3315,'caught','listener']);
  if(hidden(used))events.push([3375,'hide','H23']);
  eq(o.events,events);
  eq(o.changes,[...(used?[[3301,'entering']]:[]),...(hidden(used)?[[3376,'hidden']]:[])]);
  const loss=caught(used),over=loss?3316:4066;
  eq([o.stop,o.clear],[over,loss?17:null]);
  eq(o.screens,[['title',0],['night',0],...(loss?[['caught',over],['title',over]]:[])]);
  if(loss){
    eq([o.report.caughtBy,o.report.endT,o.report.seed],['listener',3315/hz,19]);
    eq(o.tail.map(r=>r.slice(0,3)),[0,1,6,12,15,16,17,18,24,84,85].map(a=>{
      const veil=+Math.max(0,(17-a)/18).toFixed(7);
      return [a,a===85?1:veil,veil];
    }));
  }else eq([o.report,o.tail],[null,[]]);
  const d=at(o,3315);
  eq([d.entry>0,d.hidden],[used,-1]);
  if(active){
    eq(d.mode,'search');assert(d.t-d.heard<=rules.listener.memory);
    if(used)assert(d.path<=1000*rules.listener.touch);
    else assert(d.direct>1000*rules.listener.touch);
  }
  if(which==='brush'){
    eq([d.direct,d.path,d.gap],used?[707.107,710,1563.068]:[860.947,903.589,1402.005]);
    if(!used){
      const past=at(o,3960);eq([past.mode,past.direct],['patrol',348.883]);
      assert(past.t-past.heard>rules.listener.memory);
    }
  }
  if(hidden(used))eq(at(o,3960).hidden,22);
  if(used===precise)eq(positions.map(distance),o.baseline.map(baseline));
  else eq(distance(at(o,3285)),baseline(o.baseline[0]));
  return {hand,travel,raw:arm[2][5],stop:arm[2][1],used,loss,hidden:hidden(used),
    match:used===precise,bump:fire,hunt,game:hash(o),path:hash(project(o)),inputs:o.inputs};
}
export async function check(f,key){
  assert(keys.includes(key));const runs=[],out=[];
  for(const travel of pulls)for(const hand of hands){
    const v=await visit(f,hand,key,undefined,travel);
    const r=control(v);out.push(r);runs.push(v);
    console.log('Pull',key,travel,hand,r.raw,r.stop,r.used,r.loss,r.hidden,r.match,r.game);
  }
  const [a,b,c,d,e,g]=runs;
  for(const x of [b,d])eq(project(x),project(a));
  for(const x of [e,g])eq(project(x),project(c));
  for(const x of [d,e,g])eq(x.baseline,c.baseline);
  eq(new Set(out.map(r=>r.inputs)).size,6);
  eq(out.filter(r=>!r.match).map(r=>[r.hand,r.travel]),[['right',200]]);
  const rec={key,approach:routes[key].slice(0,3),ear:a.ear,miss:at(a,3315),enter:at(c,3315),
    entry:c.changes,events:c.events,results:hash(out),comparison:hash(runs),
    match:out.filter(r=>r.match).length,hidden:out.filter(r=>r.hidden).length,
    caught:out.filter(r=>r.loss).length,nights:runs.length,steps:runs.reduce((n,r)=>n+r.stop,0)};
  console.log('Matrix',hash(rec),JSON.stringify(rec));return rec;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await room(),[k,...extra]=process.argv.slice(2);eq(extra,[]);
  for(const key of k?[k]:keys)await check(f,key);
}
