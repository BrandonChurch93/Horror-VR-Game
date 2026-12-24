// R673. One controller tape per trip from the title. Compare the engine
// in the served JS to a separate clocked replay using the actual props.
import assert from 'node:assert/strict';
import {hash,hz,per,dt,map,nav,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {observe} from './valve-glance-check.mjs';
import {matchPlay,replay as approach} from './lattice-check.mjs';
import {scanShutter} from './relay-shutter.mjs';
import {button} from './trolley-return.mjs';
import {alarm,through,prefix} from './spill-route.mjs';
import {order,managed,contact,controls} from './spill-live.mjs';
import {play} from './spill-replay.mjs';
const eq=assert.deepStrictEqual,clean=x=>JSON.parse(JSON.stringify(x));
const near=(a,b,d,id)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=d,id+': '+a+' vs '+b);
const at=(v,k)=>v.log.find(q=>q.game.steps===k);
const lamp='lamp',ear='listener',red=['#400000','#ff2a1a'],green='#30d060';
const lift=[6795,6810,6825,6840,6855,6870,6900,6915,6945,6960,6975,7005];
const fixed={restore:22215,walk:20610},hunt={sprint:18660,later:18990};
const awake=t=>t<rules.wakes[0]?[]:t<rules.wakes[1]?[lamp]:[lamp,ear];
eq([rules.wakes,hz,per,dt,XR.fix.in,XR.way.inside.push],[[30,270,510],60,15,.25,.006,.15]);
const raw={
  sprint:['c4dc2420d16079c4eeebab47b729d1ece02e937b833ae78063170768dd46a91b','c8c19fb3a3a1c98e51905c133fd6f100fa5a69145ffb2adf1f4c1e6dabf1bc5e'],
  later:['a2b7f23be63930d426ded945c4262d63eba20a4b8082ffe5971508f31e0da44c','1f7cf7da41ee52cf7d6403dd53b403fae1330a48d61829bc91e8a1994282a838'],
  shallow:['aa9c17bbb012598cb0c523daf0f8a51fbaee4d1c891f9084bcf14001c8318882','16142e1bd99e7d6d51eed0831d8d1fe47c6fa305ad112d5f154a55eb25828675'],
  restore:['64739778d643054c8a8621dfae19f3d4e4bd0d47a9554062a2d5552735e1831c','0d78255041b92bfc58c8d09686944a0434991d19697d1c1cedcdfde765c1c31c'],
  walk:['d90760ecb082d8080c6df651d74377cbab3876922d17cdea0650a9d49952a880','4fe13a7e03a17e20c2011dfdde030b5ef0b71b86427d5d6f4771d3c9403f412c']
};

function timeline(v,p,ref){
  const m=p.mode,end=fixed[m],paid=end?Array.from({length:32},(_,i)=>end-(31-i)*per):[];
  const pick=j=>v.beats.filter(b=>b.input.fix===j).map(b=>b.step);
  eq(pick(0),lift);eq(pick(1),paid);
  const nearest=[],changes=[],trace=[];
  for(const [i,b] of v.beats.entries()){
    const {witness:w,step:k}=b,id=m+' world '+k;
    const after=k>=end,down=k>=alarm&&!after;
    const jobs=k>=3180?[['J1',k>=7005?116.75:-1]]:[];
    if(k>=alarm)jobs.push(['J11',after?end/hz:-1]);
    const progress=jobs.map(([c])=>[c,(c==='J1'?lift:paid).filter(n=>n<=k).length*dt]);
    eq([w.gap,b.jobs,b.progress,b.wet,b.outage],[1,jobs,progress,[],down],id);
    eq(w.cast.map(x=>x.id),['statue',lamp,ear],id);
    const listener=w.cast[2];
    eq([w.node,w.mode,w.at,w.heard,w.hide,w.dist],
      [listener.node,listener.mode,listener.at,listener.heard,listener.heardHide,listener.path],id);
    for(const [j,c] of w.cast.entries()){
      const {fromCover,...other}=ref.beats[i].actors[j];
      const actual=clean(c);
      for(const key of ['path','direct']){
        if(Object.is(actual[key],other[key]))continue;
        near(actual[key],other[key],2**-37,id+' '+c.id+' '+key);actual[key]=other[key];
      }
      for(const q of [0,1])near(actual.at[q],other.at[q],2**-37,id+' '+c.id+' '+q);
      eq({...actual,at:other.at},other,id+' '+c.id);
      if(k>=17670+p.wait&&c.awake&&(!nearest[j]||nearest[j][1]>c.direct))
        nearest[j]=[w.t,c.direct,c.mode,c.at];
    }
    if(k>through&&changes.at(-1)?.[1]!==listener.mode)changes.push([w.t,listener.mode]);
    trace.push(w.cast);
  }
  return {paid:[paid[0]??null,paid.at(-1)??null,paid.length],nearest:nearest.slice(1),changes,actors:hash(trace)};
}

