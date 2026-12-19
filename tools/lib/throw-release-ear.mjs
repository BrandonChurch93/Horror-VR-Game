// R456: can the missing landing actually cost the player a distraction?
// Start four nights, changing only the game and the release button. Pick
// the time on a quiet patrol, before playing any of the delayed throws.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {releaseLab} from './throw-contact.mjs';
import {packed,carried} from './comfort-release.mjs';
import {playTo} from './throw-release-walk.mjs';
import {choose} from './throw-listener.mjs';
import {patrol,clean} from './noise-hearing.mjs';
import {player,foot,distance,close} from './noise-route.mjs';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual,[base,trial,loss,out,mode,...extra]=process.argv.slice(2);
assert(!extra.length&&out&&['--make','--read','--strict'].includes(mode));
const bytes=read(loss),receipt=sha(bytes);
eq(receipt,'716edcfdb773806f14d1d6ac715a343ef21cbe57b5217adf0ac6208c16ae9961');
const r=JSON.parse(bytes).affected.find(q=>q.i===915);
eq([r.code,r.missing,r.outside],['N31',true,true]);
const snap=n=>[n.t,n.step,n.P.node,n.sounds,n.C.map(patrol)];
function replay(lab,link,w,signal,expected){
  const {m}=lab,{hz,period,data:{rules,sim}}=m;
  const {marks,f,t:route}=link,{seed,wait,time,d,after,before}=w;
  const t=player(m,f,seed,true),{s,n,b,o,c}=t;
  const log=sim.openNight(structuredClone(rules),null,seed,{tell:true,trace:true});
  const heard=[],path=[],extraSteps=wait*period;
  eq(marks.hit+extraSteps,time*hz+1);
  const goal=signal.node;
  s.onStep((sounds,told)=>{
    log.tick(structuredClone(s.inputs.at(-1)));
    eq(snap(log),snap(n));
    for(const e of log.told)if(e.type==='heard')heard.push([log.t,e.what,e.r,e.from]);
    if(n.t<time-rules.dt)return;
    assert(clean(n)&&!n.F.fire&&!n.done);
    eq(n.C.filter(v=>v.awake).map(v=>v.id),['listener']);
    if(n.t===time-rules.dt)eq(patrol(c),before);
    const now=expected&&n.t===time;
    eq(n.sounds.filter(v=>v.loud),now?[signal]:[]);
    eq(told.filter(v=>v.type==='thrown').length,+now);
    eq(sounds.filter(v=>v.what==='landed').length,+now);
    eq(sounds.some(v=>v.what==='hunt starts'&&v.who==='listener'),false);
    if(now)eq([c.mode,c.ep?.player,c.last,c.loud],['hunt',false,goal,true]);
    if(!expected)eq(c.mode,'patrol');
    eq(c.heardAt,before[5]);
    path.push({t:n.t,at:n.posOf(c),node:c.node,mode:c.mode,target:c.last});
  });
  for(const [j,command] of route.commands.entries()){
    if(j===marks.held){
      const pose=[b.x,b.z,b.yaw,b.pitch,b.eye,...foot(o)];
      t.wait(extraSteps);
      eq([b.x,b.z,b.yaw,b.pitch,b.eye,...foot(o)],pose);
      eq([c.awake,c.mode,b.holding],[true,'patrol',f.i]);
    }
    t.step(command);
    if(link.points[j+1])eq([...foot(o),o.air,o.broken,o.moved,b.holding],link.points[j+1]);
  }
  t.wait(time*hz+1+after*period-b.steps);
  eq(n.t,time+after*rules.dt);
  eq(heard,expected?[[time,'thrown',signal.r,+d.toFixed(1)]]:[]);
  eq(t.events,expected?[{t:time,cue:link.snap.events[0].cue}]:[]);
  const submitted=s.inputs.flatMap((e,j)=>e.throws.map(q=>({j,...q})));
  eq(submitted,link.snap.thrown.map(e=>({...e,j:e.j+wait})));
  const actual=path.find(e=>e.mode==='search')??null;
  if(expected){
    assert(actual&&actual.t>time);
    eq([actual.node,actual.target],[goal,goal]);
    assert(path.filter(p=>p.t>=time&&p.t<actual.t).every(p=>p.mode==='hunt'&&p.target===goal));
    assert(distance(actual.at,[o.x,o.z])<rules.hand.reach);
  }else eq(actual,null);
  const commands=t.commands,inputs=s.inputs,held=marks.held+extraSteps;
  const data={held,landing:marks.landing+extraSteps,hit:marks.hit+extraSteps,submitted,heard,actual,
    end:foot(o),events:t.events,path,inputs:digest(inputs),commands:digest(commands),trace:digest(t.trace)};
  return {data,commands,inputs};
}

let w,signal,reference;
const record={receipt,case:r.i};
for(const [side,dir,pin] of [['base',base,packed],['trial',trial,carried]]){
  const lab=await releaseLab(dir);
  try{
    eq(lab.identity.game,pin.game);
    const on=playTo(lab,r,true),off=playTo(lab,r,false);
    eq([on.marks.release,on.marks.hit],[227,271]);close(on.snap.metres,4.5);
    eq([on.snap.thrown.length,on.snap.broken,on.sounds,off.sounds],[1,true,pin===packed,false]);
    if(pin===packed){
      signal=on.row.event.loud;
      const event={t:on.snap.events[0].t,loud:signal};
      w=choose(lab,{id:'N31-edge',event},off.t.s.inputs);
      eq(lab.m.data.sim.dist(w.before[2],signal.node),w.d);
      record.window=w;record.signal=signal;
    }
    const a=replay(lab,on,w,signal,pin===packed),b=replay(lab,off,w,signal,false);
    eq(a.commands,b.commands.map((x,j)=>j===a.data.held?{...x,throw:true}:x));
    eq(a.inputs.map(e=>({...e,throws:[]})),b.inputs);
    eq(a.data.path[0],b.data.path[0]);
    if(pin===packed){
      reference={a,b};
      const split=a.data.path.findIndex((p,i)=>distance(p.at,b.data.path[i].at)>1e-6);
      assert(split>0);record.split=a.data.path[split].t;
      record.patrolAtSearch=b.data.path.find(p=>p.t===a.data.actual.t);
    }else{
      eq(a.commands,reference.a.commands);eq(b.commands,reference.b.commands);
      eq(b.inputs,reference.b.inputs);eq(b.data.path,reference.b.data.path);
      eq(a.data.path,b.data.path);
    }
    record[side]={game:pin.game,on:a.data,off:b.data};
    console.log(side,'seed',w.seed,'time',w.time,'distance',w.d,'heard',JSON.stringify(a.data.heard),
      'search',JSON.stringify(a.data.actual),'hold',JSON.stringify(b.data.actual));
  }finally{await lab.close();}
}
const buf=Buffer.from(JSON.stringify(record)+'\n');
if(mode==='--make')write(out,buf,{flag:'wx'});
assert(read(out).equals(buf));
console.log('Awake comparison SHA-256',sha(buf));
if(mode==='--strict'){console.log('REFUSE lost distraction N31-edge');process.exitCode=2;}
