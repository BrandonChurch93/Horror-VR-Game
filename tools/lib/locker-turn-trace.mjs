// R592. Independent expectations for both saved inputs. The browser is
// authoritative for the picture. Old recordings provide comparisons,
// never a world state, time jump, direction or prescribed game result.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {Vector3,Quaternion,Euler} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {rules,hz,dt,per,sha,hash,map} from './listener-walk.mjs';
import {near,gap} from './return-xr-trace.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {guardAt,hiddenReach} from './listener-geometry.mjs';
import {segment} from './hand-beam-trace.mjs';
import {get,at} from './locker-pair-trace.mjs';
import {edge,grip,slowMark,start} from './locker-dash-route.mjs';
import {itinerary as short} from './locker-pair-live.mjs';
import {pullOnly} from './locker-dash-choice.mjs';
import {itinerary} from './locker-turn-live.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,n=x=>+x.toFixed(6);
const H=map.hides.find(h=>h.code==='H22'),W=XR.way;
const yaw=(x,z)=>Math.atan2(-x,-z)/rad;
const degrees=a=>yaw(a.x,a.z),unit=q=>new Vector3(...q);
const axis=rot=>unit([0,0,-1]).applyQuaternion(new Quaternion(...rot).normalize());
const torch=r=>unit(r.torch.aim).sub(unit(r.torch.pos)).normalize();
const states={take:['3fd5ffaf75dfddefd459748a35f419441f9cb67f425c9d31bb04348644295dea',
  'b9975e143e6694ec83391919ef75d72285d952a8452162ed358f376e325955a4'],
  wait:['e1c43fa1c572421101573c5813630ddc76b662d62027b330a6e7abe6111abdd8',
  '6653ef0bc3c86febd60cd2ae727f886e4cc0badeb19f7d0ba072a2c5d62853fe'],
  locker:['5b5c20ecd8e66a38daa6c267ad15808553f50cf7f49f63edf1c776f64f973359',
  '5ac2ba1938209be5837816c7c7e7ba653f7ff54d8da190d38aea34e7bb824fab']};
eq([hz,per,dt,map.hides.indexOf(H),rules.player.hideEnter,XR.dark.cut,W.pull,start],
  [60,15,.25,21,1.2,.3,.2,34196]);

export function archive(prefix,mode){
  const path=resolve(prefix+'-'+mode,'visit.json.gz');
  eq(realpathSync(path),path);
  const bytes=read(path),v=JSON.parse(gunzipSync(bytes)),pins=states[mode];
  // Archived observers may have been packed away: reconstruct independently.
  // R591 appends the list of reused images AFTER writing the observer.
  const {reuse,...original}=v;
  if(mode==='locker')eq(reuse,undefined);else assert(Array.isArray(reuse));
  eq([v.mode,sha(bytes),sha(packed(strip(original)))],[mode,...pins]);
  eq(v.commands,(mode==='wait'?short(mode):itinerary(mode)).commands);
  return {v,visit:pins[0],observations:pins[1]};
}

// Use the same full simulation, input profile and scene objects as R582.
// The historical driver faces out on admission. Independently specify
// one instruction here: face out upon reaching cover, never on admission.
// Neither change the sealed comparison file nor import an XR drawing loop.
export async function reference(api,p){
  const file=new URL('./vigil-xr-play.mjs',import.meta.url),driver=read(file,'utf8');
  eq(sha(driver),'02838ec4b85a9c0d32c6de864954921706c488bf3495a36b200db11af18cfecd');
  const seam="if(was==='free'&&b.phase!=='free'&&XR.hide.turn&&rules.stage.hide.turn!==false)r.face(lookOut(body.hides[b.hidden]));";
  const step="if(!session.over&&was!=='hidden'&&b.phase==='hidden'&&XR.hide.turn&&rules.stage.hide.turn!==false)r.face(lookOut(body.hides[b.hidden]));";
  eq(driver.split(seam).length,2);
  const code=driver.replace(seam,step).replace(/from '([^']+)'/g,(_,u)=>
    "from '"+(u.startsWith('.')?new URL(u,file).href:import.meta.resolve(u))+"'");
  const {play}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
  return play(api,p);
}

