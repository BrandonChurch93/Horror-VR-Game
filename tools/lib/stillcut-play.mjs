// R735. Compare two complete XR sessions, not two saved catch states.
// node tools/lib/stillcut-play.mjs heights inFlight timing motion controls
// No browser, colour sampling, synthetic camera aim or in-game changes.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Quaternion} from 'three';
import {hash,hz,per} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {modules} from './regrip-room.mjs';
import {candidate,observing,original,staffGate} from './stillcut-source.mjs';
import {route,play,lines,instant,early,latest} from './stillcut-route.mjs';

const eq=assert.deepStrictEqual,mm=x=>+(x*1000).toFixed(6),rad=Math.PI/180;
const near=(a,b,t=1e-6)=>assert(Number.isFinite(a)&&Math.abs(a-b)<t,a+' != '+b);
const long=XR.dark.cut*hz,short=XR.dark.time*hz;
eq([long,short,hz,per],[18,6,60,15]);
const set={
  ...lines,motion:['look','stick','skip','rise'].map(p=>[instant,'level','pull',null,p]),
  // A later sampled display may hide the final move even in mid-entry.
  gaps:[[early,'lean','pull',null,'skip'],[latest,'seatHigh','pull',null,'skip']]
};
const options=line=>[line.slice(0,4),line[4]??'ahead'];

// Rebuild the view independently from the raw controller packet. Compare
// all sixteen elements of each submitted world matrix. The input and eye
// translations are single precision, unlike three.js' world matrices.
function eyes({row,cameras,state:s}){
  const {x,y,z,yaw}=s.rig;
  const rig=new Matrix4().makeRotationY(yaw*rad).setPosition(x,y,z);
  const local=new Matrix4().compose(new Vector3(...row.head.slice(0,3).map(Math.fround)),
    new Quaternion(...row.head.slice(3)).normalize(),new Vector3(1,1,1));
  const viewer=rig.multiply(local);
  eq(cameras.map(c=>c.name),['left','right']);
  return cameras.map((c,i)=>{
    const offset=new Matrix4().makeTranslation(Math.fround((i-.5)*.063),0,0);
    const expected=viewer.clone().multiply(offset).elements;
    const actual=c.matrixWorld.toArray();
    actual.forEach((value,j)=>near(value,expected[j],2e-6));
    return [actual,c.projectionMatrix.toArray(),c.viewport.toArray()];
  });
}

function observe(isTrial,pose,entering,take){
  let prev,material;
  const displays=[],cover=[],contact=[],entries=[],turns=[],exits=[],adjustments=[];
  function watch(ctx){
    const {index,age,scene,state:s,game,serial,torch,row}=ctx;
    const {veil,...rest}=s,{edge,dark,cut}=veil,t=s.game.steps;
    const target=entering&&s.phase==='caught'&&serial===1;
    eq(index,displays.length);
    material??=scene.getObjectByName('xr dark');
    eq([material.visible,material.material.opacity,material.material.color.getHex()],[dark>.001,dark,0]);
    assert(Number.isFinite(dark)&&dark>=0&&dark<=1&&dark>=s.body.dark&&dark>=cut);
    if(age!==null)eq(dark,Math.max(cut,s.body.dark,Number(game.caught().black)));
    // No rounding before the comparison. Include the tracked hands,
    // words, tablet, edge fade, torch, and every creature joint and mesh.
    const figures=game.creatures.rigs.map(r=>{
      const a=[];r.root.traverse(o=>a.push([o.name,o.visible,o.matrixWorld.elements]));return a;
    });
    displays.push(hash([rest,edge,row,eyes(ctx),torch,figures]));
    cover.push({age,dark,cut,target});
    const {x,y,z,yaw}=s.rig;
    if(prev&&serial===1&&s.game.hidden===5){
      const d=Math.hypot(x-prev.x,z-prev.z),dy=y-prev.y,spin=yaw-prev.yaw;
      const lift=s.body.lift-prev.lift;
      if(lift||dy)adjustments.push([t,age,mm(lift),mm(dy),dark]);
      if(s.game.phase==='entering'&&s.phase==='night'){
        entries.push(t);eq(dark,1);
      }
      if(s.game.phase==='exiting'&&s.phase==='night')exits.push(t);
      if(prev.phase==='entering'&&s.game.phase==='hidden')turns.push([t,spin,prev.dark,dark]);
      if(target){
        eq([s.catch.who,s.game.phase,s.hide.on],[1,'entering',false]);
        // A moving head is not a moving rig. A voluntary stick turn
        // has a one-step display delay and is compared separately.
        if(pose!=='stick')near(spin,0);
        if(isTrial&&(d>1e-9||Math.abs(dy)>1e-9))eq(dark,1);
        if(age===0)eq(t,prev.t+1);
        else eq([t,age],[prev.t,prev.age+row.n]);
        if(age<=86&&pose!=='skip')eq(row.n,1);
        if(isTrial&&age<=86){
          const pause=pose==='skip'?6:2;
          near(cut,Math.max(0,1-Math.max(0,age-pause)/short),1e-10);
        }
        if(age>=85)eq(dark,1);
        contact.push({age,cut,dark,body:s.body.dark,dxz:mm(d),dy:mm(dy),
          yaw,look:s.head.yaw,eye:s.head.y,black:game.caught().black});
        take?.(ctx);
      }
    }
    prev={t,age,phase:s.game.phase,x,y,z,yaw,dark,lift:s.body.lift};
  }
  return {watch,displays,cover,contact,entries,turns,exits,adjustments};
}

