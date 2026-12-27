// R760. H3 to J6 on the same night, from title, with both active
// hands. Input first, game second. No seek, stand, ghost or forced AI.
// node tools/lib/sally-route.mjs both all
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,rules,hash,hz,per,sim,world} from './listener-walk.mjs';
import {jobsAt} from './pew-input.mjs';
import {panel} from './pew-tablet.mjs';
import {museum} from './strips-route.mjs';
import {visit} from './shoulder-route.mjs';
import {stops} from './ward-input.mjs';
import {out,keys,faces,start,alarm} from './sally-input.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
const range=(k,n)=>Array.from({length:n},(_,i)=>k+i);
const quiet={pace:'sneak'},early={wait:555},late={wait:570};
// Controls, new hunt step, catch step and creature OR final repair.
const cases={
  rush:[{},31620,31665,'listener'],
  walk:[{pace:'walk'},31620,31710,'listener'],
  search:[{when:'search'},null,23595,'listener'],
  linger:[{when:'patrol'},24120,24225,'listener'],
  slip:[{when:'search',...quiet},24330,24330,'listener'],
  cross:[{when:'patrol',...quiet},26370,26460,'statue'],
  sneak:[quiet,null,null,null,34785],
  short:[{...quiet,push:'short'}],
  open:[{...quiet,push:'open'}],
  shallow:[{...quiet,shallow:true}],
  omit:[{...quiet,read:false},null,null,null,34785],
  early:[early,32295,32580,'listener'],
  behind:[{...early,look:true},32295,32580,'listener'],
  late:[late,null,null,null,33420],
  reverse:[{...late,look:true},null,null,null,33420],
  halt:[{...late,shallow:true}],
  ten:[{wait:600},null,null,null,33450]
};
export const routes=Object.keys(cases);
export const inputs=(hand,key)=>out(hand,cases[key][0]);
export async function load(){
  const pool=await museum({storage:true,armour:true});
  eq([pool.assets.length,hash(pool.assets)],[30,'70de772d2cc3df146b61e61d932f66fc891ea25db3625b97ade47304d9d04996']);
  return pool;
}

// Distance *before* the Listener moves. The normal public result of a
// rules tick is after it moved. Rebuild the two partial links from
// independent copies of the preceding Listener and the new player.
function links(c){
  const a=c.node;
  if(c.hop!==undefined)return c.hop?[[a,c.hop[2]],[c.hop[0],c.hop[1]-c.hop[2]]]:[[a,0]];
  if(c.tgt===undefined||c.tgt===a||c.budget<=0)return [[a,0]];
  const b=sim.nextHop(a,c.tgt),{IP,IX,WT}=world;
  for(let i=IP[a];i<IP[a+1];i++)if(IX[i]===b){
    const n=Math.min(c.budget,WT[i]);return [[a,n],[b,WT[i]-n]];
  }
  assert.fail('not a link');
}
export function distance(c,p){
  const straight=Math.hypot(c.px-p.px,c.py-p.py),a=links(c),b=links(p);
  if(a.length===2&&b.length===2&&a.every(([i])=>b.some(([j])=>j===i)))return straight;
  return Math.max(straight,Math.min(...a.flatMap(([i,u])=>b.map(([j,v])=>u+v+sim.dist(i,j)))));
}

export function board(p,record,finish){
  const {pages,reads,visible}=record,m=p.marks,shown=p.read&&p.when==='alarm';
  const result=shown&&finish>=m.resultDown,normal=p.push==='full',clear='Nothing broken right now.';
  const wanted=shown?[[31315,8],[31321,8],[31376,9],[31391,1],[31406,2],[31421,3],[31441,3]]:[];
  if(result){
    wanted.push([m.resultUp,3]);
    // The minute can roll over while reading the repaired panel.
    const minute=hz*rules.night/(6*60);
    assert(Number.isInteger(minute));
    for(let k=m.resultUp+1;k<m.resultDown;k++)if((k-1)%minute===0)wanted.push([k,3]);
  }
  eq(pages.slice(10).map(([k,,c])=>[k,c]),wanted);
  const spans=shown?[[m.coverUp,181],...(result?[[m.resultUp,61]]:[])]:[];
  eq(visible.slice(216),spans.flatMap(([k,n])=>range(k,n+16)));
  eq(reads.slice(200).map(v=>v[0]),spans.flatMap(([k,n])=>range(k,n)));
  for(const [k,phase,index,cam,clock,lines,sheet] of reads.slice(200)){
    const page=pages.findLast(x=>x[0]<=k),done=normal&&!p.shallow&&k>=m.resultUp;
    const broken=k>alarm&&!done,inside=k<m.resultUp||!normal;
    const label='Motion sensor (Armour hall)';
    eq([phase,index,cam],[inside?'hidden':'free',inside?2:-1,page[2]]);
    eq(clock,'4:'+Math.floor((k-1)/120-240)+' AM');
    eq(lines,[clock+'    Camera '+cam+' of 9: '+map.cams[cam-1].name,broken?'Broken: '+label:clear]);
    eq(lines,page[3]);eq(page[5],broken?[{code:'J6',words:label,row:2}]:[]);
    eq(sheet,broken?'Broken: The motion sensor keeps tripping (Armour hall)':clear);
  }
  return {read:reads.length-200,visible:visible.length-216,pages:wanted,
    last:result?pages.at(-1)[3]:null,ink:hash(pages),log:hash(record)};
}

