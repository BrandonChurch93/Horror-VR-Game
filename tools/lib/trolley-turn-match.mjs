// R604. Same tracked turn, one fixed side aperture. Never test the
// proposal by steering the guard, aiming at a creature, or comparing
// composites. The two launches have to agree even with the shell gone.
// node tools/lib/trolley-turn-match.mjs TURN_DIR OPENING_DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4} from 'three';
import {camera} from './amphora-sight.mjs';
import {hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {angle} from './trolley-look.mjs';
import {inspect,marks} from './trolley-turn-live.mjs';
import {assess} from './trolley-turn-check.mjs';
import {copies} from './trolley-turn-trial.mjs';
import {opening} from './trolley-turn-pane.mjs';
import {measure} from './trolley-pass-pane.mjs';
import {protect} from './trolley-turn-guide.mjs';

const eq=assert.deepStrictEqual;
const digest=x=>hash(JSON.parse(JSON.stringify(x)));

// The two runtimes can round the trigonometry of the hiding wall
// differently. Compare just these derived lengths in double precision
// to one epsilon, then require bit-for-bit equality of all Float32
// vertex positions, including the four combined soft-edge boundaries.
// A second placement, changed wall or changing side in a visit fails.
function sideShape(expected,recorded){
  const values=s=>{
    eq(Object.keys(s).sort(),['fwd','soft','wall','y']);
    eq(Object.keys(s.soft).sort(),['back','front','over','under']);
    eq([s.wall,s.fwd.length,s.y.length],['left',2,2]);
    const {fwd:[a,b],y:[c,d],soft:{back,front,under,over}}=s;
    const lengths=[a,b,c,d,back,front,under,over];
    assert(lengths.every(Number.isFinite));
    return {lengths,vertices:[a-back,a,b,b+front,c-under,c,d,d+over].map(Math.fround)};
  };
  const a=values(expected),b=values(recorded);
  const error=Math.max(...a.lengths.map((u,i)=>Math.abs(u-b.lengths[i])));
  assert(error<=Number.EPSILON,'side precision');
  eq(b.vertices,a.vertices);
  return {error,vertices:b.vertices};
}

// Only the very first title frame can still be showing loading hands.
// Validate both states, including the torch, counts and finger curls.
function title(r,next){
  const {gloves,drawn,draws:{canvas,...draws},fit:{lowest:{left,...lowest},curls:{right,...curls},...fit},...rest}=r;
  eq([rest.phase,rest.game.steps,rest.pulses,next.phase,next.gloves],['title',0,0,'title','gloves']);
  assert(gloves==='blocks'||gloves==='gloves');eq(drawn.drawn,gloves);
  if(gloves==='blocks'){
    eq([canvas,drawn.torchInHand,right],[64,null,[.45,1]]);
    eq([left,...drawn.end].map(x=>+x.toFixed(4)),[1.1675,23.2,1.242,37.755]);
  }else eq([canvas,left,right,drawn],[62,next.fit.lowest.left,next.fit.curls.right,next.drawn]);
  return {...rest,draws,fit:{...fit,lowest,curls}};
}
export function pair(a,b,side){
  eq(a.plan.rows,b.plan.rows);eq(a.plan.timeline,b.plan.timeline);
  for(const k of ['iwer','card','version','query','eye','commands','locator','program','mode',
     'stop','device','before','first','beats','final','interruption'])eq(a.v[k],b.v[k],k+' differs');
  eq(a.v.summary.manifest,b.v.summary.control);
  eq([a.v.log.length,b.v.log.length,a.v.beats.length],[326,326,401]);
  for(const k of ['cues','locations','route','eyes','grips','hand'])eq(a.proof[k],b.proof[k],k);
  eq(a.receipt.exit,b.receipt.exit);
  const rows=v=>v.log.map(r=>({...r,clock:r.clock-v.log[2].clock,count:r.count-v.log[0].count}));
  const x=rows(a.v),y=rows(b.v);
  eq(title(x[0],x[1]),title(y[0],y[1]),'title');
  const fixed=y.find(r=>r.game.phase==='hidden').hide.side;
  const projection=sideShape(side,fixed);
  let changed=0;
  for(let i=1;i<x.length;i++){
    const r=x[i],s=y[i];
    if(r.game.phase==='hidden'){
      eq([r.hide.side,r.hide.i,r.hide.on,s.hide.side],[null,8,true,fixed],'window '+i);
      eq({...s,hide:{...s.hide,side:null}},r,'inside '+i);changed++;
    }else eq(s,r,'approach '+i);
  }
  eq(changed,a.receipt.exit.hidden);eq(x[1].gloves,'gloves');
  return {title:[x[0].gloves,y[0].gloves],changed,projection,original:digest(x.slice(1)),
    candidate:digest(y.slice(1)),tape:a.v.commands,beats:hash(a.v.beats),final:hash(a.v.final)};
}

// Read the indexed left wall, including its winding and the duplicate
// columns at the front. A bounding rectangle would admit dark triangles
// at the corners. Only accept a ray where the interpolated
// vertex alpha lets some part of the scene through.
function aperture(mesh,state){
  const {attributes:{position:p,color:c},index}=mesh.geometry;
  const ids=index.array.slice(52*3,102*3),left=Math.fround(-state.room);
  const s=state.side,far=Math.hypot(state.at[0]-state.place[0],state.at[2]-state.place[2]);
  const u=[far,s.fwd[1]+s.soft.front,s.fwd[1],s.fwd[0],s.fwd[0]-s.soft.back,-state.room].map(Math.fround);
  const v=[-3,s.y[0]-s.soft.under,...s.y,s.y[1]+s.soft.over,3].map(Math.fround);
  eq(new Set(ids).size,36);
  const faces=Array.from({length:50},(_,i)=>[0,1,2].map(j=>{
    const k=ids[i*3+j],col=(k-40)%6,row=Math.floor((k-40)/6);
    const clear=[2,3].includes(row)&&[2,3].includes(col);
    eq([p.getX(k),p.getY(k),-p.getZ(k),c.getW(k)],[left,v[row],u[col],clear?state.dim:1]);
    return [left,p.getY(k),p.getZ(k),c.getW(k)];
  }));
  const inside=[];
  for(const [[,y,z,a],[,y1,z1,b],[,y2,z2,d]] of faces){
    if(a===1&&b===1&&d===1)continue;
    const dy=y1-y,dz=z1-z,ey=y2-y,ez=z2-z,area=dy*ez-dz*ey;
    if(!area)continue;
    inside.push((h,f)=>{
      const x=h-y,w=-f-z,m=(x*ez-w*ey)/area,n=(dy*w-dz*x)/area,l=1-m-n;
      return Math.min(l,m,n)>=-1e-9&&l*(1-a)+m*(1-b)+n*(1-d)>1e-9;
    });
  }
  assert(inside.length>0);
  return {left,allows:(h,f)=>inside.some(fn=>fn(h,f))};
}

// Project each changed sample centre onto the left face in shell space.
// Distinguish centre misses within a pixel of an edge from other changes.
export function footprint(r,eye,n,mesh,state){
  const c=camera(r,eye),toLocal=mesh.matrixWorld.clone().invert();
  const m=new Matrix4().multiplyMatrices(toLocal,c.matrixWorld).multiply(c.projectionMatrixInverse);
  const origin=c.position.clone().applyMatrix4(toLocal),v=new Vector3(),s=state.side;
  assert(s.wall==='left'&&s.y[1]+s.soft.over<0);
  const {left,allows}=aperture(mesh,state);
  return (x,y)=>{
    v.set(2*x/n-1,1-2*y/n,0).applyMatrix4(m).sub(origin);
    if(v.x>=0)return false;
    const t=(left-origin.x)/v.x,fwd=-(origin.z+t*v.z),h=origin.y+t*v.y;
    return allows(h,fwd);
  };
}

const sum=(b,k)=>b[k]+b[k+1]+b[k+2];
function difference(a,b,c,d,n,e,at,guard){
  let pixels=0,centre=0,rim=0,other=0,gained=0,lost=0,retained=0,standIn=0,emptyOnly=0;
  let panelBox=0,grip=0;
  const bounds=[n,n,-1,-1];let firstMiss=null;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const k=3*((2*y+e)*n+x);
    const was=sum(a,k)-sum(b,k),now=sum(c,k)-sum(d,k);
    const prev=Math.abs(was)>9,next=Math.abs(now)>9;
    gained+=Number(!prev&&next);lost+=Number(prev&&!next);retained+=Number(prev&&next);
    standIn+=Number(Math.abs(was-now)>9);
    const same=(p,q)=>p[k]===q[k]&&p[k+1]===q[k+1]&&p[k+2]===q[k+2];
    const full=!same(a,c);
    if(!full&&same(b,d))continue;
    pixels+=Number(full);emptyOnly+=Number(!full);
    const {word,bar}=guard(x,y);panelBox+=+word;grip+=+bar;
    bounds[0]=Math.min(x,bounds[0]);bounds[1]=Math.min(y,bounds[1]);
    bounds[2]=Math.max(x,bounds[2]);bounds[3]=Math.max(y,bounds[3]);
    if(at(x+.5,y+.5))centre++;
    else if(at(x,y)||at(x+1,y)||at(x,y+1)||at(x+1,y+1))rim++;
    else {other++;firstMiss??=[x,y];}
  }
  eq(centre+rim+other,pixels+emptyOnly);
  return {pixels,emptyOnly,bounds:bounds[2]<0?null:bounds,centre,rim,other,firstMiss,gained,lost,retained,standIn,panelBox,grip};
}