function proof(a,b,k,profile,pose){
  const stock=a.contact,trial=b.contact;
  const at=(list,i)=>list.find(x=>x.age===i);
  const first=list=>list.find(r=>r.dark===0).age;
  const move=pose==='skip'?5:1,settle=pose==='skip'?6:2;
  const ready=pose==='skip'?12:8;
  const seated=['seatLow','seatHigh'].includes(profile);
  const hit=at(trial,0),last=at(trial,move),stop=at(trial,settle);
  const fresh=k>=instant;
  eq(stop.dxz,0);
  near(last.dxz,12.50857,.0001);
  if(!fresh)near(hit.dxz,last.dxz,.0001);
  eq([hit.dark,last.dark,stop.dark],[1,1,1]);
  eq(trial.filter(v=>v.dxz!==0).map(v=>v.age),fresh?[move]:[0,move]);
  eq(trial.filter(v=>Math.abs(v.dy)>.001).map(v=>v.age),
    fresh&&['lower','higher','lean'].includes(profile)?[0]:[]);
  eq(trial.filter(v=>v.black).map(v=>v.age),[85,86,145,179]);
  eq([first(trial),at(trial,84).dark],[ready,0]);
  if(pose!=='rise')eq(first(stock),fresh?18:17);
  for(const r of stock)near(r.cut,Math.max(0,((fresh?18:17)-r.age)/long),1e-10);
  if(pose==='look'){
    for(const [n,y] of [[12,24],[24,0],[36,-24],[48,0]])near(at(trial,n).look,y,1e-4);
  }else if(pose==='stick'){
    near(at(trial,36).yaw-hit.yaw,-37.2);
    near(at(trial,36).look,-37.2);
  }else if(pose==='rise'){
    eq([at(trial,26).body,at(trial,26).dark,at(trial,48).dark],[1,1,0]);
    near(at(trial,26).eye-hit.eye,.42);
    for(const v of trial.filter(v=>v.age>=ready&&v.age<85))eq(v.dark,v.body);
  }
  const changed=a.adjustments.find(v=>v[0]===Math.ceil(k/per)*per+1);
  assert(changed);eq(changed[4],1);
  if(seated){assert(changed[2]>0);eq(changed[3],0);}
  return {lift:changed,motion:trial.filter(x=>x.dxz||Math.abs(x.dy)>.001).map(x=>[x.age,x.dxz,x.dy]),
    exposed:stock.filter(v=>v.dark<1&&v.dxz).map(v=>[v.age,v.dxz,v.dark]),
    clear:[first(stock),first(trial)],age8:at(stock,8)?.dark??null,
    roof:trial.filter(v=>v.body===1).map(v=>v.age),final:trial.find(v=>v.black).age,
    stock:hash(stock),trial:hash(trial)};
}

