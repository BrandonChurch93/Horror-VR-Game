// R749. Extend the pinned R748 probe in memory. Keep the old probe
// runnable, including the assertion that reproduces the 204 mm jump.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {handReach} from '../../src/xr/numbers.js';
import {rules,sha,hash} from './listener-walk.mjs';
import {centre} from './caddy-object.mjs';

const eq=assert.deepStrictEqual,base=new URL('./setdown-copy.mjs',import.meta.url);
const pins={
  'setdown-copy.mjs':'81894d7c08aaa1df811dc0eeffdb44f0734c20a1f297fcfa957f4e8f236bd92b',
  'setdown-deck.mjs':'dfb02773f512f6bb6cb31182d1c116d1b4a31b9e621accf59ee006e13e7aebfb',
  'setdown-input.mjs':'baa99d569a5303383f31903d3afa91e70d255b1140e974b9808ef218a7a58380'
};
for(const [file,sum] of Object.entries(pins))eq(sha(read(new URL(file,base))),sum,file);
async function load(file,text){
  const root=new URL(file,base);
  const resolved=text.replace(/( from |import\()'([^']+)'/g,(_,a,id)=>
    a+JSON.stringify(id.startsWith('.')?new URL(id,root).href:import.meta.resolve(id)));
  return import('data:text/javascript;base64,'+Buffer.from(resolved).toString('base64'));
}
function physical(code){
  const replace=(a,b)=>{
    eq(code.split(a).length,2,a);
    code=code.replace(a,()=>b);
  };
  replace('const deck = cartSurface(', 'const deck = regrip(cartSurface(');
  replace(', NEAR, false);',', NEAR, false), NEAR);');
  replace('    deck.grip(s.held);','    const seat = deck.grip(s.held);');
  replace('const from = s.held ?? carry', 'const from = seat ?? s.held ?? carry');
  replace('if (s.held) { m.x = s.held[0]; m.y = s.held[1]; m.z = s.held[2]; }',
    'if (s.held) { const p = seat ?? s.held; m.x = p[0]; m.y = p[1]; m.z = p[2]; }');
  replace('return { state: s, start, step,','return { seat: deck.seat, state: s, start, step,');
  return "import {regrip} from '../../tools/lib/regrip-joint.mjs';\n"+code;
}

