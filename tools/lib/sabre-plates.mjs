// R771. Depth from the played poses. No unlocked camera, re-posed
// creature, visibility override, substitute room, light or catch frame.
// node tools/lib/sabre-plates.mjs labels|edge|eyes
// node tools/lib/sabre-plates.mjs write|read|delivered out/work/plates528
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {input,trace,load} from './sabre-route.mjs';
import {stereo,features} from './sabre-depth.mjs';

const eq=assert.deepStrictEqual;
const renderer='Recorded controller poses on seed 19. Stereo depth, not night lighting, a catch animation or headset footage.';
export const spec=[
  [1704,'Running toward the Listener and sneaking toward the Lamplighter in stereo depth',[
    ['run','Sprint   /   Head out of view','Stereo depth   ·   17790',true],
    ['dip','Same stride   /   Looking down','Stereo depth   ·   17790',false],
    ['lamp','Sneak   /   The Lamplighter closes in','Stereo depth   ·   18180',true]]],
  [1705,'Looking back from the Armour hall keypad before the Listener catch in stereo depth',[
    ['hold','After the sprint   /   Facing the keys','Stereo depth   ·   20456',false],
    ['back','Same step   /   Turned around','Stereo depth   ·   20456',false],
    ['last','The Listener catches up','Stereo depth   ·   20475',true]]],
  [1706,'The Listener searching beside the guard between 9 and Enter in stereo depth',[
    ['wall','After 9   /   Looking down at the wall','Stereo depth   ·   20736',false],
    ['side','Same step   /   Turned to the left','Stereo depth   ·   20736',false],
    ['ears','The Listener passes without a catch','Stereo depth   ·   20775',false]]],
  [1707,'Right glove on 9 and two attempts at Enter in stereo depth at 4x',[
    ['nine','Right glove   /   Holding 9','Depth 4x   ·   20655',false],
    ['short','After 5 mm   /   Alarm still on','Depth 4x   ·   20941',true],
    ['fixed','After 10 mm   /   Alarm cleared','Depth 4x   ·   21016',false]]]
];
const runs=[
  ['left','run',[[17790,'run']]],
  ['left','dip',[[17790,'dip']]],
  ['left','sneak',[[18180,'lamp']]],
  ['left','hold',[[20456,'hold']]],
  ['left','back',[[20456,'back'],[20475,'last']]],
  ['right','panel',[[20736,'wall']]],
  ['right','search',[[20655,'nine'],[20736,'side'],[20775,'ears'],[20941,'short'],[21016,'fixed']]]
];
const zoom=new Set(['nine','short','fixed']);
function check(images){
  const row=id=>images.get(id).notes;
  for(const [x,y] of [['run','dip'],['hold','back'],['wall','side']]){
    const a=row(x),b=row(y);
    for(const k of ['hand','step','distance','at','time','actor','guard','pace','signal','turn','progress'])eq(a[k],b[k],x+' '+k);
    assert(hash(a.lenses)!==hash(b.lenses));
    if(x==='run'){
      eq([a.yaw,a.pitch,b.pitch],[b.yaw,-.18,-.84]);
      for(let i=0;i<2;i++)eq(a.lenses[i].view.slice(12),b.lenses[i].view.slice(12));
    }else{
      eq(a.head,b.head);eq(a.pitch,b.pitch);
      assert(Math.abs(a.yaw-b.yaw)>1.5);
    }
  }
  for(const [name,picture] of images){
    const d=picture.notes;
    eq([d.phase,!!d.crop,d.who],['free',zoom.has(name),name==='lamp'?'lamp':'listener']);
    eq(d.pace,d.key==='sneak'?'sneak':['run','dip'].includes(d.key)?'run':'still');
    for(const [i,e] of d.marks.entries()){
      const head=e.count.head??0,ears=(e.count.ear0??0)+(e.count.ear1??0);
      if(name==='run'){
        assert(e.visible>0);eq([head,ears],[0,0]);
      }else if(name==='hold'){
        eq([e.visible,e.projected],[0,0]);assert(e.count['ring J6']>0);
      }else if(zoom.has(name)){
        assert(d.crop.zoom===4&&e.count['hand: right']>0&&e.count[d.signal]>0);
        eq(!!e.count['ring J6'],name!=='fixed');
      }else{
        assert(e.visible>0&&head>0&&d.projection[i][0]>=head);
        if(name!=='lamp')assert(ears>0);
      }
    }
  }
  for(const k of ['wall','side','ears']){
    const d=row(k);eq([d.mode,d.progress,d.turn,d.pressed],['search',3,3,-1]);
    eq(!!d.prompt,k==='wall');
  }
  eq([row('side').distance,row('ears').distance],[.45,.474342]);
  for(const [key,progress,turn,pressed,signal] of [
    ['nine',2.75,2,2,'red'],['short',3,3,-1,'red'],['fixed',4,-1,-1,'green']]){
    const d=row(key);
    eq([d.hand,d.progress,d.turn,d.pressed,d.signal],['right',progress,turn,pressed,signal]);
    eq(d.lenses,row('nine').lenses);
  }
}
async function replay(){
  const pool=await load(),make=await stereo(),images=new Map(),sessions=[];
  for(const [hand,key,steps] of runs){
    const frame=make(),wanted=new Map(steps);
    const r=await trace(pool,hand,key,(q,p,id)=>{
      const k=q.b.steps,label=wanted.get(k);if(!label)return;
      eq(key,id);assert(!images.has(label));wanted.delete(k);
      const view=frame(q,p,key,{detail:zoom.has(label)}),d=view.notes;
      console.log('Eyes',hand,key,k,label,d.phase,d.mode,d.pace,d.distance,JSON.stringify(d.projection),JSON.stringify(features(d)));
      images.set(label,view);
    });
    eq(wanted.size,0);sessions.push([hand,key,hash(r)]);
    if(r.caught)assert(steps.every(([k])=>k<=r.caught));
    else eq([r.fixed,r.closest.slice(0,2)],[21015,[.45,20736]]);
  }
  check(images);
  return {images,evidence:{renderer,sessions,runs,assets:pool.assets}};
}
// Measure each of the final sixteen 60 Hz poses. A hypothetical head
// by itself gives the projection, not a second picture of the creature.
async function edge(){
  const pool=await load(),make=await stereo(),all=[];
  for(const hand of ['left','right']){
    const standard=input(hand,'run'),down=input(hand,'dip');
    eq(standard.legs,down.legs);eq(standard.rows.length,down.rows.length);
    const stripped=p=>hash(p.rows.map(({head,...r})=>[head.slice(0,3),r]));
    eq(stripped(standard),stripped(down));assert(standard.commands!==down.commands);
    let first;
    for(const key of ['run','dip']){
      const frame=make(),frames=[],track=[];
      const r=await trace(pool,hand,key,(q,p,id)=>{
        const k=q.b.steps;
        if(k<17775||k>17790)return;
        const {notes:d}=frame(q,p,id,{pixels:false});
        eq([d.phase,d.pace,d.mode],['free','run','hunt']);
        track.push([k,d.guard,d.at,d.actor,d.distance,d.yaw,d.lenses.map(c=>c.view.slice(12))]);
        const row=[k,d.distance,d.pitch,d.projection,features(d),d.marks.map(m=>m.mask)];
        frames.push(row);
        console.log('Edge',hand,key,JSON.stringify(row));
      });
      eq(frames.map(e=>e[0]),Array.from({length:16},(_,i)=>17775+i));eq(r.caught,17790);
      if(!first)first=track;else eq(first,track);
      const windows=[0,1].map(i=>[3,4].map(f=>frames.filter(row=>row[f][i][f===3?0:1]>0).map(a=>a[0])));
      const rec=[hand,key,hash(r),hash(track),hash(frames),windows];
      console.log('Span',JSON.stringify(rec));all.push(rec);
    }
  }
  console.log('Windows',all.length,hash(all));
}
export function plates(op,dest='out/work/plates528'){
  if(op==='labels'){for(const s of spec)console.log('Labels',s[0],labels(s).length);return;}
  if(op==='eyes')return replay();
  if(op==='edge')return edge();
  return assemble(op,dest,spec,replay);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
