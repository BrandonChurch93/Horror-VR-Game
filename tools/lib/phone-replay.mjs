// R518/R519. From the title, ordinary controller inputs only. No browser
// or recording is needed: node tools/lib/phone-replay.mjs [--original]
// Use --original on the pre-instruction game (780d0aae).
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {dt,hz,per,hash,rules,sim} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {playNight} from './night-xr-tape.mjs';
import {arc,modes,offset,route} from './phone-route.mjs';
import {near,point} from './alarm-replay.mjs';

const eq=assert.deepEqual;
const at={offset,seed:44},F=XR.fix,end=57.75;
export const ear='Lift the handset, listen, hang up',tilt='Tilt the handset up until green';
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const paid=range(16,i=>(i<8?52:54)+i*dt);
const work=t=>paid.filter(k=>k<=t).length*dt;
const rooms=[[0,'office'],[30.25,'lobby'],[34,'hall'],[40.25,'corridor'],[47,'staff']];
const cleanSteps=p=>p.rows.flatMap((r,i)=>i<3?[r]:range(r.n,()=>({...r,n:1})));
const timeline='fbbfe0f05fa11065d2ab5d3524b96896b4d3d97742c77a95c4e231bec881da7b';

function rulesCheck(beats){
  eq([beats.length,hz,per,dt,rules.stage.move.trip],[238,60,15,.25,.25]);
  const changes=[],times=[],cues={};
  for(const [i,b] of beats.entries()){
    const t=i*dt,active=t>=26.25&&t<end,now=paid.includes(t);
    if(changes.at(-1)?.[1]!==b.room)changes.push([t,b.room]);
    if(now)times.push(t);
    eq([b.t,b.rule,b.step,b.prev,b.fire,b.fixing,b.input.fix],
      [t,i+1,i*per,'free',false,active&&now?0:-1,now?0:-1],'beat '+t);
    eq(b.jobs,t<26.25?[]:[{idx:0,code:'J2',node:333,secs:4,loud:false,brokeAt:26.25,
      fixedAt:active?-1:end,walk:47.32,prog:work(t)}],'job '+t);
    const events=t===26.25?[{type:'break',job:'J2',walk:47.3}]:t===32?[{type:'wake',who:'statue'}]:
      t===32.5?[{type:'aware',who:'statue',d:19.3,mr:16,seen:true,sting:false}]:
      t===48.75?[{type:'bump',what:'N9'}]:t===end?[{type:'fixed',job:'J2'}]:[];
    eq(b.events,events,'event '+t);
    eq(b.actors.map(q=>q.slice(0,3)),[['statue',t>=32,t>=32?'patrol':'dormant'],
      ['lamp',false,'dormant'],['listener',false,'dormant']]);
    const expected=[],cue=what=>({what,job:'J2',x:42.9,z:2.2});
    if(active&&now)expected.push({...cue('fixing'),loud:false});
    if(active)expected.push(cue('fault'));
    if(t===26.25)expected.push(cue('fault starts'));
    if(t===end)expected.push(cue('fault fixed'));
    eq(b.sounds.filter(q=>q.job||q.what==='fixing'||q.what.startsWith('fault')),expected,'requests '+t);
    for(const q of expected)cues[q.what]=(cues[q.what]??0)+1;
    eq(b.sounds.filter(q=>q.what==='knocked'),t===48.75?
      [{what:'knocked',thing:'N9',kind:'clatter',name:'Chair',x:44.2,z:5}]:[]);
  }
  eq(beats[105].node,7500);near(sim.dist(7500,333),47.32);
  eq([changes,times,cues],[rooms,paid,{fault:126,'fault starts':1,fixing:15,'fault fixed':1}]);
  eq(hash(beats),timeline,'full input/event/actor/request trace');
  return {changes,times,cues,timeline};
}

