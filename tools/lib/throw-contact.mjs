// R464 independent acceptance. Reuse the 72 fixed aims and inputs chosen
// before the repair. No shift of the eye, hand, player or aim to clear a miss.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {sha,digest} from './locker-night.mjs';
import {setup} from './throw-lab.mjs';
import {drive} from './throw-controls.mjs';
import {key,cases} from './throw-check.mjs';
import {world,examples,watcher} from './throw-skin.mjs';
import {packed,carried,inspectBuild,pins} from './comfort-release.mjs';
import {near,distance} from './xr-shelter-stick.mjs';
import {add,sub,scale,flat,blocked} from './throw-line.mjs';

const eq=assert.deepEqual,clean=x=>JSON.parse(JSON.stringify(x));
const fixed='5f67e91001d2ff1816e7654aea3e37af18df253c8e9ee170ea4143707bdcf351';
const previous='2e6febca3fb7de2c6e389f4581d2ad58621f35ce532cf65453194d4932756a22';
const xyz=(a,b)=>near(distance(a,b),0,1e-7);
export async function releaseLab(dir){
  const release=pins(inspectBuild(dir).summary.game);
  assert(release===packed||release===carried||release.solid);
  return setup(dir,release);
}

// On the first run a higher support may end flight before the original
// floor. Detect that specific event only; never catch an assertion error
// or accept it as an early touchdown. Replay the whole controller stream.
export function pair(lab,test,room,diagnostic=null){
  const attempt=count=>{
    let mark=null,reached=false,thrown=null,held=null;
    const skin=room?watcher(lab,test,room,diagnostic):null;
    const a=drive(lab,{...test,quiet:false},null,(q,t,s)=>{
      if(q.label==='release')mark=q.step;
      if(mark!==null&&!reached&&!q.air){
        reached=true;
        if(q.label!=='floor'&&count===null)throw new Touchdown(q.step-mark+1);
      }
      if(q.label==='settled')thrown=structuredClone(s.inputs);
      skin?.watch(q,t);
    },count);
    assert(reached&&thrown);
    const b=drive(lab,{...test,quiet:true},null,(q,t,s)=>{
      if(q.label==='settled')held=structuredClone(s.inputs);
    },count);
    return {a,b,thrown,held,skin:skin?.sweep(a)};
  };
  class Touchdown{constructor(n){this.n=n;}}
  try{return attempt(null);}
  catch(e){if(!(e instanceof Touchdown))throw e;return attempt(e.n);}
}

