// R753. The quiet hold reaches the spray booth. Do the triangles, not
// just the enclosing boxes, go into the steel on that separate route?
// node tools/lib/tins-booth.mjs [entry]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {prepare,run} from './tins-route.mjs';
import {inputs,outcome} from './tins-check.mjs';
import {crossing} from './tins-input.mjs';
import {XR} from '../../src/xr/numbers.js';
import {mount} from './tins-object.mjs';
import {triangles,contact} from './pass-room.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p);
function measure(pool,trial){
  const bin=pool.room.group.getObjectByName('workshop_metal');
  const walls=triangles(bin,bin.matrixWorld,bin.name);
  eq(walls.length,698);
  const hits=[],tested=[],once=new Map();
  let item,span,basis;
  const seen=new Set(),pose=[],pieces=new Set(),box=new T.Box3(),t=new T.Triangle();
  function inspect(q){
    const {b,i}=q;
    if(b.steps<1021)return;
    eq(b.holding,i);
    const obj=trial?q.trial.mesh:pool.old[0],mat=new T.Matrix4();
    if(trial)mat.copy(obj.matrixWorld);
    else{obj.getMatrixAt(pool.index,mat);mat.premultiply(obj.matrixWorld);}
    const pos=V().setFromMatrixPosition(mat);
    assert(pos.distanceTo(V(...q.copy.at))<2.1e-6);
    mat.setPosition(0,0,0);
    if(!basis){
      basis=mat;
      item=triangles(obj,mat,'tray');span=new T.Box3();
      if(trial){
        for(const p of obj.userData.parts)for(let j=p.first;j<p.first+p.count;j+=3)item[j/3].name=p.piece;
      }
      eq(item.length,trial?15972:200);
      for(const f of item)span.union(f.box);
    }
    assert(basis.equals(mat));
    pose.push([b.steps,...q.copy.at,b.phase]);
    const bounds=box.copy(span).translate(pos);
    const candidates=[];
    for(const [j,w] of walls.entries())if(bounds.intersectsBox(w.box)&&bounds.intersectsTriangle(w.t))candidates.push(j);
    if(!candidates.length)return;
    const key=pos.toArray().join('/');
    tested.push(b.steps);
    if(!once.has(key)){
      const touch=new Map();
      for(const j of candidates){
        const wall=walls[j].t;
        t.a.subVectors(wall.a,pos);t.b.subVectors(wall.b,pos);t.c.subVectors(wall.c,pos);
        if(t.getArea()<=1e-14)continue;
        const mask=new T.Box3().setFromPoints([t.a,t.b,t.c]);
        for(const [k,f] of item.entries()){
          if(!mask.intersectsBox(f.box)||f.t.getArea()<=1e-14||!f.box.intersectsTriangle(t)||!contact(t,f.t))continue;
          seen.add(j);pieces.add(f.name);
          if(!touch.has(k))touch.set(k,[f.name,j]);
        }
      }
      const zones={};
      for(const [name] of touch.values())zones[name]=(zones[name]??0)+1;
      once.set(key,{n:touch.size,zones,proof:hash(Array.from(touch))});
    }
    const value=once.get(key);
    if(value.n)hits.push([b.steps,value.n,b.phase,value.zones,value.proof,pos.toArray()]);
  }
  function finish(){
    const runs=[];
    for(const [s] of hits){
      const a=runs.at(-1);if(!a||a[1]+1!==s)runs.push([s,s]);else a[1]=s;
    }
    const steel=[...seen].map(j=>[j,walls[j].box.min.toArray(),walls[j].box.max.toArray()]);
    return {poses:pose.length,tape:hash(pose),candidates:tested.length,distinct:once.size,
      touches:hits.length,unique:[...pieces],runs,steel,peak:hits.reduce((a,b)=>!a||b[1]>a[1]?b:a,null),
      digest:hash(hits)};
  }
  return {inspect,finish,byPhase:()=>Object.fromEntries(['free','entering','hidden'].map(phase=>[
    phase,[pose.filter(p=>p.at(-1)===phase).length,hits.filter(p=>p[2]===phase).length]
  ]))};
}
export async function booth(){
  const pool=await prepare(),log={};
  for(const hand of ['left','right']){
    const rows=inputs('quiet',hand,true),data=log[hand]={};
    for(const trial of [false,true]){
      const checks=measure(pool,trial),id=trial?'tins':'tray';
      const r=await run(pool,rows,{hand,mount:trial?mount:undefined,observe:checks.inspect});
      const rec=data[id]={full:hash(r),result:outcome(r,'quiet',true),...checks.finish()};
      console.log('Steel',hand,id,hash(rec),JSON.stringify(rec));
    }
    for(const k of ['poses','tape','full','result'])eq(data.tray[k],data.tins[k]);
  }
  console.log('Booth',hash(log));
}

