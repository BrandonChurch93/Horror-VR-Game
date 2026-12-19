// Reconstruct every saved throw on the source path. The browser used the
// compiled JS bundle, actual IWER controllers and a muted audio context.
// Compare observations; don't infer a throw, a collision or a break from
// the text in "drawn" (it says "where it landed" even during the flight).
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {digest,sha,js} from './locker-night.mjs';
import {entry} from './static-night-package.mjs';
import {gl} from './xr-edge-pair.mjs';
import {near,distance,wrap,other} from './xr-shelter-stick.mjs';
import {setup} from './throw-lab.mjs';
import {drive} from './throw-controls.mjs';
import {eye,visits,frames} from './throw-screen.mjs';
import {check,key as caseName,summary} from './throw-check.mjs';
import {sub,add,flat,scale,measure,blocked,offset,below} from './throw-line.mjs';

const eq=assert.deepEqual,rad=d=>d*Math.PI/180;
const clean=x=>JSON.parse(JSON.stringify(x));
const tol=.0001,angle=(v,c)=>near(wrap(rad(v)-c),0,tol);
const at=(v,label)=>v.trace.find(q=>q.label===label);
const feet=v=>[v.x,v.z];
function xyz(a,b,eps=tol){
  eq(a.length,b.length);near(distance(a,b),0,eps);
}

export function matrix(lab,path){
  const m=JSON.parse(gunzipSync(read(path)));
  eq(m.identity,lab.identity);
  eq(summary(m.records.map(q=>q.row)),m.stats);
  return m;
}

