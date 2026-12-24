// R674. Replay real Touch Plus poses against the model parts and all
// three creatures. A locked case is a job, not a win or a safe place.
import assert from 'node:assert/strict';
import {hash,hz,per,dt,map,nav,rules} from './listener-walk.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay,replay as earlier} from './lattice-check.mjs';
import {scanShutter} from './relay-shutter.mjs';
import {atDoor,onKey} from './egress-case.mjs';
import {alarm,start,prefix} from './hasp-route.mjs';
import {options,order,contact,managed,confirm} from './hasp-live.mjs';
import {casework} from './spill-replay.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
const at=(v,k)=>{const r=v.log.find(q=>q.game.steps===k);assert(r,v.mode+' missing '+k);return r;};
const near=(x,y,e,id)=>assert(Number.isFinite(x)&&Math.abs(x-y)<=e,id+': '+x+' vs '+y);
const point=(x,y,id)=>{eq(x.length,y.length);x.forEach((u,i)=>near(u,y[i],1e-6,id+' '+i));};
const awake=t=>t<30?[]:t<270?['lamp']:t<530?['lamp','listener']:['statue','lamp','listener'];
const winch=[6795,6810,6825,6840,6855,6870,6900,6915,6945,6960,6975,7005];
const back=Array.from({length:32},(_,i)=>20145+per*i);
const times={now:35535,secure:36135},green='#30d060';
// Pinned unsplit tapes, before adding sample boundaries. The short
// pull is intentionally ended before the next alert in the browser.
const raw={
  flight:['78e5923be3e048188a8805a48a4acc4c6e84dec061234b29da6d3bc726b008b2','36a72473ded3d7b95e8b3093ddaee4e75ab613674be025187eaa4af9f919c69a'],
  bolt:['ee1d8c39ac7a89ebbd326a9e326a65735ee8dc7c10b2d5fba6011068fccc032f','03e9300c5b7441983f7203f1d0bb39b94d9885f7cf64e4be4939edc7f9a72fd6'],
  now:['43c71d229682d915cca73532528c7ae94482fa5e2c3dd8ef070935f83e12f9ce','9cf123960ed50590a3687030c309edc57e09eaf1afbac001944dff003b65b057'],
  secure:['7dedb7eb814fc9a6e9a4405c714eb00ee5c4bb30dc1d1310014e90354729fe88','923b10d5a2ed26cd53ef6b2562f08cde7b81b4c581d9a478e1ce09c855ea8ee8']
};
eq([hz,per,dt,rules.night,XR.way.pull,XR.way.inside.push],[60,15,.25,720,.2,.15]);

export function actors(v,ref,fixed=times[v.mode],after=start){
  const turns=[],nearest=[],trace=[],m=v.mode;
  const paid=fixed?[fixed-180,fixed-75].flatMap(k=>Array.from({length:6},(_,i)=>k+per*i)):[];
  const inputs=j=>v.beats.filter(b=>b.input.fix===j).map(b=>b.step);
  eq([inputs(0),inputs(1),inputs(2)],[winch,back,paid]);
  for(const [i,b] of v.beats.entries()){
    const w=b.witness,k=b.step,id=m+' rule '+k;
    const jobs=k<3180?[]:[['J1',k>=7005?116.75:-1]];
    if(k>=17475)jobs.push(['J11',k>=20610?343.5:-1]);
    if(k>=alarm)jobs.push(['J7',k>=fixed?fixed/hz:-1]);
    const progress=jobs.map(([c],j)=>[c,[winch,back,paid][j].filter(n=>n<=k).length*dt]);
    eq([w.gap,w.locker,b.jobs,b.progress,b.outage,b.wet],[1,1,jobs,progress,k>=17475&&k<20610,[]],id);
    eq(w.cast.map(c=>c.id),['statue','lamp','listener']);
    for(const [j,c] of w.cast.entries()){
      const {fromCover,...target}=ref.beats[i].actors[j],a={...c};
      for(const key of ['path','direct']){
        if(!Object.is(a[key],target[key]))near(a[key],target[key],2**-37,id+' '+c.id+' '+key);
        a[key]=target[key];
      }
      for(const n of [0,1])near(a.at[n],target.at[n],2**-37,id+' '+c.id+' position');
      eq({...a,at:target.at},target,id+' '+c.id);
      if(k>after&&c.awake&&(!nearest[j]||nearest[j][1]>c.direct))
        nearest[j]=[w.t,c.direct,c.id,c.mode,c.at,w.guard];
    }
    if(k>after){
      const modes=w.cast.map(c=>c.mode).join('/');
      if(modes!==turns.at(-1)?.[1])turns.push([w.t,modes]);
    }
    trace.push(w.cast);
  }
  return {paid,nearest,turns,trace:hash(trace)};
}

