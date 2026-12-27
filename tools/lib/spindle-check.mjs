// R765. Compare the tests at identical inputs, not just two poses
// in a catalogue shot. No change to the playable scene or rules.
// node tools/lib/spindle-check.mjs replay|contact left|right
// node tools/lib/spindle-check.mjs model|mouse|sight
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash} from './listener-walk.mjs';
import {alms,mount as before} from './alms-object.mjs';
import {height} from './alms-input.mjs';
import {check,shape,seed,outcome} from './alms-check.mjs';
import {exposed,hall,inspect} from './alms-contact.mjs';
import {check as mouse} from './alms-mouse.mjs';
import {sight} from './alms-plates.mjs';
import {prepare,run} from './tins-route.mjs';
import {spindle,mount,radius,stroke} from './spindle-object.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a);
const mm=d=>Math.round(d*1e6)/1000,deg=a=>Math.round(a*180000/Math.PI)/1000;
export const replay={
  left:'854c7f5be8eca06775c0eb615f55f73ca63b31b8cb0c9e9054d51f3bdaf77eee',
  right:'003c6a4b8e0882a061f52f397bee01be07bf7e95126ea8c53b25cc7ea5be6371'
};
export const layout={vertices:25318,triangles:15892,groups:429,
  pieces:['bail','socket','bearing','slide','ferrules','handle','stitch']};

// Compare the underlying tray independently of the removable fitting.
export function fixedTray(b,pattern){
  const a=alms(),ref=shape(a),now=shape(b,pattern);
  eq(hash(ref),'ab7b95a6c99865808c70db85dd0f65010ab9fb4c1d8258c580596ee026eaf73b');
  const base=m=>m.userData.parts.filter(p=>!pattern.pieces.includes(p.piece)).map(p=>{
    const {start,end,first,count,...meta}=p,g=m.geometry;
    return [meta,Array.from(g.index.array.slice(first,first+count),v=>v-start),
      ...['position','normal','color'].map(k=>Array.from(g.attributes[k].array.slice(3*start,3*end)))];
  });
  const fixed=base(a);eq(base(b),fixed);
  eq(b.geometry.boundingBox,a.geometry.boundingBox);
  a.geometry.dispose();a.material.dispose();
  return {now,fixed};
}
function model(){
  const b=spindle(),{now,fixed}=fixedTray(b,layout);
  console.log('Spindle',hash(now),JSON.stringify(now),'fixed',fixed.length,hash(fixed));
  b.geometry.dispose();b.material.dispose();
}

// Test the entire mesh, including the unchanged base and both ends
// of the bail. Check the measured rest and lifted poses independently
// of the collision counter. Log any rapid change of the visible peg.
function linkage(hand,k,hold){
  const changes=[],keys={},samples=[];
  let past,peak=0,radial=0,turn=0,largest=0,at;
  const marks=[264,304,307,312,314,315,333,351,363,364,368,371,388,434,442,443,475,
    3119,3120,3121,3122,3132,3147,3196];
  function observe(q){
    const {b,trial:{mesh,joint},state,pool,i}=q,s=b.steps;
    const {angle:a,extension:d}=joint;
    assert(d>=0&&d<=stroke&&Number.isFinite(a));
    const peg=V(Math.cos(a)*(radius+d),height,-Math.sin(a)*(radius+d));
    const finger=pool.hands.left.group;
    const atPalm=peg.clone().applyMatrix4(mesh.matrixWorld).applyMatrix4(finger.matrixWorld.clone().invert());
    if(i===b.holding){
      eq(d,0);
      assert(atPalm.distanceTo(V(radius,0,0))<2e-6,'hand alignment '+[s,atPalm.toArray()]);
    }
    const p=mesh.geometry.attributes.position;
    const moving=mesh.userData.parts.find(f=>f.piece==='bearing').start;
    if(!past||past.revision!==p.version){
      if(p.version){
        for(const attr of [p,mesh.geometry.attributes.normal]){
          eq(attr.updateRanges,[{start:3*moving,count:3*(p.count-moving)}]);
        }
      }
      const head=new T.Box3(),v=V();
      for(let j=mesh.userData.parts.at(-1).start;j<p.count;j++)head.expandByPoint(v.fromBufferAttribute(p,j));
      const top=head.getCenter(V());top.y=head.max.y;
      assert(top.distanceTo(peg)<2e-7,'peg end '+s);
      changes.push([s,p.version,a,d]);
    }
    const delta=past?peg.distanceTo(past.peg):0,local=mm(delta);
    if(local>largest){largest=local;at=s;}
    if(past){
      turn=Math.max(turn,Math.abs(a-past.a));
      radial=Math.max(radial,Math.abs(d-past.d));
      assert(d+1e-10>=past.d-.003*(s-past.s));
    }
    const sample=[s,b.holding===i,state.offer,deg(a),mm(d),local,atPalm.toArray().map(mm)];
    if(marks.includes(s))keys[s]=sample.slice(1);
    samples.push(sample);peak=Math.max(peak,d);
    past={revision:p.version,a,d,peg,s};
  }
  function finish(){
    assert(changes.length>1);
    return {poses:samples.length,changes:changes.length,profile:hash(changes),track:hash(samples),
      peak:mm(peak),radial:mm(radial),turn:deg(turn),largest,at,keys};
  }
  return {observe,finish};
}

