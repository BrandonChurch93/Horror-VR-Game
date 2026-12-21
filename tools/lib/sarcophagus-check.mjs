// R508. Read the browser record, including the dropped and restored
// Listener comparisons. No game starts here and no picture is redrawn.
// node tools/lib/sarcophagus-check.mjs R507_EARLY DASH [HUSH]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {target,pins} from './tablet-guard-target.mjs';
import {hz,per,dt,rules,hash,sha,sim} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {packets,events} from './van-xr-read.mjs';
import {original} from './van-entry-read.mjs';
import {examine} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {record,pick} from './egress-read.mjs';
import {sight,darkAt} from './doorway-observe.mjs';
import {interval,duration,fade,expanded} from './doorway-route.mjs';
import {modes,paired,base,count,start,goal,distance,handle} from './sarcophagus-route.mjs';
import {scriptFor} from './sarcophagus-live.mjs';

const eq=assert.deepEqual,json=v=>JSON.parse(JSON.stringify(v));
const near=(x,y,eps=1e-5)=>assert(Math.abs(x-y)<eps,x+' vs '+y);
const xy=r=>[r.game.x,r.game.z],round=x=>+x.toFixed(6);
const previous=Math.ceil(base/per),eye=320;
const blank=Buffer.alloc(6*eye*eye),zero=[0,1].map(i=>gl(blank,eye,i));
const routes=paired();
const tapes=[
  ['2fba1814d8a64beabc717d7360164ca302959f16bb569a9c6ab1f58d9efa94ff',
   'f8b43e47eaf39b1ec71e57bded1d1a5572fab572ca3980923290ab23df965af3'],
  ['b834789d1f4f4935cbcb4955fd9e7c98d1f455630d12937d3a715c6d82d50f9c',
   '1b59553afbdf159366e278cf9c356ac67eb2cf6753d45078500e011e3560db84']
];
eq([count,base,previous,hz,per,dt,fade,duration],[596,7444,497,60,15,.25,18,75]);

function delivery(v,p){
  eq([v.summary,v.mode,v.script,v.query,v.eye],[target,p.mode,target.js,p.query,eye]);
  eq([v.version,v.device,v.iwer],['159.0.8154.6','Meta Quest 3',driver]);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  assert(v.card.includes('SwiftShader'));
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq([v.commands,v.program],tapes[modes.indexOf(p.mode)]);
  eq([hash(p.payload.rows),sha(scriptFor(p.payload))],[v.commands,v.program]);
  const seen=new Map();
  for(const r of v.requests){
    const url=r.key==='index.html'?'/?'+new URLSearchParams(p.query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected],[url,'GET',200,null]);
    if(seen.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(r,seen.get(r.key));
    }
    seen.set(r.key,r);
  }
  const files=hash([...seen].sort());
  eq([seen.size,files],[120,'c748264f1de1d88356485de3571bcdd89dcdd262a5da498475aa97f4e5eadafb']);
  assert(v.requests.length<=seen.size+1);
  eq([seen.get(target.asset).hash,seen.get('index.html').hash],[target.js,target.html]);
  return {files,distinct:seen.size,total:v.requests.length};
}

// An unqualified path must be the exact R507 archive. A clean clone can
// explicitly use replay:DIR for a fresh recording of the original control.
// Require the same identity, game states, relative times, inputs, rules,
// requests and GL eye readings, not the wall-clock origin or draw number.
const keys=['i','controls','phase','rule','game','player','actors','job','faults','head','rig',
  'torch','wish','hand','gloves','cur','last','pulses','jar','hide','veil','reports','lines','rays'];