export async function pair(lib,clone,line,refs=new Map(),take){
  const [spec,pose]=options(line),[k,profile]=spec;
  const job=await route(lib,spec,refs),target=job.ref.result==='entering';
  const loop=await observing(pose);
  const a=observe(false,pose,target);
  const b=observe(true,pose,target,take?ctx=>take(ctx,a.cover[ctx.index]):null);
  const stock=await play(lib,job,a.watch,loop),test=await play(clone,job,b.watch,loop);
  const removeMask=({log,catch:trace,key,...other})=>other;
  const v=stock.verdict;
  eq([stock.info,stock.gripped,removeMask(v)],[test.info,test.gripped,removeMask(test.verdict)]);
  eq(a.displays.length,v.frames);eq(b.displays.length,v.frames);
  const changes=[];
  for(const [i,x] of a.cover.entries()){
    eq(a.displays[i],b.displays[i],'non-fade state at display '+i);
    const y=b.cover[i];
    if(x.dark===y.dark&&x.cut===y.cut)continue;
    assert(x.target&&y.target&&x.age===y.age&&x.age>=0&&x.age<long);
    changes.push(x.age);
  }
  const check=target?proof(a,b,k,profile,pose):null;
  if(!target){
    eq(stock,test);eq(a.cover,b.cover);eq(a.contact,[]);
    if(job.keep){
      assert(a.entries.length&&a.turns.length&&a.exits.length);
      near(Math.abs(a.turns[0][1]),180);eq(a.turns[0][2],1);
    }
  }else assert(changes.length>0);
  return {line,what:v.outcome,report:v.report,commands:v.commands,body:v.body,rules:v.rules,
    next:v.night2,after:v.snapshot,displays:v.frames,all:hash(a.displays),
    stock:hash(v),trial:hash(test.verdict),before:hash(a.cover),afterMask:hash(b.cover),
    entry:a.entries.length,turn:a.turns,exit:a.exits.length,changes,check};
}

// Competing cuts are rare on this tape. Also exercise them directly
// without generating a player or feeding a test signal into the game.
export function concurrent(){
  const runs=[];
  for(const kind of ['cut','otherEntry','sat','otherLift','again','plain']){
    const lock=staffGate(),steps=[];
    for(let age=0;age<=26;age++){
      const at=age===5,other=at&&['otherEntry','otherLift'].includes(kind);
      if(at&&kind==='cut')lock.cut();
      const got=lock.place(.81,!other,!other&&kind!=='plain',other,at&&['again','otherLift'].includes(kind),
        at&&kind==='sat',age,1/hz,XR.dark);
      if(kind==='plain'||other)eq(got,.81);
      else if(at&&['sat','again'].includes(kind))eq(got,1);
      else if(age>=6){
        const remaining=kind==='again'?0:1-(age-(kind==='cut'?4:5))/long;
        const restarted=1-Math.max(0,age-(kind==='cut'?6:7))/short;
        near(got,Math.max(0,remaining,restarted));
      }
      steps.push(got);
    }
    eq(steps.at(-1),kind==='plain'?.81:0);runs.push([kind,steps]);
  }
  return hash(runs);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const names=process.argv.slice(2);if(!names.length)names.push(...Object.keys(set));
  const lib=await modules(),clone=await candidate(lib),refs=new Map();
  console.log('Compare',original,clone.sha,concurrent());
  for(const name of names){
    assert(Object.hasOwn(set,name));
    const results=[];
    for(const line of set[name]){
      const r=await pair(lib,clone.lib,line,refs);
      results.push(r);
      console.log('Pair',JSON.stringify(r));
    }
    console.log('Set',name,results.length,hash(results));
  }
}
