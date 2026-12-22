// R579. The browser gets only controls. The independent input driver
// reads the same tape into the game's body, devices, props and night.
import assert from 'node:assert/strict';
import {hz,per,dt,hash,rules,nav,map,sim} from './listener-walk.mjs';
import {guardAt,separation,hiddenReach} from './listener-geometry.mjs';
import {prefix,modes,seed} from './armour-xr-route.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,deg=180/Math.PI;
export const first=17192,from=286.5,initial=from/dt+1;
const end={run:[17716,295.25,'listener','idle'],walk:[18001,300,'lamp','travel'],
  sneak:[19021,317,'lamp','travel'],glance:[17716,295.25,'listener','idle'],pass:[20827,347,null,null]};
export const near=(a,b,tol,k)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=tol,k+': '+a+' / '+b);
export const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
export const named=(v,p,label)=>{
  const i=p.timeline.findIndex(t=>t.label===label),k=p.labels[label];
  assert(i>=2&&i<v.log.length,label);const r=v.log[i];
  eq([r.i,r.game.steps],[i,k],label);return r;
};
eq([hz,per,dt,seed,initial],[60,15,.25,19,1147]);

// These are independent commitments from the *previous* quiet visit,
// 47702a08…3173. Leave out only new telemetry or renderer bookkeeping.
export function sameNight(v,p){
  const log=v.log.slice(0,p.cut),beats=v.beats.slice(0,initial).map(({sensor,...b})=>b);
  const poses=log.map(({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw})=>
    ({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw}));
  const pin={tape:hash(log.map(r=>r.controls)),rules:hash(beats),poses:hash(poses),track:hash(beats.map(b=>b.track))};
  eq(pin.tape,prefix);
  eq(pin.rules,'93d9162224356dd2f5c6dafdf7d22acaf8c08f2c0768344bce3b8e65c6795510','R578 rules');
  eq(pin.poses,'6a1833d04a2cc99f335c2445b7e95670b202b9f2bf1b931a7339581caac78b2a','R578 poses');
  eq(pin.track,'8f4122db2e1a3fb4d1a6b8f13443faf537da7fe57cfd244b4a76270bf5db23cd','R578 patrol');
  const r=log.at(-1);
  eq([log.length,r.game.steps,r.t,r.game.phase,r.player.hidden,r.pulses,r.game.torch,r.game.tablet,
    r.climate.words,r.alerts.map(j=>[j.code,j.brokeAt,j.fixedAt])],
    [501,first,from,'hidden','H9',3,false,false,null,[['J3',30,222.75],['J6',285.25,-1]]]);
  return pin;
}

export function history(v,p,ref){
  const receipt=sameNight(v,p),s=ref.summary;
  eq(hash(ref.steps.slice(0,first)),'f4f10bdb0da8bbf7814b26a2ff89bb31f5e16d3f04a2950f32d4ce38a052d87e');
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
    eq(track,ref.creatures[i],id+' patrols');eq(b.awake,track.filter(a=>a[1]).map(a=>a[0]));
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
    eq([jobs,b.awake,input.flash,input.hide,input.sw,input.bumps,input.throws,input.lures],
      [[['J3',222.75],['J6',t<343.5?-1:343.5]],['lamp','listener'],false,-1,-1,[],[],[]],id+' night');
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
    if(r.player.tablet)assert(r.player.lit,id+' tablet is a light source');
    for(const k of ['pulses','last','near','bar','panel','cur','inner'])eq(r[k],a[k],id+' '+k);
    eq(g.prompt??'',a.prompt??'',id+' request');eq(r.lines.join(' | ')||null,r.prompt,id);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);
      if(!r.inside.every(e=>e.whole))clipped.push([a.k,r.inside.map(e=>e.whole),r.prompt]);
    }
    if(a.label)markers.push([a.label,a.k,r.t,r.player.room,g.phase,g.pace,g.x,g.z,r.prompt]);
    if(g.phase!==v.log[a.i-1].game.phase)changes.push([g.steps,r.t,g.phase]);
    if(r.pulses!==v.log[a.i-1].pulses)pulses.push([g.steps,r.pulses]);
  }
  eq(pulses,[[p.labels['exit-grip'],4]]);
  eq(changes,s.changes.filter(a=>a[0]>first));
  eq(v.beats.at(-1).caught,end[p.mode][3]);
  return {receipt,steps:s.steps,t:s.t,body:s.body,callbacks:hash(v.beats),actors:hash(ref.creatures),
    rules:v.beats.length,events:told,markers,clipped,pulses,changes,residual,report:ref.publicResult};
}

