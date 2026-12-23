// R607. Append fixed X and grip inputs to the same night. No state
// restore. This checks the actual J1 model, not headset pictures.
// node tools/lib/trolley-next-check.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,map,per,rules,sim,world} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {visit,cover} from './trolley-cover.mjs';
import {followGap} from './trolley-gap.mjs';
import {reference} from './trolley-stride-replay.mjs';
import {from,tape,next,windows,fault,inner} from './trolley-next.mjs';

const eq=assert.deepStrictEqual;
// A matched two-second read immediately after the fault or with the
// patrol farther away. Equal total duration and the same exit action.
export const fixed={now:[[15960,16080]],later:[[19770,19890]]},out=19920;
export function delayed(base,when='later',grab=true){
  assert(['now','later','none'].includes(when));
  return next(base,{shown:fixed[when]??[],out,grab});
}
// Keep even the packet boundaries of raising and lowering the tablet.
// Removing the two X presses must be the only input change.
export function withoutX(p){
  const rows=p.rows.map((q,i)=>{
    if(i<501)return q;
    const r=structuredClone(q);r.left.buttons[4]=0;return r;
  });
  const changed=rows.flatMap((r,i)=>hash(r)!==hash(p.rows[i])?[p.timeline[i].k]:[]);
  eq(changed,p.shown.flatMap(([a,b])=>[a+1,b+1]));
  return {...p,rows,commands:hash(rows),shown:[],removed:changed};
}

