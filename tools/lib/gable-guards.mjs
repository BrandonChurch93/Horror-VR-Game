// Regression witnesses for R689: detect small deliberate corruptions
// of the trial. Never change the source visit or rerun a controller.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import {inspect} from './crossing-eyes.mjs';
import {compare,verify} from './gable-pair.mjs';
import {control,open,schedule,folder} from './gable-run.mjs';
import {restoreBatch} from './diorama-run.mjs';
import {order} from './crossing-route.mjs';
import {current} from './gable-build.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export function challenge(b,a){
  const labels=[],original=verify(b,a);
  function fail(name,work){
    assert.throws(work,{code:'ERR_ASSERTION'},name);
    labels.push(name);
  }
  const hold=(label,edit,m='again')=>{
    const {v}=b.result[m],copy=structuredClone(v);
    const shot=k=>copy.shots.find(s=>s.step===7051&&(s.age??0)===k);
    const sample=k=>copy.log[shot(k).index];
    edit(copy,shot,sample);
    assert.notEqual(hash(v),hash(copy));
    fail(label,()=>compare(copy,a.result[m]));
  };
  hold('extra step before contact',v=>v.log[v.interruption.i].game.steps++);
  hold('missing padlock',v=>{v.log.find(r=>r.game.steps===7050).prompt=null;});
  hold('changed sighting',v=>{v.beats.find(x=>x.witness.t===112.5).witness.sees=false;});
  hold('stale body step',(_,s,r)=>{r(15).game.steps--;});
  hold('moved tracking origin',(_,s,r)=>{r(15).head.z+=.01;});
  hold('moved right lens',(_,s)=>{s(12).draw.eyes[1].view[12]+=.001;});
  hold('doubled left lens',(_,s)=>{s(25).draw.eyes[1]=s(25).draw.eyes[0];});
  hold('longer flash',(_,s,r)=>{r(12).torch.on=true;});
  hold('missing blink',(_,s,r)=>{r(22).caught.beam=true;});
  hold('stolen frame',(_,s,r)=>{r(32).clock++;});
  hold('shifted close-up',(_,s)=>{s(42).drawnPose.head[12]+=.001;});
  hold('changed last lunge',(_,s)=>{s(84).frames[0].rgb='0'.repeat(64);});
  hold('late cut',(_,s,r)=>{r(85).caught.black=false;});
  hold('changed escape',v=>{v.log.at(-1).game.phase='hidden';},'clear');
  hold('changed quiet catch',v=>{v.shots.at(-2).drawnPose.feet[13]+=.01;},'quiet');
  hold('changed dash',v=>{v.shots.at(-2).frames[0].gl[0]=null;},'dash');
  const p=schedule('again'),sample=b.result.again.observations.find(o=>o.s.age===15);
  const q=inspect(p,sample);
  for(const name of ['live','held','pursuer','again']){
    const bytes=Buffer.from(sample.b[name]);bytes[3*640+1]^=1;
    fail('one pixel in '+name,()=>inspect(p,{...sample,b:{...sample.b,[name]:bytes}}));
    eq(sha(sample.b[name]),sample.s.frames.find(f=>f.mode===name).rgb);
  }
  eq(inspect(p,sample),q);eq(verify(b,a),original);
  return labels;
}

// A recording that relies wholly on earlier pixel data is particularly
// useful for checking that a missing or damaged dictionary cannot pass.
// Corrupt private copies only. Preserve the old key, then change a
// single green byte of a single pixel in one side of the stereo pair.
export async function archiveChallenge(b,a,dir=folder){
  const key='quiet',d=new Map(),out=[];
  for(const {b:layers} of a.result[key].observations)
    for(const bytes of Object.values(layers))d.set(sha(bytes),bytes);
  const actual=b.result[key],target=actual.observations.at(-2).s.frames[0].rgb;
  const decode=dictionary=>restoreBatch(join(dir,key),{order,current,schedule,dictionary});
  const test=async(label,dict)=>{
    await assert.rejects(()=>decode(dict),{code:'ERR_ASSERTION'});out.push(label);
  };
  const clean=await decode(d);
  eq(clean.store,b.store.parts[key]);eq(clean.result[key].visit,actual.visit);
  assert(d.has(target));eq(d.get(target).length,2*640*640*3);
  await test('no comparison recording',undefined);
  const missing=new Map(d);assert(missing.delete(target));
  await test('missing comparison frame',missing);
  for(const side of [0,1]){
    const wrong=new Map(d),copy=Buffer.from(d.get(target));
    copy[((320*2+side)*640+320)*3+1]^=1;
    assert.notEqual(sha(copy),target);wrong.set(target,copy);
    await test('bad comparison pixel: '+(side?'right':'left'),wrong);
  }
  eq(sha(d.get(target)),target);eq((await decode(d)).store,clean.store);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,earlier,...extra]=process.argv.slice(2);eq(extra,[]);
  const a=await control(earlier),b=await open(dir,a),list=challenge(b,a);
  list.push(...await archiveChallenge(b,a,dir));
  eq(list.length,24);
  console.log('Refused',list.length,'corruptions',hash(list),JSON.stringify(list));
}
