// R509. Comparisons on *observed* controllers, not the projected path.
// node tools/lib/amphora-pair.mjs R507_EARLY WALK SNEAK [FAST FAST204 FAST205]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz,dt,per,rules,nav,map,sim} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {pick} from './egress-read.mjs';
import {prior} from './sarcophagus-check.mjs';
import {base,count} from './sarcophagus-route.mjs';
import {verify} from './amphora-check.mjs';
import {modes} from './amphora-live.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,first=Math.ceil(base/per),pot=nav.noise[21];
const gap=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]));
const at=r=>[r.game.x,r.game.z],view=r=>[r.head.x,r.head.y,r.head.z,r.head.yaw,r.head.pitch,r.head.roll];
const around=(a,b)=>Math.abs((a-b+540)%360-180);
function comparedAt(q,k){
  const r=pick(q.v,k),d=q.v.displays[r.i];
  eq(d.body,k);assert(d.aligned);
  assert(around(r.head.yaw,r.game.yaw)<1e-4&&Math.abs(r.head.pitch-r.game.pitch)<1e-4);
  return {r,d};
}

// The recorded XR epoch and the absolute redraw counter can vary by
// machine. Compare elapsed steps, both eyes and the actual game state.
function prefix(q,through){
  const {log,displays,beats}=q.v,rows=[];
  for(const r of log){
    if(r.game.steps>through)break;
    const d=displays[r.i];
    rows.push([r.i,r.clock-log[2].clock,r.game,r.actors,r.pulses,r.controls,r.hand,r.cur,
      r.head,r.rig,r.hide,r.pottery,r.prompt,r.faults,r.lines,r.edge,d.eyes,d.unlike]);
  }
  eq(rows.at(-1)[2].steps,through);
  const ticks=beats.filter(b=>b.step<through);
  return {through,packets:rows.length,ticks:ticks.length,state:hash(rows),decisions:hash(ticks)};
}

// Identical heading and controller tilts in the same direction, but
// different stick magnitudes. Sneak moves half as far per body step.
// Equal feet don't mean equal views. The rendered head follows the
// preceding body pose here; require both alignments independently.
export function crossing(a,b){
  eq([a.p.mode,b.p.mode,a.p.north,b.p.north],['slow','soft',11519,11519]);
  const n=a.p.north,common=prefix(a,n);eq(prefix(b,n),common);
  eq([a.p.clear-n,b.p.clear-n],[36,71]);
  const pairs=[],marks=[],pre=[],post=[],eyePairs=[];
  function follows(q,r){
    const last=pick(q.v,r.game.steps-1);
    assert(gap([r.head.x,r.head.z],at(last))<1e-5,'view vs prior position');
  }
  function compareHeads(left,right){
    const {r:x,d:xd}=comparedAt(a,left),{r:y,d:yd}=comparedAt(b,right);
    follows(a,x);follows(b,y);
    const look=gap(view(x),view(y));assert(look<1e-5);
    if(xd.samePNG===true&&yd.samePNG===true)eyePairs.push([left,right]);
    return look;
  }
  let maxStep=0,maxLook=0,maxAngle=0;
  for(let j=1;j<=Math.floor((b.p.clear-n)/2);j++){
    const left=n+j,right=n+2*j;
    const {r:x,d:xd}=comparedAt(a,left),{r:y,d:yd}=comparedAt(b,right);
    const {r:between}=comparedAt(b,right-1);
    eq(between.controls,y.controls);
    const c=structuredClone(x.controls),d=y.controls;
    const axes=[c.left.axes.slice(2),d.left.axes.slice(2)];
    const speeds=axes.map(u=>Math.hypot(...u));
    for(const [i,u] of axes.entries()){
      assert(Math.abs(speeds[i]-[.95,.5][i])<1e-6);
      assert(u.every(z=>Math.abs(z)>=XR.stick.dead));
    }
    const err=gap(...axes.map((u,i)=>u.map(z=>z/speeds[i])));
    assert(err<1e-6);maxAngle=Math.max(err,maxAngle);
    c.left.axes.splice(2,2,...axes[1]);eq(c,d);
    eq([c.n,x.game.pace,y.game.pace],[1,'walk','sneak']);
    const step=gap(at(x),at(y)),look=compareHeads(left,right-1);
    follows(b,y);
    assert(Math.abs(gap(view(x),view(y))-1/hz)<1e-5,'equal feet but separated heads');
    assert(step<1e-5&&look<1e-5);maxStep=Math.max(maxStep,step);maxLook=Math.max(maxLook,look);
    const prior=left<a.p.inside;
    eq([x.pottery[0].drawn,y.pottery[0].drawn],[prior?'standing':'broken','standing']);
    const both=xd.samePNG===true&&yd.samePNG===true;
    const pair=[left,right,step,look,err,both,xd.eyes.map((e,i)=>e.hash===yd.eyes[i].hash)];
    pairs.push(pair);
    if(both){marks.push([left,right]);(prior?pre:post).push([left,right]);}
  }
  eq([pairs.length,marks.length,pre.length],[35,8,3]);
  eq([pre.at(-1),post[0]],[[11527,11535],[11528,11537]]);
  maxLook=Math.max(maxLook,compareHeads(a.p.clear,b.p.clear));
  eq(eyePairs,[[11528,11536],[11535,11550],[11546,11572],[11555,11590]]);
  return {common,poses:pairs.length,maxStep,maxLook,maxDirectionError:maxAngle,pre,post,eyePairs,
    unpaired:[a.p.clear,b.p.clear],posesHash:hash(pairs)};
}

