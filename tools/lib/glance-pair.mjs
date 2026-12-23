// R613: join two separate completed, single-visit eye audits. Never
// exchange an eye, a masked picture or a time between the two visits.
// node tools/lib/glance-pair.mjs MODE A_DIR A_LOG B_DIR B_LOG
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz,per,dt} from './listener-walk.mjs';
import {pursuit,sightlines} from './trolley-armour-eyes.mjs';
import {directions} from './glance-live.mjs';
import {finalSteps} from './glance-route.mjs';
import {load,confirm,match} from './glance-proof.mjs';
import {verdict} from './glance-eyes.mjs';

const eq=assert.deepStrictEqual;
const json=x=>JSON.parse(JSON.stringify(x)),round=x=>+x.toFixed(5);
const sign=(report,brief)=>hash([[[report,brief]],null]);
function parse(log,mode,direction){
  const lines=read(log,'utf8').trimEnd().split(/\r?\n/);
  const fields=name=>lines.filter(s=>s.startsWith(name+' ')).map(s=>s.slice(name.length+1));
  const field=name=>{const a=fields(name);eq(a.length,1,name);return a[0];};
  const one=name=>JSON.parse(field(name));
  const report=one('Route receipt'),brief=one('Glance eyes');
  eq([report.mode,brief.mode,report.direction,brief.direction],[mode,mode,direction,direction]);
  const records=fields('Player '+direction).map(s=>JSON.parse(s));
  eq(records.length,fields('Player').length);
  const other=one('Not a warning '+direction),blocked=one('Obstructions '+direction),chase=one('Pursuit '+direction);
  const seal=sign(report,brief);
  eq(field('Checked XR'),mode+' '+seal);
  return {report,brief,records,other,blocked,chase,seal};
}
// Verify the exported per-step rows against the independent input run
// and the display and restoration receipts. The pixel comparison itself
// was done on the machine with that session's lossless images, not here.
async function signed(item,report,log){
  const {v,plan:p}=item,{mode,direction}=p,h=v.interruption;
  const r=parse(log,mode,direction),{records,other,blocked,chase,brief}=r;
  eq(r.report,json(report),'not this visit');
  eq(records.map(q=>q.step),p.payload.marks.slice(0,-1));
  const byIndex=new Map(),shots=v.shots.filter(q=>!q.part),views=[];
  eq(shots.length,records.length+other.length);
  for(const [i,s] of shots.entries()){
    const a=v.log[s.index],j=i-records.length;
    const b=s.display.identical?s:v.shots.find(x=>x.label==='live-'+s.label);
    assert(b&&!byIndex.has(s.index));byIndex.set(s.index,s);
    const q=j<0?records[i]:other[j];
    eq([b.index,b.frames[0].gl,b.frames[0].image.rgb,b.frames[0].mask],[s.index,s.display.gl,q.rgb,false]);
    eq([q.live,q.label,q.step],[s.display.identical,b.label,a.game.steps]);
    if(s.frames.length===3){
      eq(s.frames.map(f=>f.mask),[false,true,false]);
      eq(s.frames[0].image.rgb,s.frames[2].image.rgb);
      if(q.changed)eq(q.changed.some(Boolean),s.frames[0].image.rgb!==s.frames[1].image.rgb);
    }
    if(j>=0){
      assert(s.index>=h.i);
      eq([q.age,q.phase,q.black],[a.clock-h.step-v.log[2].clock,a.phase,!!a.caught?.black]);
      continue;
    }
    const root=a.figures[a.target],dx=a.head.x-root.at[0],dz=a.head.z-root.at[2];
    // Match the original sightline observer's order of operations.
    // Reassociating the last two factors can change the last bit.
    const degrees=180/Math.PI,d=Math.atan2(dx,dz)-a.head.yaw/degrees;
    const angle=Math.atan2(Math.sin(d),Math.cos(d))*degrees;
    const gap=h.step-s.step;
    eq([q.gap,q.remaining,q.at,q.t,q.yaw,q.bearing,q.metres,q.room,q.mode],
      [gap,round(gap/hz),round((s.step-1)/hz),Math.floor((s.step-1)/per)*dt,round(a.head.yaw),
        round(angle),round(Math.hypot(dx,dz)),a.player.room,a.actors[a.target].mode]);
    eq([q.selected,q.hunt],[finalSteps(mode).includes(s.step),chase.some(c=>c.step===s.step)]);
    eq([a.phase,a.caught?.who??null,a.torch.on,a.tabletState,a.draws.omit,root.name,root.shown],
      ['night',null,false,false,false,h.result.caughtBy,true]);
    const eyes=[0,1].map(e=>{
      const [changed,strong,projected,inside,headStrong]=[q.changed[e],q.strong[e],q.projected[e],q.inside[e],q.head[e]];
      assert(changed>=strong&&strong>=headStrong&&changed>=inside&&inside>=headStrong&&projected>=inside);
      eq(s.head[e].reduce((n,[,len])=>n+len,0),projected);
      assert(q.origins[e]>=0&&q.origins[e]<=16);
      return {changed,projected,headStrong,passes:q.blocks[e]>=12&&q.delta[e]>=16};
    });
    const x={step:s.step,phase:a.phase,age:null,index:s.index,matches:q.live,eyes,
      dark:a.veil.dark,cut:a.veil.cut,black:false,focus:root.name,drawn:root.shown,bearing:angle,rays:a.targetRays,
      both:q.live&&eyes.every(e=>e.passes),heads:q.live&&eyes.every(e=>e.headStrong>0),
      origins:q.origins.map(originsClearing=>({originsClearing})),label:s.label,t:a.t};
    eq([x.both,x.heads,verdict(x,h)],[q.both,q.heads,q.result]);
    views.push(x);
  }
  const {records:route,...ch}=pursuit(v,views);
  eq(json(route),chase);eq(json(ch),brief.chase);
  const {files,rows}=await sightlines(v,views);
  eq(json(rows),blocked);
  eq(hash({records,other,blocked,files,chase}),brief.details,'eye detail digest');
  for(const [selection,subject] of [['all',records],['during',records.filter(q=>q.hunt)],['chosen',records.filter(q=>q.selected)]]){
    const clear=subject.filter(q=>q.result==='clear').map(q=>q.step);
    eq([brief[selection].n,brief[selection].clearSteps],[subject.length,clear]);
  }
  return r;
}
export async function pair(mode,a,aLog,b,bLog){
  const [left,right]=directions;
  const rows=await load(mode,[left,a,right,b]),{api}=await engine();
  const results=[];
  for(const [i,item] of rows.entries()){
    const {ref,report}=await confirm(api,item);
    item.ref=ref;
    results.push(await signed(item,report,i?bLog:aLog));
  }
  const matchInfo=match(...rows);
  const body=q=>q.records.map(x=>[x.step,x.gap,x.hunt,x.room,x.t,x.selected]);
  eq(body(results[0]),body(results[1]));
  const proofs=results.map(q=>q.seal);
  const seal=hash([proofs,matchInfo]);
  return {rows,results,proofs,matchInfo,seal};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...args]=process.argv.slice(2);eq(args.length,4);
  const {results,matchInfo,seal,proofs}=await pair(mode,...args);
  console.log('Paired route',JSON.stringify(matchInfo));
  for(const {brief,records} of results){
    console.log('Verified eyes',JSON.stringify(brief));
    for(const q of records){
      console.log('Before contact',brief.direction,q.step,q.remaining,q.hunt,q.selected,q.result,q.head,q.blocks,q.delta,q.origins);
    }
  }
  console.log('Single seals',...proofs);
  console.log('Paired eyes',mode,seal);
}
