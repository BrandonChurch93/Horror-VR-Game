// R774. Independent of the game-screen / XR frame loop. Run this in
// its own process, with a cold GLB cache. The same pads must yield the
// same walk, creature positions, incidents and final outcome. Check
// the early music-radius discrepancy separately at device precision.
// node tools/lib/matins-route.mjs both [run lost quiet miss ...]
// node tools/lib/matins-route.mjs window
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,hash,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {visit} from './shoulder-route.mjs';
import {panel} from './pew-tablet.mjs';
import {load} from './reboot-route.mjs';
import {sensors} from './crosshand-game.mjs';
import {bodyRow,ruleRow} from './matins-room.mjs';
import {start,dawn,plans,record,seed,second,H} from './matins-input.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(x,y,tol=1e-7)=>assert(Math.abs(x-y)<tol,x+' vs '+y);
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const changes=[[3271,'entering'],[3346,'hidden'],[4771,'exiting'],[4816,'free'],
  [9916,'entering'],[9991,'hidden'],[17281,'exiting'],[17326,'free'],
  [21916,'entering'],[21991,'hidden'],[33601,'exiting'],[33646,'free']];
const alert=['No picture.','The camera server is down.'];
const clear='Nothing broken right now.',todo='Cameras (Security office)';
function page({tablet,b,session},working,pages){
  const w=tablet.words(),g=tablet.group,shown=tablet.tiles().filter(t=>t.shown).map(t=>t.number);
  // Closing the tablet keeps the last selected tile, not a live feed.
  if(!b.tablet){eq(w,null);return;}
  const [,feed,strip,red,tiles]=g.children,clock=session.clock;
  const ink=o=>o.material.map.image.getContext('2d'),lines=o=>ink(o).lines.map(q=>q[0]);
  eq([w.camera,w.name,w.clock,w.noPicture],[4,'Sculpture court',clock,working?null:alert]);
  eq([g.visible,feed.visible,red.visible,shown],[true,working,!working,[4]]);
  const message=working?'All fixed. Survive until 6 AM.':todo;
  eq(w.lines,[clock+'  CAM 4  Sculpture court',message]);
  eq(w.jobs,working?[]:[{code:'J11',words:todo,row:2}]);
  eq(w.sheet,working?clear:'Broken: The cameras drop out (Security office)');
  eq(lines(strip),['CAM 4','Sculpture court',clock,'YOU','Security office',
    (working?3:2)+' of 3 fixed',message,...(working?w.controls:['Fix all by 6 AM'])]);
  if(!working)eq(lines(red),alert);
  eq(lines(tiles).map(Number),[1,2,3,4,5,6,7,8,9]);eq(ink(tiles).tiles,[4]);
  const code=hash([ink(strip).lines,working?null:ink(red).lines,ink(tiles).lines]);
  if(pages.at(-1)?.at(-1)!==code)pages.push([b.steps,clock,shown,w.lines[1],code]);
}

