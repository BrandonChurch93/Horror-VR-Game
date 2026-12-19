// QA 10. No page and no edits to night state. Use ordinary x/y, never the
// scripted node override (it skips reach checks). Compare with human.mjs.
// node tools/lib/breaker-walk.mjs BUILT_GAME [--controls] [--report NEW.json]
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {writeFileSync} from 'node:fs';
import {sha,digest} from './locker-night.mjs';
import {original} from './comfort-release.mjs';
import {breakerBuild} from './breaker-build.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(5);
const on=room=>({type:'light',room}),off=room=>({type:'lightout',room});
const hand=room=>({...off(room),by:'hand'}),click=(room,why='resting')=>({type:'click',room,why});
const filter=e=>['click','light','lightout','snuff'].includes(e.type);

export async function open(site){
  const [{loadWorld},{createSim}]=await Promise.all(['tools/lib/world-node.mjs','src/sim/night.js'].map(site.load));
  const w=loadWorld(join(site.root,'data'),{losTable:false,keep:1500}),sim=createSim(w);
  const r=JSON.parse(site.read('config/rules.json')),map=JSON.parse(site.read('data/map.json'));
  const {nav,X,Y,IX,IP}=w,ss=nav.switches,dt=r.dt,hold=r.lights.hold,cool=r.lights.cool;
  eq([r.faults,r.night,r.jobs.count,r.jobs.minWalk,dt,hold,cool,r.player.walk,ss.length,sim.NR],
    [true,720,3,25,.25,25,45,2,16,14]);
  eq(ss.map(({node,...s})=>s),map.switches);
  eq([...new Set(ss.map(s=>s.room))],map.rooms.map(s=>s.id));
  eq(ss.flatMap((s,i)=>s.room==='corridor'?[i+1]:[]),[6,7,8]);
  function start(seed=1){
    // Only the actors are isolated. Ordinary faults (including J1) still happen.
    const n=sim.openNight(r,null,seed,{tell:true,only:[]}),route=[],rows=[];
    let u=nav.start.node,x=X[u],y=Y[u],fx=0,fy=-1,travel=0;
    const tick=(sw=-1,pace='still',fix=-1)=>{
      const i=n.step;
      assert(n.tick({x,y,fx,fy,pace,flash:false,tablet:false,sw,fix}));
      eq([n.step,n.t,n.P.own,n.P.hx,n.P.hy],[i+1,i*dt,true,x,y]);
      assert(n.C.every(c=>!c.awake)&&!n.done);
      const raw=[],eff=[];
      for(let j=0;j<sim.NR;j++){
        if(n.roomLit[j])raw.push(nav.rooms[j].id);
        if(n.roomLitEff(j))eff.push(nav.rooms[j].id);
      }
      const v={i,t:n.t,sw,fix,raw,eff,dark:n.F.dark,events:n.told.filter(filter),
        noise:n.sounds.filter(e=>e.what==='switch'),node:n.P.node,x,y};
      rows.push(v);return v;
    };
    function go(target,pace='walk',legacy=false){
      const begin=n.step,at=travel,edges=[u];
      let budget=0;
      while(u!==target){
        assert(n.step-begin<256);
        budget+=r.player[pace]*dt;
        const x0=x,y0=y;
        while(u!==target&&budget>0){
          const v=sim.nextHop(u,target);
          assert(v!==u&&IX.subarray(IP[u],IP[u+1]).includes(v));
          const dx=X[v]-x,dy=Y[v]-y,d=Math.hypot(dx,dy);
          assert(d>0);
          if(legacy&&budget<d)break; // exactly the old whole-edge walker
          fx=dx;fy=dy;
          if(budget<d){x+=dx*budget/d;y+=dy*budget/d;travel+=budget;budget=0;break;}
          travel+=d;budget-=d;u=v;x=X[u];y=Y[u];edges.push(u);
        }
        if(!legacy)assert(Math.hypot(x-x0,y-y0)<=r.player[pace]*dt+1e-8);
        tick(-1,pace);
      }
      assert(n.step>begin);eq(n.P.node,target);
      route.push({from:begin,until:n.step,m:round(travel-at),hops:edges.length-1,path:digest(edges)});
    }
    return {n,tick,go,route,rows};
  }
  return {start,ss,sim,nav,r,dt,hold,cool};
}