// The rules hear a bump at the pottery's node, a footstep at the
// player's body, and a hide at the hiding node. Only compare an object
// distance BEFORE the AI moves. The post-step dP in the witness is NOT
// what the Listener heard. The sound board is a cue ledger, not audio.
export function ears(v,p){
  const {listener,noise}=rules;
  const footsteps=[],steps=[],objects=[],alerts=[],breath=[],hidden=[],heard=[];
  const note={walk:listener.hearWalk,run:listener.hearRun,sneak:listener.hearSneak};
  const report={walk:0,sneak:0,run:0};
  const endOf=(a,kind)=>a.filter(x=>x[1]===kind);
  for(const [i,b] of v.beats.entries()){
    if(i<first)continue;
    const w=b.witness,prev=v.beats[i-1].witness,t=w.t;
    eq([t,b.step],[prev.t+dt,t*hz]);
    const now=w.heard===t;
    if(now)heard.push([t,w.hide,w.last]);
    else eq([w.heard,w.hide],[prev.heard,prev.hide]);
    const self=w.sound.filter(s=>s.self);
    assert(self.length<=1);
    for(const s of w.sound){
      if(s.self){
        assert(Object.hasOwn(note,s.what));
        eq([s.byPlayer,s.hide,s.r,s.loud],[true,-1,note[s.what],s.what==='run']);
        footsteps.push([t,s.what]);report[s.what]++;
      }else{
        const jar=s.hide===-1,h=nav.hides[16];
        eq(s,{node:jar?pot.node:h.node,r:jar?noise[pot.reach]:noise.hideEntry,
          loud:jar,byPlayer:true,hide:jar?-1:16});
        const range=sim.dist(prev.node,s.node);
        eq(now,range<=s.r);
        if(now)eq([w.hide,w.last],[s.hide,s.node]);
        objects.push({t,what:jar?pot.code:h.code,from:prev.node,to:s.node,range,r:s.r,
          heard:now,foot:self[0]?.what??null,post:w.dist,mode:w.mode});
      }
    }
    if(now)assert(w.sound.length);
    for(const c of b.sounds){
      if(c.what==='steps'){eq(c.wet,false);steps.push([t,c.pace]);}
      if(c.what==='knocked'){
        const o=map.noise[21];eq(c,{what:'knocked',thing:o.code,kind:o.kind,name:o.name,x:o.x,z:o.y});
        alerts.push([t,c.what]);
      }
      if(['hunt starts','hunt ends','sting'].includes(c.what)&&c.who==='listener')alerts.push([t,c.what]);
      if(c.what==='breath'){
        eq(c.how,w.hidden===16?'held':'fast');
        breath.push([t,c.how]);
      }
      if(c.what==='in hiding'){eq([c.spot,c.noisy],['H17',true]);hidden.push([t,c.what]);}
      if(c.what==='cloth'){eq(c.why,'hide');hidden.push([t,c.what]);}
    }
    for(const key of ['hunt','giveup']){
      const expected=b.events.filter(e=>e.type===key&&e.who==='listener').length;
      eq(b.sounds.filter(c=>c.what===(key==='hunt'?'hunt starts':'hunt ends')&&c.who==='listener').length,expected);
    }
  }
  eq(footsteps,steps);
  const loud=p.id!=='soft',open=p.id!=='fast'||p.mm===205;
  eq(objects.map(o=>o.what),[...(loud?['N22']:[]),...(open?['H17']:[])]);
  eq(hidden,open?['in hiding','cloth'].map(s=>[(p.hidden-1)/hz,s]):[]);
  const t=p.decision/hz;
  if(loud){
    eq([objects[0].t,objects[0].heard,objects[0].foot,objects[0].mode],[t,true,'walk','hunt']);
    eq(endOf(alerts,'knocked'),[[t,'knocked']]);eq(endOf(alerts,'hunt starts'),[[t,'hunt starts']]);
    eq(endOf(alerts,'hunt ends').length,1);
    eq(heard[0],[t,-1,pot.node]);
  }else eq([alerts,heard],[[],[]]);
  const near=v.beats.slice(first).filter(b=>b.witness.hidden===16)
    .reduce((a,{witness:w})=>a&&a.dist<=w.dist?a:w,null);
  const close=near&&{t:near.t,node:near.node,rule:near.at,body:near.guard,graph:near.dist,
    directToBody:gap(near.at,near.guard),mode:near.mode,heard:near.heard,lastHide:near.hide,
    age:near.t-near.heard,memory:listener.memory};
  if(close){
    close.fresh=['hunt','search'].includes(close.mode)&&close.age<=close.memory;
    if(close.lastHide===16&&close.graph<=1.2)eq(close.fresh,false);
  }
  const spans=[];
  for(const [t,how] of breath){
    const b=spans.at(-1);
    if(b&&b[0]===how&&t===b[2]+dt)b[2]=t;else spans.push([how,t,t]);
  }
  return {steps:report,total:steps.length,intervals:hash(steps),objects,alerts,hidden,heard,spans,close};
}

