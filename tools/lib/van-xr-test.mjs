// R493. Recorder tests only. No game, browser, renderer or rules engine.
// node tools/lib/van-xr-test.mjs [--archives]
// The optional checks read older controller packets and older stereo
// captures. They never manufacture a visit.json.gz or a race result.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {driver,visit} from './van-xr-live.mjs';
import {packets,assets,events,prior} from './van-xr-read.mjs';
import {schedule,original,names} from './van-xr-route.mjs';
import {score,store,unpack} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sha,digest} from './locker-night.mjs';
import {inspectBuild,breakerGame} from './comfort-release.mjs';

const eq=assert.deepEqual,clean=x=>JSON.parse(JSON.stringify(x)),clone=structuredClone;
const rejected=[];
function bad(label,x,edit,read){
  const v=clone(x);edit(v);
  assert.throws(()=>read(v),{name:'AssertionError'},label);
  rejected.push(label);
}
async function wrong(label,fn){
  await assert.rejects(fn,{name:'AssertionError'},label);
  rejected.push(label);
}
function vector(){
  return {set(x,y,z,w){Object.assign(this,{x,y,z,w});}};
}
function pad(){
  const g={axes:[null,null,0,0],buttons:Array.from({length:7},()=>({value:0}))};
  return {inputSource:{gamepad:g},position:vector(),quaternion:vector(),
    setButtonValueImmediate(k,x){const i={trigger:0,squeeze:1,thumbstick:3}[k];assert(i!==undefined);g.buttons[i].value=x;},
    updateAxes(key,x,y){eq(key,'thumbstick');g.axes.splice(2,2,x,y);}};
}

// This double knows only the counters, callbacks and field names. It
// cannot decide a catch, change a pose or claim anything about the game.
// 'halt' is a synthetic terminal step explicitly supplied by the test.
async function counters(route,halt,{offset=119,lost,drift}={}){
  const H={name:'Meta Quest 3',position:vector(),quaternion:vector(),controllers:{left:pad(),right:pad()}};
  const start={phase:'title',night:0},p={room:'office'},c=['statue','lamp','listener'].map(id=>({id}));
  let a=start,t,slot=-1,mask=false,count=0,clock=offset-60,emit,callbacks=0,per;
  const masks=[],ticks=[],reports=[];
  const G={night:()=>a,screen:()=>({creatures:c,nights:reports}),things:()=>({makers:[,,{code:'N3'}]}),
    onSounds:f=>{assert(!emit);emit=f;}};
  const X={
    enter(){eq(H.position.y,route.payload.rows[0].head[1]);eq(H.quaternion.w,1);return true;},
    hold(on,n){eq(on,true);assert(n>0&&n<=60);per=n;},
    after(n){
      eq(per,n||1);eq(mask,false);slot++;ticks.push(n);clock+=n;
      if(slot===2)eq(H.controllers.right.inputSource.gamepad.buttons[0].value,1);
      const end=clock-offset,body=Math.max(0,Math.min(end,halt??Infinity));
      const steps=halt&&end>=halt?end-halt:null;
      const phase=slot<2||steps>=180?'title':steps!==null?'caught':'night';
      const terminal=steps!==null;
      const result=terminal?{reason:'caught',caughtBy:'listener',endT:(halt-1)/60,win:false}:null;
      if(terminal&&!reports.length)reports.push({...result,night:1,seed:1,line:'counter fixture'});
      const time=Math.max(0,Math.ceil(body/15)-1)/4;
      const caught=phase==='caught'?{who:'listener',black:steps>84,since:+(steps/60).toFixed(3)}:null;
      if(slot>=2)a={phase,t:time,night:1,seed:1,step:Math.ceil(body/15)-Number(terminal),brain:null,
        player:p,creatures:c,faults:[],result,caught};
      // Fire only a packet notification at the matching offset. No
      // physics, rule updates, trajectory or hide test is run here.
      while(15*callbacks<body){
        const k=callbacks++*15,over=k+1===halt;
        const b={steps:k,phase:'free',x:0,z:0,holding:-1};
        emit([],[],{inputs:[{throws:[],hide:-1}],body:{state:b,makers:[,,{x:0,y:0,z:0,air:false,broken:false}]},
          night:{C:c,P:{hidden:-1,entering:0},posOf:()=>[0,0],t:k/60,step:callbacks-Number(over),
            sounds:[],done:over,result:over?{catchWhile:'fake'}:null}});
      }
      const prompt=slot===3?'counter prompt':null;
      return t={step:clock,phase,source:'VR sticks and hands',seen:{now:'visible'},presenting:true,views:2,
        tier:'quest',settings:{light:'right'},counts:{pictures:++count,nightSteps:body},
        wish:{hands:slot===lost?1:2},hands:{inRig:{}},way:{pulses:0},
        game:{phase:'free',steps:body},asked:body,words:{prompt,promptLines:prompt?[prompt]:[],at:{prompt:prompt?{fits:true}:null}},
        catch:caught?{who:2,steps}:null};
    },
    headIn(i){eq(i,2);return [[],[]];},promptIn:()=>[{whole:true},{whole:true}],
    leaveOut(i,value){eq(i,2);assert.notEqual(mask,value);mask=value;masks.push(value);return 7;},
    picture(format){
      eq(format,'image/png');t.counts.pictures=++count;
      if(drift&&mask)throw Error('synthetic readback failure');
      return {url:'test counter only',state:t};
    },
    probe(){return {eyes:[],state:t};}
  };
  assert(!Object.hasOwn(globalThis,'window'));
  globalThis.window={__gameXR:X,__game:G,__headset:H};
  try{
    const v=clean(await visit(route.payload));
    eq(mask,false,'comparison did not put the rig back');
    eq(ticks,v.log.map(r=>r.controls.n));
    eq(masks,Array.from({length:masks.length},(_,i)=>i%2===0));
    return v;
  }finally{delete globalThis.window;}
}