async function frame(a,k){
  const s=a.v.shots.find(q=>q.label==='step-'+k),p=a.pix.views.find(q=>q.step===k);
  eq([s.step,s.index,s.display.identical,p.matches,s.frames.map(f=>f.mask)],[k,p.index,true,true,[false,true,false]]);
  const [full,noLamp,back]=await unpack(s,f=>read(join(a.dir,f)),a.v.eye);
  assert(full.equals(back));eq(sha(full),p.liveRGB);
  return {s,p,full,noLamp,r:a.v.log[s.index]};
}

export async function visible(a,b,h){
  const rows=[],n=a.v.eye;
  for(const k of marks){
    const x=await frame(a,k),y=await frame(b,k);
    eq([x.s.index,x.s.head,x.s.parts,x.r.head],[y.s.index,y.s.head,y.s.parts,y.r.head]);
    const eyes=[0,1].map(e=>{
      const at=footprint(x.r,e,n,h.mesh,h.state);
      const diff=difference(x.full,x.noLamp,y.full,y.noLamp,n,e,at,protect(x.r,n,e));
      const u=x.p.eyes[e],v=y.p.eyes[e];
      eq([diff.retained+diff.lost,diff.retained+diff.gained],[u.pixels,v.pixels]);
      const score=({blocks,mean,passes,pixels,headSignal,bounds})=>({blocks,mean,passes,pixels,headSignal,bounds});
      return {before:score(u),trial:score(v),diff};
    });
    const item={k,t:x.r.t,degrees:angle(k),wall:x.r.board?.wall,eyes};
    if(!angle(k)){
      assert(x.full.equals(y.full)&&x.noLamp.equals(y.noLamp),k+' forward RGB');
      eq(x.p.eyes,y.p.eyes);
    }
    if(inspect.includes(k)){
      const get=q=>q.pix.extra.find(s=>s.step===k&&s.part==='shell'),u=get(a),v=get(b);
      // Both actor states with just the mask gone have to be identical.
      eq(u.states.slice(0,2),v.states.slice(0,2));eq(u.eyes,v.eyes);
      eq([u.states[2],v.states[2]],[sha(x.full),sha(y.full)]);
      const base=b.proof.locations.marks.find(q=>q.step===k);
      Object.assign(item,{uncovered:u.states.slice(0,2),origins:y.p.origins,
        rays:measure(h.mesh,y.r,base.location,0)});
    }
    rows.push(item);
  }
  const every=predicate=>rows.every(q=>q.eyes.every(predicate));
  const before=rows.filter(q=>q.eyes.every(e=>e.before.passes)).map(q=>q.k);
  const trial=rows.filter(q=>q.eyes.every(e=>e.trial.passes)).map(q=>q.k);
  return {rows,summary:{before,trial,marks:rows.filter(q=>q.uncovered).map(q=>q.k),
    unchanged:rows.filter(q=>q.eyes.every(e=>!e.diff.pixels&&!e.diff.emptyOnly)).map(q=>q.k),
    insideOnly:every(e=>!e.diff.other),keptPixels:every(e=>!e.diff.lost),
    protected:every(e=>!e.diff.panelBox&&!e.diff.grip),
    keptSamples:before.every(k=>trial.includes(k)),bothAtTargets:inspect.every(k=>trial.includes(k)),
    digest:hash(rows)}};
}

