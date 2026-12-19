// Compare every catch step on the nine original controls. This checks
// the model and the reset path, not nine filmed performances.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inspectBuild,reaching} from './comfort-release.mjs';
import {cast,C,hz,seeds,keySteps,reference,map,rules} from './catch-routes.mjs';
import {motionOf,progress} from './catch-poses.mjs';
import {digest} from './locker-night.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {identify,measure,range} from './lamp-jaw-shape.mjs';
import {hit} from './lamp-jaw-route.mjs';

const eq=assert.deepEqual;
function stats(ms){
  return {n:ms.length,shapes:new Set(ms.map(m=>m.shape)).size,
    opening:range(ms.map(m=>m.opening??0)),
    tilt:range(ms.map(m=>m.tilt)),front:range(ms.map(m=>m.front)),
    upright:range(ms.map(m=>m.upright)),signature:digest(ms)};
}
function restart(make,model){
  const c=make(map,rules),r=c.rigs[1],after=[];
  const at=cast.map((_,i)=>({awake:i===1,mode:'patrol',lit:false,x:0,z:0,vx:0,vz:0}));
  const pose=()=>{
    const out=[];r.root.traverse(o=>out.push([...o.position,...o.quaternion,...o.scale]));
    model.at(out);
    const m=measure(model);
    const head=model.r.root.worldToLocal(model.r.head.getWorldPosition(model.r.head.position.clone()));
    // Keep the two turns that a lunge sets but a normal patrol step
    // does not write. Compare local rotations on the live model, not
    // an Euler decomposition of its rounded world matrices.
    const turns=[r.n2.rotation.z,r.n3.rotation.y];
    return {m,head:head.toArray().map(round),body:digest(identify(model).keep(out)),turns};
  };
  function first(){
    c.reset();
    const bare=pose(),steps=[];
    for(let j=0;j<hz;j++){
      c.step(at,null);c.place(at);steps.push(pose());
    }
    return {bare,first:steps[0],last:steps.at(-1),shape:digest(steps.map(x=>x.m.shape)),
      body:digest(steps.map(x=>x.body)),turns:steps.map(x=>x.turns)};
  }
  const fresh=first();
  for(const weave of [C.weave,C.weaveHeadset??C.weave]){
    for(const k of [0,6,16,24,hit,60,keySteps.cut-1]){
      const t=(k+.5)/hz,{u,lit,shake}=progress(1,t);
      c.lunge(1,[0,-1],[0,rules.hand.eye,0],Math.PI,u,shake,lit,weave,Math.min(1,t/(C.turn*.5)));
      const during=pose();c.dark();
      const placed=first();
      const mm=round(1000*Math.hypot(...placed.first.head.map((v,j)=>v-fresh.first.head[j])));
      const changed=placed.turns.filter((t,i)=>t.some((u,j)=>Math.abs(u-fresh.turns[i][j])>1e-10)).length;
      const last=round(1000*Math.hypot(...placed.last.head.map((v,j)=>v-fresh.last.head[j])));
      const carried=placed.turns.every(t=>t.every((u,j)=>Math.abs(u-during.turns[j])<1e-10));
      after.push({k,weave,changed,last,carried,turns:during.turns.map(round),
        during:during.m.shape,reset:placed.bare.m.shape===fresh.bare.m.shape,
        shape:placed.shape===fresh.shape,other:placed.body===fresh.body,mm});
    }
  }
  return {fresh,after};
}
export async function replay({site}){
  const {buildCreatures:make}=await site.load('src/creatures/standins.js');
  const body=actorOf(make,1),{keep,mouth,tree}=identify(body);
  const idle=body.idle().map(t=>{body.at(t);return measure(body);});
  eq(idle.length,2*hz);
  const cases=seeds.map(seed=>{
    const q=motionOf(make,seed),{info,frames,ids}=q;
    const {meta}=reference(seed);
    eq([info.seed,info.who,info.body,info.at,frames.length],
      [seed,meta.who,meta.body,meta.caught,keySteps.cut]);
    const night=digest(meta);
    // Control the entire replay, but count variants on the frames only:
    // seed and route metadata differ even when the lunge is identical.
    if(info.who!=='lamp')return {seed,who:info.who,night,all:info.motion,complete:digest(q)};
    eq(ids,body.ids);eq(info.mouth,mouth[0]);
    const {mouth:node,posesVsHead,motion,atRest,nodes,...fixed}=info;
    const other=frames.map(({relative,jaw,transforms,...s})=>({...s,transforms:keep(transforms)}));
    const ms=frames.map(f=>{body.at(f.transforms);return measure(body);});
    return {seed,who:info.who,night,all:motion,other:digest({fixed,other,tree}),
      node,posesVsHead,atRest,nodes,frames:stats(ms),contact:ms[hit]};
  });
  const result={cases,idle:stats(idle),initial:idle[0],...restart(make,body)};
  site.clean();return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [old,next,...extra]=process.argv.slice(2);
  assert(old&&next&&!extra.length);
  const a=inspectBuild(old),b=inspectBuild(next);
  eq(a.summary.game,reaching.game);eq(b.site.git('rev-parse','HEAD^^'),a.summary.game);
  eq(b.site.git('diff','--name-only','HEAD^','HEAD'),'src/creatures/standins.js');
  const left=await replay(a),right=await replay(b);
  for(const [j,l] of left.cases.entries()){
    const r=right.cases[j];eq(l.night,r.night);
    if(l.who==='lamp'){
      eq(l.other,r.other);assert(l.all!==r.all);
      eq(l.frames.shapes,1);assert(r.frames.shapes>1);
      eq(l.contact.clearance[0],-.014839);
      assert(r.contact.shape!==right.initial.shape);
      console.log('Motion',l.seed,JSON.stringify([l.frames,r.frames]));
    }else eq(l,r);
    console.log('Guard',l.who,l.seed,keySteps.cut,l.other??l.all,l.night);
  }
  for(const who of cast){
    const rows=right.cases.filter(v=>v.who===who);eq(rows.length,3);
    const clips=new Set(rows.map(row=>row.all));
    console.log('Distinct motions',who,clips.size,'in',rows.length,'controls');
  }
  for(const [label,v] of [['before',left],['after',right]]){
    console.log('At rest',label,JSON.stringify(v.idle),JSON.stringify(v.initial));
    console.log('Interrupted',label,v.after.length,'reset differs',v.after.filter(t=>!t.reset).length,
      'next second differs',v.after.filter(t=>!t.shape).length,'other joints differ',v.after.filter(t=>!t.other).length,
      'head shift mm',range(v.after.map(t=>t.mm)));
    const moved=v.after.filter(t=>t.changed);
    console.log('Carried turns',label,'changed',moved.length,'retained through all steps',
      moved.filter(t=>t.carried&&t.changed===hz).length,'n2 Z and n3 Y radians',
      [0,1].map(i=>range(v.after.map(t=>t.turns[i]))),'last shift mm',range(v.after.map(t=>t.last)));
  }
  eq(left.idle.shapes,1);
  assert(right.idle.opening[0]>0,'the resting lip must frame an opening under the head');
  const body=v=>v.after.map(({k,weave,other,mm,last,turns,changed,carried})=>({k,weave,other,mm,last,turns,changed,carried}));
  eq(body(left),body(right));
  assert(right.after.every(t=>t.reset&&t.shape));
  console.log('RESET AND OTHER CATCHES',digest({left,right}));
}
