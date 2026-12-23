// R611. A continuation from the real stopping point of the third repair.
// No renderer. Check the walk/run to H11, left-hand pull and dawn separately.
// node tools/lib/trolley-sentry.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {hz,per,dt,map,hash,rules} from './listener-walk.mjs';
import {shift} from './tree-xr-device.mjs';
import {walked,keyed,stand} from './trolley-keys.mjs';
import {play,plans} from './trolley-keys-check.mjs';
const eq=assert.deepStrictEqual,J=JSON.stringify,f=x=>Math.fround(x)||0,rad=Math.PI/180;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const H=map.hides.find(q=>q.code==='H11'),W=XR.way;
const {grip}=JSON.parse(read('data/rooms/armour.json')).own_things.find(o=>o.code===H.code);
export const from=32555,tape='392a19dffa86a2abf63e74ee5adcd1a7bfeedc3bf3ac43e868262a44124c1f60';
const end=rules.night*hz-per+1;
eq([H.x,H.y,H.ex,H.ey,H.kind,W.pull,W.aside,grip],[.9,13.9,.9,15.05,'shut',.2,.18,[.9,1.05,14.5]]);
eq([hz,per,dt,XR.turn.smooth,XR.turn.mode,end],[60,15,.25,90,'smooth',43186]);
export async function reset(){return keyed(await walked());}

// Use the same detour and handle as the seed 19 visit in sentry-xr-route.
// The turn, forward distance and wrist position instead start at the R610 pose.
export function leave(base,{pace='walk',straight=false,grab=true,stay=false}={}){
  const rest=base.rows.at(-1),rows=[...base.rows],timeline=[...base.timeline],labels={...base.labels};
  eq([base.commands,hash(base.rows),rows.length,timeline.at(-1).k,rest.left.rot,base.next],
    [tape,tape,1127,from,[0,0,0,1],'H7']);
  const off=shift('left'),hand=rest.left.pos.map((x,i)=>x+off[i]);
  const speed=rules.player[pace],size=pace==='sneak'?.6:1;
  assert(['run','walk','sneak'].includes(pace));
  let k=from,click=pace==='run';
  function send(n,label,{at,hold,tilt=0,axes=[0,0],turn=0,run}={}){
    assert(n>0&&Number.isSafeInteger(n)&&(!label||!Object.hasOwn(labels,label)));
    do{
      const a=structuredClone(rest);a.n=Math.min(hz,n);
      a.left.axes.splice(2,2,...axes.map(f));a.right.axes[2]=f(turn);
      a.left.buttons[1]=+(grab&&!!hold);a.left.buttons[3]=+!!run;
      if(at)a.left.pos=at.map((x,i)=>f(x-off[i]));
      if(tilt)a.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(tilt*rad,0,0,'YXZ')).toArray().map(f));
      k+=a.n;n-=a.n;timeline.push({i:rows.length,k,label:n?'':label});rows.push(a);
    }while(n);
    if(label)labels[label]=k;
  }
  if(!stay){
    const ticks=(stand[2]%(Math.PI*2))/(XR.turn.smooth*rad/hz),whole=Math.floor(ticks);
    const part=f(ticks-whole);assert(part>XR.stick.dead);
    send(whole,'boxTurn',{turn:1});send(1,'boxNorth',{turn:part});
    const move=(n,x,y,name)=>{
      const axes=[x*size,y*size];
      if(click){send(1,'boxClick',{axes,run:true});click=false;n--;}
      send(n,name,{axes});
    };
    const ahead=Math.round((stand[1]-H.ey)*hz/speed);
    if(!straight)move(72/speed,1,0,'boxEast');
    move(ahead,0,-1,'boxLane');
    if(!straight)move(72/speed,-1,0,'boxWest');
    send(5,'boxStop',{tilt:-12});send(8,'boxDoor',{tilt:-25});
    const here=[stand[0],stand[1]-speed*ahead/hz],radius=2*W.aside;
    const along=d=>[grip[0]-here[0]+radius-Math.sqrt(radius**2-d**2),grip[1],grip[2]+d-here[1]];
    const up=along(0);
    for(let j=1;j<=6;j++)send(3,j===6?'boxReach':'',{at:mix(hand,up,j/6),tilt:-25-20*j/6});
    const pull=(n,d,name,hold=true)=>send(n,name,{at:along(d),hold,tilt:-45});
    pull(1,0,'boxGrip');pull(6,.05,'boxQuarter');pull(6,.10,'boxHalf');pull(6,.15,'boxSwing');
    pull(4,.199,'boxShort');pull(per-k%per+3,.199,'boxHold');
    pull(1,.201,'boxFull');pull(2,.201,'boxSpent');pull(1,.201,'boxRelease',false);
    for(let j=1;j<=6;j++)send(5,j===6?'boxRest':'',{at:mix(along(.201),hand,j/6),tilt:-45*(1-j/6)});
    send(60,'boxSlit');
  }
  send(end-1-k,'beforeDawn');send(1,'boxDawn');
  eq([k,hash(rows.slice(0,1127))],[end,tape]);
  return {...base,pace,grab,straight,stay,rows,timeline,labels,commands:hash(rows),base:tape,opts:{...base.opts,until:k}};
}