function compare(lab,id,s,a,row,room=null){
  const {rules,map}=lab.m.data,{hz,period}=lab.m;
  const {test,query,start,finish,trace,feed,requests,views,ticks}=s;
  const {code,kind,method}=test,{commands,states,row:u,command}=a;
  const {take,mark,floor,due,i}=u;
  eq([s.key,s.identity,s.plan,s.test,s.query,s.eye,s.served,s.iwer,s.errors,s.bad],
    [id,lab.identity,digest(a),room?.test??visits[id],a.query,eye,room?lab.identity.js:js,sha(read('node_modules/iwer/build/iwer.min.js')),[],[]]);
  eq([row.key,row.active,query.sound],[caseName(test),s.plan,0]);
  eq(requests.filter(q=>q.dest==='document').map(q=>q.key),['index.html']);
  eq(requests.filter(q=>q.key===(room?lab.m.pkg.site.asset:entry)).map(q=>q.hash),[room?lab.identity.js:js]);
  if(room?.solid)eq(requests.filter(q=>q.key===room.solid.file).map(q=>q.hash),[room.solid.sha]);
  for(const q of requests){
    const f=lab.m.pkg.files.get(q.key);assert(f);
    eq([q.method,q.rejected,q.status,q.hash,q.type,q.n],['GET',null,200,f.hash,f.type,f.b.length]);
  }
  eq([start.source,start.eyes,start.game.phase,start.game.steps,start.light,start.first.seed,start.first.player.room,
    start.first.faults,start.first.effects.fireDoors],[ 'VR sticks and hands',2,'free',0,other(method),u.seed,'office',[],false]);
  xyz(feet(start.game),[map.start.x,map.start.y]);
  eq(trace.length,commands.length);eq(s.events,[row.event]);
  const schedule=[0];let n=0,last=-1;
  for(const c of commands)for(let j=0;j<c.count;j+=60)schedule.push(Math.min(60,c.count-j));
  eq(feed.map(f=>f[0]),schedule);
  for(const [count,step,picture] of feed){
    n+=count;eq(step,n);assert(picture>last);last=picture;
  }
  eq([n,ticks.length,finish.t,finish.player.room,finish.player.hidden,finish.over,finish.creatures.some(q=>q.awake)],
     [u.steps,u.calls,(u.calls-1)*rules.dt,u.rooms.at(-1),null,false,false]);
  xyz(feet(finish.player),feet(trace.at(-1)),.001);
  const tickPoints=[];
  for(const [j,q] of ticks.entries()){
    // The rules see the result of the preceding body step, before reading input.
    const [step,t,x,z,held,air,broken,...point]=q,prev=step-1;
    eq([step,t,held,air,broken],[j*period+1,j*rules.dt,prev>=take&&prev<mark?i:-1,
      prev>=mark&&prev<floor,u.breaks&&prev>=floor]);
    const state=trace.find(v=>v.step===prev);
    if(state)xyz([x,z],feet(state));
    if(prev>=mark){
      xyz(point,u.flight[Math.min(prev,floor)-mark]);
      if(prev>=floor)assert(step>=due);
      tickPoints.push([step,t,air,broken]);
    }
  }
  eq(tickPoints.find(q=>!q[2])[0],due);
  const residuals=[],turnSamples=[];
  for(const [j,c] of commands.entries()){
    const v=trace[j],b=states[j],grab=c.label==='take'||(c.label==='again'&&u.again>=0);
    eq([v.step,v.label,v.source,v.views,v.pace,v.t,v.torch,v.awake,v.gloves,v.curl],
      [c.step,c.label,start.source,2,c.pace,Math.floor((c.step-1)/period)*rules.dt,true,[],'on',c.grip],id+' '+c.label);
    eq([v.holding,v.as,v.drawn,v.air,v.offer,v.grab,v.want],
      [b.holding,'copy',b.drawn,b.air,b.offered>=0,grab,grab?i:null],id+' '+v.step);
    near(v.tall,row.height);xyz(feet(v),feet(c));angle(v.yaw,c.yaw);angle(v.pitch,c.pitch);
    xyz(v.inRig,c.pose[method]);xyz(sub(v.inRig,v.pad),s.offset);
    xyz(v.hand,c.hand);xyz(v.point,b.point);
    if(v.step>=take)eq(v.room,u.rooms.at(-1));
    if(v.step>=mark&&v.step<=floor)residuals.push(distance(v.point,b.point));
    if(b.hand){
      // index.js sets alpha=0 on a held frame. body.rig(0) uses pyaw,
      // but the input at this step is already at yaw. Recover each
      // separately. Don't absorb the difference into the tolerance.
      eq(c.pace,'still');eq(v.carrier.carries,code);xyz(v.held,b.point);
      const yaw=rad(v.yaw),prev=yaw+c.turn*rad(lab.api.XR.turn.smooth)/hz;
      xyz(v.hand,offset(v,yaw,v.inRig));
      const onScreen=below(offset(v,prev,v.inRig),v.tall),half=[0,row.height/2,0];
      xyz(v.carrier.at,add(onScreen,half));
      if(c.turn){
        eq(v.label,'turn');
        const offsetMetres=distance(onScreen,v.point);
        near(offsetMetres,2*Math.hypot(v.inRig[0],v.inRig[2])*Math.abs(Math.sin((prev-yaw)/2)));
        turnSamples.push({step:c.step,radians:prev-yaw,offsetMetres,error:distance(v.carrier.at,add(onScreen,half))});
      }else{
        xyz(v.carrier.at,b.hand.at);xyz(sub(v.carrier.at,v.point),half);
      }
    }else eq(v.carrier,null);
    if(b.broken){eq(v.pieces.as,'shape');xyz(v.pieces.at,v.point);}
    else eq(v.pieces,null);
    if(v.step===mark){
      const h=v.thrown;
      eq(h.thing,i);xyz(h.from,v.hand);xyz(h.foot,v.held);xyz(v.held,u.thrown.foot);
      near(h.speed,u.thrown.speed,tol);near(h.far,u.thrown.far,tol);near(h.over,u.thrown.over);
      xyz(h.dir,u.thrown.dir);
    }else eq(v.thrown,null);
    if(c.label==='ready'||c.step>=take)eq(v.prompt,b.prompt);
  }
  const held=at(s,'held'),opened=at(s,'release'),end=at(s,'floor'),h=opened.thrown;
  // A stationary release can give -0 from a signed direction. JSON writes
  // that as 0. Keep every nonzero component exact for the replay.
  const velocity=scale(h.dir,Math.min(h.speed,rules.hand.throwMax)/Math.hypot(...h.dir))
    .map(n=>Object.is(n,-0)?0:n);
  const course=trace.filter(v=>v.step>=mark&&v.step<=floor);
  eq(course.length,row.arc.steps);eq(course.map(v=>v.step),course.map((_,j)=>mark+j));
  // The release equation is common to both. On the original the entire
  // course must match the old grid. For the solid-room experiment compare
  // each sample to the separately checked controller run and find the
  // stop again from the actual browser coordinates.
  const flight=course.map(v=>v.point),first=opened.point;
  const origin=add(sub(first,scale(velocity,1/hz)),[0,rules.hand.gravity/(hz*hz),0]);
  xyz(origin,h.foot);xyz(origin,add(held.point,sub(opened.hand,held.hand)));
  const firstGap=distance(origin,h.foot);
  let arc;
  if(room){
    eq(kind,'wall');xyz(velocity,u.velocity);
    const stop=course.find((v,j)=>j>0&&distance(flat(v.point),flat(flight[j-1]))<tol);
    eq(stop?.step??null,room.control.stop);
    if(stop)for(const v of course.filter(v=>v.step>=stop.step))xyz(flat(v.point),flat(end.point));
    xyz(end.point,room.control.last);
    arc={steps:flight.length,stop:stop?.step??null,last:end.point,release:origin};
  }else{
    arc=measure(lab.m,{...u,held:held.point,first,flight,velocity,point:opened.hand,carry:held.hand,
      command:{...command,from:h.foot,v:velocity}});
    eq([arc.steps,arc.stop,arc.within],[row.arc.steps,row.arc.stop,row.arc.within]);
    near(arc.oldMiss,row.arc.oldMiss,tol);xyz(arc.last,row.arc.last);
  }
  for(const v of course)assert(!blocked(lab.m,v.point));
  if(!room&&kind==='wall'){
    const edge=at(s,'edge'),stop=at(s,'blocked');
    eq([edge.step,stop.step,stop.air,stop.pieces],[mark+arc.stop-2,mark+arc.stop-1,true,null]);
    eq(flat(edge.point),flat(end.point));assert(stop.point[1]>0&&arc.lost>0);
  }
  if(kind==='drop'){
    const extra=at(s,'early'),again=at(s,'again');
    eq([extra.curl,extra.air,extra.holding,extra.offer,extra.grab,again.holding,again.curl],
      [true,true,-1,false,false,i,true]);near(arc.length,0);
    eq([end.air,end.offer,end.pieces],[false,true,null]);
  }
  if(kind==='open')assert(!arc.stop&&!arc.within&&arc.length>0);
  eq(views.map(q=>q.label),room?.shots??frames[id]);last=-1;
  for(const f of views){
    const q=at(s,f.label);eq(f.step,q.step);assert(f.frame>last);last=f.frame;
    near(f.head.eyesApart,.063,tol);angle(f.rig.yaw,rad(q.yaw));angle(f.head.pitch,rad(q.pitch));
    xyz(feet(f.rig),feet(q));xyz(feet(f.head),feet(q));near(f.head.y,rules.hand.eye,tol);
  }
  return {id,code,method,kind,steps:n,frames:views.length,commands:commands.length,requests:requests.length,
    ticks:ticks.length,tickPoints,turnSamples,plan:s.plan,take,mark,floor,due,latency:due-floor,hz,arc,
    maxError:Math.max(...residuals),firstGap,held:held.point,first,velocity,retake:u.again,breaks:u.breaks,
    positions:views.map(f=>{const v=at(s,f.label);return [v.step,v.label,v.point,v.air,v.drawn,v.prompt];})};
}

