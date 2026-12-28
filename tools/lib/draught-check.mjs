// R787. Send physical head and controller rows through the real game.
// The sensor, hearing decision and first pose in cover are different
// events. In particular, the sprint can start the hunt before the dryer.
// node tools/lib/draught-check.mjs sneak|walk|run|short
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hz,per,sim,rules,hash} from './listener-walk.mjs';
import {prepare,run,swap} from './tins-route.mjs';
import {seed} from './swivel-input.mjs';
import {stall,grip} from './bin-route.mjs';
import {mm,near} from './stile-contact.mjs';
import {unit,index,escape,tests,paces} from './draught-route.mjs';

const eq=assert.deepStrictEqual;
const v=(...a)=>new T.Vector3(...a),tally=(r,type,field='told',key='type')=>
  r.beats.flatMap(b=>b[field].filter(a=>a[key]===type).map(a=>[b.step,a]));
const sounds=(r,what)=>tally(r,what,'sounds','what');
const beat=(r,k)=>{const b=r.beats[k/per];eq(b.step,k);return b;};
eq([seed,stall.entry,sim.hides[22].noisy,rules.listener.hearRun],[19,'quiet',false,20]);

// Match the two open-backed iron boxes in pipeline/blender/rooms/rest.py,
// not a separate prop, an empty trigger or the grey-box floor slab.
export function fixture(pool){
  const metal=pool.room.group.getObjectByName('rest_metal');
  metal.updateWorldMatrix(true,false);
  const g=metal.geometry,points=g.attributes.position;
  eq([g.index.count,points.count],[738,492]);
  const vertices=[];
  const bounds=[[39690,1100,36070,39850,1360,36330],[39730,1050,36150,39810,1100,36250]];
  for(const [j,box] of bounds.entries()){
    const seen=new Set(),faces=new Set(),start=564+30*j;
    for(let i=start;i<start+30;i+=3){
      const a=[0,1,2].map(k=>v().fromBufferAttribute(points,g.index.getX(i+k)).applyMatrix4(metal.matrixWorld)
        .toArray().map(x=>Math.round(1000*x)));
      for(const pt of a){
        assert(pt.every((x,d)=>x===box[d]||x===box[d+3]));
        seen.add(pt.join('/'));
      }
      const axes=[0,1,2].filter(k=>a.every(p=>p[k]===a[0][k]));eq(axes.length,1);
      const d=axes[0];faces.add(d+(a[0][d]===box[d]?0:3));vertices.push(a);
    }
    eq([seen.size,faces.size,faces.has(j?4:3)],[8,5,false]);
  }
  return {bounds,triangles:vertices.length,vertices:hash(vertices),matrix:metal.matrixWorld.toArray(),assets:hash(pool.assets)};
}

function hearing(r,p){
  const fire=p.sound,fast=p.pace==='run',front=fast?3165:fire;
  const hunt=front??(p.back==='run'?3195:null);
  const bump=fire?[[fire,{type:'bump',what:unit.code}]]:[];
  eq(tally(r,'bump'),bump);
  eq(sounds(r,'knocked'),fire?[[fire,{what:'knocked',thing:unit.code,kind:unit.kind,
    name:unit.name,x:unit.x,z:unit.y}]]:[]);
  eq(tally(r,'hunt'),hunt?[[hunt,{type:'hunt',who:'listener'}]]:[]);
  eq(sounds(r,'hunt starts').map(([k,a])=>[k,a.who]),hunt?[[hunt,'listener']]:[]);
  const a=beat(r,3150);
  eq([a.mode,a.awake,a.mask,a.pa],['patrol',true,false,false]);assert(a.heard<0);
  const first=hunt===null?null:beat(r,hunt),dryer=first&&fire===hunt;
  if(first){
    eq([first.mode,first.heard,first.player,first.mask,first.pa],['hunt',hunt/hz,true,false,false]);
    eq(first.last,dryer?unit.node:first.guardNode);
    if(!dryer)eq(first.pace,'run');
  }else assert(r.beats.filter(b=>b.awake).every(b=>b.mode==='patrol'&&b.heard<0));
  let distance=null;
  if(fire){
    const b=beat(r,fire),before=beat(r,fire-per);
    distance=sim.dist(before.node,unit.node);
    assert(distance<=rules.noise[unit.reach]);
    eq([b.last,b.heard,b.player,b.mode,b.mask,b.pa],[unit.node,fire/hz,true,'hunt',false,false]);
    eq(b.guard.map(mm),[mm(unit.x)-p.range,mm(unit.y)]);
    assert(b.last!==b.guardNode);
  }
  return {bump:fire,distance,hunt,first:!first?null:dryer?'dryer':front?'approach':'return',
    target:first?.last??null,redirect:!!fire&&hunt<fire};
}

