// R720. Rehearsal only. Continue the long visit with an inside push
// and a stick route to the case. Do not use a save, skip the night,
// force a grip, modify the world or issue a repair on the player's behalf.
// node tools/lib/catchplate-exit.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {XR} from '../../src/xr/numbers.js';
import {shift} from './tree-xr-device.mjs';
import {append} from './crossing-route.mjs';
import {door} from './bolt-route.mjs';
import {playCover} from './earpiece-replay.mjs';
import {schedule} from './catchplate-live.mjs';

const eq=assert.deepStrictEqual,near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' vs '+b);
const [staff,antiq]=['D4','D12'].map(c=>map.doors.find(x=>x.code===c));
const caseJob=map.jobs.find(x=>x.code==='J7');
const g=XR.way.inside,offset=shift('left');
// This night has already turned through -2π at the handle. The exit
// keeps the unwrapped heading: south is another half turn to the right.
const south=-3*Math.PI;
const edge=d=>[-g.aside,rules.hand.eye-g.under,-g.far-d].map((v,i)=>v-offset[i]);
const mix=(a,b,u)=>a.map((v,j)=>v+(b[j]-v)*u);
export const first=764,after=32252;
const start='db2a6e686f1c79d7c1c8fc4dbb05e44c1f98929719c0eef2c49f1fde4f7716a2';
const body='8a8fa731240ccd7a8874c2d3fffd77e81ecb9bafd762fd6259b1adda3fd1fff1';
const clock='0dc2e830cc56e6631c7675074afee0ce253a46b0d1188c550e9b765ef659c001';
eq([hz,per,door.code,g.push,caseJob.x,caseJob.y,XR.turn.smooth],[60,15,'H6',.15,58.5,23.2,90]);

// In the stationary control the patrol has passed west of both doors by
// 582.5 s. Only add neutral packets; subsequent inputs must stay identical.
export const linger=45*hz;
export function depart(mode='push',delay=0){
  assert(['push','miss','open'].includes(mode)&&[0,linger].includes(delay));
  const p=schedule('pull'),{send,now,rest,finish}=append(p);
  eq([p.rows.length,p.commands,hash(p.rows),now(),p.last,p.seed],[first,start,start,after,after,7]);
  if(delay)send(delay,'lingerH6');
  const pitch=-30,grab=mode!=='open',end=g.push+(mode==='miss'?-.001:.001);
  for(let j=1;j<=5;j++)send(4,j===5?'insideBar':'',{pos:mix(rest,edge(0),j/5),pitch:pitch*j/5});
  send(1,'gripBar',{pos:edge(0),pitch,grab});
  for(const [i,d] of [.05,.1,g.push-.001,end].entries())
    send(1,'pushBar'+(i+1),{pos:edge(d),pitch,grab});
  const leaving=1+Math.ceil(now()/per)*per;
  send(1,'letBarGo',{pos:edge(end),pitch});
  send(leaving-now(),'beginExit',{pos:edge(end),pitch});
  for(let j=1;j<=5;j++)send(4,j===5?'barDown':'',{pos:mix(edge(end),rest,j/5),pitch:pitch*(1-j/5)});
  const free=leaving+per*(Math.ceil(rules.player.hideExit/rules.dt)-1);
  send(free-now()-1,'lastInside');send(1,'firstOutside');send(1,'turnBack');
  send(hz-1,'clearOfBar');
  // Do not count the legs of the earlier walk to the phone as a trip to J7.
  return {...finish({exit:mode,endPush:end,delay,legs:[]}),mode,last:now()};
}