function locker(v,p,ref){
  const m=v.mode,w=options[m].wait??0,get=k=>at(v,k+w);
  const camera=at(v,start);
  eq([camera.prompt,camera.signal.set,camera.tabletWords.name,camera.tabletWords.sheet,at(v,start+1).game.tablet],
    [null,green,'Great Hall','Nothing broken right now.',false]);
  const changes=ref.summary.changes.filter(([k])=>k>start);
  const leave=v.beats.filter(b=>b.input.leave&&b.step>start).map(b=>b.step);
  if(m==='flight'){eq([changes,leave],[[],[]]);return null;}
  const short=m==='pull',limit=short?199:201;
  const travel=[];
  for(const [k,mm] of [[21345,0],[21351,50],[21357,100],[21363,150],[21369,199],[21378,199],[21379,limit],[21381,limit]]){
    const r=at(v,k),a=r.cur,cross=mm>200;
    eq([r.game.phase,a.code,a.mode,a.held,a.need,a.spent,r.pulses,r.controls.left.buttons[1]],
      ['free','H22','in',true,.2,cross,cross?5:4,1],m+' pull '+k);
    // The approach is a little off the centreline. Commanded travel
    // and the clipped door travel are deliberately not the same unit.
    near(a.d,Math.min(.2,mm/1000),.001,m+' hinge travel '+k);
    if(cross)eq(a.d,.2);else assert(a.d<.2);
    travel.push([k,mm,a.d,r.pulses]);
  }
  eq([at(v,21382).cur.held,at(v,21390).game.phase,at(v,21391).game.phase,at(v,21511).game.phase],
    [false,'free',short?'free':'entering',short?'free':'hidden']);
  if(short){eq([changes,leave],[[],[]]);return {travel};}
  eq([at(v,alarm).alerts.length,at(v,alarm+1).alerts.length,at(v,31412).player.hidden,
    at(v,31412).tabletWords.sheet,at(v,31412).tabletWords.lines[1],at(v,31473).game.tablet],
    [2,3,'H22','Broken: A case stands open, alarm chirping (Antiquities)',
      'Broken: Open case (Antiquities)',false]);
  const push=[];
  for(const [k,mm] of [[31503,0],[31504,0],[31510,40],[31516,80],[31522,120],[31528,149],[31534,149],[31535,151],[31537,151]]){
    const r=get(k),a=r.cur,held=k>31503,spent=mm>=150,id=m+' push '+k;
    eq([r.game.phase,a.code,a.mode,a.held,a.spent,a.need,r.controls.left.buttons[1],r.pulses],
      ['hidden','H22','out',held,spent,.15,+held,spent?6:5],id);
    near(a.d,Math.min(.15,mm/1000),1e-7,id);
    point(r.grasp.grip,[21.05,1.32,39.15-mm/1000],id);
    push.push([k+w,mm,a.d,r.pulses]);
  }
  eq(leave,[w+31545]);
  eq(changes.map(([k,,s])=>[k,s]),[[21391,'entering'],[21466,'hidden'],[31546+w,'exiting'],[31591+w,'free']]);
  eq([get(31538).cur.held,get(31545).game.phase,get(31546).game.phase,get(31591).game.phase],
    [false,'hidden','exiting','free']);
  for(const k of [31591,31621,31693])point([get(k).game.x,get(k).game.z],[21.2,k===31693?37.5:38.7],'aisle');
  return {travel,push,changes,wait:w,free:w+31591};
}

