// R782. A turn for the chase, not a forced camera move. Start at the
// end of the exit fade. Keep every pair of eyes up to the opening lunge
// or the last free stride. No colour, visibility threshold or interpolation.
// node tools/lib/vespers-window.mjs onBeat|after [left|right]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz} from './listener-walk.mjs';
import {lab,play} from './matins-room.mjs';
import {stereo,mark} from './matins-depth.mjs';
import {pair} from './evensong-pair.mjs';
import {dawn} from './evensong-input.mjs';
import {turnTape,degrees} from './vespers-input.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
// An interval includes its two ends. The axis advances once per
// fixed step, including when the body counter stops at contact.
export function intervals(rows,test){
  const result=[];
  for(const [i,r] of rows.entries()){
    if(i)eq(rows[i-1][0]+1,r[0]);
    if(!test(r))continue;
    if(result.at(-1)?.[1]===r[0]-1)result.at(-1)[1]=r[0];
    else result.push([r[0],r[0]]);
  }
  return result;
}
export function spans(rows){
  const lit=(row,i)=>row[3][i][0]>0;
  const each=[0,1].map(i=>intervals(rows,r=>lit(r,i)));
  const both=intervals(rows,r=>lit(r,0)&&lit(r,1));
  const actor=intervals(rows,r=>r[3].every(x=>x[1]>0));
  const clipped=intervals(rows,r=>r[3].some(x=>x[0]>0&&x[4]));
  const oneEye=intervals(rows,r=>lit(r,0)!==lit(r,1));
  const missing=intervals(rows,r=>r[3].every(x=>x[2]===0));
  const behind=intervals(rows,r=>r[3].some(x=>x[2]>0&&x[0]===0));
  return {each,both,oneEye,actor,clipped,missing,behind};
}

export async function windowOf(key,hand='left'){
  assert(pair.includes(key)&&['left','right'].includes(hand));
  const pool=await lab(),p=turnTape(hand,key),read=(await stereo())();
  const first=43008,early=key==='onBeat',end=early?43141+18:dawn-1;
  const rows=[],frames=[];
  function check(ctx){
    const {game,k,elapsed,phase,state}=ctx,ordinal=k+elapsed;
    if(k<first||ordinal>end)return;
    eq([ordinal,phase,game.body.state.phase,state.veil.dark],
       [first+rows.length,early&&ordinal>=43141?'caught':'night','free',0]);
    const {notes:d}=read(ctx,key+'Turn');
    eq([d.step,d.elapsed,d.mark,d.body,d.hide,d.tablet,d.dark],[k,elapsed,mark(ctx),'free',false,false,0]);
    eq(round(d.yaw),round(2*Math.PI+degrees(k)*Math.PI/180));
    // Keep the displayed turn separate from the body yaw. The rig
    // interpolates one step behind on the moving part of the run.
    const view=round(state.head.yaw);
    if(phase==='night')assert(Math.abs(view-degrees(k-1))<1e-4);
    const eyes=d.marks.map(m=>{
      const head=m.seen.head??0,box=m.bounds.head;
      eq(!!box,head>0);assert(head<=m.solo&&head<=m.visible&&m.visible<=m.projected);
      if(box)assert(box.every(v=>v>=0&&v<640));
      const edge=!!box&&(box[0]===0||box[1]===0||box[2]===639||box[3]===639);
      return [head,m.visible,m.solo,m.projected,edge];
    });
    rows.push([ordinal,d.mark,view,eyes]);
    frames.push([d.mark,d.eyes,d.pose,d.marks.map(m=>m.mask)]);
    if(rows.length%30===0)console.log('Progress',hand,key,d.mark,rows.length);
  }
  const r=await play(pool,p,check);
  eq([r.stop,r.finish,r.report.jobsFixed,rows.length],[early?43141:dawn,early?'caught':'dawn',3,end-first+1]);
  const at=k=>rows[k-first];
  for(const k of [43132,43140,43141])assert(at(k)[3].every(v=>v[0]>0));
  if(early)eq(at(end)[1],'c18');
  else assert(at(end)[3].every(v=>v[3]===0));
  const spansOut=spans(rows),turns=new Set([first,43132,43140,43141,end]);
  for(const list of [...spansOut.each,spansOut.both,spansOut.oneEye,spansOut.actor]){
    for(const [s,e] of list)for(const k of [s-1,s,e,e+1])if(k>=first&&k<=end)turns.add(k);
  }
  const summary={key,hand,first,end,hz,pairs:rows.length,windows:spansOut,
    at:[...turns].sort((a,b)=>a-b).map(at),samples:hash(rows),geometry:hash(frames),
    replay:hash(r),commands:p.commands,pad:r.pad,next:r.next};
  return {summary,rows,frames};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,hand,...extra]=process.argv.slice(2);eq(extra,[]);
  const {summary,rows,frames}=await windowOf(key,hand);
  console.log('Window',hash(summary),JSON.stringify(summary));
  console.log('Steps',JSON.stringify(rows));
  console.log('Geometry',JSON.stringify(frames));
}