// Mere overlap by a closed fist must never count as a new squeeze.
// Check raw metric distance and hand placement after the low rig shift.
export function exit(v,p){
  const get=k=>named(v,p,k),start=get('ready-out'),s=p.mode==='pass'?18:0;
  const H=map.hides.find(h=>h.code==='H9'),I=XR.way.inside,mark=start.cur.handle;
  const local=[-I.aside,rules.hand.eye-I.under,-I.far],rows=[],veil=[];
  eq([I.aside,I.under,I.far,XR.way.grip,H.kind],[.15,.3,.35,.14,'under']);
  for(const [name,mm,down,taken,spent] of [
    ['exit-edge',160,0,false,false],['exit-miss',160,1,false,false],['exit-held',0,1,false,false],
    ['exit-open',0,0,false,false],['exit-grip',0,1,true,true],['exit-spent',0,1,true,true],
    ['exit-release',0,0,false,true],['exit-last',0,0,false,true]]){
    const r=get(name),c=r.cur,g=r.game,d=gap(mark,r.hand);
    eq([g.x,g.z,g.phase,r.player.hidden,g.pace,g.crouch,r.prompt],
      [H.x,H.y,'hidden','H9','still',true,'Left grip on the edge: get out'],name);
    eq([c.kind,c.mode,c.open,c.rest,c.handle,c.held,c.spent],['take','out',true,mark,mark,taken,taken],name);
    eq([r.controls.left.buttons[1],r.near,r.pulses,r.fit.leftShown,r.fit.rightShown],
      [down,d<=XR.way.grip,3+Number(spent),true,true],name);
    near(d,mm/1000,2e-6,name+' world');near(gap(r.raw,[local[0]-mm/1000,...local.slice(1)]),0,2e-6,name+' rig');
    if(spent)eq(r.last,{code:'H9',mode:'out',kind:'take',open:true,step:p.labels['exit-grip']-1});
    rows.push([name,g.steps,r.t,1000*d,r.near,down,c.held,r.pulses,r.inside.map(e=>e.whole)]);
  }
  const delay=s*hz,leave=287.25+s,out=288+s,free=get('exit-free'),bar=get('exit-end');
  eq([get('exit-miss').game.steps,get('exit-grip').game.steps],[17211+delay,17222+delay]);
  eq(v.beats.slice(initial).filter(b=>b.input.leave).map(b=>b.witness.t),[leave]);
  eq(v.beats.slice(initial).filter(b=>b.events.some(e=>e.type==='unhide')).map(b=>b.witness.t),[out]);
  const length=(Math.ceil(rules.player.hideExit/dt)-1)*per;
  eq([length,get('exit-start').game.steps,bar.game.steps,free.game.steps,free.t],[45,leave*hz+1,out*hz,out*hz+1,out]);
  for(const r of v.log.slice(get('exit-last').i,get('level').i+1)){
    const g=r.game,k=g.steps-leave*hz,phase=k===0?'hidden':k<=length?'exiting':'free';
    eq([g.phase,g.x,g.pace,g.torch,g.tablet,g.crouch,r.pulses],[phase,H.x,'still',false,false,g.steps<p.labels.rise,4]);
    near(g.z,H.y+(H.ey-H.y)*Math.min(1,k/length),1e-12,g.steps+' exit');
    if(phase==='exiting')eq(r.veil.cut,1);
    veil.push([g.steps,r.t,g.phase,g.z,r.veil.cut]);
  }
  // The rules let go before the next hand update. Do not mistake
  // being near the grip for being able to squeeze it on that step.
  const again=get('outside-h9');
  eq([bar.game.z,free.game.z,free.player.hidden,free.cur,free.near],[H.ey,H.ey,null,null,false]);
  eq([again.game.steps,again.cur?.code,again.cur?.mode,again.cur?.held,again.pulses,get('level').veil.cut],
    [free.game.steps+per,'H9','in',false,4,0]);
  const fade=XR.dark.cut*hz;
  eq(fade,18);
  for(const [k,,phase,,cut] of veil){
    if(phase==='free')near(cut,Math.max(0,1-(k-bar.game.steps)/fade),1e-12,'fade at '+k);
  }
  near(get('level').game.yaw,90,1e-5,'west');
  return {rows,mark,delay,leave,out,veil,length,fade};
}