// Do not trust the result alone. Check every rules callback, all three
// patrols, the actual body at each packet and the handle in the office.
export function replay(v,p,ref){
  const {interruption:h}=v,{summary:s}=ref;
  const stop=p.labels['after-j11'],split=Math.ceil(stop/per);
  const err={position:0,angle:0,axis:0};
  function same(a,b,tag,id){
    near(a,b,tag==='angle'?2**-39:tag==='axis'?2**-48:2**-36,id);
    err[tag]=Math.max(err[tag],Math.abs(a-b));return b;
  }
  eq([v.commands,s.tape,h.step,h.t,h.result],[hash(p.rows),p.commands,s.steps,s.t,ref.publicResult]);
  eq([v.beats.length,ref.beats.length,ref.frames.length,ref.watch.length],
    [s.t/dt+1,s.t/dt+1,h.i-1,s.t/dt+1-split]);
  const fixed=[['J3',222.75],['J6',343.5],['J11',v.mode==='take'?565.75:602.5]];
  const clips=[],pulses=[],events=[],changes=[];
  for(const [i,b] of v.beats.entries()){
    const {witness:w,track,step,rule,phase,input,events:told,sounds,bucket,open,direct,guardNode,jobs}=b;
    const {t,guard,hidden,entering,mode,at,dist,heard,sound:noise,last:goal,node,player:by,hide}=w;
    const id='rules '+i;
    eq([step,t,b.holding,b.options,b.sentry,open],[i*per,i*dt,-1,[0,1,1],[1,0],[1,0]],id);
    eq(track,ref.creatures[i],id+' patrols');eq(b.awake,track.filter(a=>a[1]).map(a=>a[0]));
    const observed=structuredClone({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,noise,
      goal,node,by,hide,direct,guardNode,events:told,sounds,input,bucket,open,jobs}),target=ref.beats[i];
    // The first night callback is the session's initial view, before
    // the first tracked step. Both traces must omit the wrist fields.
    for(const k of ['fup','fh','ftall'])
      eq([Object.hasOwn(input,k),Object.hasOwn(target.input,k)],[i>0,i>0],id+' '+k+' present');
    for(const k of i?['x','y','fx','fy','fup']:['x','y','fx','fy'])
      observed.input[k]=same(input[k],target.input[k],k.startsWith('f')?'axis':'position',id+' '+k);
    for(const k of [0,1])observed.guard[k]=same(guard[k],target.guard[k],'position',id+' feet');
    for(const k of ['direct','dist'])observed[k]=same(observed[k],target[k],'position',id+' '+k);
    eq(observed,target,id+' inputs, events and cues');
    if(i>=split){
      eq(b.watch,ref.watch[i-split],id+' senses');
      eq([jobs,b.recorder.blind,b.watch.office,input.leave,input.tablet,input.throws,input.bumps,input.lures],
        [fixed,false,1,false,false,[],[],[]],id+' repaired office');
      for(const e of told)events.push({step,t,...e});
    }
  }
  for(const a of ref.frames){
    const r=v.log[a.i],g=r.game,id='body '+a.k;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],id);
    for(const k of ['x','z'])same(g[k],a[k],'position',id+' '+k);
    for(const k of ['yaw','pitch'])same(g[k],a[k]/rad,'angle',id+' '+k);
    if(r.phase!=='night')continue;
    const prev=v.log[a.i-1];
    if(r.pulses!==prev.pulses)pulses.push([a.k,r.pulses]);
    if(g.phase!==prev.game.phase)changes.push([a.k,r.t,g.phase]);
    if(a.k<stop)continue;
    for(const k of ['pulses','last','near','bar','cur','inner'])eq(r[k],a[k],id+' '+k);
    if(a.panel){
      assert(r.panel);const turn=same(r.panel.turn,a.panel.turn,'angle',id+' hinge');
      eq({...r.panel,turn},a.panel,id+' leaf');
    }else eq(r.panel,null);
    eq([g.prompt??'',r.lines.join(' | ')||null,r.player.room],[a.prompt??'',r.prompt,'office'],id+' words');
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);
      if(!r.inside.every(e=>e.whole))clips.push([a.k,...r.inside.map(e=>e.whole)]);
    }
  }
  // The replay records the exact movement step. The display reports the
  // last step in its input packet. H13's first entry and first hidden
  // step both precede that boundary by one step, in both recordings.
  const displays=s.changes.map(([k,t,phase])=>{
    eq(k,t*hz+1,'change must follow the rule callback');
    const next=p.timeline.find(row=>row.k>=k);
    assert(next&&next.i>0&&p.timeline[next.i-1].k<k);
    eq(next.k-p.timeline[next.i-1].k,p.rows[next.i].n);
    return [next.k,t,phase];
  });
  eq(displays.map(([k],i)=>k-s.changes[i][0]),[1,1,...Array(12).fill(0)]);
  eq(changes,displays);eq(v.beats.at(-1).caught,s.result.catchWhile??null);
  eq(pulses.at(-1),[v.mode==='take'?p.labels.commit:p.labels['pull-last'],7]);
  return {steps:s.steps,t:s.t,body:s.body,rules:s.rules,callbacks:hash(v.beats),patrols:hash(ref.creatures),
    total:v.beats.length,events,changes,transitions:s.changes,pulses,clips,fixed,err};
}

