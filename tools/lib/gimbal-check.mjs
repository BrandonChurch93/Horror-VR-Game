// R766. Repeat the fixed-bar and single-axis tests without moving
// the hand, tray base or guard. The linked stem has its own tests:
// a missing or disconnected grip must not pass on clearance alone.
// node tools/lib/gimbal-check.mjs model|fit|mouse|eyes|release
// node tools/lib/gimbal-check.mjs replay|contact|wrist|sweep left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash} from './listener-walk.mjs';
import {check,seed,outcome} from './alms-check.mjs';
import {check as mouse} from './alms-mouse.mjs';
import {height} from './alms-input.mjs';
import {replay,clearance,fixedTray} from './spindle-check.mjs';
import {fit} from './spindle-fit.mjs';
import {compare} from './spindle-sight.mjs';
import {wrists,bend} from './spindle-wrist.mjs';
import {radius} from './spindle-object.mjs';
import {prepare,run} from './tins-route.mjs';
import {collider} from './caddy-contact.mjs';
import {gimbal,mount,stroke,seat} from './gimbal-object.mjs';

const eq=assert.deepStrictEqual,V=(...v)=>new T.Vector3(...v);
const mm=x=>Math.round(x*1e6)/1000,deg=x=>Math.round(x*180000/Math.PI)/1000;
export const layout={vertices:25740,triangles:16724,groups:422,articulated:true,
  pieces:['bail','socket','sleeve','piston','knuckle','ferrules','handle','stitch']};
const ref=V(0,.179,0),origin=V(0,height,0);
function model(){
  const m=gimbal(),{now,fixed}=fixedTray(m,layout);
  eq(fixed.length,331);
  eq(hash(fixed),'1672c5a008626fbe1a707b9a1299da27747e5f9999296322c70e48c2088c210c');
  console.log('Gimbal',hash(now),JSON.stringify(now),'fixed',fixed.length,hash(fixed));
  m.geometry.dispose();m.material.dispose();
}

// Read the endpoints back from the rendered vertices. The caps and
// spheres are centrally symmetric. The piston must join the two balls,
// even when release sends the upper one out to the side of the tray.
function hardware(mesh,ball,peg,axis){
  const {geometry:g,userData:{parts}}=mesh,{position:p,normal:n}=g.attributes;
  const section=piece=>parts.find(a=>a.piece===piece),v=V(),box=new T.Box3();
  const moving=section('sleeve').start;
  for(const attr of [p,n]){
    eq(attr.updateRanges,[{start:3*moving,count:3*(p.count-moving)}]);
    eq(attr.version,p.version);eq(attr.usage,T.DynamicDrawUsage);
  }
  eq(g.boundingBox,box.setFromBufferAttribute(p));eq(box.min.y,0);
  assert(g.boundingSphere.containsPoint(box.min)&&g.boundingSphere.containsPoint(box.max));
  for(let j=moving;j<p.count;j++)assert(Math.abs(v.fromBufferAttribute(n,j).length()-1)<2e-6);
  const at=({start,end})=>{
    box.makeEmpty();
    for(let j=start;j<end;j++)box.expandByPoint(v.fromBufferAttribute(p,j));
    return box.getCenter(V());
  };
  const near=(a,b)=>assert(a.distanceTo(b)<1e-7,'disconnected hardware: '+a.toArray()+' / '+b.toArray());
  const foot=parts[parts.indexOf(section('sleeve'))-1];
  near(at(foot),ref);near(at(section('knuckle')),ball);
  const top=parts.at(-1);
  near(at(top).addScaledVector(axis,.00025),peg);
  const line=ball.clone().sub(ref),len=line.length();line.normalize();
  const piston=section('piston');
  near(at(piston),ball.clone().lerp(ref,.5));
  let low=Infinity,high=-Infinity;
  for(let j=piston.start;j<piston.end;j++){
    const y=v.fromBufferAttribute(p,j).sub(ref).dot(line);
    low=Math.min(low,y);high=Math.max(high,y);
    assert(v.addScaledVector(line,-y).length()<.004901);
  }
  assert(Math.abs(low)<1e-7&&Math.abs(high-len)<1e-7&&len>.030);
  return len;
}

