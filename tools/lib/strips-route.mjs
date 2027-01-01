// R754. The H5 exit, the sprint through three doors and the J8 repair
// are a single visit. Run the R753 player against the four rooms it now
// visits after the pickup. No browser, force-use bit or substitute clock.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {gloves} from './pintle-hands.mjs';
import {map,rules,per,sha} from './listener-walk.mjs';
import {ownThings} from '../../src/game/own.js';
import {XR} from '../../src/xr/numbers.js';
import {run} from './tins-route.mjs';
import {first,motion,offset,wrist} from './wrist-route.mjs';
import {tape} from './tins-input.mjs';
import {leave} from './strips-input.mjs';

const eq=assert.deepStrictEqual,json=f=>JSON.parse(read(f));
const V=(...a)=>new T.Vector3(...a),Q=(...a)=>new T.Quaternion(...a);
const turn=Q().setFromAxisAngle(V(0,1,0),-Math.PI/2);
const grip=p=>V(...p.pos).add(V(...offset).applyQuaternion(Q(...p.rot)));
const pose=(p,q,x)=>{
  p.rot=q.toArray();
  p.pos=x.clone().sub(V(...offset).applyQuaternion(q)).toArray();
};
const clean=v=>JSON.parse(JSON.stringify(v));

export async function museum({storage=false,armour=false}={}){
  // R758 goes back through D2. Earlier visits keep their exact asset
  // list and scene traversal order; register J4 only for this extension.
  const ids=['workshop','corridor','antiq','paintings'];
  if(storage)ids.push('storage');
  // R760 follows the same guard on to the wall keypad. Don't change
  // the mesh order or registration table for the earlier recordings.
  if(armour)ids.push('armour');
  const hands=await gloves();
  const api=Object.assign({},...await Promise.all(['world/props','world/copies','world/rooms',
    'game/things','creatures/standins','xr/way','xr/hide','xr/fix','xr/hands'].map(p=>import('../../src/'+p+'.js'))));
  const records=json('data/rooms.json'),all=json('data/props.json');
  const rooms=Object.fromEntries(ids.map(id=>[id,records[id]]));
  const items=Object.fromEntries(Object.entries(all).filter(([k,p])=>k==='torch'||p.place.some(o=>ids.includes(o.room))));
  // loadProps replaces the table of bodies. Register everything in one
  // call, including thrown things, the fire doors and the actual latch.
  const base='https://fixture.invalid/',assets=[...Object.values(rooms),...Object.values(items)];
  const files=new Map(assets.map(p=>[base+p.file,p]));
  assert(files.delete(base+items.torch.file)); // Placement stays in the manifest; the lamp is built in memory.
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,load=proto.loadAsync;
  try{
    globalThis.fetch=async req=>{
      const f=files.get(req.url);assert(f,req.url);files.delete(req.url);
      const b=read('public/'+f.file);eq([b.length,sha(b)],[f.bytes,f.sha256]);return new Response(b);
    };
    globalThis.ProgressEvent??=class{constructor(t,p){Object.assign(this,p);}};
    proto.loadAsync=async()=>new T.Texture();
    const room=await api.loadRooms(rooms,base,{plain:true,baked:false});
    const props=await api.loadProps(items,base);
    eq(files.size,0);eq(props.standIns,[]);eq(room.ids.slice().sort(),ids.slice().sort());
    const own=ownThings(rooms,room.ids,map,rules.stage.switchAt);
    eq([own.waiting,own.refused],[[],[]]);
    eq(own.by.get('J8').move.map(m=>m.name),['window_leaf@J8','window_latch@J8']);
    if(storage)eq(own.by.get('J4').move.map(m=>m.name),['valve_wheel@J4']);
    if(armour)eq(own.by.get('J6').move.map(m=>m.name),
      ['1','5','9','enter'].map(n=>'reset_key_'+n+'@J6'));
    return {api,room,props,hands,own,assets:assets.map(p=>[p.file,p.sha256])};
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=load;}
}

