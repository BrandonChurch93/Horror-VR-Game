// R754. Replay ordinary controller input from the title. Check the
// sounds the game requests, never synthesize samples or open an audio device.
// node tools/lib/strips-check.mjs left|right [exit|pace|latch|margin]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,nav,rules,sim,map} from './listener-walk.mjs';
import {range} from './tins-check.mjs';
import {museum,visit,windowAt} from './strips-route.mjs';
import {PLAY} from '../../src/audio/table.js';
import sounds from '../../src/audio/cues/world.js';

const eq=assert.deepStrictEqual;
const close=(a,b)=>assert(Math.abs(a-b)<2e-6,a+' instead of '+b);
const first=(r,k)=>{const b=r.beats[k/per];eq(b.step,k);return b;};
const round=n=>+n.toFixed(5);
const doors=['D3','D12','D17'].map(id=>map.doors.find(d=>d.code===id));
const signal='#30d060';
const work=9*hz;
const shots=['fault.J8.start','fault.J8.fixed','land.N7','knock.N6'];
const loops=['fault.J8','fix.J8'];
const rowsOf=(r,key)=>r.beats.flatMap(b=>b.told.filter(a=>a.type===key).map(a=>[b.step,a]));
const chased=r=>rowsOf(r,'hunt').filter(([k,e])=>k>4291&&e.who==='listener').map(([k])=>k);
function audio(r,hold,fixed){
  const events=[],capture=(when,loop,cue,o)=>{
    assert((loop?loops:shots).includes(cue),cue);
    eq([!!sounds[cue].loop,typeof sounds[cue].make,o.when],[loop,'function',when]);
    if(cue.endsWith('N7'))eq(o.at,{x:35.47,z:10.21});
    else if(cue.endsWith('N6'))eq(o.at,{x:33.2,z:7.1});
    else eq(o.at,{x:58,z:39.2});
    events.push([when*hz,cue,loop,o.at]);
  };
  for(const b of r.beats){
    const c={when:b.t,e:{
      loop:(slot,cue,o)=>{eq(slot,cue.replace('.',' '));capture(b.t,true,cue,o);},
      shot:(cue,o)=>capture(b.t,false,cue,o),has:cue=>!!sounds[cue]
    }};
    for(const s of b.sounds)if(s.job==='J8'||s.thing==='N6'||s.thing==='N7'){
      const n=events.length;PLAY[s.what](c,s);eq(events.length,n+1);
    }
  }
  const list=key=>events.filter(e=>e[1]===key).map(e=>e[0]);
  const start=2145,end=fixed??r.beats.at(-1).step+per;
  eq(list('fault.J8.start'),[start]);
  eq(list('fault.J8.fixed'),fixed?[fixed]:[]);
  eq(list('land.N7'),hold?[]:[3615]);
  eq(list('knock.N6'),rowsOf(r,'bump').filter(([,e])=>e.what==='N6').map(([k])=>k));
  const calls=list('fault.J8');
  eq(calls,Array.from({length:(end-start)/per},(_,j)=>start+per*j));
  for(const b of r.beats)if(b.step>=start)eq(b.mask,b.step<end);
  return {signature:hash(events),start,last:calls.at(-1),count:calls.length,fixed,
    work:list('fix.J8'),knock:list('knock.N6'),land:list('land.N7')};
}

