// R581. Preserve the complete sentry visit up to the last frame. Track
// the actual next inputs, not a guard or actor placed at the exit.
import assert from 'node:assert/strict';
import {hz,per,dt,hash,rules,nav,map} from './listener-walk.mjs';
import {readFileSync} from 'node:fs';
import {prefix,modes,seed} from './return-xr-route.mjs';
import {near,gap,named,packets} from './sentry-xr-trace.mjs';
export {near,gap,named,packets};

const eq=assert.deepEqual,deg=180/Math.PI;
export const first=32521,from=542,initial=from/dt+1;
const end={rush:[32731,545.5,'statue','travel'],wait:[36388,606.25,null,null],
  short:[36388,606.25,null,null],sooner:[34786,579.75,'listener','travel'],beam:[32761,546,'statue','travel'],
  stay:[40756,679.25,'statue','idle']};
const expected={
  rush:'c4c70b17afe0fbf02356d15d72caf816337ad2bd0696db04a3f06a2326986694',
  wait:'1434016f7d9b34a13c5614921c0b3e82d7047f4a71a84d212a58ae802b13df2a',
  short:'b90fe5f2c83a377b617993d51f5f0a61e1ebf995ea4c131652764b72924d8bdf',
  beam:'9cb85bcecc3c1989699f7102d2d72c9db752336dfb681bcc701be25c02940962',
  sooner:'250e47847a5aa13ac6f51ad3ae2c119644ade8f80fef992e13ff12666e3e69b2',
  stay:'a42a5c8c832a01cb62d6ab14fa5f7532a59b4740ac846fb27c79d08976bb61dd'
};
eq([hz,per,dt,seed,initial],[60,15,.25,19,2169]);

// Independent commitments taken from the unmodified R580 dash visit
// 5ffaea77…52b1. Strip only the new callback field before the comparison.
export function sameNight(v,p){
  const log=v.log.slice(0,p.cut),beats=v.beats.slice(0,initial).map(({recorder,...b})=>b);
  const poses=log.map(({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw})=>
    ({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw}));
  const pin={tape:hash(log.map(r=>r.controls)),rules:hash(beats),poses:hash(poses),
    track:hash(beats.map(b=>b.track)),figures:hash(log.map(r=>r.figures))};
  eq(pin.tape,prefix);
  eq(pin.rules,'d6b4367f46783647b4aec469256fdb0b7ba8527815be0a7ab6c8e0dd3fce8c57','R580 rules');
  eq(pin.poses,'c5823c4512fde2f4a54e0f79a5ed7740ce79555c9ecc8968625490f590a621b3','R580 poses');
  eq(pin.track,'fa81208fe76ac54361da5585fa20b76059291e0f6cc45e79888d2cfb44722fb2','R580 patrol');
  eq(pin.figures,'e5f52087e9225609fe09f9f785708c3bb3ef291708d80b48740fa47946dfdc18','R580 display');
  const r=log.at(-1);
  eq([log.length,r.game.steps,r.t,r.game.phase,r.player.hidden,r.pulses,r.game.torch,r.game.tablet,
    r.climate.words,r.alerts.map(j=>[j.code,j.brokeAt,j.fixedAt])],
    [914,first,from,'hidden','H11',5,false,false,null,[['J3',30,222.75],['J6',285.25,343.5],['J11',532.25,-1]]]);
  eq([v.commands,hash(p.rows)],[expected[p.mode],expected[p.mode]]);
  return pin;
}

