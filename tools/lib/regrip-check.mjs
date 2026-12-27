// R749. Replay from the title. The only changes between the paired
// runs are the joint and the glove layer, not the controller tape.
// node tools/lib/regrip-check.mjs [joint|left|right|controls|listener]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {prepare} from './caddy-route.mjs';
import {summary} from './caddy-check.mjs';
import {cartSamples,collider} from './caddy-contact.mjs';
import {centre} from './caddy-object.mjs';
import {copy as prior,fallen} from './setdown-copy.mjs';
import {cartSurface} from './setdown-deck.mjs';
import {compare} from './setdown-listen.mjs';
import {paths,play} from './setdown-input.mjs';
import {hash,hz,per,rules,map,nav} from './listener-walk.mjs';
import {handReach} from '../../src/xr/numbers.js';
import {copy} from './regrip-copy.mjs';
import {trial,routes} from './regrip-input.mjs';
import {regrip} from './regrip-joint.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a);
const near=(a,b,tag='')=>assert(Math.abs(a-b)<2e-6,tag+' '+a+' vs '+b);
const mm=n=>+(1000*n).toFixed(3);
const point=o=>[o.x,o.y,o.z];
const hands=['left','right'];
const when=s=>Math.ceil(s/per)*per;
const input=({first,...record})=>record; // exclude just the first integrated position
const landing=r=>r.beats.flatMap(b=>b.sounds.filter(s=>s.thing==='N12'&&s.what==='landed')
  .map(s=>[b.step,s.kind,s.x,s.z]));
const marker=r=>r.beats.flatMap(b=>b.told.filter(t=>t.what==='N12'&&t.type==='thrown').map(()=>b.step));
function noise(r){
  const want=r.landings.map(([s,x,,z])=>[when(s),'clatter',+x.toFixed(2),+z.toFixed(2)]);
  eq(landing(r),want);eq(marker(r),want.map(a=>a[0]));
  eq(r.throws.length,r.landings.length);
  for(const [j,[s]] of r.landings.entries()){
    assert(s>=r.throws[j].step&&s<(r.throws[j+1]?.step??Infinity));
  }
  return want;
}

// Analytic life-cycle tests. A copy returned by seat() cannot change
// the recorded point. Lost tracking, leaving play and different items
// must not inherit a joint. Reversing does not wind up the offset again.
function joint(){
  const e=1e-6,d=regrip(cartSurface(map,fallen,e),e);
  const i=nav.noise.findIndex(x=>x.code==='N12'),night={nmDone:{[i]:0}};
  const m={i,code:'N12',x:15.6,y:1,z:10.55,moved:true},at=point(m);
  const anchor=[15.62,1.2,10.55],saved=anchor.slice(),seen=[];
  const check=(tag,want)=>{eq(d.seat(),want,tag);seen.push([tag,want]);};
  for(const [key,flag] of Object.entries({original:{moved:false},floor:{y:0},fall:{air:true},
    sideways:{restSide:true},other:{code:'N11'},off:{z:11}})){
    d.take({...m,...flag},night);d.grip(anchor);check(key,null);
  }
  for(const y of [.6,1,1+e]){
    d.take({...m},night);d.grip([m.x,y,m.z]);check('low '+y,null);
  }
  d.take(m,night);d.grip(anchor);check('take',at);
  d.seat().fill(0);check('independent',at);
  for(let j=0;j<120;j++)d.grip(anchor);
  check('wait',at);
  const part=anchor.slice();part[1]+=.08;d.grip(part);
  const a=d.seat();assert(a[1]>1.08&&a[1]<part[1]);check('half',a);
  for(let j=0;j<120;j++){d.grip(anchor);d.grip(part);}
  check('repeat',a);
  d.grip(anchor);near(d.seat()[1],a[1]-.08);check('reverse',d.seat());
  const up=anchor.slice();up[1]+=.45;
  d.grip(up);check('handoff',up);d.grip(anchor);check('spent',anchor);
  d.grip([m.x,.4,m.z]);check('deck',at);
  d.grip(null);check('tracking',null);d.grip(up);check('return',null);
  d.take(m,night);d.grip(anchor);d.clear();check('clear',null);
  d.take(m,night);d.grip(anchor);d.take({...m,code:'N11'},night);check('switch',null);
  d.take(m,night);d.grip(anchor);d.grip(part);
  const p={i,x:a[0],y:a[1],z:a[2],vx:1,vy:.3,vz:.1},savedP={...p};
  d.letGo(m,night,p);eq(p,savedP);check('release',null);
  eq(anchor,saved);
  console.log('Joint',seen.length,hash(seen));
}

// Logs every simulation step, not only the displayed poses. A different
// hand, head, stick, grip edge, player position or throw sample fails.
function track(){
  const rows=[];
  return {rows,each({b,o,body,i}){
    if(o.air)eq([body.takeable(),b.offer,b.holding],[-1,-1,-1]);
    if(b.steps>=1072&&b.holding<0&&!o.air)eq([b.offer,body.takeable()],[i,i]);
    rows.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.holding,b.torch,b.hand,b.held]);
  }};
}
// Second contact, clatter and previous contact. The earlier launch
// height changed on a short or reversed lift; never pin those landings
// to the old step by changing gravity, hand velocity or the rule clock.
const ends={brief:[1101,1110,1112],short:[1183,1185,1189],rise:[1195,1200,1195],
  quick:[1195,1200,1195],reverse:[1212,1215,1216],swing:[1161,1170,1161]};
