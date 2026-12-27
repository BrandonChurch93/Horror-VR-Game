// R771. Opaque depth at the two replayed eyes, before any catch.
// The nearest *displayed* pose can fall between rule checks. It must
// not be used to decide whether the Listener heard or caught the guard.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {PerspectiveCamera,Quaternion,Vector3,Vector4,Matrix4} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {round} from './scuttle-scene.mjs';
import {keys} from './sally-input.mjs';
import {keys as original} from './backtrack-route.mjs';
import {distances} from './parallax-depth.mjs';

const eq=assert.deepStrictEqual,size=640;
eq(keys,original);
// Use the pinned R739 occlusion and colour readers without altering
// their entry points or any room. As in R760, verify before importing.
async function expose(part,digest,names){
  const url=new URL('./backtrack-'+part+'.mjs?sabre',import.meta.url);
  const text=readFileSync(url,'utf8');eq(sha(text),digest);
  const loader='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),{
    data:{url:url.href,code:text+'\nexport {'+names+'};'}
  });
  return import(url.href);
}
function lenses({row,rig}){
  const pos=new Vector3().fromArray(row.head),head=new Quaternion().fromArray(row.head,3);
  return ['left','right'].map((name,i)=>{
    const c=new PerspectiveCamera(90,1,.05,140);
    c.name=name;c.viewport=new Vector4(i*size,0,size,size);
    c.position.set(i?.0315:-.0315,0,0).applyQuaternion(head).add(pos).applyMatrix4(rig.matrixWorld);
    c.quaternion.multiplyQuaternions(rig.quaternion,head);c.updateMatrixWorld(true);
    return c;
  });
}
export function features(d){
  return d.marks.map(({visible,projected,count:c})=>[visible,c.head??0,(c.ear0??0)+(c.ear1??0),c.jaw??c.maw??0,
    c['hand: '+d.hand]??0,c['ring J6']??0,c[d.signal]??0,...keys.map(k=>c[k]??0),projected]);
}
// Separate "outside the lens" from "in the lens but covered". Project
// just the head with no other parts. In the 90 degree lens a point is
// below the lower plane if view-space Y < Z. Check every vertex too.
function headInLens(raw,n){
  const faces=raw.actor.find(a=>a.name==='head').faces;
  assert(faces.length);
  return raw.lenses.map(lens=>{
    const m=new Matrix4().fromArray(lens.view).invert();
    let top=-Infinity;
    for(const face of faces)for(const point of face.tri){
      const p=point.clone().applyMatrix4(m);
      top=Math.max(top,p.y-p.z);
    }
    const {owner}=distances(lens,faces,null,n);
    let pixels=0;for(const k of owner)if(k)pixels++;
    if(top<0)eq(pixels,0);
    return [pixels,round(top)];
  });
}
export async function stereo(){
  const f=await expose('depth','8327b1f317aa40cf9d9e85eb28ced6264396dc4b0105e645d9959593fb409f4c',
    'batches,snapshot,readEye');
  const art=await expose('stills','c58743f22c3a1c31796463e44881867dbe352253e26ea1a4c01441a317854119',
    'draw,together,crop');
  // A fresh transform cache for each title replay. Panels are enlarged
  // only on explicitly selected frames, never on the look away after 9.
  return function make(){
    const cache=f.batches();
    return function frame(q,p,key,{detail=false,n=size,pixels=true}={}){
      const {b,hand,headMotion,tablet,session:s}=q,k=b.steps;
      eq([s.over,b.phase,b.hidden,b.tablet,tablet.group.visible,headMotion.dark,q.hide.state.on],
        [false,'free',-1,false,false,0,false]);
      assert([160,size].includes(n)&&(!pixels||n===size));
      if(detail){
        assert(k>=p.touches[0].hover&&k<=p.touches.at(-1).lift);
        assert(!p.watch||k<=p.marks.away||k>=p.marks.resume);
        assert(Math.abs(b.pitch+.48)<1e-6&&Math.sin(b.yaw)>.99999);
      }
      const lamp=['sneak','east'].includes(key),index=lamp?1:2;
      const fix=q.fix.state(),rig=q.actors.rigs[index],c=s.creature(index,0);
      const raw=f.snapshot({scene:q.scene,cameras:lenses(q),rig,mode:lamp?'walk':'quiet',
        game:{things:q.things,tablet},state:{hide:{on:false},fix},api:q.pool.api},cache);
      const data=[0,1].map(i=>f.readEye(raw,i,n)),marks=data.map(a=>a.out);
      for(const [i,d] of data.entries())eq(sha(d.mask),marks[i].mask);
      const projection=headInLens(raw,n);
      for(const [i,m] of marks.entries())assert((m.count.head??0)<=projection[i][0]);
      const j=fix.pieces.J6,job=s.night.jobs[1];eq(job.code,'J6');
      const notes={source:'stereo depth',key,step:k,time:s.night.t,hand,phase:b.phase,pace:b.pace,
        guard:[b.x,b.z],head:q.row.head,lenses:raw.lenses,who:lamp?'lamp':'listener',mode:c.mode,at:[c.x,c.z],
        distance:round(Math.hypot(c.x-b.x,c.z-b.z)),actor:hash(raw.actor.map(o=>o.world.elements)),
        yaw:round(b.yaw),pitch:round(b.pitch),lean:round(headMotion.lean),pad:hash(q.row),glove:b.hand.map(round),
        n,marks,projection,crop:detail?art.crop:null,signal:raw.signal,progress:job.prog,turn:j.turn,pressed:j.pressed,
        tip:fix.hand?.tip?.map(round)??null,prompt:b.prompt};
      return {notes,pixels:pixels?art.together(...data.map(d=>art.draw(d,detail?'fixed':'hall'))):null};
    };
  };
}