// Look for a crossing in each continuous 60 Hz body segment. The
// quarter-second path nodes alone can also be on opposite sides of a wall.
function crossing(v,ref,action){
  const rooms=[],doors=[],first=action?.free??start,path=[11,10,13,8],limit=v.mode==='bolt'?2:action?.free?4:1;
  const lane=['D21','D19','D17'].map(code=>map.doors.find(x=>x.code===code));
  let length=0,max=0,running=0,sneaking=0;
  for(const b of v.beats)if(b.step>=first-1){
    const i=nav.room[b.witness.guardNode];
    if(rooms.at(-1)?.[1]!==i)rooms.push([b.step,i]);
  }
  eq(rooms.map(x=>x[1]),path.slice(0,limit),v.mode+' passage');
  for(let k=start+1;k<=ref.steps.length;k++){
    const a=ref.steps[k-2],b=ref.steps[k-1],pace=b[4],d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(b[5]!=='free'||a[5]!=='free')continue;
    assert(d<=(pace==='still'?0:rules.player[pace])/hz+1e-10,'jump '+k);
    if(d>0){
      const fast=v.mode==='flight'||v.mode==='bolt'&&k>31753;
      eq(pace,fast?'run':'sneak',v.mode+' speed '+k);
      if(fast)running++;else sneaking++;
      length+=d;max=Math.max(max,d);
    }
    if(doors.length>=lane.length)continue;
    const q=lane[doors.length],j=q.wall==='h'?1:0,o=1-j,axis=[q.x,q.y];
    if(a[j]===b[j]||(a[j]-axis[j])*(b[j]-axis[j])>0)continue;
    const u=(axis[j]-a[j])/(b[j]-a[j]),gap=q.w/2-Math.abs(a[o]+(b[o]-a[o])*u-axis[o]);
    if(gap<=0)continue;
    eq([q.a,q.b].sort(),path.slice(doors.length,doors.length+2).map(i=>map.rooms[i].id).sort());
    doors.push([q.code,k,+gap.toFixed(6)]);
  }
  eq(doors.map(x=>x[0]),lane.slice(0,limit-1).map(d=>d.code));
  return {rooms,doors,length,max,running,sneaking};
}