// An entry uses the hiding node as soon as the request is accepted.
// Outside, the guard's actual coordinates count. Record the animated
// body and the creature's interpolated anchor separately; neither
// represents the coordinates used in the catch calculation.
function measure(session,b){
  const {t,P,C}=session.night,c=C[2],view=session.creature(2,0);
  const direct=Math.hypot(c.px-P.px,c.py-P.py);
  near(c.eP,direct);assert(c.dP>=direct);
  const entering=P.entering>0;
  if(entering)eq(P.node,stall.node);
  const age=t-c.heardAt,active=['hunt','search','goto','chase','open'].includes(c.mode);
  const recent=active&&age<=rules.listener.memory,reach=rules.listener.touch;
  const touching=entering?c.dP<=reach:direct<=reach&&c.dP<=reach+1.2;
  if(P.hidden<0)eq(session.over,recent&&touching);
  return {step:b.steps-1,mode:c.mode,age:c.heardAt<0?null:age,entering,recent,
    direct:mm(direct),range:mm(c.dP),rule:[P.px,P.py].map(mm),body:[b.x,b.z].map(mm),
    listener:[c.px,c.py].map(mm),anchor:[view.x,view.z].map(mm),
    shown:mm(Math.hypot(b.x-view.x,b.z-view.z))};
}

function escapeResult(r,p,ear,arm,distances){
  const {marks:m,pull,back}=p;
  const loss=ear.hunt===null||pull===199?null:ear.first==='return'?3330:back==='run'&&ear.hunt===3165?3300:3315;
  const got=m.pull<(loss??m.end),use=got&&pull>=200;
  const enter=use?Math.ceil(m.pull/per)*per:null,hide=use&&!loss?enter+5*per:null;
  eq(r.uses,use?[m.pull]:[]);
  eq([r.grabs,r.throws,r.holding,r.landings],[[],[],-1,[]]);
  // The hand can continue past the physical stop. The handle cannot.
  eq(arm,got?[[m.grab,0,0],[m.pull-1,199,0],[m.pull,Math.min(200,pull),Number(use)]]:[]);
  eq(r.changes,[...(enter?[[enter+1,'entering']]:[]),...(hide?[[hide+1,'hidden']]:[])]);
  eq(tally(r,'hide').map(([k,a])=>[k,a.hide]),hide?[[hide,stall.code]]:[]);
  eq(sounds(r,'in hiding').map(([k,a])=>[k,a.spot,a.noisy]),hide?[[hide,stall.code,false]]:[]);
  eq(tally(r,'caught'),loss?[[loss,{type:'caught',who:'listener'}]]:[]);
  eq(r.steps,loss?loss+1:m.end);
  if(loss){
    eq([r.result.caughtBy,r.result.endT,r.result.bumps],['listener',loss/hz,Number(!!ear.bump)]);
    const b=beat(r,loss);eq([b.entry>0,b.hidden],[!!enter,-1]);
    const now=distances.at(-1);
    eq([now.step,now.recent,now.entering,now.range],[loss,true,!!enter,mm(b.range)]);
    assert(b.t-b.heard<=rules.listener.memory);
    if(enter)assert(b.range<=rules.listener.touch);
    else assert(now.direct<=mm(rules.listener.touch)&&b.range<=rules.listener.touch+1.2);
  }else eq(r.result,null);
  if(pull===199&&ear.bump){
    const pass=distances.find(d=>d.step===3960);
    eq([pass.mode,pass.direct,pass.recent,pass.entering],['patrol',348.883,false,false]);
    assert(pass.age>rules.listener.memory);
  }
  if(hide){
    eq(beat(r,hide).hidden,22);assert(r.beats.filter(b=>b.step>=hide).every(b=>b.hidden===22));
  }
  return {use:use?m.pull:null,enter,hide,catch:loss,last:r.beats.at(-1).step};
}

