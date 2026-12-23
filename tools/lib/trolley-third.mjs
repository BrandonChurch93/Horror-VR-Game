// R609. Input only, appended to the recorder repair of trolley-return.mjs
// back(await exit(),{press:{depth:.008,hold:600}}) (916 packets, last
// step 24921, J11 fixed, standing at its stand). The guard holds still
// at the recorder until just after the third fault breaks, then, as in
// R608, turns on the right stick to face each leg of a fixed route and
// pushes the left stick forward: through D20, the Sculpture court and
// the arch D15 to the stand of J6 in the Armour hall. Every packet of
// the base is the base's own object. The route is a list of map points
// and the step of leaving is a number; nothing reads a creature.
// node tools/lib/trolley-third.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,hz,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {exit,back} from './trolley-return.mjs';
const f=Math.fround,eq=assert.deepStrictEqual,J=JSON.stringify,mm=x=>Math.round(x*1e3)/1e3,rad=Math.PI/180;
export const from=24921,tape='b46fb58c49dcb8ddf214e57b195a7e801b3f9bf759e229fb8b8afe3f86b93c15',code='J6';
// MEASURED on the two-prop replay: [x, z, yaw] of the body at step 24921, and the third fault.
export const start=[25.39999999898269,36.749998241709754,12.567313959722606];
export const fault={job:code,step:30615,t:510.25};
// Map points [x, z]: the office, D20, the Sculpture court on the game's own path, the arch D15, the Armour hall.
export const route=[[24.3,37],[23.2,37.5],[19.5,37.5],[16.45,35.95],[12.05,33.45],[9.05,30.95],[8.5,29.4],[4.75,27.9],[2.4,27.3],[1.9,25.4],[1.4,24]];
export const leave=30660;

export async function repaired(){return back(await exit(),{press:{depth:.008,hold:600}});}

// go: false keeps the guard at the recorder for the same number of steps (the control).
export function onward(base,{pace='sneak',tilt=.6,out=leave,way=route,settle=6,after=120,go=true}={}){
  const last=base.rows.at(-1),job=map.jobs.find(q=>q.code===code),speed=rules.player[pace]/hz,per=XR.turn.smooth/hz;
  eq([base.commands,hash(base.rows),base.rows.length,base.timeline.at(-1).k,base.timeline.at(-1).label,XR.turn.mode],[tape,tape,916,from,'backEnd','smooth']);
  eq([last.left.buttons,last.right.buttons,last.left.axes,last.right.axes[2]],[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[null,null,0,0],0]);
  assert(['sneak','walk','run'].includes(pace)&&(pace!=='sneak'||(tilt>XR.stick.dead&&tilt<XR.stick.walkAt)));
  const rows=[...base.rows],timeline=[...base.timeline],labels={...base.labels},legs=[];
  let k=from,[x,z,yaw]=start;
  const send=(n,label,{axes=[0,0],turn=0,click=false}={})=>{
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&(!label||!Object.hasOwn(labels,label)),label);
    const q=structuredClone(last);q.n=n;if(go){q.left.axes.splice(2,2,...axes);q.right.axes[2]=turn;q.left.buttons[3]=+click;}
    k+=n;rows.push(q);timeline.push({i:rows.length-1,k,label});if(label)labels[label]=k;
  };
  const many=(n,label,c)=>{for(;n>0;n-=hz)send(Math.min(n,hz),n<=hz?label:'',c);};
  const turnTo=(face,label)=>{
    let deg=((face-yaw/rad)%360+540)%360-180;const side=Math.sign(deg)||1;deg=Math.abs(deg);
    let full=Math.floor(deg/per),part=f(deg/per-full);
    if(part<.16&&full>0){full--;part=f((part+1)/2);many(1,'',{turn:-side*part});yaw+=side*part*per*rad;}
    else if(part<.16)part=0;
    if(full)many(full,'',{turn:-side});
    if(part)many(1,'',{turn:-side*part});
    yaw+=side*(full+part)*per*rad;if(label)labels[label]=k;
  };
  many(out-from,'thirdHeld');
  const size=pace==='sneak'?tilt:1;
  for(const [j,[wx,wz]] of [...way,[job.x,job.y]].entries()){
    const dx=wx-x,dz=wz-z,n=Math.round(Math.hypot(dx,dz)/speed);
    turnTo(Math.atan2(-dx,-dz)/rad,'thirdFaced'+j);many(settle,'thirdReady'+j);
    const k0=k;x+=-Math.sin(yaw)*speed*n;z+=-Math.cos(yaw)*speed*n;
    if(pace==='run'){send(1,'',{axes:[0,-1],click:true});if(n>1)many(n-1,'thirdLeg'+j,{axes:[0,-size]});}
    else many(n,'thirdLeg'+j,{axes:[0,-size]});
    legs.push([k0,k,[x,z]]);
  }
  turnTo(Math.atan2(-(job.wx-x),-(job.wy-z))/rad,'thirdFacedJob');many(settle*5,'thirdAtJob');
  many(after,'thirdEnd');
  for(const [i,q] of base.rows.entries())assert(rows[i]===q);
  eq(timeline.slice(0,916),base.timeline);
  return {...base,rows,timeline,labels,commands:hash(rows),base:base.commands,pace,go,yaw,legs,stands:[x,z],opts:{...base.opts,until:k}};
}

