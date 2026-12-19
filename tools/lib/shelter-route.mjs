// QA 6. Pinned inputs, normal night, no fixture placed in a room. Pass a
// stream of movement, look, flashlight and use commands to the real body.
// Node predicts every step. The photo runs replay the commands, not poses.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inspect} from './static-night-package.mjs';
import {inspectBuild,pins,surfaces} from './comfort-release.mjs';
import {game,tree,js,digest,atBody} from './locker-night.mjs';
import {world} from './tablet-watch-plan.mjs';
import {survey} from './patrol-map.mjs';
import {crossing} from './first-repair-plan.mjs';

const eq=assert.deepEqual, close=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' vs '+b);
export const seeds=[1,2,3,12],size={width:640,height:360};
// Based on the outside views in hide-approach-check. Use the nearest
// reachable grid centre and travel to it from the desk, including for H3.
const angles={H3:[1.8,65],H8:[1.4,35],H9:[1.4,35],H10:[1.35,30],
  H11:[1.35,-35],H16:[1.35,0],H17:[1.35,45],H20:[1.5,35]};
const routes=[
  ['court',[1,2],[14]],['west',[1,2],[13,12,11,2,1,3]],
  ['centre',[1,2,12],[21,9,5,4]],['east',[1,3],[19,20,18,17]]
];
export const tours=routes.flatMap(([name,numbers,spots])=>numbers.map(seed=>({
  name:name+seed,seed,codes:spots.map(n=>'H'+n),
  query:{mode:'live',tier:'quest',seed}
})));

function parents(g,source,goal){
  if(source===g.start)return g.parent;
  const p=new Int32Array(g.parent.length).fill(-1),q=[source];
  p[source]=source;
  for(let i=0;i<q.length&&p[goal]<0;i++){
    const k=q[i];
    for(let j=0;j<4;j++)if(g.adj[k]&(1<<j)){
      const v=k+g.along[j];if(p[v]!==-1)continue;
      p[v]=k;q.push(v);
    }
  }
  return p;
}
export async function museum(dir,release=null){
  // The original calls still require the exact static-night package.
  const pkg=release?inspectBuild(dir):inspect(dir);
  if(release)eq(pins(pkg.summary.game),release);
  const data=await world(pkg.site),g=survey(pkg.site,data);
  // In the triangle build even the route-planning body must use the
  // actual served room data. Do this before the first makeBody call.
  if(release?.solid?.file.endsWith('.bin')){
    data.solid=surfaces(pkg,release);
  }
  const time=await pkg.site.load('src/core/time.js');
  const {BODY_HZ:hz,BODY_PER_RULE:period,RULES_DT:dt}=time;
  const {player,hand}=data.rules;
  const entry=Math.ceil(player.hideEnter/dt)*period,exit=(Math.ceil(player.hideExit/dt)-1)*period;
  eq([hz,period,dt,entry,exit,hand.use,player.hideEnter,player.hideExit],[60,15,.25,75,45,1.3,1.2,.8]);
  const body=data.makeBody(data),faces={},paths=new Map();
  for(const h of body.hides){
    const dx=h.ex-h.x,dz=h.ez-h.z,d=Math.hypot(dx,dz);
    const [metres,angle]=angles[h.code]??[1.8,0],ray=Math.atan2(dz,dx)+angle*Math.PI/180;
    const r=data.map.hides.find(v=>v.code===h.code);
    const at=(radius,out)=>{
      const x=h.ex+radius*Math.cos(ray),z=h.ez+radius*Math.sin(ray),candidates=[];
      for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
        const k=g.cell(x+a*.1,z+b*.1),[u,v]=g.centre(k),distance=Math.hypot(h.ex-u,h.ez-v);
        if(g.parent[k]<0||g.room(k)!==r.room||!body.ok(u,v))continue;
        if(out?distance<=hand.use+.01:distance>=hand.use-.10)continue;
        if(!body.clearLine(u,v,data.nav.x[h.node],data.nav.y[h.node]))continue;
        candidates.push({k,point:[u,v],distance,offset:Math.hypot(u-x,v-z)});
      }
      const hit=candidates.sort((a,b)=>a.offset-b.offset)[0];
      assert(hit&&hit.offset<.24,h.code+' missing '+radius+' m approach');
      return hit;
    };
    // This is the centre plane of the actual frame, not the prompt.
    const offset=Math.min(.5,d/2)/d,tall=h.posture==='lie'?.45:h.posture==='crouch'?.9:1.9;
    const marker=[h.ex-dx*offset,tall*.52,h.ez-dz*offset];
    const far=at(metres,true),near=at(.92,false);
    assert(body.ok(h.ex,h.ez));g.check(h.ex,h.ez,hand.eye);
    faces[h.code]={far,near,marker,tall,group:r.group,room:r.room,reason:r.blocked??null,
      name:h.name,cover:h.cover,kind:h.kind,exit:[h.ex,h.ez],eye:h.eye,noisy:r.entry==='noisy'};
  }
  eq(Object.keys(faces).length,23);
  // Compress straight grid runs only. Never cut a corner.
  function route(a,b){
    const key=a+':'+b;if(paths.has(key))return paths.get(key);
    const p=parents(g,a,b),list=[b];assert(p[b]>=0&&p[a]===a);
    for(let k=b;k!==a;k=p[k]){assert(list.length<=p.length);list.push(p[k]);}
    list.reverse();
    const corners=list.filter((k,i)=>i&&(i===list.length-1||k-list[i-1]!==list[i+1]-k));
    paths.set(key,corners);return corners;
  }
  return {pkg,data,g,hz,period,entry,exit,faces,route,
    pin:{game:release?.game??game,tree:release?.tree??tree,js:release?.js??js,
      manifest:pkg.summary.manifest,grid:g.summary.grid}};
}