// Full visits from the other workers contain only lossless metadata,
// not the RGB itself. Independently bind the *one* transferred image
// in each case to the correct live display. Do not claim to have read
// every pixel of the other archived images.
export async function handPicture({v,p,dir}){
  const k=p.request,d=pick(v,k),s=v.shots.find(s=>s.step===k);
  const bytes=read(join(dir,'step-'+k+'.webp')),normal=s.frames[0];
  eq([s.index,normal.mask,s.label,sha(bytes)],[d.i,false,'step-'+k,normal.image.webp]);
  const im=sharp(bytes,{failOn:'warning',limitInputPixels:2*v.eye*v.eye}),m=await im.metadata();
  eq([m.format,m.width,m.height],['webp',640,320]);
  const rgb=await im.removeAlpha().raw().toBuffer();
  const eyes=[0,1].map(i=>gl(rgb,v.eye,i)),actual=v.displays[d.i];
  eq([actual.samePNG,actual.eyes,normal.gl,sha(rgb)],[true,eyes,eyes,normal.image.rgb]);
  eq([normal.rig,normal.head,normal.words,normal.frame],[d.rig,d.head,d.lines,d.count+1]);
  eq(s.frames.map(f=>f.mask),[false,true,false]);
  eq(s.frames[2].image.rgb,normal.image.rgb);
  return {k,packet:s.index,bytes:bytes.length,webp:sha(bytes),rgb:sha(rgb),means:eyes.map(e=>e.mean)};
}

export function lastPose(a,b,c){
  eq([a.p.mode,b.p.mode,c.p.mode],modes.slice(2));
  const group=[a,b,c],k=a.p.request;
  const common=prefix(a,k-1),before=pick(a.v,k),i=before.i;
  eq(k,11754);
  const facts=group.map((q,j)=>{
    const {v,p,proof:{grip:g,cover:h}}=q;
    eq([p.request,p.grasp,p.mm,p.startIn,p.hidden],[k,k-12,[201,204,205][j],11761,11836]);
    eq(prefix(q,k-1),common);
    const packet=pick(v,k),all=v.log.map(r=>structuredClone(r.controls)),held=all[i].left;
    eq([packet.i,held.buttons[1],all[i+1].left.buttons[1]],[i,1,0]);
    eq([g.count,g.begin,g.end.spent,h.entered],[13,a.proof.grip.begin,j===2,j===2]);
    const delta=gap(held.pos,before.controls.left.pos)*1000;
    assert(Math.abs(delta-(p.mm-a.p.mm))<.001);
    held.pos=structuredClone(before.controls.left.pos);
    eq(hash(all),hash(a.v.log.map(r=>r.controls)),'additional controller changed');
    eq(hash(v.beats.filter(r=>r.step<p.startIn-1)),hash(a.v.beats.filter(r=>r.step<p.startIn-1)));
    eq(packet.game,before.game);
    assert(g.begin.z<0&&Math.abs(g.stroke-p.mm)<.001);
    eq(g.end.z>=XR.way.pull,h.entered);
    return {mode:p.mode,delta,origin:g.begin.z*1000,stroke:g.stroke,depth:g.end.z*1000,
      margin:g.margin,pulse:packet.cur.spent,issued:g.issued,hidden:h.at??null,through:h.until};
  });
  eq(hash(a.v.beats),hash(b.v.beats));
  return {k,common,threshold:XR.way.pull*1000,only:'left.pos',facts};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [before,...dirs]=process.argv.slice(2);
  assert([2,5].includes(dirs.length));
  const ref=prior(before),rows=[];
  for(const [i,dir] of dirs.entries()){
    const q=verify(dir,ref);eq(q.p.mode,modes[i]);
    const picture=await handPicture(q),hearing=ears(q.v,q.p);
    rows.push(q);
    console.log('Case',JSON.stringify({...q.proof,picture,hearing}));
  }
  const match=crossing(...rows),edge=rows.length===5?lastPose(...rows.slice(2)):null;
  console.log('Crossing',JSON.stringify(match));
  if(edge)console.log('Edge',JSON.stringify(edge));
  console.log('Together',hash([rows.map(q=>q.proof),match,edge]));
}