// Draw every step from before the corner until the end. In particular,
// don't infer a clear crossing from two stills on either side of the
// automatic entry. Count time outside separately from travel under fade.
function entryRows(hand,tuck){
  const {rows,marks}=crossing({hand,hold:true,tuck});
  let step=0;
  const all=rows.flatMap((r,j)=>{
    if(j<2)return [r];
    step+=r.n;
    return step<=marks.face?[r]:Array.from({length:r.n},()=>({...r,n:1}));
  });
  eq(step,marks.end);
  eq(marks.end-marks.slide,301);
  eq(all.slice(-300).map(p=>p.n),Array(300).fill(1));
  return {all,marks};
}
const motion=rows=>hash(rows.map(r=>({...r,left:{...r.left,pos:null}})));
export async function entry(){
  const pool=await prepare(),record={};
  for(const hand of ['left','right']){
    const logs=record[hand]={};
    for(const tuck of [0,.135]){
      const {all,marks}=entryRows(hand,tuck);
      const data=logs[tuck?'shorter':'original']={};
      for(const trial of [false,true]){
        const checks=measure(pool,trial),id=trial?'tins':'tray',body=[],pressed=[],draws=[],slide=[];
        let gap,first;
        const each=({b})=>body.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.holding,b.torch]);
        function observe(q){
          checks.inspect(q);
          const {b:{steps:s},way,state,row}=q;
          if(s>=marks.face)draws.push(s);
          if(s<=marks.reach||s>marks.slide)return;
          const {cur,near,pulses}=way.state();
          eq([cur.code,cur.mode,cur.open],['H5','in',true]);
          if(!first){
            first=s;
            gap=Math.round(1e6*V(...cur.rest).distanceTo(V(...state.hand)))/1000;
          }
          if(row[hand].buttons[0])pressed.push(s);
          slide.push([s,near,cur.held,cur.d,pulses]);
        }
        const r=await run(pool,all,{hand,mount:trial?mount:undefined,observe,each});
        eq(draws,Array.from({length:marks.end-marks.face+1},(_,j)=>marks.face+j));
        eq(pressed,Array.from({length:marks.slide-marks.reach},(_,j)=>marks.reach+1+j));
        const shared={marks,control:motion(all),guard:hash(body),rules:r.rules,pressed,uses:r.uses,
          changes:r.changes,steps:r.steps,holding:r.holding};
        const rec=data[id]={shared,full:hash(r),phase:checks.byPhase(),gap,limit:1000*XR.way.grip,
          slide:hash(slide),gripped:slide[0][2],pulses:slide.at(-1)[4],...checks.finish()};
        console.log('Entry',hand,tuck,id,hash(rec),JSON.stringify(rec));
        eq([rec.gripped,rec.pulses,first],[true,1,marks.reach+1]);
        eq([gap,rec.limit],[1000*tuck,140]);assert(gap<=rec.limit);
        outcome(r,'quiet',true);
        eq(pool.api.copyAt('N7').shown,true);
        if(trial)for(const k of ['shared','full','poses','tape','gap','slide'])eq(rec[k],data.tray[k]);
        if(tuck)eq(shared,logs.original[id].shared);
      }
    }
  }
  console.log('Passage',hash(record));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [, ,op,...rest]=process.argv;
  eq(rest,[]);
  if(op==='entry')await entry();else{eq(op,undefined);await booth();}
}
