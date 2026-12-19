// R456. Two normal sessions, one mouse click apart. Observe the body's
// launch *before* the first displacement, including a step refused by
// the grid. No edits to game source, state, angle, props or clocks.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {drive} from './throw-controls.mjs';
import {cases,check,key} from './throw-check.mjs';
import {releaseLab,inspectPair} from './throw-contact.mjs';
import {packed} from './comfort-release.mjs';
import {world,watcher} from './throw-skin.mjs';
import {distance,near} from './xr-shelter-stick.mjs';
import {add,sub,scale,offset,flat,forward,arc,blocked} from './throw-line.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual,clean=q=>JSON.parse(JSON.stringify(q));
const xyz=(a,b)=>near(distance(a,b),0,1e-8);
const history='2e6febca3fb7de2c6e389f4581d2ad58621f35ce532cf65453194d4932756a22';
const inventory='5f67e91001d2ff1816e7654aea3e37af18df253c8e9ee170ea4143707bdcf351';
const fmt=a=>a.map(n=>+n.toFixed(2));
const span=a=>[Math.min(...a),Math.max(...a)];

// Isolated Node runner only. The body stores a private array, and every
// element is mutable in that same call. Observe its plain scalar fields
// after the native insertion. Restore the built-in even on a failed test.
// The compiled browser comparison does not use this instrument.
function observeStep(run,events){
  const push=Array.prototype.push;
  try{
    Array.prototype.push=function(...args){
      const result=Reflect.apply(push,this,args),v=args[0];
      if(args.length===1&&v&&typeof v==='object'&&Number.isInteger(v.i)&&'vx' in v&&'vz' in v){
        Reflect.apply(push,events,[{i:v.i,from:[v.x,v.y,v.z],velocity:[v.vx,v.vy,v.vz]}]);
      }
      return result;
    };
    return run();
  }finally{Array.prototype.push=push;}
}

export function capture(lab,test,quiet,count,rooms=null,motion=null,replay=null){
  const events=[],mesh=!quiet&&rooms?watcher(lab,test,rooms):null;
  let pose=null,inputs=null;
  const audit={motion,launch:run=>observeStep(run,events),input:(u,b,s)=>{
    if(replay)replay.push(structuredClone(u));
  }};
  const result=drive(lab,{...test,quiet},null,(q,t,s)=>{
    const b=s.body.state;
    if(q.label==='release'){
      const {x,z,yaw,pitch,eye,pace,crouch,steps}=b;
      pose={x,z,yaw,pitch,eye,pace,crouch,steps};
    }
    if(q.label==='settled')inputs=structuredClone(s.inputs);
    mesh?.watch(q,t);
  },count,null,audit);
  assert(pose);eq(events.length,+!quiet);
  const launch=events[0]??null;
  if(launch){
    eq(launch.i,lab.routes.get(test.code).item.i);
    assert(launch.from.concat(launch.velocity).every(Number.isFinite));
  }
  // Supply the measured start to the geometry test only. Do not use the
  // old aim's predicted origin as an endpoint of a fictitious sweep.
  const skin=mesh?.sweep({...result,command:{...result.command,from:launch.from}});
  return {result,pose,launch,inputs,skin};
}

function continuity(m,v,old){
  const {pose,from,held,velocity,first}=v,{x,z,yaw,pitch,eye}=pose;
  const {hz,data:{rules:{hand}}}=m;
  // Compute the held base independently from the pose after movement.
  const place=offset({x,z},yaw,[-.25,eye-.45,-.4]);
  xyz(held,place);
  const dir=forward(yaw,0,Math.sin(pitch),-Math.cos(pitch));
  xyz(velocity,add(scale(dir,hand.throw),[0,1.5,0]));
  const previous=add([x,eye-.15,z],scale([dir[0],0,dir[2]],.3));
  xyz(from,old?previous:held);
  const gap=distance(from,held),rise=from[1]-held[1];
  if(old){assert(gap>.4);near(rise,.3);}else eq(from,held);
  // Integrate the first free displacement. A rejected x/z move does not
  // advance horizontally at all. The vertical velocity still changes.
  const next=add(from,scale(velocity,1/hz)),stopped=blocked(m,next);
  next[1]-=hand.gravity/(hz*hz);
  if(stopped){next[0]=from[0];next[2]=from[2];}
  xyz(first,next);
  if(!stopped)xyz(add(sub(first,scale(velocity,1/hz)),[0,hand.gravity/(hz*hz),0]),from);
  return {gap,rise,stopped};
}