// Predict the pose from the paid quarters and picture cadence. A grip
// opening is not a rules update. The spring can still move up until the
// next update stops fixing; neither that travel nor the return is work.
function pose(r,prev,mode){
  const {panel:q,night:n,step:k,hand}=r,mid=k>=3227&&k<3257,loss=mode!=='release'&&mid;
  const t=k?Math.floor((k-1)/per)*dt:0,active=t>=26.25&&t<end;
  const amount=work(t),share=active?amount/4:1,fixing=active&&paid.includes(t);
  eq([n.t,n.player.fixing,n.faults[0]?.worked??0],[t,fixing?'J2':null,amount]);
  const takes=+(k>=3107)+(k>=3302),lets=+(k>=3227)+(k>=3467);
  const held=takes>lets,use=held&&(takes===1||k>=3347);
  eq([q.real,q.adopted,q.told,q.drawn,q.kind,q.broken,q.turn,q.role,q.share,q.target,q.pressed],
    [true,true,true,false,'handset',active,active?0:-1,active?'now':'rest',share,share,-1],'loaded phone '+k);
  eq([q.takes,q.lets,q.held,q.use,!!hand],[takes,lets,held,use,k!==0&&!loss],'grip '+k);
  eq([q.to,q.body,q.back,q.sweep,q.parts.length,q.parts[0].kind,q.way.length],
    [1,'phone_handset@J2',true,45,1,'handle',17]);
  for(const [key,val] of Object.entries(q.parts[0]))if(key!=='kind')eq(q[key],val,'part '+key);
  point(q.about,[42.476,1.2,2.2]);point(q.axis,[0,0,-1]);point(q.out,[1,0]);
  near(q.radius,Math.hypot(.1,.25));near(q.length,q.radius*Math.PI/4);
  q.way.forEach((v,i)=>point(v,arc(i/16)));
  const w=fixing?amount-dt+((k-1)%per)/hz:0;
  const aim=w/(4-dt),last=prev?.panel.local??0,travel=(k-(prev?.step??0))/hz/rules.stage.move.trip;
  const local=Math.max(last-travel,Math.min(aim,last+travel));
  near(q.local,local,'handset progress '+k);near(q.angle,45*local);near(q.value,q.angle);
  point(q.handle,arc(local),'pivot '+k);
  eq(r.grips.length,1);
  const [g]=r.grips;
  eq(g,{code:'J2',body:q.body,kind:'turn',back:true,at:g.at,value:q.angle,progress:q.local,lo:0,hi:1,inTurn:active});
  point(g.at,q.handle,'mesh grip '+k);
  if(loss)eq([hand,q.far,q.off,q.ahead],[null,null,null,null]);
  if(held&&k<3466){
    assert(q.off<=F.hold);eq(q.ahead>=-F.slack,use,'travel permitted '+k);
  }
}