// Serialized unchanged for sampling in the compiled page. At the end of a
// rules callback the next body step has not run. Record both clocks.
export function sample(s){
  const b=s.body.state,n=s.night,p=n.P;
  return [b.steps,b.x,b.z,b.eye,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,
    b.prompt,b.said,b.focus?.kind??null,b.focus?.i??null,n.step,n.t,p.node,p.hidden,
    p.entering,p.exiting,p.flash,p.tablet,n.C.map(c=>c.awake),n.jobs.length,s.seed];
}
export function walker(m,seed){
  const {data,g,hz,period,faces,route}=m;
  const {sim,nav,map,makeBody,rules,openSession}=data;
  const body=makeBody(data),b=body.state,commands=[],beats=[],path=[],doors=[],changes=[],sounds=[];
  let intent,metres=0,lit=true,tablet=false,checks=0,maxGap=0;
  const s=openSession({sim,nav,map,rules,seed,body,source:{read:()=>intent}});
  const n=s.night;
  s.onStep((a,e)=>{
    beats.push([sample(s),a.filter(v=>v.what.includes('hiding')),e]);
    for(const v of a)if(v.what.includes('hiding'))sounds.push([b.steps,n.t,v]);
  });
  const pos=()=>[b.x,b.z];
  eq(pos(),[map.start.x,map.start.y]);
  const away=(x,z)=>Math.hypot(x-b.x,z-b.z);
  function step({move=[0,0],turn=[0,0],pace='walk',use=false,flashlight=lit,screen=tablet}={}){
    assert(!s.over&&Math.hypot(...move)<=1+1e-8);
    const [x,z]=pos(),old=b.steps,phase=b.phase,eye=b.eye;
    lit=flashlight;tablet=screen;
    intent={move,turn,pace,flashlight,tablet,cam:-1,use,keep:true};
    commands.push(intent);s.step();
    // The terminal tick calls finish() before incrementing night.step.
    // It still consumes one full rules input and one body command.
    const count=Math.ceil(b.steps/period);
    assert(b.steps===old+1&&s.inputs.length===count&&n.step===count-Number(s.over));
    if(s.over)eq([b.steps,n.t],[atBody(count),(count-1)*rules.dt]);
    const gap=Math.hypot(b.px-x,b.pz-z,b.peye-eye);
    assert(gap<1e-8,'break in interpolation');maxGap=Math.max(maxGap,gap);
    eq(body.view(0,n.t).pos,[b.px,b.peye,b.pz]);
    if(b.phase==='free'){
      assert(away(x,z)<=rules.player[pace]/hz+1e-8&&body.ok(b.x,b.z));
      // During emergence from a low piece the eye can still be below
      // crouch. Check the floor projection separately from the actual eye.
      const k=g.check(b.x,b.z,rules.hand.eye);
      g.check((x+b.x)/2,(z+b.z)/2,rules.hand.eye);checks+=2;
      if(g.labels[k]!==g.labels[g.cell(x,z)]){
        const d=crossing(map,[x,z],pos(),rules.hand.body);assert(d);doors.push(d.door);
      }
      metres+=away(x,z);
    }else assert(b.hidden>=0&&b.pace==='still');
    assert(b.eye>=.3-1e-9&&b.eye<=rules.hand.eye+1e-9);
    const expected=n.P.entering>0?'entering':n.P.exiting>0?'exiting':n.P.hidden>=0?'hidden':'free';
    eq(b.phase,expected);
    if(phase!==b.phase)changes.push([b.steps,b.phase,n.P.hidden,n.t]);
    path.push([b.steps,b.x,b.z,b.eye,b.phase,n.P.hidden,b.torch]);
  }
  function wait(count,options){
    assert(Number.isInteger(count)&&count>=0);
    for(let i=0;i<count;i++)step(options);
  }
  // Commands are in the player's local axes. Validate actual motion at
  // each substep, not just where the walk was meant to end.
  function straight(x,z,pace='run'){
    assert(b.phase==='free'&&!s.over);
    const [a,c]=pos(),dx=x-a,dz=z-c,len=Math.hypot(dx,dz);
    if(len<1e-9)return;
    const stride=rules.player[pace]/hz,num=Math.ceil(len/stride-1e-8);
    const move=[dx/(num*stride),-dz/(num*stride)];
    assert(Math.hypot(...move)>.01);
    for(let i=1;i<=num;i++){
      step({move,turn:[-b.yaw,-b.pitch],pace});
      close(b.x,a+i*dx/num);close(b.z,c+i*dz/num);
    }
  }
  function go(k,pace='run'){
    const here=g.cell(b.x,b.z),[x,z]=g.centre(here);
    assert(g.parent[here]>=0&&g.parent[k]>=0);
    straight(x,b.z,'sneak');straight(x,z,'sneak');
    for(const corner of route(here,k))straight(...g.centre(corner),pace);
    close(away(...g.centre(k)),0);
  }
  function aim(code,near=false){
    const f=faces[code],h=body.hides.find(v=>v.code===code),point=near?f.near:f.far;
    go(point.k,near?'walk':'run');
    const [x,y,z]=f.marker,angle=Math.atan2(-(x-b.x),-(z-b.z));
    step({turn:[angle-b.yaw,Math.atan2(y-b.eye,away(x,z))-b.pitch]});
    close(away(h.ex,h.ez),point.distance);
    assert((point.distance<=rules.hand.use)===near);
    if(near){
      eq([b.focus?.kind,b.focus?.i,b.focus?.open],['hide',h.i,!!n.hideOpen[h.i]],code);
      assert(b.prompt.includes(h.name)&&b.prompt.includes(n.hideOpen[h.i]?'hide in here':h.shut));
    }else assert(!(b.focus?.kind==='hide'&&b.focus.i===h.i));
    return h;
  }
  const hold=(min=2)=>wait(atBody(Math.ceil((b.steps+min-1)/period)+1)-b.steps);
  const stats=()=>({steps:b.steps,rules:n.step,metres:+metres.toFixed(6),doors,checks,maxGap,
    commands:digest(commands),path:digest(path),callbacks:digest(beats),inputs:digest(s.inputs)});
  return {body,b,n,s,commands,beats,changes,sounds,step,wait,go,aim,hold,stats,away};
}