// Integrate travel from the controller, rather than summing the
// distance between infrequent screenshots. In particular, no diagonal
// jump to the keypad and no movement caused by an over-shoulder look.
export function walk(ref,p){
  const door=map.doors.find(d=>d.code==='D10'),L=p.labels,pass=p.mode==='pass';
  eq([door.x,door.y,door.a,door.b,door.w],[8.5,13,'armour','corridor',1.4]);
  const tally={walk:0,run:0,sneak:0},line=[],cross=[],runs=[];
  const start=L['exit-free'];
  let x=32.3,z=11.4,error=0;
  for(let k=start,i=p.cut;k<=ref.steps.length;k++){
    while(p.timeline[i].k<k)i++;
    const [a,b,yaw,,pace,phase,,torch,up]=ref.steps[k-1],c=p.rows[i].left;
    const [u,v]=c.axes.slice(2),scale=Math.hypot(u,v),id='stride '+k;
    eq([phase,torch,up],['free',false,pass&&k>=L['inspect-pad']&&k<L['put-away']],id);
    if(c.buttons[3])runs.push(k);
    const style=!scale?'still':scale<XR.stick.walkAt?'sneak':p.mode==='sneak'?'sneak':
      pass?k>L['sentry-away']?'run':'walk':p.mode==='walk'?'walk':'run';
    eq(pace,style,id);
    if(scale){
      const stride=rules.player[pace]/(scale*hz),last=z;
      x+=stride*(u*Math.cos(yaw)+v*Math.sin(yaw));z+=stride*(v*Math.cos(yaw)-u*Math.sin(yaw));
      if(last<door.y&&z>=door.y){
        assert(Math.abs(x-door.x)<door.w/2);cross.push([k,x,z]);
      }
      tally[pace]++;if(k<=L['north-door'])line.push([x,z]);
    }
    const diff=Math.hypot(a-x,b-z);
    near(diff,0,1e-10,id);error=Math.max(error,diff);
  }
  if(p.mode==='glance'||pass){
    eq(cross.length,+pass);
    eq(runs,pass?[L['cannon-past-start'],L['sensor-near-start']]:[L['chairs-west-start']]);
    eq(tally,pass?{walk:990,run:150,sneak:18}:{walk:0,run:357,sneak:0});
    near(gap([x,z],pass?[.95,23.35]:[8.5,11.4]),0,1e-6,'end');
  }
  return {tally,metres:Object.keys(tally).reduce((n,k)=>n+tally[k]*rules.player[k]/hz,0),cross,runs,
    error,stop:[x,z],line};
}

