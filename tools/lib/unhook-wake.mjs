// R750. Put the withdrawal itself into the two Listener timings.
// Merely playing the old tapes would never engage the new guide.
// node tools/lib/unhook-wake.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import {prepare} from './caddy-route.mjs';
import {summary} from './caddy-check.mjs';
import {collider} from './caddy-contact.mjs';
import {hash,hz,per} from './listener-walk.mjs';
import {copy as prior} from './regrip-copy.mjs';
import {wake,visit} from './regrip-wake.mjs';
import {pull} from './unhook-input.mjs';
import {copy} from './unhook-copy.mjs';
import {clatter} from './unhook-check.mjs';
import {sample,sweep} from './unhook-sweep.mjs';

const eq=assert.deepStrictEqual,first=3256;
const at=(rows,s)=>rows.at(-1-4140+s);
const mm=d=>+(d*1000).toFixed(3);
export const paces=['stop','step','run'];
export function moving(late,pace){
  const rows=wake(late,pace);
  const {rows:tape,marks}=pull('range');
  const from=s=>tape[marks.end.row+s-marks.end.step];
  const straight=at(rows,first).left.pos;
  eq(straight,from(1072).left.pos);
  for(let i=1;i<=24;i++){
    const row=at(rows,first+i);
    eq([row.n,row.left.pos],[1,straight]);
    // Out over 11 steps, squeeze outside reach on 13, come back.
    // Retain the old reopening, second grip and release. Positions
    // match for the last four steps before that second grip.
    const j=Math.min(11,i,24-i);
    row.left.pos=from(1072+j).left.pos.slice();
    if(i<13)row.left.buttons[1]=0;
  }
  for(const s of [3256,3268,3269,3274,3275,3284,3285,3286]){
    eq(at(rows,s).left.buttons[1],Number(s===3269||s===3274||s===3284||s===3285&&late));
  }
  return rows;
}

export async function chase(pool,g,hand,late,pace,observe){
  const rows=moving(late,pace),tape=hash(rows),active=[],poses=[],path=[],offers=[];
  const inward=[],hits=[],between=[],descent=[],trial=!!g.identity.withdraw;
  let faces,max=0,worst,high,prior,checks=0,travel=0;
  const r=await g.run(pool,rows,{hand,mount:g.mount,each({b}){
    path.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace]);
  },observe(q){
    const {trial:t,b,state,o,i}=q,s=b.steps;
    if(t.state.withdraw)active.push(s);
    if(t.state.inbound)inward.push([s,t.state.mode]);
    if(s>=first&&s<=3296){
      const glove=pool.hands.left,wrist=glove.group.getWorldPosition(new Vector3());
      const raw=new Vector3().fromArray(state.hand);
      const distance=Math.hypot(raw.x-o.x,raw.z-o.z),gap=raw.distanceTo(wrist);
      if(s<=3274&&gap>max){max=gap;worst=s;}
      const offer=state.offer===i;
      if(offers.at(-1)?.[1]!==offer)offers.push([s,offer]);
      if(s===3269)eq([mm(distance),offer,b.holding],[351,false,-1]);
      if(s===3274)eq([offer,b.holding,glove.state.rest>.9],[true,-1,true]);
      if(s===3275)eq([offer,b.holding,glove.state.rest],[true,-1,0]);
      if(s===3284){
        high=mm(gap);eq([b.holding,o.y,high],[i,1,207.362]);
      }
      if(s<3284)eq(b.holding,-1);
      faces??=collider(t.mesh);
      const contact=faces.glove(glove.mesh,t.mesh.matrixWorld.clone().invert());
      if(contact.hits)hits.push([s,contact.parts]);
      const now=sample(q);
      if(prior){
        const probe=sweep(q,faces,prior,now,16);
        checks+=probe.count;
        if(probe.contacts.length){
          for(const c of probe.contacts)eq(c[3].parts.grip,c[3].hits);
          between.push([prior.s,probe.contacts[0][1],probe.contacts.at(-1)[1],probe.contacts.length]);
        }
        if(s>=3275&&s<=3284){
          travel=Math.max(travel,wrist.distanceTo(prior.hand.p));
          if(trial)assert(wrist.y<=prior.hand.p.y+1e-6,hand+' lifted on return '+s);
          if(t.state.inbound)assert(Math.abs(t.state.inbound.offset-gap)<2e-6);
          descent.push([s,mm(wrist.y),mm(gap)]);
        }
      }
      prior=now;
      poses.push([s,state.hand,wrist.toArray(),t.state.mode,mm(gap),glove.state.rest]);
    }
    observe?.(q);
  }});
  eq(hash(rows),tape);eq(r.grabs,[3178,3284]);
  eq(r.throws.map(t=>[t.step,t.speed]),[[first,0],[3285+Number(late),0]]);
  eq(r.landings.map(([s,,y])=>[s,y]),[[3267,1],[3285+Number(late),1]]);
  const sound=clatter(r);
  eq(sound.map(([s])=>s),[3270,late?3300:3285]);
  eq(r.beats[3300/per].mode,late?'hunt':'patrol');
  eq([poses.length,checks,descent.length],[41,600,10]);
  // The old path is a positive control. Three glove triangles touched
  // the grip at one draw, with contacts on either side of that draw.
  const clips=!trial&&hand==='left';
  eq(hits,clips?[[3279,{grip:3}]]:[],hand+' at draw');
  eq(between,clips?[[3278,10,15,6],[3279,1,10,10]]:[],hand+' between draws');
  if(trial){
    eq([active[0],active.at(-1),active.length],[3257,3271,15]);
    eq([mm(max),worst],[hand==='left'?113.537:67.32,3258]);
    eq(inward,[[3275,'line up'],[3276,'line up'],[3277,'line up'],[3278,'line up'],[3279,'down sleeve']]);
    assert(travel<=3.6/hz+1e-8);
  }else eq([active,inward],[[],[]]);
  const result=pace==='run'?(late?58.5:60.25):pace==='step'&&late?58:null;
  eq(r.result?[r.result.caughtBy,r.result.endT]:null,result?['listener',result]:null);
  if(!result)eq([r.steps,r.beats.at(-1).step/hz],[4140,68.75]);
  const record={tape,run:summary(r),route:hash(path),full:hash(r),poses:hash(poses),offers,
    active,peak:mm(max),worst,high,sound,inward,descent,travel:mm(travel),checks,hits,between};
  return {record,r,path};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pool=await prepare(),old=await prior(),g=await copy(),all={};
  for(const hand of ['left','right'])for(const pace of paces){
    const earlier=moving(false,pace),later=moving(true,pace);
    at(later,3285).left.buttons[1]=0;eq(later,earlier);
    for(const late of [false,true]){
      const key=[hand,pace,late?'late':'early'].join(' ');
      // Preserve the old route verbatim as well as running with motion.
      const a=await visit(pool,old,hand,late,pace);
      const b=await visit(pool,g,hand,late,pace);
      eq(b,a,key+' stationary');
      const initial=await chase(pool,old,hand,late,pace);
      const current=await chase(pool,g,hand,late,pace);
      eq(initial.r,current.r,key+' moving');
      eq(current.path,a.path,key+' same movement');
      eq(current.record.offers,initial.record.offers,key+' same offers');
      for(const name of ['steps','frames','rules','grabs','throws','landings','result'])
        eq(current.record.run[name],a.record.run[name],key+' '+name);
      const row={stationary:hash(a.record),old:initial.record,trial:current.record};
      all[key]=row;
      console.log('Chase',key,hash(row),JSON.stringify(row));
    }
  }
  console.log('Hearing',Object.keys(all).length,hash(all));
}
