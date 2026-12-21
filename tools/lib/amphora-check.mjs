// R509. Check a completed visit without launching the browser. The
// decision at k consumes body steps k-14..k, then draws on step k+1.
// node tools/lib/amphora-check.mjs R507_EARLY WALK [SNEAK]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hz,per,dt,rules,hash,sha,sim,nav,map} from './listener-walk.mjs';
import {target} from './tablet-guard-target.mjs';
import {driver} from './van-xr-live.mjs';
import {packets,events} from './van-xr-read.mjs';
import {original} from './van-entry-read.mjs';
import {examine} from './van-xr-pixels.mjs';
import {record,pick} from './egress-read.mjs';
import {sight,darkAt} from './doorway-observe.mjs';
import {interval,duration,fade} from './doorway-route.mjs';
import {base,count,start,handle,goal} from './sarcophagus-route.mjs';
import {prior,match,screen} from './sarcophagus-check.mjs';
import {route,scriptFor} from './amphora-live.mjs';

const eq=assert.deepEqual,plain=x=>JSON.parse(JSON.stringify(x)),first=Math.ceil(base/per);
const xy=r=>[r.game.x,r.game.z],rig=r=>[r.rig.x,r.rig.y,r.rig.z,r.rig.yaw];
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const near=(a,b,eps=1e-5)=>assert(Math.abs(a-b)<eps,a+' vs '+b);
const h=nav.hides[16],a=map.noise[21],b=map.noise[22];
const hides=p=>p.id!=='fast'||p.mm===205;
const nearest=rows=>rows.reduce((x,y)=>x&&x.dist<=y.dist?x:y,null);
eq([base,count,first,hz,per,dt,duration,fade],[7444,596,497,60,15,.25,75,18]);
eq([h.code,h.entry,h.ex,h.ey,a.code,b.code,a.shards,XR.way.pull],
  ['H17','noisy',...goal,'N22','N23',0,.2]);

export function delivery(v,p){
  eq(v.interruption,null);
  return transport(v,p);
}