function probes(lab,id,s,a,r,room=null){
  const edits={
    duplicate:q=>q.events.push(q.events[0]),early:q=>{q.events[0].step--;},late:q=>{q.ticks.at(-1)[0]++;},
    echo:q=>{q.events[0].object.thing='N0';},hand:q=>{at(q,'held').hand[1]+=.01;},
    grip:q=>{at(q,'take').want=-1;},release:q=>{at(q,'release').held[2]+=.01;},
    airborne:q=>{at(q,'before').air=false;},floor:q=>{at(q,'floor').point[1]+=.01;},
    source:q=>{q.requests.find(f=>f.key===(room?lab.m.pkg.site.asset:entry)).hash='';},path:q=>{q.feed.pop();},
    mono:q=>{q.views[0].head.eyesApart=0;},glove:q=>{at(q,'held').gloves='off';},
    prompt:q=>{at(q,'ready').prompt='';},rig:q=>{q.views[0].rig.z+=.01;},
    tilt:q=>{at(q,'release').pitch++;},missing:q=>q.trace.pop(),
    holding:q=>{at(q,'held').carrier.at[0]+=.002;},cue:q=>{q.events[0].loud.r++;}
  };
  if(a.row.breaks)edits.shard=q=>{at(q,'floor').pieces.at[0]+=.01;};
  if(id==='office'){
    edits.slide=q=>{at(q,'blocked').point[0]+=.01;};
    edits.noBlend=q=>{
      const t=q.trace.find(q=>q.label==='turn'&&q.carrier);
      t.carrier.at=add(t.point,[0,t.tall/2,0]);
    };
  }
  if(id==='lobby'&&!room)edits.retake=q=>{at(q,'again').holding=-1;};
  if(room?.solid)edits.solid=q=>{q.requests=q.requests.filter(f=>f.key!==room.solid.file);};
  for(const [name,edit] of Object.entries(edits)){
    const clone=structuredClone(s);edit(clone);
    assert.throws(()=>compare(lab,id,clone,a,r,room),assert.AssertionError,name);
  }
  return Object.keys(edits);
}

