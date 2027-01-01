// R773. Replay from the title to the real recorder fault, including
// the cupboard, keypad, door grip and every step across Sculpture court.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {XR} from '../../src/xr/numbers.js';
import {gloves} from './pintle-hands.mjs';
import {ownThings} from '../../src/game/own.js';
import {map,hz,per,rules,sha,hash} from './listener-walk.mjs';
import {visit} from './shoulder-route.mjs';
import {panel} from './pew-tablet.mjs';
import {keys} from './sally-input.mjs';
import {start,seed,second,record} from './reboot-input.mjs';

const eq=assert.deepStrictEqual,json=f=>JSON.parse(read(f));
// Register all three repair stations and all rooms on this route in
// one pass. Validate every GLB against the game's own manifest.
export async function load(){
  const hands=await gloves(),api=Object.assign({},...await Promise.all(['world/props','world/copies',
    'world/rooms','game/things','creatures/standins','xr/way','xr/hide','xr/fix','xr/hands'].map(p=>import('../../src/'+p+'.js'))));
  const {office,lobby,hall,corridor,workshop,armour,sculpture}=json('data/rooms.json');
  const rooms={office,lobby,hall,corridor,workshop,armour,sculpture};
  const items=Object.fromEntries(Object.entries(json('data/props.json'))
    .filter(([k,p])=>k==='torch'||p.place.some(v=>Object.hasOwn(rooms,v.room))));
  const base='https://fixture.invalid/',assets=[...Object.values(rooms),...Object.values(items)];
  const files=new Map(assets.map(p=>[base+p.file,p]));
  assert(files.delete(base+items.torch.file)); // Placement stays in the manifest; the lamp is built in memory.
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,old=proto.loadAsync;
  try{
    globalThis.fetch=async request=>{
      const p=files.get(request.url);assert(p,request.url);files.delete(request.url);
      const b=read('public/'+p.file);eq([b.length,sha(b)],[p.bytes,p.sha256]);return new Response(b);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    proto.loadAsync=async()=>new T.Texture();
    const room=await api.loadRooms(rooms,base,{plain:true,baked:false}),props=await api.loadProps(items,base);
    eq([files.size,props.standIns,room.ids.slice().sort()],[0,[],Object.keys(rooms).sort()]);
    const own=ownThings(rooms,room.ids,map,rules.stage.switchAt);
    eq([own.waiting,own.refused],[[],[]]);
    eq(own.by.get('J3').move.map(m=>m.name),['climate_reset@J3','climate_dial@J3']);
    eq(own.by.get('J6').move.map(m=>m.name),keys.map(k=>k+'@J6'));
    eq(own.by.get('J11').move.map(m=>m.name),['recorder_restart@J11']);
    const manifest=assets.map(p=>[p.file,p.sha256]);
    eq([manifest.length,hash(manifest)],[36,'30c2f53d1c4f34fee73d0c01e7690b048f6711338d39a9a6472a57d86628b9f8']);
    return {api,room,props,hands,own,lobby:true,assets:manifest};
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=old;}
}

const L='listener',S='statue',H=map.hides[10],J=map.jobs.find(o=>o.code==='J11');
const round=x=>+x.toFixed(6),near=(x,y)=>assert(Math.abs(x-y)<1e-7,x+' vs '+y);
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const before=[[1800,'wake',L],[1800,'break','J3'],[3090,'hunt',L],[3345,'hide','H21'],[3855,'giveup',L],
  [4815,'unhide',null],[8040,'fixed','J3'],[9345,'hunt',L],[9990,'hide','H10'],[10230,'giveup',L],
  [16200,'wake','lamp'],[17115,'break','J6'],[17325,'unhide',null],[20190,'hunt',L],[21015,'fixed','J6'],
  [21075,'giveup',L],[21810,'hunt',L],[21990,'hide','H11'],[22635,'giveup',L],[30600,'wake',S],[31935,'break','J11']];
const sprint=[[32970,'hunt',L],[33165,'caught',L]],delay=24*hz;
// Expected story and seconds credited are checks on output only. No
// access to a guard or an actor when constructing the input sequence.
const cases={
  short:[{exit:'short'},[],0],
  open:[{exit:'open'},[],0],
  run:[{},sprint,1],
  glance:[{look:60},sprint,1],
  turn:[{look:90},sprint,.5],
  walk:[{pace:'walk'},[[33540,'hunt',L],[33645,'caught',L]],0],
  stone:[{pace:'walk',delay:600},[[33600,'hunt',S],[34005,'caught',S]],0],
  chase:[{delay:600},[[33345,'hunt',L],[33405,'hunt',S],[33480,'caught',L]],0],
  sneak:[{pace:'sneak'},[[35730,'fixed','J11']],8],
  wait:[{delay},[[35025,'fixed','J11']],8],
  shallow:[{delay,press:'short'},[],0],
  early:[{delay,press:'early'},[],7.75],
  again:[{delay,press:'retry'},[[35085,'fixed','J11']],8]
};
export const routes=Object.keys(cases);
const alert=['No picture.','The camera server is down.'],todo='Cameras (Security office)',clear='Nothing broken right now.';
function checkPanel(q,m,dead,pages){
  const {b,tablet,session}=q,k=b.steps,w=tablet.words(),g=tablet.group;
  const active=tablet.tiles().filter(t=>t.shown).map(t=>t.number);
  if(!b.tablet){eq([w,active],[null,[]]);return;}
  const cam=k>=m.change?4:3,room=cam===3?'Armour hall':'Sculpture court',clock=session.clock;
  const [,screen,strip,warning,tiles]=g.children;
  const buf=o=>o.material.map.image.getContext('2d'),lines=o=>buf(o).lines.map(r=>r[0]);
  eq([g.visible,screen.visible,warning.visible,session.night.F.nocam],[true,!dead,dead,dead]);
  eq([w.camera,w.name,w.clock,w.noPicture],[cam,room,clock,dead?alert:null]);
  eq(w.lines,[clock+'    Camera '+cam+' of 9: '+room,dead?'Broken: '+todo:clear]);
  eq(w.sheet,dead?'Broken: The cameras drop out (Security office)':clear);
  eq(w.jobs,dead?[{code:'J11',words:todo,row:2}]:[]);
  eq(lines(strip),w.lines);if(dead)eq(lines(warning),alert);
  eq(lines(tiles).map(Number),[1,2,3,4,5,6,7,8,9]);eq(buf(tiles).tiles,[cam]);
  // The canvas highlights the requested number even without a picture.
  // A live-to-dead transition remembers the last feed. Lowering clears
  // that memory: reopening during the outage does not request any feed.
  eq(active,dead&&k>=m.up?[]:[cam]);
  const ink=hash([buf(strip).lines,dead?buf(warning).lines:null,buf(tiles).lines,buf(tiles).tiles]);
  if(pages.at(-1)?.at(-1)!==ink)pages.push([k,cam,clock,w.lines[1],dead,ink]);
}
function edge(q,p,log){
  const k=q.b.steps,m=p.marks,w=q.way.state(),g=w.cur;
  const paid=p.exit==='full'&&k===m.push;
  eq(w.pulses,5+Number(p.exit==='full'&&k>=m.push),'grip pulses '+k);
  if(![m.grip,m.short,m.still,m.push].includes(k))return;
  const d=k===m.grip?0:k===m.push&&p.exit!=='short'?.151:.149,held=p.exit!=='open';
  const x=p.hand==='left'?1.05:.75;
  eq([g.code,g.mode,g.kind,g.open,g.held,g.spent,g.need,q.row[p.hand].buttons[1]],
    ['H11','out','shut',true,held,paid,.15,+held]);
  eq(g.rest,[x,1.32,14.25]);near(g.way[2],1);
  near(q.b.hand[0],x);near(q.b.hand[2]-g.rest[2],d);near(g.d,held?Math.min(.15,d):0);
  eq([w.last.mode,w.last.code,w.last.step],[paid?'out':'in','H11',paid?k-1:21914]);
  log.push([k,round(d*1000),round(g.d*1000),held,paid,w.pulses]);
}
// The hand reads the preceding focus. The body then checks the current
// facing and submits the last intent of each quarter-second to the night.
// Compare all three, not just the colour of the sign or the button mesh.
function press(q,p,a){
  const {b,fix,things,session:s,source}=q,n=s.night,k=b.steps,m=p.marks;
  const f=fix.state(),h=f.pieces.J11,button=h.parts[0],job=n.jobs[2],tip=f.hand.tip;
  const touch=p.presses.find(o=>o.start<=k&&k<=o.end),mm=touch?.mm??(k===m.touch?5:-30);
  const dot=-((J.wx-b.x)*Math.sin(b.yaw)+(J.wy-b.z)*Math.cos(b.yaw))/Math.hypot(J.wx-b.x,J.wy-b.z);
  // A tick consumes the preceding body's intent; a newly counted
  // quarter shows on the following body frame, including the last one.
  if((k-1)%per===0&&a.working)a.paid+=per/hz;
  const dead=a.paid<J.secs,face=dot>=.2&&dead,held=mm>=1000*XR.fix.in&&a.focus&&dead;
  eq([job.code,job.prog,job.fixedAt,n.F.nocam,h.broken],['J11',a.paid,dead?-1:m.finish/hz,dead,dead],p.hand+' job '+k);
  eq([h.real,h.drawn,button.body,button.back,h.pressed,h.use,source.last.use],
    [true,false,'recorder_restart@J11',true,held?0:-1,held,held],'hand '+k);
  eq(b.focus?.o.code==='J11',face,'facing '+k);
  eq(b.prompt,face?'Hold the recorder button until the timer ends ('+(J.secs-a.paid).toFixed(1)+' s)':'','timer '+k);
  const signal=things.tellLight().tells.find(t=>t.code==='J11').set;
  if(dead)assert(['#ff2a1a','#400000'].includes(signal));else eq(signal,'#30d060');
  for(const side of ['left','right']){
    const pad=q.row[side];eq([pad.buttons.some(Boolean),pad.axes.slice(2).some(Boolean)],[false,false]);
  }
  eq(tip.map(round),[J.wx,1.25,round(J.wy-mm/1000)]);
  if(face&&k!==m.off){near(button.fromRest,mm/1000);near(button.side,0);}
  const at=q.pool.api.propBody(button.body).position;
  near(at.x,J.wx);near(at.y,1.25);near(at.z,36.18+button.value);
  a.tips.push([k,...tip.map(round)]);
  if(k%per===0&&held&&face)a.ticks.push(k);
  if(held)a.uses.push(k);
  if(face!==a.focus||[m.touch,m.touch+1,m.almost,m.lift,m.finish,m.off].includes(k)
    ||p.look===90&&k>=33148&&k<=33150||s.over){
    a.samples.push([k,mm,round(dot),face,held,a.paid,round(-1000*button.value),signal]);
  }
  a.focus=face;a.working=face&&held;
}

export async function trace(pool,hand,key,show){
  assert(Object.hasOwn(cases,key),key);
  const [params,after,paid]=cases[key],p=record(hand,params),m=p.marks,go=p.exit==='full';
  const caught=after.find(r=>r[1]==='caught'),fixed=after.find(r=>r[1]==='fixed');
  const end=caught?caught[0]+1:m.end,{tablet}=panel();
  const changes=[[3271,'entering'],[3346,'hidden'],[4771,'exiting'],[4816,'free'],[9916,'entering'],
    [9991,'hidden'],[17281,'exiting'],[17326,'free'],[21916,'entering'],[21991,'hidden']];
  if(go)changes.push([m.out,'exiting'],[m.free,'free']);
  const buttons={focus:true,working:false,paid:0,tips:[],uses:[],ticks:[],samples:[]};
  const pages=[],grip=[],checks=[],path=[],eyes=[],cast=[],passes=[],signals=[],reads=[];
  const doors=['D15','D20'].map(code=>map.doors.find(d=>d.code===code));
  const distance=H.ey-H.y;
  let prev,heading,steps=0,metres=0,last;
  function each(q){
    const {b,session:s}=q,n=s.night,k=b.steps;
    if(k>=31825&&k<start)checkPanel(q,m,k>31935,pages);
    if(k<start)return;
    const leg=p.legs.find(l=>l.start<=k&&k<=l.end);
    const phase=!go||k<m.out?'hidden':k<m.free?'exiting':'free';
    const raised=!!(m.up&&k>=m.up&&k<m.down);
    eq([b.phase,b.hidden,b.pace,b.torch,b.holding,b.cam,b.tablet],
      [phase,phase==='free'?-1:10,leg?p.pace:'still',false,-1,k>=m.change?3:2,raised],key+' '+k);
    if(k===start){
      eq([n.hideOpen[10],n.F.nocam,n.jobs[2].brokeAt,q.way.state().pulses],[1,true,532.25,5]);
      eq([m.push,m.out,m.free],[32149+p.delay,32161+p.delay,32206+p.delay]);
    }
    if(phase!=='free'){
      const u=phase==='hidden'?0:(k-m.out+1)/(m.free-m.out);
      near(b.x,H.x);near(b.z,H.y+u*distance);
    }
    const row=p.rows[q.at],rig=b.yaw-2*Math.atan2(row.head[4],row.head[6]);
    if(k>start)near(wrap(rig-heading),-row.right.axes[2]*XR.turn.smooth*Math.PI/(180*hz));
    if(phase==='free'){
      const d=Math.hypot(b.x-prev[0],b.z-prev[1]);
      near(d,leg?rules.player[p.pace]/hz:0);metres+=d;
      if(leg){
        const u=(k-leg.start+1)/(leg.end-leg.start+1);
        near(b.x,leg.x+u*(leg.u-leg.x));near(b.z,leg.z+u*(leg.v-leg.z));steps++;
        const door=doors[passes.length];
        if(door&&(door.wall==='h'?b.z>=door.y-1e-7:b.x>=door.x-1e-7)){
          assert(Math.abs(door.wall==='h'?b.x-door.x:b.z-door.y)<door.w/2);
          passes.push([door.code,k,round(b.x),round(b.z)]);
        }
      }
    }
    if(k===m.stop){near(b.x,25.3);near(b.z,37.45-44/hz);near(wrap(b.yaw),0);}
    if(raised)reads.push(k);
    checkPanel(q,m,!fixed||k<=fixed[0],pages);
    path.push([round(b.x),round(b.z),b.pace,phase]);eyes.push([b.yaw,b.pitch]);
    cast.push([0,1,2].map(i=>{const c=s.creature(i,0);return [round(c.x),round(c.z),c.mode];}));
    prev=[b.x,b.z];heading=rig;
  }
  function observe(q){
    const {b,session:s,things,fix}=q,k=b.steps,n=s.night;
    if([8041,21016,21915,21991,31936,start].includes(k)){
      if(k===21915)eq([q.way.state().last.code,q.way.state().last.step],['H11',21914]);
      if(k===21991)eq([b.phase,b.hidden],['hidden',10]);
      if(k>=31936)eq([b.phase,n.F.nocam,fix.state().pieces.J11.broken],['hidden',true,true]);
      for(const code of k>=21016?['J3','J6']:['J3'])
        eq(things.tellLight().tells.find(x=>x.code===code).set,'#30d060');
      checks.push(k);
    }
    if(k<start)return;
    edge(q,p,grip);
    if(k>=m.touch&&k<=m.off)press(q,p,buttons);
    if(k===m.camera3||k===m.camera4){
      const lamp=things.tellLight().tells.find(x=>x.code==='J11').set,w=tablet.words();
      eq([lamp==='#30d060',w.noPicture===null],[!!fixed,!!fixed]);
      signals.push([k,w.camera,w.clock,lamp,w.lines[1]]);
    }
    if(k===end){
      eq([!!s.over,tablet.group.visible,b.tablet],[!!caught,false,false]);
      eq(n.jobs.map(j=>[j.code,j.fixedAt,j.brokeAt]),[['J3',134,30],['J6',350.25,285.25],['J11',fixed?fixed[0]/hz:-1,532.25]]);
      eq([n.jobs[2].prog,n.F.nocam],[paid,!fixed]);
      last=[k,round(b.x),round(b.z),b.phase,q.way.state().pulses,paid,n.F.nocam];
    }
    show?.(q,p,key);
  }
  const r=await visit(pool,p,hand,observe,each,{seed,second,tablet});
  eq(checks,[8041,21016,21915,21991,31936,start]);eq(path.length,end-start+1);
  eq([r.seed,r.steps,r.grabs,r.throws,r.holding,r.changes],[seed,end,[],[],-1,changes]);
  const events=r.beats.flatMap(b=>b.told.filter(e=>e.type!=='aware').map(e=>[b.step,e.type,e.who??e.job??e.hide??null]));
  eq(events,[...before,...(go?[[m.free-1,'unhide',null]]:[]),...after]);
  if(caught){
    eq([r.result.reason,r.result.caughtBy,r.result.endT,r.result.jobsFixed,r.result.faultsAtEnd],
      ['caught',caught[2],caught[0]/hz,2,['J11']]);
    eq(r.beats.at(-1).sounds.slice(-2).map(e=>e.what),['scream','catch hit']);
  }else eq(r.result,null);
  eq(pages.slice(0,3).map(w=>w.slice(0,3)),[[31825,3,'4:25 AM'],[31921,3,'4:26 AM'],[31936,3,'4:26 AM']]);
  eq(reads.length,go&&!caught?m.down-m.up:0);
  eq(grip.length,4);eq(buttons.paid,paid);eq(buttons.ticks.length,paid*hz/per);
  const pulses=r.uses.filter(k=>k>start);
  eq(pulses,go?[m.push,...buttons.uses]:[]);
  if(go&&!caught){
    eq([steps,round(metres),passes.map(a=>a[0])],[2852/rules.player[p.pace],47.533333,['D15','D20']]);
    eq(signals.map(a=>a[1]),[3,4]);
    if(key==='wait'||key==='shallow')eq(signals.map(a=>a.slice(0,3)),[[35132,3,'4:52 AM'],[35193,4,'4:53 AM']]);
  }
  const uses=buttons.uses;
  return {hand,key,steps:end,frames:r.frames,passes,travel:steps,metres:round(metres),last,grip,
    uses:[uses.length,uses[0]??null,uses.at(-1)??null],samples:buttons.samples,ticks:buttons.ticks,
    signals,pages,reads:reads.length,events:events.slice(before.length),tips:hash(buttons.tips),
    prefix:p.prefix,input:p.commands,pad:r.inputs,path:hash(path),eyes:hash(eyes),cast:hash(cast),rules:r.rules,proof:hash(r)};
}

const match=(a,b,fields)=>{for(const f of fields)eq(a[f],b[f],a.key+' vs '+b.key+' '+f);};
export function pairs(set){
  eq(Object.keys(set),routes);
  const {short,open,run,glance,turn,wait,shallow,early,again}=set;
  match(short,open,['path','cast','rules','pages','eyes','last']);
  for(const a of [glance,turn]){
    match(run,a,['steps','passes','travel','metres','grip','events','path','cast','tips','pages']);
    assert.notEqual(run.eyes,a.eyes);
  }
  match(run,glance,['uses','ticks','last']);
  eq([run.uses,turn.uses,run.ticks,turn.ticks],[[61,33106,33166],[44,33106,33149],
    [33120,33135,33150,33165],[33120,33135]]);
  eq(turn.samples.filter(row=>row[0]>=33148&&row[0]<=33150).map(v=>v.slice(0,5)),
    [[33148,8,.203753,true,true],[33149,8,.198882,false,true],[33150,8,.195046,false,false]]);
  match(wait,shallow,['steps','grip','passes','travel','metres','path','eyes']);
  match(early,again,['grip','passes','travel','metres']);
  eq(early.ticks,wait.ticks.slice(0,-1));eq(again.ticks,[...early.ticks,35085]);
  eq([wait.uses,shallow.uses,early.uses,again.uses],
    [[480,34546,35025],[0,null,null],[465,34546,35010],[480,34546,35085]]);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [which='both',...want]=process.argv.slice(2),pool=await load(),out=[];
  const all=!want.length||want[0]==='all',selected=all?routes:want;
  for(const hand of which==='both'?['left','right']:[which]){
    const set={};
    for(const key of selected){
      const r=set[key]=await trace(pool,hand,key);
      console.log('Route',hand,key,JSON.stringify(r));out.push(r);
    }
    if(all)pairs(set);
  }
  if(which==='both')for(const [i,a] of out.slice(0,selected.length).entries()){
    const b=out[i+selected.length];
    match(a,b,Object.keys(a).filter(f=>!['hand','prefix','input','pad','proof'].includes(f)));
    assert.notEqual(a.pad,b.pad);
  }
  console.log('Routes',out.length,hash(out),'assets',hash(pool.assets));
}