// Recompute the two relevant distances before the Listener moves.
// The bump uses the cart's own navigation node, not the player's.
function hearing(r,k){
  const a=first(r,k-per),b=first(r,k),t=nav.noise[5];
  eq([b.mask,b.pa,t.code,b.pace],[true,false,'N6','run']);
  eq(b.sounds.filter(e=>e.what==='steps').map(s=>[s.pace,s.wet]),[['run',false]]);
  const foot=range(a,b),cart=sim.dist(a.node,t.node),wet=rules.noise.maskHear;
  close(range(a,a),a.range);close(range(b,b),b.range);
  const rFoot=rules.listener.hearRun*wet,rCart=rules.noise[t.reach]*wet;
  eq([rFoot,rCart],[10,12.5]);
  const bump=b.told.some(t=>t.type==='bump'&&t.what==='N6');
  const heard=b.heard===b.t;
  eq(heard,foot<=rFoot||(bump&&cart<=rCart));
  return {k,foot:round(foot),cart:round(cart),rFoot,rCart,bump,heard,target:b.last,mode:b.mode,player:b.player};
}
function noise(r,m,{wait=0,pace,hold}){
  if(!m.free||pace!=='run'||hold)return [];
  const foot=hearing(r,m.free+per-1),hit=hearing(r,m.free+2*per-1);
  eq([foot.bump,hit.bump],[false,true]);
  if(!wait){
    eq([foot.k,foot.foot,foot.heard,hit.k,chased(r)[0]],[4425,7.27743,true,4440,4425]);
  }else{
    const fast=wait===213;
    eq([foot.heard,hit.k,hit.foot,hit.cart,hit.heard,hit.player,hit.mode,chased(r)],
      fast?[false,4650,13.12866,12.02,true,true,'hunt',[4650]]:
           [false,4665,13.58066,13.14,false,null,'patrol',[]]);
    if(fast)eq(hit.target,nav.noise[5].node);
  }
  return [foot,hit];
}

function windowProof(samples,m,how,cue){
  const closed=how!=='open',done=how==='turn',turnAt=m.turned-1;
  const last=samples.at(-1),fixed=done?turnAt/hz:-1;
  const at=k=>{const x=samples.find(x=>x.k===k);assert(x,'missing window step '+k);return x;};
  eq([m.aligned%per,m.turned-m.close,m.end-m.rest],[0,hz,work]);
  eq(at(m.aligned).parts,[[false,-50,null],[false,-75,0]]);
  eq(at(m.aligned).prompt,'Reach up, pull it shut, drop the latch (3.0 s)');
  const held=at(m.close),end=at(m.turned);
  eq(held.parts,[[false,closed?0:-50,null],[closed,-75,0]]);
  eq(held.worked,closed?2:0);
  if(closed)eq(held.prompt,'Turn the latch until the light is green (1.0 s)');
  eq([end.k,end.worked,end.fixed,end.parts[1][0],end.parts[1][1]],
    [turnAt+1,done?3:closed?2.25:0,fixed,closed,done?0:closed?-50:-75]);
  close(end.parts[1][2],done?-75:0);
  const after=at(m.release);
  eq(after.parts[1][0],false);eq(last.parts,after.parts);
  eq(last.k,m.end);eq(last.fixed,fixed);eq(last.worked,end.worked);
  for(const a of samples){
    const over=done&&a.k>turnAt;
    eq(a.fixed,over?fixed:-1);
    if(over)eq([a.signal.set,a.prompt],[signal,'']);
    else assert(['#400000','#ff2a1a'].includes(a.signal.set));
  }
  eq(cue.work.length,done?11:closed?9:0);
  eq([cue.last,cue.fixed],done?[turnAt-per,turnAt]:[Math.floor(m.end/per)*per,null]);
  return {how,at:m.window,aligned:m.aligned,closed:m.close,work:end.worked,
    leaf:last.parts[0][1],latch:last.parts[1][1],wrist:round(end.parts[1][2]),fixed,
    light:last.signal.set,through:last.k,time:last.t,history:hash(samples)};
}