export function history(v,p,ref){
  const receipt=sameNight(v,p),s=ref.summary;
  eq(hash(ref.steps.slice(0,first)),'e533344c08e3da9782456a75ff21f2e2493c452ecf8e9f23442594ea5821b75e');
  eq([s.tape,s.steps,s.t,s.result?.caughtBy??null,s.result?.catchWhile??null],[p.commands,...end[p.mode]]);
  eq(v.interruption?.result??null,ref.publicResult);
  eq([ref.beats.length,v.beats.length,ref.creatures.length],Array(3).fill(Math.ceil(s.steps/per)));
  eq(ref.frames.length,(v.interruption?.i??p.rows.length-1)-1);
  const residual={err:0,angular:0,beam:0},markers=[],clipped=[],told=[],pulses=[],changes=[];
  const check=(a,b,key,id)=>{
    near(a,b,key==='beam'?2**-49:key==='angular'?2**-40:2**-37,id);
    residual[key]=Math.max(residual[key],Math.abs(a-b));return b;
  };
  for(const [i,b] of v.beats.entries()){
    const {witness:w,track,step,rule,phase,input,events,sounds,jobs,bucket,open,direct,guardNode,climate,sensor}=b;
    const {guard,hidden,entering,mode,at,dist,heard,sound:noise,last:goal,node,player:by,hide,t}=w;
    const id='callback '+t;
    eq([step,t,b.holding,b.options,open],[i*per,i*dt,-1,[0,1,1],[1,0]],id);
    eq(b.sentry,[1,0],id+' H11 vs H12');eq(track,ref.creatures[i],id+' patrols');eq(b.awake,track.filter(a=>a[1]).map(a=>a[0]));
    if(i<initial)continue;
    const actual=structuredClone({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,noise,goal,
      node,by,hide,direct,guardNode,events,sounds,input,bucket,open,jobs}),target=ref.beats[i];
    for(const k of ['x','y','fx','fy','fup']){
      actual.input[k]=check(input[k],target.input[k],k.startsWith('f')?'beam':'err',id+' '+k);
    }
    for(const k of [0,1])actual.guard[k]=check(guard[k],target.guard[k],'err',id+' feet');
    for(const k of ['direct','dist'])actual[k]=check(actual[k],target[k],'err',id+' '+k);
    eq(actual,target,id);
    eq(climate.work,v.beats[initial-1].climate.work,id+' Workshop');
    eq([climate.haze,climate.lamp,climate.tablet,climate.fixing,climate.leaving],
      [false,false,input.tablet,sensor.fixing,sensor.leaving],id+' hands');
    eq([sensor.job,sensor.strobe],[v.beats[initial-1].sensor.job,false],id+' keypad');
    const seen=ref.seen[i-initial+1];
    eq([t,b.recorder.lit,b.recorder.sees,b.recorder.range,b.recorder.blind],
      [seen.t,seen.lit,seen.sees,seen.range,seen.blind],id+' optical');
    eq([jobs,b.awake,input.flash,input.hide,input.sw,input.bumps,input.throws,input.lures],
      [[['J3',222.75],['J6',343.5],['J11',t>=602.5?602.5:-1]],['statue','lamp','listener'],false,-1,-1,[],[],[]],id+' night');
    for(const e of events)told.push({step,t,...e});
  }
  eq(told,ref.events.filter(e=>e.t>from));
  for(const a of ref.frames.slice(p.cut-2)){
    const r=v.log[a.i],g=r.game,id='display '+a.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],id);
    for(const k of ['x','z'])check(g[k],a[k],'err',id+' '+k);
    for(const k of ['yaw','pitch'])check(g[k],a[k]*deg,'angular',id+' '+k);
    if(r.phase!=='night')continue;
    eq([r.player.flashlight,r.torch.on,r.game.holding],[false,false,-1],id+' light');
    // The body lifts the screen straight away. Vision is sampled at
    // the next rules callback, not at the time of the button edge.
    eq([g.cam,r.player.cam,r.player.tablet],[a.cam,a.cam,v.beats[r.t/dt].input.tablet],id+' camera');
    const room=g.x>=20?'office':g.z>=30?'sculpture':'armour';
    eq(r.player.room,room,id+' room');
    if(r.player.tablet)assert(r.player.lit,id+' tablet is a light source');
    for(const k of ['pulses','last','near','bar','cur','inner'])eq(r[k],a[k],id+' '+k);
    eq(r.panel,a.panel,id+' leaf');
    eq(g.prompt??'',a.prompt??'',id+' request');eq(r.lines.join(' | ')||null,r.prompt,id);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);
      if(!r.inside.every(e=>e.whole))clipped.push([a.k,r.inside.map(e=>e.whole),r.prompt]);
    }
    if(a.label)markers.push([a.label,a.k,r.t,r.player.room,g.phase,g.pace,g.x,g.z,r.prompt]);
    if(g.phase!==v.log[a.i-1].game.phase)changes.push([g.steps,r.t,g.phase]);
    if(r.pulses!==v.log[a.i-1].pulses)pulses.push([g.steps,r.pulses]);
  }
  eq(pulses,[[p.labels['push-away'],6]]);
  eq(changes,s.changes.filter(a=>a[0]>first));
  eq(v.beats.at(-1).caught,end[p.mode][3]);
  return {receipt,steps:s.steps,t:s.t,body:s.body,callbacks:hash(v.beats),actors:hash(ref.creatures),
    rules:v.beats.length,events:told,markers,clipped,pulses,changes,residual,report:ref.publicResult};
}