function parts(v,p,ref){
  const m=v.mode,end=times[m],pose=new Map(ref.cabinet.map(q=>[q.k,q])),motions=[];
  for(const r of v.log){
    const k=r.game.steps;
    if(k<=alarm||r.phase!=='night')continue;
    const q=pose.get(k),a=r.cabinet,j=r.alerts[2],id=m+' J7 '+k;
    const [d,t]=a.parts,[door,key]=q.part.parts;
    eq([j.code,j.room,j.brokeAt,j.secs,j.worked,j.fixedAt,j.loud],['J7','antiq',522.5,3,q.work,q.fixed,false],id);
    eq([r.lampCase.code,r.lampCase.set,a.real,a.adopted,a.drawn,a.told,a.broken,a.use,a.turn],
       ['J7',q.light,true,true,false,true,q.fixed<0,q.part.use,q.part.turn],id);
    eq([d.body,t.body,d.sweep,t.sweep],['case_door@J7','case_key@J7',50,-90],id);
    for(const [got,want] of [[d,door],[t,key]]){
      for(const name of ['kind','role','takes','lets','held'])eq(got[name],want[name],id+' '+name);
      // Fractional unspringing uses independently accumulated clocks in
      // the browser and replay. Do not relax the discrete grip or job events.
      for(const name of ['value','angle'])near(got[name],want[name],1e-9,id+' '+name);
    }
    near(t.turned,key.turned,3e-5,id+' wrist');
    if(!end||k<=end-195){
      // The fault releases the lock over the first rule interval. It
      // should not pop from a closed, locked case to a fully open one.
      const open=Math.min(1,(k-alarm)/per);
      eq([d.held,t.held,a.use,j.worked],[false,false,false,0],id);
      near(d.value,-50*open,1e-9,id+' opening door');
      near(t.value,90*(1-open),1e-9,id+' opening lock');
    }
    if(!end||k<end-221)continue;
    const step=k-end,closing=step>=-194&&step<=-105,turning=step>=-89&&step<=0;
    eq([r.player.room,r.controls.left.buttons[1],d.held,t.held,a.use,r.game.torch],
      ['antiq',+(closing||turning),closing,turning,closing||turning,step<32],id);
    if(closing)point(r.grasp.grip,atDoor(step===-194?0:(step+195)/90),id+' arc');
    if(turning){
      point(r.grasp.grip,onKey,id+' lock');
      near(t.turned,step===-89?0:-90-step,3e-5,id+' angle');
    }
    if(k<=end){assert(['#400000','#ff2a1a'].includes(r.lampCase.set));assert(j.worked<3);}
    else eq([d.value,t.value,t.takes,t.lets,j.fixedAt,j.worked,r.lampCase.set,r.prompt],
      [0,90,1,1,end/hz,3,green,null],id);
    if([-194,-149,-105,-90,-89,-44,0,1,31].includes(step))
      motions.push([k,d.value,t.value,t.turned,j.worked,r.lampCase.set]);
  }
  if(!end){eq(motions,[]);return null;}
  eq(p.caseAt,{ready:end-195,turn:end-90,stop:end});
  eq([motions.length,at(v,end).alerts[2].worked,at(v,end+1).alerts[2].worked],[9,2.75,3]);
  return motions;
}

function result(v,p,events){
  const last=v.log.at(-1),m=p.mode,hit=contact[m],end=times[m];
  const tail=events.filter(e=>e.step>start&&e.type!=='aware').map(e=>[e.step,e.type,e.who??e.job??e.hide??null]);
  const locked=[[21465,'hide','H22'],[alarm,'break','J7']],leave=[31590,'unhide',null],wake=[31800,'wake','statue'];
  eq(tail,{
    flight:[[20835,'hunt','listener'],[21000,'caught','listener']],pull:[],
    bolt:[...locked,leave,[31755,'hunt','listener'],wake,[31905,'caught','listener']],
    now:[...locked,leave,wake,[35295,'hunt','statue'],[35535,'fixed','J7'],[35595,'caught','statue']],
    secure:[...locked,wake,[32190,'unhide',null],[36090,'hunt','statue'],[36135,'fixed','J7']]
  }[m],m+' ordinary events');
  const jobs=[['J1',116.75],['J11',343.5]];
  if(p.last>alarm)jobs.push(['J7',end?end/hz:-1]);
  eq(last.alerts.map(j=>[j.code,j.fixedAt]),jobs);
  if(hit){
    const who=m==='now'?'statue':'listener',room=m==='now'?'antiq':m==='bolt'?'lobby':'office';
    eq([v.interruption.step,last.phase,last.t,last.player.room,last.result.caughtBy,last.result.jobsFixed,
      last.result.hides,last.catch.steps,last.caught.black],
      [hit,'caught',(hit-1)/hz,room,who,end?3:2,m==='flight'?2:3,p.ages.at(-1),p.ages.at(-1)===85]);
    eq(v.shots.filter(s=>s.age).map(s=>s.age),p.ages);
  }else if(end){
    eq([last.phase,last.game.phase,last.result,last.game.tablet,last.t,last.player.room],
      ['night','free',null,false,604.25,'antiq']);
    eq(at(v,36213).tabletWords.sheet,'Nothing broken right now.');
  }else eq([last.game.steps,last.game.phase,last.phase,last.player.room],[21511,'free','night','office']);
  return {tail,through:last.t,room:last.player.room,clock:last.nightClock,caught:last.result?.caughtBy??null};
}

