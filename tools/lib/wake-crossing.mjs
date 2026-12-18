// QA 4. Change ONLY the position of the idle steps around one fixed run.
// Anchor the endpoint to both the moving and settled observations. Test
// every body phase in a rule period and the adjacent period boundary.
// node tools/lib/wake-crossing.mjs GAME NIGHTS STUDY --write|--verify OUT
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {approach,site,names,sample} from './wake-study.mjs';
import {walker} from './shelter-route.mjs';
import {sha,digest} from './locker-night.mjs';
const eq=assert.deepEqual,round=v=>+v.toFixed(6);
const old=(book,who,key)=>book.rows.find(r=>r.id===who+'-'+key).actual[0];

export function run(m,book,i,route,lead){
  const {hz,period,first,data:{rules:r}}=m,who=names[i];
  assert(Number.isInteger(lead)&&lead>=0&&lead<=period);
  const due=r.wakes[0]*hz,last=due+r.wakeWait*hz;
  const {base,cross}=route,start=due-lead-(cross-base);
  assert(start>=base);
  const w=walker(m,first[i]),{s,n,b,step,wait}=w,c=n.C[i],trace=[];
  const dest=old(book,who,'inside').onStep;
  eq(old(book,who,'enter').onStep,dest);
  eq([s.brain,c.wakeAt,n.order[0]],[null,r.wakes[0],i]);
  let prior,at,actual;
  s.onStep((cues,told,session)=>{
    const x=sample(cues,told,session);trace.push(x);
    eq([x.k,x.t,x.k%period,x.player[4],n.P.hidden],[b.steps,b.steps/hz,0,'free',-1]);
    if(b.steps===due-period){
      assert(!c.awake);
      prior={player:x.player.slice(0,2),node:n.P.node,walk:c.dP,straight:c.eP};
    }
    if(b.steps===due){
      eq([n.P.node,round(n.P.px),round(n.P.py)],[dest.node,dest.x,dest.z]);
      at={player:x.player,awake:c.awake,grace:c.graceUntil,walkAfter:c.dP};
    }
    const woke=told.filter(q=>q.type==='wake');
    eq(cues.filter(q=>q.what==='wake').map(q=>q.who),woke.map(q=>q.who));
    if(woke.length){
      eq(woke.map(q=>q.who),[who]);assert(c.awake&&!actual);
      actual={k:b.steps,at:n.t,until:c.graceUntil};
    }
  });
  const prefix=route.commands.slice(0,base),move=route.commands.slice(base,cross);
  for(const input of prefix)step(input);
  wait(start-base);
  for(const input of move)step(input);
  eq(b.steps,due-lead);
  const stop=[b.x,b.z,b.yaw,b.pitch,b.torch,b.phase];
  for(;!actual&&b.steps<=last;)step();
  assert(actual&&at&&prior&&!s.over);
  eq([b.x,b.z,b.yaw,b.pitch,b.torch,b.phase],stop);
  const held=prior.walk<=r.wakeClear;
  eq([actual.k,actual.at,actual.until,at.awake],held?
    [last,last/hz,last/hz+r.wakeTell,false]:[due,due/hz,-1,true]);
  const stats=w.stats();eq([stats.maxGap,stats.checks],[0,stats.steps*2]);
  const movement=digest(w.commands.filter(v=>v.move.some(Boolean)||v.turn.some(Boolean)));
  const record={who,seed:first[i],lead,start,arrived:due-lead,
    prior,at,actual,metres:stats.metres,steps:stats.steps,ticks:trace.length,
    commands:stats.commands,movement,trace:digest(trace)};
  return {record,commands:w.commands,trace};
}

function sweep(m,book,i,reverse){
  const route=approach(m,i,true),who=names[i],data=[];
  const phases=Array.from({length:m.period+1},(_,i)=>i);
  for(const n of reverse?phases.toReversed():phases)data[n]=run(m,book,i,route,n).record;
  const a=data[0],b=data.at(-1);
  for(const v of data){
    eq([v.movement,v.metres,v.at.player],[a.movement,a.metres,a.at.player]);
    eq(v.arrived,a.arrived-v.lead);eq(v.start,a.start-v.lead);
  }
  eq([round(a.prior.walk),a.actual.at,b.actual.at,b.actual.until],
    [old(book,who,'enter').previous.walk,old(book,who,'enter').at,old(book,who,'inside').at,old(book,who,'inside').until]);
  const cuts=data.slice(1).filter((v,j)=>v.actual.at!==data[j].actual.at);
  eq(cuts.length,1);
  const slow=cuts[0],fast=data[slow.lead-1];
  eq(slow.start,fast.start-1);eq(slow.actual.at-fast.actual.at,m.data.rules.wakeWait);
  assert(fast.at.awake&&!slow.at.awake);
  return {who,seed:a.seed,stop:old(book,who,'enter').onStep,
    boundary:[fast,slow].map(v=>({lead:v.lead,start:v.start,arrived:v.arrived,
      earlier:v.prior.walk,wake:v.actual.at,until:v.actual.until})),data};
}

if(import.meta.url===pathToFileURL(resolve(process.argv[1]??'.')).href){
  const [dir,prior,study,op,out]=process.argv.slice(2);
  eq(dirname(resolve(out)),resolve('out/work'));assert(['--write','--verify'].includes(op));
  const m=await site(dir,prior),book=JSON.parse(read(study));
  eq([m.pin,m.ledger],[book.pin,book.ledger]);
  const reverse=op==='--verify',actors=[];
  for(const i of reverse?[2,1,0]:[0,1,2])actors[i]=sweep(m,book,i,reverse);
  const all=actors.flatMap(v=>v.data);
  const totals={runs:all.length,inputs:all.reduce((a,v)=>a+v.steps,0),ticks:all.reduce((a,v)=>a+v.ticks,0),
    onTime:all.filter(v=>v.at.awake).length,delayed:all.filter(v=>!v.at.awake).length};
  const raw=Buffer.from(JSON.stringify({pin:m.pin,prior:m.ledger,study:sha(read(study)),hz:m.hz,period:m.period,totals,actors})+'\n');
  m.pkg.site.clean();
  if(op==='--write'){
    const {bsize,bavail}=statfsSync('.');assert(bsize*bavail>2101248*1024+raw.length+4096);
    write(out,raw,{flag:'wx'});
  }
  assert(read(out).equals(raw),'changed crossing');
  for(const a of actors)console.log(a.who,a.stop.walk,JSON.stringify(a.boundary));
  console.log(op,JSON.stringify(totals),raw.length,sha(raw));
}