// The old catch interrupts its controller packet before the new one does.
// Compare controller readbacks only up through that packet, never the
// animation controls appended after the end of each night.
export function prior(v,p,old,wait){
  const {v:a,visit,observations}=old,take=v.mode==='take';
  for(const k of ['first','before','device','query','iwer','card','version','commands'])eq(v[k],a[k],k);
  const end=take?a.interruption.i+1:v.log.length;
  const controls=x=>x.log.slice(0,end).map(r=>r.controls);
  eq(hash(controls(v)),hash(controls(a)),'controller difference');
  const last=take?p.labels.threshold:Infinity;
  const patrol=x=>hash(x.beats.filter(q=>q.step<=last).map(q=>[q.track,q.events,q.jobs]));
  eq(patrol(v),patrol(a),'different patrol or event before admission');
  const before=x=>hash(x.log.slice(0,185).map(q=>[q.controls,q.game,q.head,q.rig,q.torch]));
  eq(before(v),before(a),'different first approach');
  const matching=[],changed=[];
  for(const shot of v.shots){
    const previous=a.shots.find(s=>s.label===shot.label);
    if(!previous)continue;
    if(take&&shot.step>p.labels.threshold)continue;
    eq(shot.step,previous.step);
    const rgb=s=>s.frames.map(f=>f.image.rgb);
    (hash(rgb(previous))===hash(rgb(shot))?matching:changed).push(shot.label);
  }
  const base={visit,observations,matchedInputs:end,controls:hash(controls(v)),first:before(v),
    callbackCount:v.beats.filter(b=>b.step<=last).length,history:patrol(v),matching,changed};
  if(!take){
    eq([v.final.result,v.log.at(-1).reports],[a.final.result,a.log.at(-1).reports]);
    eq(matching.length+changed.length,v.shots.length);return base;
  }
  eq([changed,matching.length],[[],11]);
  const {v:w}=wait,delta=pullOnly(short('wait'),p),difference=[];
  for(const r of v.log.slice(0,v.interruption.i+1)){
    const q=w.log[r.i].controls,got=r.controls;
    eq(got,{...q,left:{...q.left,pos:got.left.pos}},'not the same two sticks and wrist');
    const d=gap(got.left.pos,q.left.pos);
    if(d)difference.push([p.timeline[r.i].k,d]);
  }
  eq(difference,delta);eq([w.final.t,w.final.result.win,w.final.result.hides],[rules.night-dt,true,3]);
  const then=at(a,p.labels.cross),now=at(v,p.labels.cross);
  eq([then.controls,then.veil],[now.controls,now.veil]);
  const beam=r=>[degrees(axis(r.controls.right.rot)),r.rig.yaw,degrees(torch(r))].map(Math.round);
  eq([beam(then),beam(now)],[[-76,-40,-116],[-76,135,59]]);
  eq([a.final.t,a.beats.at(-1).caught,a.final.result.hides,v.final.t-a.final.t],[575.75,'getting in',3,1.25]);
  return {...base,earlier:beam(then),current:beam(now),shorter:wait.visit,difference,was:a.final.result,
    delay:v.final.t-a.final.t};
}

