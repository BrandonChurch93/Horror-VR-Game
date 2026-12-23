// R605. Walk the whole tape, not just the two seconds at the cabinet.
// Check against the earlier independent body and rule traces. Observe
// the installed lever after each draw and its input at every body step.
// node tools/lib/trolley-stride-replay.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Texture,TextureLoader} from 'three';
import {engine} from './dock-throw-replay.mjs';
import {hash,sha,hz,rules} from './listener-walk.mjs';
import {follow} from './trolley-pass-check.mjs';
import {modes,schedules} from './trolley-stride-live.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,copy=q=>JSON.parse(JSON.stringify(q));
const part='breaker_lever@J1',asset=JSON.parse(read('data/props.json')).breaker_lever;
const originals={
  one:['7f05d9414dd20fbc31167c789cc11560c9ce428a7ef0f54c0f4a1ae70cc44bb4',
       '89d3882b38c7e783b0eea8712e0c1ce7060bc3ab756c349c2ded48861822eaa0'],
  two:['455d1f79270a17639e643b6595daeb1f4692f944482258440a5b12f8697d0141',
       '00f068132f9013d426ab168b25caaada41595dfe124d8d4c370fde018915875f']
};

// Use the game's normal GLB loader and surface conventions, apart
// from texture decoding. Start with a newly placed mesh on each tape.
async function load(api){
  const root='https://fixture.invalid/',raw=read('public/'+asset.file);
  eq(sha(raw),asset.sha256);
  const {fetch,ProgressEvent}=globalThis,proto=TextureLoader.prototype,restore=proto.loadAsync;
  let requests=0;
  try{
    globalThis.fetch=async r=>{eq(r.url,root+asset.file);requests++;return new Response(raw);};
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o,{type});}};
    proto.loadAsync=async()=>new Texture();
    const models=await api.loadProps({breaker_lever:asset},root);
    eq([requests,models.ids,models.standIns],[1,['breaker_lever'],[]]);
    const b=api.propBody(part);eq(b.parent,models.group);
    eq(b.position.toArray(),[59.74,1.25,2.6]);
    return models;
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=restore;}
}