// Reintegrate all stick inputs over the supplied walking grid. In
// particular distinguish "pushed the stick" from "advanced one step".
const free=readFileSync('data/free.u8'),R=rules.hand.body;
eq(free.length,nav.NX*nav.NY);
const clear=(x,z)=>[-R,R].every(a=>[-R,R].every(b=>
  free[Math.floor((z+b)/nav.res)*nav.NX+Math.floor((x+a)/nav.res)]===1));
export function walk(ref,p){
  const g=ref.steps,L=p.labels,doors=['D15','D20'].map(code=>map.doors.find(d=>d.code===code));
  eq(doors.map(d=>[d.a,d.b,d.wall]),[['sculpture','armour','h'],['office','sculpture','v']]);
  const h=map.hides.find(q=>q.code==='H11'),clicks=[],line=[],passed=[],stuck=[];
  let [x,z]=g[first-1],asked=0,metres=0,error=0,slide=0;
  const n=Math.max(1,(Math.ceil(rules.player.hideExit/dt)-1)*per);
  eq([x,z,n],[h.x,h.y,45]);
  for(let k=first+1,i=p.cut;k<=g.length;k++){
    while(p.timeline[i].k<k)i++;
    const [a,b,yaw,,pace,phase,,torch,up]=g[k-1],c=p.rows[i].left;
    const [u,v]=c.axes.slice(2),len=Math.hypot(u,v),id='stride '+k;
    eq([torch,up],[p.mode==='beam'&&k>=L['side-box-start'],k>=L['screen-j11']&&k<L['close-j11']],id);
    if(c.buttons[3])clicks.push(k);
    const before=[x,z];
    if(phase==='free'&&len){
      eq([len,g[k-2][5]],[1,'free']);
      const d=rules.player.run/hz;
      const dx=d*(u*Math.cos(yaw)+v*Math.sin(yaw)),dz=d*(v*Math.cos(yaw)-u*Math.sin(yaw));
      if(clear(x+dx,z))x+=dx;
      if(clear(x,z+dz))z+=dz;
      const actual=gap([x,z],before);
      eq(pace,actual>1e-4?'run':'still',id+' feet');
      if(actual<1e-4)stuck.push(k);else line.push([x,z]);
      asked+=d;metres+=actual;
      for(const door of doors){
        const horiz=door.wall==='h',j=horiz?1:0,boundary=horiz?door.y:door.x;
        if(before[j]>=boundary||[x,z][j]<boundary)continue;
        const across=horiz?x:z,margin=door.w/2-Math.abs(across-(horiz?door.x:door.y))-R;
        assert(margin>0,door.code+' frame');passed.push([door.code,k,across,margin]);
      }
    }else{
      eq([pace,len],['still',0],id+' no movement');
      if(phase==='exiting'){
        const f=++slide/n;
        x=h.x+(h.ex-h.x)*f;z=h.y+(h.ey-h.y)*f;
      }else if(phase==='hidden')eq([x,z],[h.x,h.y],id);
      else eq(phase,'free',id);
    }
    const diff=gap([x,z],[a,b]);near(diff,0,1e-10,id);error=Math.max(error,diff);
  }
  const run=['side-box-start','past-plinth-start','approach-restart-start'].map(k=>L[k]).filter(k=>k<=g.length);
  eq([clicks,slide,stuck],[run,n,[]]);
  const across=['wait','short','sooner','stay'].includes(p.mode);
  eq(passed.map(d=>d[0]),across?['D15','D20']:[]);
  const last=line.at(-1);
  if(!p.late||p.mode==='stay'){
    near(gap(last,[25.3,37.45-44/hz]),0,1e-6,'recorder');eq(line.length,713);
    near(metres,2852/hz,1e-6,'travel');
  }else if(p.mode==='rush'){
    near(gap(last,[2.1,19.85]),0,1e-6,'catch');eq(line.length,90);
    near(metres,6,1e-6,'intercept');
  }
  return {line,requested:asked,metres,error,clicks,blocked:stuck.length,passed,last,steps:line.length,slide};
}