// The two-prop replay of trolley-return-check.mjs (the installed lever and the installed recorder button).
export async function check(pin='35577d15770404f54d8a2e43527f258f92d43a4dd17223ff530c8c3639e274ab'){
  const {engine}=await import('./dock-throw-replay.mjs'),{replay}=await import('./trolley-return-check.mjs');
  const {api}=await engine(),base=await repaired(),b=await replay(api,base),job=map.jobs.find(q=>q.code===code);
  eq([b.summary.steps,b.steps.at(-1).slice(0,3),b.steps.at(-1)[5],b.summary.result,b.events.filter(q=>q.type==='fixed').map(q=>[q.job,q.step,q.t])],
    [from,start,'free',null,[['J1',6990,116.5],['J11',24630,410.5]]]);
  const out={base:base.commands,from,start,fault,leave,route,job:[job.code,job.place,job.what,job.fix,job.secs,[job.x,job.y],[job.wx,job.wy],job.makes,job.until]};
  for(const [name,o] of [['sneak',{}],['stay',{go:false}],['walk',{pace:'walk'}],['run',{pace:'run'}]]){
    const p=onward(base,o);let x=null,refused=null;
    try{x=await replay(api,p);}catch(e){refused=String(e.message).split('\n').slice(0,6).join(' | ').slice(0,400);}
    if(!x){out[name]={tape:p.commands,rows:p.rows.length,planned:p.opts.until,refused};continue;}
    for(const key of ['steps','beats','events','frames','roots'])eq(x[key].slice(0,b[key].length),b[key],name+' prefix '+key);
    const s=x.summary,later=x.beats.slice(b.beats.length),end=x.steps.at(-1),at=k=>x.steps[Math.min(k,x.steps.length)-1],prompts=[];
    for(const q of x.frames)if(q.k>=from&&prompts.at(-1)?.[1]!==q.prompt)prompts.push([q.k,q.prompt]);
    const who=id=>later.map(q=>{const a=q.actors.find(c=>c.id===id);return [q.t,mm(a.direct),a.at.map(mm),a.mode];}),least=a=>a.reduce((m,q)=>q[1]<m[1]?q:m);
    out[name]={tape:p.commands,rows:p.rows.length,planned:p.opts.until,steps:s.steps,t:s.t,result:s.result&&[s.result.reason,s.result.caughtBy??null,s.result.tCatch??null,s.result.catchWhile??null],
      arrive:p.labels.thirdFacedJob,stands:p.stands.map(mm),legMiss:p.legs.map(([,k,[cx,cz]])=>k<=x.steps.length?mm(Math.hypot(at(k)[0]-cx,at(k)[1]-cz)):null),
      paces:x.steps.slice(from).reduce((a,q)=>({...a,[q[4]]:(a[q[4]]??0)+1}),{}),prompts:prompts.slice(-4),end:[mm(end[0]),mm(end[1]),mm(end[2]/rad%360),end[5],end[6]],
      events:x.events.filter(q=>q.step>from),senses:later.flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t)).map(c=>[q.t,c.id,c.sees?'sees':'hears',c.mode])).slice(0,12),
      modes:[...new Set(later.flatMap(q=>q.actors.filter(c=>c.awake).map(c=>c.id+':'+c.mode)))],
      nearest:Object.fromEntries(['statue','lamp','listener'].map(id=>[id,least(who(id))])),atEnd:Object.fromEntries(['statue','lamp','listener'].map(id=>[id,who(id).at(-1)])),
      body:s.body,rules:s.rules};
    if(s.steps>fault.step)eq(x.events.filter(q=>q.type==='break'&&q.step>from).map(q=>[q.job,q.step,q.t]),[[fault.job,fault.step,fault.t]]);
  }
  // the sneak on the game's own path: the Statue wakes at 530 s beside it and catches in the arch D15
  eq([out.sneak.result,out.sneak.events.filter(q=>q.type==='wake').map(q=>[q.who,q.step,q.t])],[['caught','statue',536.5,'travel'],[['statue',31800,530]]]);
  // the same steps held still at the recorder: nothing sees or hears the guard; the run: the Listener
  eq([out.stay.result,out.stay.senses,out.stay.end,out.run.result],[null,[],[25.4,36.75,.054,'free',-1],['caught','listener',518.5,'idle']]);
  // the walk: no result, nothing sees or hears, every leg within 0.25 m, and the game's own prompt for J6 comes up at its stand
  eq([out.walk.result,out.walk.senses,out.walk.steps,out.walk.prompts.at(-1),out.walk.end.slice(3)],[null,[],32079,[31893,'Key in the reset on the wall panel (4.0 s)'],['free',-1]]);
  assert(out.walk.legMiss.every(d=>d!==null&&d<.25)&&Math.hypot(out.walk.end[0]-job.x,out.walk.end[1]-job.y)<.25);
  // MEASURED Dec 22, records 49e7eb53 and the lead's two-prop replay: the whole report
  if(pin)eq(hash(out),pin);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log('Trolley third',J(await check()));
