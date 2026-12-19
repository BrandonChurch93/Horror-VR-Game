// Read actual sampled coordinates, not captions, for eligibility. Derive
// the expected motion, rule clock and first sound separately. Negative
// controls keep the position and alarm identical and skip the reach.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,digest} from './locker-night.mjs';
import {wrap,near} from './xr-shelter-stick.mjs';
import {alarm,doorLab,drive,trial,seed,codes,matrix} from './xr-door-route.mjs';
const eq=assert.deepEqual;
const sign=x=>Math.sign(x);
const poses=['office','arrival','no-fire','open','alarm','closing','closed','outside','first','swing',
  'wide','held','release','return','shut','hips','approach','body','running','through','leaving','clear',
  'beyond','behind','end'];
const round=v=>+v.toFixed(6);
const canon=v=>JSON.parse(JSON.stringify(v));
export function boundary(flat,half,leaf){
  return flat.map(([x,z])=>Math.abs(x)<=half+leaf.beside&&Math.abs(z)<=leaf.near);
}
export function readRoute(a,lab){
  const {test,door,depth,commands,samples,events,stats}=a;
  const {code,side,kind,hand,light,role}=test;
  const {leaf,m}=lab,{rules,map}=m.data;
  eq(test,trial(code,side,hand,light,kind));eq(door,lab.doors.find(d=>d.code===code));
  eq(a.query,{mode:'live',tier:'quest',seed,sound:0,xrlight:light});
  eq(commands.filter(k=>poses.includes(k.label)).map(k=>k.label),poses);
  const cmd=l=>commands.find(k=>k.label===l),at=l=>samples[cmd(l).step-alarm+1];
  const station=cmd('arrival'),initial=side===1?1:0,active=role==='grip'?1:2;
  const moving=kind!=='body',horizontal=kind==='lateral';
  const handAt=k=>k[role==='grip'?'hand':'from'];
  eq([station.step,stats.starts,stats.steps,stats.checks,stats.rooms[0],stats.rooms.at(-1)],
    [stats.arrival,1,1799,3598,'office',door.rooms[1-initial]]);
  assert(stats.run>0&&stats.arrival<alarm-25&&stats.walk>=rules.jobs.minWalk);
  eq([cmd('office').x,cmd('office').z],[map.start.x,map.start.y]);
  near(side*(station.z-door.z),depth);near(wrap(station.look-(side===1?0:Math.PI)),0);
  eq([cmd('open').step,cmd('alarm').step,cmd('closed').step,cmd('first').step,
    cmd('wide').step,cmd('release').step,cmd('shut').step,cmd('end').step],
    [1575,1576,1647,1649,1663,1665,1700,1799]);
  const byEnd=new Map();
  let step=0;
  for(const c of commands){
    assert(Number.isInteger(c.count)&&c.count>0&&Math.hypot(...c.axes)<=1&&Math.abs(c.turn)<=1);
    step+=c.count;eq(c.step,step);byEnd.set(step,c);
    if(c.step>=station.step&&c.step<=cmd('hips').step){
      eq([c.x,c.z,c.pace,c.turn,c.axes,c.click],[station.x,station.z,'still',0,[0,0],false]);
      const roles=light==='right'?['left','right']:['right','left'];
      for(const [i,p] of [c.hand,c.from].entries()){
        const [x,y,z]=c.pose[roles[i]];near(p[0],c.x+side*x);near(p[1],y);near(p[2],c.z+side*z);
      }
    }
    if(c.step>cmd('hips').step&&c.step<=cmd('beyond').step)
      eq([c.pace,c.axes,c.turn,c.click,c.pose],['run',[0,-1],0,c.label==='approach',cmd('hips').pose]);
  }
  near(cmd('beyond').x,station.x);near(side*(station.z-cmd('beyond').z),2.8);
  if(moving)near(side*(handAt(cmd('no-fire'))[2]-door.z),.85);
  eq(samples.length,step-alarm+2);eq(stats.transforms,samples.length*4);
  const open=leaf.pushed/(leaf.open*m.hz),close=leaf.pushed/(leaf.shut*m.hz);
  const phase=leaf.stands[code].slice(),ons=[],offs=[];
  let prior=false,was=station.z,full=0;
  for(const [i,q] of samples.entries()){
    const time=i+alarm-1;
    eq([q.step,q.t,q.fire],[time,Math.floor((time-1)/m.period)*rules.dt,time>=alarm]);
    near(q.x,station.x,2e-6);near(door.z+side*q.flat[0][1],was,2e-6);
    const running=time>cmd('hips').step&&time<=cmd('beyond').step;
    near(side*(was-q.z),running?rules.player.run/m.hz:0,2e-6);was=q.z;
    const action=byEnd.get(time);
    if(action){
      near(q.z,action.z,1e-6);near(q.x,action.x,1e-6);
      for(const [j,p] of [action.hand,action.from].entries()){
        near(q.flat[j+1][0],p[0]-door.x,1e-6);
        near(q.flat[j+1][1],(p[2]-door.z)*side,1e-6);
      }
    }
    const hit=boundary(q.flat,door.half,leaf),on=hit.includes(true);
    if(on&&!prior)ons.push(time);
    if(!on&&prior)offs.push(time);
    prior=on;
    if(time<=cmd('hips').step){
      const eligible=moving&&time>=cmd('first').step&&time<cmd('release').step;
      eq(hit,[false,eligible&&active===1,eligible&&active===2]);
      near(q.z,station.z,1e-6);
    }
    if(time===cmd('body').step)eq(hit,[true,false,false]);
    if(time===cmd('through').step)assert(q.flat[0][1]<=0&&samples[i-1].flat[0][1]>0);
    eq(q.push,on?-side:0);
    for(let j=0;j<2;j++){
      if(q.fire){
        const dest=on?-side*leaf.pushed:0,delta=dest-phase[j];
        phase[j]+=sign(delta)*Math.min(Math.abs(delta),on?open:close);
      }
      near(q.angles[j],phase[j]);
    }
    if(Math.abs(q.angles[0])===leaf.pushed&&q.push)full++;
  }
  const body=cmd('body').step,clear=cmd('clear').step;
  eq(ons,moving?[1649,body]:[body]);eq(offs,moving?[1665,clear]:[clear]);
  const neutral=at('outside'),first=at('first');
  if(moving){
    if(horizontal){
      near(Math.abs(neutral.flat[active][0]),.801);near(Math.abs(first.flat[active][0]),.799);
      near(first.flat[active][1],.97);near(neutral.flat[active][1],.97);
    }else{
      near(neutral.flat[active][1],1.001);near(first.flat[active][1],.999);
      near(at('wide').flat[active][1],.85);
    }
    eq([first.angles[0],at('swing').angles[0],at('wide').angles[0],at('return').angles[0]],
      [-6*side,-48*side,-90*side,-45*side]);
    // Compare the two *entire* opening arcs, and their unforced returns.
    for(const [i,j,length] of [[1649,body,15],[1665,clear,36]]){
      for(let k=0;k<length;k++)eq(samples[i+k-alarm+1].angles,samples[j+k-alarm+1].angles);
    }
  }
  eq([at('body').angles[0],at('through').angles[0],at('end').push],[-side*6,-side*90,0]);
  eq(events.length,2);
  eq([events[0].step,events[0].what,events[0].t,events[0].job,events[0].room],
    [alarm,'fault starts',26.25,'J10',door.rooms[initial]]);
  const bang=events[1];
  eq([bang.what,bang.door,bang.room,bang.x,bang.z,bang.step,bang.t],
    ['fire door bangs',code,door.rooms[1-initial],door.x,door.z-.265,side>0?1741:1726,side>0?29:28.75]);
  assert(bang.step>=cmd('through').step&&bang.step<=cmd('behind').step&&full>0);
  const tick=cmd('through').step;
  return {key:test.key,code,side,kind,hand,role,light,depth:round(depth),body,clear,
    crossed:tick,bang:bang.step,delay:bang.step-tick,first:ons[0],metres:stats.metres,run:stats.run,
    ruleWalk:round(stats.walk),arrival:stats.arrival,rooms:stats.rooms,receipt:digest(a)};
}

