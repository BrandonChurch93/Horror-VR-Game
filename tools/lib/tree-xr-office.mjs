// R562. The donation box to the last repair. Right hand: a fixed
// flashlight sweep. Left: a near miss or a press. No feedback controller.
// node tools/lib/tree-xr-office.mjs   (four fresh controller replays)
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {hz,hash,per,rules} from './listener-walk.mjs';
import {mount} from './tree-xr-armour.mjs';
import {device,shift} from './tree-xr-device.mjs';
import {run} from './tree-xr-replay.mjs';
import {atWarning} from './tree-xr-warning.mjs';
const eq=assert.deepEqual,r=x=>+x.toFixed(6),f=Math.fround,d=Math.PI/180;
const key='recorder_restart@J11',hand='left',last=36547;
const offset=shift(hand);
eq([XR.turn.smooth,hz,per,XR.fix.in,rules.night],[90,60,15,.006,720]);
const modes=['dark','hold','press','off'];
export function restart(mode){
  assert(modes.includes(mode));
  const p=atWarning(),begin=p.timeline.findIndex(a=>a.k===last)+1;
  eq(p.commands,'428c7820adc9bad8050dc3c79db2a0a07830828e481b5c0532a22d6e77d34a97');
  assert(begin>0);
  const rows=p.rows.slice(0,begin),timeline=p.timeline.slice(0,begin),rest=rows[281];
  const labels=Object.fromEntries(Object.entries(p.labels).filter(([,v])=>v<=last));
  let k=last;
  function send(n,label,angle,{frame=rest,pos=rest.left.pos,turn=0,pitch=0,trigger=false,tablet=false}={}){
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&Math.abs(angle)<=85);
    const q=structuredClone(frame),a=d*angle/2,h=d*pitch/2;
    q.n=n;q.right.axes[2]=turn;q.right.rot=[0,f(Math.sin(a)),0,f(Math.cos(a))];
    q.right.buttons[0]=+trigger;q.left.buttons[4]=+tablet;q.left.pos=[...pos];
    q.head.splice(3,4,f(Math.sin(h)),0,0,f(Math.cos(h)));
    if(label){assert(!Object.hasOwn(labels,label));labels[label]=k+n;}
    k+=n;timeline.push({i:rows.length,k,label});rows.push(q);
  }
  // Keep the direction and pace of every step up to the recorder.
  // Sweep the wrist gradually from straight ahead to the side.
  const keys=[[0,8],[60,12],[120,16],[180,24],[228,43],[264,67],[312,76],[342,70]];
  function sweep(s){
    const i=keys.findIndex(([end])=>end>=s);
    if(i===0)return keys[0][1];
    const [a,x]=keys[i-1],[b,y]=keys[i];return x+(s-a)*(y-x)/(b-a);
  }
  for(const v of p.timeline.slice(begin)){
    const frame=p.rows[v.i];
    for(let n=frame.n;n>0;){
      const m=Math.min(n,k===last?1:6);n-=m;
      send(m,n?'':v.label,sweep(k-last),{frame,trigger:k===last&&mode!=='dark'});
    }
    if(v.label==='stop-at-third')break;
  }
  eq(k,36889);
  // Turn toward the recorder via the side where the flashlight is held.
  // Offset each 7.5 degree stick turn with the right wrist. Stop at -30.
  for(let j=1;j<=20;j++)send(5,j===20?'face-recorder':'',70-(j-.5)*7.5,{turn:-1});
  const point=depth=>{
    // At the grid stop (25.35,36.75) transform the front face of the
    // button (25.40,1.25,36.20) into the turned rig's local coordinates.
    const z=-.55-depth,c=Math.cos(30*d);
    return [.05*c+.5*z,1.25,-.025+c*z].map((v,i)=>f(v-XR.fix.tipGlove[i]-offset[i]));
  };
  const far=point(-.030),home=rest.left.pos;
  const between=(a,b,t)=>a.map((v,i)=>f(v+(b[i]-v)*t));
  for(let j=1;j<=6;j++)send(5,j===6?'hover-restart':'',-80,{pos:between(home,far,j/6),pitch:-30*j/6});
  send(per,'short-restart',-80,{pos:point(.005),pitch:-30});
  const pos=point(mode==='hold'?.005:.008);
  for(let i=1;i<=32;i++)send(per,'restart-'+i,-80,{pos,pitch:-30});
  send(per,'release-restart',-80,{pos:far,pitch:-30});
  for(let j=1;j<=6;j++)send(5,j===6?'hand-away':'',-80,{pos:between(far,home,j/6),pitch:-30*(1-j/6)});
  send(1,'check-recorder',-80,{tablet:true});send(2*per,'read-recorder',-80);
  send(1,'close-recorder',-80,{tablet:true});
  // No cut to dawn. After lowering the tablet the off control gives one
  // additional trigger pull; no other change to posture or timing.
  while(k<=hz*rules.night)send(Math.min(hz,hz*rules.night+1-k),'',-80,
    {trigger:mode==='off'&&k===labels['close-recorder']});
  eq(k,43201);
  return {...p,mode,rows,timeline,labels,commands:hash(rows),begin};
}