const extract=({log})=>log.slice(0,count).map(r=>[r.clock-log[2].clock,...keys.map(k=>r[k])]);
export function checkOrigin(v){
  const {summary,script,version,card,iwer,init,query,eye,mode,commands,program,errors,failed,blocked,
    device,before,first,stop,interruption}=v;
  eq([summary,mode,stop,v.log.length,v.displays.length,v.beats.length],[target,'early',null,count,count,previous]);
  eq([commands,program],pins.early.inputs);
  eq(hash({summary,script,version,card,iwer,init,query,eye,mode,commands,program,errors,failed,blocked,
      device,before,first,stop,interruption}),'7bc6accd3b3ec8d2616e423e116cc53dc9cd429099c0f92e9f051e156bf5f2d1');
  const seen=new Map();
  for(const r of v.requests){
    if(seen.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(r,seen.get(r.key));
    }
    seen.set(r.key,r);
  }
  assert(v.requests.length<=seen.size+1);
  eq(hash([...seen].sort()),'c748264f1de1d88356485de3571bcdd89dcdd262a5da498475aa97f4e5eadafb');
  for(const [i,d] of v.displays.entries()){
    const r=v.log[i];
    eq([d.clock,d.count,d.body],[r.clock,r.count,r.game.steps]);
  }
  eq(hash(extract(v)),'9fd0fef249870376ad7b71214de7cbb1141a0a78cb19b1809237f6c41a5488bc');
  eq(hash(v.displays.map(d=>d.eyes)),'00d298fa49f43473bf2f418cb8240a54750eb499aa3d6841a8c719b15a852246');
  const decisions=hash(v.beats),controls=hash(v.log.map(r=>r.controls));
  eq([decisions,controls],['ebc0673bb9ad826b857210a00ab80f2538c415c44ea3b335b4ad3d5889a4b10e',pins.early.inputs[0]]);
  return {decisions,controls};
}
export function prior(dir){
  const replay=dir.startsWith('replay:');
  const {data:v,record:from}=record(replay?dir.slice(7):dir,'observations');
  if(!replay)eq(from,'de46da3168fa2b23bec4c391107f06d37aefc8f5fc1640b4795e5a7ed95462f2');
  return {v,from,...checkOrigin(v)};
}

// The R507 observer takes many extra tablet-only pictures. Do not
// conflate its picture counter or absolute XR clock with elapsed play.
export function match(v,ref){
  const first=v.log.slice(0,count),ticks=v.beats.slice(0,previous);
  eq(hash(ticks),ref.decisions);eq(hash(first.map(r=>r.controls)),ref.controls);
  eq([v.query,v.before,v.first],[ref.v.query,ref.v.before,ref.v.first]);
  const a=extract(v),b=extract(ref.v);
  for(let i=0;i<count;i++)eq(a[i],b[i],'R507 packet '+i);
  const r=first.at(-1);
  eq([r.game.steps,r.t,r.game.phase,r.player.room,r.game.tablet,r.game.torch,r.game.holding,
    r.actors[2].mode,r.pulses],[base,124,'free','antiq',false,false,-1,'patrol',2]);
  eq(r.job.parts.map(q=>[q.value,q.held]),[[0,false],[90,false]]);
  eq(r.faults.map(q=>[q.code,q.worked,q.fixedAt]),[['J7',3,122]]);
  const displays=v.displays.slice(0,count);
  const changed=displays.flatMap((d,i)=>hash(d.eyes)!==hash(ref.v.displays[i].eyes)?[i]:[]);
  return {from:ref.from,ticks:ticks.length,decisions:ref.decisions,controls:ref.controls,
    packets:first.length,body:base,state:hash(a),changedEyeReadings:changed,at:xy(r)};
}

export function screen(v){
  eq(v.log.length,v.displays.length);
  const marks=new Map(v.shots.map(s=>[s.index,s])),black=[];
  eq(marks.size,v.shots.length);
  for(const [i,d] of v.displays.entries()){
    const r=v.log[i],s=marks.get(i);
    eq([d.n,d.count,d.clock,d.body,d.phase,d.aligned],
      [r.controls.n,r.count,r.clock,r.game.steps,r.phase,true],'stale display '+i);
    assert(Number.isFinite(d.unlike)&&d.unlike>=0&&d.unlike<=255);
    eq(d.eyes.length,2);
    for(const [j,e] of d.eyes.entries()){
      eq([e.eye,e.x,e.y,e.width,e.height],[j?'right':'left',j*eye,0,eye,eye]);
      assert(e.mean>=0&&e.mean<=255&&e.lit>=0&&e.lit<=1&&/^[0-9a-f]{1,8}$/.test(e.hash));
    }
    if(s){
      assert(i>=count-1&&d.samePNG===true&&!('original' in d),'moving PNG '+s.label);
      eq([d.eyes,d.count+1],[s.frames[0].gl,s.frames[0].frame],'wrong eye read '+s.label);
    }else eq([d.samePNG,d.original],[undefined,undefined]);
    if(d.eyes.some(e=>e.mean===0)){
      eq(d.eyes,zero);eq(d.unlike,0);
      if(i>=count-1)black.push([r.phase,r.game.steps,r.catch?.steps??null]);
    }
  }
  return {displays:v.displays.length,equal:marks.size,readout:hash(v.displays),black};
}