function door({b,way,row},p,hold){
  const k=b.steps,m=p.marks;
  if(![m.edge,m.press,m.under,m.push,m.release].includes(k))return;
  const w=way.state(),g=w.cur,s=p.hand==='left'?-1:1;
  const down=p.push!=='open'&&k>=m.press&&k<m.release,spent=p.push==='full'&&k>=m.push;
  const d=k<m.under?0:k===m.push&&p.push!=='short'?.151:.149;
  eq([g.code,g.mode,g.held,g.spent,w.pulses,row[p.hand].buttons[1]],['H3','out',down,spent&&down,5+Number(spent),+down]);
  eq(g.rest.map(round),[13.05,1.32,7.6+s*.15].map(round));
  near(b.hand[0],13.05+d);near(b.hand[1],1.32);near(b.hand[2],7.6+s*.15);
  if(k!==m.release)near(g.d,down?Math.min(.15,d):0);
  hold.push([k,g.held,g.spent,w.pulses,round(g.d*1000),b.hand.map(round)]);
}

// Check the actual scanned command, fingertip, sliding caps, timer,
// room strobe and tell light. A short Enter must leave the fourth ring.
function pad(q,p,log){
  const {b,session:s,things,fix,pool}=q,k=b.steps,n=s.night,j=n.jobs[2];
  const state=fix.state(),f=state.pieces.J6;
  const light=things.tellLight().tells.find(l=>l.code==='J6');
  const lamp=things.group.children.filter(o=>o.isPointLight&&o.distance===24&&o.color.getHexString()==='e8f0ff');
  const count=p.touches.reduce((s,t)=>s+(t.d<6?0:Math.max(0,Math.min(4,Math.floor((k-t.touch)/per)))),0);
  const done=count===16,turn=done?-1:Math.floor(count/4);
  const colour=done?'#30d060':n.t*2%1<.5?'#ff2a1a':'#400000';
  eq([f.real,f.adopted,f.told,f.drawn,f.broken,f.turn,j.prog,n.F.strobe],[true,false,true,false,!done,turn,count/4,!done]);
  eq([light.colour,light.set,lamp.length,lamp[0].intensity],[colour,colour,1,!done&&n.t%1.2<.6?90:0]);
  eq(b.prompt,done?'':'Hold the ringed key: '+(turn+1)+' of 4 ('+(4-j.prog).toFixed(1)+' s)');
  eq(f.parts.length,4);
  const t=p.touches.find(t=>k>=t.hover&&k<=t.lift);
  const pressed=t&&k>=t.touch&&k<t.lift&&t.d>=6?t.i:-1;
  eq([f.pressed,f.use],[pressed,pressed>=0]);
  for(const [i,a] of f.parts.entries()){
    const [x,y,z]=faces[i],u=a.value;
    eq([a.body,a.back,a.kind,a.measured,a.to,a.ring],[keys[i]+'@J6',true,'button',true,(i+1)/4,i===turn]);
    near(u,-.002*a.local);assert(u>=-.002&&u<=0);
    const cap=pool.api.propBody(a.body).position.toArray();
    [x+u,y,z].forEach((v,d)=>{near(a.face[d],v);near(cap[d],v-(d===0?.032:0));});
    if(i!==t?.i)continue;
    const mm=k<t.short||k===t.lift?-22:k===t.short?5:t.d;
    [x-mm/1000,y,z].forEach((v,d)=>near(state.hand.tip[d],v));near(a.fromRest,mm/1000);
  }
  log.push([k,j.prog,turn,pressed,colour,lamp[0].intensity,...f.parts.map(a=>round(-1000*a.value))]);
}

