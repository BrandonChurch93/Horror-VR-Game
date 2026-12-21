// R529–530. No browser or recorded outcomes needed. Work the Workshop
// controls in a real night. Separate hero movements from the 4 Hz clock.
// node tools/lib/climate-replay.mjs [--original]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,dt,per,hash,rules,map} from './listener-walk.mjs';
import {route,offset,seed,code} from './climate-route.mjs';
import {XR,readOptions} from '../../src/xr/numbers.js';
import {playNight} from './night-xr-tape.mjs';
import {near,point} from './alarm-replay.mjs';

const eq=assert.deepEqual,at=(lo,hi,x)=>lo<=x&&x<=hi;
export const original='Hold the reset, then turn the dial back';
export const turn='Turn the dial until the light is green';
const reference={
  right:['e28c0e00a4a36e9019be4a8e6784d88ead03499363be9367c7d62448399167c9',
    '202101b6eaf6ec7c18115ba8efe90ff9712949cf3410dafa5a802308f7112ab8'],
  left:['04dd0c289ddc93eba8a4e223c2f5baf9a40ad2d9deb9a5198202da1c8ce53d42',
    '7b2e3642a75d84784593d5a1d7313a71efd0e14493e5a1bdd3237dbc207bfcc0']
};
const rooms=[[0,'office'],[37.25,'lobby'],[41,'hall'],[47.25,'corridor'],[49.5,'workshop']];
function count(a,light,fine){
  const end=fine?59.75:59.5,events=[],path=[],paid=[],quiet=[],alarm=[];
  const cue=what=>({what,job:code,x:40.2,z:.95});
  for(const [i,b] of a.entries()){
    const t=i*dt,broken=t>=33.5&&t<end;
    const use=at(53.5,56.25,t)||t===57||at(58,59.25,t)||t===end;
    if(use)paid.push(t);
    if(b.room!==path.at(-1)?.[1])path.push([t,b.room]);
    eq([b.t,b.rule,b.step,b.prev,b.haze,b.fire,b.out,b.input.fix,b.fixing],
      [t,i+1,i*per,'free',broken,false,false,use?0:-1,use&&broken?0:-1],'contact '+t);
    eq(b.jobs,t<33.5?[]:[{idx:0,code,node:84,secs:5,loud:false,brokeAt:33.5,
      fixedAt:broken?-1:end,prog:paid.length*dt,walk:46.51}],'bank '+t);
    const asks=[];
    if(use&&broken){asks.push({what:'fixing',job:code,loud:false,x:40.2,z:1});quiet.push(t);}
    if(broken){asks.push(cue('fault'));alarm.push(t);}
    if(t===33.5)asks.push(cue('fault starts'));
    if(t===end)asks.push(cue('fault fixed'));
    eq(b.sounds.filter(s=>s.job||s.what==='fixing'||s.what.startsWith('fault')),asks,'requests '+t);
    eq(b.actors.map(c=>c.slice(0,2)),[['statue',t>=40.5],['lamp',false],['listener',false]]);
    for(const e of b.events)events.push([t,e]);
  }
  eq(events,[[33.5,{type:'break',job:code,walk:46.5}],[40.5,{type:'wake',who:'statue'}],
    [40.5,{type:'aware',who:'statue',d:20.4,mr:16,seen:true,sting:false}],
    [40.5,{type:'hunt',who:'statue'}],[54.25,{type:'aware',who:'statue',d:16,mr:16,seen:false,sting:false}],
    [end,{type:'fixed',job:code}]]);
  eq(path,rooms);eq(paid.length,20);eq(quiet,paid.slice(0,-1));eq(alarm.length,(end-33.5)/dt);
  eq(hash(a),reference[light][+fine]);
  return {end,paid,quiet:quiet.length,alarm:alarm.length,rooms:path,rules:hash(a)};
}
export function words(s,work,old,light){
  const hand=light==='right'?'Left':'Right';
  if(s===2225)return hand+' trigger: light on';
  if(s===3066)return hand+' grip: pick up tins (Stack of paint tins)';
  if(s<3165||work===5)return '';
  return (work<3||old?original:turn)+' ('+(5-work).toFixed(1)+' s)';
}
function hands(frames,p,old,fine,end){
  const last=end*hz+1,light=p.query.xrlight,working=light==='right'?'left':'right';
  const observations=[],captions=[],off=[],depths=[];
  // The movement packet is held for n body steps. With one sample
  // per step the last pose BEFORE each update can differ from a packet
  // observation. Preserve both behaviours, do not move the rule clock.
  for(const r of frames){
    const s=r.step,n=r.night,h=r.panel,[a,b]=h.parts,work=n.faults[0]?.worked;
    const broken=s>=2011&&s<last;
    eq([h.real,h.adopted,h.told,h.drawn,h.kind,h.out,h.broken,n.effects.haze],
      [true,true,true,false,'parts',[0,1],broken,broken],'parts '+s);
    eq([h.turn,a.kind,a.body,a.measured,a.to,b.kind,b.body,b.to,b.sweep],
      [broken?work<3?0:1:-1,'button','climate_reset@J3',true,.6,'knob','climate_dial@J3',1,-90],s);
    const [slide,dial]=r.grips;
    eq([slide.kind,slide.body,slide.lo,slide.hi,dial.kind,dial.body,dial.lo,dial.hi],
      ['slide',a.body,0,.6,'turn',b.body,.6,1]);
    // climate_reset translates up to 10 mm into the panel. Its posed
    // grip and visible face move together. Only fromRest uses the mount.
    assert(slide.value>=-.01&&slide.value<=0,'Reset travel '+s);
    point(slide.at,[40.13,1.22,.35+slide.value],'Reset slide '+s);
    point(a.face,slide.at,'Reset face '+s);near(a.push,-slide.value,'Reset depth '+s);
    point(dial.at,[40.27,1.22,.35]);point(b.axis,[0,0,1]);
    near(slide.value,a.value);near(dial.value,b.value);near(-b.angle,dial.value);
    const push=at(3196,3375,s),hover=at(3181,3195,s);
    eq(h.pressed,push?0:-1,'button '+s);
    if(push||hover){
      const z=push?.33:.40;
      point(r.hand.tip,[40.13,1.22,z],'resting face '+s);
      near(a.fromRest,.35-z);near(a.push,-a.value);
      if(push)depths.push(a.push);
    }
    const held=at(3406,3420,s)||at(3436,3450,s)||at(3466,last,s);
    eq(b.held,held,'dial grip '+s);
    const canTurn=held&&(-b.turned>=-b.wanted-XR.fix.behind);
    eq(h.use,push||canTurn,'wrist budget '+s);
    if(held){
      point(r.hand.grip,dial.at,'grasp '+s);near(b.far,0);
      const k=Math.max(0,Math.ceil((s-3466)/5));
      near(b.turned,-k*3.75,'wrist '+s);
      if(!canTurn&&s>3476)off.push(s);
    }
    if(at(3421,3476,s))eq(work,3.25,'second still squeeze must not pay '+s);
    if(at(3376,3420,s))eq(work,3,'first still grip not credited yet '+s);
    if(s>=3391&&s<=3466)near(b.turned,0);
    if(s>=last)eq([work,b.value,h.turn],[5,0,-1]);
    const colour=broken?(Math.round(n.t/dt)%2===0?'#ff2a1a':'#400000'):s>=last?'#30d060':'#200000';
    eq(r.tell.tells.find(t=>t.code===code),{code,colour,set:colour},'light '+s);
    if(!fine||s>=3165){
      const expected=words(s,work,old,light);
      eq(r.prompt,expected,'words '+s);
      if(expected&&s>=3165)captions.push([s,expected]);
    }
    if(!fine){
      const k=p.labels[r.i],cam=s>=3664?4:s>=1864?3:s>=1848?2:s>=1832?1:0;
      // The rules see the raised tablet on their next tick. The
      // display and controller edges are checked in climate-check.
      eq([n.player.cam,n.player.tablet],[cam,at(1831,2042,s)||at(3663,3695,s)],k);
      if(at(3375,last,s))observations.push([k,s,work,b.turned,b.wanted,b.value,h.use,colour]);
      if(k==='fixed'||k==='twist-24'){
        const q=p.rows[r.i][working].rot;
        near(-2*Math.atan2(q[2],q[3])*180/Math.PI,k==='fixed'?-78.75:-90,k);
      }
    }
  }
  assert(Math.max(...depths)>.009,'Reset never visibly depressed');
  eq(off,fine?[3551,3556,3560,3561,3564,3565,3566,3569,3570,3571]:[]);
  const get=s=>frames.find(r=>r.step===s),part=s=>get(s).panel.parts[1];
  const label=s=>[s,get(s).night.faults[0].worked,part(s).turned,part(s).wanted,part(s).value,get(s).panel.use];
  const still=[3420,3435,3450,3465,3466].map(label);
  for(const s of [3420,3435,3450,3465,3466])eq(part(s).turned,0);
  eq([part(3450).takes,part(3450).lets,part(3450).paid,part(3450).from],[2,1,0,0]);
  near(part(3450).value,-90*6/7);near(part(last).turned,fine?-90:-78.75);
  eq([part(last).takes,part(last).lets,part(last).value],[3,2,0]);
  eq([part(3617).takes,part(3617).lets,part(3617).held],[3,3,false]);
  eq(new Set(captions.map(v=>v[1])).size,20);
  eq(captions.find(([s])=>s>3375)[0],fine?3376:3390);
  return {firstNew:captions.find(([s])=>s>3375),captions:captions.length,words:hash(captions),
    maxPush:Math.max(...depths),still,turns:hash(observations),off,last:label(last),before:label(fine?3570:3566)};
}
export async function replay(mode,old=mode==='baseline',fine=false){
  const p=route(mode),light=p.query.xrlight,a=[],frames=[],previous=XR.hands.light;
  eq([dt,hz,per,rules.dt,seed,code,map.jobs[2].fix,XR.fix.behind],[.25,60,15,.25,83,'J3',original,8]);
  const rows=fine?p.rows.flatMap((r,i)=>i<3?[r]:Array.from({length:r.n},()=>({...r,n:1}))):p.rows;
  let run;
  try{
    readOptions('?xrlight='+light);eq(XR.hands.light,light);
    run=await playNight({seed,offset,light},rows,null,{climate:r=>frames.push(r),boundary:b=>a.push(b),
      batch:({i,pace})=>{eq(i,frames.at(-1).i);frames.at(-1).pace=pace;}});
  }finally{readOptions('?xrlight='+previous);}
  eq([run.used,run.steps,run.ticks,frames.length,run.covers,run.result],[rows.length,3725,249,rows.length-2,[],null]);
  eq([run.end.faultsToCome,run.end.over,run.end.t],[2,false,62]);
  const result=count(a,light,fine);
  eq(run.fixed,[[result.end,'fixed',code]]);
  const report={mode,old,fine,steps:run.steps,...result,...hands(frames,p,old,fine,result.end)};
  return {p,a,frames,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),old=args[0]==='--original';eq(args,old?['--original']:[]);
  for(const mode of [old?'baseline':'default','swap']){
    const normal=await replay(mode,old),fine=await replay(mode,old,true);
    for(const {report} of [normal,fine])console.log('Workshop',JSON.stringify(report));
    // The time of the last wrist payment is cadence-dependent on
    // BOTH builds, and is not proof of a speed change from wording.
    eq(normal.a.slice(0,238),fine.a.slice(0,238));
    eq([normal.a[238].input.fix,fine.a[238].input.fix],[0,-1]);
    eq([normal.a[239].input.fix,fine.a[239].input.fix],[-1,0]);
    eq(normal.report.paid.slice(0,-1),fine.report.paid.slice(0,-1));
  }
}