function exit(v,p,ref){
  const offset=p.wait,read=k=>at(v,k+offset),m=p.mode;
  eq([at(v,through).hide.i,at(v,through).game.phase,at(v,17475).outage,at(v,17476).outage,
    at(v,17477).game.tablet,at(v,17537).game.tablet,at(v,17538).game.tablet],[6,'hidden',false,true,true,true,false]);
  for(const [i,mm] of [0,25,50,75,100,125,149,151].entries()){
    const a=read(17577+i),b=read(17604+i),used=mm===151;
    eq([a.controls.left.buttons[1],b.controls.left.buttons[1],a.hand,b.cur.code,b.cur.mode],
      [0,1,b.hand,'H7','out'],m+' hand '+mm);
    eq([a.cur.held,a.cur.d,a.pulses,a.intent.use,b.cur.held,b.cur.spent,b.intent.use,b.pulses],
      [false,0,3,false,true,used,used,3+Number(used)],m+' edge '+mm);
    near(b.cur.d,Math.min(.15,mm/1000),1e-7,m+' push '+mm);
  }
  eq(ref.summary.changes,[[4441,74,'entering'],[4516,75.25,'hidden'],[5851,97.5,'exiting'],
    [5896,98.25,'free'],[7291,121.5,'entering'],[7366,122.75,'hidden'],
    [17626+offset,293.75+offset/hz,'exiting'],[17671+offset,294.5+offset/hz,'free']]);
  eq(v.beats.filter(b=>b.step>through&&b.input.leave).map(b=>b.step),[17625+offset]);
  // Only the matched sneak visits split the input packet exactly at
  // the first free step. For the other three, check the adjacent packets
  // against the full-rate trace rather than inventing a browser sample.
  const free=17671+offset,seen=v.log.find(r=>r.game.steps>=free);
  eq([read(17603).cur.held,read(17612).cur.held,read(17624).game.phase,read(17627).game.phase,
    seen.game.phase,seen.game.x,seen.game.z,seen.game.torch],[false,false,'hidden','exiting','free',53.6,3.5,false]);
  if(p.pace==='sneak')eq([read(17626).game.phase,seen.game.steps],['exiting',free]);
  return {open:17584+offset,grip:17604+offset,request:17611+offset,free,firstDisplay:seen.game.steps};
}

// Use the exact 60 Hz body segments as well as the quarter-second room
// nodes. An endpoint on the right side of a wall is not proof of a door.
function crossing(v,p,ref,free){
  const path=[4,5,8,7,10,11],doors=['D5','D12','D14','D16','D21'],seen=[],room=[];
  for(const b of v.beats)if(b.step>=free-1){
    const i=nav.room[b.witness.guardNode];
    if(room.at(-1)?.[1]!==i)room.push([b.step,i]);
  }
  eq(room.map(r=>r[1]),path.slice(0,p.caught?4:6));
  let moving=0,length=0,max=0;
  for(let k=free+1;k<=ref.steps.length;k++){
    const a=ref.steps[k-2],b=ref.steps[k-1],d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    assert(d<=rules.player[p.pace]/hz+1e-10,'jump '+k);max=Math.max(max,d);
    if(d>0){length+=d;moving++;eq(b[4],p.pace,'movement '+k);}
    if(seen.length===doors.length)continue;
    const j=seen.length,key=doors[j],q=map.doors.find(x=>x.code===key);
    const n=q.wall==='h'?1:0,o=1-n,axis=[q.x,q.y];
    if(a[n]===b[n]||(a[n]-axis[n])*(b[n]-axis[n])>0)continue;
    const t=(axis[n]-a[n])/(b[n]-a[n]),x=a[o]+(b[o]-a[o])*t;
    if(Math.abs(x-axis[o])>=q.w/2)continue;
    eq([q.a,q.b].sort(),path.slice(j,j+2).map(i=>map.rooms[i].id).sort());
    seen.push([key,k,+x.toFixed(5),+(q.w/2-Math.abs(x-axis[o])).toFixed(5)]);
  }
  eq(seen.map(x=>x[0]),doors.slice(0,room.length-1));
  const reached=p.legs.filter(([,k])=>k<=p.last);
  for(const [,k,,[x,z]] of reached){
    const q=at(v,k).game;
    near(q.x,x,1e-5,'east '+k);near(q.z,z,1e-5,'south '+k);
  }
  eq(reached.length,({sprint:14,later:10})[p.mode]??22);
  return {room,seen,moving,length,max,reached:reached.length};
}