export const routes={
  early:{test:'early'},open:{test:'open'},short:{test:'short'},forward:{test:'forward'},
  retry:{test:'retry',caught:[74.5,84.75]},run:{caught:[74.5,84.75]},
  sneak:{pace:'sneak',caught:[111.5,117.25]},
  before:{wait:213,caught:[78.75,87.5]},after:{wait:214,caught:[null,87.75],repair:'turn'},
  break:{pace:'break',caught:[null,87.25],repair:'turn'},
  burst:{pace:'burst',caught:[null,null],repair:'turn'},
  still:{wait:214,repair:'still'},loose:{wait:214,repair:'open'},
  ...Object.fromEntries([30,60,90,120,180,240].map(wait=>['delay'+wait,{pace:'break',repair:'turn',wait}]))
};
const sets={
  exit:['early','open','short','forward','retry'],
  pace:['run','sneak','before','after','break','burst'],
  latch:['still','loose'],margin:['delay30','delay60','delay90','delay120','delay180','delay240']
};
export function options(key,hand,hold=false){
  const {test='fresh',pace='run',wait=0,repair}=routes[key];
  return {hand,hold,test,pace,wait,repair:hold?undefined:repair,linger:work};
}
const inputHash=rows=>hash(rows.map(row=>{
  const left={...row.left,buttons:[0,0,...row.left.buttons.slice(2)]};
  return {...row,left};
}));
export async function play(pool,key,hand,hold=false,draw){
  const o=options(key,hand,hold),{test,repair,wait}=o;
  const caught=routes[key].caught?.[+hold]??null;
  const ok=['fresh','retry'].includes(test),got=ok||test==='short'||test==='forward';
  const grip=hold?'trigger at':'grip on',button=+!hold,side=hand==='left'?-1:1;
  const prompt=(hand==='left'?'Left ':'Right ')+grip+' the edge, drawn aside: get out';
  let visits=0,stationary=0,travel=0,steps=0;
  const points={},glimpses=[],passes=[],samples=[],moves=[];
  const {p,r}=await visit(pool,o,(q,p)=>{
    const {b,way,row,hide}=q,k=b.steps,{marks:m}=p;
    if(k<m.hidden)return;
    const {inner,cur,near,pulses}=way.state();
    if(b.phase==='hidden'){
      visits++;
      eq([b.hidden,hide.state.i,b.holding,b.prompt],[4,4,hold?6:-1,prompt]);
      if(k===m.hidden)eq([inner,cur,pulses],[null,null,1]);
      else{
        eq([cur.code,cur.mode,cur.kind,cur.need],['H5','out','soft',.15]);
        close(cur.rest[0],31.3+.15*side);close(cur.rest[1],1.32);close(cur.rest[2],8.55);
        eq(cur.way[0],side);eq(inner,cur.handle);
      }
      const down=!!row[hand].buttons[button];
      if(hold)eq(row[hand].buttons[1],1);
      if(k===m.wait+1)eq([near,down,cur.held],[false,['early','retry'].includes(test),false]);
      if(k===m.reach)eq([near,cur.held],[true,false]);
      if(k===m.reset)eq([down,cur.held],[false,false]);
      if(k===m.press)eq([near,down,cur.held,cur.spent,pulses],[true,test!=='open',got,false,1]);
      if(k===m.short||k===m.push){
        const done=k===m.push&&ok;
        eq([cur.held,cur.spent,pulses],[got,done,done?2:1]);
        close(cur.d,done?.15:got&&test!=='forward'?.149:0);
      }
      if(k===m.letGo)eq([down,cur.held],[false,false]);
      if([m.hidden,m.hidden+1,m.glance,m.reach,m.reset,m.press,m.short,m.push,m.letGo].includes(k))
        glimpses.push([k,down,near,!!cur?.held,pulses,inner?Math.round(1000*cur.d):null]);
    }
    if(k===m.free){
      eq([b.phase,b.hidden,inner,pulses],['free',-1,null,2]);close(b.x,31.3);close(b.z,7.4);
    }
    if(k===m.window){
      close(b.x,58);close(b.z,39.2);
      eq(b.holding,hold?6:-1);
    }
    if(repair&&k>=m.aligned)samples.push(windowAt(q));
    draw?.(q,p);
  },({b})=>{
    const k=b.steps;
    steps++;
    moves.push([k,b.x,b.z,b.yaw,b.pitch,b.phase,b.pace,b.torch]);
    // Check actual motion independently of the recorded game state.
    if(k<=4291||b.phase!=='free')return;
    points[k]=[b.x,b.z,b.pace];
  });
  const m=p.marks,exit=Math.ceil(m.push/per)*per+1;
  eq([r.seed,r.hand,steps,r.grabs,r.holding,r.throws.map(t=>t.step),r.landings.map(t=>t[0])],
    [1,hand,r.steps,[1021],hold?6:-1,hold?[]:[3580],hold?[]:[3614]]);
  eq([m.hidden,m.glance,m.push],[4291,4312,4362+wait+ +(test==='retry')]);
  const phases=[[4216,'entering'],[4291,'hidden']];
  if(ok)phases.push([exit,'exiting'],[exit+45,'free']);
  eq(r.changes,phases);eq(visits,ok?exit-4291:m.end-4291+1);
  eq(r.uses.filter(k=>!m.window||k<=m.window),ok?[4206,m.push]:[4206]);
  eq(rowsOf(r,'unhide').map(([k])=>k),ok?[m.free-1]:[]);
  eq(rowsOf(r,'hide').map(([k,e])=>[k,e.hide]),[[4290,'H5']]);
  if(caught){
    eq([r.result.reason,r.result.caughtBy,r.result.endT,r.steps],['caught','listener',caught,caught*hz+1]);
    eq(rowsOf(r,'caught'),[[r.steps-1,{type:'caught',who:'listener'}]]);
  }else eq([r.steps,r.result],[m.end,null]);
  for(const l of p.legs??[]){
    for(let k=l.start;k<=l.end&&k<=r.steps;k++){
      const [x,z,pace]=points[k],t=(k-l.start+1)/(l.end-l.start+1);
      close(x,l.x+t*(l.u-l.x));close(z,l.z+t*(l.v-l.z));eq(pace,l.speed);travel++;
      const d=doors[passes.length];
      if(d&&z>=d.y-1e-6){
        eq(d.wall,'h');assert(Math.abs(x-d.x)<d.w/2);
        passes.push([d.code,k,round(x),round(z),pace]);
      }
    }
  }
  if(m.window&&r.steps>=m.window){
    eq(passes.map(a=>a[0]),['D3','D12','D17']);
    for(let k=m.window+1;k<=r.steps;k++){
      const [x,z,pace]=points[k];close(x,58);close(z,39.2);eq(pace,'still');stationary++;
    }
  }
  const fixed=repair==='turn'?m.turned-1:null;
  eq(rowsOf(r,'fixed'),fixed?[[fixed,{type:'fixed',job:'J8'}]]:[]);
  const cues=audio(r,hold,fixed),heard=noise(r,m,o);
  const window=repair?windowProof(samples,m,repair,cues):null;
  if(key==='after'&&!hold)eq([m.window,m.aligned,fixed,r.steps],[5624,5715,5940,6512]);
  if(key==='break'&&!hold)eq(fixed,5925);
  if(key.startsWith('delay'))eq(fixed,5925+wait);
  if(key==='burst'&&!hold)eq(fixed,7650);
  if(ok)eq(cues.knock,o.pace==='run'?[m.free+29]:[]);
  const info={key,hand,hold,pace:o.pace,test,wait,prefix:p.prefix,inputs:r.inputs,
    full:hash(r),body:r.body,rules:r.rules,display:r.display,steps:r.steps,frames:r.frames,
    visits,entry:m.hidden,push:ok?m.push:null,free:m.free??null,phases,grip:hash(glimpses),
    travel,passes,stationary,caught,chased:chased(r),heard,window,cues};
  return {info,moves,rows:p.rows,marks:m,glimpses};
}
export async function suite(hand,group){
  assert(['left','right'].includes(hand));
  const pool=await museum(),results={},selected=group?sets[group]:Object.values(sets).flat();
  assert(selected);
  for(const key of selected){
    const a=await play(pool,key,hand),v=results[key]={cast:a.info};
    if(!sets.latch.includes(key)&&!sets.margin.includes(key)){
      const b=await play(pool,key,hand,true);v.carry=b.info;
      const n=Math.min(a.moves.length,b.moves.length);
      eq(hash(a.moves.slice(0,n)),hash(b.moves.slice(0,n)),key+' movement');
      const len=Math.min(a.rows.length,b.rows.length);
      eq(inputHash(a.rows.slice(0,len)),inputHash(b.rows.slice(0,len)),key+' poses and sticks');
      v.same=n;
    }
    console.log('Pair',hand,key,hash(v),JSON.stringify(v));
  }
  const receipt={hand,assets:pool.assets,results};
  console.log('Verified',hand,group??'all',hash(receipt));return receipt;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,group,...other]=process.argv.slice(2);eq(other,[]);await suite(hand,group);
}