function falsify(a,lab){
  const rejected=[];
  const bad=(name,change)=>{
    const altered=structuredClone(a);change(altered);
    assert.throws(()=>readRoute(altered,lab),assert.AssertionError,name);rejected.push(name);
  };
  const at=(a,l)=>a.samples[a.commands.find(k=>k.label===l).step-alarm+1];
  bad('hit by body',q=>{at(q,'first').flat[0][1]=.99;});
  bad('wrong hand',q=>{const p=at(q,'first').flat;[p[1],p[2]]=[p[2],p[1]];});
  bad('early alarm',q=>{q.events[0].step--;});
  bad('wrong door',q=>{q.events[1].door='D8';});
  bad('wrong clock',q=>{at(q,'through').t+=.25;});
  bad('moved hinge',q=>{q.door.hinges[0]+=.01;});
  bad('lateral miss',q=>{at(q,'first').flat[1][0]=.8+.001;});
  bad('bang on reach',q=>{q.events[1].step=1649;});
  bad('near side',q=>{at(q,'body').push*=-1;});
  bad('one leaf stalls',q=>{at(q,'swing').angles[1]=0;});
  bad('last degree missing',q=>{at(q,'wide').angles[0]*=.99;});
  bad('extra sound',q=>q.events.push(q.events[1]));
  bad('off route',q=>{q.commands[0].x++;});
  bad('still open',q=>{at(q,'end').angles=[1,1];});
  return rejected;
}