export async function check(pool,old,g,hand,key){
  const tag=hand+' '+key,{rows,marks}=trial(key),tape=hash(rows),take=marks.again.step;
  const initial=track(),current=track(),priorPose=new Map(),poses=new Map(),modes=[],overlap=cartSamples();
  const a=await old.run(pool,rows,{hand,mount:old.mount,each:initial.each,observe(q){
    if(q.b.steps>=1071)priorPose.set(q.b.steps,{p:q.trial.mesh.position.clone(),raw:q.state.hand.slice()});
  }});
  let faces,prev,peak=0,physical=0,drift=0,step=0,held=0,free=0,air=0;
  const r=await g.run(pool,rows,{hand,mount:g.mount,each:current.each,observe(q){
    const {b,state,hands,trial:t,o,i,body}=q,s=b.steps;
    if(s<1071)return;
    const glove=pool.hands.left,model=t.mesh,grip=glove.group.parent,inHand=b.holding===i;
    eq([model.visible,grip.visible,grip.scale.x,o.broken],[true,true,hand==='left'?1:-1,false],tag);
    eq(t.state.raw,state.hand);eq(state.hand,priorPose.get(s).raw);
    const raw=V(...state.hand),distance=Math.hypot(raw.x-o.x,raw.z-o.z);
    const span=handReach(o.take,rules.hand.use);eq(span,.35);
    const offer=!inHand&&!o.air&&body.takeable()===i&&distance<=span;
    eq([hands.offered(),state.offer,state.canTake],[offer?i:-1,offer?i:-1,offer],tag+' offer '+s);
    faces??=collider(model);
    const gap=faces.support(q);
    assert(gap.floor>=-1e-6&&gap.cart>=-1e-6,tag+' cart '+s);
    eq(gap.inside,0);
    eq(faces.glove(glove.mesh,model.matrixWorld.clone().invert()),{hits:0,parts:{}},tag+' glove '+s);
    overlap.observe(q);
    const p=model.position.clone(),palm=glove.group.getWorldPosition(V());
    const handle=V(0,centre,0).applyQuaternion(model.quaternion).add(p);
    const error=Math.hypot(o.x-p.x,o.y-gap.floor,o.z-p.z);
    assert(error<2e-6,tag+' physical '+s+' '+error);physical=Math.max(physical,error);
    if(inHand)held++;else free++;
    if(o.air)air++;
    if(s>=take&&inHand){
      eq(body.seat(),point(o));near(p.distanceTo(V(...body.seat())),0,tag);
    }else eq(body.seat(),null);
    if(t.state.guide?.joined){
      const local=palm.clone().sub(handle).applyQuaternion(grip.getWorldQuaternion(new T.Quaternion()).invert());
      near(local.distanceTo(V(-.029*grip.scale.x,0,.022)),0,tag+' palm '+s);
      near(glove.state.rest,.64);
    }
    const offset=palm.distanceTo(raw);drift=Math.max(drift,offset);
    if(prev){
      eq(s,prev.s+1);
      const d=palm.distanceTo(prev.palm);
      if(d>peak){peak=d;step=s;}
    }
    const mode=t.state.mode;
    if(modes.at(-1)?.[1]!==mode)modes.push([s,mode]);
    const pose={s,p,palm,raw,mode,offer,inHand,air:o.air,curl:glove.state.rest,y:o.y,distance,offset};
    poses.set(s,pose);prev=pose;
  }});
  eq([overlap.item,overlap.glove],[[],[]],tag);
  eq([r.inputs,r.steps,r.frames,r.result,hash(rows)],[a.inputs,a.steps,a.frames,null,tape],tag);
  eq(hash(current.rows),hash(initial.rows),tag+' movement');
  eq(r.grabs,[994,take]);eq(r.grabs,a.grabs);eq(r.throws.map(input),a.throws.map(input),tag+' anchors');
  eq(r.throws[0],a.throws[0]);eq(r.landings[0],a.landings[0]);
  eq([r.throws[0].step,r.landings[0][0],r.landings[0][2]],[1072,1083,1]);
  const events=noise(r),priorEvents=noise(a);eq(events[0],[1095,'clatter',15.6,10.59]);
  const get=s=>{assert(poses.has(s),tag+' '+s);return poses.get(s);};
  eq([get(1082).air,get(1082).offer,get(1083).air,get(1083).inHand],[true,false,false,false]);
  eq(get(1083).offer,key!=='range');
  if(key==='range'){
    near(get(1086).distance,.351);eq([get(1086).offer,get(1092).offer,get(1093).offer],[false,false,true]);
    assert(get(1122).curl>.9);
  }else if(key!=='before'){
    for(let s=1083;s<=1090;s++){
      const t=get(s);eq([t.offer,t.inHand,t.mode],[true,false,'on deck']);assert(t.curl>.9);
    }
    eq([get(1091).curl,get(1091).mode],[0,'reaching']);
  }
  const join=key==='quick'?1099:key==='before'?1092:take;
  eq(get(join).mode,'carrying');
  eq([get(take-1).offer,get(take).inHand],[true,true]);
  const jump=map=>map.get(take).p.distanceTo(map.get(take-1).p);
  near(jump(priorPose),.204142,tag);near(jump(poses),0,tag);
  const home=get(1083).p;
  for(let s=1083;s<=Math.min(1120,marks.second?.step??Infinity);s++){
    near(get(s).p.distanceTo(home),0,tag+' before lift '+s);
  }
  if(marks.peak){
    assert(get(1121).raw.y>get(1120).raw.y&&get(1121).y>get(1120).y);
    for(let s=1121;s<=marks.peak.step;s++)assert(get(s).y>get(s-1).y,tag+' lift '+s);
    if(key==='rise'||key==='quick')near(get(1162).y,get(1162).raw.y-centre);
    if(key==='reverse')assert(get(1204).y>1&&get(1204).y<get(1162).y);
  }
  if(ends[key]){
    const s=marks.second.step,l=r.landings[1][0];
    eq([r.throws[1].step,l,events[1][0],a.landings[1][0]],[s,...ends[key]]);
    eq([get(l).y,get(l).offer,get(l).inHand],[1,true,false]);
    if(key==='swing')near(r.throws[1].speed,Math.hypot(.72,.816132167,.18));
    else eq(r.throws[1].speed,0);
    if(key==='brief')near(get(s).p.distanceTo(get(s-1).p),0);
    else if(key!=='swing')near(get(s-1).y-get(s).y,rules.hand.gravity/(hz*hz));
    near(get(marks.end.step).offset,0,tag+' glove returned');
  }else eq(r.throws.length,1);
  const out={tape,raw:hash(current.rows),old:hash(summary(a)),run:summary(r),priorEvents,events,modes,
    oldJump:mm(jump(priorPose)),newJump:mm(jump(poses)),take,join,held,free,air,physical,peak:mm(peak),step,
    drift:mm(drift),base:mm(get(take).y),height:marks.peak?mm(get(marks.peak.step).y):null};
  console.log('Grip',hand,key,hash(out),JSON.stringify(out));
  return out;
}

