// R613. The look-back input must not buy time, light, an altered patrol
// or a move. Prove the visit first, even if it contains no visible head.
// node tools/lib/glance-proof.mjs run straight DIR [turned DIR]
// node tools/lib/glance-proof.mjs sneak straight DIR [turned DIR]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {replay} from './trolley-return-check.mjs';
import {hash,hz,per} from './listener-walk.mjs';
import {tracking} from './trolley-stride-check.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {alarm,compare} from './trolley-armour-proof.mjs';
import {endings} from './trolley-armour-live.mjs';
import {build as installed} from './ringed-proof.mjs';
import {turns,angle,finalSteps} from './glance-route.mjs';
import {plans,inspect,build,routes,directions} from './glance-live.mjs';

const eq=assert.deepStrictEqual;
const pins={
  run:{
    straight:['ddd77109455ed279aba64b3ddfa87e0c5f650e88961760e6b8c84eb4d0ae2c70','b002467a2d160f26859b28d608b84ea9d60998dcfd228bd9b7ed81bdf435f288'],
    turned:['a79292083d98efb435eadfc3f324525a97d4330c7395df33c0925cac3b3914a5','923691a5ac6c6ce71058e1939179628ee1cd19f153ce73b85ab370bd19e520a5']
  },
  sneak:{
    straight:['144df5d2aa3072d6923539856054631257e5c94c41cad4ca4f81ba795a6ecf00','5b954b0f4973b4fd61298cbd6127fee138dfd299feda09f54237f2caffe26739'],
    turned:['1d72d5a4dcc3b747d7bce2928b67893ac527493108101131f3679b2f867090a6','9c5ca8f8448607dc0e27b2350c57dec01fe7b916a2a506c54a76b15d0e93bc38']
  }
};

// Independent input run. The Statue steps down from the plinth during
// the sneak; record its true height rather than assuming it stays up.
export async function reference(api,p){
  const heights=[];
  const x=await replay({...api,makeWay(o){
    const way=api.makeWay(o);
    return {...way,frame(args){
      const result=way.frame(args),s=o.game.session;
      heights.push(s.over?null:s.creature(0,0).up);
      return result;
    }};
  }},p);
  eq([x.summary.body,x.summary.rules],pins[p.mode][p.direction]);
  eq(heights.length,x.frames.length);
  return {...x,heights};
}
const wrap=a=>Math.atan2(Math.sin(a*Math.PI/180),Math.cos(a*Math.PI/180))*180/Math.PI;
const fixed=n=>+n.toFixed(7);
function senses(v){
  return v.beats.map(b=>[b.step,b.guardNode,b.events,b.track.map(q=>[
    q.id,q.awake,q.mode,q.node,q.sees,q.heard,q.heardHide,q.knows])]);
}
const sounds=v=>v.beats.map(b=>b.sounds);
const outcome=v=>[v.interruption.step,v.interruption.t,v.interruption.result.caughtBy,
  v.interruption.result.catchWhile,v.interruption.result.jobsFixed,v.log.at(-1).summaryLine];
