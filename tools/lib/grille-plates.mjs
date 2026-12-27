// R770. Run from the title. Render the near pass at the installed
// cupboard, without a light, a new cut in the door or an actor override.
// node tools/lib/grille-plates.mjs labels|eyes|pass
// node tools/lib/grille-plates.mjs write|read|delivered out/work/plates527
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {tools,paint} from './scuttle-scene.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {trace,load} from './grille-route.mjs';
import {frame,features} from './grille-depth.mjs';

const eq=assert.deepStrictEqual;
const renderer='Recorded controller poses on seed 19. Stereo depth, not night lighting, a catch animation or headset footage.';
export const spec=[
  [1700,'The Listener stand-in closing in on the walk out of the Workshop in stereo depth',[
    ['passage','Leaving the Workshop on foot','Stereo depth   ·   8680',false],
    ['chase','The Listener closes in','Stereo depth   ·   8700',false],
    ['pounce','A quarter second before the catch','Stereo depth   ·   8715',true]]],
  [1701,'Looking ahead and back after the same sprint to the Riser cupboard in stereo depth',[
    ['ahead','After the sprint   /   Looking ahead','Stereo depth   ·   9683',false],
    ['back','Same step   /   Looking back','Stereo depth   ·   9683',false],
    ['closer','Backing toward the cupboard','Stereo depth   ·   9723',false]]],
  [1702,'Right grip on the cupboard edge and a push from inside in stereo depth',[
    ['short','199 mm   /   Still outside','Stereo depth   ·   9865',true],
    ['pull','New grip   /   201 mm to get in','Stereo depth   ·   9904',false],
    ['push','After the alert   /   151 mm to leave','Stereo depth   ·   17275',false]]],
  [1703,'The Listener stand-in passing the cupboard opening in stereo depth',[
    ['masked','Closest pass   /   Out of sight','Stereo depth   ·   11995',true],
    ['ears','Only the ears are visible','Stereo depth   ·   12005',false],
    ['head','Head in view as it moves away','Stereo depth   ·   12035',false]]]
];
const runs=[
  ['left','walk',[[8680,'passage'],[8700,'chase'],[8715,'pounce']]],
  ['right','ahead',[[9683,'ahead']]],
  ['right','brisk',[[9683,'back'],[9723,'closer'],[9865,'short'],[9904,'pull'],
    [11995,'masked'],[12005,'ears'],[12035,'head'],[17275,'push']]]
];
function check(images){
  const row=k=>images.get(k).notes;
  const a=row('ahead'),b=row('back');
  // The head is in tracking space. The player turns the rig with a
  // stick, so the world eye matrices, not this local pose, must differ.
  for(const k of ['step','actor','at','distance','head'])eq(a[k],b[k],k);
  assert(Math.hypot(...a.guard.map((x,i)=>x-b.guard[i]))<1e-7);
  assert(hash(a.lenses)!==hash(b.lenses));
  for(const k of ['passage','chase','pounce','ahead','back','closer']){
    const d=row(k),walk=d.key==='walk';
    eq([d.phase,d.mode,d.pace,d.band],['free',walk?'hunt':'search',walk?'walk':'sneak',null]);
    for(const e of d.marks){
      if(k==='ahead')eq([e.through,e.all],[0,0]);
      else assert(e.through>0&&e.count.head>0&&(e.count.ear0||e.count.ear1));
    }
  }
  for(const [label,inside,paid,spent,pulses] of [['short',false,199,false,2],['pull',false,200,true,3],['push',true,150,true,4]]){
    const d=row(label);
    eq([d.hand,d.phase,d.pace,!!d.band],['right',inside?'hidden':'free','still',inside]);
    eq(d.grip,[inside?'out':'in',paid,true,spent,pulses]);
    for(const e of d.marks){
      if(inside)assert(e.count['way edge inside']>0);
      else assert(e.count['hand: right']>0&&e.count['way edge']>0);
    }
  }
  const patrol=['masked','ears','head'].map(row);
  for(const d of patrol){
    eq([d.phase,d.pace,d.mode],['hidden','still','patrol']);
    for(const k of ['guard','lenses','band'])eq(d[k],patrol[0][k]);
    assert(d.band);
  }
  eq(patrol.map(p=>p.distance),[.800076,.850601,1.41558]);
  for(const i of [0,1]){
    const [a,b,c]=['passage','chase','pounce'].map(k=>row(k).marks[i]);
    assert(a.through<b.through&&b.through<c.through);
    assert(a.count.head<b.count.head&&b.count.head<c.count.head);
    const [none,ears,head]=patrol.map(r=>r.marks[i]);
    assert(none.all>0&&none.projected>0&&none.overHead.mask===none.projected);
    eq(none.through,0);
    assert(ears.through>0&&ears.through===(ears.count.ear0??0)+(ears.count.ear1??0));
    assert(head.count.head>0&&head.through>ears.through);
    for(const e of [none,ears,head])assert(e.count['way edge inside']>0);
  }
}
async function replay(){
  const pool=await load(),f=await tools(),art=await paint(),images=new Map(),sessions=[];
  for(const [hand,key,steps] of runs){
    const cache=f.batches(),wanted=new Map(steps);
    const report=await trace(pool,hand,key,(q,p,id,t)=>{
      const k=q.b.steps,label=wanted.get(k);if(!label)return;
      eq(key,id);assert(!images.has(label));wanted.delete(k);
      const view=frame(f,art,cache,q,key,t.hidden),d=view.notes;
      console.log('Eyes',hand,key,k,label,d.phase,d.mode,d.pace,d.distance,JSON.stringify(d.grip),JSON.stringify(features(d)));
      images.set(label,view);
    });
    eq(wanted.size,0);sessions.push([hand,key,hash(report)]);
    if(key==='walk')eq(report.caught,8730);
    else eq(report.last,[17385,'free',48.95,11.65,4]);
  }
  check(images);
  return {images,evidence:{renderer,sessions,runs,assets:pool.assets}};
}
// Don't infer when the Listener first clears the mask from the three
// selected pictures. Test every intervening pose, in both eyes. The
// outside control measures separation, not an escape by hiding.
async function passage(){
  const pool=await load(),f=await tools(),art=await paint(),results=[];
  for(const hand of ['left','right'])for(const key of ['brisk','short']){
    const inside=key==='brisk',cache=f.batches(),steps=[],pairs=[],layers=[],still=new Set();
    const report=await trace(pool,hand,key,(q,p,id,t)=>{
      const k=q.b.steps;
      if(k<11960||k>12060)return;
      const v=q.session.creature(2,0),d=+Math.hypot(v.x-q.b.x,v.z-q.b.z).toFixed(6);
      eq([v.mode,q.b.phase,q.b.pace],['patrol',inside?'hidden':'free','still']);
      steps.push([k,d]);
      if(inside?k<11975||k>12040:![11975,11984,11990,11995].includes(k))return;
      const {notes:m}=frame(f,art,cache,q,id,t.hidden);
      eq(m.distance,d);eq(!!m.band,inside);still.add(hash([m.guard,m.lenses,m.band]));
      pairs.push([k,features(m),m.marks.map(e=>e.mask)]);
      // 'overHead' identifies the final surface in each head ray.
      // A handle over the black border is not a second obstruction.
      // 'gripOver' records the image *before* the handle goes on.
      layers.push([k,m.marks.map(e=>[e.overHead,e.gripOver])]);
    });
    eq(steps.map(r=>r[0]),Array.from({length:101},(_,i)=>11960+i));
    const [k,d]=steps.reduce((a,b)=>a[1]<b[1]?a:b);
    eq([d,k],report.closest.slice(0,2));eq(still.size,1);
    eq(pairs.length,inside?66:4);
    if(inside){
      const parts=new Set(['head','body','jaw','ear0','ear1','front0','front1','rear0','rear1']);
      const hid=(row,name)=>Object.entries(row).reduce((n,[k,v])=>n+((name?k===name:parts.has(k))?v:0),0);
      for(const eye of [0,1]){
        const over=layers.map(p=>p[1][eye][1]),sight=j=>pairs.filter(p=>p[1][eye][j]>0);
        const timings=[0,1,2].map(j=>{
          const s=sight(j);return [s[0]?.[0],s.at(-1)?.[0],s.length,s[0]?.[1][eye][j]];
        });
        // A visible ear must clear the *installed* grip as well as
        // the slot. Both hands should keep the whole time window.
        const ear=eye===0?18:hand==='left'?12:19;
        eq(timings,[[11999,12040,42,ear],[12019,12040,22,eye===0?14:13],[11999,12040,42,ear]]);
        assert(over.every(g=>!hid(g,'head')));
        console.log('Window',hand,eye,JSON.stringify(timings),'closest',JSON.stringify(layers.find(p=>p[0]===k)[1][eye]),
          'under grip',JSON.stringify([over.filter(g=>hid(g)>0).length,Math.max(...over.map(g=>hid(g))),Math.max(...over.map(g=>hid(g,'head')))]));
      }
      for(const [i,[step,marks]] of pairs.entries()){
        eq(step,11975+i);
        for(const [eye,[seen,head,ears,,,handle,all,projected,blocked]] of marks.entries()){
          const [over,grip]=layers[i][1][eye];
          assert(handle>0&&all>=seen);
          eq(Object.values(grip).reduce((n,v)=>n+v,0),handle);
          assert(seen+hid(grip)<=all);
          if(step<11999)eq(seen+hid(grip),0);else assert(ears+hid(grip,'ear0')+hid(grip,'ear1')>0);
          if(step<12019)eq([head+hid(grip,'head'),seen],[0,ears]);else assert(head+hid(grip,'head')>0);
          if(step===k){
            assert(all>0&&projected>0);
            eq([seen,hid(grip)],[0,0]);
            eq(blocked+(over['way edge inside']??0),projected);
          }
        }
      }
    }else eq([report.uses,report.changes,report.caught],[[],[],null]);
    const entry=[hand,key,hash(report),report.closest,hash(steps),hash(pairs),hash(layers)];
    const prior=results.find(v=>v[1]===key);
    if(prior)eq(entry.slice(3,5),prior.slice(3,5));
    results.push(entry);
    console.log('Pass',JSON.stringify(entry));
    for(const [step,marks,masks] of pairs){
      if([11984,11995,11998,11999,12005,12018,12019,12035].includes(step))
        console.log('Pair',hand,key,step,JSON.stringify(marks),JSON.stringify(masks));
    }
  }
  console.log('Passes',results.length,hash(results));
}
export function plates(op,dest='out/work/plates527'){
  if(op==='labels'){for(const s of spec)console.log('Labels',s[0],labels(s).length);return;}
  if(op==='eyes')return replay();
  if(op==='pass')return passage();
  return assemble(op,dest,spec,replay);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
