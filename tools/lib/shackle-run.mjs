// R742. A separate observer, played from the title. The installed
// instance array, game camera, report and next night are never edited.
// node tools/lib/shackle-run.mjs [locker unfixed]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,map} from './listener-walk.mjs';
import {route} from './redial-route.mjs';
import {play} from './redial-play.mjs';
import {stage,visit} from './redial-room.mjs';
import {test,screen} from './redial-check.mjs';
import {links,lock,transform} from './redial-metal.mjs';
import {model,place,catches,fall,pinTest,joints,separation} from './shackle-model.mjs';
import {checkSAT,doorway,contactPlane,installedBoxes,boxTest,span,begin,stop,phase,epsilon,mm,V,M} from './shackle-contact.mjs';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const expected=[...Array.from({length:span+1},(_,i)=>i),240,300,360,389];
export async function prepare(){
  const f=await stage();checkSAT();
  const exit=await doorway(),other=await doorway('desktop');
  eq(exit.seal,other.seal);eq(exit.seal,'979e2ebdabe0156edfef52473009ac74328d17a7ca257080368f09679a6355b9');
  const study=model();
  eq(study.details.seal,'69f4f67442ae63c61dbd36f7600151bf5a015b2228c706bbf47b0d9bc6f91e76');
  eq(hash(study.checks),'23825d9915ebb764181f84c3319329d818896be87da5c16e93740a33d75d44ec');
  return {f,exit,study};
}
// Independently recompute all rod-to-rod bounds in world coordinates.
// For the brass case (including studs, bands and keyway), use the
// second separating plane normal to the rotated local up direction.
function pairs(study,pieces,pose){
  const up=V(0,1,0).transformDirection(pose);
  const rods=study.parts.map(({rod:r})=>r.segments.map(pair=>pair.map(v=>v.clone().applyMatrix4(pose))));
  const limit=Math.max(...pieces[9].p.slice(study.parts[9].start).map(v=>v.dot(up)));
  let n=0;
  for(let i=0;i<9;i++)for(let j=i+1;j<10;j++){
    const a=study.parts[i],b=study.parts[j],ref=study.checks.tests[n++];
    let d=Infinity;
    for(const s of rods[i])for(const t of rods[j])d=Math.min(d,separation(s,t));
    const body=j===9?Math.min(...pieces[i].p.map(v=>v.dot(up)))-limit:Infinity;
    const bound=Math.min(body,d-a.rod.r-b.rod.r);
    assert(bound>epsilon);
    eq([a.k+':'+b.k,mm(bound)],[ref.k,ref.mm]);
  }
  eq(n,45);return n;
}
function supports(pins,pieces,age,win){
  const bearing=pinTest(pins,pieces);
  eq(bearing[0],bearing[1]);
  eq(bearing[0].contact,!win||age<=begin-3,'mistimed release');
  if(age>=begin||!win)eq(bearing[0].release,win?1:0);
  return bearing[0];
}
export function trial(e,age,win,{study,doors,floor},audit=true){
  const pieces=place(study.parts,e),pins=catches(doors,age,win);
  const pin=supports(pins,pieces,age,win);
  const w=fall(e),inv=w.clone().invert();
  assert(Math.abs(w.determinant()-1)<1e-10);
  const ground=[],gaps=[],on=[],check=age===0||age===stop;
  for(const [i,t] of pieces.entries()){
    const local=study.parts[i];eq(t.k,links[i]);
    const clear=t.p.map((v,j)=>{
      assert(v.clone().applyMatrix4(inv).distanceTo(local.p[j])<1e-10);
      return floor.clearance(v,check);
    });
    const y=Math.min(...clear),touch=clear.filter(x=>Math.abs(x)<epsilon).length;
    assert(y>=-epsilon);eq(touch,e===1?study.details.atRest[i]:0);
    if(touch)on.push(t.k);
    ground.push(mm(y));
    const max=Math.max(...t.p.map(p=>p.z));
    for(const door of doors){
      const gap=door.aabb.min.z-max;
      assert(gap>epsilon,'trial penetrates '+door.name);gaps.push(mm(gap));
    }
  }
  eq([ground.length,gaps.length],[10,30]);
  if(audit)pairs(study,pieces,w);
  const record={low:Math.min(...ground),ground,on,rear:Math.min(...gaps),pin,
    pose:hash(w.elements),doorGaps:hash(gaps)};
  return {record,pieces,pins};
}
function stats(rows,name){
  const list=rows.map(r=>r[name]);
  const violations=k=>list.filter(r=>r[k].hit.length).length;
  const trials=k=>list.reduce((s,r)=>s+r[k].hit.length,0);
  const worst=k=>{
    const min=Math.min(...list.map(r=>r[k].min)),i=list.findIndex(r=>r[k].min===min);
    return [rows[i].age,min,list[i][k].at];
  };
  return {floor:{first:rows.find(r=>r[name].floor.hit.length)?.age??null,steps:violations('floor'),rest:list.at(-1).floor,
    worstLink:list.at(-1).worstLink,lockCornersUnder:list.at(-1).lock.under,on:list.at(-1).touch},
    doors:{steps:violations('doors'),hits:trials('doors'),initial:list[0].doors.hit.length,
      worst:worst('doors'),rest:list.at(-1).doors.hit},
    pairs:{steps:violations('pairs'),hits:trials('pairs'),worst:worst('pairs'),rest:list.at(-1).pairs}};
}
function negatives(env){
  const fail=[],no=(id,fn)=>{assert.throws(fn,assert.AssertionError);fail.push(id);};
  const {study,doors,floor}=env;
  // Never touch the control arrays, mounted game or original test geometry.
  const clone=study.parts.map(a=>({...a,rod:{...a.rod,segments:a.rod.segments.slice()}}));
  clone[5].rod.segments[0]=clone[4].rod.segments[0];
  no('overlapping rods',()=>joints(clone));
  const apart=study.parts.slice(),far=apart.at(-1);
  apart[9]={...far,rod:{...far.rod,line:far.rod.line.map(v=>v.clone().add(V(0,-.7,0)))}};
  no('unthreaded bow',()=>joints(apart));
  const parts=place(study.parts,0),p=catches(doors,0,false);
  // Shift only the pins by one step, not the frame or the outcome.
  const late=catches(doors,begin-3,true);
  eq(supports(late,parts,begin-3,true).contact,true);
  assert.throws(()=>supports(late,parts,begin-2,true),/mistimed release/);
  fail.push('pins one step late');
  const moved=parts[0].p.map(v=>v.clone().add(V(0,-.001,0)));
  const t=study.parts[0];parts[0]={p:moved,k:t.k,faces:t.f.map(({abc})=>({tri:abc.map(i=>moved[i])}))};
  no('pin through link',()=>pinTest(p,parts));
  no('doors 20 mm forward',()=>trial(0,61,false,{...env,doors:doors.map(d=>({...d,aabb:d.aabb.clone().translate(V(0,0,-.02))}))},false));
  no('unprobed surface',()=>floor.clearance(V(0,0,0)));
  const a=links.map(i=>transform(i,1,true));
  a[9].elements[13]-=.001;const q=boxTest(a,env);
  eq(q.floor.hit,[lock]);assert(q.floor.min<-.99);fail.push('1 mm below floor');
  return fail;
}
export async function run(prepared,mode,observe=()=>{},audit=true){
  const {f,exit,study}=prepared,win=mode==='locker';assert(win||mode==='unfixed');
  const ref=await play(f.lib,route(mode)),control=test(ref),rows=[],title=[];
  const env={...prepared,doors:exit.doors};
  let scene,game,start,lenses;
  const vr=await visit(f,ref,c=>{
    if(!['title','dawn'].includes(c.phase))return;
    const age=c.elapsed,e=c.phase==='title'?0:phase(age,win);
    scene??=c.scene;game??=c.game;assert(c.scene===scene&&c.game===game);
    const matrices=installedBoxes(scene,e);
    const pose=hash(matrices.map(a=>a.elements));
    if(c.phase==='title'){
      eq([pose,c.game.screens.text().last],[start,ref.report.line]);
      title.push(age);return;
    }
    start??=pose;env.floor??=contactPlane(scene);
    const cameras=c.cameras.map((a,i)=>{
      eq([a.name,a.viewport.toArray(),a.far],[i?'right':'left',[640*i,0,640,640],140]);
      return {view:a.matrixWorld.toArray(),proj:a.projectionMatrix.toArray().map(Math.fround)};
    });
    lenses??=cameras;eq(cameras,lenses);
    const prior=links.map(k=>transform(k,e,true));
    if(!e)eq(pose,start);
    const check=age===0||age===stop;
    const now=boxTest(matrices,env,check),flat=boxTest(prior,env,check);
    for(const b of [now,flat]){
      eq(b.pairs.hit,['331:336']);
      assert(b.doors.hit.length>0);
    }
    eq(flat.floor.hit,[]);eq(flat.touch,e===1?links:[]);
    const {record:forged,pieces,pins}=trial(e,age,win,env,audit);
    if(win&&age>begin&&age<=stop){
      const old=rows.at(-1).forged;
      assert(forged.ground.every((x,j)=>x<old.ground[j]));
      assert(forged.rear>=old.rear);
    }
    eq(c.state.hide.on,false);
    const fade=round(c.state.veil.dark),message=c.game.screens.text().words;
    const row={age,e,pose,now,flat,forged,fade,message};
    rows.push(row);
    observe({c,row,matrices,prior,pieces,pins,env,lenses});
    eq(hash(installedBoxes(scene,e).map(a=>a.elements)),pose);
  },{stepDoors:true});
  const checked=screen(vr,ref.p);
  eq([vr.body,vr.events,vr.commands,ref.report.win],[control.body,control.rules,control.commands,win]);
  eq(rows.map(r=>r.age),expected);eq(title,[390,450]);
  eq(vr.starts,[19,20].map(seed=>[seed,0,map.start.x,map.start.y]));
  const positions=lenses.map(l=>V().setFromMatrixPosition(M().fromArray(l.view)));
  assert(Math.abs(positions[0].distanceTo(positions[1])-.063)<1e-6);
  const after=hash(installedBoxes(scene,0).map(a=>a.elements));
  eq([game.phase,game.body.state.steps,game.body.state.phase,game.session.seed,game.nights.length,after],
    ['night',15,'free',20,1,start]);
  eq([game.source.name,hash(game.session.state())],['keyboard and mouse',vr.state]);
  for(const row of rows){
    if(!win||row.age<=51)eq(row.forged,rows[0].forged);
    if(row.age>=stop)eq(row.forged,rows.at(-1).forged);
    if(win&&row.age<=begin)eq(row.forged.pose,rows[0].forged.pose);
  }
  const old=stats(rows,'now'),flat=stats(rows,'flat'),last=rows.at(-1).forged;
  eq(old.floor.first,win?141:null);
  eq(old.floor.rest.hit,win?[328,329,330,331,332,333,334,336]:[]);
  if(win){
    eq([old.floor.rest.min,old.floor.lockCornersUnder],[-100.3596,6]);
    eq(flat.doors.rest,['327:slab','328:slab','334:slab','335:slab']);
  }
  eq(last.on,win?links:[]);
  const startPose=rows[0].forged;
  eq(trial(0,0,false,env,false).record,startPose);
  return {mode,win,steps:vr.steps,ticks:vr.rules,frames:vr.frames,starts:vr.starts,sequence:vr.screens,
    report:ref.report.line,title,after,commands:vr.commands,body:vr.body,rules:vr.events,
    restart:vr.second,night2:vr.state,loop:hash(vr),checked:hash(checked),played:hash(control),
    eyes:positions.map(v=>v.toArray().map(round)),lenses:hash(lenses),floor:env.floor.seal,exit:exit.seal,
    poses:rows.length,variants:new Set(rows.map(r=>r.pose)).size,firstWord:rows.find(r=>r.message)?.age,
    clear:rows.find(r=>r.fade===0)?.age,old,flat,trial:{support:study.details,minimumRodOrCase:study.checks.min,
      jointTest:hash(study.checks),start:startPose,last,firstFree:rows.find(r=>!r.forged.pin.contact)?.age??null,
      firstMove:rows.find(r=>r.e>0)?.age??null},
    stamp:hash(rows),audit,negatives:win&&audit?negatives(env):[]};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await prepare(),modes=process.argv.slice(2);
  for(const mode of modes.length?modes:['locker','unfixed']){
    const r=await run(f,mode);
    console.log('Landing',mode,hash(r),JSON.stringify(r));
  }
}