// Replay every rule from the *observed* body inputs. Keep this distinct
// from the independent controllers-to-body replay and its float error.
export function night(v,p){
  const n=sim.openNight(structuredClone(rules),null,v.query.seed,{tell:true});
  const states=[],heard=[],actions=[],sounds=[],fixed=[],modes=[];
  for(const [i,b] of v.beats.entries()){
    const w=b.witness;
    assert(!n.done);n.tick(structuredClone(b.input));
    const c=n.C[2];
    eq([c.id,b.step,b.rule,w.t],['listener',per*i,n.step,n.t]);
    const row=[n.t,c.mode,c.node,c.last,c.ep?.player??false,c.heardAt,c.heardHide,
      n.posOf(c),c.dP,n.P.hidden,n.P.entering];
    eq(row,[w.t,w.mode,w.node,w.last,w.player,w.heard,w.hide,w.at,w.dist,w.hidden,w.entering]);
    eq([b.awake,b.events,w.sound,b.caught,b.caseWork],
      [n.C.filter(q=>q.awake).map(q=>q.id),json(n.told),json(n.sounds),n.done?n.result.catchWhile:null,
        json(n.jobs.filter(j=>j.code==='J7').map(j=>[j.prog,j.fixedAt]))]);
    states.push(row);
    for(const e of n.told)if(e.type==='fixed')fixed.push([n.t,e.job]);
    if(i===previous-1){
      eq([n.done,n.P.hidden,!!n.hideOpen[16],!!n.hideOpen[17]],[false,-1,true,false]);
      eq([n.P.px,n.P.py],xy(pick(v,base)));
    }
    if(i<previous)continue;
    eq([b.caseWork,b.input.flash,b.input.tablet,b.input.fix,b.input.leave],[[[3,122]],false,false,-1,false]);
    if(c.heardAt===n.t)heard.push([n.t,c.last,c.heardHide]);
    for(const e of n.told)actions.push([n.t,e]);
    for(const e of n.sounds)sounds.push([n.t,e.what,e.node,e.loud??null]);
    if(modes.at(-1)?.[1]!==c.mode)modes.push([n.t,c.mode]);
  }
  eq(fixed,[[122,'J7']]);
  const dash=p.mode==='dash',end=v.log.at(-1);
  eq([n.t,n.done,end.phase,n.P.hidden],[dash?125:144,dash,dash?'title':'night',dash?-1:16]);
  const hunt=actions.filter(([,e])=>e.type==='hunt').map(([t,e])=>[t,e.who]);
  eq(hunt,dash?[[124.25,'listener']]:[]);
  if(dash)eq([v.interruption.result.caughtBy,n.result.caughtBy,n.result.endT],['listener','listener',125]);
  else eq([v.interruption,v.final.result,v.final.player.hidden],[null,null,'H17']);
  return {ticks:v.beats.length,rules:hash(v.beats),states:hash(states),inputs:hash(v.beats.map(b=>b.input)),
    fixed,modes,hunt,heard,actions,sounds,until:n.t,final:states.at(-1)};
}

export function travel(v,p){
  const dash=p.mode==='dash',stop=dash?v.interruption.step:p.arrive;
  const speed=rules.player[p.pace]/hz,delta=goal.map((q,i)=>(q-start[i])/distance);
  const rows=v.log.slice(count).filter(r=>r.i!==null&&r.game.steps<=stop);
  let error=0,walk=0,last=pick(v,base);
  function line(k,pos){
    const d=Math.min(k-base,stop-base)*speed,want=start.map((x,i)=>x+delta[i]*d);
    const miss=Math.hypot(...pos.map((x,i)=>x-want[i]));
    assert(miss<1e-5,'off course at '+k+' by '+miss);
    error=Math.max(miss,error);
  }
  line(base,xy(last));
  for(const r of rows){
    const k=r.game.steps,g=r.game,n=k-last.game.steps;
    line(k,xy(r));near(Math.hypot(...r.controls.left.axes.slice(2)),.5);
    eq([r.controls.n,g.crouch,g.phase,g.hidden,g.tablet,g.torch,g.pace,r.player.room,r.pulses],
      [n,false,'free',-1,false,false,p.pace,'antiq',2]);
    eq(r.controls.left.buttons[3],+(dash&&k===base+1));
    const d=Math.hypot(g.x-last.game.x,g.z-last.game.z);near(d,n*speed);
    walk+=d;last=r;
  }
  for(const b of v.beats.slice(previous)){
    if(b.step>p.begin-1)break;
    line(b.step,b.witness.guard);
    // body.human() consumes the loudest movement over (step-per,step].
    // The last five moving steps are part of the 8,220 decision even
    // though the guard has stood still since 8,210.
    eq(b.input.pace,b.step-per<p.arrive?p.pace:'still');
  }
  eq(last.game.steps,stop);near(walk,(stop-base)*speed);
  if(!dash)xy(last).forEach((x,i)=>near(x,p.endXY[i]));
  return {stop,steps:stop-base,samples:rows.length,metres:walk,maxDeviation:error,
    pace:p.pace,end:xy(last),tilt:.5,angle:rows.map(r=>round(r.game.yaw))};
}

