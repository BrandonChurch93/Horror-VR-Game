// R709. DIORAMA=out/work/diorama532 node tools/lib/farwatch-check.mjs
// No browser, graphics job, synthetic lighting or change to the night.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {previous} from './latched-run.mjs';
import {order} from './breakaway-route.mjs';
import {visit,program} from './breakaway-run.mjs';
import {inspect,combine} from './breakaway-eyes.mjs';
import {at} from './homeward-eyes.mjs';
import {prior,visit as former} from './daylight-run.mjs';
import {frames,sameRace} from './daylight-check.mjs';
import {current} from './sunrise-build.mjs';
import {program as dawn} from './sunrise-head.mjs';
import {visit as installed} from './sunrise-run.mjs';
import {looks,replay,museum} from './farwatch-motion.mjs';
import {lens,tree} from './farwatch-rays.mjs';
const eq=assert.deepStrictEqual;
const round=x=>+x.toFixed(6);
export const measured='5ad7b60a3196108bafe2a07f964661fe0c8495ca208361ccedc8865f7192679e';
const body={
  rush:'272f5dd63c88b52e49a91cb43b92cfe6a9284681ba3f57046bd187ecf68786c8',
  beat:'e34e31e10f95aabfaba56171fd881bf25e73963c5a2c1d8ca2f3c12796a97a09'
};
const bones={
  rush:'acf1b0a0bc3a623258ac95ea02162e33c093c99f730a8b11d3ca129bf9d7b2a6',
  beat:'eb3414d0536eb3f33951b7e0cc3162fc32b49ac73d21d2c9656040db3d0385d9'
};
function observation(data,k){
  const rows=data.observations.filter(o=>o.s.step===k&&o.r.phase==='night'&&o.r.night===1);
  eq(rows.length,1,'one free sample at '+k);return rows[0];
}
// A held draw advances the renderer count, not the player's clock.
// Verify the exact per-packet difference against the list of captures.
// No game field, including the head and rig, may change.
export function counters(a,b){
  const end=a.interruption.i;
  eq(end,b.interruption.i);
  const plan=v=>new Map(v.shots.filter(s=>s.index<=end).map(s=>[s.index,s.frames.length]));
  const first=plan(a),second=plan(b);
  let excess=0,skipped=0;
  for(let i=0;i<=end;i++){
    const x=a.log[i],y=b.log[i];
    eq([x.i,y.i,x.count-y.count],[i,i,excess]);
    if(first.has(i)===second.has(i))eq(x.draws,y.draws);
    else{
      assert(first.has(i)&&!second.has(i)&&x.draws.canvas>0);
      assert(Number.isInteger(x.draws.other)&&x.draws.other>=0);
      eq(x.draws,{omit:false,canvas:x.draws.canvas,other:x.draws.other,skipped:0,error:0});
      eq(y.draws,{...x.draws,omit:true,canvas:0,skipped:x.draws.canvas});skipped++;
    }
    // Exclude extra redraws AFTER the first ending image; those belong
    // to different closing-panel tests, not this free-play comparison.
    if(i<end)excess+=(first.get(i)??1)-(second.get(i)??1);
  }
  return [skipped,excess];
}
// R708 saved all six early looks, but only the very last late one.
// Check that intersection byte for byte. No claim of six fresh late
// readbacks: the remaining six come from the paired R706 visits.
async function compareArchive(mode,data){
  const rush=mode==='rush',p=program(mode);
  const base=rush?data:await former('before',false,data);
  const next=await installed(mode,false,rush?program:dawn,base);
  eq(next.v.summary,current);
  const old=data.v,now=next.v,counts=counters(old,now);
  eq(counts,rush?[0,0]:[26,88]);
  eq(p.rows.length,old.interruption.i+1);
  if(rush){
    for(const key of ['first','beats','log','shots','interruption','final','nextBeats','cameras'])
      eq(hash(old[key]),hash(now[key]),mode+' '+key);
  }else{
    // sameRace checks every packet through dawn except the two render
    // counters already checked above, plus the report and fresh start.
    eq(sameRace(now,old).packets,p.rows.length);
  }
  const steps=rush?looks(mode):[p.last-1];
  for(const k of steps){
    const a=observation(data,k),b=observation(next,k);
    eq(a.s.draw.eyes,b.s.draw.eyes);eq(hash(a.s.head),hash(b.s.head));
    frames(a);frames(b);
    for(const id of ['live','held','pursuer','again'])eq(sha(a.b[id]),sha(b.b[id]),mode+' '+k+' '+id);
  }
  return {steps,inputs:p.rows.length,counts,visit:next.visit,store:hash(next.store)};
}
export async function recording(fresh=true){
  sharp.cache(false);sharp.concurrency(1);
  const groups={},same={},samples={},archives={},base=await previous();
  for(const m of order){
    const data=await visit(m,false,base);
    eq(hash(data.store),prior[m]);
    archives[m]={visit:data.visit,proof:hash(data.store),renderer:data.v.card,build:data.v.summary};
    groups[m]=inspect(m,data);
    samples[m]=looks(m).map(k=>({shot:at(groups[m],k),raw:observation(data,k)}));
    if(fresh)same[m]=await compareArchive(m,data);
  }
  const pair=hash(combine(groups));
  eq(pair,'c14866cab6b5b22c5afa256f022edbee20d4c8b9154b92ebb1e8eb64af43995a');
  return {samples,pair,same,archives};
}
export async function measure({samples,pair,same},print=false){
  const {api}=await engine(),motion={},stats={},details=[];
  for(const m of order){
    const q=motion[m]=await replay(api,m);stats[m]=q.summary;
    eq([q.summary.body,q.summary.bones],[body[m],bones[m]]);
  }
  const room=await museum(api),staticTree=tree(room.faces);
  const eyes=samples.rush[0].raw.s.draw.eyes;
  const cameras=eyes.map((eye,i)=>lens(eye,i,staticTree));
  eq(cameras.length,2);
  for(const mode of order){
    const snapshots=motion[mode].frames;
    eq(samples[mode].map(q=>q.shot.k),looks(mode));
    for(const [i,frame] of snapshots.entries()){
      const {raw,shot}=samples[mode][i],{k,at:point,center}=frame;
      // A tiny negative yaw rounds to -0. Only canonicalise that signed
      // zero in the display value; compare both raw matrices unchanged.
      const angles=shot.look.map(x=>Object.is(x,-0)?0:x);
      eq([shot.k,shot.guard,shot.cover,angles,shot.torch,shot.room,shot.phase,shot.dark,shot.beam,shot.night],
        [k,[30,38.5],'free',[0,-12],false,'lobby','night',0,false,1]);
      eq(shot.actor.rule.mode,mode==='rush'?'hunt':'patrol');
      eq(raw.s.draw.eyes,eyes);eq(shot.live,sha(raw.b.live));
      const trace=cameras.map(c=>c.trace(frame,raw,shot));
      const guard=raw.r.head;
      const row={mode,k,live:shot.live,removed:sha(raw.b.pursuer),point:point.map(round),center:center.map(round),
        metres:round(Math.hypot(guard.x-point[0],guard.z-point[2])),
        eyes:trace.map(t=>t.result)};
      if(print)console.log('Sight',JSON.stringify(row));
      details.push({row,trace,raw,shot,frame});
    }
  }
  const report={pair,same,stats,lens:hash(eyes),files:room.pins,geometry:room.summary,rows:details.map(q=>q.row)};
  if(Object.keys(same).length)eq(hash(report),measured,'recordings or sightlines changed');
  return {report,details,room,cameras};
}
export function verdict({rows}){
  const take=mode=>rows.filter(r=>r.mode===mode);
  for(const m of order)eq(take(m).map(r=>r.k),looks(m));
  const closest=mode=>take(mode).filter(q=>q.eyes.every(e=>e.whole&&e.clear===e.total&&e.frontHead>0))
    .sort((a,b)=>a.metres-b.metres)[0]?.k??null;
  const eyes=rows.flatMap(q=>q.eyes);
  const select=(mode,f)=>take(mode).filter(q=>q.eyes.every(f)).map(q=>q.k);
  assert(eyes.every(e=>e.projected&&e.total&&e.whole));
  const result={views:eyes.length,paired:rows.length,closest:order.map(closest),
    clear:select('rush',e=>e.clear===e.total),passed:select('rush',e=>e.pass),
    hidden:select('beat',e=>!e.clear),blockedHeads:select('beat',e=>e.open===0),
    laterPass:select('beat',e=>e.pass)};
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert(args.length===0||args.length===1&&args[0]==='paired');
  const data=await recording(!args.length);
  console.log('Matches',JSON.stringify(data.same));
  const {report}=await measure(data,true);
  console.log('Farwatch',hash(report),JSON.stringify(verdict(report)));
}