function witness(lab,test,on,off,old){
  const a=on.result,b=off.result;
  const at=(p,label)=>p.states.find(s=>s.label===label);
  const release=at(a,'release'),twin=at(b,'release'),before=at(a,'held');
  const i=lab.routes.get(test.code).item.i;
  eq(on.pose,off.pose);eq(at(b,'held'),before);
  eq([before.holding,before.step+1,release.step,twin.step],[i,on.pose.steps,on.pose.steps,on.pose.steps]);
  eq([release.holding,release.air,release.broken,twin.holding,twin.air,twin.broken],[-1,true,false,i,false,false]);
  eq(a.commands.find(u=>u.label==='release'),{...b.commands.find(u=>u.label==='release'),press:true});
  const w={pose:on.pose,held:twin.point,previous:before.point,...on.launch,first:release.point};
  const tests=continuity(lab.m,w,old);
  return {...w,...tests};
}

function mouse(lab,test,on,off,baseline,old){
  const {hz,period,data:{nav,rules}}=lab.m;
  const {code,method,kind}=test,id=key(test),ref=baseline.row;
  const a=on.result,b=off.result,r=a.row,h=b.row;
  const {mark,floor,due,i,flight,breaks}=r,air=flight.length,last=flight.at(-1);
  const w=witness(lab,test,on,off,old);
  eq(a.command,b.command);eq(w.previous,w.held);xyz(a.command.from,ref.arc.release);
  xyz(w.velocity,a.command.v);eq([r.thrown,r.point,w.pose.pace,w.pose.crouch],[null,null,'still',false]);
  const path=arc(lab.m,w.from,w.velocity),predicted=old?ref.arc:ref.mouseFromHeld;
  eq([air,path.count,path.stop],[predicted.steps,air,predicted.stop]);xyz(last,predicted.last);
  eq([mark+air-1,Math.ceil(floor/period)*period+1],[floor,due]);
  eq([h.mark,h.floor,h.due,h.steps,h.physics,h.beats,h.calls],[mark,floor,due,r.steps,r.physics,r.beats,r.calls]);
  eq([r.quiet,h.quiet,r.steps,r.calls],[false,true,due+2*period,Math.ceil(r.steps/period)]);
  eq([r.height,r.model,breaks,ref.key],[ref.height,ref.model,ref.breaks,id]);
  const {states}=a,pre=z=>z.filter(q=>q.step<mark);
  eq(pre(states),pre(b.states));eq(pre(a.commands),pre(b.commands));
  const pickup=states.find(q=>q.label==='ready');
  eq([pickup.offered,pickup.offer,pickup.eligible,pickup.holding,pickup.step+1],[i,i,i,-1,r.take]);
  eq(a.commands.filter(q=>q.press).map(q=>q.step),[r.take,mark]);
  eq(b.commands.filter(q=>q.press).map(q=>q.step),[r.take]);
  eq(a.commands,b.commands.map(q=>q.step===mark?{...q,press:true}:q));
  assert(states.filter(q=>q.step>=r.take&&q.step<mark).every(q=>q.holding===i&&!q.air));
  const during=states.filter(q=>q.step>=mark&&q.step<=floor);
  eq(during.length,air);
  for(const [j,q] of during.entries()){
    eq([q.step,q.point,q.air,q.broken,q.holding],[mark+j,flight[j],j+1<air,breaks&&j+1===air,-1]);
    if(q.air||q.broken)assert(q.eligible!==i&&q.offered!==i);
    xyz(q.point,path.samples[j]);assert(!blocked(lab.m,q.point));
    if(path.stop===1)eq(flat(q.point),flat(w.from));
    eq(q.pieces,q.broken?{as:'shape',at:q.point}:null);
  }
  eq([states.at(-1).point,states.at(-1).air,states.at(-1).broken],[last,false,breaks]);
  for(const q of b.states.filter(q=>q.step>=mark))eq([q.point,q.holding,q.air,q.broken],[w.held,i,false,false]);
  eq([h.events,h.voices,r.events.length,r.voices.length],[[],[],1,1]);
  eq(on.inputs,off.inputs.map((h,j)=>j===(due-1)/period?{...h,throws:[{i,x:last[0],y:last[2]}]}:h));
  assert(off.inputs.every(q=>!q.throws.length));
  const event=r.events[0],voice=r.voices[0],{node}=event.loud,t=(due-1)/hz;
  const [x,z]=fmt(flat(last));
  eq(event,{step:due,t,object:{...ref.event.object,x,z},rule:{type:'thrown',what:code,x,y:z},
    loud:{...ref.event.loud,node}});
  eq(voice,{step:due,key:'land.'+code,at:{x,z},when:t,level:1});
  assert(Number.isInteger(node)&&node>=0&&node<nav.N&&due>floor&&due-floor<=period);
  const snap=distance([nav.x[node],nav.y[node]],flat(last));assert(snap<rules.hand.reach);
  const shift=distance(last,ref.arc.last);
  near(shift,old?0:ref.mouseFromHeld.delta);
  return {id,code,method,kind,room:r.rooms.at(-1),mark,floor,due,lag:due-floor,air,stop:path.stop,
    w,flight:digest(flight),last,shift,breaks,again:r.again,event,voice,snap,
    input:digest(on.inputs),hold:digest(off.inputs),active:digest(a),quiet:digest(b),skin:on.skin,
    maxError:Math.max(...flight.map((f,j)=>distance(f,path.samples[j])))};
}

