// Guard the other catches and the next night. These are CPU poses from
// each revision, not more headset walks or independent art judgements.
import assert from 'node:assert/strict';
import {inspectBuild,restored} from './comfort-release.mjs';
import {map,rules,cast,seeds,hz,C,keySteps} from './catch-routes.mjs';
import {progress} from './catch-poses.mjs';
import {digest} from './locker-night.mjs';
import {round} from './creature-geometry.mjs';

const eq=assert.deepEqual;
const [old,next,...rest]=process.argv.slice(2);
assert(old&&next&&!rest.length);
const a=inspectBuild(old),b=inspectBuild(next);
eq(a.summary.game,restored.game);
eq(b.site.git('rev-parse','HEAD^^'),a.summary.game);
eq(b.site.git('diff','--name-only','HEAD^','HEAD'),'src/creatures/standins.js');
const joint=s=>/^(hands|arms) [01]$/.test(s);

async function replay({site}){
  const {motion}=await site.load('tools/lib/catch-poses.mjs');
  const {buildCreatures}=await site.load('src/creatures/standins.js');
  const cases=seeds.map(seed=>{
    const {info,frames,ids,rest}=motion(seed),statue=info.who==='statue';
    eq(frames.length,keySteps.cut);
    const other=frames.map(({transforms,...state})=>({...state,transforms:transforms.filter((_,i)=>!statue||!joint(ids[i][1]))}));
    const limbs=frames.map(({transforms})=>transforms.filter((_,i)=>statue&&joint(ids[i][1])));
    const {motion:all,...same}=info;
    return {same,ids,rest,all,fixed:digest(other),arms:digest(limbs)};
  });
  const body=cast.map((_,i)=>({awake:false,mode:'wait',lit:false,x:i,z:0,vx:0,vz:0}));
  const c=buildCreatures(map,rules),r=c.rigs[0];
  // Keep a separate witness for the neck: the arms alone cannot prove
  // the whole sleeping figure was restored to its initial pose.
  const head=()=>r.root.worldToLocal(r.head.getWorldPosition(r.head.position.clone())).toArray();
  function read(){
    const out=[];
    r.root.updateWorldMatrix(true,true);
    r.root.traverse(p=>{
      if(joint(p.name))out.push([p.name,...p.position.toArray().map(round),
        ...p.quaternion.toArray().map(round),...p.scale.toArray().map(round)]);
    });
    eq(out.length,4);return digest(out);
  }
  function first(){
    c.reset();c.step(body,null);c.place(body);
    const idle=read(),asleep=head(),neck=r.neck.quaternion.toArray();
    const lit=[{...body[0],awake:true,lit:true,mode:'chase'},...body.slice(1)];
    c.step(lit,null);c.place(lit);
    const frozen=read();eq(frozen,idle);eq(head(),asleep);
    const moving=[{...lit[0],lit:false,vz:1.5},...lit.slice(1)];
    const walking=[];
    for(let j=0;j<hz;j++){c.step(moving,null);c.place(moving);walking.push(read());}
    assert(new Set(walking).size>1);
    return {idle,frozen,walk:digest(walking),asleep,neck,awake:head()};
  }
  const fresh=first(),after=[];
  for(const weave of [C.weave,C.weaveHeadset??C.weave]){
    for(const k of [0,16,24,33,42,53,83]){
      const {u,lit,shake}=progress(0,(k+.5)/hz);
      c.lunge(0,[0,-1],[0,rules.hand.eye,0],Math.PI,u,shake,lit,weave);
      const at=read();c.dark();
      const placed=first();
      const headShift=round(Math.hypot(...placed.asleep.map((v,j)=>v-fresh.asleep[j])));
      const neckDelta=round(Math.max(...placed.neck.map((v,j)=>Math.abs(v-fresh.neck[j]))));
      eq(placed.awake,fresh.awake);
      after.push({k,weave,at,kept:placed.idle!==fresh.idle,walk:placed.walk===fresh.walk,headShift,neckDelta});
    }
  }
  site.clean();
  return {cases,fresh,after};
}
const left=await replay(a),right=await replay(b);
eq(left.fresh,right.fresh);
for(const [j,l] of left.cases.entries()){
  const r=right.cases[j],who=l.same.who;
  eq([l.ids,l.rest,l.same,l.fixed],[r.ids,r.rest,r.same,r.fixed]);
  if(who==='statue')assert(l.arms!==r.arms&&l.all!==r.all);
  else eq(l,r);
  console.log('Guard',who,l.same.seed,l.same.ttl,l.fixed);
}
for(const who of cast)eq(left.cases.filter(v=>v.same.who===who).length,3);
for(const [key,v] of [['before',left],['after',right]]){
  console.log('Next night',key,v.after.length,'sleeping pose differs',v.after.filter(p=>p.kept).length,
    'moving pose differs',v.after.filter(p=>!p.walk).length);
}
assert(right.after.every(p=>!p.kept&&p.walk));
const neck=rows=>rows.map(({k,weave,headShift,neckDelta})=>({k,weave,headShift,neckDelta}));
eq(neck(left.after),neck(right.after));
console.log('Sleeping head controls',JSON.stringify(neck(right.after)));
console.log('RESET AND OTHER CATCHES',digest({left,right}));