export function inspectPair(lab,test,both,control){
  const {a,b,thrown,held,skin}=both,{row:r,command}=a,{row:q}=b;
  const {code,method,kind}=test,{hz,period,data:{rules,nav}}=lab.m;
  const {i,flight,mark,floor,due,events,voices,breaks}=r;
  const air=flight.length,last=flight.at(-1),land=kind==='drop',on=events[0];
  const id=key(test),old=control.row,active=digest(a),quiet=digest(b);
  eq(old.key,id);eq(a.command,b.command);
  eq([r.quiet,q.quiet,r.physics,r.beats,r.calls,r.floor,r.mark,r.due],
    [false,true,q.physics,q.beats,q.calls,q.floor,q.mark,q.due]);
  eq([air,mark+air-1,due,events.length,voices.length,q.events,q.voices],
    [skin.steps,floor,Math.ceil(floor/period)*period+1,1,1,[],[]]);
  eq([r.model,breaks,r.height,command.path.stop,command.path.count],
    [old.model,old.breaks,old.height,old.arc.stop,old.arc.steps]);
  const soFar=v=>v.filter(f=>f.step<mark);
  eq(soFar(a.states),soFar(b.states));eq(soFar(a.commands),soFar(b.commands));
  eq(thrown.length,held.length);
  const tick=(due-1)/period;
  for(const [j,v] of thrown.entries()){
    const h=held[j];eq(h.throws,[]);
    eq(v,j===tick?{...h,throws:[{i,x:last[0],y:last[2]}]}:h);
  }
  eq(on.step,due);eq(on.t,(due-1)/hz);assert(due>floor&&due-floor<=period);
  const [x,z]=flat(last).map(n=>+n.toFixed(2));
  eq(on.rule,{type:'thrown',what:code,x,y:z});eq([on.object.x,on.object.z],[x,z]);
  eq(voices,[{step:due,key:'land.'+code,at:{x,z},when:on.t,level:1}]);
  const node=on.loud.node;
  eq(on.loud,{node,r:old.event.loud.r,loud:true,byPlayer:false,hide:-1,what:'thrown'});
  assert(Number.isInteger(node)&&node>=0&&node<nav.N);
  const snap=distance([nav.x[node],nav.y[node]],flat(last));
  assert(snap<rules.hand.reach);
  const track=a.states.filter(t=>t.step>=mark&&t.step<=floor);
  eq(track.length,air);
  for(const [j,f] of track.entries()){
    eq([f.step,f.point,f.air,f.broken,f.holding],[mark+j,flight[j],j<air-1,breaks&&j===air-1,-1]);
    if(f.broken||f.air)assert(f.eligible!==i&&f.offered!==i);
    assert(!blocked(lab.m,f.point));
  }
  eq(a.states.find(t=>t.label==='settled').point,last);
  eq(q.again,null);
  assert(b.states.filter(v=>v.step>=mark).every(v=>v.holding===i&&!v.air&&!v.broken));
  if(land){
    const early=track.find(f=>f.label==='early');
    eq([early.air,early.offered,early.eligible,r.again],[true,-1,-1,breaks?-1:i]);
  }else eq(r.again,null);
  xyz(r.velocity,command.v);xyz(command.from,old.arc.release);
  const original=lab.identity.game===packed.game;
  const start=add(sub(flight[0],scale(r.velocity,1/hz)),[0,rules.hand.gravity/(hz*hz),0]);
  // A refused step cannot be inverted as a free one. Recover the launch
  // from the actual command and preceding held state, require zero drift,
  // and flag a cancelled rise rather than silently passing it.
  let refusedRise=false;
  if(!original&&kind==='wall'&&distance(flat(flight[0]),flat(command.from))<1e-7){
    const c=a.commands.find(v=>v.step===mark),p=c.pitch,cp=Math.cos(p);
    eq([c.label,c.pace],['release','still']);
    if(method==='mouse'){
      eq(c.press,true);
      xyz([c.x-.3*Math.sin(c.yaw)*cp,rules.hand.eye-.15,c.z-.3*Math.cos(c.yaw)*cp],old.arc.release);
    }else{
      eq(c.grip,false);
      xyz(add(r.held,sub(c.hand,r.carry)),old.arc.release);
      xyz(r.thrown.foot,old.arc.release);
    }
    if(r.velocity[1]>0&&Math.abs(flight[0][1]-command.from[1])<1e-7){
      refusedRise=true;
      near(flight[1][1],command.from[1]-rules.hand.gravity/(hz*hz));
      start[1]=old.arc.release[1];
    }else near(start[1],command.from[1]);
    start[0]=old.arc.release[0];start[2]=old.arc.release[2];
    for(const f of flight)near(distance(flat(f),flat(start)),0);
  }
  xyz(start,command.from);
  if(method!=='mouse')xyz(r.thrown.foot,command.from);
  const gap=distance(start,method==='mouse'?r.held:r.thrown.foot);
  near(gap,old.arc.gap);
  // No pop to the destination, no slide after the first horizontal
  // stop, and no upward turn after descent. Include the landing step.
  const d=flat(scale(r.velocity,1/hz)),advance=Math.hypot(...d);
  let stop=null,fall=false,prev=start,firstChange=null;
  for(const [j,f] of flight.entries()){
    assert(f[1]>=0&&f.every(Number.isFinite));
    const step=flat(sub(f,prev)),move=Math.hypot(...step);
    if(advance>1e-8&&move<1e-8&&!stop)stop=mark+j;
    if(stop||land)near(move,0);
    else{
      assert(move<=advance+1e-7&&d[0]*step[0]+d[1]*step[1]>0);
      near(d[0]*step[1]-d[1]*step[0],0);
    }
    if(f[1]<prev[1])fall=true;
    if(fall)assert(f[1]<=prev[1]+1e-8);
    if(firstChange===null&&distance(f,command.path.samples[j])>1e-7)firstChange=mark+j;
    prev=f;
  }
  if(original||firstChange===null){
    eq([active,quiet],[old.active,old.quiet]);
    eq(air,old.arc.steps);eq(last,old.arc.last);eq(on,old.event);
  }
  if(original||air===command.path.count)eq([r.physics,r.beats],[old.path,old.sameSteps]);
  const shift=distance(last,old.arc.last);
  return {id,code,method,kind,room:r.rooms.at(-1),mark,floor,due,lag:due-floor,air,stop,firstChange,
    start,gap,flight:digest(flight),last,shift,breaks,again:r.again,event:on,voice:voices[0],snap,
    input:digest(thrown),hold:digest(held),active,quiet,skin,...(refusedRise?{refusedRise}: {})};
}

