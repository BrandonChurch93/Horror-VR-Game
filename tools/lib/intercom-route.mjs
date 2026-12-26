// R718. From the real title to the van, and from there to the PA
// cupboard by stick. All targets are computed before the night starts.
// node tools/lib/intercom-route.mjs early later still
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,rules,hash,hz,per} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {route as fromVan} from './gunwale-route.mjs';
import {tape} from './court-crate.mjs';
import {loadingBay,markPackets} from './trolley-pass-play.mjs';
const eq=assert.deepStrictEqual;
const pa=map.jobs.find(j=>j.code==='J9'),spec=XR.fix.jobs.J9;
const [door,plug]=spec.parts,rest=[-.2,1.21,-.24];
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export const delay=15*hz,alert=16696,contact=17326;
export const stand=[6-76*rules.player.run/hz,6.45+(76+71+122+182+7)*rules.player.run/hz];

// Facing west after the second quarter turn. Positive rig X goes
// north, negative Z goes west. The model's handle travels an arc, not
// a straight line from the closed position to the open position.
function left(side,up,out){
  return [stand[1]-pa.wy+side,spec.height+up,pa.wx+spec.off+out-stand[0]];
}
export function leaf(t){
  const a=(door.from+t*(door.to-door.from))*Math.PI/180;
  return left(door.hinge+door.grip*Math.cos(a),door.up,door.grip*Math.sin(a));
}
export const cable=t=>left(...mix(plug.a,plug.b,t));
export function route(mode,{marks=[],lit=false}={}){
  assert(['early','later','still'].includes(mode));
  eq([pa.wx,pa.wy,pa.x,pa.y,pa.secs,spec.height,spec.off,door.kind,door.dir,door.ends,plug.kind,plug.ends,hz,per],
     [.15,36.9,.9,36.9,2,1.55,.33,'leaf',1,.5,'slide',1,60,15]);
  eq([door.hinge,door.grip,door.from,door.to,door.up,plug.a,plug.b],[-.15,.25,0,90,0,[-.05,0,-.05],[-.05,0,.07]]);
  const wait=alert+(mode==='early'?0:delay),p=fromVan(wait,{screen:true});
  const {rows,timeline,labels:l}=p,prefix=rows.length,tail=tape(p.seed);
  eq([p.seed,l.stop,l.read,l.push,l.hold,tail.rows.length],[7,wait,wait+1,wait+121,wait+1094,5]);
  const {send}=tail;
  const move=(from,to,n,label)=>{
    for(let i=1;i<=6;i++)send(n/6,i===6?label:'',{grip:mix(from,to,i/6)});
  };
  // Approach the handle with an open hand. Grip just after a rules
  // boundary. Keep each stroke for four full counts; separate the two
  // grips with a release and a half second of open-hand travel.
  send(1,'atPanel',{trigger:lit});
  move(rest,leaf(0),30,'handle');
  send(1,'takeDoor',{grab:true,grip:leaf(0)});
  for(let j=1;j<=4;j++)send(per,'swing'+j,{grab:true,grip:leaf(j/4)});
  send(1,'looseDoor',{grip:leaf(1)});
  move(leaf(1),cable(0),30,'socket');
  send(1,'takePlug',{grab:true,grip:cable(0)});
  const travel=mode==='still'?0:1;
  for(let j=1;j<=4;j++)send(per,'pull'+j,{grab:true,grip:cable(travel*j/4)});
  send(1,'loosePlug',{grip:cable(travel)});
  move(cable(travel),rest,30,'withdraw');
  send(1,'checkPA',{tablet:true});send(hz-1,'remaining');
  send(1,'lowerPA',{tablet:true});send(29,'outside');
  for(const {i,label} of tail.timeline.slice(5)){
    const row=tail.rows[i],k=timeline.at(-1).k+row.n;
    if(label){assert(!Object.hasOwn(l,label),label);l[label]=k;}
    timeline.push({i:rows.length,k,label});rows.push(row);
  }
  return markPackets({...p,mode,prefix,commands:hash(rows),lit},marks);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {engine}=await import('./dock-throw-replay.mjs'),{api}=await engine();
  for(const arg of process.argv.slice(2)){
    const [mode,...opts]=arg.split(':'),p=route(mode,{lit:opts.includes('lit')});
    const {summary:s,events,frames,beats}=loadingBay(api,p);
    console.log(mode,p.lit,p.commands,s.steps,s.t,s.result?.caughtBy,s.uses.length);
    console.log('Events',JSON.stringify(events.filter(e=>e.type!=='aware')));
    for(const f of frames.filter(f=>f.label&&f.k>=p.wait))
      console.log(f.label,f.k,f.t,f.phase,+f.x.toFixed(3),+f.z.toFixed(3),+f.yaw.toFixed(3),+f.torch,+f.tablet,f.focus??'-',f.prompt);
    for(const b of beats.filter(b=>b.step>=p.wait+460&&b.step<=p.wait+630)){
      const c=b.actors[0];
      console.log('Statue',b.step,b.t,c.mode,+c.sees,...[...b.guard,...c.at,c.direct,c.path].map(x=>+x.toFixed(3)));
    }
  }
}