// Validate against the specification and event stream, not the game's two
// deadline variables. The stream includes a row even when nobody pressed.
function check(v,asked,s,events,stored,live=stored,dark=false){
  eq([v.sw,v.events,v.raw,v.eff,v.dark],[asked,events,stored?[s.room]:[],live?[s.room]:[],dark]);
  eq(v.noise,asked<0?[]:[{node:s.node,r:5,loud:false,byPlayer:true,hide:-1,what:'switch'}]);
  if(asked>=0)eq(v.node,s.node);
}
function judge(a,k,data,mode){
  const {dt,hold,cool,ss}=data,s=ss[k],room=s.room,H=hold/dt,C=cool/dt;
  const simultaneous=mode==='collision',last=mode==='legacy'?H+C+2:H+2*C+1;
  eq(a.length,last+1);
  const pop=a[H],again=a[H+C],manual=a[H+C+1],first=a[0];
  eq([pop.t-first.t,again.t-pop.t,manual.t-again.t],[hold,cool,dt]);
  for(const [i,v] of a.entries()){
    eq([v.t,v.i,v.x,v.y,v.node],[first.t+i*dt,first.i+i,first.x,first.y,s.node]);
    if(i===0||i===H+C||i===H+2*C+1)check(v,k,s,[on(room)],true);
    else if(i<H)check(v,-1,s,[],true);
    else if(i===H)check(v,simultaneous?k:-1,s,simultaneous?[off(room),click(room)]:[off(room)],false);
    else if(i===H+C+1)check(v,k,s,[hand(room)],false);
    else {
      const press=i<H+C?!simultaneous||i===H+C-1:i===H+C+2||i===last-1;
      check(v,press?k:-1,s,press?[click(room)]:[],false);
    }
  }
  const failed=a.slice(H+1,H+C).filter(v=>v.events.some(e=>e.why==='resting'));
  const stamp=v=>[v.i,v.t];
  return {on:stamp(first),cut:stamp(pop),firstRejected:stamp(failed[0]),lastRejected:stamp(failed.at(-1)),
    rejectedAfterCut:failed.length,restart:stamp(again),byHand:stamp(manual),
    afterHand:mode==='legacy'?null:stamp(a.at(-1)),rows:a.length,trace:digest(a)};
}