// Check the start and the end of EVERY shelter visit, not just the
// locker. The previous picture must be fully covered. The first picture
// showing the room must already look along the opening. No extra blackout.
export function turns(v,old){
  const changes=[],log=v.log;
  for(const r of log.filter(a=>a.phase==='night'&&a.game.phase==='entering')){
    const a=log[r.i-1],k=r.game.steps,code='H'+(r.game.hidden+1);
    eq([r.veil.cut,r.veil.dark,r.hide.on,r.controls.right.axes[2]],[1,1,false,0],code+' entry '+k);
    near(r.rig.yaw,a.rig.yaw,1e-6,code+' unexpected turn '+k);
    if(a.game.phase==='entering')continue;
    eq(a.game.phase,'free');
    const first=log.find(q=>q.i>r.i&&q.game.phase!=='entering'),last=log[first.i-1];
    const open=log.find(q=>q.i>=first.i&&q.veil.dark<1);
    eq([first.game.phase,first.player.hidden,first.hide.on,last.veil.dark,open.i],
      ['hidden',code,true,1,first.i],code+' first opening');
    eq([first.controls.right.axes[2],first.game.steps-k],[0,Math.ceil(rules.player.hideEnter/dt)*per]);
    near(first.veil.cut,Math.max(0,1-first.controls.n/(hz*XR.dark.cut)),1e-10,code+' fade');
    // The shell stores radians, but src/xr/index.js exports BOTH angles in degrees.
    near(Math.sin((first.head.yaw-first.hide.look)*rad),0,2e-5,code+' look');
    assert(Math.cos((first.head.yaw-first.hide.look)*rad)>0,code+' wrong half-turn');
    const was=old.log[r.i];
    eq([was.game.steps,was.game.phase,was.veil.dark],[k,'entering',1]);
    if(code!=='H22'||v.mode==='locker'){
      const prev=old.log[first.i];
      eq([prev.game.steps,prev.veil,prev.hide.on],[first.game.steps,first.veil,true]);
      near(prev.rig.yaw,first.rig.yaw,2e-5,code+' facing after fade');
    }
    changes.push({code,enter:k,first:first.game.steps,admission:n(was.rig.yaw),rig:n(r.rig.yaw),
      out:n(first.rig.yaw),head:n(first.head.yaw),fade:n(first.veil.dark)});
  }
  eq(changes.map(a=>[a.code,a.first]),[['H13',7922],['H9',14941],['H11',21241],
    ['H22',v.mode==='take'?34591:37036]]);
  for(const r of log.filter(q=>q.phase==='night'&&q.game.phase==='exiting')){
    near(r.rig.yaw,log[r.i-1].rig.yaw,1e-6,'exit turn '+r.game.steps);
  }
  return changes;
}

