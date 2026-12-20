// R447. Test the entire stand-in rig before admitting an ear-only change.
// No production cameras are synthesized by this diagnostic; the browser
// inputs, per-eye projections and real pictures have their own checks.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {pins,inspectBuild,listenerReset} from './comfort-release.mjs';
import {releases} from './statue-reset-release.mjs';
import {motionOf,progress} from './catch-poses.mjs';
import {cast,C,hz,map,rules,keySteps,seeds,hitTime} from './catch-routes.mjs';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual,src='src/creatures/standins.js';
const full=Math.ceil(hz*hitTime('listener'));
const [op,old,next,...rest]=process.argv.slice(2);
assert(['stage','motion','grid'].includes(op));
for(const f of [old,next])eq(dirname(realpathSync(f)),resolve('out/work'));
const oldGame=inspectBuild(old);eq(oldGame.summary.game,listenerReset.game);
const first=(await oldGame.site.load(src)).buildCreatures;
let second,trial;
if(op==='stage'){
  // Read-only preflight on three files extracted with git archive. Require
  // byte identity with the candidate, not an unrecorded JS substitution.
  const [rev]=rest;eq(rest.length,1);assert(/^[a-f0-9]{40}$/.test(rev));
  const git=(...args)=>execFileSync('git',args,{maxBuffer:8e6});
  eq(git('diff','--name-only',rev+'^',rev).toString(),src+'\n');
  for(const p of [src,'src/core/time.js','src/core/play.js']){
    const f=resolve(next,p);eq(realpathSync(f),f);
    assert(read(f).equals(git('show',rev+':'+p)));
    if(p!==src)assert(read(f).equals(oldGame.site.read(p)));
  }
  second=(await import(pathToFileURL(resolve(next,src)).href)).buildCreatures;
}else{
  const proposed=pins(execFileSync('git',['-C',next,'rev-parse','HEAD'],{encoding:'utf8'}).trim());
  const {a,b}=releases(old,next,listenerReset,proposed);
  eq(a.summary,oldGame.summary);a.site.clean();
  trial=b;second=(await b.site.load(src)).buildCreatures;
}
function joints(make){
  const {rigs}=make(map,rules),r=rigs[2],nodes=[];
  r.root.traverse(o=>nodes.push(o));
  const ears=r.ears.map(e=>nodes.indexOf(e)),flaps=r.ears.map(e=>nodes.indexOf(e.children[0]));
  assert(ears.length===2&&new Set([...ears,...flaps]).size===4&&Math.min(...ears,...flaps)>0);
  return {ears,flaps};
}
const nodes=joints(first);eq(nodes,joints(second));
const only=[...nodes.ears,...nodes.flaps];
function omit(p){return p.filter((_,j)=>!only.includes(j));}
function catches(){
  const rows=[];
  for(const seed of seeds){
    const a=motionOf(first,seed),b=motionOf(second,seed);
    const {who}=a.info;
    eq(a.frames.length,keySteps.cut);
    if(who!=='listener'){
      eq(b,a);rows.push([who,seed,0,digest(a),digest(b)]);continue;
    }
    const {motion,...control}=a.info;
    eq({...b.info,motion},a.info);eq(control.firstFull,full);eq(a.ids,b.ids);eq(a.rest,b.rest);
    assert(b.info.motion!==motion);
    let changed=0;
    for(const [k,f] of a.frames.entries()){
      const g=b.frames[k];
      eq({...g,transforms:omit(g.transforms)},{...f,transforms:omit(f.transforms)},'non-ear change '+k);
      if(!f.u)eq(g,f);
      if(digest(f)!==digest(g))changed++;
    }
    const poses=nodes.ears.map((i,j)=>new Set(b.frames.slice(full).map(f=>
      digest([f.transforms[i],f.transforms[nodes.flaps[j]]]))).size);
    assert(poses.every(n=>n>1),'an ear stopped on the face');assert(changed>0);
    rows.push([who,seed,changed,digest(a),digest(b),poses]);
  }
  for(const who of cast){
    const set=rows.filter(r=>r[0]===who);eq(set.length,3);
    console.log('Catches',who,'steps',keySteps.cut,'[seed, changed, held poses per ear]',JSON.stringify(set.map(r=>[r[1],r[2],r[5]])));
  }
  console.log('All controls',digest(rows));
}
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