export function linkage(){
  const keys={},all=[],revisions=[];
  const marks=new Set([264,312,314,315,351,363,364,365,368,369,370,371,388,442,443,475,
    3119,3120,3121,3122,3147,3196]);
  let last,len,peak=0,travel=0,angle=0,min=Infinity,max=0,at;
  function observe(q){
    const {trial:{mesh,joint},b,pool,i}=q,s=b.steps,held=b.holding===i;
    const {rotation:r,extension:d}=joint,version=mesh.geometry.attributes.position.version;
    assert(d>=0&&d<=stroke&&Math.abs(r.lengthSq()-1)<1e-10);
    const axis=V(0,1,0).applyQuaternion(r);
    const peg=V(radius+d,0,0).applyQuaternion(r).add(origin);
    const ball=peg.clone().addScaledVector(axis,seat-height);
    const pressing=!held&&!q.o.air&&q.state.offer===i&&b.holding<0&&q.state.hand&&pool.hands.left.group.parent.visible;
    const hand=pressing?V().setFromMatrixPosition(pool.hands.left.group.matrixWorld)
      .applyMatrix4(mesh.matrixWorld.clone().invert()).sub(origin):null;
    if(held){
      eq(d,0);
      const inv=pool.hands.left.group.matrixWorld.clone().invert().multiply(mesh.matrixWorld);
      for(const [v,y] of [[peg,0],[ball,seat-height]]){
        const local=v.clone().applyMatrix4(inv);
        assert(local.distanceTo(V(radius,y,0))<2e-6,'held alignment '+s+' '+local.toArray());
      }
    }
    if(!last||version!==last.version){
      len=hardware(mesh,ball,peg,axis);
      revisions.push([s,version,r.toArray(),d,len]);
    }
    const motion=last?peg.distanceTo(last.peg):0,turn=last?r.angleTo(last.r):0;
    if(last){
      let push=0;
      if(last.hand&&hand){
        const inv=r.clone().invert(),a=last.hand.clone().applyQuaternion(inv),c=hand.clone().applyQuaternion(inv);
        const width=p=>.007*T.MathUtils.smoothstep(Math.abs(p.z),.004,.064)
          +.012*T.MathUtils.smoothstep(Math.abs(p.z),.060,.097);
        push=Math.max(0,a.x-c.x)+Math.max(0,width(a)-width(c));
      }
      assert(d+1e-10>=last.d-.003*(s-last.s)-push,'compressed spring '+s+' from '+mm(last.d)+' to '+mm(d));
      if(!held&&q.o.air)assert(turn<1e-6,'following wrist in flight');
    }
    if((s===314||s===442)&&hand&&hand.length()<1e-8)
      assert(d<1e-9,'slide still extended before squeeze at '+s+': '+mm(d)+' mm');
    if(motion>travel){travel=motion;at=s;}
    peak=Math.max(peak,d);min=Math.min(min,len);max=Math.max(max,len);angle=Math.max(angle,turn);
    const row=[held,mm(d),mm(len),mm(motion),deg(turn),peg.toArray().map(mm)];
    if(marks.has(s))keys[s]=row;
    all.push([s,...row]);last={s,d,r:r.clone(),version,peg,hand};
  }
  function finish(){
    assert(revisions.length>1);
    return {poses:all.length,changes:revisions.length,profile:hash(revisions),track:hash(all),
      peak:mm(peak),length:[mm(min),mm(max)],turn:deg(angle),largest:mm(travel),at,keys};
  }
  return {observe,finish};
}