// Integrate the right stick from the recorder. The headset can look in
// a different direction from the hand. Check the hand itself and the
// actual Three spotlight rather than trusting that either one was held.
export function lamp(v,p){
  const L=p.labels,stop=get(v,p,'brake'),hide=L['last-cover'],q0=stop.controls.right;
  const meter=m=>hash([m.root,m.mesh,m.bones]),samples=[],errors={lamp:0,axis:0,signal:0,rig:0};
  const parked=meter(stop.meter);
  // R99: the light source, but not its direction, moves beyond the
  // closed cabinet when the glove enters its 5 cm margin. H22 looks
  // straight toward -Z. Derive the location from the actual locker.
  const box=map.furn.find(f=>f.id===H.obj),shifted=[];
  eq([box.shape,H.ex,H.ey<H.y,box.x0<=H.x&&H.x<=box.x1,box.y0,box.y1,rules.stage.hide.lightPast,
    rules.stage.hide.lightOff],['rect',H.x,true,true,39.15,39.85,.3,true]);
  const front=Math.max(H.ey,box.y0-rules.stage.hide.lightPast);
  eq([hide,L.slat,front],[34591,34592,38.85]);
  const check=(key,err,id)=>{near(err,0,2e-6,id+' '+key);errors[key]=Math.max(errors[key],Math.abs(err));};
  const rows=v.log.slice(p.split-1,v.interruption.i);
  let heading=54,last=[rows[0].game.x,rows[0].game.z],dist=0,steps=0;
  for(const r of rows){
    const {controls:q,rig,game:g,meter:m,torch:l}=r,k=g.steps,inside=k>=hide;
    const stick=-q.right.axes[2]*XR.turn.smooth/hz;
    if(k>start&&k<=L.brake){
      eq([q.n,q.left.buttons[3],q.right.axes[2],g.phase,g.pace,g.crouch],[1,0,-.1875,'free','sneak',false]);
      const d=gap(last,[g.x,g.z]);near(d,rules.player.sneak/hz,1e-8,'left stick '+k);
      last=[g.x,g.z];dist+=d;steps++;
    }else if(k>start)eq([q.left.axes.slice(2),q.right.axes.slice(2)],[[0,0],[0,0]],'neutral '+k);
    heading+=stick*q.n;
    // XR reads the incoming wrist, then advances the body. The first
    // picture from cover is already looking out. The next input read
    // sees entering -> hidden and invokes R86 (flashlight off).
    const render=inside?0:heading-stick,id='beam '+k,on=k< L.slat;
    check('rig',rig.yaw-render,id);
    eq([r.phase,g.torch,l.on,m.on,r.wish.flashlight,m.pos,m.aim,r.actors[0].lit],
      ['night',on,on,on,on,l.pos,l.aim,!inside],id);
    const rot=new Euler(0,render*rad,0,'YXZ'),pos=unit(q.right.pos).applyEuler(rot).add(unit([rig.x,rig.y,rig.z]));
    const ray=axis(q.right.rot).applyEuler(rot),observed=torch(r);
    if(!inside)eq(meter(m),parked,id+' Statue moved while lit');
    if(g.phase!=='free'&&pos.x>=box.x0-.05&&pos.x<=box.x1+.05&&pos.z>=box.y0-.05&&pos.z<=box.y1+.05){
      shifted.push(k);pos.set(H.x,pos.y,front);
    }
    check('lamp',pos.distanceTo(unit(l.pos)),id);check('axis',ray.distanceTo(observed),id);
    const input=axis(q.right.rot).applyEuler(new Euler(0,(k>hide?0:heading)*rad,0,'YXZ'));
    check('signal',input.distanceTo(unit(r.intent.beam.dir).normalize()),id);
    if(k>=L.brake)near(degrees(observed)+stick,inside?-76:59,2e-5,id+' world yaw');
    if(k>=L.brake){
      eq([q.right.rot,q.right.buttons,q.left.buttons[0]],[q0.rot,Array(7).fill(0),0],id+' raw wrist and triggers');
      near(degrees(axis(q.right.rot)),-76,2e-5,id+' local wrist');
      samples.push({k,t:r.t,rig:n(rig.yaw),head:n(r.head.yaw),torch:l.on?n(degrees(torch(r))):null,
        on:l.on,held:r.actors[0].lit,fade:n(r.veil.dark),phase:g.phase});
    }
  }
  eq([steps,n(dist),n(heading),samples.at(-1).k],[288,4.8,135,L['look-out-1']]);
  eq(shifted,[34548,34561,34576,34588,34591,34592,34607]);
  near(gap(last,[slowMark[0],slowMark[2]]),0,1e-9,'stopping point');
  return {steps,dist:n(dist),last,parked,checked:rows.length,errors,shifted,front,samples};
}

