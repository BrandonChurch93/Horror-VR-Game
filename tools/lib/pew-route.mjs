// R757. Same night from the Office to the next alert, not a scene load
// at the window. The controller tape is complete before the title press.
// node tools/lib/pew-route.mjs both all
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,rules,map} from './listener-walk.mjs';
import {approach,second,gallery,jobsAt,leanAt} from './pew-input.mjs';
import {museum,windowAt} from './strips-route.mjs';
import {visit} from './shoulder-route.mjs';
import {panel} from './pew-tablet.mjs';

const eq=assert.deepStrictEqual;
const close=(x,y)=>assert(Math.abs(x-y)<1e-7,x+' vs '+y);
const exact=v=>JSON.parse(JSON.stringify(v));
const round=x=>+x.toFixed(6);
const prefixes={
  left:'c38261f81392316391337b6b8f0160c00ba78401d4d1bf4c9f291f579472b175',
  right:'321d3bb3a787721df53b041b8d287794fcc7cb819e20b6283dacd9ff40805cea'
};
// Pace, extra steps at J8, pull short, single extra stick sample,
// expected rule steps of the new hunt, catch and completed hide.
const cases={
  rush:   ['run',    0,false,false,6600,6720,null],
  early:  ['run',  150,false,false,6780,6960,null],
  inside: ['run',  165,false,false,6855,null,7005],
  outside:['run',  165,true, false,6855,null,null],
  step:   ['run',  165,true, true, 6855,7065,null],
  clear:  ['run',  180,false,false,null,null,7020],
  sneak:  ['sneak',  0,false,false,null,null,7155],
  short:  ['sneak',  0,true, false,null,null,null]
};
export const routes=Object.keys(cases);
const entry=[[4216,'entering'],[4291,'hidden'],[4591,'exiting'],[4636,'free']];
const choose=(r,t)=>r.beats.flatMap(b=>b.told.filter(v=>v.type===t&&b.step>second.after)
  .map(v=>[b.step,v.who??v.job??v.hide]));
const drive=(hand,key,lean=false)=>{
  assert(routes.includes(key));
  const [pace,wait,short,nudge]=cases[key];
  return approach(hand,pace,{wait,short,nudge,lean});
};

// A negative control: after missing, one sneak sample rather than a
// held stick, squeeze, button, scripted noise or forced change of mode.
function single(hand){
  const a=drive(hand,'outside'),b=drive(hand,'step');
  const j=b.rows.findIndex((r,i)=>i>=b.prefix.rows&&r.left.axes[3]===-.42);
  assert(j>=0);eq(b.rows.slice(2,j+1).reduce((v,r)=>v+r.n,0),7064);
  eq([b.rows[j].n,a.rows[j].left.axes[3]],[1,0]);
  const control=structuredClone(b.rows);control[j].left.axes[3]=0;
  eq(hash(control),a.commands);
  return [j,a.commands,b.commands];
}

function readback(record,hidden){
  const {pages,reads,visible}=record;
  const steps=[16930,16942,16954,16966,16978,16990,17026,17041,17056,17068];
  const cams=[1,2,3,4,5,6,6,6,7,8];
  eq(pages.map(([k,v,cam])=>[k,v,cam]),steps.map((k,i)=>[k,i+2,cams[i]]));
  eq([reads.length,visible.length],[200,216]);
  for(const [i,k] of visible.entries())eq(k,16930+i);
  const fault='Broken: Burst pipe (Storage)',clear='Nothing broken right now.';
  const row=k=>k>=17026?fault:clear;
  for(const [i,[k,phase,index,cam,clock,lines,sheet]] of reads.entries()){
    const page=steps.findLastIndex(v=>v<=k);
    eq([k,phase,index,cam,clock],[16930+i,hidden?'hidden':'free',hidden?19:-1,
      cams[page],k<17041?'2:21 AM':'2:22 AM']);
    eq(lines,[clock+'    Camera '+cam+' of 9: '+map.cams[cam-1].name,row(k)]);
    eq(lines,pages[page][3]);
    eq(sheet,k<17026?clear:'Broken: A pipe bursts (Storage)');
  }
  for(const [k,,,,,jobs] of pages)
    eq(jobs,k<17026?[]:[{code:'J4',words:'Burst pipe (Storage)',row:2}]);
  eq([pages[6][3][0],pages.at(-1)[3][0]],
     ['2:21 AM    Camera 6 of 9: Paintings','2:22 AM    Camera 8 of 9: Storage']);
  return {steps,lines:pages[6][3],last:pages.at(-1)[3],
    reads:reads.length,visible:visible.length,ink:hash(pages),log:hash(record)};
}