export async function replay(pool,hand,job,observe,mount){
  const p=escape(hand,job),{rows,marks:m}=p,track=[],arm=[],crossings=[],distances=[];
  let contact=null,first=null,cool=null,seen=0;
  const r=await run(pool,rows,{hand,seed,mount,roomThings:true,second:{after:0,code:stall.code},
    each(q){
      const {b,body,session}=q,{steps:k,x,z,yaw,pace}=b,n=session.night,o=body.makers[index];
      if(k===1)eq([o.knock,o.canThrow,o.kind,n.hideOpen[22]],[rules.hand.auto,false,'auto',1]);
      const hot=n.nmDone[index];
      eq(hot,p.sound&&k>p.sound?p.sound/hz+6:0);eq(n.nmDone[32],0);
      if(hot)cool??=[k,hot];
      if(k%per===1&&k>3150)distances.push(measure(session,b));
      if(k<=m.start||k>m.stop)return;
      const [step,x0,z0,a,speed]=p.path[track.length];
      eq([k,pace,b.phase],[step,speed,'free']);near(x,x0);near(z,z0);near(yaw,a);
      const d=Math.hypot(o.x-x,o.z-z);
      if(d<=o.knock){
        contact??=k;if(pace==='walk'||pace==='run')first??=k;
      }
      if(k===m.edge)eq([mm(d),pace],[p.range,p.pace]);
      if(k===m.start+3*hz||k===m.start+11*hz)crossings.push([mm(x),mm(z)]);
      track.push([k,x,z,yaw,pace]);
    },observe(q){
      const {b,things,way}=q,k=b.steps;
      if(!k&&mount)q.trial.connect(q.session);
      eq([things.as(index),things.drawn(index)],['room','standing']);seen++;
      if([m.grab,m.pull-1,m.pull].includes(k)){
        const {cur:c,pulses}=way.state();
        eq([c.code,c.mode,c.open,c.given,c.held,c.way,c.rest,c.need],[stall.code,'in',true,true,true,[0,0,-1],grip,.2]);
        const handTravel=k===m.pull?p.pull:k===m.grab?0:199;
        eq(b.hand.map(mm),[36705,1015,38407-handTravel]);
        eq(mm(c.d),Math.min(handTravel,mm(c.need)));
        arm.push([k,mm(c.d),pulses]);
      }
      observe?.(q,p);
    }});
  eq(crossings,[[26000,37400],[34000,37400]]);
  eq([m.leave,m.pull],[3181,{sneak:3386,walk:3298,run:3270}[p.back]]);
  eq([first,contact,cool,seen],[p.first,p.range===899?m.edge:null,p.sound?[p.sound+1,p.sound/hz+6]:null,r.frames]);
  eq(track.length,Math.min(m.stop,r.steps)-m.start);
  eq(r.inputs,hash(hand==='left'?rows:rows.map(swap)));
  const ear=hearing(r,p),outcome=escapeResult(r,p,ear,arm,distances);
  return {hand,job,first,contact,cool,arm,ear,outcome,steps:r.steps,frames:r.frames,
    distances:hash(distances),comparison:distances.filter(d=>[3285,3300,3315,3960].includes(d.step)),
    inputs:r.inputs,body:r.body,display:r.display,planned:hash(p.path),walk:hash(track),
    rules:r.rules,final:r.final,all:hash(r)};
}
export const both=()=>prepare('N29',true,{rest:true});
export async function check(group,test){
  assert([...paces,'short'].includes(group));
  const pool=await both(),metal=fixture(pool),pairs=[],jobs=group==='short'?
    tests.filter(([p])=>p==='walk').map(a=>[...a,'walk',0,199]):
    tests.filter(([p])=>p===group).flatMap(a=>paces.map(b=>[...a,b]));
  const trial=test?.(pool,metal);
  for(const job of jobs){
    const play=hand=>replay(pool,hand,job,trial?.observe,trial?.mount);
    const a=await play('left'),b=await play('right');
    for(const k of ['job','first','contact','cool','arm','ear','outcome','steps','frames','planned','walk','rules','distances','comparison'])eq(a[k],b[k]);
    assert(a.inputs!==b.inputs);eq(fixture(pool),metal);
    pairs.push([a,b]);
    console.log('Escape',job.join('/'),hash([a,b]),JSON.stringify([a.ear,a.outcome,a.arm]));
    if(job.slice(0,4).join('/')==='walk/3166/899/walk')
      console.log('Position',job[5]??200,JSON.stringify(a.comparison));
  }
  const rows=pairs.flat(),sum=f=>rows.reduce((n,r)=>n+Number(f(r)),0);
  const result={group,metal,pairs:pairs.length,nights:rows.length,steps:sum(r=>r.steps),frames:sum(r=>r.frames),
    activations:sum(r=>!!r.ear.bump),redirects:sum(r=>r.ear.redirect),
    starts:Object.fromEntries(['dryer','approach','return'].map(s=>[s,sum(r=>r.ear.first===s)])),
    entries:sum(r=>!!r.outcome.enter),hidden:sum(r=>!!r.outcome.hide),caught:sum(r=>!!r.outcome.catch),
    before:sum(r=>!r.outcome.enter&&!!r.outcome.catch),
    inputs:hash(rows.map(r=>r.inputs)),outcomes:hash(rows.map(r=>[r.ear,r.outcome,r.rules])),results:hash(rows)};
  console.log('Draught',hash(result),JSON.stringify(result));return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,3);await check(process.argv[2]);
}