export function alternatives(records){
  eq(Object.keys(records).sort(),[...modes].sort());
  const result={};
  for(const [mode,a] of Object.entries(records)){
    const {summary:s,beats,events,steps,creatures,plan:p}=a;
    eq([s.steps,s.t,s.result?.caughtBy??null,s.result?.catchWhile??null],end[mode]);
    eq(hash(steps.slice(0,first)),'f4f10bdb0da8bbf7814b26a2ff89bb31f5e16d3f04a2950f32d4ce38a052d87e');
    eq(hash(p.rows.slice(0,p.cut)),prefix);
    eq(beats.at(-1).jobs,[['J3',222.75],['J6',mode==='pass'?343.5:-1]]);
    result[mode]={steps:s.steps,t:s.t,body:s.body,tape:s.tape,rules:s.rules,guard:beats.at(-1).guard,
      events:events.filter(e=>e.t>from),patrols:hash(creatures),who:s.result?.caughtBy??null};
  }
  const {run,glance,pass}=records;
  eq(run.events,glance.events);eq(run.creatures,glance.creatures);
  eq(run.steps.slice(0,glance.plan.labels['north-door']),glance.steps.slice(0,glance.plan.labels['north-door']));
  const feet=r=>r.steps.map(([x,z,,,pace,phase])=>[x,z,pace,phase]);
  eq(feet(run),feet(glance));eq(run.publicResult,glance.publicResult);
  const fast=walk(glance,glance.plan).line,slow=walk(pass,pass.plan).line;
  eq(slow.length,fast.length*2);
  const diff=Math.max(...fast.map((pt,i)=>gap(pt,slow[2*i+1])));
  near(diff,0,1e-10,'shared line west');
  return {result,matching:fast.length,diff,paired:hash(feet(glance))};
}