export async function traceLever(api,p,walk){
  const models=await load(api),poses=[],actions=[],events=[];
  const ref=walk({...api,buildThings(o){
    const things=api.buildThings(o);
    // The original body-only player draws every frame at alpha zero.
    // On contact game.frame stops interpolating job credit: work(j)
    // returns the current count, not the preceding rules update.
    return {...things,show(s,t,drop,walkers,now,alpha){
      return things.show(s,t,drop,walkers,now,s.over?undefined:alpha);
    }};
  },makeFix(o){
    const f=api.makeFix(o);
    o.scene.add(models.group);
    return {...f,frame(a){
      f.frame(a);
      const {pieces,hand}=f.state(),panel=pieces.J1;
      const k=o.game.body.state.steps;
      const grips=o.game.things.grips().filter(g=>g.code==='J1');
      poses.push(copy({k,panel,hand,grips}));
    },step(b,h,flags){
      const use=f.step(b,h,flags),k=b.steps+1;
      if(b.focus?.o?.code==='J1'){
        const a=f.state().pieces.J1;
        eq([a.real,a.drawn,a.kind,a.body,a.told],[true,false,'lever',part,true]);
        eq(use,a.held&&a.under<=XR.fix.slack);
        actions.push({k,closed:flags.closed,grab:flags.grab,use,held:a.held,under:a.under,far:a.far,
          hand:[...h.left.grip],handle:[...a.handle],takes:a.takes,lets:a.lets});
      }
      return use;
    }};
  },makeWay(o){
    const w=api.makeWay(o);
    return {...w,frame(a){
      const value=w.frame(a),s=o.game.session;
      const {P,F,jobs}=s.night;
      events.push(copy({job:jobs.find(j=>j.code==='J1'),dark:F.dark,fixing:P.fixing,exiting:P.exiting}));
      return value;
    }};
  }},p);
  eq(poses.map(x=>x.k),ref.frames.map(x=>x.k));eq(events.length,ref.frames.length);
  return {...ref,poses,actions,atDisplay:events};
}
export async function reference(api,p,walk=follow){
  const ref=await traceLever(api,p,walk);
  const {steps,beats,actions,summary:s}=ref;
  if(originals[p.mode])eq([s.body,s.rules],originals[p.mode],p.mode+' R605 offline hashes');
  if(p.mode==='open'){
    eq(actions,[]);eq(s.changes.at(-1)[2],'hidden');eq(s.steps,6090);
  }else{
    const start=p.labels.reachLever+1,take=actions.find(q=>q.k===start);
    eq(actions.filter(a=>a.closed),[take]);
    eq([take.k,take.grab,take.held,take.use,take.takes],[6771,true,true,true,1]);
    assert(take.far<XR.fix.grip);
    for(const a of actions)eq(steps[a.k-1][9],a.use);
    for(const b of beats.filter(b=>b.step>=start))eq(b.input.fix,steps[b.step-1][9]?0:-1);
  }
  return ref;
}
export function status(ref){
  const {plan:p,summary:s,steps,events,poses,actions,beats}=ref;
  const lift=actions.filter(q=>q.use),grip=actions.find(q=>q.closed);
  const pose=poses.filter(a=>a.k>=p.labels.corner9&&p.payload.marks.includes(a.k))
    .map(({k,panel:f})=>[k,f.held,f.use,f.broken,f.local,f.target,f.handle]);
  const powers=beats.filter(q=>q.input.fix===0).map(q=>q.step);
  const yaw=steps[p.labels.after-1][2],stride=steps.slice(p.labels.runClick-1,p.labels.corner9);
  return {mode:p.mode,tape:p.commands,body:s.body,rules:s.rules,steps:s.steps,calls:s.calls,through:s.t,
    part:asset.sha256,caught:s.result?.catchWhile??null,interactions:s.uses.filter(([k])=>k<6500),
    transitions:s.changes,events:events.filter(q=>q.step>=p.labels.end),turn:yaw,
    running:stride.filter(a=>a[4]==='run').length,grip,active:[lift[0]?.k,lift.at(-1)?.k,lift.length],
    payments:powers,pose,reference:hash([poses,actions,ref.atDisplay])};
}
export function difference(one,two,open){
  eq(one.steps.slice(0,6711),two.steps.slice(0,6711));
  eq(one.steps.slice(0,5895),open.steps.slice(0,5895));
  const a=one.beats.find(q=>q.step===6735),b=two.beats.find(q=>q.step===6735);
  // Path length and direct distance depend on the guard's changed
  // position, even with an identical patrol. Check those separately.
  const before=r=>r.beats.find(q=>q.step===6720).actors[1];
  const {path:pa,direct:da,...node}=before(one);
  const {path:pb,direct:db,...other}=before(two);
  eq(node,other);assert(pa>pb&&pa>=da&&pb>=db);
  eq(a.guardNode,b.guardNode);
  const d=q=>Math.hypot(...q.guard.map((x,i)=>x-node.at[i]));
  const distances=[d(a),d(b)];
  assert(distances.every((x,i)=>Math.abs(x-[da,db][i])<1e-10));
  eq(distances.map(x=>+x.toFixed(5)),[4.51255,4.44589]);
  const gap=Math.hypot(...a.guard.map((x,i)=>x-b.guard[i]));
  assert(Math.abs(gap-rules.player.run/hz)<1e-10);
  eq([a.actors[1].sees,b.actors[1].sees],[false,true]);
  return {distances,gap,threshold:rules.lamp.lampR,before:node.at,cell:a.guardNode,at:a.t};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,2);
  const {api}=await engine(),all=await schedules(),refs=[];
  for(const k of modes){
    const x=await reference(api,all[k]);refs.push(x);
    console.log('Prior path',JSON.stringify(status(x)));
  }
  console.log('Stride delta',JSON.stringify(difference(...refs)));
}
