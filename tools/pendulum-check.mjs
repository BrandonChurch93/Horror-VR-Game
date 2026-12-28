// R812. Independent payment ledger for two physical hands. No game imports this.
// node --max-old-space-size=3900 tools/pendulum-check.mjs [full nine14 nine15]
// node --max-old-space-size=3900 --import ./tools/daybreak-trial.mjs tools/pendulum-check.mjs trial
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,dt,hash} from './lib/listener-walk.mjs';
import {fixtures,series,play} from './pendulum-run.mjs';
import {cases,units,unit} from './pendulum-tape.mjs';
export {fixtures,series};

const eq=assert.deepStrictEqual,start=357.75,contact=30931;
const range=(k,n)=>Array.from({length:n},(_,i)=>k+per*i);
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const tips=[[.234,1.262,23.35],[.234,1.262,23.27],[.234,1.238,23.31],
  [.234,1.238,23.25],[25.4,1.25,36.188]];
eq([hz,dt,per,units,unit],[60,.25,15,720,12]);

// Inventories are specified before playing the route. Count by finger
// position, NOT by the ring that was drawn after a press. On first15
// the error cancels in the sum, but it changes two individual charges.
function schedule(p,trial){
  const {key,o}=p,short=o.tape==='fine';
  const one=!trial&&key==='first15',nine=!trial&&['nine15','long15'].includes(key);
  const lift=key==='lost'||key==='lift',out=key==='outage'||key==='pause';
  const hit=short&&!nine,win=!hit&&key!=='chained';
  const keys=[range(25140,one?5:4),range(25245,one?3:4),range(25350,nine?5:4),
    lift?[25440,...range(25470,3)]:range(25440,short||nine?3:4)];
  const rec=hit?[]:out?[...range(32025,16),...range(32325,16)]:range(32025,win?32:31);
  return {keys,rec,hit,win,sensor:hit?-1:nine?424.5:lift?425:424.75,recorder:win?out?542.5:541.5:-1};
}
function accounts(p,r,d){
  const {keys,rec,hit,win,sensor,recorder}=d;
  const paid=[...keys,rec].flatMap((a,i)=>a.map(k=>[k,i===4?2:0,i]));
  const row=new Map(r.touches.map(a=>[a[0],a])),tip=new Map(r.hands.map(a=>[a[0],a[2]]));
  eq([row.size,tip.size,r.hands.length,r.touches.length],Array(4).fill(hit?450:1070));
  const credits=r.beats.filter(q=>q.t>=start&&q.input.fix>=0);
  eq(credits.map(q=>[q.step,q.input.fix]),paid.map(([s,i])=>[s,i]),p.key+' credit times');
  for(const [i,[k,which,b]] of paid.entries()){
    const [step,use,,,turn,pressed,,request]=row.get(k);
    eq([step,use,turn,pressed,request,credits[i].input.pace,r.steps[k-1][9]],
      [k,true,which?0:b,which?0:b,true,'still',true]);
    assert(distance(tip.get(k),tips[b])<2e-7,p.key+' fingertip at '+k);
  }
  const ticks=keys.flat();
  eq([ticks.length,rec.length],[hit?15:16,hit?0:win?32:31]);
  eq([hit?-1:ticks.at(-1)/hz,win?rec.at(-1)/hz:-1],[sensor,recorder]);
  // The last recorded step is sampled for input. The resulting rule
  // change appears on the next body step. Walk ALL callbacks, not just
  // the visible redraws and the two eventual results.
  let a=0,b=0;
  eq(r.jobs.length,r.beats.length-start/dt);
  for(const [i,job] of r.jobs.entries()){
    const t=start+i*dt,k=t*hz,q=r.beats[t/dt];
    if(k===ticks[a])a++;
    if(k===rec[b])b++;
    const alarm=hit||t<sensor,down=t>=510.5&&(!win||t<recorder);
    eq([q.t,q.step],[t,k]);
    eq(job,[k,[['J6',a*dt,alarm?-1:sensor],['J1',3,352.75],
      ...(t>=510.5?[['J11',b*dt,down?-1:recorder]]:[])],alarm,alarm?[6,5]:null,down,false]);
    const sounds=what=>q.sounds.filter(s=>s.what===what).map(s=>s.job);
    eq(sounds('fault'),[...(alarm?['J6']:[]),...(down?['J11']:[])]);
    eq(sounds('fault fixed'),t===sensor?['J6']:t===recorder?['J11']:[]);
  }
  eq([a,b],[ticks.length,rec.length]);
  const changes=r.beats.flatMap(q=>q.events.filter(e=>e.job).map(e=>[q.t,e.type,e.job]));
  eq(changes,[[26.25,'break','J6'],[282.5,'break','J1'],[352.75,'fixed','J1'],
    ...(hit?[]:[[sensor,'fixed','J6']]),[510.5,'break','J11'],...(win?[[recorder,'fixed','J11']]:[])]);
  for(const [k,use,prog,fixed,turn,pressed,target,request] of r.touches){
    const rack=k>31980,list=rack?rec:ticks,t=rack?recorder:sensor;
    eq([use,prog,fixed],[request,dt*list.filter(v=>v<k).length,t>=0&&k>t*hz?t:-1]);
    if([25200,25410].includes(k)){
      const index=k===25200?0:2,stale=p.gap===k-per&&!p.near;
      eq([turn,pressed,target,use],[stale?index:index+1,index,(index+1-(stale?dt:0))/4,
        stale&&!r.proof.trial]);
    }
    if(p.o.lost===0&&k>=25450&&k<=25464||p.o.lost===1&&k>=32260&&k<=32319)
      eq([tip.get(k),use,pressed],[null,false,-1]);
  }
  return {counts:[...keys,rec].map(a=>a.length),paid:hash(paid),sensor,recorder};
}
function clocks(p,r,{hit}){
  const {stats}=r.proof;
  eq(r.proof.clock,hit?31246:43711);
  for(const [i,s] of stats.entries()){
    if(hit&&i===1){eq(s,{draws:0,actual:{},carry:[],stalls:[],missing:0,lostSteps:0});continue;}
    const n=i?620:450,m=n*p.rate/hz,skip=!i&&p.gap,steps=p.near?14:15;
    eq(s.actual,skip?{0:87,1:n-steps,[steps]:1}:{0:m-n,1:n});
    eq(s.draws,skip?p.near?524:523:m);
    eq(s.carry.map(x=>Math.round(x*units)),p.rate===72?[11,9,7,5,3,1]:p.rate===90?[9,5,1]:[7,1]);
    eq(s.stalls.map(([k,last,n,t,c,a])=>[k,last,n,t*units,Math.round(c*units),Math.round(a*unit)]),
      skip?[[p.gap,p.gap+steps,steps,p.near?170:180,p.near?3:1,p.near?3:1]]:[]);
    eq([s.missing,s.lostSteps],p.o.lost===i?i?[72,60]:[18,15]:p.o.blink&&!i?[1,0]:[0,0]);
  }
  eq(r.lights.length,stats[0].draws+stats[1].draws);
  const steps=new Map(r.touches.map(q=>[q[0],q]));
  for(const [,n,k,code,turn,pressed,target,use,colour,prompt] of r.lights){
    if(!n&&!steps.has(k))continue; // the first refresh can precede the first step
    const [,asked,prog,fixed,,touch]=steps.get(k),rack=code==='J11';
    eq([pressed,use,target],[touch,asked,prog/(rack?8:4)]);
    if(fixed>=0)eq([turn,colour,prompt],[-1,'#30d060',null]);
    else if(!rack&&k>=25140&&k<=25512){
      const end=4-prog;
      eq(prompt,'Hold the ringed key: '+(turn+1)+' of 4 ('+end.toFixed(1)+' s)');
    }
  }
}
function ending(r,{hit,win}){
  const {proof:a,result,after,rays}=r,q=a.report,when=hit?240:450;
  const line=hit?'Night 1: The Lamplighter caught you at 4:17 AM, with 1 of 3 faults fixed.':
    win?'Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.':
    'Night 1: 6 AM came with 2 of 3 faults fixed. Still broken: the cameras drop out. The doors stayed chained.';
  eq([q.night,q.seed,q.jobs,q.win,q.caughtBy,q.reason,q.jobsFixed,q.endT,q.clock,q.line],
    [1,425,['J6','J1','J11'],win,hit?'lamp':null,hit?'caught':win?'dawn':'jobs left broken',
      hit?1:win?3:2,hit?515.5:719.75,hit?'4:17 AM':'6:00 AM',line]);
  eq(result.faultsAtEnd,hit?['J6','J11']:win?[]:['J11']);
  const threat=r.beats.flatMap(q=>q.t<start?[]:q.events.filter(e=>!e.job&&e.type!=='aware')
    .map(e=>[q.t,e.type,e.who]));
  eq(threat,hit?[[515,'hunt','lamp'],[515.5,'caught','lamp']]:[[530,'wake','statue']]);
  eq(rays.filter(t=>t.t>=start&&t.sees).map(t=>[t.t,t.old,t.exact,t.graph.hits,t.moving.solid,t.after.caught]),
    hit?[515,515.25,515.5].map((t,i)=>[t,['lamp'],['lamp'],0,0,i===2]):[]);
  if(hit)eq([result.catchWhile,after.at(-1).slice(0,2)],['travel',[179,1]]);
  else eq([after[0].at(-1),after.at(-1)[0],after.at(-1).at(-1)],[.85,389,win?-.03025:.85]);
  eq(a.again.map(v=>v.slice(0,4)),[[when,0,0,1],[when+per,per,per,0]]);
  eq(a.next,'1966492baddad9a92b3495d1af00f96510e47b7d9819214ef47131a7c882a0b8');
  eq(a.state,'23a9713b498a3ec60533dedc106a76e4fe6cecbcd0b2618cb301747ff6dcd089');
}
export async function verify(f,p,trial=false,watch){
  const d=schedule(p,trial),r=await play(f,p,trial,watch),a=r.proof;
  eq(a.fed,hash(p.body.slice(0,a.steps)));eq(a.controls,hash(p.body));
  const record=accounts(p,r,d);clocks(p,r,d);ending(r,d);
  // A catch terminates input. Only compare the prefix actually fed
  // to BOTH games. Keep the full planned recording as a separate hash.
  const common={fed:hash(p.body.slice(0,contact)),hands:hash(r.hands.slice(0,450)),
    path:hash(r.steps.slice(0,contact).map(v=>v.slice(0,-1)))};
  return {proof:a,record,common,hands:r.hands,stamp:hash([a,record,common])};
}
function pair(a,b){
  for(const k of ['clocks','body','beats','calls','screens','stats','eyes','effects','touches',
    'report','after','next','state'])eq(a.proof[k],b.proof[k],a.proof.key+' '+k);
  eq(a.record,b.record);eq(a.common.path,b.common.path);
  assert.notEqual(a.proof.controls,b.proof.controls);
  let max=0;
  for(const [i,[k,...left]] of a.hands.entries()){
    const [s,...right]=b.hands[i];eq(k,s);
    for(const [j,u] of left.entries()){
      const v=right[j];
      if(!u||!v)eq(u,v);else max=Math.max(max,distance(u,v));
    }
  }
  assert(max<1e-7);return max;
}
function compare(rows,trial){
  const find=k=>rows.find(r=>r.proof.key===k);
  const unique=(ks,fn)=>new Set(ks.map(k=>fn(find(k)))).size;
  const full=['full','ninety','fast','long15'],short=['short','short90','short120','first14','first15','nine14','nine15'];
  for(const group of [full,short]){
    eq(unique(group,r=>r.proof.controls),1);eq(unique(group,r=>hash(r.common)),1);
    eq(unique(group,r=>r.proof.plan),group.length);
    eq(unique(group,r=>r.proof.beats),trial?1:group===full?2:3);
    eq(unique(group,r=>r.proof.report.reason),trial||group===full?1:2);
    if(trial)eq(unique(group,r=>r.proof.body),1);
  }
  for(const group of [['blink','full'],['lost','lift'],['outage','pause']])
    for(const k of ['body','beats','touches','effects'])eq(unique(group,r=>r.proof[k]),1);
  eq(unique(cases,r=>hash(r.proof.again[0][4])),2);
  eq(unique(cases,r=>hash(r.proof.again[1][4])),1);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),trial=args[0]==='trial',rows=[];
  if(trial)args.shift();
  const f=await fixtures();let max=0;
  for(const key of args.length?args:cases){
    const pairRows=[];
    for(const hand of ['left','right']){
      const r=await verify(f,series(key,hand),trial);
      const {proof:a,record:m,stamp}=r;
      console.log('Route',key,hand,stamp,JSON.stringify([m.counts,m.sensor,m.recorder,a.report.reason,
        a.draws,a.stats.map(s=>[s.draws,s.actual[0]??0]),a.beats.slice(0,12)]));
      pairRows.push(r);rows.push(r);
    }
    max=Math.max(max,pair(...pairRows));
  }
  if(!args.length){
    for(const side of ['left','right'])compare(rows.filter(r=>r.proof.hand===side),trial);
    const sum=fn=>rows.reduce((n,r)=>n+fn(r.proof),0);
    console.log('Pendulum',trial?'trial':'game',rows.length,sum(a=>a.steps),sum(a=>a.rules),sum(a=>a.draws),
      ...['dawn','caught','jobs left broken'].map(s=>sum(a=>Number(a.report.reason===s))),max);
    console.log('Hashes',hash(rows.map(r=>r.stamp)),hash(rows.map(r=>r.proof.controls)),hash(rows.map(r=>r.proof.plan)));
    for(const key of ['nine14','nine15']){
      const r=rows.find(r=>r.proof.key===key&&r.proof.hand==='right');
      console.log('Same prefix',key,r.proof.fed,...Object.values(r.common));
    }
  }
}
