// R472. Compare each draw with an explicit list of intentional pulls.
// An input sample, the next body read, a visible spot, and the last
// rules tick are NOT the same observation.
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gl} from './xr-edge-pair.mjs';
import {decode} from './mist-save.mjs';
import {sha,digest} from './locker-night.mjs';
import {replies} from './mist-check.mjs';
import {tape,steady} from './torch-return.mjs';
import {local} from './inset-saved.mjs';

const eq=assert.deepEqual;
const schedule={join:0,ready:60,dark:76,missing:77,back:78,waiting:106,up:106,new:107,after:121,
  up2:121,lost2:122,back2:123,wait2:151,up3:151,lost3:152,back3:153,wait3:181,
  lost4:182,back4:183,wait4:211,lost5:212,back5:212,first:213,held:226,past:226,
  'no-pose':227,'blind-press':228,tracked:241,'tracked-up':241,menu:241,visible:242,
  'visible-still':256,free:256,intentional:257,end:271};
const missing=['missing','lost2','lost3','lost4','lost5'];
const noPose=['no-pose','blind-press'];
const lifted=['join','ready','up','up2','lost2','up3','lost3','back5','past','no-pose','tracked-up','free','end'];
const photos=['dark','waiting','after','wait3'];
const deliberate=[61,107,213,228,257];
const unwanted=[78,123,153,183,242];
const lamp=(k,prior)=>[...deliberate,...(prior?unwanted:[])].filter(i=>i<=k).length%2===0;
const atTick=k=>Math.floor((k-1)/15)*15;
const context=({k,t,frame,n,tag,visible,sources,trigger,physical,available,view,which,source,wish,game,rig,head,from,to})=>{
  const {flashlight,...controls}=wish,{torch,...person}=game;
  return {k,t,frame,n,tag,visible,sources,trigger,physical,available,view,which,source,controls,person,rig,head,from,to};
};
export function sequence(a,hand,prior){
  const {history,frames}=a;
  eq([history.sessions,frames.length,history.rules.length],[1,35,19]);
  eq(a.actions,tape());eq(frames.map(f=>f.tag),Object.keys(schedule));
  const events=[],changes=[];
  let at=0,last=true;
  for(const [i,f] of frames.entries()){
    const {k,t,tag,wish,game:g,visible:v,torch,trigger}=f;
    const pad=!missing.includes(tag),lost=noPose.includes(tag),menu=tag==='menu';
    const control=lifted.includes(tag)?0:1;
    const light=lamp(k,prior),rule=k>0&&lamp(atTick(k),prior);
    eq([k,t,f.n,f.frame,f.view,f.which,f.source],[schedule[tag],k?atTick(k)/60:0,k-at,
      i+1,2,hand,'VR sticks and hands'],tag+' timestamp or source');
    eq(a.actions[i],{tag,n:k-at,pad:menu?'menu':lost?'pose':pad?'ok':'gone',
      trigger:control,photo:photos.includes(tag)},tag+' command');
    eq([v.now,v.resting,v.rests,v.wakes],[menu?'visible-blurred':'visible',menu,
      i>=29?1:0,i>29?1:0],tag+' menu state');
    // IWER hides both sources during a blurred menu picture and zeros
    // the private pad when it is not reporting. The test COMMAND, not
    // a measurement of that missing pad, is what is held across a gap.
    eq(f.sources,menu?[]:pad?['left','right']:[hand==='right'?'left':'right'],tag+' session input');
    eq([f.available,f.physical,trigger,f.masked,wish.hands],
      [pad,pad&&!menu?control:0,pad&&!menu?control:null,lost?2:0,pad&&!lost?2:1],tag+' trigger and pose');
    eq([f.asked,f.rig,f.head,g.x,g.z,g.speed,g.focus,g.prompt],
      [k,frames[0].rig,frames[0].head,23,37.4,0,null,''],tag+' position and reads');
    eq([wish.turn,wish.crouch,wish.pace],[0,false,'still']);
    eq([wish.use,wish.grab,wish.tablet,g.steps,g.pace,g.phase,g.hidden,g.holding,g.tablet],
      [false,false,false,k,'still','free',-1,-1,false],tag+' unrelated action');
    eq([wish.flashlight,g.torch,torch.on,f.beam],[light,light,light,light],tag+' flashlight');
    eq([torch.pos,torch.aim],[f.from,f.to],tag+' visible light transform');
    const origin=frames[pad&&!lost?0:3];
    eq([f.from,f.to],[origin.from,origin.to],tag+' registered or fallback beam');
    eq(f.rules,rule,tag+' last rules sample');
    if(k)eq(f.intent,light,tag+' body request');
    if(last!==light){assert(k>at);changes.push([tag,at+1,light]);}
    last=light;at=k;
    events.push([tag,k,control,trigger,f.physical,wish.hands,light,f.rules]);
  }
  assert.notDeepEqual(frames[0].from,frames[3].from,'fallback source never observed');
  eq(changes.map(q=>q[1]),[...deliberate,...(prior?unwanted:[])].sort((a,b)=>a-b));
  for(const [i,r] of history.rules.entries()){
    const k=i*15;
    eq([r[0],r[1],r[4],r[5],r[6],r[8],r[9]],[k,k/60,false,lamp(k,prior),[],[],[]],'callback '+i);
    eq(r.slice(2,4),[23,37.4]);
  }
  return {changes,events,clock:digest(history.rules),context:digest(frames.map(context))};
}