export async function clearance(hand,install=mount,measure=linkage){
  const pool=await prepare('N29'),room=hall(pool),results=[];
  console.log('Shell',room.walls.length,room.floor.length);
  for(const [k,hold=false] of [['drop'],['high'],['dash'],['dash',true],['straight']]){
    const rows=exposed(k,hold),old=inspect(pool,room,k,true),fresh=inspect(pool,room,k,true);
    const joint=measure(hand,k,hold),key=[hand,k,hold?'carry':'let-go'].join('.');
    const a=await run(pool,rows,{seed,hand,mount:before,observe:old.observe});
    const b=await run(pool,rows,{seed,hand,mount:install,observe(q){joint.observe(q);fresh.observe(q);}});
    eq(hash(a),hash(b));const proof=outcome(b,k,hold);
    const p=old.finish(),r=fresh.finish(),j=joint.finish();
    eq([p.frames,r.frames,j.poses],[a.frames,a.frames,a.frames]);eq(p.flight,r.flight);
    eq(p.rests,r.rests);
    for(const [,,floor] of r.rests)eq(floor,{lobby_floor:49});
    for(const s of Object.keys(p.marks)){
      const position=m=>[m[0],m[1],m[4]];
      eq(position(p.marks[s]),position(r.marks[s]));
    }
    const hits=t=>Object.fromEntries(Object.entries(t.marks).map(([s,m])=>[s,m[2]]));
    console.log('Surfaces',key,JSON.stringify({was:p.parts,now:r.parts,old:hits(p),new:hits(r),
      walls:r.crossed,rests:r.rests,poses:r.frames,flight:r.flight}));
    console.log('Joint',key,JSON.stringify(j));
    eq(p.marks[315][2],hand==='left'?43:12);
    if(k==='drop'||k==='high'){
      eq(p.marks[443][2],hand==='left'?197:92);
      eq(r.marks[388][4],r.marks[443][4]);
      eq(r.marks[315][4][1],k==='high'?647.3:0);
    }
    const faces=t=>t.crossed.map(([f,runs])=>[f,runs]);
    eq(faces(p),faces(r));
    if(k==='straight')eq(r.crossed.length,9);
    else eq(r.crossed,[]);
    eq(r.parts,{},key+' glove contacts');
    results.push({key,inputs:hash(rows),body:hash(a),proof,old:p,now:r,joint:j});
  }
  console.log('Clearance',hand,hash(results),results.reduce((s,r)=>s+r.now.frames,0));
  return results;
}

async function eyes(){
  const all=await sight(undefined,new Map(),mount);
  for(const [take,r] of Object.entries(all)){
    const view=r.frames.map(f=>[f.step,...f.eyes.map(e=>[e.through,e.head,e.projected,e.beyond])]);
    console.log('Eyes',take,hash(r),JSON.stringify(view));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [task,hand,...more]=process.argv.slice(2);
  eq(more,[]);eq(Object.hasOwn(replay,hand),['replay','contact'].includes(task));
  if(task==='contact')await clearance(hand);
  else if(task==='replay')eq(await check(hand,mount),replay[hand]);
  else if(task==='model')model();
  else if(task==='mouse')await mouse(mount);
  else if(task==='sight')await eyes();
  else assert.fail('expected contact, replay, model, mouse or sight');
}