function resets(){
  const proof=[];
  for(const [i,who] of cast.entries()){
    const fresh=interrupt(first,i,null);
    eq(fresh,interrupt(second,i,null));eq(fresh.roll,0);
    const offsets=[0,17,21,full,27,48,keySteps.cut-1];
    for(const weave of [C.weave,C.weaveHeadset])for(const k of offsets){
      const x=interrupt(first,i,k,weave),y=interrupt(second,i,k,weave);
      eq(x.neck,y.neck);eq([x.roll,y.roll],[0,0]);
      eq(x.steps,fresh.steps,who+' original reset '+k);
      eq(y.steps,fresh.steps,who+' candidate reset '+k);
      if(i!==2||k===0)eq(x.during,y.during);
      else eq(omit(x.during),omit(y.during));
      proof.push([who,k,weave,digest(y.during),digest(y.steps)]);
    }
    console.log('Restarts',who,2*offsets.length,'interruptions, each followed by',fresh.steps.length,'poses');
  }
  console.log('All restarts',digest(proof));
}
// Holding a picture must not compound the spread. Replay a different
// catch time and return to the first one without a simulation step.
function repeat(){
  const c=second(map,rules),r=c.rigs[2],rows=[];
  for(const sign of [-1,1]){
    c.reset();
    const at=cast.map((_,i)=>({awake:i===2,lit:false,mode:'patrol',x:0,z:-1,vx:0,vz:0}));
    for(let j=0;j<hz;j++){c.step(at,[4*sign,-1]);c.place(at);}
    const caught=k=>{
      const t=(k+.5)/hz,{u,lit,shake}=progress(2,t);
      c.lunge(2,[0,-1],[0,rules.hand.eye,0],Math.PI,u,shake,lit,C.weave,Math.min(1,2*t/C.turn));
      const s=snapshot(r);
      return only.map(i=>s[i]);
    };
    const run=[0,7,17,20,21,full,27,48,keySteps.cut-1];
    const samples=run.map(k=>caught(k));
    for(let j=run.length-1;j>=0;j--){
      const k=run[j];eq(caught(k),samples[j],'reverse '+k);eq(caught(k),samples[j],'repeat '+k);
    }
    rows.push(samples);
  }
  for(const j of [0,1])assert.notDeepEqual(rows[0][0][j],rows[1][0][j]);
  console.log('Repeat and reverse',rows.length,rows[0].length,digest(rows));
}
function grid(){
  eq(rest.length,4);
  for(const [j,eye] of ['1.2,1.62,1.7,1.95','1.62,1.7'].entries()){
    const l=read(rest[2*j]),r=read(rest[2*j+1]);
    eq(sha(l),j?'a81a8c29b5f517a22e055f72778af11c432740a67918a2359dc1c69877394e23':
      'f5757b48df763c6159c56973c4766c5c3055217af8d874d835c1c0f242a6a868');
    const {rows,smaller,...spec}=JSON.parse(r),a=JSON.parse(l);
    eq(spec,{least:.05,far:'0.4,0.7,1.0,1.5',eye,view:55,fine:2,stepsASecond:hz,lastStep:keySteps.cut});
    eq({...a,rows},{...spec,smaller,rows});eq(rows.length,28);
    const isEar=t=>t.who==='listener'&&/^ears [01]$/.test(t.part);
    const nonEar=x=>x.filter(t=>!isEar(t));
    eq(nonEar(rows),nonEar(a.rows));eq(rows.filter(isEar).length,2);
    eq(rows.map(t=>[t.who,t.part]),a.rows.map(t=>[t.who,t.part]));
    for(const t of rows){
      assert(cast.includes(t.who)&&Number.isFinite(t.nearest)&&t.nearest>=spec.least);
      assert(t.deep===null||Number.isFinite(t.deep)&&t.deep>=spec.least);
      eq([t.stepsNearer,t.stepsInside,t.stepsCut],['','','']);
    }
    const near=s=>s.filter(isEar).map(t=>[t.nearest,t.deep]);
    console.log('Clear',eye,'non-ear rows',nonEar(rows).length,'old/new ears',JSON.stringify([near(a.rows),near(rows)]),sha(r));
  }
}
if(op==='grid')grid();
else{catches();resets();repeat();}
oldGame.site.clean();trial?.site.clean();
console.log('EAR RIG',op,sha(read(resolve(next,src))));
