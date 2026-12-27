// R772. The sentry box, viewed through both replayed lenses. Colour
// identifies the nearest triangle; it is not illumination or exposure.
// node tools/lib/picket-plates.mjs survey|sight|labels|eyes
// node tools/lib/picket-plates.mjs write|read|delivered out/work/plates529
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {trace,load} from './picket-route.mjs';
import {stereo,features} from './picket-depth.mjs';

const eq=assert.deepStrictEqual;
const renderer='Recorded controller poses on seed 19. Stereo depth, not night lighting, a catch animation or headset footage.';
export const spec=[
  [1708,'Looking down at the Listener on the sprint from the Armour hall keypad in stereo depth',[
    ['run','Sprint   /   Listener ahead','Stereo depth   ·   21420',false],
    ['edge','Last stride   /   Head out of view','Stereo depth   ·   21435',true],
    ['look','Same stride   /   Look down','Stereo depth   ·   21435',false]]],
  [1709,'Right glove letting go and pulling the sentry box open on the second try in stereo depth',[
    ['short','199 mm   /   Still outside','Stereo depth   ·   21735',true],
    ['again','Reach again with an open glove','Stereo depth   ·   21796',false],
    ['pull','201 mm   /   Latch releases','Stereo depth   ·   21816',false]]],
  [1710,'The Listener at the sentry box with a still head and a forward lean in stereo depth',[
    ['ears','From cover   /   Tips of the ears','Stereo depth   ·   22036',false],
    ['lost','Closest pass   /   Out of sight','Stereo depth   ·   22065',true],
    ['lean','Same step   /   Lean forward 18 cm','Stereo depth   ·   22065',false]]],
  [1711,'Camera 3 going dark and the Statue closing in outside the sentry box in stereo depth',[
    ['alert','Outside   /   Camera 3 cuts out','Stereo depth   ·   31936',true],
    ['face','Tablet down   /   Statue in pursuit','Stereo depth   ·   32050',false],
    ['last','Final stride   /   Head above view','Stereo depth   ·   32085',true]]]
];
const runs=[
  ['left','rush',[[21420,'run'],[21435,'edge']]],
  ['left','glance',[[21435,'look']]],
  ['right','retry',[[21735,'short'],[21796,'again'],[21816,'pull']]],
  ['left','watch',[[22036,'ears'],[22065,'lost']]],
  ['left','watch',[[22065,'lean']],'forward'],
  ['left','turn',[[31936,'alert'],[32050,'face'],[32085,'last']]]
];
function check(images){
  const row=id=>images.get(id).notes;
  for(const [x,y] of [['edge','look'],['lost','lean']]){
    const a=row(x),b=row(y);
    for(const k of ['hand','step','phase','guard','at','time','distance','who','pose','mode','pace','pane','yaw'])
      eq(a[k],b[k],x+' '+k);
    assert.notDeepEqual(a.lenses,b.lenses);
    if(x==='edge'){
      eq(a.head.slice(0,3),b.head.slice(0,3));
      for(let i=0;i<2;i++)eq(a.lenses[i].view.slice(12),b.lenses[i].view.slice(12));
      assert(b.pitch<a.pitch);
    }else{
      eq(a.head.slice(3),b.head.slice(3));eq(a.pitch,b.pitch);
      eq([a.distance,a.motion,b.motion],[1.208337,[0,0,0],[.18,0,0]]);
    }
  }
  for(const [key,{notes:d}] of images){
    const hidden=d.key==='watch',stone=d.key==='turn',rush=['rush','glance'].includes(d.key);
    eq([d.phase,d.pace,d.who],[hidden?'hidden':'free',rush?'run':'still',stone?'statue':'listener']);
    for(const [i,m] of d.marks.entries()){
      const head=m.seen.head??0,ears=(m.seen.ear0??0)+(m.seen.ear1??0);
      if(rush){
        if(key==='edge')eq([m.visible,ears,head],[i?365:0,0,0]);
        else assert(head>0&&ears>0);
      }else if(d.key==='retry'){
        // Physical right hand, mirrored interaction mesh. Its screen
        // bounds meet the latch, while the flashlight is well to the left.
        const glove=m.bounds['hand: left'],bar=m.bounds['way edge'];
        assert(m.count['hand: left']>0&&m.count['way edge']>0);
        assert(m.count['hand: right']>0&&m.count.torch>0);
        for(const j of [0,1])assert(glove[j]<bar[j+2]&&bar[j]<glove[j+2]);
        assert(m.bounds.torch[2]<glove[0]&&m.bounds['hand: right'][2]<glove[0]);
        eq(features(d)[i][6],m.count['hand: left']);
        eq([d.hand,d.grip],['right',['H11','in',true,key!=='again',key==='pull',
          key==='short'?.199:key==='pull'?.2:0]]);
      }else if(hidden){
        eq(d.mode,'search');assert(m.count['way edge inside']>0&&m.projected>0);
        eq(head,0);
        if(key==='ears')assert(ears>0&&m.visible===ears);
        if(key==='lost')eq(m.visible,0);
        if(key==='lean'){eq(m.visible,i?1740:1302);eq(m.windows,{main:m.visible});eq(ears,0);}
      }else if(key==='alert'){
        eq(d.words.lines[1],'Broken: Cameras (Security office)');
        eq(d.words.noPicture,['No picture.','The camera server is down.']);
        assert(m.count.warning>0&&m.count.strip>0&&m.count.tiles>0&&!m.count.feed);
      }else{
        eq(d.mode,'chase');assert(m.visible>0&&!m.count.warning);
        eq(head>0,key==='face');
        if(key==='last')eq(m.projectedHead,0);
      }
    }
  }
}
async function replay(bounds=false){
  const pool=await load(),make=await stereo(),images=new Map(),sessions=[];
  for(const [hand,key,steps,pose='still'] of runs){
    const frame=make(),wanted=new Map(steps);eq(wanted.size,steps.length);
    const r=await trace(pool,hand,key,(q,p,id,t)=>{
      const k=q.b.steps,label=wanted.get(k);if(!label)return;
      eq(id,key);assert(!images.has(label));wanted.delete(k);
      const view=frame(q,p,id,t),d=view.notes;
      eq([d.posture,d.key,d.step,d.hand],[pose,key,k,hand]);
      console.log('Eyes',hand,key,pose,k,label,d.phase,d.mode,d.distance,JSON.stringify(features(d)));
      if(bounds)console.log('Bounds',label,JSON.stringify(d.marks.map(m=>[m.projectedHead,m.bounds,m.seen])));
      images.set(label,view);
    },pose);
    eq(wanted.size,0);sessions.push([hand,key,pose,hash(r)]);
    if(r.caught)eq(steps.at(-1)[0],r.caught);
    else eq([r.last[0],r.last[1],r.last[2]],[32090,'hidden',10]);
  }
  check(images);
  return {images,evidence:{renderer,sessions,runs,assets:pool.assets}};
}
const sample=[
  ['left','rush',[21390,21405,21420,21427,21435]],
  ['left','glance',[21390,21405,21420,21427,21435]],
  ['right','retry',[21714,21735,21751,21796,21816,21835,21936]],
  ['left','turn',[31800,31936,32025,32050,32070,32085]],
  ['left','short',[32085]],
  ['left','pad',[21810,21852,21884,21915,22021,22036,22065,31381,31936]]
];

