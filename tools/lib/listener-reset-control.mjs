// R474. Independent model controls on the two compiled revisions. The
// interruptions below are diagnostic poses, not additional filmed nights.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {lampReset,listenerReset} from './comfort-release.mjs';
import {releases} from './statue-reset-release.mjs';
import {replay} from './lamp-jaw-reset.mjs';
import {progress} from './catch-poses.mjs';
import {cast,C,hz,map,rules,keySteps} from './catch-routes.mjs';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual,[operation,old,trial,...args]=process.argv.slice(2);
for(const p of [old,trial,...args])eq(dirname(resolve(p)),resolve('out/work'));
assert(['motion','grid'].includes(operation));
const {a,b}=releases(old,trial,lampReset,listenerReset);
const src='src/creatures/standins.js';
const previous=a.site.read(src).toString(),next=b.site.read(src).toString();
const before='rigs[1].n3.rotation.y = 0; dark(); }';
const after=before.replace('dark();','rigs[2].neck.rotation.z = 0; dark();');
eq(previous.split(before).length,2);eq(next.split(after).length,2);
// Ignore only an explanatory end-of-line comment on the reset line.
const code=s=>s.split('\n').map(t=>t.includes('function reset()')?t.split('   //')[0]:t);
eq(code(previous.replace(before,after)),code(next));

// Hold the Statue in the light and then remove the light. Move both
// other creatures and change the sound target during the last second.
function track(c,k){
  const active=k>hz,moving=k>2*hz;
  const at=cast.map((_,i)=>({awake:active,mode:moving?(i===2?'hunt':'chase'):active?'patrol':'dormant',
    lit:i===0&&active&&!moving,x:1+i,z:-3+i,vx:moving?-0.5:0,vz:moving?1:0}));
  c.step(at,moving?[k<=2.5*hz?4:-4,2]:null);c.place(at);
  return at;
}
const snapshot=r=>{
  const v=[];
  r.root.traverse(o=>v.push([o.visible,...o.position,...o.quaternion,...o.scale, o.isLight?o.intensity:null]));
  return v;
};
function interrupt(make,i,k,weave){
  const c=make(map,rules),r=c.rigs[i],nodes=[];
  r.root.traverse(o=>nodes.push(o));c.reset();
  let during=null;
  if(k!==null){
    let at;
    for(let j=1;j<=3*hz;j++)at=track(c,j);
    const time=(k+.5)/hz,{u,lit,shake}=progress(i,time);
    c.lunge(i,[at[i].x,at[i].z],[0,rules.hand.eye,0],Math.PI,
      u,shake,lit,weave,Math.min(1,2*time/C.turn));
    during=snapshot(r);
    c.dark();
  }
  c.reset();
  const roll=r.neck.rotation.z;
  const steps=[];
  for(let n=1;n<=3*hz;n++){track(c,n);steps.push(snapshot(r));}
  return {during,roll,steps,neck:nodes.indexOf(r.neck)};
}
function contrast(first,second){
  const rows=[];
  for(const [i,name] of cast.entries()){
    const fresh=interrupt(first,i,null);eq(fresh,interrupt(second,i,null));eq(fresh.roll,0);
    const points=[0,27,48,keySteps.cut-1];
    for(const weave of [C.weave,C.weaveHeadset])for(const k of points){
      assert(Number.isFinite(weave));
      const x=interrupt(first,i,k,weave),y=interrupt(second,i,k,weave);
      eq(x.during,y.during);eq(x.neck,fresh.neck);eq(y.neck,x.neck);
      eq(y.roll,0);eq(y.steps,fresh.steps,'new post-reset pose: '+name+' '+k);
      if(i!==2||!x.roll)eq(x,y);
      else {
        for(const [j,pose] of x.steps.entries()){
          const target=fresh.steps[j];
          const neck=x.neck,v=pose[neck],w=target[neck];
          eq(v.slice(0,4),w.slice(0,4));eq(v.slice(8),w.slice(8));
          assert.notDeepEqual(v.slice(4,8),w.slice(4,8));
          eq(pose.with(neck,w),target);
        }
      }
      rows.push([name,k,weave,x.roll,digest(x.during),digest(x.steps),digest(y.steps)]);
    }
    const trials=rows.filter(t=>t[0]===name),bad=trials.filter(t=>t[5]!==t[6]);
    eq(trials.length,8);eq(bad.length,i===2?6:0);
    console.log('Reset control',name,'interruptions',trials.length,'steps',3*hz,'carried',bad.length,'to 0');
  }
  console.log('Interruptions',rows.length,digest(rows));
}
if(operation==='motion'){
  eq(args,[]);
  const x=await replay(a),y=await replay(b);
  eq(x,y);eq(y.cases.length,9);
  for(const who of cast){
    const t=y.cases.filter(c=>c.who===who);eq(t.length,3);
    console.log('Matching catches',who,t.map(c=>c.seed).join(','),keySteps.cut,'steps, distinct motions',new Set(t.map(c=>c.all)).size);
  }
  eq(y.after.length,14);assert(y.after.every(t=>t.reset&&t.shape&&t.other&&!t.changed));
  eq(y.cases.find(c=>c.seed===7).frames.shapes,66);assert(y.idle.opening[0]>0);
  console.log('Unchanged motion and Lamp interruptions',digest(y));
  contrast((await a.site.load(src)).buildCreatures,(await b.site.load(src)).buildCreatures);
}
if(operation==='grid'){
  eq(args.length,4);
  for(const [j,eye] of ['1.2,1.62,1.7,1.95','1.62,1.7'].entries()){
    const left=read(args[2*j]),right=read(args[2*j+1]);
    eq(sha(left),j?'a81a8c29b5f517a22e055f72778af11c432740a67918a2359dc1c69877394e23':
      'f5757b48df763c6159c56973c4766c5c3055217af8d874d835c1c0f242a6a868');
    assert(left.equals(right),'eye sweep differs');
    const {rows,smaller,...spec}=JSON.parse(right);
    eq(spec,{least:.05,far:'0.4,0.7,1.0,1.5',eye,view:55,fine:2,stepsASecond:hz,lastStep:keySteps.cut});
    eq(rows.length,28);eq(new Set(rows.map(r=>r.who+' '+r.part)).size,28);
    eq(smaller.map(t=>t.part),['lamp jaw','lamp stalk','listener jaw']);
    for(const r of rows){
      assert(cast.includes(r.who)&&Number.isFinite(r.nearest)&&r.nearest>=spec.least);
      assert(r.deep===null||Number.isFinite(r.deep)&&r.deep>=spec.least);
      eq([r.stepsNearer,r.stepsInside,r.stepsCut],['','','']);
    }
    const nearest=Object.fromEntries(cast.map(k=>[k,Math.min(...rows.filter(r=>r.who===k).map(r=>r.nearest))]));
    console.log('Clear grid',eye,rows.length,JSON.stringify(nearest),sha(right));
  }
}
a.site.clean();b.site.clean();
console.log('LISTENER CONTROLS',operation,a.summary.game,b.summary.game);