// Reconstruct each actor's partial edge from its recorded feet, not its
// target, since a new target can already have been chosen on this tick.
function link([id,,,n,[x,z]],t){
  const point=j=>[Math.fround(nav.x[j]),Math.fround(nav.y[j])];
  const [a,b]=point(n),dx=x-a,dz=z-b,match=[];
  if(!dx&&!dz)return [n,x,z,null];
  for(let i=nav.indptr[n];i<nav.indptr[n+1];i++){
    const m=nav.indices[i],[u,v]=point(m),sx=u-a,sz=v-b;
    const f=(sx*dx+sz*dz)/(sx*sx+sz*sz);
    if(f<=0||f>1||Math.hypot(dx-f*sx,dz-f*sz)>2**-44)continue;
    const w=Math.fround(nav.weights[i]);match.push([m,w,w*f]);
  }
  eq(match.length,1,id+' partial edge '+t);return [n,x,z,match[0]];
}
const closest=(a,key)=>a.length?a.reduce((x,y)=>x[key]<=y[key]?x:y):null;
const r2=x=>+x.toFixed(2);
export function patrol(v,p){
  const {listener:l,lamp:m,music}=rules,out=p.late?288:306;
  const radii={run:l.hearRun,walk:l.hearWalk,sneak:l.hearSneak};
  eq([music,m.lampR,m.seeTablet,l.memory,l.touch,radii,v.query.sound],[16,4.5,14,2.5,.8,{run:20,walk:9,sneak:2.5},0]);
  const series=[],foot=[],heard=[],contacts=[],screens=[],warnings={lamp:[],listener:[]},cues=[];
  let last=130.5,error=0;
  for(let i=initial;i<v.beats.length;i++){
    const b=v.beats[i],prev=v.beats[i-1],w=b.witness,{t,guard,dist,sound,hidden}=w;
    // The slide ends on the unhide tick. The night still uses the
    // hiding node until the next tick. The stick never moves the node.
    const feet=guardAt(...guard,t<=out?8:-1),id='patrol '+t;
    eq([feet[0],hidden],[b.guardNode,t<out?8:-1],id+' hide');
    const [statue,lamp,listener]=b.track,[,priorLamp,priorListener]=prev.track;
    eq([statue[1],lamp[1],lamp[2],listener[1]],[false,true,'patrol',true],id+' active');
    eq([listener[2],listener[3],listener[4],listener[6]],[w.mode,w.node,w.at,w.heard],id+' witness');
    const pre=separation(link(priorListener,t),feet),post=separation(link(listener,t),feet);
    const before=separation(link(priorLamp,t),feet),after=separation(link(lamp,t),feet);
    const diff=Math.max(Math.abs(post.direct-b.direct),Math.abs(post.path-dist));
    near(diff,0,2**-37,id+' post-move ranges');error=Math.max(diff,error);
    const line=sim.los(priorLamp[3],feet[0]);
    const info={t,guard,light:before.direct,line:!!line,lamp:priorLamp[4],after:after.direct,
      lampPath:after.path,listener:priorListener[4],path:pre.path,straight:pre.direct,dist,contact:post.direct};
    series.push(info);
    if(hidden<0&&line)assert(before.direct>m.lampR,id+' inside its beam');
    if(b.input.tablet){
      assert(!line||before.direct>m.seeTablet,id+' lit tablet in sight');screens.push(info);
    }
    const {pace}=b.input,steps=b.sounds.filter(s=>s.what==='steps');
    if(pace==='still')eq([sound,steps],[[],[]],id+' still');
    else{
      const radius=radii[pace];assert(radius>0);
      eq(sound,[{node:b.guardNode,r:radius,loud:pace==='run',byPlayer:true,hide:-1,what:pace,self:true}],id+' footfall');
      eq(steps,[{what:'steps',pace,x:r2(guard[0]),z:r2(guard[1]),wet:false}],id+' steps');
      foot.push({...info,pace,radius});
      if(pre.path<=radius){last=t;heard.push(t);}
    }
    eq([w.heard,w.hide],[last,-1],id+' hearing');
    const fresh=['hunt','search'].includes(w.mode)&&t-last<=l.memory;
    const touch=fresh&&hidden<0&&post.direct<=l.touch&&post.path<=l.touch+hiddenReach;
    eq(!!b.caught,touch,id+' catch');
    if(touch)contacts.push({...info,last});
    const nearMusic=[];
    for(const [who,path] of [['lamp',after.path],['listener',dist]]){
      if(path>music)continue;
      nearMusic.push({who,far:r2(path),within:music});
      const spans=warnings[who];
      if(spans.at(-1)?.[1]!==t-dt)spans.push([t,t]);
      spans.at(-1)[1]=t;
    }
    eq(b.sounds.filter(q=>q.what==='music'),[{what:'music',near:nearMusic}],id+' warning');
    const small=b.sounds.filter(s=>['out of hiding','sting','hunt starts','scream','catch hit','fault fixed'].includes(s.what));
    if(small.length)cues.push([t,small]);
  }
  eq(contacts.map(q=>q.t),p.late?[295.25]:[]);
  eq(heard,p.late?Array.from({length:25},(_,i)=>288.75+i*dt):[]);
  eq(screens.map(q=>q.t),p.late?[]:Array.from({length:8},(_,i)=>344.25+i*dt));
  eq(cues.map(([t,q])=>[t,...q.map(a=>a.what)]),p.late?
    [[288,'out of hiding'],[288.75,'sting','hunt starts'],[295.25,'scream','catch hit']]:
    [[306,'out of hiding'],[343.5,'fault fixed']]);
  const nearest=Object.fromEntries(Object.keys(radii).map(k=>[k,closest(foot.filter(q=>q.pace===k),'path')]));
  return {n:series.length,trace:hash(series),footsteps:foot.length,heard,contacts,nearest,first:foot[0],
    lamp:closest(series.filter(s=>s.t>out),'light'),sighted:closest(series.filter(s=>s.t>out&&s.line),'light'),
    watch:series.filter(s=>s.t>=329&&s.t<=331),tablet:closest(screens,'light'),cues,warnings,error};
}
