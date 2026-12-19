// Separate four questions. Can the new door get past the eye, the
// cabinet, the existing plug and the two actual glove poses? Neither
// hitting a bar with a glove nor clearing an eye point proves comfort.
import assert from 'node:assert/strict';
import {Matrix4,Vector3} from 'three';
import {digest} from './locker-night.mjs';
import {axis,close,gloves,gripAt,mm,points,triangles} from './inset-record.mjs';
import {block,gap,geometryControls,gloveAt,rim,sweep,viewGap} from './inset-arc.mjs';
import {controls} from './repair-grasp-geometry.mjs';

const eq=assert.deepEqual;
const compact=r=>[r.pairs,r.gapMm];
const limit=Object.freeze([-.5,1.6,.8,2.3,36.1,37.7]);
const inside=p=>[0,1,2].every(j=>p.getComponent(j)>=limit[2*j]&&p.getComponent(j)<=limit[2*j+1]);
const report=(label,r)=>console.log(label,r.outcome,'samples',r.samples,'min sample mm',
  r.best.gapMm.toFixed(4),'at',r.best.f,'pairs',r.best.pairs,'lower bound',r.lowerMm?.toFixed(4)??'-');

// Work from the *shut* mesh in map metres, never names or face offsets.
// Only triangles entirely on the vertical bar within the grip cylinder
// are exempted from the board test. Arms and wood behind the palm count.
export function pieces(t){
  const shut=t.movingAt(0),centre=new Vector3(...gripAt(0));
  const radius=v=>Math.hypot(v.x-centre.x,v.z-centre.z);
  // Identify the cylinder radially first. Its height must follow the
  // boards, not the 290d height: the top board itself may be re-cut.
  const atGrip=v=>radius(v)<=.009;
  const barrel=new Set(shut.filter(x=>x.p.every(atGrip)).map(x=>x.n));
  assert(barrel.size&&barrel.size<shut.length,'no separate pull at the paid grip');
  const moving=t.movingAt,bar=f=>moving(f).filter(x=>barrel.has(x.n));
  const wood=f=>moving(f).filter(x=>!barrel.has(x.n));
  const p=bar(0).flatMap(x=>x.p);
  const ranges=t.model.leaf.children[0].geometry.userData.parts;
  const named=ranges.filter(x=>x.name==='pull');eq(named.length,1);
  const [{start,count}]=named;
  eq([...barrel],Array.from({length:count/3},(_,i)=>start/3+i));
  const y=p.map(v=>v.y),height=[Math.min(...y),Math.max(...y)];
  const {y:[foot,head],board}=t.mod.HATCH.leaf;
  close(height,[foot+board,head-board]);
  assert(height[0]<centre.y-.04&&height[1]>centre.y+.04);
  const low=Math.min(...p.map(radius)),high=Math.max(...p.map(radius));
  assert(high>0);
  let error=0;
  for(const f of [0,.25,.5,.75,1]){
    const c=new Vector3(...gripAt(f));
    const path=bar(f).flatMap(x=>x.p);
    eq(path.length,p.length);
    for(const [i,v] of path.entries()){
      error=Math.max(error,Math.abs(radius(p[i])-Math.hypot(v.x-c.x,v.z-c.z)),Math.abs(v.y-p[i].y));
    }
  }
  assert(error<1e-7);
  return {wood,bar,summary:{total:shut.length,bar:barrel.size,board:shut.length-barrel.size,
    faces:digest([...barrel]),height,minRadiusMm:mm(low),maxRadiusMm:mm(high),driftMm:error*1000}};
}