const [fast,slow]=names.map(schedule);
const full=await counters(fast,null,{offset:391}),partial=await counters(slow,3556);
const complete=packets(full,fast),cut=packets(partial,slow);
eq([complete.packets,complete.after,complete.shots,complete.offset,complete.frames],[302,0,18,391,54]);
eq([cut.interrupted.firstShown,cut.interrupted.body,cut.interrupted.ruleTime],[12,3556,59.25]);
eq(partial.log.filter(r=>r.i===null).map(r=>r.controls.n),[6,6,12,18,18,12,1,35,59,1,60]);
eq(partial.shots.slice(-6).map(s=>s.label),['end-84','end-85','end-120','end-179','end-180','end-240']);
eq([events(full).ticks,events(partial).ticks],[289,238]);
eq(events(partial).consequence,['caught','listener','fake']);
// An earlier interruption, before the planned grip, must not be
// replaced by a predicted catch or a replay that still reaches for cover.
const early=await counters(slow,3316);
const short=packets(early,slow);
eq(short.interrupted.firstShown,5);
assert(early.log.every(r=>r.i===null||r.i<slow.timeline.findIndex(q=>q.label==='take')));
const trouble=await counters(slow,null,{lost:5});
assert(trouble.stop.error.includes('lost headset'));
const failed=await counters(fast,null,{drift:true});
assert(failed.stop.error.includes('synthetic readback failure'));
eq([failed.shots.length,failed.shots[0].frames.length],[1,1]);
const altered=(name,fn)=>bad(name,partial,fn,x=>packets(x,slow));
altered('left axis',v=>v.log[219].controls.left.axes[2]=.5);
altered('head position',v=>v.log[5].controls.head[2]=1);
altered('hand before start',v=>v.log[0].controls.right.buttons[1]=1);
altered('elapsed clock',v=>v.log[200].clock++);
altered('stale body counter',v=>v.log[198].game.steps--);
altered('wrong rule tick',v=>v.log[212].rule++);
altered('continued after caught',v=>v.log.at(-2).game.steps++);
altered('lost title',v=>v.log.at(-1).phase='caught');
altered('first frame renamed',v=>v.shots.find(q=>q.label==='interrupted').label='end-0');
altered('assumed zero at catch',v=>v.interruption.catch.steps=0);
altered('different creature',v=>v.interruption.result.caughtBy='lamp');
altered('early black',v=>v.log.find(q=>q.catch?.steps===84).caught.black=true);
altered('late black',v=>v.log.find(q=>q.catch?.steps===85).caught.black=false);
altered('post-catch action',v=>v.log.at(-1).controls.left.buttons[1]=1);
altered('missing comparison',v=>v.shots[0].frames.pop());
altered('wrong title report',v=>v.log.at(-1).reports[0].seed=2);
altered('wrong photograph clock',v=>v.shots.at(-1).clock--);
altered('extra frame',v=>v.log[204].count++);
altered('wrong eye count',v=>v.log[38].views=1);
altered('lost light',v=>v.log[6].light='left');
altered('truncated',v=>v.log.pop());
altered('fake stop',v=>v.stop={});
bad('stale notification',partial,v=>v.beats[5].step++,events);
bad('missing notification',partial,v=>v.beats.splice(18,1),events);
bad('prompt bounds missing',partial,v=>v.log[3].inside.pop(),events);
bad('relabelled action',partial,v=>v.log[3].lines[0]='bad',events);
bad('early catch notification',partial,v=>v.beats[4].caught='yes',events);

