// R536: measure the accepted grip along and across the plug's line.
// The target is a point in world space. A clamped segment would turn
// a deliberate 270 mm overpull into an ordinary 120 mm one.
import assert from 'node:assert/strict';
const eq=assert.deepEqual;
const sub=(p,q)=>p.map((v,i)=>v-q[i]),dot=(p,q)=>p.reduce((s,v,i)=>s+v*q[i],0);
const length=p=>Math.hypot(...p),scaled=(p,k)=>p.map(v=>k*v);
const close=(x,y,tol=.0005)=>assert(Math.abs(x-y)<tol,x+' vs '+y);
export function frame(part){
  eq(part.kind,'slide');
  const points=part.points,start=points[0],end=points.at(-1),delta=sub(end,start);
  const L=length(delta);close(L,.12,1e-9);close(part.length,L,1e-9);
  const axis=scaled(delta,1/L),up=[0,1,0],side=[-axis[2],0,axis[0]];
  close(dot(axis,up),0,1e-9);close(length(side),1,1e-9);
  const project=world=>{
    const v=scaled(sub(world,start),1000),x=dot(v,axis);
    return {along:x,above:dot(v,up),side:dot(v,side),away:length(sub(v,scaled(axis,x))),
      past:Math.max(0,x-L*1000)};
  };
  // Intentionally no clamp. wayAt(part, 2.25) returns the endpoint and
  // would turn the along-axis control into an ordinary 120 mm pull.
  const target=({mm,rise=0,lateral=0})=>start.map((v,j)=>v+(mm*axis[j]+rise*up[j]+lateral*side[j])/1000);
  for(const [j,v] of points.entries()){
    const r=project(v);close(r.away,0,1e-8);close(r.along,L*1000*j/(points.length-1),1e-8);
  }
  return {target,project};
}

// Append after "socket" on the matching R535 door recording. Do not
// reinstate world, grip, progress, or job state at any point. The input
// prefix through "detached4" is the same in control and treatment.
export function plan(which,period=15){
  assert(['below','side','axial'].includes(which));eq(period,15);
  const steps=[],add=(tag,mm,off=0,n=period,down=true)=>steps.push({
    tag,mm,rise:which==='below'?-off:0,lateral:which==='side'?off:0,steps:n,down,part:'slide'});
  if(which==='axial'){
    add('axis1',30);add('axis2',60);add('axis3',90);
    add('beyondEnd',270);add('clear',270,0,2*period,false);return steps;
  }
  const half=which==='side',p=half?60:0;
  if(half){add('paid1',30);add('paid2',60);}
  add('inside',p,119,3);add('outside',p,121,3);add('slip',p,150,9);
  for(let j=p/30+1;j<=4;j++)add('detached'+j,30*j,150);
  add('returnClosed',p);
  for(let j=p/30+1;j<=4;j++)add('closed'+j,30*j);
  add('release',p,0,period,false);add('fresh',p,0,1);add('wait',p,0,4*period);
  for(let j=p/30+1;j<=4;j++)add('proper'+j,30*j);
  add('clear',120,0,2*period,false);
  return steps;
}

// Keep the R535 door visit intact through the first squeeze on the plug.
// The controller requests through the last detached sample match even
// though the original game is already fixed there. No hand-state writes.
export function trace(hand,which,old,period){
  const sign=hand==='left'?-1:1,hz=period*4;
  const a=[];
  const move=(tag,mm,rise=0,steps=period,down=true,part='leaf')=>a.push({tag,mm,rise:rise*sign,steps,down,part});
  move('centre',0,0,1);
  move('near',0,119,3);
  move('beyond',0,121,3);
  move('edge',0,199,8);
  for(let i=1;i<=4;i++)move('miss'+i,i/4,199);
  move('return',0);
  for(let i=1;i<=4;i++)move('closed'+i,i/4);
  move('release',0,0,period,false);
  move('retake',0,0,1);
  move('wait',0,0,hz);
  move('swing1',.25);
  move('swing2',.5);
  move('letgo',.5,0,period,false);
  move('resume',.5,0,1);
  move('still',.5,0,hz);
  move('swing3',.75);
  move('swing4',1);
  move('drop',1,0,4,false);
  move('open',0,0,6,false,'slide');
  move('socket',0,0,1,true,'slide');
  for(const m of plan(which,period)){
    a.push({...m,tag:'p-'+m.tag});
    if(old&&m.tag==='detached4'){
      a.push({...m,tag:'p-clear',down:false,steps:period*2});break;
    }
  }
  eq(a.length,new Set(a.map(q=>q.tag)).size);
  return a;
}

// Observer only. The old door observer does not read the plug's counters.
export function observePlug(){
  const d=window.__court,hand=d.hand,read=d.plug=[];
  d.hand=s=>{
    const h=hand(s);
    if(read.at(-1)?.k!==h.k){
      const {takes,lets,far,off,ahead,held}=s.fix.pieces.J9.parts[1];
      d.check([takes,lets,far,off,ahead].every(Number.isFinite),'unavailable plug counters');
      read.push({k:h.k,takes,lets,far,off,ahead,held,message:s.game.prompt});
    }
    return h;
  };
}