export async function trace(pool,hand,key,show){
  assert(routes.includes(key));const p=inputs(hand,key),m=p.marks;
  const [,hunt=null,caught=null,who=null,fixed=null]=cases[key];
  const end=caught?caught+1:m.end,leave=p.push==='full',exit=m.free-45;
  const {tablet,log,record}=panel(),hold=[],work=[],poses=[],path=[],ears=[],steps=[],heard=[];
  const travel={},jobs=[['J8',35.75,99,3],['J4',283.75,374,6]];
  if(end>alarm)jobs.push(['J6',522,fixed?fixed/hz:-1,fixed?4:p.shallow?3:0]);
  let prev,old,ready,last,max=0,dist=0,closest=null;
  function each(q){
    log(q);const {b,session:s}=q,k=b.steps;if(k<start)return;
    const n=s.night,c=n.C[2],a=s.creature(2,0);
    if(k===start){eq(n.jobTimes,jobsAt);eq([b.hidden,c.mode,c.heardAt],[2,'hunt',374]);}
    const phase=!leave||k<exit?'hidden':k<m.free?'exiting':'free';
    const leg=leave&&p.legs.find(l=>k>=l.start&&k<=l.end);
    eq([b.phase,b.hidden,b.torch,b.holding,b.pace,b.said],[phase,phase==='free'?-1:2,false,-1,leg?leg.speed:'still','']);
    if(phase==='hidden'){near(b.x,12.7);near(b.z,7.6);}
    if(phase==='exiting'){near(b.x,12.7+1.05*(k-exit+1)/45);near(b.z,7.6);}
    if(leg){
      const t=(k-leg.start+1)/(leg.end-leg.start+1);
      max=Math.max(max,Math.hypot(leg.x+(leg.u-leg.x)*t-b.x,leg.z+(leg.v-leg.z)*t-b.z));
      assert(max<1e-7);travel[b.pace]=(travel[b.pace]??0)+1;
    }
    if(k===m.free){
      ready=[k,c.mode,c.heardAt,round(c.dP)];
      eq(c.mode,p.when==='search'?'search':'patrol');
    }
    if(k>m.free&&leave){
      const d=Math.hypot(b.x-prev[0],b.z-prev[1]);
      near(d,leg?rules.player[leg.speed]/hz:0);dist+=d;
    }
    prev=[b.x,b.z];
    if(k>=m.free){
      const d=Math.hypot(a.x-b.x,a.z-b.z);
      if(!closest||d<closest[0])closest=[d,k,a.mode];
      path.push([round(b.x),round(b.z),b.pace]);poses.push([b.yaw,b.pitch]);
      ears.push([a.x,a.z,a.mode,c.heardAt,c.dP,c.eP]);
    }
    if(k%per===1){
      const beat=k-1;
      if(leave&&beat>=m.free&&beat<=m.stop){
        const r=distance(old,n.P);near(distance(c,n.P),c.dP);
        const ev=n.sounds.filter(e=>e.self);
        if(ev.length){
          eq(ev.length,1);assert(!n.F.mask&&!n.F.pa);
          const event=ev[0],got=c.heardAt===n.t;
          eq(event.r,rules.listener['hear'+event.what[0].toUpperCase()+event.what.slice(1)]);
          eq(got,r<=event.r);
          steps.push([beat,round(r),event.r,got,round(c.dP),round(c.eP)]);
          if(c.heardAt!==old.heardAt)heard.push(beat);
        }
      }
      old={node:c.node,tgt:c.tgt,budget:c.budget,px:c.px,py:c.py,heardAt:c.heardAt};
    }
    if(k===end)eq(n.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt,j.prog]),jobs);
  }
  function see(q){
    const {b,session:s}=q,k=b.steps;if(k<start)return;
    door(q,p,hold);
    if(leave&&k>=m.stop)pad(q,p,work);
    if(k===end){
      last=[k,b.phase,round(b.x),round(b.z),b.prompt,b.cam+1];
      eq([!!s.over,b.tablet,tablet.group.visible],[!!caught,false,false]);
      if(leave&&!caught)eq(last.slice(1,4),['free',.95,23.3]);
    }
    show?.(q,p,key);
  }
  const r=await visit(pool,p,hand,see,each,{second:stops,tablet});
  eq([r.seed,r.grabs,r.throws.map(t=>t.step),r.landings.map(t=>t[0]),r.steps],[1,[1021],[3580],[3614],end]);
  eq(r.changes,[[4216,'entering'],[4291,'hidden'],[4591,'exiting'],[4636,'free'],
    [6931,'entering'],[7006,'hidden'],[17266,'exiting'],[17311,'free'],[22666,'entering'],[22741,'hidden'],
    ...(leave?[[exit,'exiting'],[m.free,'free']]:[])]);
  eq(hold.length,5);eq(r.uses.filter(k=>k>=start&&k<m.stop),leave?[m.push]:[]);
  const beats=r.beats.filter(b=>b.step>=start);
  const events=beats.flatMap(b=>b.told.filter(t=>t.type!=='aware').map(t=>[b.step,t.type,t.who??t.job??t.hide??null]));
  const expected=[[23940,'giveup','listener'],[alarm,'break','J6'],[31800,'wake','lamp']];
  if(leave)expected.push([m.free-1,'unhide',null]);
  if(hunt)expected.push([hunt,'hunt',who]);
  if(caught)expected.push([caught,'caught',who]);
  if(fixed)expected.push([fixed,'fixed','J6']);
  eq(events,expected.filter(a=>a[0]<end).sort(([a],[b])=>a-b));
  if(caught){
    eq([r.result.reason,r.result.caughtBy,r.result.endT,r.result.jobsFixed,r.result.faultsAtEnd],
      ['caught',who,caught/hz,2,end>alarm?['J6']:[]]);
    eq(beats.at(-1).sounds.slice(-2).map(s=>s.what),['scream','catch hit']);
  }else eq(r.result,null);
  const use=p.touches.filter(t=>t.d>=6&&leave&&!caught);
  eq(r.uses.filter(k=>k>=m.stop),use.flatMap(t=>range(t.touch,hz)));
  const paid=use.flatMap(t=>range(1,4).map(i=>t.short+i*per));
  const cues=name=>beats.filter(b=>b.sounds.some(t=>t.job==='J6'&&t.what===name)).map(b=>b.step);
  eq(cues('fixing'),paid.filter(k=>k!==fixed));eq(cues('fault fixed'),fixed?[fixed]:[]);
  eq(work.length,leave&&!caught?end-m.stop+1:0);
  const min=steps.filter(v=>v[2]===rules.listener.hearRun).sort((a,b)=>a[1]-b[1])[0]??null;
  return {hand,key,steps:end,frames:r.frames,exit:leave?exit:null,ready,hold,last,travel,metres:round(dist),driftMm:round(max*1000),
    closest:[round(closest[0]),...closest.slice(1)],events,first:steps.find(a=>a[3])??null,min,heard,
    samples:hash(steps),who,caught,fixed,jobs,paid,work:hash(work),board:board(p,record(),end),
    input:p.commands,pad:r.inputs,body:r.body,rules:r.rules,display:r.display,path:hash(path),gaze:hash(poses),actor:hash(ears)};
}