function steadySequence(a,interrupted){
  // All differences in inputs are between the recorded stops. Compare
  // the full records at those stops, including RGB and PNG digests.
  // Only draw ordinal and the number of steps *since* the last draw
  // differ because the uninterrupted tape needs fewer draws.
  const plan=steady(),trace=interrupted.a;
  eq(a.actions,plan);
  eq([a.history.sessions,a.frames.length,a.history.rules.length],[1,8,13]);
  eq(a.history.rules,trace.history.rules.slice(0,13));
  eq([a.version,a.card,a.device],[trace.version,trace.card,trace.device]);
  let k=0;
  for(const [i,f] of a.frames.entries()){
    const {tag,n,trigger}=plan[i];k+=n;
    const wanted=trace.frames.find(v=>v.tag===tag);
    eq([f.frame,f.k,f.tag,f.n,f.sources,f.trigger],[i+1,k,tag,n,['left','right'],trigger]);
    eq(k,schedule[tag]);
    eq(f.beam,k<61||k>=107);
    eq(f,{...wanted,n,frame:i+1},'uninterrupted control: '+tag);
  }
  return {clock:digest(a.history.rules),context:digest(a.frames.map(context))};
}

export async function observe(dir,hand,prior,pkg,release,interrupted=null){
  local(dir);
  const b=read(join(dir,'session.json.gz')),a=JSON.parse(gunzipSync(b,{maxOutputLength:2e6}));
  eq([a.errors,a.title,a.hand,a.release,a.served],[[],[true,'statue',true,0],hand,release,release.js]);
  eq(a.entry,{device:'Meta Quest 3',start:0,seed:83});
  eq(a.query,{mode:'live',tier:'quest',seed:83,sound:0,...(hand==='left'?{xrlight:hand}:{})});
  eq(a.device,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  eq(a.size,{width:1280,height:640});assert(a.card&&a.version);
  replies(a.requests,{release,m:{pkg}});
  if(interrupted)assert(prior);
  const checks=interrupted?steadySequence(a,interrupted):sequence(a,hand,prior),cache=new Map(),images={};
  eq(readdirSync(dir).sort(),['session.json.gz',...Object.values(a.files).map(x=>x.path)].sort());
  const captured=a.frames.filter(f=>f.raw);
  eq(captured.map(x=>x.tag),photos);
  eq([...new Set(captured.map(x=>x.raw))].sort(),Object.keys(a.files).sort());
  for(const f of captured){
    const {tag,k,t,png,raw,width,height,beam}=f;
    eq([width,height,a.files[raw].width,a.files[raw].height,f.rules],[1280,640,1280,640,beam]);
    assert(/^[0-9a-f]{64}$/.test(png));
    const rgb=await decode(dir,a.files,raw,cache);
    eq(f.gl,[gl(rgb,640,0),gl(rgb,640,1)]);
    assert(f.gl.every(x=>x.lit>0&&x.mean>0));
    images[tag]={k,t,png,raw,beam,eyes:f.gl};
  }
  const meta={dir,session:sha(b),hand,game:release.game,version:a.version,card:a.card,device:a.device,
    requests:a.requests.length,draws:a.frames.length,rules:a.history.rules.length,images,...checks};
  return {meta,a,cache};
}

export function rejectionTests(a,hand,prior){
  const guards=[];
  function fail(name,update){
    const q=structuredClone(a),at=tag=>q.frames.find(f=>f.tag===tag);
    update(q,at);assert.throws(()=>sequence(q,hand,prior),assert.AssertionError);
    guards.push(name);
  }
  fail('new session',q=>{q.history.sessions++;});
  fail('controller still present',(q,at)=>{at('missing').sources=['left','right'];});
  fail('button released on return',(q,at)=>{at('back').trigger=0;});
  fail('no pull at first change',(q,at)=>{at('dark').physical=0;});
  fail('different beam',(q,at)=>{const f=at('back2');f.beam=!f.beam;});
  fail('body disagrees',(q,at)=>{const f=at('back3');f.game.torch=!f.game.torch;});
  fail('pose not lost',(q,at)=>{at('no-pose').masked=0;});
  fail('menu reads a step',(q,at)=>{at('menu').n=1;});
  fail('second body step on return',(q,at)=>{at('visible').k++;});
  fail('spurious grab',(q,at)=>{at('back4').wish.grab=true;});
  fail('early rule change',(q,at)=>{const f=at('first');f.rules=!f.rules;});
  fail('rule record changed',q=>{q.history.rules[12][5]=!q.history.rules[12][5];});
  fail('lost first new pull',(q,at)=>{const f=at('new');f.wish.flashlight=!f.wish.flashlight;});
  fail('stale menu trigger',(q,at)=>{const f=at('visible');f.wish.flashlight=!f.wish.flashlight;});
  return guards;
}