async function survey(){
  const pool=await load(),make=await stereo(),rows=[];
  for(const [hand,key,steps] of sample){
    const frame=make(),wanted=new Set(steps);
    const r=await trace(pool,hand,key,(q,p,id,t)=>{
      if(!wanted.delete(q.b.steps))return;
      const {notes:d}=frame(q,p,id,t,{pixels:false});
      const f=features(d);
      console.log('View',hand,key,d.step,d.phase,d.mode,d.distance,JSON.stringify(f),JSON.stringify(d.grip));
      rows.push([hand,key,d.step,f,d.marks.map(m=>m.mask)]);
    });
    eq(wanted.size,0);console.log('Session',hand,key,hash(r));
  }
  console.log('Survey',rows.length,hash(rows));
}

// A head rotation and two independent position changes, not alternative
// camera placements in the same scene. Replay every take from the title.
const moments=[22021,22036,22050,22065,22081,22111];
async function sight(){
  const pool=await load(),make=await stereo(),spans=[];
  let common;
  for(const hand of ['left','right'])for(const [key,pose] of [
    ['pad','still'],['watch','still'],['watch','lower'],['watch','forward']
  ]){
    const frame=make(),rows=[],track=[];
    const r=await trace(pool,hand,key,(q,p,id,t)=>{
      const k=q.b.steps;if(!moments.includes(k))return;
      const {notes:d}=frame(q,p,id,t,{pixels:false});
      eq([d.phase,d.mode,d.hand,d.who],['hidden',k===22021?'hunt':'search',hand,'listener']);
      const f=features(d),windows=d.marks.map(m=>[m.unmasked,m.blocked,m.windows,m.seenHead,m.mask]);
      rows.push([k,d.distance,d.head,d.motion,f,windows]);
      track.push([k,d.guard,d.at,d.pose,d.pane]);
      console.log('Look',hand,key,pose,JSON.stringify(rows.at(-1)));
    },pose);
    eq(rows.map(a=>a[0]),moments);
    eq([r.caught,r.last.slice(0,3),r.closest[0].slice(0,2)],[null,[32090,'hidden',10],[1.208337,22065]]);
    const state=[track,r.path,r.cast,r.sample,r.changes,r.events,r.stone,r.pages,r.handLog,r.uses];
    if(common)eq(state,common);else common=state;
    const span=[hand,key,pose,hash(r),hash(state),hash(rows),r.pad];
    spans.push(span);console.log('Span',JSON.stringify(span));
  }
  eq(new Set(spans.map(s=>s[6])).size,spans.length);
  console.log('Openings',spans.length,moments.length,hash(spans));
}

export function plates(op,dest='out/work/plates529'){
  if(op==='survey')return survey();
  if(op==='sight')return sight();
  if(op==='labels'){for(const s of spec)console.log('Labels',s[0],labels(s).length);return;}
  if(op==='eyes')return replay(true);
  return assemble(op,dest,spec,replay);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
