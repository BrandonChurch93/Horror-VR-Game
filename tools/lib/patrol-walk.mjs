// node tools/lib/patrol-walk.mjs BUILT_CHECKOUT [--report NEW.json] [--repeat]
// Exercise the accepted 60 Hz body and 4 Hz rules, not a graph surrogate.
// Only the creatures sit this out. Travel to and from the desk costs time.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {game,tree,js,digest,sha} from './locker-night.mjs';
import {world} from './tablet-watch-plan.mjs';
import {inspect} from './static-night-package.mjs';
import {crossing} from './first-repair-plan.mjs';
import {survey,circuit} from './patrol-map.mjs';

const eq=assert.deepEqual,close=(a,b)=>Math.abs(a-b)<1e-8;
const exact=(value,expect,note)=>{if(!close(value,expect))throw Error(note+': '+value+' != '+expect);};
function coverage(grid,visited,walked,pressure){
  let n=0;
  for(let k=0;k<grid.adj.length;k++){
    if(grid.parent[k]<0){
      if(visited[k]||walked[k]||pressure[k])throw Error('detached visit');
      continue;
    }
    if(!visited[k])throw Error('missed centre '+k);
    if(walked[k]!==grid.adj[k])throw Error('missed passage '+k);
    if(pressure[k]!== (15^grid.adj[k]))throw Error('missed pressure '+k);
    n++;
  }
  return {n,visits:sha(visited),walks:sha(walked),presses:sha(pressure)};
}
function readStep(s,x,z,eye,ux,uz,metres,pace,low,hand){
  if(!(s.px===x&&s.pz===z&&s.peye===eye&&s.phase==='free'&&s.crouch===low))throw Error('body discontinuity');
  exact(s.x-x,ux*metres,'x travel');exact(s.z-z,uz*metres,'z travel');
  const target=low?hand.crouch:hand.eye;
  exact(s.eye,eye+(target-eye)/4,'uncommanded eye change');
  if(s.pace!==(metres?low?'sneak':pace:'still'))throw Error('pace versus motion');
}
function sizeOfStep(dx,dz){
  const d=Math.abs(dx)+Math.abs(dz);
  if(d!==1)throw Error('not a unit direction');
}
function controls(grid,data,visited,walked,pressure){
  const {start:k,centre,check,summary}=grid,[x,z]=centre(k),h=data.rules.hand;
  let n=0;
  const reject=(cb,reason)=>{assert.throws(cb,reason);n++;};
  const s={x:x+2/60,z,px:x,pz:z,eye:h.eye,peye:h.eye,phase:'free',crouch:false,pace:'walk'};
  const checkStep=copy=>readStep(copy,x,z,h.eye,1,0,2/60,'walk',false,h);
  checkStep(s);reject(()=>checkStep({...s,x}),/x travel/);
  reject(()=>checkStep({...s,x:x+1}),/x travel/);
  reject(()=>checkStep({...s,z:z+.02}),/z travel/);
  reject(()=>checkStep({...s,px:0}),/discontinuity/);
  reject(()=>checkStep({...s,eye:1.1}),/eye/);
  reject(()=>checkStep({...s,pace:'still'}),/pace/);
  reject(()=>check(-1,z,h.eye),/outside/);
  reject(()=>check(x,z,-.1),/height/);
  reject(()=>check(22,35.5,h.eye),/off route/);
  reject(()=>check(...centre(summary.pockets[0][0]),h.eye),/off route/);
  reject(()=>crossing(data.map,[19.98,36.5],[20.02,36.5],h.body),/outside opening/);
  const copy=structuredClone(data.map);copy.doors=copy.doors.filter(d=>d.code!=='D20');
  reject(()=>crossing(copy,[19.98,37.5],[20.02,37.5],h.body),/outside opening/);
  const mutate=(what,i)=>{const v=what.slice();v[k]^=1;return [visited,walked,pressure].map((w,j)=>j===i?v:w);};
  reject(()=>coverage(grid,...mutate(visited,0)),/missed centre/);
  reject(()=>coverage(grid,...mutate(walked,1)),/missed passage/);
  reject(()=>coverage(grid,...mutate(pressure,2)),/missed pressure/);
  return n;
}