// "Found" while hidden does not set sees. At the rules decision, the
// actor has not moved yet. At the end of that tick it may have moved
// already. Use the previous actor and the guard's current node.
function exposure(x){
  const rows=[],entry=x.beats.find(q=>q.step===7800);
  eq([entry.input.hide,entry.phase],[6,'free']);
  const node=sim.hides[entry.input.hide].node;
  eq(entry.guardNode,node);
  const at=[world.X[node],world.Y[node]];
  const range=actor=>Math.hypot(...actor.at.map((n,j)=>n-at[j]));
  for(const [i,q] of x.beats.entries()){
    if(q.step<=from||q.hidden!==6)continue;
    const prev=x.beats[i-1].actors[1],a=q.actors[1];
    eq([prev.id,prev.awake,q.input.flash],['lamp',true,false]);
    const sight=sim.los(prev.node,q.guardNode),up=!!q.input.tablet;
    // humanStep retains P.hx/hy at the hide node until free. The body
    // travels during the exit even while the rules count it as hidden.
    eq(q.guardNode,entry.guardNode);
    assert(Math.abs(range(prev)-prev.direct)<1e-8&&Math.abs(range(a)-a.direct)<1e-8);
    if(q.phase==='exiting')eq(up,false);
    else eq([q.phase,q.guard],['hidden',[53.6,1.5]]);
    const before=prev.direct,lit=up&&sight&&before<=rules.lamp.seeTablet;
    const found=q.events.some(e=>e.type==='found'&&e.who==='lamp'&&e.hide==='H7');
    eq(found,lit&&prev.knows<0,'hidden lamp rule '+q.step);
    if(found)eq(a.knows,6);
    rows.push({step:q.step,t:q.t,up,sight,before,after:a.direct,path:a.path,found,knows:a.knows});
  }
  assert(rows.length>0);
  const up=rows.filter(v=>v.up),nearest=a=>a.length?a.reduce((p,q)=>p.before<q.before?p:q):null;
  return {count:rows.length,at,nearest:nearest(rows),first:up[0]??null,last:up.at(-1)??null,
    lit:up.length,closest:nearest(up),found:rows.filter(q=>q.found),hash:hash(rows)};
}
export async function compareNext(){
  const {api}=await engine(),base=cover(await visit());
  eq([base.commands,base.rows.length,base.timeline.at(-1).k],[tape,501,from]);
  const walk=p=>reference(api,{...p,mode:'continued'},followGap);
  const b=await walk(base),r=b.summary;
  eq([r.body,r.rules],['3bb7f77fd8220f4413ded36fd8071a073d76f227cdf0b1d7367bd529f24f821f',
    '90dd5a91dd1c69b330033cf6b8cb95fdc0847e5faadc5afd2fdfadc25b68f450']);
  const now=delayed(base,'now'),later=delayed(base),report=[];
  const job=map.jobs.find(q=>q.code===fault.job);
  eq([job.code,job.secs,job.x,job.y],['J11',8,25.4,36.75]);
  const plans=[['down',next(base)],['open',next(base,{grab:false})],
    ...Object.entries(windows).map(([name,shown])=>[name,next(base,{shown})]),
    ['now',now],['nowOff',withoutX(now)],['later',later],['laterOff',withoutX(later)]];
  for(const [name,p] of plans){
    eq(p.rows.slice(0,501),base.rows);eq(hash(p.rows),p.commands);
    const x=await walk(p),s=x.summary;
    for(const k of ['steps','beats','events','frames','poses','actions','atDisplay','roots'])
      eq(x[k].slice(0,b[k].length),b[k],name+' prefix '+k);
    eq(x.events.filter(e=>e.type==='fixed').map(e=>[e.job,e.step,e.t]),[['J1',6990,116.5]]);
    const tail=x.events.filter(e=>e.step>from),alarms=tail.filter(e=>e.type==='break');
    eq(alarms.map(e=>[e.job,e.step,e.t]),s.steps>=fault.step?[[fault.job,fault.step,fault.t]]:[]);
    const seen=exposure(x),changes=s.changes.filter(([k])=>k>from);
    const hit={pass:194.25,fault:266.25,near:287.25,all:191.5,now:266.25}[name];
    const grab=x.frames.find(q=>q.label==='takeInner'),end=x.steps.at(-1);
    if(hit){
      eq([s.result.reason,s.result.caughtBy,s.result.tCatch,s.result.catchWhile],['caught','lamp',hit,'hidden']);
      eq(seen.found.length,1);eq(changes,[]);
    }else{
      eq([s.result,seen.found,s.steps],[null,[],p.opts.until]);
      eq([grab.cur.code,grab.cur.mode,grab.cur.need,grab.cur.rest,grab.cur.held],
        ['H7','out',inner.need,inner.rest,p.grab]);
      assert(Math.hypot(...grab.cur.way.map((n,j)=>n-inner.way[j]))<1e-14);
      const leave=p.labels.heldGap;
      eq(changes.map(([k,,s])=>[k-leave,s]),p.grab?[[61,'exiting'],[106,'free']]:[]);
      eq([end[5],end[6],end[8]],p.grab?['free',-1,false]:['hidden',6,false]);
    }
    const after=x.beats.slice(b.beats.length);
    const watched=after.map(q=>[q.step,q.guard,q.actors,q.hidden,q.guardNode]);
    const row={name,tape:p.commands,packets:p.rows.length,steps:s.steps,t:s.t,body:s.body,rules:s.rules,
      dark:p.removed??null,changes,end,events:tail,seen,actors:hash(watched),outcome:s.result?.reason??'playing'};
    if(name==='later')eq(seen.lit,8);
    report.push(row);
  }
  const get=n=>report.find(q=>q.name===n);
  eq([get('later').actors,get('nowOff').actors],[get('laterOff').actors,get('laterOff').actors]);
  eq(get('laterOff').body,get('nowOff').body);
  assert(get('later').body!==get('laterOff').body);
  eq(get('now').body,get('fault').body);
  eq(get('now').rules,get('fault').rules);
  return {job:[job.code,job.place,job.what,job.fix,job.secs],threshold:rules.lamp.seeTablet,
    through:from,packet:base.rows.length,beats:r.calls,period:per,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const result=await compareNext();
  for(const q of result.report)console.log('After J1',JSON.stringify(q));
  console.log('H7 summary',JSON.stringify({...result,report:undefined}));
  console.log('H7 proof',hash(result));
}
