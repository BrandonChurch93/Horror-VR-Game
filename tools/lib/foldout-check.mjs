// R768. Walk the two ways past the same folded map. All recordings
// start at the title. Installed and temporary display must agree
// after every draw, on every input, and on every last rules event.
// node tools/lib/foldout-check.mjs both [sprint|walk|late|later] [west|east]
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,hz} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {mm,lane} from './pamphlet-clearance.mjs';
import {seed,route,plans,rel,trials,readout,label} from './foldout-input.mjs';
import {foldout,spring,slot,duration,details} from './foldout-object.mjs';
import {fit,probe,gloves,prism} from './foldout-clearance.mjs';

// Same copy buffers as R767. Also check the cloth and its grip.
const eq=assert.deepStrictEqual,none=new T.Matrix4().makeScale(0,0,0).elements;
const buf=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' vs '+b);
function arrays(pool){
  const set=new Set();
  pool.props.copies.traverse(m=>{
    if(!m.isInstancedMesh)return;
    set.add(m.instanceMatrix.array);
    for(const [key,a] of Object.entries(m.geometry.attributes))if(key.startsWith('copyAir'))set.add(a.array);
  });
  const first=pool.old[0].instanceMatrix.array;assert(set.delete(first)&&set.size>1);
  return [first,...set].map(buf);
}
function at(q,a){
  const h=createHash('sha256'),{pool,b,things,copy,session}=q;
  h.update(JSON.stringify([b.steps,things.drawn(27),pool.api.copyAt('N28'),copy,session.night.nmDone[27],
    b.focus?.o?.code,b.holding,b.prompt,b.hand,b.beamFrom,q.way.state().cur,q.way.state().inner]));
  for(const buffer of a)h.update(buffer);
  return h.digest('hex');
}

// The old rack stays clear even under a swept body test. At the new
// edge test the real triangles on every nearby body step. Do not
// infer force from a sound event, the centre distance or the late pose.
function crossing(model,room,p,mark){
  const state=spring(model,room.home),base=lane(room.wood),fast=trials[p.key].run;
  const inside=[],moving=[],visits=[],trace=[],sign=p.east?-1:1;
  const knock=mark.go+(fast?15:30),first=mark.go+(fast?14:28);
  function each(q){
    const c=state.each(q),{k,age,travel}=c;
    base.each(q);
    const square=prism(q.b),[x,z]=rel(q.b.x,q.b.z);
    const distance=Math.hypot(q.b.x-room.home.x,q.b.z-room.home.z);
    if(distance<=q.body.makers[27].knock)inside.push(k);
    if(travel>0)moving.push([k,travel,c.rise]);
    const near=square.max.x>=room.bounds.min.x&&square.min.x<=room.bounds.max.x;
    if(!near||square.max.z<room.home.z-.51){
      assert(!c.pressing);return;
    }
    const t=probe(model,q,c);
    eq(t.cut,[],label(p)+' through square at '+k);
    eq(c.pressing,t.touches>0);
    trace.push([k,t.trace,c.span,c.indent,c.pressing,travel,t.gap]);
    if(t.touches){
      eq(t.now,['hem']);assert(t.raw.includes('hem'));
      // Zero after millimetre rounding can be signed. The inset
      // triangle test above is independent of this rounded display.
      assert(t.gap===0);eq(+travel.toFixed(3),6.667);
      visits.push([k,x,z,mm(distance),mm(c.span),t.touches,age]);
    }else if(k===knock&&!p.hit)eq(t.gap,10);
  }
  function report(rec){
    const sweep=base.report();
    // Walking straddles x=0 at +/-16.667 mm. The raw minimum is
    // the earlier of the two samples eastbound, the later westbound.
    const closest=mark.go+(fast?16:p.east?31:32);
    eq([sweep.steps,sweep.inside,sweep.nearest,sweep.at],
      [rec.steps,p.hit?(fast?4:8):0,p.hit?433.654:450.309,closest]);
    eq(inside.length,sweep.inside);assert(trace.some(([k])=>k===knock));
    if(!p.hit){
      eq([visits.length,moving.length,rec.bump],[0,0,null]);
      return {sweep,visits:[],trace:hash(trace)};
    }
    const cue=visits.find(t=>t[0]===knock),draw=visits.find(t=>t[0]===knock+1);
    eq([rec.bump,inside[0],visits[0][0],visits[0][1],visits[0][2],visits[0][3],visits[0][4]],
      [knock,first,first,116.6667*sign,-433.3333,448.764,4.333]);
    eq(cue.slice(0,5),[knock,50*sign,-433.3333,436.208,71]);
    eq([cue[6],draw[6]],[null,0]);
    eq(visits.at(-1)[0],first+(fast?3:p.east?10:6));
    visits.forEach(([k],j)=>eq(k,first+j));
    eq(moving.length,visits.length+5);
    moving.slice(visits.length).forEach(([k,v],i)=>{
      eq(k,visits.at(-1)[0]+1+i);assert(v>0&&v<moving[visits.length-1+i][1]);
    });
    return {sweep,visits,unfold:visits.at(-1)[0]+6,path:hash(moving),trace:hash(trace)};
  }
  return {each,report,draw:state.draw};
}

