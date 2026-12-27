// R760. Two readers: the wardrobe band in Storage and the same
// corridor, hands and sensor used by the earlier keypad check.
// Read the live transforms. No light, text, catch camera or player aim.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import * as T from 'three';
import {hash,sha} from './listener-walk.mjs';
import {eyes} from './ward-depth.mjs';
import {round} from './scuttle-scene.mjs';
import {keys} from './sally-input.mjs';
import {keys as prior} from './backtrack-route.mjs';

const eq=assert.deepStrictEqual,eye=640;
eq(keys,prior);
// Keep the original R739 entry points and evidence unchanged. Expose
// only their private read-only helpers, pinned as in scuttle-scene.
async function expose(path,digest,names){
  const url=new URL('./backtrack-'+path+'.mjs?sally',import.meta.url);
  const source=readFileSync(url,'utf8');eq(sha(source),digest);
  const loader='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),{
    data:{url:url.href,code:source+'\nexport {'+names+'};'}
  });
  return import(url.href);
}

function lenses({row,rig}){
  const pos=new T.Vector3().fromArray(row.head),head=new T.Quaternion().fromArray(row.head,3);
  return ['left','right'].map((name,i)=>{
    const c=new T.PerspectiveCamera(90,1,.05,140);
    c.name=name;c.viewport=new T.Vector4(i*eye,0,eye,eye);
    c.position.set(i?.0315:-.0315,0,0).applyQuaternion(head).add(pos).applyMatrix4(rig.matrixWorld);
    c.quaternion.multiplyQuaternions(rig.quaternion,head);
    c.updateMatrixWorld(true);
    return c;
  });
}
export const counts=a=>a.marks.map(({through,visible,count:c})=>
  [through??visible,c.head??0,c.ear0??0,c.ear1??0,c.jaw??0]);
export const panel=a=>a.marks.map(({count:c})=>
  [...keys,'ring J6','red','dim','green'].map(k=>c[k]??0));

export async function stereo(){
  const storage=await eyes(),closet=storage.batches();
  const f=await expose('depth','8327b1f317aa40cf9d9e85eb28ced6264396dc4b0105e645d9959593fb409f4c',
    'batches,snapshot,readEye');
  const {draw,together,crop}=await expose('stills','c58743f22c3a1c31796463e44881867dbe352253e26ea1a4c01441a317854119',
    'draw,together,crop');
  const cache=f.batches();
  return function frame(q,p,n=eye){
    const {b,headMotion,tablet,session:s}=q,k=b.steps;
    eq([s.over,b.tablet,tablet.group.visible,headMotion.dark],[false,false,false,0]);
    assert([160,eye].includes(n));
    if(k<p.marks.cross)return storage.frame(q,closet,n);
    eq([b.phase,b.hidden,q.hide.state.on],['free',-1,false]);
    const fix=q.fix.state(),rig=q.actors.rigs[2];
    const raw=f.snapshot({scene:q.scene,cameras:lenses(q),rig,mode:'quiet',
      game:{things:q.things,tablet},state:{hide:{on:false},fix},api:q.pool.api},cache);
    const data=[0,1].map(i=>f.readEye(raw,i,n)),marks=data.map(a=>a.out);
    for(const [i,d] of data.entries())eq(sha(d.mask),marks[i].mask);
    const j=fix.pieces.J6,detail=k>=p.touches[0].hover&&k<=p.touches[3].lift;
    const pixels=n===eye?together(...data.map(d=>draw(d,detail?'fixed':'hall'))):null;
    const notes={step:k,time:s.night.t,phase:b.phase,mode:s.night.C[2].mode,
      guard:[b.x,b.z],at:rig.root.position.toArray(),head:q.row.head,lenses:raw.lenses,
      pose:hash(raw.actor.map(o=>o.world.elements)),yaw:round(b.yaw),lean:round(headMotion.lean),
      pad:hash(q.row),hand:b.hand.map(round),marks,crop:detail?crop:null,
      signal:raw.signal,progress:s.night.jobs[2].prog,turn:j.turn,pressed:j.pressed,
      tip:fix.hand?.tip?.map(round)??null,prompt:b.prompt};
    return {notes,pixels};
  };
}