function keyFrames(by,old){
  const row=k=>{const r=by.get(k);assert(r,k);return r;};
  const anchors={break:1576,stand:3053,phone:3061,'ear-only':3091,reach:3106,take:3107,
    'lift-8':3226,drop:3227,stop:3241,rest:3256,back:3257,waiting:3286,open:3301,
    squeeze:3302,still:3331,short:3346,'caught-up':3347,'lift-9':3361,last:3465,
    'lift-16':3466,freed:3467,spring:3481,green:3496,clear:3527,finish:3558};
  for(const [label,k] of Object.entries(anchors))eq(row(label).step,k,label);
  eq([F.grip,F.hold,F.slack,F.ear],[.12,.2,.03,.25]);
  const before=row('ear-only');
  point(before.hand.grip,[42.83,1.6,2.35]);assert(before.panel.far>F.grip);
  eq([before.panel.takes,before.night.faults[0].worked],[0,0]);
  for(const k of ['reach','take','back','waiting','open','squeeze','still']){
    const b=row(k);point(b.hand.grip,arc(0),k);near(b.panel.far,0);near(b.panel.angle,0);
  }
  eq(row('take').night.player.pace,'still');
  for(let i=1;i<=16;i++){
    const r=row('lift-'+i);
    point(r.hand.grip,arc(i===1?0:i===9?.5:i/16),'hand '+i);
    eq([r.step,r.night.t,r.night.faults[0].worked],[paid[i-1]*hz+1,paid[i-1],i/4]);
  }
  for(const k of ['drop','stop','rest','back','waiting','open','squeeze','still','short','caught-up']){
    const b=row(k);
    eq([b.night.faults[0].worked,b.prompt],[2,(old?ear:tilt)+' (2.0 s)'],k+' retained');
  }
  point(row('short').hand.grip,arc(3/16));point(row('caught-up').hand.grip,arc(.5));
  near(row('squeeze').panel.ahead,-row('squeeze').panel.length/2);
  near(row('short').panel.ahead,-5*row('short').panel.length/16);
  near(row('caught-up').panel.ahead,0);
  const moves={'lift-8':21,drop:21.2,stop:0,rest:0,short:0,'caught-up':0,'lift-9':24,
    'lift-12':33,last:44.8,'lift-16':41.8,freed:38.8,spring:0,finish:0};
  for(const [name,a] of Object.entries(moves))near(row(name).panel.angle,a,name);
  return {anchors,moves};
}

// Do not feed reported inputs back into the replay. In particular, on
// disconnection the emulator can clear a button on the detached pad.
export async function replay(mode,old=false){
  const p=route(mode),a=[],frames=[],by=new Map();
  const run=await playNight(at,p.rows,null,{
    boundary:b=>a.push(b),batch:({i,pace})=>{
      const q=frames.at(-1);eq(q.i,i);q.pace=pace;
    },phone:r=>{
      const k=p.labels[r.i];eq(r.step,p.k[r.i]);pose(r,frames.at(-1),mode);
      if(k)by.set(k,r);frames.push(r);
    }
  });
  eq([frames.length,run.used,run.steps,run.ticks,run.covers,run.fixed],[103,105,3558,238,[],[[end,'fixed','J2']]]);
  eq([run.end.faultsToCome,run.end.over],[2,false]);
  const report={mode,commands:p.commands,steps:run.steps,ticks:run.ticks,...rulesCheck(a),...keyFrames(by,old),
    frames:hash(frames)};
  return {p,a,frames,report};
}

export async function eachStep({p,a,frames,report}){
  const ticks=[],fine=[],changes=[],different=[];
  const run=await playNight(at,cleanSteps(p),null,{boundary:b=>ticks.push(b),batch:({i,pace})=>{
    const q=fine.at(-1);eq(q.i,i);q.pace=pace;
  },phone:r=>{
    const old=fine.at(-1),q=r.panel;eq(r.step,fine.length);pose(r,old,p.mode);
    if(old&&(old.panel.held!==q.held||old.panel.use!==q.use))changes.push([r.step,q.held,q.use]);
    fine.push(r);
  }});
  eq(ticks,a,'one freshly read pose at every body step');
  eq([run.steps,run.ticks,fine.length],[3558,238,3559]);
  eq(changes,[[3107,true,true],[3227,false,false],[3302,true,false],[3347,true,true],[3467,false,false]]);
  const stable=({i,grips,panel,...r})=>r;
  for(const r of frames){
    const f=fine[r.step];eq(stable(f),stable(r),'state at '+r.step);
    if(Math.abs(f.panel.angle-r.panel.angle)>1e-7)different.push(r.step);
  }
  eq(different,[3241,3361]);
  const angles={3240:23.8,3241:20.8,3248:0,3256:0,3361:3,3369:25.6,3465:44.8,3466:41.8,3480:0};
  for(const [k,a] of Object.entries(angles))near(fine[k].panel.angle,a,k);
  return {mode:p.mode,steps:report.steps,changes,different,angles,rules:hash(ticks)};
}