function recorder(v,p,ref){
  const m=p.mode,end=fixed[m],done=!!end,readings=[],L=p.labels;
  const states=new Map(ref.status.map(x=>[x.k,x]));
  for(const r of v.log.slice(2,p.rows.length)){
    const k=r.game.steps,id=m+' recorder '+k;
    const on=k>=5055&&k<5222||k>=17477&&k<17538||k>=L.readBack;
    eq([r.game.tablet,r.game.cam,!!r.tabletWords],[on,+(k>=L.nextCamera),on],id);
    if(k<alarm)continue;
    const q=states.get(k),j=r.alerts[1];
    eq([r.outage,j?.worked??null,j?.fixedAt??null,r.signal.code,r.signal.set,r.game.cam],
      [q.outage,q.progress,q.fixed,'J11',q.signal,q.cam],id);
    if(k>alarm){
      eq([r.alerts.length,j.code,j.brokeAt,j.room,j.secs,j.loud],[2,'J11',291.25,'office',8,false],id);
      assert(k>end?r.signal.set===green:red.includes(r.signal.set),id+' signal');
    }
  }
  if(p.caught){eq(ref.panel,[]);return null;}
  for(const a of ref.panel){
    const r=at(v,a.k),id=m+' hand '+a.k,x=r.recorder,b=x.parts[0];
    eq([x.real,x.drawn,x.broken,b.body,b.back,x.pressed,x.use],
      [true,false,a.outage,'recorder_restart@J11',true,a.pressed,a.use],id);
    near(b.fromRest??0,a.depth,1e-6,id+' depression');near(b.value,a.travel,1e-6,id+' travel');
    a.tip.forEach((v,i)=>near(r.grasp.tip[i],v,1e-6,id+' fingertip'));
    if(a.k>=L.backReach&&a.k<=L.backPressed){
      const tip=r.grasp.tip;
      near(button.face[2]-tip[2],p.depth,1e-6,id+' depth at rest plane');
      near(Math.hypot(tip[0]-button.face[0],tip[1]-button.face[1]),0,1e-6,id+' centre');
      const t=done?Math.max(0,Math.min(32,Math.floor((a.k-end-1)/per)+32))*dt:0;
      eq([a.progress,a.fixed],[t,t===8?end/hz:-1],id+' earned');
      readings.push([a.k,a.progress,a.signal,a.depth,a.pressed,a.travel]);
    }
  }
  const first=at(v,L.backReach),last=at(v,p.last);
  eq([first.recorder.use,first.recorder.pressed,first.game.focus,first.game.pace],
    [done,done?0:-1,{kind:'job',i:10},'still']);
  eq([last.recorder.use,last.recorder.pressed,last.alerts[1].worked,last.outage,last.game.cam],
    [false,-1,done?8:0,!done,1]);
  if(done){
    eq([at(v,end+1).signal.set,at(v,end+1).prompt,last.prompt],[green,null,null]);
    assert(readings.some(a=>a[5]<0));
  }else{
    assert(readings.every(a=>a[1]===0&&a[4]===-1&&a[5]===0));
    eq(last.prompt,'Hold the recorder button until the timer ends (8.0 s)');
  }
  return {stand:L.backAtJob,tip:first.grasp.tip,press:readings[0],fixed:end??null,last:readings.at(-1),
    trace:hash(readings),travel:Math.min(...readings.map(a=>a[5]))};
}