export async function playOffice(api,plan){
  const group=await mount(api,['recorder_restart','recorder_lamp']);
  const seen=[],panel=[];
  let listening=false;
  const wrapped={...device(api,hand),makeFix(args){
    args.scene.add(group);
    const fix=api.makeFix(args),{game}=args;
    return {...fix,frame(opts){
      fix.frame(opts);
      const n=game.session.night,k=game.body.state.steps;
      if(!listening){
        listening=true;
        game.session.onStep(()=>{
          if(n.t<609)return;
          const [S,L,H]=n.C;
          seen.push({t:n.t,beam:n.P.flash,lit:S.lit,sees:S.sees,at:n.posOf(S).map(r),
            range:r(S.dP),lamp:L.mode,listener:H.mode,blind:n.F.nocam});
        });
      }
      if(k<plan.labels['stop-at-third'])return;
      const a=fix.state(),p=a.pieces.J11,b=p.parts[0],j=n.jobs.find(j=>j.code==='J11');
      eq([p.real,p.drawn,b.body,b.kind,b.back],[true,false,key,'button',true]);
      const model=api.propBody(key);eq(model.parent,group);
      assert(Math.abs(model.position.z+.02-b.face[2])<1e-6&&Math.abs(model.position.z-36.18-b.value)<1e-6);
      const signal=game.things.tellLight().tells.find(q=>q.code==='J11').set;
      panel.push({k,t:n.t,tip:a.hand?.tip?.map(r),value:r(b.value),pressed:p.pressed,use:p.use,
        worked:j.prog,blind:!!n.F.nocam,broken:p.broken,signal,depth:r(b.fromRest??0)});
    }};
  }};
  const ref=run(wrapped,plan),{summary:s,frames,beats,events}=ref,stop=frames.at(-1);
  const look=label=>frames.find(q=>q.label===label&&q.k===plan.labels[label]);
  const where=f=>f&&[f.k,f.t,r(f.x),r(f.z),r(f.yaw/d),f.focus??'',f.prompt,f.tablet,f.torch];
  const lastWork=beats.filter(b=>b.input.fix===2);
  const fixed=events.filter(e=>e.job==='J11'&&e.type==='fixed').map(e=>e.t);
  const lit=seen.filter(m=>m.lit);
  eq(events.filter(e=>e.type==='break').map(q=>[q.t,q.job]),[[26,'J4'],[294.5,'J6'],[533.25,'J11']]);
  eq(beats.at(-1).jobs.slice(0,2),[['J4',131.75],['J6',324.5]]);
  eq([ref.publicResult.hides,ref.publicResult.bumps],[1,0]);
  eq(hash(plan.rows.slice(0,530)),'f5ca1c3658489dc43269daaf6e1267cc490bf600dcc0096d312a5232958b30e0');
  if(plan.mode!=='dark'){
    const did=plan.mode!=='hold',read=look('read-recorder');
    eq([look('face-recorder').focus,read.tablet,read.t,read.focus??''],['J11',true,626.25,did?'':'J11']);
    eq(lastWork.map(q=>q.t),did?Array.from({length:32},(_,i)=>617+(i+1)*rules.dt):[]);
    eq(fixed,did?[625]:[]);
    for(const q of lastWork)eq([q.input.flash,q.input.tablet,q.input.pace,q.guard.map(r)],[true,false,'still',[25.35,36.75]]);
    const touch=panel.filter(q=>q.k>plan.labels['short-restart']&&q.k<=plan.labels['restart-32']);
    eq(touch.length,32);
    for(const [j,x] of touch.entries()){
      const complete=did&&j===31;
      eq([x.tip,x.depth,x.t],[[25.4,1.25,did?36.192:36.195],did?.008:.005,617+(j+1)*rules.dt]);
      eq([x.worked,x.blind,x.broken,x.use,x.pressed],[did?(j+1)*rules.dt:0,!complete,!complete,did&&!complete,did&&!complete?0:-1]);
      eq(x.signal==='#30d060',complete);
    }
    for(const q of panel.filter(q=>q.k>=plan.labels['release-restart']))
      eq([q.worked,q.blind,q.value,q.broken],[did?8:0,!did,0,!did]);
    eq(lit[0].t,609.25);
    for(const [i,q] of lit.entries())eq([q.t,q.at,q.beam],[609.25+i*rules.dt,lit[0].at,true]);
    if(plan.mode!=='off'){
      eq([beats.length,s.steps,s.t,lit.length,lit.at(-1).t],[2880,43186,rules.night-rules.dt,443,719.75]);
      eq([ref.publicResult.win,ref.publicResult.reason,ref.publicResult.faultsAtEnd],
        [did,did?'dawn':'jobs left broken',did?[]:['J11']]);
    }
  }
  const changes=seen.filter((m,i)=>!i||['lit','sees','beam','lamp','listener','blind'].some(k=>m[k]!==seen[i-1][k]));
  const marks=Object.fromEntries(['hover-restart','short-restart','restart-1','restart-16','restart-32','release-restart','read-recorder']
    .flatMap(l=>{const a=panel.find(q=>q.k===plan.labels[l]);return a?[[l,a]]:[];}));
  const prefix=[hash(plan.rows.slice(0,plan.begin)),hash(ref.steps.slice(0,last)),hash(beats.filter(b=>b.step<last))];
  const out={mode:plan.mode,commands:plan.commands,packets:plan.rows.length,through:stop.i,prefix,body:s.body,rules:s.rules,
    t:s.t,jobs:beats.at(-1).jobs,outcome:ref.publicResult,work:lastWork.map(a=>a.t),fixed,marks,
    end:where(stop),face:where(look('face-recorder')),read:where(look('read-recorder')),
    events:events.filter(q=>q.step>=last),lights:lit.length,begin:lit[0],endLight:lit.at(-1),
    targets:[...new Set(lit.map(m=>m.at.join(',')))].length,changes,check:hash([panel,seen])};
  return {ref,out,panel,seen};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine(),out=[],plans=modes.map(restart);
  const [darkPlan,nearPlan,full,offPlan]=plans;
  // Prove the control groups differ only in the specified button or
  // fingertip coordinates. Keep even the unused tail of each list.
  const alter=(plan,act)=>{
    const rows=structuredClone(plan.rows);act(rows);
    eq(rows,full.rows);eq(plan.timeline,full.timeline);
  };
  alter(darkPlan,a=>a[full.begin].right.buttons[0]=1);
  alter(nearPlan,a=>full.timeline.forEach(({i,label})=>{
    if(/^restart-\d+$/.test(label))a[i].left.pos=full.rows[i].left.pos;
  }));
  const hidePad=full.timeline.findIndex(t=>t.label==='close-recorder')+1;
  assert(hidePad>0);
  alter(offPlan,a=>a[hidePad].right.buttons[0]=0);
  let common,trajectory;
  for(const mode of modes){
    const {ref,out:q}=await playOffice(api,plans[out.length]);
    if(['hold','press'].includes(mode)){
      // Body logs also contain the use signal. Compare motion, posture,
      // lamp and tablet, not the very use edge the press should change.
      const pose=hash(ref.steps.map(s=>s.slice(0,9)));
      if(trajectory)eq(pose,trajectory);else trajectory=pose;
    }
    if(['press','off'].includes(mode)){
      const k=full.labels['close-recorder'];
      const check=[hash(ref.steps.slice(0,k)),hash(ref.beats.filter(b=>b.step<k))];
      if(common)eq(check,common);else common=check;
    }
    console.log(JSON.stringify(q));
    if(out.length)eq(q.prefix,out[0].prefix);
    out.push(q);
  }
  const [dark,hold,press,off]=out;
  eq([dark.t,dark.outcome.caughtBy,dark.lights],[610,'statue',0]);
  eq([hold.work,hold.fixed],[[],[]]);
  eq([press.jobs,press.outcome.jobsFixed],[[['J4',131.75],['J6',324.5],['J11',625]],3]);
  eq([off.jobs,off.outcome.jobsFixed,off.outcome.caughtBy,off.outcome.win],[press.jobs,3,'statue',false]);
  assert(off.endLight.t>=press.read[1]&&off.endLight.t<off.t&&off.t<press.t);
  console.log('Verified office approaches',hash(out));
}