// The fallback may be lifted to the ear. The normal prop is one hinge,
// not an object that travels with the player. Keep these controls apart.
async function alternate(mode,fine){
  const fallback=mode==='fallback',p=route(mode),times=[],checks=[];
  const run=await playNight({...at,lit:!fallback,standin:fallback},fine?cleanSteps(p):p.rows,null,{
    boundary:b=>{if(b.input.fix===0)times.push(b.t);},phone:r=>{
      if(!fallback)return;
      eq([r.panel.real,r.panel.adopted,r.grips.length],[false,false,0]);
      const k=r.step;
      if(k>=3076&&k<3346){
        eq(r.prompt,ear+' ('+(4-r.night.faults[0].worked).toFixed(1)+' s)');
        if([3076,3136,3166,3286,3316].includes(k))checks.push([k,r.panel.stage,r.panel.use]);
      }
    }});
  const j=run.end.faults[0];
  if(fallback){
    eq([j.fixedAt,j.worked,run.steps],[fine?56:55.75,4,3391]);
    eq(times,[51.5,51.75,52,52.25,53,53.25,53.5,53.75,54,54.25,54.5,54.75,55,...fine?[]:[55.25],55.5,55.75,...fine?[56]:[]]);
    eq(checks,[[3076,'lift',false],[3136,'listen',true],[3166,'listen',false],[3286,'back',true],[3316,'back',!fine]]);
  }else{
    eq([j.fixedAt,j.worked,run.steps,run.result.endT,run.result.caughtBy],[-1,1.25,3181,53,'statue']);
    eq(times,paid.slice(0,5));
  }
  return {mode,fine,times,checks,worked:j.worked,fixed:j.fixedAt,last:run.events.at(-1)};
}

async function gesture(kind){
  const p=route('release'),list=p.rows.slice(0,p.labels.indexOf('take')+1);
  const hook=arc(0),head=[42.83,1.6,2.35],carry=kind==='ear',still=kind==='still';
  const lerp=(a,b,x)=>a.map((v,i)=>v+(b[i]-v)*x);
  for(let k=1;k<=270;k++){
    const q=structuredClone(list.at(-1));q.n=1;
    const world=still?hook:carry?k<=60?lerp(hook,head,k/60):lerp(head,hook,Math.max(0,(k-210)/60)):
      arc(Math.min(1,k/(kind==='fast'?60:240)));
    const [x,y,z]=world;
    q.left.pos=[2.2-z,y,x-42.9].map((v,i)=>Math.fround(v-offset[i]));list.push(q);
  }
  let letGo=null,off=null,withheld=null;
  const run=await playNight(at,list,null,{phone:r=>{
    if(r.step<3107)return;
    if(!r.panel.held&&!letGo){letGo=r.step;off=r.panel.off;}
    if(!r.panel.use&&!withheld)withheld=r.step;
    if(carry&&r.step===3167)point(r.hand.grip,head);
  }});
  const {worked,fixedAt}=run.end.faults[0];
  if(carry){
    eq([worked,fixedAt,letGo,withheld],[.5,-1,3140,3140]);assert(off>F.hold);
  }else if(still)eq([worked,fixedAt,letGo,withheld],[.75,-1,null,3152]);
  else eq([worked,fixedAt,letGo,withheld],[4,55.75,3347,3347]);
  return {kind,worked,fixedAt,letGo,off,withheld};
}

export async function controls(){
  const res=[];
  for(const mode of ['lit','fallback'])for(const fine of [false,true])res.push(await alternate(mode,fine));
  for(const kind of ['ear','still','fast','slow'])res.push(await gesture(kind));
  return res;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const original=process.argv[2]==='--original';eq(process.argv.slice(2),original?['--original']:[]);
  for(const m of modes){
    const tape=await replay(m,original),{report}=tape;
    eq((await replay(m,original)).report,report);
    console.log('Replayed',JSON.stringify(report));console.log('Cadence',JSON.stringify(await eachStep(tape)));
  }
  console.log('Controls',JSON.stringify(await controls()));
}