export function handle(v,p){
  const L=p.labels,a=get(v,p,'threshold'),duration=rules.player.hideEnter*hz,span=Math.ceil(duration/per)*per;
  const pivot=[grip[0]-2*W.aside,grip[1],grip[2]],rows=[],entry=[],inside=[];
  const tags=['offer','grasp','arc-50','arc-100','arc-150','arc-199','commit','open-hand','threshold'];
  let depth=0;
  for(const [i,tag] of tags.entries()){
    const r=get(v,p,tag),{cur:c,controls:q,panel,bar,hand}=r;
    const down=i>0&&i<=6,spent=i>=6,mm=[0,0,50,100,150,199,201,201,201][i];
    eq([r.game.phase,c.code,c.kind,c.mode,c.given,c.rest,c.open,c.need,c.held,c.spent,q.left.buttons[1],
      r.near,r.pulses,r.fit.leftShown,r.fit.rightShown,r.prompt],['free','H22','shut','in',true,grip,true,W.pull,
      down,down&&spent,+down,true,6+Number(spent),true,true,'Left grip on the edge, pulled open: hide in here (Office locker)'],tag);
    near(gap(hand,edge(mm/1000)),0,2e-6,tag+' left glove');
    if(spent)eq(r.last,{code:'H22',mode:'in',kind:'shut',open:true,step:L.commit-1});
    depth=down?Math.min(mm/1000,W.pull):Math.max(0,depth-q.n/hz*W.pull/W.back);
    near(c.d,depth,2e-6,tag+' displacement');
    const end=edge(c.d),centre=pivot.map((x,j)=>(x+end[j])/2);
    near(Math.max(gap(bar,end),gap(c.handle,end),gap(panel.at,centre),
      Math.abs(gap(bar,pivot)-2*W.aside)),0,1e-12,tag+' hinge');
    near(panel.turn,Math.asin(c.d/(2*W.aside))/rad,1e-9,tag+' panel');
    rows.push([tag,r.game.steps,mm,n(c.d*1000),c.spent,r.pulses]);
  }
  eq([duration,span,L.threshold,L['last-cover']],[72,75,34515,34591]);
  for(const r of v.log.slice(a.i+1,v.interruption.i)){
    const {game:g,player:q,hide,controls}=r,k=g.steps,u=Math.min(1,(k-L.threshold)/duration),covered=k>L.threshold+span;
    const pos=[a.game.x+u*(H.x-a.game.x),a.game.z+u*(H.y-a.game.z)];
    near(gap([g.x,g.z],pos),0,1e-12,'movement '+k);
    eq([g.phase,g.pace,controls.left.buttons[1],r.pulses,hide.on,q.hidden,g.torch,g.tablet,r.bar,r.panel],
      [covered?'hidden':'entering','still',0,7,covered,covered?'H22':null,k<L.slat,false,null,null],String(k));
    if(covered){
      eq(r.prompt,'Left grip on the edge, pushed open: get out');
      if(k===L['last-cover'])eq(r.cur,null);else eq([r.cur.mode,r.cur.d,r.cur.held],['out',0,false]);
      inside.push([k,r.t,n(r.veil.dark)]);
    }else{
      eq([r.veil.dark,r.prompt],[1,null]);
      if(k===L.cross){
        // The last read before moving inside still has the released
        // handle on its return spring. Both meshes are already gone.
        const d=depth-controls.n/hz*W.pull/W.back;
        const {handle:point,...rest}=r.cur,{handle:prior,...outgoing}=a.cur;
        eq(rest,{...outgoing,d});
        near(gap(point,edge(d)),0,1e-12,'released hinge');
        eq([r.near,r.cur.held,r.cur.spent],[true,false,false]);
      }else eq([r.cur,r.near],[null,false]);
      entry.push([k,r.t,g.x,g.z]);
    }
  }
  eq(inside,[[34591,576.5,n(15/18)],[34592,576.5,n(14/18)],[34607,576.75,0]]);
  return {rows,entry,inside,span,duration};
}