export async function trace(pool,hand,key,show,{lean=false}={}){
  if(lean)eq(key,'inside');
  const p=drive(hand,key,lean),m=p.marks;
  if(lean){
    // Prove that the tracked head translation is the only difference.
    const unlean=structuredClone(p.rows);
    let k=0,changed=0;
    for(const row of unlean.slice(2)){
      k+=row.n;
      if(leanAt(k)===0)continue;
      eq(row.n,1);eq(row.head[2],-leanAt(k));
      row.head[2]=0;changed++;
    }
    eq(changed,167);eq(hash(unlean),drive(hand,key).commands);
  }
  const [pace,wait,short,nudge,hunt,caught,hidden]=cases[key];
  const {tablet,log,record}=panel(),side=hand==='left'?-1:1;
  const opening=gallery(),travel=pace==='run'?105:420,issued=!short&&key!=='rush';
  eq([p.prefix.rows,p.prefix.last,p.prefix.commands],[2545,6512,prefixes[hand]]);
  eq([m.north,m.stand,m.grasp,m.under,m.draw,m.open,m.end],
     [6596+wait,m.north+travel,m.stand+43,m.grasp+12,m.grasp+13,m.grasp+14,17215]);
  eq([m.up,m.camera6,m.camera8,m.down],[16930,16990,17068,17130]);
  const eyes=[],reads=[],walk=[],grip=[],modes=[],closePass=[];
  let settled,final;
  function step(q){
    log(q);
    const {b,session:s}=q,k=b.steps;if(k<second.after)return;
    if(k===second.after){
      eq(s.night.jobTimes,jobsAt);
      eq(opening.map(([,i])=>s.night.hideOpen[i]),[0,1]);
    }
    const stride=Math.min(travel,Math.max(0,k-m.north));
    const moving=k>m.north&&k<=m.stand,bump=nudge&&k===m.nudge;
    eq(b.pace,moving?pace:bump?'sneak':'still');
    eq([b.torch,b.holding],[false,-1]);
    if(b.phase==='free'){
      close(b.x,58+(nudge&&k>=m.nudge?rules.player.sneak/hz:0));
      close(b.z,39.2-stride*rules.player[pace]/hz);
    }else{
      eq(b.hidden,19);close(b.z,32.2);
      if(b.phase==='hidden')close(b.x,59.2);
    }
    if(moving)walk.push([b.x,b.z]);
    const a=s.creature(2,0),c=s.night.C[2],d=Math.hypot(a.x-b.x,a.z-b.z);
    if(modes.at(-1)?.[1]!==a.mode)modes.push([k,a.mode]);
    if(k>=m.stand&&k<=m.watch)closePass.push([round(d),k,a.mode,round(a.x),round(a.z)]);
    if(k===7066&&wait===165){
      eq([c.mode,c.heardAt,c.heardHide,s.night.t],['search',nudge?117.75:114.5,-1,117.75]);
      eq(s.night.t-c.heardAt<=rules.listener.memory,nudge);
      assert(c.dP<rules.listener.touch&&c.eP<rules.listener.touch);
      settled={time:s.night.t,heard:c.heardAt,age:s.night.t-c.heardAt,mode:c.mode,
        path:round(c.dP),flat:round(c.eP),phase:b.phase,step:k};
    }
    reads.push([k,b.x,b.z,b.phase,b.pace,b.tablet,b.cam,a.x,a.z,c.mode,c.heardAt]);
  }
  function see(q){
    const {b,session:s,rig,way,hide}=q,k=b.steps;if(k<second.after)return;
    const t=way.state(),c=t.cur;
    if(k===second.after){
      const v=windowAt(q);
      eq([v.worked,v.fixed,v.signal.set,v.use,b.phase,t.pulses],[3,99,'#30d060',false,'free',2]);
      close(v.parts[1][2]*Math.PI/180,-75*Math.PI/180);
    }
    if(k===m.stand||k===m.grasp||k===m.under||k===m.draw||k===m.open){
      eq([b.focus.o.code,c.code,c.mode,c.kind,c.open,c.given],['H20','H20','in','shut',true,false]);
      const on=k>=m.grasp&&k<m.open,pulse=issued&&k>=m.draw;
      eq([c.held,c.spent,t.pulses],[on,on&&pulse,2+Number(pulse)]);
      assert(b.prompt.startsWith(hand==='left'?'Left grip':'Right grip')&&b.prompt.endsWith('(Confessional)'));
      if(on){
        const mm=k===m.grasp?0:k===m.under||short?199:201;
        close(b.hand[0],58.55-mm*.001);close(b.hand[1],1.05);
        close(c.d,Math.min(200,mm)*.001);close(c.handle[0],58.55-c.d);
        assert(side*(b.hand[2]-32.2)>0);
        for(let i=0;i<3;i++)close(c.handle[i],t.bar[i]);
        grip.push([k,mm,round(1000*c.d),t.pulses,c.spent]);
      }
    }
    eq(hide.state.on,b.phase==='hidden');
    if(b.phase==='hidden'){
      eq([hide.state.i,hide.state.look,hide.state.place],[19,Math.PI/2,[59.2,1.62,32.2]]);
      close(rig.rotation.y,Math.PI/2);
      if(k>=7025&&k<=7193){
        const a=q.headMotion;
        close(a.lean,lean?leanAt(k):0);eq([a.rise,a.dark],[0,0]);
      }
      if(k>hidden+1)eq([c.code,c.mode,c.held],['H20','out',false]);
    }
    if(b.tablet)eq([tablet.group.visible,tablet.group.parent.name],[true,'xr tablet holder']);
    if(k===m.end)eq([tablet.group.visible,b.tablet,b.cam],[false,false,7]);
    eyes.push([k,...rig.position.toArray(),rig.rotation.y,q.row.head]);
    final=[k,b.phase,s.night.jobs.map(j=>[j.code,j.prog,j.fixedAt])];
    show?.(q,p,key);
  }
  const r=await visit(pool,p,hand,see,step,{second,tablet});
  eq([r.seed,r.grabs,r.throws.map(t=>t.step),r.landings.map(t=>t[0])],[1,[1021],[3580],[3614]]);
  eq([r.steps,walk.length,reads.length],[caught?caught+1:m.end,travel,r.steps-second.after+1]);
  eq(r.uses.filter(k=>k>second.after),issued?[m.draw]:[]);
  eq(r.changes,[...entry,...(issued?[[m.draw+9,'entering']]:[]),...(hidden?[[hidden+1,'hidden']]:[])]);
  eq(choose(r,'hunt'),hunt?[[hunt,'listener']]:[]);
  eq(choose(r,'caught'),caught?[[caught,'listener']]:[]);
  eq(choose(r,'hide'),hidden?[[hidden,'H20']]:[]);
  eq(choose(r,'giveup'),wait===165&&!nudge?[[7665,'listener']]:[]);
  eq(choose(r,'wake'),caught?[]:[[16200,'statue']]);
  eq(choose(r,'break'),caught?[]:[[17025,'J4']]);
  const phase=hidden?'hidden':key==='early'?'entering':'free';
  eq(final,[r.steps,phase,[['J8',3,99],...(caught?[]:[['J4',0,-1]])]]);
  const logbook=record();
  if(caught){
    eq(logbook,{pages:[],reads:[],visible:[]});
    eq([r.result.reason,r.result.caughtBy,r.result.endT,r.result.jobs],['caught','listener',caught/hz,['J8']]);
    eq(r.beats.at(-1).sounds.slice(-2).map(v=>v.what),['scream','catch hit']);
  }else eq(r.result,null);
  if(wait===165){
    const count=r.beats.find(v=>v.step===7065);
    eq([count.pace,count.sounds.some(v=>v.what==='steps')],[nudge?'sneak':'still',nudge]);
    eq(modes,[[6512,'patrol'],[6856,'hunt'],[7066,'search'],...(nudge?[]:[[7666,'patrol']])]);
  }
  const near=closePass.reduce((x,y)=>x[0]<=y[0]?x:y);
  if(key==='outside')eq([near[1],near[2]],[7080,'search']);
  if(key==='inside')eq(near.slice(0,3),[1.150001,7083,'search']);
  return exact({key,hand,wait,pace,short,nudge,steps:r.steps,frames:r.frames,
    travel,metres:round(travel*rules.player[pace]/hz),stand:m.stand,grip,phase,
    hunt,caught,hidden,near,settled,modes,tablet:caught?null:readback(logbook,hidden),
    input:p.commands,pad:r.inputs,rules:r.rules,body:r.body,final:r.final,
    track:hash(reads),poses:hash(eyes),path:hash(closePass),display:r.display});
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which='both',name='all',...extra]=process.argv.slice(2);eq(extra,[]);
  const pool=await museum(),answers=[];
  for(const hand of which==='both'?['left','right']:[which]){
    const [,still,move]=single(hand);
    for(const key of name==='all'?routes:[name]){
      const v=await trace(pool,hand,key);
      if(key==='step'||key==='outside')eq(v.input,key==='step'?move:still);
      console.log('Route',hand,key,hash(v),JSON.stringify(v));answers.push(v);
    }
  }
  if(which==='both'){
    for(const x of answers.filter(v=>v.hand==='left')){
      const y=answers.find(v=>v.hand==='right'&&v.key===x.key);
      for(const k of ['steps','frames','travel','grip','phase','hunt','caught','hidden','near',
        'modes','tablet','settled','track','poses','path'])eq(x[k],y[k],x.key+' '+k);
      assert(x.pad!==y.pad);
    }
  }
  console.log('Routes',hash(answers),'assets',hash(pool.assets));
}