function display(v,p){
  const found=scanShutter(v,(_,k)=>k<7006?['J1','Breaker (Plant room)']:
    k>alarm&&!(k>fixed[p.mode])?['J11','Cameras (Security office)']:[]);
  const {times,cameras,faces}=found;
  const next=times.filter(k=>k>through);
  eq(times.slice(0,3),[5055,5116,5221]);
  eq(times.filter(k=>k<=through).length,3);
  if(fixed[p.mode]){
    eq(next[0],p.labels.readBack);assert(next.includes(p.labels.nextCamera));
    eq(cameras.slice(3),next.map(k=>k<p.labels.nextCamera?1:2));
    const j=times.indexOf(p.labels.nextCamera);
    assert.notEqual(v.cameras[j-1].hash,v.cameras[j].hash,'stale texture after camera change');
  }else eq(next,[]);
  if(!p.caught)eq(faces.at(-1).slice(2),[2,fixed[p.mode]?'picture':'card']);
  return found;
}

export async function replay(v,p,e,expected){
  if(p.mode==='probe')return approach(v,p,e,expected);
  const stats=observe(v,p,expected),ref=await play(e.api,p),s=ref.summary,m=p.mode;
  eq([p.seed,p.cover,p.next,p.hand,p.last,p.caught],[12,'H20','H7','left',contact[m]??(m==='walk'?20805:22403),!!contact[m]]);
  eq([s.steps,s.t,s.calls,s.tape,ref.frames.length],[p.last,v.log.at(-1).t,v.beats.length,hash(p.rows),p.rows.length-2]);
  eq([hash(p.rows.slice(0,434)),hash(ref.steps.slice(0,through)),hash(ref.beats.filter(b=>b.step<=through)),
    hash(ref.events.filter(x=>x.step<=through))],[prefix,
    'a62a9d49baf85463915ac28ab50027dee82ca0e1fac1ef203f2d7a844972b261',
    '77ac9fdf974acf41346a1fc70df968ed5d57e2a9fb4ae02bfd3092306a17b68b',
    'bdd1decc8bbcb0d6689ba7d9d41b57b574cf3ca11bfb3d08070183badb04abd6']);
  eq([s.body,s.rules],raw[m],m+' unsplit recording');
  const {clipped,errors,events,orders}=matchPlay(v,p,ref,awake);
  eq(orders,[[4440,74,19],[7290,121.5,6]]);
  const tail=events.filter(x=>x.step>through&&x.type!=='aware').map(x=>[x.step,x.type,x.who??x.job??null]);
  eq(tail,[[16200,'wake',ear],[alarm,'break','J11'],[17670+p.wait,'unhide',null],
    ...p.caught?[[hunt[m],'hunt',ear],[p.last-1,'caught',ear]]:fixed[m]?[[fixed[m],'fixed','J11']]:[]]);
  const action=exit(v,p,ref);
  return {...stats,callbacks:s.calls,through:s.t,body:s.body,sim:s.rules,actual:hash(v.beats),
    tail,clipped,errors,action,walk:crossing(v,p,ref,action.free),world:timeline(v,p,ref),
    press:recorder(v,p,ref),shutter:display(v,p)};
}

export function pairs(visits){
  const {sprint,later,restore,shallow}=visits;
  const list=Object.fromEntries(order.slice(1).map(m=>[m,managed(m)])),same=controls(list);
  const start=(v,k)=>v.log.findIndex(q=>q.game.steps===k)+1;
  const a=start(sprint,list.sprint.depart),b=start(later,list.later.depart);
  const pose=r=>[r.controls,r.game.x,r.game.z,r.game.yaw,r.game.pace,r.game.phase];
  for(let j=0;j<same.delayed;j++){
    const x=sprint.log[a+j],y=later.log[b+j];
    eq(pose(x),pose(y),'delayed path '+j);eq(y.game.steps-x.game.steps,10*hz);
  }
  const common=restore.beats.filter(q=>q.step<21741);
  eq(common,shallow.beats.slice(0,common.length));
  eq(restore.log.map(r=>[r.game.x,r.game.z,r.game.yaw,r.game.pace]),
    shallow.log.map(r=>[r.game.x,r.game.z,r.game.yaw,r.game.pace]));
  for(const m of order.slice(1)){
    const v=visits[m];
    eq(v.beats.slice(0,531),restore.beats.slice(0,531));
    eq(v.log.slice(0,434).map(pose),restore.log.slice(0,434).map(pose));
  }
  return {...same,sprintAlong:same.delayed,sharedTicks:common.length,
    pressure:[shallow,restore].map(v=>[v.mode,at(v,21741).grasp.tip,v.log.at(-1).alerts[1].worked])};
}