// Only the child of the mirrored grip is posed. Keep this as a second
// reversible layer so tearing it down mid-frame restores the bare game.
function fit(setup,under,fingers){
  const {body,b,o,i,hands,pool}=setup,{mesh,state}=under;
  const glove=pool.hands.left,palm=fingers(glove);
  const span=handReach(o.take,rules.hand.use);
  const V=()=>new T.Vector3(),rot=new T.Quaternion(),scratch=V(),scale=V();
  const raw=V(),target=V(),bias=V(),start=V(),path=V();
  const smooth=T.MathUtils.smoothstep;
  let phase='idle',since=0,weight=0,from=0,closed=false;
  let guided=false,straight=false,brim=null,missed=false;
  function cancel(){phase='idle';weight=0;bias.set(0,0,0);}
  function rest(){palm.rest();under.rest();}
  // A straight drop after a complete handoff still has a wide end
  // ring. A sideways swing can also carry that ring through either
  // open palm. Slip the open glove up the shaft before withdrawing it
  // across the rim. Never use the corrected pose as a throwing sample.
  function uncurl(){
    const sideways=Math.hypot(raw.x-target.x,raw.z-target.z);
    const clear=.106; // 59 mm above the handle plus the open palm
    if(!brim){
      if(!guided&&!(straight&&sideways>1e-6))return false;
      if(raw.y-target.y>=clear||target.distanceTo(raw)>.19)return false;
      brim={out:null,start:b.steps};
    }
    cancel();
    const rise=Math.max(raw.y-target.y,Math.min(clear,sideways*1.2,.018*(b.steps-brim.start)));
    if(!brim.out&&rise>=clear)brim.out={p:target.clone().setY(target.y+rise),s:b.steps};
    const t=brim.out?smooth(b.steps-brim.out.s,0,9):0;
    if(t===1){brim=null;return false;}
    if(brim.out){
      path.lerpVectors(brim.out.p,raw,t);
      path.y=Math.max(path.y,target.y+clear);
    }else path.copy(target).setY(target.y+rise);
    glove.group.parent.matrixWorld.decompose(scratch,rot,scale);
    palm.fit(target,rot,1-t,false,1,path);
    state.guide={t,offset:path.distanceTo(raw),joined:false};
    state.mode='over ring';
    return true;
  }
  function sync(){
    if(closed)throw new Error('Detached regrip');
    palm.rest();
    // Read the actual fingers before either visual correction. A squeeze
    // in flight stays a miss after touchdown, even with an active offer.
    const clenched=glove.state.rest>.9;
    under.sync();
    state.guide=null;
    const seat=body.seat(),held=b.holding===i;
    if(held&&seat)mesh.position.fromArray(seat);
    if(!state.raw||!mesh.visible||!glove.group.parent?.visible||b.holding>=0&&!seat){
      cancel();guided=straight=missed=false;brim=null;return;
    }
    raw.fromArray(state.raw);
    target.set(0,centre,0).applyQuaternion(mesh.quaternion).add(mesh.position);
    // Landing must not end a withdrawal partway through. A fresh
    // pickup or disappearance of the controller, on the other hand, can.
    if(held||!o.air&&!brim?.out)brim=null;
    const guarding=(o.air||!!brim)&&uncurl();
    straight=state.mode==='uncurl';guided=held&&!!seat;
    if(guarding)return;
    const offered=o.moved&&!o.air&&!o.restSide&&hands.state.offer===i&&
      Math.abs(o.y-state.deck)<1e-6&&raw.y>target.y&&target.distanceTo(raw)<=span;
    // Do not pull an open hand back down after a release. An empty
    // fist inside the offer marks a retry; it must first open again.
    if(held||!offered)missed=false;
    else if(clenched)missed=true;
    const close=held&&!!seat,approach=close||missed&&!clenched;
    if(!approach&&phase==='idle')return;
    if(close&&raw.distanceToSquared(target)<1e-18){
      // Exact handoff to the older grip once the offset is gone.
      cancel();return;
    }
    const next=approach?'reach':'release';
    if(next!==phase){
      since=b.steps-1;phase=next;start.copy(bias);from=weight;
    }
    // Open over the flange, then close around the narrow rubber. For
    // a very quick second press the hand can still be on its way down.
    // The item belongs to the grip at the accepted step either way.
    const t=smooth(b.steps-since,0,9);
    if(!approach&&t===1){cancel();return;}
    bias.copy(start).lerp(approach?scratch.subVectors(target,raw):scratch.set(0,0,0),t);
    weight=approach?T.MathUtils.lerp(from,1,smooth(t,0,.45)):from*(1-smooth(t,.55,1));
    path.copy(raw).add(bias);
    glove.group.parent.matrixWorld.decompose(scratch,rot,scale);
    const joined=close&&t===1,lip=smooth(path.distanceTo(target),.003,.014);
    palm.fit(target,rot,weight,joined,lip,path);
    state.guide={t,offset:bias.length(),joined};
    state.mode=close?(joined?'carrying':'closing'):approach?'reaching':'opening';
  }
  function remove(){
    if(closed)return;
    palm.rest();under.remove();cancel();closed=true;
  }
  return {mesh,state,rest,sync,remove};
}

export async function copy(){
  // Expose only the older code generators. No global module hooks,
  // rewrites of checked-in files, changes to simulator or new inputs.
  const parent=await load(base,read(base,'utf8')+'\nexport {route,shapes,drawing};\n');
  const body=physical(parent.source()),route=parent.route(),slots=parent.shapes();
  const model=parent.drawing()+'\nexport {fingers};\n';
  const {makeBody}=await load('../../src/game/body.js',body);
  const {buildThings}=await load('../../src/game/things.js',slots);
  const {run}=await load('./caddy-route.mjs',route);
  const {mount,fingers}=await load('./trestle-grip.mjs',model);
  const identity={pins:hash(pins),body:sha(body),joint:sha(read(new URL('regrip-joint.mjs',base))),
    fixture:sha(route),slots:sha(slots),model:sha(model),guide:sha(read(new URL(import.meta.url)))};
  return {identity,makeBody,mount:q=>fit(q,mount(q),fingers),
    run:(pool,rows,opts)=>run({...pool,api:{...pool.api,buildThings}},rows,{...opts,bodyFactory:makeBody})};
}