export function patrol(data,grid){
  const {rules,map,nav,sight,free,sim,makeBody}=data,{hand,player}=rules;
  const {start,along,adj,dx,dz,parent,depth,centre,check,room}=grid;
  eq([player.sneak,player.walk,player.run,hand.eye,hand.crouch,rules.dt,rules.night],[1,2,4,1.62,1,.25,720]);
  const route=circuit(grid),visited=new Uint8Array(adj.length),walked=visited.slice(),pressure=visited.slice();
  const trace=createHash('sha256'),row=Buffer.alloc(48),legs=[],first=grid.projections();
  let body,s,night,view,steps=0,ticks=0,metres=0,presses=0,back=0,side=0,slides=0,rest=0;
  let bumps=0,lowestEye=hand.eye,closestJamb=Infinity;
  const paces={run:0,walk:0,sneak:0,crouch:0},doors=new Map(map.doors.map(d=>[d.code,[0,0]]));
  const moving=[0,1,2,3],stepKinds=['still','sneak','walk','run'];
  let best=0;
  function drive(mx,mz,pace='walk',low=false,mode='free',slide=-1){
    const x=s.x,z=s.z,h=s.eye,startStep=s.steps;
    // Session order: the body reports its previous 15 steps, then moves.
    if(s.steps%15===0){
      const q=body.human();
      if(!(q.x===x&&q.y===z&&q.pace===stepKinds[best]))throw Error('stale report to rules');
      assert(night.tick(q)&&!night.done&&!night.C.some(c=>c.awake));
      assert(night.P.own&&night.P.hx===x&&night.P.hy===z&&night.step===s.steps/15+1);
      ticks++;bumps+=q.bumps.length;best=0;
    }
    const pressed=mode==='blocked',glide=mode==='slide',idle=mode==='rest';
    if(glide){assert(slide>=0&&slide<4&&mx*mz!==0);slides++;}
    else if(idle){assert(mx===0&&mz===0);rest++;}
    else sizeOfStep(mx,mz);
    const distance=idle||pressed?0:player[low?'sneak':pace]/60/(glide?Math.SQRT2:1);
    body.step({move:[mx,-mz],turn:[-s.yaw,0],pace,crouch:low,flashlight:true,cam:-1},view);
    assert(s.steps===startStep+1&&s.yaw===0);
    readStep(s,x,z,h,glide?dx[slide]:mx,glide?dz[slide]:mz,distance,pace,low,hand);
    const from=grid.cell(x,z),to=check(s.x,s.z,s.eye);
    assert(body.ok(s.x,s.z));
    const mid=body.view(.5,(s.steps-.5)/60).pos;
    exact(mid[0],(s.x+x)*.5,'eye x');exact(mid[1],(s.eye+h)*.5,'eye y');exact(mid[2],(s.z+z)*.5,'eye z');
    check(mid[0],mid[2],mid[1]);
    if(grid.labels[from]!==grid.labels[to]){
      const d=crossing(map,[x,z],[s.x,s.z],hand.body);
      assert(d&&d.from===room(from)&&d.to===room(to));
      const way=map.doors.find(v=>v.code===d.door);
      doors.get(d.door)[Number(way.b===d.from)]++;
      closestJamb=Math.min(closestJamb,d.margin);
    }
    steps++;metres+=Math.hypot(s.x-x,s.z-z);lowestEye=Math.min(lowestEye,s.eye);
    if(pressed)presses++;else if(!idle)paces[low?'crouch':pace]++;
    best=Math.max(best,stepKinds.indexOf(s.pace));
    // Hash every intent with its measured outcome in a fixed binary layout.
    row.writeUInt32LE(s.steps);row.writeInt8(mx,4);row.writeInt8(mz,5);
    row[6]=stepKinds.indexOf(pace);row[7]=+low;row.writeDoubleLE(s.x,8);row.writeDoubleLE(s.z,16);
    row.writeDoubleLE(s.eye,24);row.writeDoubleLE(mid[1],32);row.writeUInt32LE(to,40);
    row.writeUInt32LE(night.step,44);trace.update(row);
  }
  function verify(k){
    const [x,z]=centre(k);
    exact(s.x,x,'wrong cell x');exact(s.z,z,'wrong cell z');visited[k]=1;
  }
  function stride(k,j){
    const i=along.indexOf(j-k);
    if(i<0||!(adj[k]&(1<<i)))throw Error('route jumps or walks through a wall');
    for(let a=0;a<3;a++)drive(dx[i],dz[i]);
    verify(j);
  }
  function testFace(k,i){
    // From a free centre only 1 cm of play is left before a blocked
    // neighbour. Even one full-speed sneak step must stop here.
    const a=dx[i],b=dz[i];
    for(let j=0;j<15;j++)drive(a,b,'run',false,'blocked');
    drive(a,b,'walk',false,'blocked');drive(a,b,'sneak',false,'blocked');
    drive(a,b,'run',true,'blocked');verify(k);
    // Try pushing diagonally both ways along one unbroken side of the wall.
    const tangent=moving.find(j=>(j>>1)!==(i>>1)&&(adj[k]&(1<<j))&&!(adj[k+along[j]]&(1<<i)));
    if(tangent!==undefined){
      for(const j of [tangent,tangent^1])drive(a+dx[j],b+dz[j],'run',false,'slide',j);
      verify(k);
    }
    // A one-cell-wide slot may have no reverse side. Demand a complete
    // adjacent cell, immediately, then a controlled crouched return.
    const reverse=!!(adj[k]&(1<<(i^1))),out=reverse?i^1:moving.find(j=>adj[k]&(1<<j));
    assert(out!==undefined&&out!==i);if(reverse)back++;else side++;
    drive(dx[out],dz[out],'run');drive(dx[out],dz[out]);verify(k+along[out]);
    for(let j=0;j<6;j++)drive(-dx[out],-dz[out],j<3?'walk':'sneak',j<3);
    verify(k);drive(0,0,'walk',false,'rest');
    pressure[k]|=1<<i;
  }
  const home=()=>{
    exact(s.x,map.start.x,'desk x');exact(s.z,map.start.y,'desk z');
    assert(room(check(s.x,s.z,s.eye))==='office');
  };
  const end=rules.night*60;
  let cursor=0;
  while(cursor<route.length-1){
    const seed=legs.length+1,initial=cursor,prior=metres;
    body=makeBody({nav,map,free,sight,rules});s=body.state;best=0;
    night=sim.openNight(rules,null,seed,{tell:true,only:[]});
    view=Object.create(night,{R:{value:sim.R}});
    home();drive(0,0,'walk',false,'rest');
    for(const i of [0,2])for(let j=0;j<3;j++)drive(dx[i],dz[i],'sneak');
    verify(start);
    const path=[];
    for(let k=route[cursor];k!==start;k=parent[k])path.push(k);
    for(const k of path.reverse())stride(parent[k],k);
    while(cursor<route.length-1){
      const k=route[cursor],j=route[cursor+1];
      // Reserve the entire journey home, three pressure trials at a dead
      // end, and settling time. Never call start() to cut a journey short.
      if(s.steps+3*depth[j]+200>=end)break;
      for(let i=0;i<4;i++)if(!((adj[k]|pressure[k])&(1<<i)))testFace(k,i);
      const bit=1<<along.indexOf(j-k);
      assert(!(walked[k]&bit));stride(k,j);walked[k]|=bit;cursor++;
    }
    assert(cursor>initial);
    for(let k=route[cursor];k!==start;k=parent[k])stride(k,parent[k]);
    for(const i of [3,1])for(let j=0;j<3;j++)drive(dx[i],dz[i],'sneak');
    do drive(0,0,'walk',false,'rest');while(s.steps%15!==1);
    home();assert(s.steps<end&&night.P.hx===s.x&&night.P.hy===s.z);
    legs.push({seed,initial,cursor,steps:s.steps,rules:night.step,metres:+(metres-prior).toFixed(5)});
  }
  const mask=coverage(grid,visited,walked,pressure);
  // home() checks the desk separately both before and after each leg.
  const deskProjections=2*legs.length;
  eq([mask.n,back+side,presses,grid.projections()-first],[grid.summary.reachable,grid.summary.sides,
    grid.summary.sides*18,steps*2+deskProjections]);
  assert([...doors.values()].every(([a,b])=>a>0&&a===b)&&closestJamb>=0);
  assert(Object.values(paces).every(v=>v>0)&&side&&slides&&rest&&lowestEye<hand.eye);
  eq(steps,presses+rest+Object.values(paces).reduce((a,b)=>a+b,0));
  const rejected=controls(grid,data,visited,walked,pressure);
  return {mask,legs,steps,ticks,bumps,paces,presses,back,side,slides,rest,lowestEye,
    measuredProjections:steps*2,deskProjections,metres:+metres.toFixed(6),trace:trace.digest('hex'),
    doors:Object.fromEntries(doors),closestJamb,rejected};
}

export async function measure(dir,repeat=false){
  const {site,summary}=inspect(dir),data=await world(site),grid=survey(site,data);
  const result=patrol(data,grid);
  if(repeat)eq(patrol(data,grid),result,'different repeat');
  site.clean();
  return {game,tree,js,manifest:summary.manifest,survey:grid.summary,result};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,...args]=process.argv.slice(2),repeat=args.includes('--repeat'),at=args.indexOf('--report');
  eq(args.length,+repeat+(at>=0?2:0));
  const report=await measure(dir,repeat),{legs,...results}=report.result;
  if(at>=0)writeFileSync(args[at+1],JSON.stringify(report)+'\n',{flag:'wx'});
  console.log(JSON.stringify({hash:digest(report),repeat,sorties:legs.length,
    longest:Math.max(...legs.map(l=>l.steps)),...results}));
}