// Rotate local samples, not the rig. The old window replay had the
// player turned 180 degrees. After turning to H5 the rig is at -90.
// The pads keep their own origins and neither physical stick is swapped.
function orient(row,height){
  const r=structuredClone(row);
  eq([r.head.slice(0,3),r.left.axes.slice(2),r.right.axes.slice(2)],
    [[0,tapeHeight,0],[0,0],[0,0]]);
  // Keep the Workshop player's eye height. In free standing play
  // both recordings use the same floor under the controller grips.
  r.head[1]=height;
  r.head.splice(3,4,...Q(...row.head.slice(3)).premultiply(turn).toArray());
  for(const name of ['left','right']){
    const p=row[name];pose(r[name],Q(...p.rot).premultiply(turn),grip(p).applyQuaternion(turn));
    assert(grip(r[name]).applyQuaternion(turn.clone().invert()).distanceTo(grip(p))<1e-6);
  }
  return r;
}
const hand=first('J8'),leaf=hand.approach.slice(-27),tapeHeight=leaf[0].head[1];
eq([offset,hand.span,hand.degrees,leaf.reduce((n,r)=>n+r.n,0)],[tape.offset,4*per,75,11*per]);
export function plan(options){
  const p=leave(options),{rows,marks:m}=p,how=options.repair;
  if(!how)return p;
  assert(m.window&&!options.hold&&['turn','still','open'].includes(how));
  let k=m.end;
  const send=(r,name)=>{
    rows.push(r);k+=r.n;if(name)m[name]=k;
  };
  const old=rows.at(-1),aim=row=>orient(row,old.head[1]),target=aim(leaf[0]);
  // Spend the last part of the neutral stop reaching the free edge.
  // Use one head/hand sample per step for the transition.
  eq(old.head.slice(0,3),target.head.slice(0,3));
  m.stop=k;
  const n=2*per+(per-k%per)%per;
  for(let j=1;j<=n;j++){
    const r=structuredClone(old),t=T.MathUtils.smoothstep(j/n,0,1);
    r.head.splice(3,4,...Q(...old.head.slice(3)).slerp(Q(...target.head.slice(3)),t).toArray());
    for(const a of ['left','right'])
      pose(r[a],Q(...old[a].rot).slerp(Q(...target[a].rot),t),grip(old[a]).lerp(grip(target[a]),t));
    send(r);
  }
  m.aligned=k;eq(k%per,0);
  for(const [j,raw] of leaf.entries()){
    const r=aim(raw);
    if(how==='open')r.left.buttons[1]=0;
    send(r,j===0?'edge':j===24?'shut':j===25?'off':j===26?'latch':null);
  }
  for(const [j,raw] of motion(hand).entries()){
    const r=aim(how==='still'?wrist(hand,raw.n,0,!!raw.left.buttons[1]):raw);
    if(how==='open')r.left.buttons[1]=0;
    send(r,j===0?'close':j===12?'turned':j===13?'release':null);
  }
  eq(k-m.aligned,11*per+hand.span+2+2*per);
  // Optional neutral follow-through: keep reading the normal night,
  // including new patrols, on both the repaired and unrepaired visits.
  m.rest=k;
  const linger=options.linger??0;
  assert(Number.isSafeInteger(linger)&&linger>=0);
  for(let i=0;i<linger;i+=per)send({...rows.at(-1),n:Math.min(per,linger-i)});
  m.end=k;
  return p;
}

// Keep the ordinary room ownership, adoption and drawing paths. The
// mask is rendered in world space, planted once at the resting eye.
export async function visit(pool,options,observe,each){
  const {api,own,room}=pool,p=plan(options);
  // This harness creates a fresh game for each tape but shares the loaded
  // models. Do not give buildThings the previous game's last open angle as
  // a new home. The normal page retains one buildThings across nights.
  const checkHomes=()=>{
    for(const line of own.by.values())for(const {name} of line.move??[]){
      const part=api.propBody(name);
      eq([...part.position.toArray(),...part.quaternion.toArray()],part.userData.home,name);
    }
  };
  checkHomes();
  let hide,fix,things;
  const bound={...api,
    buildThings:o=>(things=api.buildThings({...o,own,finished:room.ids})),
    makeFix:o=>(fix=api.makeFix(o)),
    makeHide:o=>(hide=api.makeHide({...o,view(kind){
      const h=rules.stage.hide,v=(h.byKind&&h.views?.[kind])||h;
      return {dim:v.dim??XR.hide.dim,band:v.band??null,upright:!!v.upright,fov:rules.hand.fov};
    }})),
    makeWay(o){
      const w=api.makeWay({...o,opening:hide.state});
      return {...w,frame(a){
        w.frame(a);
        const spot=a.b.phase==='hidden'?o.game.body.hides[a.b.hidden]:null;
        hide.frame({spot,eye:spot?.eye??a.b.eye});
      }};
    }};
  try{
    const r=await run({...pool,api:bound},p.rows,{hand:options.hand,each,observe(q){
      const {b}=q;
      if(b.steps>=p.marks.hidden){
        eq(hide.state.on,b.phase==='hidden');
        if(hide.state.on)eq(hide.state.i,4);
        if(p.marks.aligned&&b.steps>=p.marks.aligned)assert(Math.abs(q.rig.rotation.y+Math.PI/2)<1e-6);
      }
      observe?.({...q,hide,fix},p);
    }});
    return {p,r};
  }finally{
    things?.leaveTo(null);
    checkHomes();
  }
}
export function windowAt(q){
  const {b,fix,things,session,pool}=q;
  const j=session.night.jobs.find(j=>j.code==='J8');
  const v=fix.state().pieces.J8,signal=things.tellLight().tells.find(t=>t.code==='J8');
  eq([v.real,v.adopted,v.told,v.drawn,v.parts.map(p=>p.body)],
    [true,true,true,false,['window_leaf@J8','window_latch@J8']]);
  for(const t of v.parts)assert(pool.api.propBody(t.body).parent===pool.props.group);
  return clean({k:b.steps,t:session.night.t,worked:j.prog,fixed:j.fixedAt,signal,prompt:b.prompt,
    parts:v.parts.map(t=>[t.held,t.value,t.turned]),use:v.use});
}