export function display(v,fixed=times[v.mode]){
  const found=scanShutter(v,(_,k)=>k<7006?['J1','Breaker (Plant room)']:
    k>17475&&k<20611?['J11','Cameras (Security office)']:
    k>alarm&&!(k>fixed)?['J7','Open case (Antiquities)']:[]);
  const {times:exposures,cameras}=found;
  eq(exposures.slice(0,3),[5055,5116,5221]);
  eq(cameras,exposures.map(k=>k<20760?1:2));
  const j=exposures.indexOf(20760);assert(j>0);
  assert.notEqual(v.cameras[j-1].hash,v.cameras[j].hash);
  if(v.log.at(-1).game.steps>alarm)assert(exposures.includes(31352));
  if(fixed)assert(exposures.includes(fixed+48));
  return found;
}

export async function replay(v,p,e,expected){
  if(p.mode==='probe')return earlier(v,p,e,expected);
  const stats=observe(v,p,expected),ref=await casework(e.api,p),s=ref.summary,m=p.mode;
  eq([p.seed,p.cover,p.next,p.third,p.hand,p.last,p.caught],[12,'H20','H7','H22','left',contact[m]??(m==='pull'?21511:36259),!!contact[m]]);
  eq([s.steps,s.t,s.calls,s.tape,ref.frames.length],[p.last,v.log.at(-1).t,v.beats.length,hash(p.rows),p.rows.length-2]);
  eq([hash(p.rows.slice(0,805)),hash(ref.steps.slice(0,start)),hash(ref.beats.filter(b=>b.step<start))],
    [prefix,'d90760ecb082d8080c6df651d74377cbab3876922d17cdea0650a9d49952a880','4fe13a7e03a17e20c2011dfdde030b5ef0b71b86427d5d6f4771d3c9403f412c']);
  if(raw[m])eq([s.body,s.rules],raw[m],m+' unsplit recording');
  const {clipped,errors,events,orders}=matchPlay(v,p,ref,awake);
  eq(orders,[[4440,74,19],[7290,121.5,6],...p.last>alarm?[[21390,356.5,21]]:[]]);
  const action=locker(v,p,ref);
  return {...stats,callbacks:s.calls,body:s.body,sim:s.rules,actual:hash(v.beats),clipped,errors,
    action,walk:crossing(v,ref,action),world:actors(v,ref),parts:parts(v,p,ref),...result(v,p,events),shutter:display(v)};
}

export function pairs(visits){
  const {flight,pull,bolt,now,secure}=visits;
  const list=Object.fromEntries(order.slice(1).map(m=>[m,managed(m)])),input=confirm(list);
  const pose=r=>[r.controls,r.game.x,r.game.z,r.game.yaw,r.game.pitch,r.game.pace,r.game.phase,r.game.tablet,r.game.torch];
  const state=r=>[pose(r),r.player,r.actors,r.alerts,r.pulses,r.cur,r.recorder,r.cabinet,r.tabletWords];
  const identical=(v,n)=>eq(hash(v.log.slice(0,n).map(state)),hash(now.log.slice(0,n).map(state)),v.mode+' shared displays');
  for(const v of [flight,pull,bolt,secure]){
    identical(v,805);eq(v.beats.slice(0,1387),now.beats.slice(0,1387));
  }
  const limit=at(pull,21379).i,edge=at(now,31473).i+1;
  identical(pull,limit);identical(bolt,edge);identical(secure,edge);
  eq([at(pull,21379).pulses,at(now,21379).pulses],[4,5]);
  for(let i=edge;i<list.now.rows.length;i++){
    const a=now.log[i],b=secure.log[i+10];
    eq(b.game.steps-a.game.steps,input.wait);eq(pose(a),pose(b),'time shift at '+i);
  }
  eq([at(now,35596).phase,at(secure,36196).phase],['caught','night']);
  return {...input,limit,edge,steps:input.wait,first:hash(flight.log.slice(0,805).map(state)),
    through:hash(now.log.slice(0,edge).map(state))};
}