const moves=[
  ['walk',{pace:'walk',axes:[0,-1]}],['run',{pace:'run',axes:[0,-1]}],
  ['turn',{turn:1}],['look',{pitch:.46}],['crouch',{crouchKey:true}],
  ['combined',{pace:'sneak',axes:[1,0],crouchKey:true,turn:-1,pitch:-.56}]
];
function moving(lab,test,old){
  return moves.map(([name,motion])=>{
    const get=quiet=>capture(lab,test,quiet,null,null,motion);
    const a=get(false),b=get(true),w=witness(lab,test,a,b,old);
    const {control}=a.result;
    eq([control.throw,b.result.control.throw],[true,false]);
    eq(control,{...b.result.control,throw:true});
    eq([w.pose.crouch,w.pose.pace],[!!motion.crouchKey,motion.pace??'still']);
    if(motion.crouchKey)assert(w.pose.eye<lab.m.data.rules.hand.eye);
    if(motion.pitch)near(w.pose.pitch,motion.pitch);
    if(motion.turn)near(control.turn[0],-motion.turn*Math.PI/(2*lab.m.hz));
    const delta=distance(w.held,w.previous);
    if(name==='look')near(delta,0);else assert(delta>1e-4);
    return {code:test.code,name,delta,...w};
  });
}

function refuse(m,v,old){
  const corrupt={
    origin:z=>z.from[1]+=.001,held:z=>z.held[0]+=.001,impulse:z=>z.velocity[2]+=.01,
    first:z=>z.first[0]+=.001,gravity:z=>z.first[1]+=.001,eye:z=>z.pose.eye+=.01,
    turn:z=>z.pose.yaw+=.02,pitch:z=>z.pose.pitch+=.05
  };
  if(distance(v.held,v.previous)>.001)corrupt.stale=z=>z.from=z.previous;
  if(v.stopped)corrupt.backproject=z=>z.from[2]-=z.velocity[2]/m.hz;
  for(const [k,change] of Object.entries(corrupt)){
    const w=structuredClone(v);change(w);
    assert.throws(()=>continuity(m,w,old),{code:'ERR_ASSERTION'},k);
  }
  return Object.keys(corrupt);
}