// Extension of the R535 controller driver in plug-path.mjs. Keep every
// pre-socket control and only replace the target for the unclamped pulls.
export async function reach({hand,period}){
  const d=window.__court,X=window.__gameXR,F=window.__fx,H=window.__headset,C=H.controllers[hand];
  const {check,history:h}=d;
  const [leaf,slide]=F.piece('J9').parts;
  check(leaf.kind==='leaf'&&slide.kind==='slide'&&Math.abs(slide.length-.12)<1e-9,'not the stand-in pair');
  const path=[leaf,slide].map(v=>({kind:v.kind,length:v.length,points:v.way}));
  const native=X.after;
  let tag='calibrate',asked=null;
  const wrap=async n=>{
    check(n>0&&n<=60,'body clock');
    const before=X.state().game.steps;
    X.hold(true,n);d.calls++;
    const s=await native(n);
    check(s.presenting&&s.phase==='night'&&s.views===2&&s.game.steps===before+n&&
      s.source==='VR sticks and hands'&&s.wish.hands===2,'input dropped '+tag);
    const q=d.hand(s);
    h.hand.push({...q,tag,n,asked,xyz:[C.position.x,C.position.y,C.position.z],
      lightAt:s.fix.right?.grip,body:[s.game.x,s.game.z],fixed:F.fault('J9').fixedAt});
    return s;
  };
  X.after=wrap;
  F.light(.25,1.48,36.91);
  C.setButtonValueImmediate('squeeze',0);
  await F.hand('grip',...leaf.way[0]);
  // Close just after a tick. The first rule update with a grip must
  // see movement along the hinge, not the separate still-door defect.
  const k=X.state().game.steps;
  tag='align';await wrap(period-(k-1)%period);
  d.act=async a=>{
    tag=a.tag;
    if(a.part==='leaf'){
      asked=F.wayAt(leaf,a.mm);
      if(a.rise)asked[1]+=a.rise/1000;
    }else{
      check(Array.isArray(a.target)&&a.target.length===3&&a.target.every(Number.isFinite),'missing slide position');
      asked=a.target;
    }
    F.put('grip',...asked);C.setButtonValueImmediate('squeeze',Number(a.down));
    const s=await wrap(a.steps),q=d.hand(s);
    check(Math.hypot(...q.grip.map((x,i)=>x-asked[i]))<.0005,'grip missed '+tag);
    if(tag==='open')check(q.worked===1&&q.turn===1&&!q.grab&&!q.held.some(Boolean),
      'door did not open: '+JSON.stringify(q));
    return q;
  };
  return path;
}

// A still is sampled AFTER its requested number of body steps. At multiples
// of 15 the session has not yet consumed that last hand input. rulesStep()
// reads it before source.read() handles the next request. Inspect that rule,
// the preceding hand, and every count since the door. No timing tolerance.
export function checkRuleLedger(a){
  const side=a.which==='side',axial=a.which==='axial',old=a.mode==='old';
  eq(a.hand,side?'right':'left');
  const due=axial?[3105,3120,3135,3150]:old?
    (side?[3105,3120,3150,3165]:[3120,3135,3150,3165]):
    (side?[3105,3120,3315,3330]:[3345,3360,3375,3390]);
  const rows=a.history.steps.filter(r=>r[0]>=3090),finish=due.at(-1);
  const last=a.samples.at(-1).q.k;
  eq(rows.length,Math.ceil((last-3090)/15));
  for(const [j,r] of rows.entries()){
    const k=3090+j*15,job=r[6].find(x=>x.code==='J9');
    const work=1+.25*due.filter(n=>n<=k).length;
    eq([r[0],r[1],job.brokeAt,job.secs,job.worked,job.fixedAt,r[7].pa],
      [k,k/60,29,2,work,k<finish?-1:finish/60,k<finish]);
    eq(r[10].filter(e=>e.type==='fixed'&&e.job==='J9').length,Number(k===finish));
  }
  if(!old&&!axial){
    const samples=Object.fromEntries(a.samples.map(s=>[s.tag,s.q]));
    const count=side?2:4,credit=side?1.5:1,q=samples['p-wait'];
    eq([q.k,q.worked,q.use,q.grab,q.held],[finish-15*count,credit,false,true,[false,true]]);
    for(let i=0;i<count;i++){
      const s=samples['p-proper'+(5-count+i)],k=q.k+(i+1)*15;
      eq([s.k,s.t,s.grab,s.use,s.held,s.worked],[k,k/60-.25,true,true,[false,true],credit+.25*i]);
      eq(a.history.hand.find(h=>h.k===k).fixed,-1);
      eq(rows.find(r=>r[0]===k)[6].find(j=>j.code==='J9').worked,credit+.25*(i+1));
    }
  }
  const f=a.frames.at(-1).state;
  eq([a.samples.at(-1).tag,f.job.worked,f.job.fixedAt,f.fx.pa,f.message],['p-clear',2,finish/60,false,'']);
  return finish;
}

// Retain the signed first take, including its original failed assertion.
// Only this exact archive predates the boundary check. For it we repeat
// every end-of-run check offline, not a second visit or a rewritten record.
export function validateTake(a,sha){
  eq(a.errors,[]);
  const finish=checkRuleLedger(a);
  if(a.passed!==true){
    eq(sha,'902fa965156adb214bc553d3a6139dc87f19e84b5354689097c7d638cdff2361');
    eq([a.passed,a.mode,a.which,a.hand,a.samples.length,a.frames.length,finish],
      [undefined,'fixed','below','left',46,10,3390]);
    const last=a.samples.at(-1).q;
    eq([last.k,last.worked,last.held,last.use,last.grab],[3420,2,[false,false],false,false]);
  }
  return finish;
}