export async function pair(pool,model,room,p,hand){
  const {rows,mark}=route(p,hand),before=[],after=[],turns=[],moves=[];
  const a=arrays(pool),backup=a.map(b=>Buffer.alloc(b.length)),[rod]=pool.old;
  const old=await run(pool,rows,{seed,hand,observe:q=>before.push(at(q,a))});
  const rec=readout(old,p),edge=crossing(model,room,p,mark),palms=gloves(pool,room.boxes);
  const other=new T.Matrix4(),part=slot*64,end=part+64;
  let restored=0,interrupted=0,slide=null;
  const trial=await run(pool,rows,{seed,hand,each:edge.each,observe(q){
    const {b,things,session,frames,copy:coins}=q,api=pool.api,k=b.steps,stock=api.copyAt('N28');
    const age=p.hit&&k>rec.bump?k-1-rec.bump:null,m=q.body.makers[27],home=room.home;
    eq([frames,m.code,m.kind,m.canThrow,m.knock,m.x,m.z,m.y,things.as(27),coins.code],
      [restored,'N28','clatter',false,.45,34.55,34.5,0,'copy','N29']);
    eq([stock.at,stock.turn,stock.home,stock.shown],[[home.x,age===null?0:.15,home.z],
      [home.rot,0,age===null?0:Math.PI/2],home,true]);
    eq(session.story.filter(e=>e.type==='bump'&&e.what==='N28').map(e=>e.t*hz),age===null?[]:[rec.bump]);
    assert(!model.parent&&rod.visible);
    const parents=things.group.children.slice(),sphere=rod.boundingSphere.clone(),geometry=model.geometry;
    a.forEach((b,i)=>b.copy(backup[i]));
    function back(){
      assert(!model.parent&&model.geometry===geometry);
      eq(things.group.children.length,parents.length);
      assert(things.group.children.every((m,i)=>m===parents[i]));
      eq(api.copyAt('N28'),stock);eq(api.copyAt('N29'),coins);
      assert(rod.visible&&rod.boundingSphere.equals(sphere)&&a.every((b,i)=>b.equals(backup[i])));
    }
    if(k===0||age===13||k===rec.bump){
      const stop=new Error('interrupted map inspection');
      assert.throws(()=>edge.draw(q,()=>{throw stop;}),e=>e===stop);
      back();interrupted++;
    }
    edge.draw(q,s=>{
      eq([s.age,s.stock,api.copyAt('N28').shown,api.copyAt('N29')],[age,stock,false,coins]);
      assert(model.parent===things.group&&model.visible&&things.group.visible);
      rod.getMatrixAt(slot,other);eq(other.elements,none);
      assert(a[0].subarray(0,part).equals(backup[0].subarray(0,part)));
      assert(a[0].subarray(end).equals(backup[0].subarray(end)));
      assert(a.slice(1).every((b,i)=>b.equals(backup[i+1])));
      const pose=model.matrixWorld.toArray();moves.push([k,age,model.userData.travel,pose]);
      if(age!==null&&age<=duration)turns.push([k,age,s.angle]);
      if(age===null)eq([s.angle,...pose.slice(12,15)],[0,home.x,0,home.z]);
      if(age>=duration)near(s.angle,Math.PI/2);
      if(k>=mark.go&&k<=mark.brake+3)palms.observe(s);
    });
    if(k===mark.slide){
      const h=q.way.state().cur;
      eq([h.code,h.mode,h.held,h.open,h.spent,h.need],['H21','in',true,true,!p.reach,.2]);
      slide=mm(h.d);
      if(p.reach)assert(slide<200&&slide>197);else eq(slide,200);
    }
    back();restored++;after.push(at(q,a));
  }});
  eq(after,before);eq(trial,old);
  assert(model.geometry===details(model).free.geometry);
  eq([restored,interrupted,turns.length],[rec.frames,p.hit?3:1,p.hit?duration+1:0]);
  for(const [i,[k,t,angle]] of turns.entries()){
    eq([k,t],[rec.bump+1+i,i]);if(i)assert(angle>turns[i-1][2]);else eq(angle,0);
  }
  if(rec.entered)eq([slide,rec.spent],[200,mark.slide-1]);
  return {rec,mark,edge:edge.report(rec),palms:palms.report(),slide,restored,interrupted,arrays:a.length,
    turns:hash(turns),poses:hash(moves),check:hash(before),input:hash(rows)};
}
export async function inspect(hand,filter,direction,pool){
  pool??=await prepare('N29',true);
  const model=foldout(),room=fit(pool,model),all={},list=[];
  for(const p of plans){
    if(filter&&p.key!==filter||direction&&p.east!==(direction==='east'))continue;
    const key=label(p),x=all[key]=await pair(pool,model,room,p,hand);
    const {rec:r,edge:{visits:v,unfold},palms:h}=x;
    list.push([key,r.steps,r.bump,r.hunt,r.target,r.hidden,r.caught,v.length,unfold,x.slide]);
    if(!p.look){
      const a=all[label({...p,look:true})].rec;
      for(const k of ['steps','frames','bump','hunt','target','spent','entered','hidden','caught','last'])eq(r[k],a[k]);
    }
    if(p.hit&&p.look)console.log('Touch',key,JSON.stringify(v),'Bounds',JSON.stringify(h.min));
  }
  assert(list.length);
  const rows=Object.values(all),sum=fn=>rows.reduce((n,r)=>n+fn(r),0);
  const totals={pairs:list.length,steps:sum(x=>x.rec.steps),frames:sum(x=>x.restored),
    interruptions:sum(x=>x.interrupted),palms:sum(x=>x.palms.count),buffers:rows[0].arrays,
    touches:sum(x=>x.edge.visits.length),hits:sum(x=>+(x.rec.bump!==null)),
    minimum:[0,1,2].map(i=>[1,2].map(j=>Math.min(...rows.map(x=>x.palms.min[i][j][0]))))};
  console.log('Routes',hand,hash(all),JSON.stringify(totals),JSON.stringify(list));
  return all;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [side='both',filter,direction]=process.argv.slice(2);assert(['left','right','both'].includes(side));
  assert([undefined,'west','east'].includes(direction));
  if(side!=='both')await inspect(side,filter,direction);
  else{
    const pool=await prepare('N29',true);
    const left=await inspect('left',filter,direction,pool),right=await inspect('right',filter,direction,pool);
    for(const [key,a] of Object.entries(left)){
      const b=right[key];for(const k of ['edge','mark','poses','turns','slide'])eq(a[k],b[k]);
      for(const k of ['events','spent','caught','hidden','last','steps','frames'])eq(a.rec[k],b.rec[k],key+' '+k);
    }
    console.log('Hands',hash([left,right]),'Outcomes',hash(Object.values(left).map(x=>x.rec.events)));
  }
}