// Reuse every older tape other than "early", which is precisely "wait"
// above. Check the final glove and item as well as the rule-facing log.
async function controls(pool,old,g){
  const results={};
  for(const hand of hands)for(const k of paths){
    if(k==='early'){eq(play(k).rows,trial('wait').rows);continue;}
    const tag=hand+' '+k,{rows}=play(k),tape=hash(rows);
    async function collect(game){
      const visual=[];
      const r=await game.run(pool,rows,{hand,mount:game.mount,observe:q=>{
        const glove=pool.hands.left;
        visual.push([q.b.steps,q.trial.mesh.matrixWorld.toArray(),glove.group.matrixWorld.toArray(),{...glove.state}]);
      }});
      eq(tape,hash(rows));noise(r);
      return {r,draws:hash(visual)};
    }
    const a=await collect(old),b=await collect(g);
    eq(hash(a.r),hash(b.r),tag+' run');eq(a.draws,b.draws,tag+' visual');
    const {r}=b;
    if(['upright','fallen','sprint','dash'].includes(k)){
      const rush=k==='sprint'||k==='dash',beat=r.beats.find(b=>b.step===3420);
      eq([r.throws[0].step,r.landings[0][0],r.landings[0][2],beat.mode,beat.last],
        [3369,3410,0,'hunt',2219]);
      if(rush)eq([r.result.caughtBy,r.result.endT],['listener',58]);
      else eq([r.grabs,r.result],[[3160,4682],null]);
    }
    const line={run:hash(summary(r)),draws:b.draws,steps:r.steps,frames:r.frames};
    results[tag]=line;
    console.log('Control',hand,k,JSON.stringify(line));
  }
  eq(Object.keys(results).length,46);
  console.log('Controls',Object.keys(results).length,hash(results));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert(args.length<=1);
  eq([hz,per],[60,15]);
  if(!args.length||args[0]==='joint')joint();
  if(args[0]!=='joint'){
    const pool=await prepare(),old=await prior(),g=await copy();
    console.log('Probe',hash(g.identity),JSON.stringify(g.identity));
    for(const name of args.length?args:[...hands,'controls','listener']){
      if(name==='listener'){
        const logs=await compare(pool,g);
        eq(hash(logs),'3ef9bf3d37c512343f779395eb6ea61a62506e6369960015e8c6827b20726c5f');
      }else if(name==='controls')await controls(pool,old,g);
      else{
        assert(hands.includes(name));
        const out={};
        for(const key of routes)out[key]=await check(pool,old,g,name,key);
        const sum=k=>Object.values(out).reduce((n,x)=>n+(x[k]??x.run[k]),0);
        console.log('Verified',name,hash(out),JSON.stringify(Object.fromEntries(
          ['steps','frames','held','free','air','updates'].map(k=>[k,sum(k)]))));
      }
    }
  }
}