// In addition to the two XR sessions run four controls with the
// game's input/physics code. These have NO browser or pixel claims.
export function alternatives(records){
  eq(Object.keys(records).sort(),[...modes].sort());
  const result={};
  for(const [mode,a] of Object.entries(records)){
    const {summary:s,beats,events,steps,creatures,plan:p}=a;
    eq([s.steps,s.t,s.result?.caughtBy??null,s.result?.catchWhile??null],end[mode]);
    eq(hash(steps.slice(0,first)),'e533344c08e3da9782456a75ff21f2e2493c452ecf8e9f23442594ea5821b75e');
    eq(hash(creatures.slice(0,initial)),'fa81208fe76ac54361da5585fa20b76059291e0f6cc45e79888d2cfb44722fb2');
    eq([hash(p.rows.slice(0,p.cut)),s.tape],[prefix,expected[mode]]);
    const repaired=mode==='wait'||mode==='stay';
    eq(beats.at(-1).jobs,[['J3',222.75],['J6',343.5],['J11',repaired?602.5:-1]]);
    const {line,...travel}=walk(a,p),later=events.filter(e=>e.t>from);
    const use=s.uses.filter(q=>q[0]>first);
    eq(use[0],[p.labels['push-away'],'hidden']);
    eq(use.length,repaired?472:1);
    result[mode]={steps:s.steps,t:s.t,body:s.body,tape:s.tape,rules:s.rules,guard:beats.at(-1).guard,travel,
      events:later,patrols:hash(creatures),who:s.result?.caughtBy??null,changes:s.changes.filter(q=>q[0]>first),
      actions:use.length,light:a.seen.filter(f=>f.lit).map(f=>f.t)};
  }
  const {rush,wait,short,beam,sooner,stay}=records;
  const n=wait.plan.rows.length,at=wait.summary.steps;
  eq([n,at,stay.plan.timeline.at(-1).k],[1069,36388,hz*rules.night+1]);
  eq(stay.plan.rows.slice(0,n),wait.plan.rows);
  for(const r of stay.plan.rows.slice(n))eq(r,{...wait.plan.rows.at(-1),n:r.n});
  eq(hash(stay.steps.slice(0,at)),wait.summary.body);
  eq(stay.beats.slice(0,wait.beats.length),wait.beats);
  eq(stay.creatures.slice(0,wait.creatures.length),wait.creatures);
  for(const s of stay.steps.slice(at))eq(s,wait.steps.at(-1),'no movement after the tablet');
  eq(stay.events.filter(e=>e.t>wait.summary.t&&['hunt','caught'].includes(e.type))
    .map(e=>[e.type,e.t,e.who]),[['hunt',677.25,'statue'],['caught',679.25,'statue']]);
  eq([stay.publicResult.jobsFixed,stay.publicResult.faultsAtEnd],[3,[]]);
  for(const alt of [wait,sooner]){
    const p=alt.plan;
    const resting=p.rows.slice(p.cut,p.cut+p.wait);
    for(const r of resting)eq(r,{...p.rows[p.cut-1],n:hz});
    eq(p.rows.slice(p.cut+p.wait),rush.plan.rows.slice(p.cut),'identical actions after waiting');
    eq(alt.steps.slice(first+p.wait*hz,rush.steps.length+p.wait*hz),rush.steps.slice(first));
  }
  eq(wait.steps.map(s=>s.slice(0,9)),short.steps.map(s=>s.slice(0,9)));
  eq(wait.creatures,short.creatures,'no altered patrol for a shallower press');
  const changed=[];
  for(const [i,x] of short.plan.rows.entries()){
    const y=wait.plan.rows[i],k=wait.plan.timeline[i].k;
    if(k<=wait.plan.labels['short-j11']||k>=wait.plan.labels['release-j11'])eq(x,y);
    else{
      eq({...x,left:{...x.left,pos:y.left.pos}},y);
      near(x.left.pos[2]-y.left.pos[2],.003,1e-6,'press depth');changed.push(k);
    }
  }
  eq(changed.length,32);eq([short.panel.at(-1).worked,wait.panel.at(-1).worked],[0,8]);
  const start=beam.plan.timeline.find(t=>t.label==='side-box-start').i;
  for(let i=0;i<beam.frames.length+2;i++){
    const row=structuredClone(beam.plan.rows[i]);
    if(i===start){eq(row.right.buttons[0],1);row.right.buttons[0]=0;}
    eq(row,rush.plan.rows[i],'beam control');
  }
  return {routes:result,partialPress:changed.length,commonMotion:hash(rush.steps.slice(first))};
}