export function loss(v,display){
  const h=v.interruption,report=v.log.at(-1),outside=pick(v,h.step-1);
  eq([h.t,h.step,h.catch.steps,h.result.reason,h.result.caughtBy,h.result.jobsFixed],
    [125,7501,0,'caught','listener',1]);
  eq([outside.phase,outside.game.pace,outside.game.hidden,outside.pulses],['night','run',-1,2]);
  eq([report.phase,report.reports.length,report.clock-h.clock],['title',1,3*hz]);
  eq(display.black,[85,120,179].map(k=>['caught',h.step,k]));
  eq(v.beats.slice(previous).filter(b=>b.input.hide>=0),[]);
  return {t:h.t,body:h.step,pre:outside.game.steps,cut:display.black.map(a=>a[2]),
    title:report.clock-h.clock,report:report.reports[0].line};
}

export function shelter(v,p,display){
  const {arrive,grasp,request,begin,hidden,end}=p;
  const hand=[],change=[],fadeOut=[];
  const all=v.log.slice(count).filter(r=>r.game.steps>=arrive);
  for(const r of all){
    const k=r.game.steps;
    eq([r.pulses,r.phase,r.game.tablet,r.game.torch,r.controls.left.buttons[1]],
      [2+Number(k>=request),'night',false,false,Number(k>=grasp&&k<=request)]);
    if(k<begin)eq([r.game.phase,r.game.hidden],['free',-1]);
    if(k>=hidden)eq([r.game.phase,r.game.hidden,r.hide.on,r.player.hidden],['hidden',16,true,'H17']);
  }
  for(const k of interval(grasp-1,request)){
    const r=pick(v,k),on=k>=grasp,spent=k===request;
    eq([r.controls.n,r.cur?.code,r.cur?.mode,r.cur?.open,r.cur?.held,r.cur?.spent],
      [1,'H17','in',true,on,spent]);
    const z=handle[2]-.201*Math.max(0,k-grasp)/(request-grasp);
    r.hand.forEach((q,i)=>near(q,[handle[0],handle[1],z][i]));
    eq(r.cur.need,.2);near(r.cur.d,Math.min(.2,handle[2]-z));
    hand.push([k,r.hand,r.cur.d,on,spent,r.pulses]);
  }
  const pull=pick(v,request);
  eq(pull.last,{code:'H17',mode:'in',kind:pull.cur.kind,open:true,step:request-1});
  eq(v.beats.slice(previous).filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide]),[[begin-1,16]]);
  const rig=r=>[r.rig.x,r.rig.y,r.rig.z,r.rig.yaw];
  let before=pick(v,begin-1);
  eq(display.black.map(([phase,k])=>[phase,k]),interval(begin,hidden-1).map(k=>['night',k]));
  for(const k of interval(begin,hidden)){
    const r=pick(v,k);
    eq([r.controls.n,r.game.hidden,r.wish.turn],[1,16,0]);
    if(k<hidden)eq([r.game.phase,r.veil.cut,r.veil.dark,r.hide.on,r.prompt],['entering',1,1,false,null]);
    if(rig(r).some((q,i)=>q!==rig(before)[i])){
      assert(darkAt(v,r.i),'exposed rig movement at '+k);change.push(k);
    }
    before=r;
  }
  assert(change.length>0&&change.at(-1)<hidden);
  for(const k of interval(hidden,hidden+fade)){
    const r=pick(v,k);
    eq([r.controls.n,darkAt(v,r.i)],[1,false]);
    near(r.veil.cut,Math.max(0,1-(k-hidden+1)/fade),1e-12);
    fadeOut.push([k,r.veil.cut,...v.displays[r.i].eyes.map(e=>e.mean)]);
  }
  // A still rig after entry matters even during the fade. Compare its
  // real pose, not just the endpoint of the body in the simulation.
  for(const r of all.filter(r=>r.game.steps>=hidden)){
    eq(rig(r),rig(before));
    eq(xy(r),xy(before));
  }
  eq([pick(v,hidden).t,pick(v,end).t,end-hidden],[139,144,5*hz]);
  return {arrive,grasp,request,at:hand[1][1],travel:hand[1][1][2]-hand.at(-1)[1][2],
    hand:hash(hand),kind:pull.cur.kind,threshold:pull.cur.need,begin,hidden,end,
    gap:begin-request,black:display.black.length,moved:change.length,lastMotion:change.at(-1),
    firstNoCut:fadeOut.find(r=>!r[1])[0],fade:hash(fadeOut),rig:rig(before)};
}