// Check each rule tick from the end of the third repair. Being in the
// cone, being lit, being seen and knowing which locker to open are
// separate tests. A hidden guard cannot freeze the Statue with a ray.
export function witness(v,p){
  const first=Math.ceil(start/per),L=p.labels,begin=L.threshold;
  const lock=begin+Math.ceil(rules.player.hideEnter/dt)*per,commands=[],held=[],seen=[],events=[],steps=[],hits=[];
  eq([first,lock,hiddenReach],[2280,34590,1.2]);
  for(let i=first;i<v.beats.length;i++){
    const b=v.beats[i],k=i*per,{watch:w,input,track}=b,t=i*dt,admitted=k>=begin,hidden=k>=lock;
    const before=v.beats[i-1].track[0][4],now=track[0][4],[node,x,y]=guardAt(...b.witness.guard,admitted?21:-1);
    const [saw,lit,path,direct,knows]=w.seen[0],ray=segment({...input,x,y},before);
    eq([k,w.t,w.room,w.office,w.hidden,knows,b.recorder.lit,b.recorder.range,input.flash],
      [b.step,t,node,1,hidden?21:-1,hidden?21:-1,lit,path,k<=lock],'office '+t);
    eq(lit,!hidden&&ray.lit,'hold '+t);
    near(direct,Math.hypot(now[0]-x,now[1]-y),1e-10,'distance '+t);
    if(admitted){
      near(w.entering,rules.player.hideEnter-(Math.min(k,lock)-begin)/hz,1e-10,'timer '+t);
      near(yaw(input.fx,input.fy),k>lock?-76:59,2e-5,'aim '+t);
      eq([saw,lit,track[0][2]],[!hidden,!hidden,hidden?'open':'chase'],'pursuit '+t);
    }
    if(input.hide>=0)commands.push([k,input.hide]);
    if(saw)seen.push(t);
    if(lit){eq(now,before,'Statue moved while lit: '+t);held.push(t);}
    const contact=hidden&&knows===21&&!lit&&path<=hiddenReach;
    eq(b.caught,contact?'hidden':null,'contact '+t);
    if(contact)hits.push(t);
    if(k>=begin){
      for(const e of b.events)events.push([t,e]);
      steps.push({k,t,hidden,saw,lit,knows,contact,path,direct,at:now,angle:ray.angle,clear:ray.clear});
    }
  }
  eq(events,[[576.5,{type:'found',who:'statue',hide:'H22',how:'saw you get in'}],
    [576.5,{type:'hide',hide:'H22',forced:true}],[577,{type:'caught',who:'statue'}]]);
  eq([commands,held[0],held.at(-1),held.length,hits],[[[begin,21]],570,576.25,26,[577]]);
  eq(v.beats.flatMap(b=>b.sounds.filter(s=>s.what==='in hiding'&&s.spot==='H22').map(s=>[b.witness.t,s.noisy])),
    [[576.5,true]]);
  return {commands,held,seen,events,steps,hits};
}