async function pixels(){
  const n=20,raw={width:2*n,height:n,channels:3};
  const a=Buffer.alloc(6*n*n,30),b=Buffer.from(a),d=Buffer.from(a);
  // A projected but occluded left head; a genuine difference lower
  // in the frame; one colour-only change below the sum criterion.
  a[3*(2*n*12+16)]=2;
  a[3*(2*n*6+7)]=37;a[3*(2*n*6+7)+1]=23;
  for(let y=0;y<4;y++)for(let x=n;x<n+4;x++)b.fill(60,3*(y*2*n+x),3*(y*2*n+x+1));
  const head=[[[0,3]],[[0,4],[20,4],[40,4],[60,4]]];
  const [l,r]=score(a,b,a,n,head);
  eq([l.changed,l.strong,l.projected,l.inside,l.headStrong,l.grid.changed],[2,1,3,0,0,0]);
  eq([r.changed,r.headStrong,r.grid.changed,r.grid.darker],[16,16,1,1]);
  const s={label:'sample',frames:[]};
  for(const v of [a,b,a]){
    const bytes=await sharp(v,{raw}).png().toBuffer();
    s.frames.push({url:'data:image/png;base64,'+bytes.toString('base64'),gl:[0,1].map(k=>gl(v,n,k))});
  }
  const files=new Map(),save=(k,v)=>{assert(!files.has(k));files.set(k,v);},get=k=>files.get(k);
  const absent=clone(s);absent.frames[1].gl[1].hash='changed';
  await wrong('readback hash',()=>store(absent,()=>{},n));
  await store(s,save,n);
  eq([...files.keys()],['sample.webp','sample-xor1.webp']);
  eq((await unpack(s,get,n)).map(sha),[a,b,a].map(sha));
  const altered=async(label,edit)=>{
    const copy=clone(s);edit(copy.frames);await wrong(label,()=>unpack(copy,get,n));
  };
  await altered('GL mismatch',f=>f[0].gl.reverse());
  await altered('bad png fingerprint',f=>f[0].image.raw='bad');
  await altered('RGB mismatch',f=>f[1].image.rgb=f[0].image.rgb);
  await altered('missing XOR',f=>delete f[1].image.webp);
  await wrong('dishonest file',()=>unpack(s,k=>get(k).subarray(0,-1),n));
  await wrong('wrong dimensions',()=>unpack(s,get,n+1));
  bad('overlapping rays',head,h=>h[0].push([2,3]),h=>score(a,b,a,n,h));
  bad('out-of-range rays',head,h=>h[1].push([n*n,1]),h=>score(a,b,a,n,h));
  bad('single eye',head,h=>h.pop(),h=>score(a,b,a,n,h));
  assert.throws(()=>score(a,b,d,n,head),/restoration/);
  rejected.push('failure to restore');
  return {distinctFiles:files.size,reconstructed:3,projectedLeft:l.projected,insideLeft:l.inside,insideRight:r.inside};
}
const codec=await pixels();
eq(new Set(rejected).size,rejected.length);
console.log(JSON.stringify({kind:'synthetic recorder counters and RGB arrays only; no game',complete,cut,short,codec,
  adverse:rejected.length,refused:digest(rejected),stops:['tracking','readback']}));