function pairs(hand,run){
  const same=(a,b,fields)=>{for(const f of fields)eq(run[a][f],run[b][f],a+' '+b+' '+f);};
  for(const [a,b] of [['early','behind'],['late','reverse'],['sneak','omit'],['short','open']])
    same(a,b,['steps','path','actor','events','heard','ready','jobs','paid','work']);
  for(const [a,b] of [['early','behind'],['late','reverse']])assert(run[a].gaze!==run[b].gaze);
  assert(run.sneak.board.log!==run.omit.board.log);
  for(const [a,b] of [['sneak','short'],['sneak','shallow'],['late','halt'],['early','late']]){
    const x=inputs(hand,a),y=inputs(hand,b),m=x.marks;
    if(a==='early'){
      const at=y.rows.length-1-(y.marks.end-y.marks.ready),[row]=y.rows.splice(at,1);
      eq(row.n,per);eq(row,y.rows[at-1]);
    }else{
      const list=b==='short'?[m.push]:range(x.touches[3].touch,hz);
      for(const k of list){
        const j=x.rows.length-1-(m.end-k),u=x.rows[j].left,v=y.rows[j].left;
        near(Math.hypot(...v.pos.map((d,i)=>d-u.pos[i])),b==='short'?.002:.005);
        v.pos=u.pos;
      }
    }
    eq(hash(y.rows),x.commands);
  }
  eq(run.early.first[0],32295);eq(run.late.first,null);
  assert(run.early.first[1]<=rules.listener.hearRun&&run.late.min[1]>rules.listener.hearRun);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which='both',...names]=process.argv.slice(2),all=!names.length||names[0]==='all';
  const pool=await load(),answers=[];
  for(const hand of which==='both'?['left','right']:[which]){
    const run={};
    for(const key of all?routes:names){
      const v=run[key]=await trace(pool,hand,key);
      console.log('Route',hand,key,hash(v),JSON.stringify(v));answers.push(v);
    }
    if(all)pairs(hand,run);
  }
  if(which==='both')for(const a of answers.filter(v=>v.hand==='left')){
    const b=answers.find(v=>v.hand==='right'&&v.key===a.key);
    for(const f of ['steps','frames','exit','ready','travel','metres','driftMm','events','heard','samples','closest',
      'caught','fixed','jobs','paid','work','board','path','actor','gaze','rules'])eq(a[f],b[f],a.key+' '+f);
    assert(a.pad!==b.pad);
  }
  console.log('Routes',hash(answers),'assets',hash(pool.assets));
}