// The model does not bore the two wooden bearings. Report that overlap
// in full, then check all other pairs, including both brass collars. A
// bearing cannot be used to excuse the panel running through the frame.
function axle(t){
  const near=v=>Math.hypot(v.x-axis[0],v.z-axis[2]);
  const shaft=t.solids.filter(f=>f.name==='sculpture_brass'&&f.p.every(v=>near(v)<.0061));
  const eyes=t.movingAt(0).filter(f=>f.p.every(p=>near(p)<.019)&&
    (f.p.every(p=>p.y<1.391)||f.p.every(p=>p.y>1.709)));
  const a=new Set(shaft),b=new Set(eyes.map(f=>f.n));
  eq(shaft.length,28);eq(eyes.length,24);
  const ranges=t.model.leaf.children[0].geometry.userData.parts;
  eq([...b],ranges.filter(v=>['lower eye','upper eye','lower knuckle','upper knuckle'].includes(v.name))
    .flatMap(({start,count})=>Array.from({length:count/3},(_,i)=>start/3+i)));
  // Verify that the supposed excluded pin really runs through the eyes.
  const ys=shaft.flatMap(f=>f.p.map(p=>p.y));
  assert(Math.min(...ys)<1.35&&Math.max(...ys)>1.75);
  const bearings=f=>t.movingAt(f).filter(x=>b.has(x.n));
  const rest=f=>t.movingAt(f).filter(x=>!b.has(x.n));
  const off=t.solids.filter(x=>!a.has(x));
  const joint=[0,.25,.5,.75,1].map(f=>compact(gap(bearings(f),shaft)));
  assert(joint.every(([pairs,g])=>pairs>0&&g===0));
  return {joint,shaft,off,bearings,rest};
}

function fixedRows(a){
  const {rows}=a.skin,p=rows[0].plate,q=rows[0].slide;
  const slide=f=>{
    const [matrix,...rest]=q,at=new Matrix4().fromArray(matrix);
    at.elements[12]+=.12*f;
    return [at.toArray(),...rest];
  };
  for(const [i,r] of rows.entries()){
    eq(r.plate,p);eq(r.light,rows[0].light);
    const s=slide(a.history.hand[i].travel[1]);
    close(r.slide[0],s[0],1e-8);eq(r.slide.slice(1),s.slice(1));
  }
  const plate=block(p,'plate'),plug=f=>block(slide(f),'plug');
  return {plate,plug};
}
// One row per observed input. These rows include free hand moves, an
// intentional miss, the reversal, release, second grab and the plug.
// Off-path and open-hand poses are NOT interpolated as closed hands.
function interactions(a,t,parts){
  const {rows}=a.skin,cache=new Map(),witness={};
  const detail=rows.map((r,i)=>{
    const {k,travel,held,tag,grab}=a.history.hand[i],f=travel[0];
    const id=JSON.stringify([r.working,...travel]);
    if(!cache.has(id)){
      const hand=triangles(a.skin,r.working);
      const against={board:parts.wood(f),bar:parts.bar(f),case:t.solids,
        plug:block(r.slide,'plug'),plate:block(r.plate,'plate')};
      const contacts={};
      for(const [key,solid] of Object.entries(against)){
        const q=gap(hand,solid);
        if(q.witness&&!witness[key])witness[key]={tag,k,...q.witness};
        contacts[key]=compact(q);
      }
      cache.set(id,contacts);
    }
    return {tag,k,travel,held,grab,by:cache.get(id)};
  });
  const flags=Object.fromEntries(['board','bar','case','plug','plate'].map(key=>{
    const hits=detail.filter(d=>d.by[key][0]);
    return [key,{tags:hits.map(x=>x.tag),count:hits.length,minMm:Math.min(...detail.map(d=>d.by[key][1]))}];
  }));
  return {detail,flags,witness,distinct:cache.size};
}
function examine(label,a,t,parts,hand){
  const {skin,history}=a,rows=skin.rows,f0=history.hand.findIndex(r=>r.tag==='park');
  const glove=gloveAt(skin,rows[f0].working,history.hand[f0].grip);
  const torch=triangles(skin,rows[f0].light);
  const r=rim(parts.wood(0)),{plate,plug}=fixedRows(a);
  // The following ideal path is constrained by all vertices of the five
  // observed poses in gloves(). It says nothing about rotating a wrist.
  const tests={
    closedBoard:sweep(glove,parts.wood,.25+r),
    closedFixed:sweep(glove,()=>t.solids,.25),
    closedSocket:sweep(glove,()=>[...plate,...plug(0)],.25),
    flashlightHand:sweep(t.movingAt,()=>torch,rim(t.movingAt(0))),
  };
  const pull=history.hand.map((v,i)=>({v,i})).filter(({v})=>['socket','out1','out2','out3','out4'].includes(v.tag));
  eq(pull.map(({v})=>v.travel),[0,.25,.5,.75,1].map(x=>[1,x]));
  const index=rows[pull[0].i].working,shape=skin.shapes[index];
  const vertices=points(shape);
  let drift=0;
  for(const {v,i} of pull){
    const pts=points(skin.shapes[rows[i].working]);eq(pts.length,vertices.length);
    for(const [j,p] of pts.entries()){
      const [x,y,z]=vertices[j];drift=Math.max(drift,Math.hypot(p[0]-x-.12*v.travel[1],p[1]-y,p[2]-z));
    }
  }
  if(drift<2e-6){
    const slide=f=>{
      const glove=triangles(skin,index),dx=.12*f;
      // Shared vertices must move exactly once.
      for(const v of new Set(glove.flatMap(x=>x.p)))v.x+=dx;
      for(const face of glove)face.box.setFromPoints(face.p);
      return glove;
    };
    const open=t.movingAt(1);
    tests.plugHandOpen=sweep(slide,()=>open,0,.12);
    tests.plugHandCase=sweep(slide,()=>t.solids,0,.12);
  }
  for(const [id,q] of Object.entries(tests))report(label+' '+id,q);
  const touch=interactions(a,t,parts);
  console.log(label,'contacts at readbacks',JSON.stringify(touch.flags));
  return {hand,tests,plugShapeDriftMm:drift*1000,touch};
}