if(process.argv[2]==='--archives'){
  function get(dir,pin){
    const b=read('out/work/'+dir+'/visit.json.gz');eq(sha(b),pin);return JSON.parse(gunzipSync(b));
  }
  const v=get('dock382-match/swing','a4125f0dfb775f75c7b72788e89a7ef724f87c355eeeb4a32ab176fa639ccd90');
  const p=inspectBuild('out/work/trial375');
  eq([v.iwer,p.summary.game,v.identity.js,v.stop],[driver,breakerGame.game,breakerGame.js,null]);
  const network=assets(v,p);
  const old=[...v.menu,...v.rows].map(({n,controls:c})=>({n,head:[0,c.height,0,...c.head],left:c.left,right:c.right}));
  const line=old.slice(0,173);
  for(const route of [fast,slow]){
    const a=route.payload.rows;
    eq([...a.slice(0,124),...a.slice(160,209)],line);
    eq(a.slice(124,160),Array(36).fill({...a[123],n:60}));
    eq(route.timeline[208].k,3315);
  }
  const log=original('out/work/checks384-vanFlight.out');
  for(const row of log){
    const {inputs,rules,hand,stop,outcome}=row.release;
    const ctl={signature:{inputs,rules},hand,lastRuleTime:stop,consequence:outcome};
    assert(prior(ctl,row).agrees);
    for(const k of ['inputs','rules','hand','stop','outcome']){
      const w=clone(row);w.release[k]='not a result';assert(!prior(ctl,w).agrees);
    }
  }
  const tamper=[
    r=>r.splice(2,1),r=>r[0].url=r[0].url.replace('seed=1','seed=2'),r=>r[10].hash=r[0].hash,
    r=>r.push(r[0]),r=>r[2].method='POST',r=>r[4].status=404,r=>r[1].key='../invalid'
  ];
  for(const edit of tamper){
    const q=clone(v.requests);edit(q);assert.throws(()=>assets({...v,requests:q},p),{name:'AssertionError'});
  }
  p.site.clean();
  // Images of another actor from an unrelated night. Only the buffer
  // layout, eyes, hashes and ray calculations are being tested here.
  const dir='stall377-late';
  const b=get(dir,'01ea14cb6ff25a5dc88ea3b1ddc23624edd47b8715fe2d125cfab488f8990d86');
  const photos=[];
  for(const label of ['grid-before','lunge-36','lunge-84','lunge-85','report']){
    const s=b.shots.find(s=>s.label===label),r=b.rows[s.index];assert(s);
    const raw=await unpack(s,k=>read('out/work/'+dir+'/'+k),b.eye);
    if(s.head){
      const q=score(...raw,b.eye,s.head,r.rays[0]);
      photos.push({label,n:raw.length,strong:q.map(e=>e.strong),projected:q.map(e=>e.projected)});
    }else{
      const black=raw[0].every(x=>x===0);eq(black,label==='lunge-85');
      photos.push({label,n:raw.length,black});
    }
  }
  console.log(JSON.stringify({kind:'archived N3 approach, earlier control signatures and older Statue frames only; no van visit',
    network,corruptRequests:tamper.length,earlierInputs:line.length,commands:digest(line),extraHolds:36,
    checkedPairs:log.length,adverseComparisons:5*log.length,photos}));
}else eq(process.argv.slice(2),[]);