export async function measure(site,controls=false){
  const {game,tree,js}=site.release??original;
  const data=await open(site),{start,ss,sim,r,dt,hold,cool}=data,H=hold/dt,C=cool/dt;
  eq(r.noise.sw,5);
  const cases=[],pairs=[],power=[],rejected=[];
  const veto=(name,fn)=>{assert.throws(fn,{code:'ERR_ASSERTION'});rejected.push(name);};
  function trial(k,mode){
    const {n,tick,go,rows,route}=start(),s=ss[k];
    go(s.node,'walk',mode==='legacy');
    const mark=rows.length;
    const first=tick(k),j=sim.R[s.room];
    eq(n.litUntil[j],first.t+hold);
    // Observe natural expiration; never derive the instant from litUntil.
    let lit=0;
    while(n.roomLit[j]&&lit<hold+dt){
      tick(mode==='collision'&&lit===hold-dt?k:-1);lit+=dt;
    }
    eq(lit,hold);eq(n.coolUntil[j],n.t+cool);
    let count=0;
    do {
      const v=tick(mode==='collision'&&n.t+dt<n.coolUntil[j]-dt?-1:k);
      if(v.eff.length)break;
      if(v.sw===k)count++;
    }while(n.t-first.t<hold+cool+dt);
    eq(n.t-first.t,hold+cool);
    tick(k);eq(n.coolUntil[j],n.t+cool);
    tick(k);
    if(mode!=='legacy'){
      for(let i=2;i<C-1;i++)tick();
      tick(k);tick(k);
    }
    const series=rows.slice(mark),v=judge(series,k,data,mode);
    eq(count,v.rejectedAfterCut);eq(n.jobs.length,1);assert(!n.F.dark);
    if(controls&&mode==='sweep'&&k===13){
      const wrong=(name,i,p)=>veto(name,()=>judge(series.with(i,{...series.at(i),...p}),k,data,mode));
      wrong('quarter early',H+C-1,{events:[on(s.room)],raw:[s.room],eff:[s.room]});
      wrong('quarter late',H+C,{events:[click(s.room)],raw:[],eff:[]});
      wrong('stale lamp',H,{eff:[s.room]});wrong('wrong room',0,{raw:['lobby']});
      wrong('manual instead of cutoff',H,{events:[hand(s.room)]});
      wrong('no click sound',H+1,{noise:[]});wrong('extra sound',H,{noise:first.noise});
      wrong('wrong refusal',H+C-1,{events:[click(s.room,'breaker')]});
      wrong('no cooldown by hand',H+C+2,{events:[on(s.room)]});
      wrong('one second lost',3,{t:series[3].t+1});
      veto('missing sample',()=>judge(series.toSpliced(10,1),k,data,mode));
    }
    return {id:k+1,room:s.room,mode,firstFault:n.jobs[0].code,route,...v};
  }
  for(const [k] of ss.entries())for(const mode of ['sweep','collision'])cases.push(trial(k,mode));
  const old=JSON.parse(site.read('out/human.json')).checks.find(h=>h.litSeconds!==undefined);
  const record=trial(13,'legacy'),oldCounter=record.rejectedAfterCut*dt;
  eq([record.room,old.ok,old.litSeconds,old.restSeconds,oldCounter,old.cool],
    ['office',true,hold,cool-dt,cool-dt,cool]);
  // A corridor switch reached from either other switch must inherit the
  // same room timer. Arrive before cutout; don't relight by standing there.
  for(const i of [5,6,7])for(const j of [5,6,7])if(i!==j){
    const {go,n,tick,route,rows}=start(),s=ss[i],b=ss[j];
    go(s.node);const first=tick(i);check(first,i,s,[on(s.room)],true);
    go(b.node,'run');assert(n.t<first.t+hold);
    for(const v of rows.slice(first.i+1))check(v,-1,s,[],true);
    while(n.t<first.t+hold-dt)check(tick(),-1,b,[],true);
    const out=tick(j);check(out,j,b,[off(b.room),click(b.room)],false);
    while(n.t<out.t+cool-2*dt)check(tick(),-1,b,[],false);
    check(tick(j),j,b,[click(b.room)],false);check(tick(j),j,b,[on(b.room)],true);
    eq([out.t-first.t,n.t-out.t],[hold,cool]);pairs.push({from:i+1,to:j+1,route,trace:digest(rows)});
  }
  // Real J1 at the start node. Walk to each switch after the trip, repair
  // in the Plant room, then walk back; no manual clearing of the flag.
  for(const [k,s] of ss.entries()){
    const {n,tick,go,route,rows}=start(14);
    while(!n.jobs.length&&n.step<230)tick();
    const fault=n.jobs[0];eq([fault.code,n.F.dark,fault.brokeAt],['J1',true,27]);
    go(s.node);const v=tick(k);check(v,k,s,[click(s.room,'breaker')],false,false,true);
    eq([n.coolUntil[sim.R[s.room]],n.litUntil[sim.R[s.room]]],[0,0]);
    go(fault.node);
    for(let h=0;h<fault.secs/dt;h++){
      tick(-1,'still',0);eq(n.F.dark,h+1<fault.secs/dt);
      assert(!n.roomLit.some(Boolean));
    }
    assert(n.told.some(e=>e.type==='fixed'&&e.job==='J1'));eq(n.t,fault.fixedAt);
    go(s.node);check(tick(k),k,s,[on(s.room)],true);eq(n.jobs.length,1);
    power.push({id:k+1,times:[fault.brokeAt,v.t,fault.fixedAt,n.t],route,trace:digest(rows)});
  }
  // A failed supply masks a previously lit circuit. A switch with its
  // latch still on is not the same case as pressing an already-off one.
  const a=start(14),s=ss[13];
  a.go(s.node);while(a.n.t<10-dt)a.tick();
  check(a.tick(13),13,s,[on(s.room)],true);
  while(a.n.t<27-dt)check(a.tick(),-1,s,[],true);
  const trip=a.tick();check(trip,-1,s,[],true,false,true);
  eq(a.n.jobs[0].code,'J1');check(a.tick(13),13,s,[hand(s.room)],false,false,true);
  const refused=a.tick(13);check(refused,13,s,[click(s.room,'breaker')],false,false,true);
  const far=start(),remote=far.tick(0);eq([remote.events,remote.noise,remote.eff,remote.raw],[[],[],[],[]]);
  if(controls){
    veto('hidden power loss',()=>check({...trip,eff:['office']},-1,s,[],true,false,true));
    veto('resting not tripped',()=>check({...refused,events:[click('office')]},13,s,[click('office','breaker')],false,false,true));
  }
  site.clean();
  return {game,tree,js,config:sha(site.read('config/rules.json')),dt,hold,cool,actors:false,
    cases,pairs,power,latched:{trip,off:a.rows.at(-2),refused},far:remote,
    legacy:{test:sha(site.read('tools/human.mjs')),prior:sha(site.read('out/human.json')),
      record,oldCounter,elapsed:record.restart[1]-record.cut[1]},rejected};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,...options]=process.argv.slice(2),r=await measure(breakerBuild(dir).site,options.includes('--controls'));
  const file=options.indexOf('--report'),bytes=Buffer.from(JSON.stringify(r)+'\n');
  if(file>=0)writeFileSync(options[file+1],bytes,{flag:'wx'});
  for(const v of r.cases.filter(c=>c.mode==='sweep'))
    console.log('S'+v.id,v.room,'on/cut/last rejected/on/off by hand/on seconds',
      [v.on,v.cut,v.lastRejected,v.restart,v.byHand,v.afterHand].map(t=>t[1]).join(' '),'rejections',v.rejectedAfterCut,v.firstFault);
  console.log('Simultaneous cutoff and press:',r.cases.length/2,'shared routes:',r.pairs.length,
    'tripped, repaired and relit:',r.power.length,'negative controls:',r.rejected.length);
  console.log('Historical office counter',r.legacy.oldCounter,'elapsed',r.legacy.elapsed,'latched during outage:',r.latched.trip.raw,'effective',r.latched.trip.eff);
  console.log('Report SHA-256',sha(bytes));
}
