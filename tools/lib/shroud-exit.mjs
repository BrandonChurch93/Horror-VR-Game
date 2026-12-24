// R658. Continue the unbroken title recording with ordinary controller
// samples. The night itself schedules the next fault. This is an input
// and rules check, not evidence of a rendered view or headset performance.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,dt,rules,map} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {apparatus} from './tree-xr-pipe.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {refuge} from './refuge-route.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),label=s=>'H4-out-'+s;
const pin='9be17f7337e2b4490c45e0ccd83bb431e0d475c24cf1ca471fb0a12ed50e6709';
const original=()=>refuge({speed:2,lead:468,retry:true});
const sheet=map.hides.find(x=>x.code==='H4'),detail=XR.way.inside;
const when=hz*Math.ceil((rules.night-rules.jobs.tail+rules.jobs.first)/2+rules.jobs.jitter+1);
eq([hz,per,rules.jobs.count,when,sheet.kind,detail.aside,detail.under,detail.far],
  [60,15,3,17760,'among',.15,.3,.35]);
export const paths=['open','soft','walk','sprint','wait'];
const mix=(a,b,u)=>a.map((x,i)=>x+u*(b[i]-x));
export function onward(mode){
  assert(paths.includes(mode));
  const p=original(),{rows,timeline,labels}=p;
  let k=timeline.at(-1).k;
  eq([p.query.seed,p.commands,k,rows.length],[1180,pin,9436,404]);
  const base=rows.at(-1),offset=gripOffset('left');
  const home=base.left.pos.map((x,i)=>x+offset[i]);
  const handle=[-detail.aside,rules.hand.eye-detail.under,-detail.far];
  const scale=mode==='walk'?2:mode==='sprint'?4:1;
  function pad(n,tag,{angle=-11,hand=home,take=false,forward=false,click=false,tablet=false}={}){
    tag=label(tag);
    assert(Number.isSafeInteger(n)&&n>0&&!Object.hasOwn(labels,tag),tag);
    const r=structuredClone(base),a=angle*Math.PI/360;
    r.head.splice(3,4,Math.fround(Math.sin(a)),0,0,Math.fround(Math.cos(a)));
    r.left.pos=hand.map((x,i)=>Math.fround(x-offset[i]));
    r.left.buttons[1]=+take;r.left.buttons[3]=+click;r.left.buttons[4]=+tablet;
    r.left.axes.splice(2,2,0,forward?Math.fround(scale===1?-.55:-1):0);
    while(n){
      const step=Math.min(n,hz);k+=step;n-=step;
      timeline.push({i:rows.length,k,label:n?'':tag});
      rows.push({...structuredClone(r),n:step});
    }
    labels[tag]=k;
  }
  // Keep the controller at rest through the pre-set alarm window in
  // just one visit. Check the tablet by a real button edge, then put it down.
  if(mode==='wait'){
    pad(when-k,'listen');pad(1,'check',{tablet:true});pad(hz,'read');
    pad(1,'close',{tablet:true});pad(hz,'lower');
  }
  for(let j=1;j<=6;j++)pad(5,'reach'+j,{hand:mix(home,handle,j/6),angle:-11-4*j});
  const held={hand:handle,angle:-35,take:mode!=='open'};
  pad(1,'squeeze',held);pad(5,'grasp',held);
  pad(1,'release',{...held,take:false});
  for(let j=1;j<=6;j++)pad(5,'return'+j,{hand:mix(handle,home,j/6),angle:-35+4*j});
  // Dwell beyond the normal exit slide. Ask for three metres of movement.
  // Measure how far the guard really gets; never set a body coordinate.
  pad(36,'outside');pad(1,'move',{forward:true,click:scale===4});
  pad(3*hz/scale-1,'aisle',{forward:true});pad(1,'stop');
  pad(10*hz,'after');
  eq(hash(rows.slice(0,404)),pin);
  return {...p,mode,commands:hash(rows),last:k};
}
export function outcome(a,p,ref){
  const {steps,frames,beats,summary:s}=a;
  eq(steps.slice(0,9436),ref.steps);eq(beats.slice(0,630),ref.beats);
  eq([s.tape,s.hand,ref.summary.steps,ref.summary.t],[p.commands,'left',9436,157.25]);
  const part=beats.slice(630),tail=frames.slice(ref.frames.length);
  const take=tail.find(f=>f.label===label('squeeze'));
  const end=tail.at(-1),g=tail.find(f=>f.label===label('aisle'));
  const modes=part.flatMap((f,i)=>f.mode!==(i?part[i-1]:ref.beats.at(-1)).mode?[[f.step,f.mode]]:[]);
  const changes=s.changes.filter(([step])=>step>9436);
  const uses=s.uses.filter(([step])=>step>9436);
  const events=a.events.filter(e=>e.step>9436);
  const button=tail.filter(f=>f.tablet).map(f=>[f.k,f.phase]);
  // The first rule tick is spent starting the exit. Every remaining
  // body sample must lie on the slide, including its final endpoint.
  const span=(Math.ceil(rules.player.hideExit/dt)-1)*per;
  const path=Math.hypot(sheet.ex-sheet.x,sheet.ey-sheet.y);
  eq([span,path],[45,1.25]);
  let slide=0;
  const travel=steps.slice(9436).reduce((r,[x,z,,,pace,phase],i)=>{
    const [u,w]=steps[9435+i],d=Math.hypot(x-u,z-w);
    if(phase==='free'){
      eq(slide,span);
      assert(d<=(pace==='still'?0:rules.player[pace])/hz+1e-7,p.mode+' unexpected movement '+i);
      r[0]+=d;
    }else if(phase==='exiting'){
      const t=++slide/span;
      assert(t<=1&&Math.abs(d-path/span)<1e-8,p.mode+' exit stride '+slide);
      assert(Math.hypot(x-sheet.x-(sheet.ex-sheet.x)*t,z-sheet.y-(sheet.ey-sheet.y)*t)<1e-8);
      r[1]+=d;
    }else assert(slide===0&&d<1e-8&&phase==='hidden');
    return r;
  },[0,0]).map(round);
  return {mode:p.mode,inputs:p.commands,body:s.body,rules:s.rules,steps:s.steps,t:s.t,phase:end.phase,
    result:s.result,changes,events,uses,modes,travel,slide,button:button.length?[button[0],button.at(-1)]:[],
    grip:take?[take.k,take.cur?.code,take.cur?.kind,take.cur?.held,take.last]:null,
    aisle:g?[g.k,round(g.x),round(g.z),g.phase,g.pace]:null,jobs:beats.at(-1).jobs,
    leave:part.filter(b=>b.input.leave).map(b=>b.step),heard:beats.at(-1).heard};
}
// The rules can record a catch one step before the body stops. Check
// both clocks. Reaching the end of the aisle alone is not an escape.
export function checkOutcomes(reports){
  eq(reports.map(r=>r.mode),paths);
  const [open,soft,walk,sprint,wait]=reports;
  for(const r of reports){
    const delayed=r===wait,stayed=r===open;
    const grip=delayed?17913:9467,begin=delayed?17926:9481;
    const time=delayed?298.75:158;
    eq(r.grip,[grip,'H4','take',!stayed,{code:'H4',mode:stayed?'in':'out',
      kind:'take',open:true,step:stayed?8579:grip-1}]);
    eq(r.uses,stayed?[]:[[grip,'hidden']]);
    eq(r.leave,stayed?[]:[begin-1]);
    eq(r.changes,stayed?[]:[[begin,time,'exiting'],[begin+45,time+.75,'free']]);
    eq(r.events.filter(e=>e.type==='unhide'),stayed?[]:[{step:begin+44,t:time+.75,type:'unhide'}]);
    eq([r.phase,r.slide,r.travel],stayed?['hidden',0,[0,0]]:['free',45,[3,1.25]]);
    eq(r.jobs,delayed?[['J4',125.25],['J11',-1]]:[['J4',125.25]]);
    eq(r.button,delayed?[[17761,'hidden'],[17821,'hidden']]:[]);
    eq([r.heard,r.modes],r===sprint?[159.75,[[9540,'hunt']]]:[125.25,[]]);
    if(r!==sprint)eq(r.result,null);
  }
  eq(reports.map(r=>[r.steps,r.t,r.aisle]),[
    [10320,171.75,[9719,28.4,1.5,'hidden','still']],
    [10320,171.75,[9719,28.4,5.75,'free','sneak']],
    [10230,170.25,[9629,28.4,5.75,'free','walk']],
    [9631,160.5,[9584,28.4,5.75,'free','run']],
    [18766,312.75,[18165,28.4,5.75,'free','sneak']]
  ]);
  eq(open.events,[]);
  eq(soft.events,[{step:9525,t:158.75,type:'unhide'}]);
  eq(walk.events,soft.events);
  eq(sprint.events.slice(1),[
    {step:9540,t:159,type:'hunt',who:'listener'},
    {step:9630,t:160.5,type:'caught',who:'listener'}
  ]);
  eq([sprint.result.win,sprint.result.caughtBy,sprint.result.tCatch],[false,'listener',160.5]);
  eq(wait.events.filter(e=>e.type==='break'||e.type==='wake'),[
    {step:16200,t:270,type:'wake',who:'statue'},
    {step:16830,t:280.5,type:'break',job:'J11',walk:45.3}
  ]);
  // Include the entire input, body and rule signatures, not just milestones.
  eq(hash(reports),'3d768fbdbb6a0a67c48bda00a21fdb8aad415602e162363080cd3fb6d06a147d');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const e=await engine(),ref=(await apparatus(e))(original()),reports=[];
  for(const m of paths){
    const p=onward(m),v=(await apparatus(e))(p),r=outcome(v,p,ref);
    reports.push(r);console.log('Exit',JSON.stringify(r));
  }
  checkOutcomes(reports);
  console.log('From cover',reports.length,hash(reports));
}