function count(rows){
  const tally=f=>rows.filter(f).length;
  return {n:rows.length,contact:tally(q=>q.skin.hits>0),travel:tally(q=>q.skin.stages.includes('travel')),
    fall:tally(q=>q.skin.stages.includes('fall')),rest:tally(q=>q.skin.stages.includes('rest')),
    pieces:tally(q=>q.skin.stages.includes('pieces')),changed:tally(q=>q.firstChange!==null),
    raised:tally(q=>q.skin.closest.type==='raised'),broken:tally(q=>q.breaks),
    retaken:tally(q=>q.again!==null&&q.again>=0),flights:rows.reduce((n,q)=>n+q.air,0)};
}
export async function inspectAll(lab,path,sweep,diagnostic=null){
  const a=read(path),b=read(sweep);
  eq([sha(a),sha(b)],[previous,fixed]);
  const prior=JSON.parse(gunzipSync(a)),ref=JSON.parse(b);
  eq(ref.matrix,previous);eq(prior.identity.inventory,lab.identity.inventory);
  eq(lab.identity.grid,prior.identity.grid);
  const rooms=await world(lab,ref),rows=[];
  for(const [j,test] of cases.entries()){
    const check=diagnostic&&test.kind==='wall'?{mode:diagnostic.mode,actual:lab.identity.game!==packed.game,
      add:v=>diagnostic.rows.push({id:key(test),...v})}:null;
    const both=pair(lab,test,rooms,check);
    const r=inspectPair(lab,test,both,prior.records[j]);
    eq(r.id,ref.routes[j].id);
    if(r.method==='right'){
      const left=rows.find(q=>q.code===r.code&&q.kind===r.kind&&q.method==='left');
      eq([r.last,r.flight,r.skin],[left.last,left.flight,left.skin]);
    }
    if(r.kind==='wall'||r.skin.hits||r.firstChange!==null)
      console.log(r.id,r.mark,r.stop,r.floor,r.due,'move',r.shift.toFixed(4),'contacts',r.skin.hits,
       r.skin.stages.join('/'),'support',JSON.stringify(r.skin.closest));
    rows.push(r);
  }
  const stats=Object.fromEntries(['all','wall','open','drop'].map(k=>[k,count(rows.filter(r=>k==='all'||k===r.kind))]));
  eq([stats.all.n,stats.wall.n,stats.open.n,stats.drop.n],[72,27,27,18]);
  return clean({identity:lab.identity,previous,fixed,examples:examples(),stats,rows});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,path,sweep,output,mode,...extra]=process.argv.slice(2);
  assert(!extra.length&&output&&['--make','--read','--strict','--brake','--rest'].includes(mode));
  const lab=await releaseLab(dir);
  try{
    const diagnostic=['--brake','--rest'].includes(mode)?{mode,rows:[]}:null;
    if(mode==='--brake')eq(lab.identity.game,packed.game);
    const report=await inspectAll(lab,path,sweep,diagnostic);
    console.log('ROOM CONTACTS',JSON.stringify(report.stats));
    if(mode==='--make')write(output,JSON.stringify(report)+'\n',{flag:'wx'});
    eq(JSON.parse(read(output)),report);console.log('Throw surfaces SHA-256',sha(read(output)));
    if(diagnostic)eq(diagnostic.rows.map(v=>v.id),cases.filter(t=>t.kind==='wall').map(key));
    if(mode==='--brake'){
      const brakes=diagnostic.rows;
      eq(sha(read(output)),'f2fb2b510e5ac35d39afe1efb44fd913e63b8599dfc4fd6adee1895b8ace67f3');
      eq(brakes.filter(v=>v.mark===v.first).map(v=>v.id),['N29-mouse-wall']);
      for(const v of brakes)console.log('Floor-only',v.id,v.mark,v.first,v.latest,
        v.checks.map(z=>[z.drop,z.rest].join('/')).join(' '));
      console.log('Counterfactual only',JSON.stringify({n:brakes.length,
        first:brakes.filter(v=>v.latest===v.first).length,
        earlier:brakes.filter(v=>v.latest!==null&&v.latest<v.first).length,
        noFloor:brakes.filter(v=>v.latest===null).map(v=>v.id),receipt:digest(brakes)}));
    }
    if(mode==='--rest'){
      const rows=diagnostic.rows,old=lab.identity.game===packed.game;
      if(old)eq(sha(read(output)),'f2fb2b510e5ac35d39afe1efb44fd913e63b8599dfc4fd6adee1895b8ace67f3');
      const unresolved=[];
      for(const q of rows){
        const rec=report.rows.find(v=>v.id===q.id);
        if(old){
          assert(q.attempts?.length);
          const last=q.attempts.at(-1);
          console.log('Model only',q.id,q.first,q.attempts.map(t=>
            [t.brake,t.at[1].toFixed(4),t.rise,t.clash,t.worst.toFixed(4),+t.supported].join('/')).join(' '));
          if(!last.supported)unresolved.push(q.id);
        }else{
          assert(q.actual);
          eq(q.actual.landed.length,rec.breaks?9:1);
          xyz(q.actual.at,rec.last.map(Math.fround));
          console.log('Measured rest',q.id,JSON.stringify({...q.actual,contacts:rec.skin.hits}));
          if(rec.skin.hits||q.actual.worst>.00001)unresolved.push(q.id);
        }
      }
      console.log('Bearings',JSON.stringify({old,n:rows.length,unresolved,receipt:digest(rows)}));
      if(!old&&unresolved.length)process.exitCode=2;
    }
    const refused=report.rows.filter(v=>v.refusedRise).map(v=>v.id);
    if(refused.length)console.log('CHECK: cancelled upward release',JSON.stringify(refused));
    if(report.stats.all.contact||report.stats.drop.changed||report.stats.open.changed||refused.length){
      console.log('CHECK: contact with the room, changed open controls or cancelled rise.');
      if(mode==='--strict'||(mode==='--rest'&&lab.identity.game!==packed.game))process.exitCode=2;
    }
  }finally{await lab.close();}
}
