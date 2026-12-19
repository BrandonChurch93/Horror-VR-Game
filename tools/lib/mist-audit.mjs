// node tools/lib/mist-audit.mjs OLD NEW REPRO write|read RESULT [VISIT ...]
// Explicit folders: a partial, superseded or failed visit is never chosen
// by "latest". A read uses the exact list written into RESULT.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {digest,sha} from './locker-night.mjs';
import {triggered,misty} from './comfort-release.mjs';
import {route,surfaces} from './mist-route.mjs';
import {selfTest} from './mist-meter.mjs';
import {samePose,visit,checkLight} from './mist-check.mjs';
import {baseline,gallery,repair,outside} from './mist-compare.mjs';

const [oldGame,game,repro,mode,file,...args]=process.argv.slice(2),eq=assert.deepEqual;
const home=resolve('out/work');
const saving=mode==='write',checking=mode==='read',survey=mode==='inspect';
assert(saving||checking||survey);
const inputs=checking?JSON.parse(read(file)).inputs:args;
assert(inputs.length>0);if(checking)eq(args,[]);
for(const p of [oldGame,game,repro,file,...inputs])eq(dirname(resolve(p)),home);
const spec=new Map();
for(const path of inputs){
  const r=JSON.parse(gunzipSync(read(join(path,'session.json.gz'))));
  assert([triggered.game,misty.game].includes(r.release.game));
  const role=(r.release.game===misty.game?'new':'old')+'-'+r.view+'-'+r.kind;
  assert(!spec.has(role));spec.set(role,path);
}
selfTest();
const old=await route(oldGame,triggered.game),now=await route(game,misty.game);
eq(old.facts,now.facts);eq(old.reference,now.reference);
eq(old.main.commands,now.main.commands);
const originally=await baseline(repro,old);
const visits={},pictures={},figures=[],guards=[];
let version,card;
async function get(view,kind,prior=false){
  const k=(prior?'old':'new')+'-'+view+'-'+kind,where=spec.get(k);
  if(!where){assert(survey,'missing visit: '+k);return null;}
  const x=await visit(where,prior?old:now,view,kind);
  version??=x.a.version;card??=x.a.card;
  eq([version,card],[x.a.version,x.a.card]);
  visits[k]=x.metadata;spec.delete(k);
  return x;
}
function reject(label,f){
  assert.throws(f,undefined,label+' should fail');guards.push(label);
}
function checkMotion(x){
  const conf=JSON.parse(now.m.pkg.site.read('config/showcase.json')).look.mist;
  // The last pre-turn draw restores the masked floor. The two held
  // redraws belong to the mist test and precede the motion test.
  const from=x.rows['floor-again'],poses=x.a.motion;
  const check=(k,spot,stereo)=>checkLight({k,spot,fx:{haze:true},beam:true,mist:from.state.mist},conf,stereo,false);
  if(x.stereo){
    eq([x.rows.floor.eyes.frame+1,x.rows.floor.eyes.frame+2],
      [x.rows['floor-without'].eyes.frame,from.eyes.frame]);
    const [turned,back]=x.a.wrist;
    const trace=[from.state,turned.state,back.state];
    for(const s of trace){
      eq(s.k,2251);eq(s.camera,from.state.camera);eq(s.actors,from.state.actors);
      check(s.k,s.spot,true);
    }
    eq([turned.frame,back.frame],[from.eyes.frame+1,from.eyes.frame+2]);
    const [a,b,c]=trace.map(t=>t.spot);
    const distance=Math.hypot(...a.dir.map((v,i)=>v-b.dir[i]));
    assert(distance>.1);samePose(a.dir,c.dir);
    reject('stale right wrist',()=>check(2251,{...b,dir:a.dir},true));
    return {step:2251,frames:[from.eyes.frame,turned.frame,back.frame],distance};
  }
  let turns=0;
  for(const [i,{k,spot}] of poses.entries()){
    check(k,spot,false);
    if(i&&Math.hypot(...spot.dir.map((v,j)=>v-poses[i-1].spot.dir[j]))>.01){
      if(!turns)reject('stale desktop beam',()=>check(k,{...spot,dir:poses[i-1].spot.dir},false));
      turns++;
    }
  }
  assert(turns>0);eq([poses[0].k,poses.at(-1).k],[2011,3525]);
  return {frames:poses.length,turns,sha:digest(poses)};
}
let witness,mainPose,motion={};
for(const view of surfaces){
  const prior=view==='quest'?originally:await get(view,'main',true);
  if(prior&&view==='desktop')repair(prior);
  const x=await get(view,'main');
  if(!x)continue;
  if(prior)pictures[view]=gallery(x,prior);
  if(view!=='quest')motion[view]=checkMotion(x);
  if(!x.stereo){
    witness??=x.a.history.steps;eq(x.a.history.steps,witness);
  }else{
    mainPose=x.rows.before;
    if(witness)eq(x.a.history.steps,witness.slice(0,x.a.history.steps.length));
  }
  const s=x.rows.floor.state,m=s.spot;
  const conf=JSON.parse(now.m.pkg.site.read('config/showcase.json')).look.mist;
  for(const [what,q] of [['height timing',{...s,spot:{...m,level:0}}],
    ['wrong step',{...s,spot:{...m,t:m.t+.01}}],
    ['draw during repair',{...s,fx:{haze:false}}],['hidden layer',{...s,mist:{...s.mist,mask:0}}]]){
    reject(view+' '+what,()=>checkLight(q,conf,x.stereo,false));
  }
}
const returned=await get('stereo','return');
if(returned&&mainPose){
  const x=returned.rows.return;
  eq([x.state.t,x.state.fx.haze,x.state.jobs[0].fixedAt,x.state.mist.visible],[76.25,false,58.75,false]);
  samePose(x.state.camera,mainPose.state.camera);samePose(x.state.pose,mainPose.state.pose);
  if(witness)eq(returned.a.history.steps,witness);
}
for(const kind of ['open','hide']){
  let states;
  for(const view of surfaces){
    const x=await get(view,kind);if(!x)continue;
    states??=x.a.history.steps;
    // Entry into XR may change the hand/pose but not the alarm, player
    // position or shelter. The rules in this visit have postponed wakes.
    eq(x.a.history.steps,states);
    figures.push(...outside(x).map(row=>({view,kind,...row})));
  }
}
eq([...spec],[]);
for(const p of [old,now])p.m.pkg.site.clean();
const totals={sessions:Object.keys(visits).length,eyes:figures.length,clear:0,fog:0,both:0};
for(const m of Object.values(visits))for(const k of ['draws','requests','steps','units'])
  totals[k]=(totals[k]||0)+m[k];
for(const r of figures){
  totals.clear+=Number(r.air.grid.pass);totals.fog+=Number(r.fog.grid.pass);
  totals.both+=Number(r.air.grid.pass&&r.fog.grid.pass);
}
const result={old:triggered.game,game:misty.game,tree:misty.tree,version,card,inputs,
  baseline:originally.metadata,route:now.facts,visits,pictures,motion,figures,guards,totals};
const buf=Buffer.from(JSON.stringify(result,null,2)+'\n');
console.log('MEASURED',totals,'rejected bad controls',guards.length,'motion',motion);
if(!survey){
  eq([totals.sessions,totals.eyes,guards.length],[12,24,14]);
  eq(Object.keys(pictures),surfaces);
  if(saving){
    const d=statfsSync('.');assert(d.bavail*d.bsize>2101248*1024+buf.length+65536);
    write(file,buf,{flag:'wx'});
  }
  assert(read(file).equals(buf));
  console.log('Measurement SHA-256',sha(buf));
  if(totals.both!==totals.eyes){console.log('Visibility failed; keep the measurements.');process.exitCode=2;}
}