export async function inspect(mode,dir,ref){
  const p=routes[modes.indexOf(mode)];assert(p);
  const {data:v,record:visit}=record(dir),obs=record(dir,'observations');
  eq(hash(original(v)),hash(obs.data),'changed since collection');
  const net=delivery(v,p),timing=packets(v,p);
  events(v);
  const prefix=match(v,ref),display=screen(v),story=night(v,p),path=travel(v,p);
  const outcome=mode==='dash'?loss(v,display):shelter(v,p,display);
  const photos=await examine(v,dir),view=sight(v,photos);
  const proof={mode,visit,observations:obs.record,commands:v.commands,program:v.program,net,timing,
    prefix,display,story,path,outcome,eyes:view.hash,restores:photos.filter(q=>q.eyes).length};
  return {proof,v,p,photos,view,dir};
}

export function compare(a,b){
  eq([a.v.mode,b.v.mode],modes);eq(a.proof.prefix,b.proof.prefix);
  const stop=a.v.interruption.i;
  const rows=q=>q.v.log.slice(0,stop+1).map(r=>r.controls);
  const l=structuredClone(rows(a)),r=rows(b);
  eq([l[count].left.buttons[3],r[count].left.buttons[3]],[1,0]);
  l[count].left.buttons[3]=0;
  eq(hash(l),hash(r));eq(expanded(l).length,a.v.interruption.step);
  eq(a.v.beats.slice(0,previous),b.v.beats.slice(0,previous));
  const fork=q=>q.v.log.slice(0,count).map(({clock,count,...row})=>[clock-q.v.log[2].clock,row]);
  eq(hash(fork(a)),hash(fork(b)));
  const read=q=>q.v.displays.slice(0,count).map(({clock,count,...row})=>[clock-q.v.log[2].clock,row]);
  eq(hash(read(a)),hash(read(b)));
  eq(a.photos[0].rgb,b.photos[0].rgb);
  return {prefix:hash(fork(a)),display:hash(read(a)),rgb:a.photos[0].rgb,
    joined:hash(r),through:stop,from:base+1,until:a.v.interruption.step,changed:'left.buttons[3]'};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [before,...dirs]=process.argv.slice(2),ref=prior(before);
  assert(dirs.length>=1&&dirs.length<=2);
  const loaded=[];
  for(const dir of dirs){
    const mode=record(dir,'observations').data.mode;
    const q=await inspect(mode,dir,ref);
    loaded.push(q);console.log('Visit',mode,JSON.stringify(q.proof));
    for(const [i,row] of q.view.rows.entries()){
      const f=q.photos[i],r=q.v.log[q.v.shots[i].index];
      console.log('Eyes',mode,row.label,JSON.stringify({at:row.step,rule:r.t,mode:f.actor,
        phase:row.phase,draw:f.drawn,xyz:f.at,projected:f.eyes?.map(e=>e.projected),
        delta:row.delta,pass:row.clears,mean:row.mean,blank:row.black,
        prompt:r.prompt,whole:r.inside?.map(e=>e.whole)}));
    }
  }
  if(loaded.length===2)console.log('Matched',JSON.stringify(compare(...loaded)));
}