// Face south after H6. Ticks of 1/60 m make the intended path explicit.
// Stop before changing speed; use half stick for a sub-stride remainder.
export function aisle(pace='run',delay=0){
  assert(['run','walk','sneak'].includes(pace));
  const p=depart('push',delay),{send,now,finish}=append(p);
  const pos=[door.ex,door.ey].map(x=>Math.round(x*hz)),legs=[];
  let running=false;
  function move(i,goal,waypoint,speed=pace,last=false){
    const label='J7-'+waypoint;
    const gap=Math.round(goal*hz)-pos[i],sign=Math.sign(gap),stride=rules.player[speed];
    const n=(last?Math.floor:Math.round)(Math.abs(gap)/stride);
    if(!n)return;
    const axis=-sign*(speed==='sneak'?.5:1),axes=i?[0,axis]:[axis,0];
    const click=speed==='run'&&!running;
    legs.push({from:now()+1,to:now()+n,i,sign,speed,label});
    if(click)send(1,n===1?label:'',{axes,click});
    if(n>+click)send(n-Number(click),label,{axes});
    running=speed==='run';pos[i]+=n*stride*sign;
  }
  // Use the same side of the table and colossal head as the window run.
  for(const [i,x,label] of [[1,7.1,'pastTable'],[0,staff.x,'staffArch'],[1,11.4,'corridor'],
    [0,antiq.x,'antiqArch'],[1,18,'northAisle'],[0,49.4,'westAisle'],[1,23.6,'aroundHead'],
    [0,51.4,'southAisle'],[1,caseJob.y,'towardCase'],[0,caseJob.x,'alongCase']])
    move(i,x,label,pace,label==='alongCase');
  send(1,'J7-brakeAtCase');running=false;
  move(0,caseJob.x,'trimAcross','sneak');move(1,caseJob.y,'trimAlong','sneak');
  eq(pos,[caseJob.x*hz,caseJob.y*hz]);
  send(hz,'J7-lookEast',{stick:-1});send(per,'J7-inspectCase');
  return {...finish({legs,pace}),last:now(),mode:delay?'wait-'+pace:pace};
}

export function inspect({plan:p,steps,events,beats,frames,summary:s}){
  const {labels:l,mode,opts:{legs,exit,delay}}=p,take=exit==='push';
  eq([hash(p.rows.slice(0,first)),hash(steps.slice(0,after)),hash(beats.filter(b=>b.step<after))],
    [start,body,clock],mode+' through the case alert');
  eq([s.tape,s.steps,s.calls],[hash(p.rows),steps.length,beats.length]);
  eq([s.body,s.rules],[hash(steps),hash(beats)]);
  if(delay){
    eq(l.lingerH6,after+delay);
    const last=beats.filter(b=>b.step<l.lingerH6).at(-1);
    const c=last.actors[1];
    eq([last.t,last.hidden,c.mode,c.sees,c.knows],[582.5,5,'patrol',false,-1]);
    assert(c.at[0]<staff.x&&c.at[0]<antiq.x);
    const early=aisle(p.opts.pace);
    eq(p.rows.slice(first+delay/hz),early.rows.slice(first));
    const stop=p.rows[first-1];
    for(const hold of p.rows.slice(first,first+delay/hz))eq(hold,{...stop,n:hz});
  }
  const hand=frames.filter(f=>f.k>=l.insideBar&&f.k<=l.letBarGo);
  const edgeAt=l.pushBar4,release=l.letBarGo;
  eq([hand.length,hand.at(-1).k],[7,edgeAt+1]);
  const held=[];
  for(const [i,f] of hand.entries()){
    const c=f.cur,grip=exit!=='open'&&i>=1&&i<=5,spent=take&&i===5;
    eq([f.k,c.code,c.mode,f.phase,c.held,c.spent,f.pulses],
      [l.insideBar+i,'H6','out','hidden',grip,spent,3+Number(take&&i>=5)],mode+' grip '+i);
    const d=grip?[0,0,.05,.1,.149,take?.15:.149][i]:0;
    near(c.d,i===6?Math.max(0,hand[5].cur.d-g.push/(hz*XR.way.back)):d);
    held.push([f.k,+c.d.toFixed(6),c.held,c.spent]);
  }
  eq(s.uses.filter(([k])=>k>after),take?[[edgeAt,'hidden']]:[]);
  eq(beats.filter(b=>b.step>=after&&b.input.leave).map(b=>b.step),take?[l.beginExit-1]:[]);
  for(let k=after+1;k<=Math.min(s.steps,l.clearOfBar);k++){
    const b=steps[k-1],phase=!take||k<l.beginExit?'hidden':k<l.firstOutside?'exiting':'free';
    eq([b[4],b[5],b[7],b[8],b[9]],['still',phase,false,false,k===edgeAt&&take],mode+' exit '+k);
    if(k>=release)assert(!b[9]);
  }
  const turns=s.changes.filter(([k])=>k>after),tail=frames.at(-1);
  eq(turns.map(q=>[q[0],q[2]]),take?[[l.beginExit,'exiting'],[l.firstOutside,'free']]:[]);
  const clear=frames.find(f=>f.k===l.clearOfBar);
  if(take){near(clear.x,door.ex);near(clear.z,door.ey);near(clear.yaw,south);}
  else eq([clear.phase,clear.pulses,clear.tablet],['hidden',3,false]);
  const crossings=[];let moving=0,metres=0;
  for(let k=l.clearOfBar+1;k<=steps.length;k++){
    const a=steps[k-2],b=steps[k-1],leg=legs.find(q=>k>=q.from&&k<=q.to);
    eq(b.slice(4,9),[leg?.speed??'still','free',-1,false,false],mode+' at '+k);
    const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(!leg){near(d,0);continue;}
    const {speed,i,sign}=leg,stride=rules.player[speed]/hz;
    near(d,stride);near(b[i]-a[i],sign*stride);near(b[2],south);
    moving++;metres+=d;
    for(const x of [staff,antiq])if(a[1]<x.y&&b[1]>=x.y){
      assert(Math.abs(b[0]-x.x)<.04);crossings.push([x.code,k]);
    }
  }
  if(paceReached()){
    eq(crossings.map(([x])=>x),['D4','D12']);
    near(tail.x,caseJob.x);near(tail.z,caseJob.y);near(Math.sin(tail.yaw),-1);
    eq(tail.focus,'J7');
  }
  function paceReached(){return !!legs.length&&s.steps===p.last&&!s.result;}
  const end=[s.steps,s.t,tail.phase,tail.focus??null,s.result?.caughtBy??null];
  const news=events.filter(e=>e.step>=after).map(e=>[e.step,e.t,e.type,e.hide??e.who??e.what??null]);
  return {mode,delay:delay/hz,packets:p.rows.length,controls:p.commands,body:s.body,rules:s.rules,held,turns,news,
    moving,metres:+metres.toFixed(4),crossings,end};
}