export function match(a,b){
  eq([a.plan.direction,b.plan.direction],directions);
  const A=a.v,B=b.v,mode=A.mode;
  eq([A.summary,A.script,A.mode,A.iwer,A.version,A.card,A.eye,A.first,A.query,A.log.length,outcome(A)],
     [B.summary,B.script,B.mode,B.iwer,B.version,B.card,B.eye,B.first,B.query,B.log.length,outcome(B)]);
  eq(senses(A),senses(B),'what the patrol detected');
  eq(sounds(A),sounds(B),'requested sound events');
  eq(alarm(A),alarm(B),'fault and flashing light');
  const cut=turns[mode][0][0],stop=A.interruption;
  eq([B.interruption.i,stop.step],[stop.i,endings[mode].step]);
  let position=0,turn=0,turnError=0,changed=0,common=0;
  const lead=[];
  // The simulated night's absolute render counter can start on a
  // different number when title assets finish loading. Use body steps.
  for(let i=2;i<stop.i;i++){
    const r=A.log[i],q=B.log[i],k=r.game.steps,id=mode+' packet '+i;
    const key=(r,v)=>[r.phase,r.clock-v.log[2].clock,r.game.steps,r.game.phase,r.game.pace,r.pulses,r.t,
      r.tabletState,r.torch.on,r.player.room,r.player.hidden,r.raw,r.veil,r.keys?.light,r.keys?.strobe];
    eq(key(r,A),key(q,B),id);
    if(k<=cut){eq(r.controls,q.controls,id);eq(r.game,q.game,id);eq(r.figures,q.figures,id);common++;}
    const d=Math.hypot(r.game.x-q.game.x,r.game.z-q.game.z),a=wrap(q.head.yaw-r.head.yaw);
    assert(Number.isFinite(d)&&Number.isFinite(a));
    position=Math.max(position,d);
    turn=Math.max(turn,Math.abs(a));
    if(Math.abs(a)>.00001)changed++;
    if(k>=cut){
      assert(d<1e-6,id+' moved off path '+d);
      const error=Math.abs(wrap(angle(mode,k)-a));
      turnError=Math.max(turnError,error);assert(error<.0001,id+' wrong angle '+error);
      if(finalSteps(mode).includes(k))lead.push([k,stop.step-k,r.t,r.game.pace,fixed(d),fixed(a)]);
    }
  }
  eq(lead.map(q=>q[0]),finalSteps(mode));assert(changed>0&&turn>100);
  const refs=s=>s.v.shots.filter(q=>!q.part&&q.step<=cut).map(q=>[q.label,q.step,q.display.gl,q.frames[0].image.rgb]);
  const first=refs(a);assert(first.length>0);
  eq(first,refs(b),'same look before the turn');
  // Also compare all the fractional movement steps, not just pictures.
  if(a.ref&&b.ref){
    const x=a.ref.steps,y=b.ref.steps;eq(x.length,stop.step);eq(x.length,y.length);
    for(const [i,row] of x.entries()){
      eq(row.slice(3),y[i].slice(3),mode+' action '+i);
      const d=Math.hypot(row[0]-y[i][0],row[1]-y[i][1]);
      assert(d<1e-6,'body path at '+i);
      position=Math.max(position,d);
    }
  }
  return {mode,common,identicalViews:first.map(q=>q[1]),changed,turn,turnError,position,lead,
    sounds:hash(sounds(A)),events:hash(senses(A)),result:outcome(A)};
}

export async function load(mode,args){
  assert(routes.includes(mode)&&[2,4].includes(args.length));
  const rows=args.length===2?[args]:[args.slice(0,2),args.slice(2)];
  if(rows.length===2)eq(rows.map(q=>q[0]),directions);
  const all=await plans(),b=await build();eq(b.summary,installed);
  const data=rows.map(([direction,dir])=>{
    assert(directions.includes(direction)&&dir);
    const plan=all[mode][direction],item=inspect(dir,plan,b);
    eq([item.v.eye,plan.seed,hz,per],[640,20,60,15]);
    return {...item,dir};
  });
  b.site.clean();return data;
}
export async function confirm(api,item){
  const {v,plan:p,visit,observations,receipt}=item;
  const head=tracking(v),grips=rawGrips(v,p),sensor=alarm(v);
  const ref=await reference(api,p);
  const route=compare(v,p,ref);
  eq([route.steps,route.rules],[endings[p.mode].step,Math.ceil(endings[p.mode].step/per)]);
  eq(route.credits,[]);
  // Clipped prompts on the common, earlier part of the night are a
  // separate open issue. Do not discard or hide them in the receipt.
  assert(route.clipped.every(([k])=>k<turns[p.mode][0][0]));
  const audio=sounds(v),n=audio.reduce((n,r)=>n+r.length,0);
  const beats=[{...v.beats[0],sounds:[...v.beats[0].sounds,{what:'unexpected noise'}]},...v.beats.slice(1)];
  assert.throws(()=>compare({...v,beats},p,ref),/rule 0/);
  const last=v.log[v.interruption.i-1];
  eq([last.phase,last.game.steps,last.torch.on,last.veil.dark],['night',endings[p.mode].step-1,false,0]);
  return {ref,report:{mode:p.mode,direction:p.direction,visit,observations,receipt,program:v.program,
    tape:v.commands,head,grips,route,sensor,sounds:n,sound:hash(audio),senses:hash(senses(v)),result:outcome(v)}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...args]=process.argv.slice(2),{api}=await engine(),rows=[];
  if(mode==='logic'){
    eq(args,[]);
    const all=await plans();
    for(const key of routes)for(const direction of directions){
      const ref=await reference(api,all[key][direction]),s=ref.summary;
      console.log('Glance logic',key,direction,ref.frames.length,ref.steps.length,s.t,s.body,s.rules);
    }
  }else{
    const loaded=await load(mode,args);
    for(const item of loaded){
      const {ref,report}=await confirm(api,item);
      item.ref=ref;rows.push(report);console.log('Route receipt',JSON.stringify(report));
    }
    if(loaded.length===2){
      const pair=match(...loaded);rows.push(pair);console.log('Paired route',JSON.stringify(pair));
    }
    console.log('Checked route',mode,hash(rows));
  }
}