async function run(dir,archive,surfaces,out,mode){
  eq(sha(read(archive)),history);eq(sha(read(surfaces)),inventory);
  const original=JSON.parse(gunzipSync(read(archive))),sweep=JSON.parse(read(surfaces));
  const lab=await releaseLab(dir),old=lab.identity.game===packed.game;
  try{
    eq([lab.identity.grid,lab.identity.inventory],[original.identity.grid,original.identity.inventory]);
    eq(sweep.matrix,history);
    const rooms=await world(lab,sweep),rows=[],extra=[];
    for(const [j,test] of cases.entries()){
      const ref=original.records[j],{code,kind,method}=test,id=key(test);
      const mouseCase=method==='mouse',prior=old||!mouseCase;
      const count=prior?null:ref.row.mouseFromHeld.steps;
      const on=capture(lab,test,false,count,rooms),off=capture(lab,test,true,count);
      const {result:a,skin}=on,b=off.result;
      if(prior){
        const u=clean(a),v=clean(b);
        eq(digest({test,a:u,b:v}),ref.receipt,id);
        eq(clean(check(lab,test,u,v)),ref.row);
        xyz(on.launch.from,ref.row.arc.release);xyz(on.launch.velocity,a.row.velocity);
      }
      const row=mouseCase?mouse(lab,test,on,off,ref,old):
        inspectPair(lab,test,{a,b,thrown:on.inputs,held:off.inputs,skin},ref);
      eq(row.id,sweep.routes[j].id);rows.push(row);
      if(mouseCase){
        if(kind==='open')extra.push(...moving(lab,test,old));
        console.log(id,row.mark,row.floor,row.due,'gap',row.w.gap.toFixed(9),'stop',row.stop,
          'shift',row.shift.toFixed(4),'skin',skin.hits,skin.stages.join('/'));
      }
    }
    const mouseRows=rows.filter(r=>r.w),tracked=rows.filter(r=>!r.w);
    const all=mouseRows.map(r=>r.w).concat(extra),blockedFirst=mouseRows.filter(r=>r.w.stopped);
    const negative=Object.fromEntries([mouseRows[0].w,mouseRows.find(r=>r.id==='N29-mouse-wall').w,
      extra.find(r=>r.name==='combined')].map((w,j)=>[j,refuse(lab.m,w,old)]));
    const stats={original:old,tracked:tracked.length,drops:tracked.filter(r=>r.kind==='drop').length,
      retakes:tracked.filter(r=>r.again>=0&&r.again!==null).length,mouse:mouseRows.length,
      release:all.length,extra:extra.length,gap:span(all.map(r=>r.gap)),rise:span(all.map(r=>r.rise)),
      blockedFirst:blockedFirst.map(r=>r.id),air:span(mouseRows.map(r=>r.air)),
      maxError:Math.max(...mouseRows.map(r=>r.maxError)),shift:span(mouseRows.map(r=>r.shift)),
      breaks:rows.filter(r=>r.breaks).length,lag:span(rows.map(r=>r.lag)),
      cues:rows.length,penetrations:rows.filter(r=>r.skin.hits).map(r=>r.id),
      openHits:rows.filter(r=>r.kind==='open'&&r.skin.hits).map(r=>r.id)};
    eq([stats.tracked,stats.drops,stats.retakes,stats.breaks,stats.mouse,stats.extra],[54,18,8,40,18,54]);
    eq(stats.blockedFirst,old?[]:['N29-mouse-wall']);
    const record={identity:lab.identity,history,inventory,stats,negative,rows,extra};
    const raw=JSON.stringify(record)+'\n';
    if(mode==='--make')write(out,raw,{flag:'wx'});
    assert(read(out).equals(Buffer.from(raw)),'receipt drift');
    console.log('Release results',JSON.stringify(stats));
    console.log('Release SHA-256',sha(read(out)));
    if(mode==='--strict'){
      const failed=all.filter(r=>r.gap>1e-8);
      if(failed.length||stats.openHits.length){console.log('REFUSE gaps',failed.length,'open hits',stats.openHits);process.exitCode=2;}
      else console.log('CONTINUOUS RELEASE PASS');
    }
  }finally{await lab.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,prior,skin,out,mode,...extra]=process.argv.slice(2);
  assert(out&&!extra.length&&['--make','--read','--strict'].includes(mode));
  await run(dir,prior,skin,out,mode);
}