export async function recorded(lab,m,base,id,mutate=false){
  assert(Object.hasOwn(visits,id));
  const {quiet,...test}=visits[id];eq(quiet,false);
  const a=clean(drive(lab,visits[id])),b=clean(drive(lab,{...test,quiet:true}));
  const row=check(lab,test,a,b);
  eq(m.records.find(q=>q.row.key===caseName(test)),{row,receipt:digest({test,a,b})});
  return tape(lab,base,id,a,row,mutate);
}

export async function tape(lab,base,id,a,row,mutate,room=null){
  const dir=join(base,id),bytes=read(join(dir,'visit.json.gz')),s=JSON.parse(gunzipSync(bytes));
  const result=compare(lab,id,s,a,row,room),pixels=new Map();
  result.receipt=sha(bytes);
  eq(readdirSync(dir).sort(),['visit.json.gz',...(room?.shots??frames[id]).map(n=>n+'.webp')].sort());
  for(const f of s.views){
    const body=read(join(dir,f.label+'.webp'));eq(sha(body),f.stored);
    const im=sharp(body,{limitInputPixels:eye*eye*2,failOn:'warning'}),meta=await im.metadata();
    eq([meta.format,meta.width,meta.height,meta.channels],['webp',eye*2,eye,3]);
    const b=await im.raw().toBuffer();eq([sha(b),[0,1].map(e=>gl(b,eye,e))],[f.rgb,f.gl]);
    let sum=0;
    for(let y=0;y<eye;y++)for(let x=0;x<3*eye;x++){
      const i=6*eye*y+x;sum+=Math.abs(b[i+eye*3]-b[i]);
    }
    eq(sum/(eye*eye)/3,f.unlike);assert(sum>0&&f.gl.every(v=>v.mean>0));
    pixels.set(f.label,b);
  }
  if(mutate)console.log('Rejected',id,probes(lab,id,s,a,row,room).join(', '));
  return {result,s,pixels};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,path,base,report,mode,...ids]=process.argv.slice(2);
  assert(ids.length&&new Set(ids).size===ids.length&&['--make','--read','--test'].includes(mode));
  const lab=await setup(dir);
  try{
    const m=matrix(lab,path),all=[];
    for(const id of ids){
      const {result}=await recorded(lab,m,base,id,true);all.push(result);
      console.log(JSON.stringify(result));
    }
    if(mode==='--make')write(report,JSON.stringify(all)+'\n',{flag:'wx'});
    if(mode!=='--test'){
      eq(JSON.parse(read(report)),all);
      console.log('Stereo report SHA-256',sha(read(report)));
    }
  }finally{await lab.close();}
}
