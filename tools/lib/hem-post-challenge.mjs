// Challenge the stereo observer in memory. Do not overwrite the control,
// failing histories, or an original picture to manufacture a negative test.
// node tools/lib/hem-post-challenge.mjs left-control left-trial [trial ...]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {inspect} from './hem-post-check.mjs';
import {pixels,frame,depth,measure,sha} from './hem-post-rays.mjs';

const names=process.argv.slice(2);
assert(names.length>=2&&names.every(n=>/^[a-z0-9-]+$/i.test(n)));
const inputs=names.map((name,i)=>{
  const dir='out/work/hem-post-'+name,path=dir+'/report.json',bytes=readFileSync(path);
  const data=JSON.parse(bytes);
  inspect(data,i!==0);
  return {name,dir,path,data,digest:sha(bytes)};
});
const [control,trial]=inputs;
assert([control,trial].every(x=>x.data.hand==='left'&&x.data.mode==='open'));
const find=(r,k)=>{const q=r.rows.find(x=>x.key===k);assert(q,k);return q;};
const altered=[];
function challenge(input,key,msg,change){
  const clone=structuredClone(input.data),q=find(clone,key);
  change(q,clone);
  assert.throws(()=>inspect(clone,input!==control),{code:'ERR_ASSERTION'},msg);
  altered.push(msg);
}
const at=key=>find(trial.data,key);
challenge(control,'pull61','swapped eye',q=>q.eyes.reverse());
challenge(trial,'pull61','duplicate left lens pose',q=>q.eyes[1].view=q.eyes[0].view);
challenge(trial,'pull61','shifted hand',q=>q.physical[0]+=.04);
challenge(trial,'toward61','changed pose between gazes',q=>q.glove[13]+=.01);
challenge(trial,'toward61','later step on head turn',q=>q.step++);
challenge(trial,'toward61','lost tracking',q=>q.tracked--);
challenge(trial,'pull62','wrong grip size',q=>q.handle[0]*=2);
challenge(trial,'pull60','remove the other upright',q=>q.matrices[1].fill(0));
challenge(trial,'step','stale west post',q=>q.matrices[0]=find(control.data,'step').matrices[0]);
challenge(trial,'first','false reading at startup',q=>q.pull.m=0);
challenge(trial,'touch','premature squeeze',q=>q.squeeze=true);
challenge(trial,'pull199','early request',q=>{q.use=true;q.tint='58c070';q.pulses=1;});
challenge(trial,'rest','incomplete return',q=>q.pull.m=.03);
challenge(trial,'pull200','double entry',q=>q.pulses++);
challenge(trial,'look','wrong alcove',q=>q.game.hidden++);
challenge(trial,'exit','missing exit request',q=>q.use=false);
challenge(trial,'backFlat','wrong input source',q=>q.source=at('step').source);
challenge(trial,'flat','wrong served bundle',(_,r)=>r.served=control.data.served);
challenge(trial,'approach','missing picture',q=>delete q.file);
for(const input of inputs.slice(2)){
  if(input.data.mode==='side'){
    challenge(input,'lean','side becomes a use',q=>q.use=true);
    challenge(input,'lean','body substitutes for eyes',q=>q.head.z=q.game.z+q.body.lean);
    challenge(input,'lean','fade mistaken for the first lean',q=>q.dark=1);
  }
  if(input.data.mode==='reset'){
    challenge(input,'caught','stale stroke after catch',q=>q.pull.m=.04);
    challenge(input,'restart','gallery grip in the office',q=>q.drawn='H19');
    challenge(input,'restart','locker bar at old grip',q=>q.handle.splice(12,3,...trial.data.grip));
    challenge(input,'restarted','invisible locker bar',q=>{q.handle=null;for(const e of q.eyes)e.bar=false;});
    challenge(input,'leftHeld','still drawn on the keyboard',q=>q.handle=at('touch').handle);
  }
  if(input.data.mode==='absent'){
    challenge(input,'close','missing board',q=>q.matrices[3].fill(0));
    challenge(input,'close','wood mistaken for open posts',(_,r)=>r.loc=[[232],[233],[]]);
    challenge(input,'close','misplaced wooden support',q=>q.matrices[6][12]+=.12);
    challenge(input,'close','incorrect board angle',q=>q.matrices[4][1]*=-1);
    challenge(input,'test40','lost tracking at boards',q=>q.tracked--);
    challenge(input,'test201','released before boards',q=>q.squeeze=false);
    challenge(input,'close','boards still invite a grip',q=>q.lines=at('close').lines);
  }
  if(input.data.mode==='off'){
    challenge(input,'test201','off records a pulse',q=>q.pulses++);
    challenge(input,'test201','off glove stayed still',q=>q.glove[12]+=.201);
    challenge(input,'released','off never released',q=>q.squeeze=true);
    challenge(input,'test201','missing trigger instruction',q=>q.lines=[]);
  }
}
const picture=await pixels(trial.dir,at('pull61'));
assert(!picture.black);
for(const [msg,key] of [['wrong frame digest','hash'],['wrong decoded RGB','rgb']]){
  const fake={...at('pull61'),[key]:'a'.repeat(64)};
  await assert.rejects(pixels(trial.dir,fake),{code:'ERR_ASSERTION'},msg);
  altered.push(msg);
}
const row=at('outside'),{grip,posts}=frame(row);
for(const [i,eye] of row.eyes.entries()){
  assert(depth(eye,grip)[1]<0);
  assert.throws(()=>measure(eye,grip,posts,picture),/behind or across eye plane/);
  altered.push('rearward grip, eye '+i);
}
for(const {path,data,digest} of inputs){
  const bytes=readFileSync(path);
  assert.equal(sha(bytes),digest);
  assert.deepEqual(data,JSON.parse(bytes));
}
console.log('R428 negative controls:',altered.join('; '));
console.log('R428 checks:',inputs.length,'real reports accepted,',altered.length,'invalid readings rejected, original reports unchanged');
