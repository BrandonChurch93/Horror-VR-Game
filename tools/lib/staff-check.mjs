// R618. Independent readback for the two Staff room visits in each hand.
// Usage: node tools/lib/staff-check.mjs inspect|strict R597_ROOT TRIAL GAME PREFIX
// Inspection identifies failures. Only strict can accept a clear proposal.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,readdirSync} from 'node:fs';
import {join,resolve,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4,Quaternion} from 'three';
import {makeBody} from '../../src/game/body.js';
import {handReach} from '../../src/xr/numbers.js';
import {hash,hz} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {surface,measure,toleranceMM} from './rim-surface.mjs';
import {frame} from './office-compare.mjs';
import {load,pictures} from './staff-walk.mjs';
import {pair} from './staff-build.mjs';
import {surfaces} from './staff-surface.mjs';

const eq=assert.deepStrictEqual,json=f=>JSON.parse(read(f+'.json'));
const settings=json('config/rules'),nav=json('data/nav'),map=json('data/map');
const free=read('data/free.u8'),sight=read('data/sight.u8');
const body=makeBody({nav,map,free,sight,rules:settings});
const origin=[46,.75,5],angle=110*Math.PI/180,cs=Math.cos(angle),sn=Math.sin(angle);
const ms=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
function near(a,b,tol=5e-6){
  eq(a.length,b.length);assert(ms(a,b)<tol,JSON.stringify({a,b,tol}));
}
function modelAt(root){
  const here=process.cwd();
  for(const name of ['public/props/mugs.glb','public/hands/left.glb'])
    assert(read(name).equals(read(join(root,name))),name);
  // The R597 model reader checks the historical office-only object list.
  // Do not relax that check to make a different list look identical.
  try{process.chdir(root);return surface();}finally{process.chdir(here);}
}
function reach(){
  const [staff,office]=[9,30].map(i=>{
    const m=body.makers[i];
    return [m.code,m.x,m.z,m.tall,m.take,m.knock,handReach(m.take,settings.hand.use)];
  });
  eq(staff[0],'N10');near(staff.slice(1),[46,5,.3,1.65,1.4,.7],1e-12);
  eq(office[0],'N31');near(office.slice(1),[25.1,39.5,.3,1.3,.8,.35],1e-12);
  return {staff,office};
}
function drawing(f,candidate){
  const {whole,broken,anchor,glove,lamp}=f.pad.visual;
  const held=f.step>=1008&&f.step<1128,air=f.step>=1128&&f.step<1166,done=f.step>=1166;
  // During a smooth turn the pose submitted to the renderer is one
  // interval behind the intent that just advanced the simulation.
  // Independently reconstruct the anchor in both coordinate systems.
  const toWorld=p=>{
    const a=p.yaw*Math.PI/180,[x,y,z]=f.inRig;
    return [p.x+x*Math.cos(a)+z*Math.sin(a),y,p.z+z*Math.cos(a)-x*Math.sin(a)];
  };
  const visual=toWorld(f.rig);
  const foot=([x,y,z])=>[x,y-f.tall,z];
  const drawn=held?foot(visual):f.point;
  eq([f.as,f.tall,f.holding,f.air,f.drawn],['copy',.3,held?9:-1,air,
    done?'broken':air?'where it landed':held?'in the hand':'standing']);
  const kind=candidate?'mugs':'shatter';
  for(const [i,obj] of [whole,broken].entries()){
    eq([obj.kind,obj.shown,obj.index,obj.count],[kind+(i?'_broken':''),i===+done,candidate?0:2,candidate?2:8]);
    near(obj.turn,[angle,0,0]);
    if(!obj.shown){eq(obj.matrix,Array(15).fill(0).concat(1));continue;}
    eq(obj.visible,true);
    near(obj.at,drawn);near(obj.matrix,[cs,0,-sn,0,0,1,0,0,sn,0,cs,0,...drawn,1]);
  }
  eq(!!glove,held||air&&f.step<1140);
  if(glove){
    eq([glove.hand,glove.scale],[f.side,1e6]);
    eq(new Matrix4().fromArray(anchor).determinant()<0,f.side==='right');
    near(anchor.slice(12,15),visual);near(toWorld(f),f.hand);
    if(f.label==='turn')assert(ms(visual,f.hand)>.005&&ms(visual,f.hand)<.006);
    else near(visual,f.hand);
    assert(lamp.length===16&&lamp.every(Number.isFinite));
  }
  if(held){
    eq(f.carrier.carries,'N10');near(f.held,f.point);near(f.point,foot(f.hand));
    near(f.carrier.at,[drawn[0],drawn[1]+f.tall/2,drawn[2]]);
  }else eq(f.carrier,null);
  if(f.step<1008)near(f.point,origin);
  if(done)eq(f.pieces,{as:'shape',at:f.point});else eq(f.pieces,null);
}
function trajectory(rows){
  const at=s=>rows.find(q=>q.step===s),f=at(1128),t=f.thrown;
  eq([t.thing,hz],[9,60]);near(t.from,f.hand);near(t.foot,[t.from[0],t.from[1]-.3,t.from[2]]);
  const velocity=t.dir.map(d=>d*t.speed/Math.hypot(...t.dir));
  let [x,y,z]=t.foot,[vx,vy,vz]=velocity,stop=null,maxErr=0;
  for(let step=1128;step<=1166;step++){
    const q=at(step),xx=x+vx/hz,zz=z+vz/hz;
    const ix=Math.floor(xx/nav.res),iz=Math.floor(zz/nav.res);
    assert(ix>=0&&ix<nav.NX&&iz>=0&&iz<nav.NY);
    if(sight[iz*nav.NX+ix]!==0){stop??=step;vx=vz=0;}else{x=xx;z=zz;}
    vy-=settings.hand.gravity/hz;y+=vy/hz;
    eq(y<=0,step===1166);near(q.point,[x,Math.max(0,y),z],1e-10);
    const p=q.pad.visual[step===1166?'broken':'whole'].matrix;
    maxErr=Math.max(maxErr,ms(p.slice(12,15),q.point)*1e3);
  }
  eq(stop,1147);assert(maxErr<.005);
  return {release:t.foot,velocity,stop,break:1166,at:at(1166).point,maxErrMM:maxErr};
}
function grip(rows,model){
  const held=[],launch=[];
  for(const f of rows){
    const {glove}=f.pad.visual;
    if(!glove)continue;
    const r=measure(model,glove);
    (f.air?launch:held).push({step:f.step,vertices:hash(glove.points),...r});
  }
  eq([held.length,launch.length],[13,12]);
  eq(launch.map(q=>q.step),Array.from({length:12},(_,i)=>1128+i));
  const failures=held.filter(q=>q.status!=='close'||!(q.nearest?.mm<=toleranceMM))
    .concat(launch.filter(q=>q.status==='crosses')).map(q=>[q.step,q.status,q.cup,q.handle]);
  const frame=s=>{
    const v=rows.find(f=>f.step===s).pad.visual;
    return new Matrix4().fromArray(v.anchor).invert().multiply(new Matrix4().fromArray(v.glove.world));
  };
  const last=frame(1127),next=frame(1128),rot=m=>new Quaternion().setFromRotationMatrix(m);
  const gap=held.map(q=>q.nearest?.mm).filter(Number.isFinite);
  return {held:held.length,free:launch.length,failures,
    mm:gap.length?[Math.min(...gap),Math.max(...gap)]:null,parts:[...new Set(held.map(q=>q.nearest?.part))],
    releaseMM:1000*ms(last.elements.slice(12,15),next.elements.slice(12,15)),
    releaseDeg:rot(last).angleTo(rot(next))*180/Math.PI,signature:hash([held,launch])};
}
function millimetres([x,,z]){return Math.hypot(x-46,z-5)*1000;}
export async function proof(item,hand,candidate){
  const {v,dir}=item,rows=v.visits[0].log,shots=new Map(),used=['visit.json.gz'];
  eq([v.first.night,v.first.seed,v.first.player.room,v.start.game.steps,v.start.eyes,v.start.light],
    [1,425,'office',0,2,hand==='left'?'right':'left']);
  eq([rows.length,v.feed.length,v.ticks.length,v.final.t,v.final.result],[124,135,81,20,null]);
  eq([...new Set(rows.map(q=>q.room))],['office','lobby','hall','corridor','staff']);
  const shown=[0,1007,1008,1127,1128,1132,1147,1166];let total=0;
  for(const [i,[n,step,pic,d]] of v.feed.entries()){
    assert(n<61&&n>=0);total+=n;
    const visible=shown.includes(step);
    eq([step,pic,d.omit,d.canvas>0,d.skipped>0,d.error],[total,i+1,!visible,visible,!visible,0]);
  }
  eq(total,1201);
  for(const [i,r] of rows.entries()){
    const q=v.config.rows[i],p=r.pad;
    eq([r.label,r.step,r.pace,r.curl,r.grab,r.want,r.views,r.source],
      [q.label,q.step,q.pace,q.grip,q.step===1008,q.step===1008?9:null,2,'VR sticks and hands']);
    near(r.inRig,q.pose,.0001);
    eq([p.connected,p.same,p.visibility,p.physical,p.squeeze],[true,true,'visible',+q.grip,+q.grip]);
    eq(v.feed[r.frame-1].slice(1),[r.step,r.frame,r.draws]);
    eq(!!r.other,pictures.includes(r.label)||r.step===1201);
    if(r.other){
      eq(r.other.length,16);eq(r.other,rows.at(-1).other);
      eq(r.other.filter(o=>o.kind==='mugs').map(o=>o.code),['N31']);
      eq(r.other.filter(o=>o.kind==='shatter').length,7);
    }
    drawing({...r,side:hand},candidate);
  }
  const ready=rows.find(r=>r.label==='ready');
  eq([ready.offer,ready.room,ready.prompt],[true,'staff',(hand==='left'?'Left':'Right')+' grip: pick up mugs (Mugs on the table)']);
  assert(body.ok(ready.x,ready.z)&&body.clearLine(ready.x,ready.z,46,5));
  const distances=[millimetres([ready.x,0,ready.z]),millimetres(ready.hand)];
  const m=body.makers[9];
  assert(distances[0]<=1000*m.take&&distances[0]>1000*m.knock&&distances[1]<1000*handReach(m.take,settings.hand.use));
  for(const [i,q] of v.ticks.entries()){
    eq([q.step,q.t,q.take],[1+15*i,i/4,m.take]);
    eq([q.holding,q.air,q.broken],[q.step>=1008&&q.step<1128?9:-1,q.step>=1128&&q.step<1166,q.step>=1166]);
  }
  const fall=trajectory(rows);
  eq(v.events,[{step:1171,t:19.5,object:{what:'landed',thing:'N10',kind:'shatter',name:'Mugs on the table',x:43.02,z:7.22},
    rule:{type:'thrown',what:'N10',x:43.02,y:7.22},loud:{node:1332,r:12,loud:true,byPlayer:false,hide:-1,what:'thrown'}}]);
  const get=name=>{
    assert(!used.includes(name));used.push(name);
    const path=join(dir,name);eq(realpathSync(path),resolve(path));return read(path);
  };
  for(const s of v.shots){
    const f=rows.find(r=>r.label===s.label);
    eq([s.step,s.frames.length,s.frames[0].frame,s.frames[0].mask,f.draws.omit],[f.step,1,f.frame,false,false]);
    const [rgb]=await unpack(s,get,640);
    assert(s.unlike>0&&s.frames[0].gl.every(p=>p.lit>0));
    shots.set(s.label,rgb);
  }
  eq(readdirSync(dir).sort(),used.sort());
  return {rows,shots,distances,fall};
}
function diff(a,b){
  eq([a.length,b.length],[1280*640*3,1280*640*3]);
  const count=[0,0];
  for(let i=0;i<a.length;i+=3)if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])
    count[+(i%(1280*3)>=640*3)]++;
  return count;
}
export async function check(root,trial,game,prefix){
  const model=modelAt(root),{a,b}=await pair(trial,game),trace=await surfaces(a.files);
  const results=[],limits=reach();
  console.log('Reach',JSON.stringify(limits));
  for(const hand of ['left','right']){
    const visit=(kind,pkg)=>{
      const path=prefix+'-'+kind+'-'+hand;
      return load(path,hand,basename(path),pkg);
    };
    const current=visit('old',a),candidate=visit('new',b);
    const base=await proof(current,hand,false),after=await proof(candidate,hand,true);
    for(const key of ['scope','program','meter','query','first','start','offset','ticks','events','stop','final'])
      eq(hash(current.v[key]),hash(candidate.v[key]),key);
    eq(current.v.config.rows,candidate.v.config.rows);
    eq(base.fall,after.fall);eq(base.distances,after.distances);
    for(const [i,x] of base.rows.entries()){
      const y=after.rows[i],take=pictures.includes(x.label);
      eq(frame(x,take),frame(y,take));
      for(const key of ['anchor','lamp'])eq(x.pad.visual[key],y.pad.visual[key]);
      for(const key of ['whole','broken']){
        const pose=({at,turn,matrix,shown})=>({at,turn,matrix,shown});
        eq(pose(x.pad.visual[key]),pose(y.pad.visual[key]));
      }
    }
    const pixels=pictures.map(k=>[k,...diff(base.shots.get(k),after.shots.get(k))]);
    const clearance=[trace(base.rows),trace(after.rows)],fit=grip(after.rows,model);
    const result={hand,visits:[current.visit,candidate.visit],distances:base.distances,fall:base.fall,
      controls:hash(base.rows.map(f=>frame(f,pictures.includes(f.label)))),ticks:hash(current.v.ticks),
      pixels,fit,clearance,clear:clearance[1].clear&&!fit.failures.length};
    results.push(result);
    console.log('Staff comparison',JSON.stringify(result));
  }
  a.site.clean();b.site.clean();
  return results;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,root,trial,game,prefix,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['inspect','strict'].includes(mode));
  const results=await check(root,trial,game,prefix);
  console.log('Staff clearance',results.every(r=>r.clear)?'clear':'FAIL',hash(results));
  if(mode==='strict')assert(results.every(r=>r.clear),'Staff: object or glove intersects');
}