export function check(rows,lab){
  eq(rows.map(v=>v.test),matrix());
  const evidence=rows.map(r=>readRoute(r,lab));
  for(const code of codes)for(const side of [-1,1]){
    const subset=rows.filter(q=>q.test.code===code&&q.test.side===side),[control]=subset;
    eq([subset.length,control.test.kind],[7,'body']);
    for(const row of subset){
      eq([row.stats.path,row.stats.rules,row.events],[control.stats.path,control.stats.rules,control.events]);
      eq(row.samples.slice(1700-alarm+1).map(q=>[q.push,q.angles,q.x,q.z]),
        control.samples.slice(1700-alarm+1).map(q=>[q.push,q.angles,q.x,q.z]));
    }
  }
  const range=name=>[Math.min(...evidence.map(r=>r[name])),Math.max(...evidence.map(r=>r[name]))];
  const summary={identity:digest(lab.identity),seed,total:rows.length,normal:evidence.filter(q=>q.kind==='reach').length,
    lateral:evidence.filter(q=>q.kind==='lateral').length,body:evidence.filter(q=>q.kind==='body').length,
    alarm,arrival:range('arrival'),metres:range('metres'),run:range('run'),bodyFirst:range('body'),
    ruleWalk:range('ruleWalk'),crossed:range('crossed'),delay:range('delay'),bang:range('bang'),
    steps:rows.reduce((t,r)=>t+r.stats.steps,0),matrices:rows.reduce((t,r)=>t+r.stats.transforms,0),
    controls:falsify(rows[1],lab),evidence};
  eq([summary.total,summary.normal,summary.lateral,summary.body],[112,64,32,16]);
  return summary;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,mode,raw,report]=process.argv.slice(2);
  assert(['make','read','replay'].includes(mode)&&raw&&report);
  const lab=await doorLab(dir);
  try{
    if(mode==='make'){
      const rows=[];
      for(const test of matrix()){
        const row=canon(drive(lab,test));readRoute(row,lab);rows.push(row);
        if(rows.length%14===0)console.log('Both sides of',test.code,'read back from leaf transforms;',rows.length,'routes');
      }
      const result=check(rows,lab);
      write(raw,gzipSync(JSON.stringify({identity:lab.identity,rows}),{level:9}),{flag:'wx'});
      write(report,JSON.stringify(result)+'\n',{flag:'wx'});
    }
    const {identity,rows}=JSON.parse(gunzipSync(read(raw)));eq(identity,lab.identity);
    const expected=check(rows,lab);eq(expected,JSON.parse(read(report)));
    if(mode==='replay'){
      for(const row of rows)eq(digest(drive(lab,row.test)),digest(row),row.test.key);
      console.log('Whole routes regenerated and matched by SHA-256:',rows.length);
    }
    const {evidence,...summary}=expected;
    console.log(JSON.stringify(summary));
    console.log('Door routes SHA-256',sha(read(raw)));
    console.log('Door table SHA-256',sha(read(report)));
  }finally{await lab.close();}
  process.exit(0);
}