export async function visit(api,p){
  // R606's 'next' is ONLY the expected hide in its assertion. Change
  // the expectation on a private copy at the predetermined end of the
  // keypad input. No access to controller rows from the observer.
  let box=false,closed;const clocks=[];
  const expect={...p,get next(){return box?'H11':'H7';}};
  const x=await play({...api,makeWay(o){
    const w=api.makeWay(o);
    return {...w,frame(a){
      const v=w.frame(a);
      const s=o.game.session;
      eq([s.seed,s.brain],[20,null]);
      if(o.game.body.state.steps>=end-1){
        clocks.push([s.clock,s.over]);
      }
      if(o.game.body.state.steps===from){
        const {hideOpen}=o.game.session.night;
        closed=o.game.body.hides.filter(h=>!hideOpen[h.i]).map(h=>h.code);
        box=true;
      }
      return v;
    }};
  }},expect);
  eq(hash(p.rows),p.commands);
  return {...x,plan:p,closed,clocks};
}

const modes={walk:{},run:{pace:'run'},sneak:{pace:'sneak'},open:{grab:false},direct:{straight:true},still:{stay:true}};
const coverTimes={walk:551.5,run:548.75,sneak:557},round=n=>Math.round(1000*n)/1000;
const prefix=(x,b,mode)=>{
  for(const k of ['steps','beats','events','frames','roots','panel','uses'])
    eq(x[k].slice(0,b[k].length),b[k],mode+' R610 '+k);
};
// Apply the stationary ending unchanged to both failed key attempts.
// A catch interrupts it, rather than bypassing time to reach dawn.
export function endings(alts){
  const out=Object.fromEntries(Object.entries(modes).map(([k,o])=>[k,leave(alts.press,o)]));
  for(const name of ['wrong','shallow']){
    const start=alts[name],p=out.still,rows=start.rows.concat(p.rows.slice(start.rows.length));
    eq(start.timeline,alts.press.timeline);
    out[name]={...p,rows,base:start.commands,commands:hash(rows)};
  }
  eq(out.open.timeline,out.walk.timeline);
  const changes=[];
  for(const [i,q] of out.walk.rows.entries()){
    if(i<1127)eq(q,out.open.rows[i]);
    else{
      const r=structuredClone(q);
      if(r.left.buttons[1])changes.push(i);
      r.left.buttons[1]=0;eq(r,out.open.rows[i]);
    }
  }
  // Eight held samples. The ninth, release, is open on both tapes.
  eq(changes.map(i=>out.walk.timeline[i].label),
    ['boxGrip','boxQuarter','boxHalf','boxSwing','boxShort','boxHold','boxFull','boxSpent']);
  return out;
}
function report(name,x,b){
  const {plan:p,summary:s,closed}=x,{result:m}=s;
  prefix(x,b,name);
  eq([p.base,hash(p.rows.slice(0,1127))],[b.summary.tape,b.summary.tape]);
  eq(closed,['H2','H3','H5','H12','H14','H18','H19']);
  const L=p.labels,hide=Object.hasOwn(coverTimes,name),tail=x.beats.slice(b.beats.length);
  const paid=!['shallow','wrong'].includes(name);
  const get=k=>x.frames.find(q=>q.k===L[k]);
  const orders=tail.filter(q=>q.input.hide>=0).map(q=>[q.step,q.input.hide]);
  const uses=s.uses.filter(q=>q[0]>from),changes=s.changes.filter(q=>q[0]>from);
  const log=x.events.filter(e=>e.step>from),first=get('boxReach'),hold=get('boxHold'),full=get('boxFull');
  const fixed=x.events.filter(e=>e.type==='fixed').map(q=>[q.job,q.t]);
  eq(fixed,[['J1',116.5],['J11',410.5],['J6',540]].slice(0,paid?3:2));
  eq(x.uses,b.uses,'no extra repair input');
  for(const step of tail)eq([step.input.flash,step.input.tablet,step.input.fix],[false,false,-1]);
  if(hide){
    const t=coverTimes[name],k=t*hz;
    eq([first.cur.code,first.cur.open,first.cur.held,hold.cur.held,hold.cur.spent,full.cur.spent],
      ['H11',true,false,true,false,true]);
    eq([round(hold.cur.d),round(full.cur.d)],[.199,W.pull]);
    eq(uses,[[L.boxFull,'free']]);
    eq(orders,[[k-5*per,10]]);
    eq(changes,[[k-5*per+1,t-5*dt,'entering'],[k+1,t,'hidden']]);
    eq(log.filter(e=>e.type==='hide'),[{step:k,t,type:'hide',hide:'H11',forced:true}]);
    eq([get('boxSlit').phase,get('boxSlit').cur.mode],['hidden','out']);
    for(const step of x.steps.slice(k))eq([step[5],step[6]],['hidden',10]);
  }else{
    eq([orders,changes,uses],[[],[],[]]);
    if(name==='open')eq([first.cur.code,full.cur.held,full.cur.spent,full.cur.d],['H11',false,false,0]);
    if(name==='direct')eq([round(first.z),first.cur??null,first.prompt],[21.64,null,'']);
  }
  const chain=tail.flatMap(b=>b.sounds.filter(r=>r.what==='dawn').map(r=>[b.t,r.chain]));
  const last=x.frames.at(-1),chase=log.filter(e=>['hunt','caught'].includes(e.type)).map(e=>[e.type,e.who,e.t]);
  eq([last.phase,m.hides,m.win,m.jobsFixed],[hide?'hidden':'free',hide?3:2,paid,paid?3:2]);
  if(paid){
    eq([s.t,s.steps,s.calls,x.frames.length,last.i],[rules.night-dt,end,rules.night/dt,p.rows.length-2,p.rows.length-1]);
    eq([x.clocks,m.caughtBy,m.reason,m.faultsAtEnd,chain,chase],
       [[['5:59 AM',false],['6:00 AM',true]],null,'dawn',[],[[rules.night-dt,true]],[]]);
  }else{
    eq([s.t,s.steps,s.calls,x.frames.length,last.i],[635.5,38131,2543,1218,1219]);
    eq([x.clocks,m.caughtBy,m.catchWhile,m.reason,m.faultsAtEnd,chain,chase],
       [[], 'lamp','idle','caught',['J6'],[],[['hunt','lamp',634.5],['caught','lamp',635.5]]]);
    assert(last.i<p.rows.length-1);
  }
  const near=Object.fromEntries(['statue','lamp','listener'].map(id=>{
    const a=tail.map(q=>[q.t,q.actors.find(v=>v.id===id).direct]);
    const [t,d]=a.reduce((u,v)=>u[1]<v[1]?u:v);return [id,[t,round(d)]];
  }));
  return {name,tape:p.commands,rows:p.rows.length,base:p.base,steps:s.steps,rules:s.rules,body:s.body,closed,
    fixed,approach:first?[round(first.x),round(first.z),first.cur?.code??null]:null,
    shift:L.boxNorth?round(get('boxNorth').yaw):null,uses,orders,changes,near,
    received:last.i+1,t:s.t,clocks:x.clocks,win:m.win,reason:m.reason,chain,chase,hides:m.hides,faults:m.faultsAtEnd,
    endpoint:x.steps.at(-1).slice(0,2).map(round)};
}
export async function check(){
  const {api}=await engine(),alts=plans(await walked()),attempts=endings(alts),results=[];
  for(const base of [alts.press,alts.wrong,alts.shallow]){
    const b=await play(api,base);
    for(const [name,p] of Object.entries(attempts))if(p.base===base.commands)
      results.push(report(name,await visit(api,p),b));
  }
  eq(results.map(r=>r.name),Object.keys(attempts));
  const [wrong,shallow]=results.slice(-2);
  eq([wrong.rules,wrong.body,wrong.chase],[shallow.rules,shallow.body,shallow.chase]);
  assert(wrong.tape!==shallow.tape);
  return results;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const results=await check();
  for(const r of results)console.log('Sentry result',J(r));
  console.log('Dawn proof',hash(results));
}