export function plan(m,tour){
  const w=walker(m,tour.seed),{b,n,s,step,wait,hold,aim}=w,frames=[];
  const shot=(h,name,light)=>{
    step({flashlight:light});hold();
    assert(!s.over&&!n.C.some(c=>c.awake)&&!n.jobs.length);
    const row={name,code:h.code,open:!!n.hideOpen[h.i],pose:sample(s),rule:n.step,
      camera:w.body.view(0,n.t).pos};
    if(name.endsWith('Beam')||name.endsWith('Dark')){
      // An unrelated pickup (e.g. the gauntlet by H12) is part of the
      // player's picture. It must match between the two nights.
      assert(!b.prompt.includes(h.name)&&!b.said.includes(h.name)&&b.focus?.kind!=='hide',name);
    }
    frames.push(row);
  };
  for(const code of tour.codes){
    step({flashlight:true});
    const h=aim(code);
    // Three centre visits: one extra like-for-like control for each view.
    shot(h,code+'Beam',true);shot(h,code+'Dark',false);
    if(code!=='H14')continue;
    aim(code,true);shot(h,code+'Offer',true);
    step({use:true});wait(m.period);
    if(!n.hideOpen[h.i]){
      assert(b.phase==='free'&&b.said.includes(h.shut));
      shot(h,code+'Refused',true);
    }else{
      eq(b.phase,'entering');
      // Turn with ordinary look commands, not the game's keyboard helper.
      const yaw=Math.atan2(h.x-h.lx,h.z-h.lz);
      const delta=Math.atan2(Math.sin(yaw-b.yaw),Math.cos(yaw-b.yaw));
      const turning=m.entry-2*m.period;
      wait(turning,{turn:[delta/turning,-b.pitch/turning]});
      shot(h,code+'Entering',true);
      eq([b.phase,n.P.hidden],['entering',-1]);
      wait(m.period);
      eq([b.phase,n.P.hidden],['hidden',h.i]);
      shot(h,code+'Inside',false);shot(h,code+'Look',true);
      step({use:true});wait(m.exit+2*m.period);
      eq([b.phase,n.P.hidden],['free',-1]);close(w.away(h.ex,h.ez),0);
    }
    aim(code);shot(h,code+'Clear',true);
  }
  const stats=w.stats(),shut=w.body.hides.filter(h=>!n.hideOpen[h.i]).map(h=>h.code);
  eq(shut.length,7);
  return {head:{...m.pin,tour,stats,shut,frames:digest(frames),changes:w.changes},frames,
    commands:w.commands,beats:w.beats};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const m=await museum(process.argv[2]);
  for(const t of tours){
    const {head,frames}=plan(m,t);
    console.log(t.name,head.stats.metres,head.stats.steps,frames.map(f=>f.name+':'+f.pose[16]).join(' '));
  }
  m.pkg.site.clean();
}