// R514 may end in a real catch. Packets() verifies that interruption
// and the whole return to the title; retain the no-catch rule for R509.
export function transport(v,p){
  eq([v.summary,v.mode,v.script,v.query,v.eye],[target,p.mode,target.js,p.query,320]);
  eq([v.version,v.device,v.iwer],['159.0.8154.6','Meta Quest 3',driver]);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  assert(v.card.includes('SwiftShader'));
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq([hash(p.payload.rows),v.commands,v.program],[p.commands,p.commands,sha(scriptFor(p.payload))]);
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

// Travel: check all observed body endpoints AND all positions submitted
// to the rules. No interpolation across a corner. The clipping pass is
// recorded at every body step, including the first and last in range.
export function walk(v,p){
  eq([p.legs.length,p.legs[0].first,p.legs.at(-1).last],[6,base+60*hz+1,p.door]);
  const leg=k=>p.legs.find(l=>l.first<=k&&k<=l.last);
  function targetAt(k){
    const l=leg(k);
    if(!l)return k<p.legs[0].first?start:p.legs.at(-1).to;
    const t=(k-l.first+1)/(l.last-l.first+1);
    return l.from.map((x,j)=>x+t*(l.to[j]-x));
  }
  let error=0,distance=0,last=pick(v,base);
  const steps=[],inside=[],clicks=[];
  function position(k,x){
    const delta=gap(targetAt(k),x);assert(delta<1e-5,'off course at '+k+': '+delta);
    error=Math.max(error,delta);
  }
  position(base,xy(last));
  for(const r of v.log.slice(count)){
    const g=r.game,k=g.steps,l=leg(k);
    if(k>p.door)break;
    const n=k-last.game.steps,pace=l?.pace??'still';
    eq([n,g.phase,g.pace,g.holding,g.torch,g.tablet,g.crouch,r.player.room,r.pulses],
      [r.controls.n,'free',pace,-1,false,false,false,'antiq',2]);
    if(l)assert(k-n>=l.first-1);
    if(r.controls.left.buttons[3])clicks.push(k);
    const d=gap(xy(r),xy(last));near(d,(rules.player[pace]??0)*n/hz);
    position(k,xy(r));distance+=d;last=r;
    if(l?.label==='clip'){
      eq(n,1);near(Math.hypot(...r.controls.left.axes.slice(2)),p.id==='soft'?.5:.95);
      const range=gap(xy(r),[a.x,a.y]);if(range<=r.pottery[0].knock)inside.push(k);
      steps.push([k,g.x,g.z,range,pace]);
    }
  }
  eq(last.game.steps,p.door);eq(inside,interval(p.inside,p.leave));
  eq(clicks,p.id==='fast'?[p.clear+1]:[]);
  for(const t of v.beats.slice(first))if(t.step<p.startIn)position(t.step,t.witness.guard);
  const min=Math.min(...steps.map(q=>q[3]));near(min,p.near);
  assert(gap(xy(last),goal)<.04);
  return {door:xy(last),distance,error,clicks,steps:steps.length,poses:hash(steps),
    entry:inside[0],leave:inside.at(-1),count:inside.length,min,
    approach:steps.find(q=>q[0]===p.inside-1),first:steps.find(q=>q[0]===p.inside)};
}

// Body state, render state, rule consumption and the other table of
// pottery are four independent readings. A thrown jar is not a bump.
export function pottery(v,p){
  const noisy=p.id!=='soft',draw=[],rule=[];
  for(const r of v.log.slice(count-1)){
    const k=r.game.steps,down=noisy&&k>=p.inside;
    eq(r.pottery.length,2);
    for(const [i,o] of r.pottery.entries()){
      const m=i?b:a,broken=!i&&down;
      eq([o.i,o.code,o.kind,o.x,o.z,o.name,o.canThrow,o.air,o.knock,o.on,o.shardsOn],
        [21+i,m.code,'shatter',m.x,m.y,m.name,false,false,.45,m.on,m.shards??m.on]);
      eq([o.as,o.drawn,o.pieces],['copy',broken?'broken':'standing',
        broken?{as:'shape',at:[m.x,m.shards,m.y]}:null],'pottery '+m.code+' at '+k);
    }
    eq(r.game.holding,-1);draw.push([k,r.pottery[0].drawn,r.pottery[1].drawn]);
  }
  for(const t of v.beats.slice(first)){
    const down=noisy&&t.step>=p.decision,bump=noisy&&t.step===p.decision;
    eq([t.input.bumps,t.input.throws,t.holding],[bump?[21]:[],[],-1]);
    eq(t.ceramics,[[21,'N22',down,false,down?p.decision/hz+1e9:0],[22,'N23',false,false,0]]);
    rule.push([t.step,...t.ceramics]);
  }
  const photo=new Set(v.shots.map(s=>s.step));
  for(const k of [p.inside-1,p.inside,p.inside+1,p.decision,p.decision+1,p.leave,p.leave+1])assert(photo.has(k));
  eq([pick(v,p.decision).t,pick(v,p.decision+1).t],[p.decision/hz-dt,p.decision/hz]);
  const onset=draw.find(x=>x[1]==='broken')?.[0]??null;
  eq(onset,noisy?p.inside:null);
  return {onset,decision:noisy?p.decision:null,firstResponse:noisy?p.decision+1:null,
    renders:hash(draw),ceramics:hash(rule),N23:draw.at(-1)[2]};
}

export function night(v,p){
  const n=sim.openNight(structuredClone(rules),null,v.query.seed,{tell:true});
  const states=[],heard=[],actions=[],fixed=[],modes=[],checks=[];
  for(const [i,t] of v.beats.entries()){
    const w=t.witness;
    assert(!n.done);n.tick(structuredClone(t.input));
    const c=n.C[2];eq([c.id,t.step,t.rule,w.t],['listener',per*i,n.step,n.t]);
    const row=[n.t,c.mode,c.node,c.last,c.ep?.player??false,c.heardAt,c.heardHide,
      n.posOf(c),c.dP,n.P.hidden,n.P.entering];
    eq(row,[w.t,w.mode,w.node,w.last,w.player,w.heard,w.hide,w.at,w.dist,w.hidden,w.entering]);
    eq([t.awake,t.events,w.sound,t.caught,t.caseWork],
      [n.C.filter(q=>q.awake).map(q=>q.id),plain(n.told),plain(n.sounds),null,
        plain(n.jobs.filter(j=>j.code==='J7').map(j=>[j.prog,j.fixedAt]))]);
    states.push(row);
    for(const e of n.told)if(e.type==='fixed')fixed.push([n.t,e.job]);
    if(i===first-1){
      eq([n.done,n.P.hidden,!!n.hideOpen[16],!!n.hideOpen[17]],[false,-1,true,false]);
      eq([n.P.px,n.P.py],xy(pick(v,base)));
    }
    if(i<first)continue;
    eq([t.caseWork,t.input.flash,t.input.tablet,t.input.fix,t.input.leave],[[[3,122]],false,false,-1,false]);
    eq(t.ceramics.map(o=>o[4]),[n.nmDone[21],n.nmDone[22]]);
    if(c.heardAt===n.t)heard.push([n.t,c.last,c.heardHide]);
    for(const e of n.told)actions.push([n.t,e.type,e.what??e.who??e.job??null]);
    if(modes.at(-1)?.[1]!==c.mode)modes.push([n.t,c.mode]);
    checks.push({t:n.t,dist:c.dP,mode:c.mode,node:c.node,guardNode:n.P.node,hidden:n.P.hidden,
      heard:c.heardAt,age:n.t-c.heardAt,place:c.heardHide,at:w.at,guard:w.guard});
  }
  eq(fixed,[[122,'J7']]);
  eq([n.t,n.done,n.P.hidden,v.final.phase,v.final.result,v.final.player.hidden],
    [(p.end-1)/hz,false,hides(p)?16:-1,'night',null,hides(p)?'H17':null]);
  const hidden=checks.filter(t=>t.hidden===16);
  const hunt=actions.filter(x=>x[1]==='hunt'),giveup=actions.filter(x=>x[1]==='giveup');
  if(p.id==='soft')eq([heard,hunt,giveup],[[],[],[]]);
  else{
    eq(hunt,[[p.decision/hz,'hunt','listener']]);
    eq(heard[0],[p.decision/hz,nav.noise[21].node,-1]);
    eq(giveup.length,1);
  }
  return {ticks:v.beats.length,states:hash(states),rules:hash(v.beats),inputs:hash(v.beats.map(t=>t.input)),
    fixed,actions,modes,heard,nearest:nearest(checks),cover:nearest(hidden),through:n.t};
}

// Signed depth along the actual way, not distance from the first grip.
// Save the misses, including the 204 mm one, against the very same edge.
export function pull(v,p){
  const {grasp,request,startIn}=p,held=[],open=hides(p);
  const rest=pick(v,grasp-1),start=pick(v,grasp);
  for(const k of interval(grasp-1,request)){
    const r=pick(v,k),c=r.cur,grip=k>=grasp,spent=k===request&&open;
    eq([r.controls.n,r.controls.left.buttons[1],r.phase,r.game.phase,r.pulses],
      [1,+grip,'night','free',2+Number(spent)]);
    eq([c?.code,c.open,c.given,c.mode,c.kind,c.rest,c.way,c.held,c.spent,c.need],
      ['H17',true,true,'in','shut',handle,[0,0,-1],grip,spent,XR.way.pull]);
    eq(xy(r),xy(rest));
    const z=c.rest[2]-r.hand[2],span=XR.way.aside*2;
    const off=span-Math.sqrt(span**2-c.d**2);
    near(Math.abs(c.handle[0]-handle[0]),off,1e-8);near(c.handle[2],handle[2]-c.d,1e-8);
    assert(gap(c.handle,r.hand)<XR.way.hold);
    if(grip){
      near(c.d,Math.min(c.need,Math.max(0,z)),1e-9);
      near(1000*(start.hand[2]-r.hand[2]),k===request?p.mm:201*(k-grasp)/12,.001);
      near(r.hand[0],start.hand[0]);near(r.hand[1],start.hand[1]);
      eq(spent,z>=c.need-1e-9);
      held.push({k,hand:r.hand,z,travel:c.d,spent});
    }
  }
  eq(held.length,13);
  const last=pick(v,request),after=pick(v,request+1);
  eq([after.controls.left.buttons[1],after.cur?.held,after.pulses],[0,false,2+Number(open)]);
  if(open)eq(last.last,{code:'H17',mode:'in',kind:'shut',open:true,step:request-1});
  else eq(last.last,rest.last);
  const issued=v.beats.slice(first).filter(t=>t.input.hide>=0).map(t=>[t.step,t.input.hide]);
  eq(issued,open?[[startIn-1,16]]:[]);
  const begin=held[0],end=held.at(-1);
  return {grasp,request,mm:p.mm,count:held.length,trace:hash(held),begin,end,issued,
    stroke:(end.z-begin.z)*1000,margin:(end.z-XR.way.pull)*1000};
}

export function cover(v,p,display){
  const {door,request,startIn,hidden,end}=p,open=hides(p),frames=v.log.slice(count);
  const from=xy(pick(v,door)),to=[h.x,h.y];
  for(const r of frames){
    const k=r.game.steps,home=open&&k>=hidden,moving=open&&k>=startIn&&!home;
    eq([r.phase,r.pulses,r.game.torch,r.game.tablet,r.game.phase,r.game.hidden,r.player.hidden,r.hide.on],
      ['night',2+Number(open&&k>=request),false,false,home?'hidden':moving?'entering':'free',
        home||moving?16:-1,home?'H17':null,home]);
    if(k>=door&&!home&&!moving)eq(xy(r),from);
  }
  eq(display.black.map(([phase,k])=>[phase,k]),open?interval(startIn,hidden-1).map(k=>['night',k]):[]);
  if(!open)return {entered:false,until:pick(v,end).t};
  let prev=pick(v,startIn-1),distance=0,longest=0;
  const changed=[],levels=[];
  for(const k of interval(startIn,hidden)){
    const r=pick(v,k);
    eq([r.controls.n,r.game.hidden,r.wish.turn],[1,16,0]);
    if(k<hidden)eq([r.veil.cut,r.veil.dark,r.hide.on,r.prompt],[1,1,false,null]);
    if(gap(rig(r),rig(prev))>0){
      assert(darkAt(v,r.i),'exposed rig motion '+k);changed.push(k);
    }
    const d=gap(xy(r),xy(prev));distance+=d;longest=Math.max(d,longest);
    assert(gap(xy(r),to)<=gap(xy(prev),to)+1e-9);prev=r;
  }
  eq(xy(prev),to);near(distance,gap(from,to),1e-8);assert(longest<.02);
  assert(changed.length&&changed.at(-1)<hidden);
  for(const k of interval(hidden,hidden+fade)){
    const r=pick(v,k);
    eq([r.controls.n,darkAt(v,r.i)],[1,false]);
    near(r.veil.cut,Math.max(0,1-(k-hidden+1)/fade),1e-12);
    levels.push([k,r.veil.cut,...v.displays[r.i].eyes.map(e=>e.mean)]);
  }
  for(const r of frames.filter(r=>r.game.steps>=hidden)){
    eq(rig(r),rig(prev));eq(xy(r),to);
  }
  const at=pick(v,hidden).t;
  eq([at,pick(v,end).t,end-hidden],[(hidden-1)/hz,at+20,20*hz]);
  return {entered:true,startIn,hidden,at,distance,longest,moved:changed.length,lastMotion:changed.at(-1),
    black:display.black.length,firstClear:levels.find(r=>!r[1])[0],fade:hash(levels),rig:rig(prev),until:at+20};
}

export function verify(dir,ref){
  const {data:v,record:visit}=record(dir),obs=record(dir,'observations'),p=route(v.mode);
  eq(hash(original(v)),hash(obs.data),'changed since collection');
  const net=delivery(v,p),timing=packets(v,p);events(v);
  const prefix=match(v,ref),display=screen(v);
  eq(prefix.changedEyeReadings,[]);
  const proof={mode:p.mode,visit,observations:obs.record,commands:v.commands,program:v.program,net,timing,
    prefix,display:display.readout,path:walk(v,p),pot:pottery(v,p),story:night(v,p),
    grip:pull(v,p),cover:cover(v,p,display)};
  return {v,p,dir,proof};
}
export async function inspect(dir,ref){
  const q=verify(dir,ref),photos=await examine(q.v,dir),view=sight(q.v,photos);
  Object.assign(q.proof,{eyes:view.hash,restores:photos.filter(q=>q.eyes).length,counts:view.counts});
  return {...q,photos,view};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [before,...dirs]=process.argv.slice(2),ref=prior(before);
  assert(dirs.length);
  for(const dir of dirs){
    const q=await inspect(dir,ref);
    console.log('Visit',q.p.mode,JSON.stringify(q.proof));
    for(const [i,x] of q.view.rows.entries()){
      const r=q.v.log[q.v.shots[i].index],f=q.photos[i];
      console.log('Eyes',q.p.mode,x.label,JSON.stringify({at:x.step,rule:r.t,phase:x.phase,
        mode:f.actor,draw:f.drawn,position:f.at,projected:f.eyes.map(e=>e.projected),
        delta:x.delta,pass:x.clears,mean:x.mean,blank:x.black,prompt:r.prompt,whole:r.inside?.map(e=>e.whole)}));
    }
  }
}