export async function verify(control,variant){
  const {base,trial}=await copies(),h=await opening();
  try{
    const {api}=await engine();
    const a=await assess(api,base,control,'turn'),b=await assess(api,trial,variant,'turn');
    eq(a.receipt.net,b.receipt.net);
    const shared=pair(a,b,h.state.side);
    const shifted=structuredClone(h.state.side);shifted.y[0]+=1e-9;
    assert.throws(()=>sideShape(h.state.side,shifted),/side precision/);
    const bad=structuredClone(b.v.log),i=b.plan.timeline.find(q=>q.k===5131).i;
    bad[i].board.x+=.001;
    assert.throws(()=>pair(a,{...b,v:{...b.v,log:bad}},h.state.side),/inside /);
    const {rows,summary}=await visible(a,b,h);
    eq(summary.marks,inspect);
    return {control:a.receipt,trial:b.receipt,shared,summary,rows};
  }finally{
    h.hide();h.mesh.geometry.dispose();h.mesh.material.dispose();trial.site.clean();
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,4);
  const q=await verify(...process.argv.slice(2));
  for(const row of q.rows)console.log('Window sample',JSON.stringify(row));
  for(const k of ['control','trial','shared','summary'])console.log('Window '+k,JSON.stringify(q[k]));
  console.log('Window comparison',hash(q));
}