export function variations(){
  const [p,b,c]=['push','miss','open'].map(m=>depart(m));
  const differences=[];
  for(const t of [b,c]){
    eq(p.timeline,t.timeline);
    const list=[];
    for(const [i,r] of t.rows.entries()){
      if(hash(r)===hash(p.rows[i]))continue;
      const q=structuredClone(r);list.push(t.timeline[i].k);
      if(t===b)q.left.pos=p.rows[i].left.pos;
      else q.left.buttons[1]=p.rows[i].left.buttons[1];
      eq(q,p.rows[i]);
    }
    eq(list[0],t===b?p.labels.pushBar4:p.labels.gripBar);differences.push(list);
  }
  return {plans:[p,b,c],differences};
}
export async function probe(verbose=false){
  const {api}=await engine(),{plans,differences}=variations(),out=[];
  for(const p of [...plans,aisle('run'),aisle('sneak'),aisle('run',linger),aisle('sneak',linger)]){
    const q=inspect(await playCover(api,p));out.push(q);
    if(verbose)console.log('Next',JSON.stringify(q));
  }
  // The continuous night is still in progress at the case. Focus is
  // not a repair, and two door crossings alone do not mean an escape.
  eq(out.map(q=>[q.mode,q.metres,q.crossings.map(([id])=>id),...q.end.slice(1)]),[
    ['push',0,[],539.75,'free','H6',null],
    ['miss',0,[],539.75,'hidden',null,null],
    ['open',0,[],539.75,'hidden',null,null],
    ['run',4,[],540.75,'free',null,'lamp'],
    ['sneak',1.75,[],541.5,'free',null,'lamp'],
    ['wait-run',25,['D4','D12'],591,'free',null,'listener'],
    ['wait-sneak',42.45,['D4','D12'],628.25,'free','J7',null]
  ]);
  return {differences,out};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const result=await probe(true);
  console.log('Controller only',hash(result),JSON.stringify(result.differences));
}