export async function control(pool,hand,name,params=plans[name],capture,deviceHead=false){
  assert(params&&['left','right'].includes(hand));
  const p=record(hand,params),m=p.marks,{tablet}=panel(),fixed=p.press==='full';
  const enter=['full','retry'].includes(p.pull),open=p.pull==='open';
  const steps=[],beats=[],path=[],eyes=[],cast=[],grip=[],pages=[],proof=[],turns=[];
  let prev,heading,metres=0,travel=0,read=0,hidden=0,nearby=null;
  function each(q){
    const {b,session:s,source,at}=q,k=b.steps,n=s.night;
    steps.push(bodyRow(b,source.last.use));
    // openSession ticks the rules first. The next body step reads,
    // but does not advance, that state. Include the step at midnight.
    if(k%per===1)beats.push(ruleRow({steps:k-1},n,s.told,s.sounds));
    if(k<start)return;
    const leg=p.legs.find(a=>a.start<=k&&a.end>=k);
    const phase=!enter||k<m.enter?'free':k<m.hidden?'entering':'hidden';
    const raised=p.read&&k>=m.up&&k<m.down;
    eq([b.phase,b.hidden,b.tablet,b.cam,b.torch,b.pace,b.holding],
      [phase,phase==='free'?-1:21,raised,3,false,leg?p.pace:'still',-1],name+' '+k);
    // The original YXZ poses have zero roll. After a device matrix
    // round trip, the four values are floats, not a pure yaw/pitch
    // pair. Undo the yaw of the sampled forward vector, not the
    // half-angle shortcut. Keep the same stick tolerance in both runs.
    const row=inputs.rows[at],[,,,qx,qy,qz,qw]=row.head;
    const look=deviceHead?Math.atan2(2*(qx*qz+qw*qy),1-2*(qx*qx+qy*qy)):2*Math.atan2(qy,qw);
    const base=b.yaw-look;
    if(k!==start){
      const dx=b.x-prev[0],dz=b.z-prev[1],d=Math.hypot(dx,dz);
      // face(lookOut) is applied at the first fully hidden frame
      // under the veil. The body reads that heading one step later.
      const opening=enter&&k===m.hidden+1?Math.PI:0;
      near(wrap(base-heading-opening),-row.right.axes[2]*XR.turn.smooth*Math.PI/(180*hz));
      if(phase==='free'){
        near(d,leg?rules.player[p.pace]/hz:0);metres+=d;
        if(leg){
          const f=(k+1-leg.start)/(leg.end+1-leg.start);
          near(b.x,leg.x+(leg.u-leg.x)*f);near(b.z,leg.z+(leg.v-leg.z)*f);travel++;
        }
      }else{
        const f=phase==='hidden'?1:Math.min(1,(k+1-m.enter)/(hz*rules.player.hideEnter));
        const a=p.legs.at(-1);near(b.x,a.u+(H.x-a.u)*f);near(b.z,a.v+(H.y-a.v)*f);
        if(phase==='hidden')hidden++;
      }
    }else{
      near(b.x,25.3);near(b.z,37.45-44/hz);
      eq([n.hideOpen[21],n.F.nocam,n.jobs[2].prog,q.way.state().pulses],[1,!fixed,fixed?8:0,6]);
    }
    if(k===m.west||k===m.south)turns.push([k,round(wrap(base)),round(b.pitch)]);
    if(raised)read++;
    page(q,fixed,pages);
    const c=[0,1,2].map(i=>s.creature(i,0));
    const d=Math.hypot(c[2].x-b.x,c[2].z-b.z);
    if(k>m.leave&&(!nearby||d<nearby[0]))nearby=[d,k,phase,c[2].mode,round(c[2].x),round(c[2].z)];
    path.push([round(b.x),round(b.z),b.pace,phase]);eyes.push([round(b.yaw),round(b.pitch)]);
    cast.push(c.map(a=>[round(a.x),round(a.z),a.mode]));
    heading=base;prev=[b.x,b.z];
  }
  function observe(q){
    const {b,session:s,things,fix}=q,n=s.night,k=b.steps;
    if([8041,21016,21991,31936,35025,35026,start].includes(k)){
      const j=n.jobs[2];
      proof.push([k,b.phase,b.hidden,q.way.state().pulses,j?.prog??null,j?.fixedAt??null,n.F.nocam]);
      if(k>=31936){
        const ok=fixed&&k>35025;
        const green=things.tellLight().tells.find(t=>t.code==='J11').set==='#30d060';
        eq([n.F.nocam,fix.state().pieces.J11.broken,green],[!ok,!ok,ok]);
      }
    }
    if(k<start)return;
    const w=q.way.state(),g=w.cur,paid=enter&&k>=m.pull;
    eq(w.pulses,6+Number(paid));
    if([m.miss,m.closed,m.again,m.take,m.half,m.short,m.pull,m.release].includes(k)){
      const hold=!open&&k>=m.take&&k<m.release,pulse=paid&&k<m.release;
      eq([g.code,g.mode,g.kind,g.open,g.need,g.held,g.spent],['H22','in','shut',true,.2,hold,pulse]);
      if(k<=m.pull){
        const d=k<m.take||open?0:k===m.take?0:k===m.half?.0995:k===m.pull&&enter?.2:.199;
        near(g.d,d);
      }
      eq([w.last.code,w.last.step],paid?['H22',m.pull-1]:['H11',33588]);
      grip.push([k,g.code,g.held,g.spent,round(g.d*1000),w.pulses]);
    }
    if(s.over){
      eq(n.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt]),[['J3',30,134],['J6',285.25,350.25],['J11',532.25,fixed?583.75:-1]]);
      eq([n.F.nocam,n.jobs[2].prog],[!fixed,fixed?8:0]);
    }
  }
  // Optional control: round only the incoming head matrix through the
  // device's Float32 path. The pad orientations, grips, sticks, timing
  // and rule loop still use the direct reader. Never re-use an XR pose
  // observed in the game or move the guard after the fact.
  const inputs=deviceHead?{...p,rows:p.rows.map(row=>{
    const {position,orientation}=sensors(row).viewer.transform;
    return {...row,head:[...position.toArray(),...orientation.toArray()]};
  })}:p;
  const r=await visit(pool,inputs,hand,observe,each,{seed,second,tablet});
  eq(hash(p.rows),p.commands);
  const events=r.beats.flatMap(b=>b.told.filter(e=>e.type!=='aware').map(e=>[b.step,e.type,e.who??e.job??e.hide??null]));
  const ending=events.filter(e=>e[0]>=start),report=r.result,stop=r.steps,caught=report.reason==='caught';
  eq([steps.length,beats.length,proof.length,r.grabs,r.throws,r.holding],[stop,Math.ceil(stop/per),7,[],[],-1]);
  eq(events.filter(e=>['fixed','break'].includes(e[1])),[[1800,'break','J3'],[8040,'fixed','J3'],
    [17115,'break','J6'],[21015,'fixed','J6'],[31935,'break','J11'],...(fixed?[[35025,'fixed','J11']]:[])]);
  const used=r.uses.filter(k=>k>start);
  eq(used,enter&&stop>=m.pull?[m.pull]:[]);
  eq([report.jobsFixed,report.faultsAtEnd,report.win],[fixed?3:2,fixed?[]:['J11'],!caught&&fixed]);
  eq(r.changes,[...changes,...(enter?[[m.enter,'entering'],[m.hidden,'hidden']].filter(a=>a[0]<=stop):[])]);
  if(caught){
    eq([ending.at(-1),report.caughtBy,report.endT],[[stop-1,'caught','listener'],'listener',(stop-1)/hz]);
    eq(r.beats.at(-1).sounds.slice(-2).map(e=>e.what),['scream','catch hit']);
    if(p.delay===6600)eq(ending,[[41895,'hunt','listener'],[41955,'caught','listener']]);
  }else{
    eq([stop,report.reason,travel,round(metres),read],[dawn,fixed?'dawn':'jobs left broken',364/rules.player[p.pace],6.066667,p.read?121:0]);
    if(p.read)eq(pages.map(q=>q[1]),['5:58 AM','5:59 AM']);
    eq(hidden,enter?dawn-m.hidden+1:0);
    if(enter)assert(ending.some(e=>e[0]===m.hidden-1&&e[1]==='hide'&&e[2]==='H22'));
  }
  if(Object.hasOwn(plans,name))eq(caught,['late','turn','back'].includes(name));
  nearby[0]=round(nearby[0]);
  capture?.({steps,beats});
  return {hand,name,prefix:p.prefix,pad:r.inputs,stop,body:hash(steps),rules:hash(beats),events:hash(events),
    finish:caught?'caught':'dawn',checks:proof,grip,pages,turns,used,travel,metres:round(metres),ending,hidden,read,
    nearby,path:hash(path),look:hash(eyes),cast:hash(cast),report,proof:hash(r)};
}
const match=(u,v,keys)=>{for(const k of keys)eq(u[k],v[k],u.name+' / '+v.name+' '+k);};
function compare(r){
  const {run,lost,miss,open,again,late,turn,back,escape,dark}=r;
  for(const [a,b] of [[run,lost],[escape,dark]])match(a,b,['path','look','used','travel','grip','hidden','read']);
  match(miss,open,['body','rules','path','look','cast','report','pages']);
  for(const z of [turn,back]){
    match(late,z,['body','rules','path','cast','events','ending','nearby','report']);assert.notEqual(late.look,z.look);
  }
  eq([run.used,again.used,escape.used],[[35584],[35599],[42454]]);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [side='both',...selected]=process.argv.slice(2),pool=await load();
  if(side==='sensor'){
    const [hand,name]=selected;eq(selected.length,2);
    const v=await control(pool,hand,name,undefined,undefined,true);
    console.log('Sensor',hand,name,JSON.stringify([v.body,v.rules,v.events,v.finish,v.stop,v.pad]));
  }else if(side==='sample'||side==='paired'){
    // Pipe only to the waiting comparison process. No recording on disk.
    const [hand,name]=selected;eq(selected.length,2);
    let logs;
    const result=await control(pool,hand,name,undefined,raw=>{logs=raw;});
    // Head precision does not account for the physical controller's
    // handed grip offset. Keep the unmodified right-hand rows for the
    // field-by-field check; never shift a button in the recording.
    let sensorSteps;
    const keep=hand==='right'?o=>{sensorSteps=o.steps;}:undefined;
    const sensor=side==='paired'?await control(pool,hand,name,undefined,keep,true):null;
    process.stdout.write(JSON.stringify({result,sensor,sensorSteps,...logs}));
  }else if(side==='window'){
    for(let delay=6000;delay<=6105;delay+=per){
      const r=await control(pool,'left','window',{delay});
      console.log('Window',delay,r.stop,r.finish,JSON.stringify([r.ending,r.used,r.nearby,r.report.hides]),hash(r));
    }
  }else{
    const hands=side==='both'?['left','right']:[side],runs=selected.length?selected:Object.keys(plans);
    const prior={},all=[];
    for(const hand of hands){
      const set={};
      for(const key of runs){
        const r=set[key]=await control(pool,hand,key);all.push(hash(r));
        console.log('Control',hand,key,JSON.stringify(r));
        if(prior[key])match(prior[key],r,['body','rules','events','path','cast','look','grip','pages','report']);
        prior[key]=r;
      }
      if(!selected.length)compare(set);
    }
    console.log('Controls',all.length,hash(all));
  }
}