export function assess(plan,t,visits){
  controls();
  const reference=geometryControls(),parts=pieces(t),start=t.movingAt(0);
  const r=rim(start),a=visits.left.a,b=visits.right.a;
  const left=gloves(a,plan),right=gloves(b,plan);
  eq(left.eyes,right.eyes);eq(a.skin.rows.map(x=>[x.plate,x.slide]),b.skin.rows.map(x=>[x.plate,x.slide]));
  const eyes=[...left.eyes,...[visits.quest.a.frames[0].state.views[0].world.slice(12,15)]];
  const gaze=eyes.map(eye=>viewGap(t.movingAt,eye));
  // The cylinder containing the entire quarter turn must be in the
  // volume used for filtering fixed geometry (including the pin).
  for(const u of start)for(const p of u.p)for(const s of [-1,1])for(const d of [-1,1])
    assert(inside(new Vector3(axis[0]+s*r,p.y,axis[2]+d*r)));
  const {plate,plug}=fixedRows(a),open=t.movingAt(1),ax=axle(t);
  const tests={
    frame:sweep(t.movingAt,()=>t.solids,r),
    eyeletsVsCase:sweep(ax.bearings,()=>ax.off,rim(ax.bearings(0))),
    nonBearingVsCase:sweep(ax.rest,()=>t.solids,rim(ax.rest(0))),
    inserted:sweep(t.movingAt,()=>plug(0),r),
    plate:sweep(t.movingAt,()=>plate,r),
    outVsOpen:sweep(plug,()=>open,0,.12),
    outVsCase:sweep(plug,()=>t.solids,0,.12),
    forcedReturn:sweep(t.movingAt,()=>plug(1),r),
  };
  console.log('Bar',JSON.stringify(parts.summary));
  console.log('All-angle horizontal lower bounds mm',gaze.map(g=>g.lowerMm));
  for(const [id,q] of Object.entries(tests))report(id,q);
  const forced=[];
  for(let i=0;i<=360;i++)if(gap(t.movingAt(i/360),plug(1)).pairs)forced.push(i/4);
  const control={joint:ax.joint,forced,seated:compact(gap(plug(0),plate)),removed:compact(gap(plug(1),plate)),
    returnOverRemoved:compact(gap(start,plug(1))),plateCase:compact(gap(plate,t.solids))};
  // Returning over an already pulled plug is a stress case, not a step
  // in this visit. The plug and socket plate intersect by construction.
  console.log('Plug controls',{...control,forced:[forced.length,forced[0],forced.at(-1)]});
  const hands={left:examine('left',a,t,parts,left),right:examine('right',b,t,parts,right)};
  return {reference,gaze,r,parts:parts.summary,tests,control,hands};
}