// Include the transitions between the ten reference moments. Never
// synthesize frames inside a multi-step packet. Reuse a triangle tree
// only while the buffer is the same, even when its world matrix is not.
export async function sweep(hand){
  const pool=await prepare('N29'),summary=[];
  const angles=[-30,-15,-5,5,15,30];
  for(const [axis,angle] of [['level',0],...['pitch','roll'].flatMap(k=>angles.map(a=>[k,a]))]){
    const rows=bend(axis,angle),path=[],joint=linkage(),hits=[];
    let probe,revision;
    const play=await run(pool,rows,{hand,seed,mount,observe(q){
      joint.observe(q);
      const s=q.b.steps;if(s<292||s>451)return;
      const {mesh}=q.trial,version=mesh.geometry.attributes.position.version;
      if(version!==revision){probe=collider(mesh);revision=version;}
      const t=probe.glove(pool.hands.left.mesh,mesh.matrixWorld.clone().invert());
      if(t.hits)hits.push([s,t.hits,t.parts]);
      path.push(s);
    }});
    const {flight}=outcome(play,'drop');
    eq([flight.step,flight.at,flight.cue],[364,388,390]);
    eq(path,Array.from({length:160},(_,j)=>292+j).filter(s=>s!==313&&(s<352||s>362)&&s!==441));
    const row={axis,angle,samples:path.length,hits,full:hash(play),joint:joint.finish()};
    console.log('Sweep',hand,axis,angle,path.length,JSON.stringify(hits),hash(row));
    summary.push(row);
  }
  const bad=summary.flatMap(s=>s.hits);
  console.log('Between',hand,hash(summary),summary.reduce((n,r)=>n+r.samples,0),bad.length);
  eq(bad,[]);
}
// The first version passed the 260 wrist samples, yet crossed the
// glove on 3 nearby samples. Check these exact controls as well as
// the entire moving assembly on the way out, not just the leather.
async function release(){
  const pool=await prepare('N29'),hand='right';
  for(const axis of ['pitch','roll']){
    const rows=bend(axis,-30);
    let reference;
    for(const short of [true,false]){
      const hits=[],trace=[],joint=linkage();
      let before;
      const play=await run(pool,rows,{hand,seed,mount:q=>mount(q,{short}),observe(q){
        const {mesh,joint:j}=q.trial,s=q.b.steps;
        // The short version also snaps shut at the second squeeze.
        // Retain its measured gap, not a pass on spring travel.
        if(!short)joint.observe(q);
        if(s===442)before=mm(j.extension);
        if(s===443)eq(j.extension,0);
        if(s<363||s>378)return;
        const t=collider(mesh).glove(pool.hands.left.mesh,mesh.matrixWorld.clone().invert());
        if(t.hits)hits.push([s,t.hits,t.parts]);
        trace.push([s,mm(j.extension)]);
      }});
      outcome(play,'drop');
      if(short)reference=hash(play);else eq(hash(play),reference);
      eq(before,short&&axis==='roll'?22:0);
      const data={axis,short,reference,trace,hits,before,peak:Math.max(...trace.map(a=>a[1]))};
      console.log('Release',hash(data),JSON.stringify(data));
      eq(trace.length,16);
      eq(hits,!short?[]:axis==='pitch'?[[370,62,{ferrules:61,handle:24}]]:
        [[369,52,{ferrules:31,handle:40}],[370,9,{ferrules:9}]]);
    }
  }
}
async function sections(){
  // The game's hand loader caches its models. Prepare and validate
  // the two assets once, then let each replay reset its own pose.
  const pool=await prepare('N29');
  for(const [axis,angle] of [['level',0],['pitch',-30],['roll',5]]){
    const data=await fit(mount,layout,hand=>bend(axis,axis==='roll'&&hand==='right'?-angle:angle),pool);
    console.log('Finger',axis,angle,hash(data));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [task,hand,...extra]=process.argv.slice(2);eq(extra,[]);
  if(['wrist','replay','contact','sweep'].includes(task))assert(Object.hasOwn(replay,hand));
  else eq(hand,undefined);
  if(task==='model')model();
  else if(task==='release')await release();
  else if(task==='replay')eq(await check(hand,mount),replay[hand]);
  else if(task==='contact')await clearance(hand,mount,linkage);
  else if(task==='wrist')await wrists(hand,mount);
  else if(task==='sweep')await sweep(hand);
  else if(task==='fit')await sections();
  else if(task==='mouse')await mouse(mount);
  else if(task==='eyes'){
    const {before,after,rows}=await compare(mount);
    console.log('Views',before,after,rows.filter(r=>r.from!==r.to).length);
  }else assert.fail('expected model, replay, contact, wrist, sweep, release, fit, mouse or eyes');
}
