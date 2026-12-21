// R525, R526. Offline control for the recorder outage. No screenshot,
// browser, saved session, or repositioning. Compare the original words
// on the old game with --original. Inputs do not depend on the screen.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {dt,hz,per,rules,hash,map} from './listener-walk.mjs';
import {playNight} from './night-xr-tape.mjs';
import {route,modes,offset,query} from './recorder-route.mjs';
import {near,point} from './alarm-replay.mjs';

const eq=assert.deepEqual;
export const wait='Restart the recorder and wait for it to boot';
export const hold='Hold the recorder button until the timer ends';
const expected={
  hold:'c10a7ec2ff1b33c71da99da65972091090c60718b869867cb07a73d873f6e882',
  lift:'88320544865cfc672c1fae8e3b5aea968859f9f71a3bd5d3cb138de0b4af7927'
};
const rooms=[[0,'office'],[3.25,'lobby'],[7,'hall'],[13.25,'corridor'],
  [29,'hall'],[35.25,'lobby'],[39.5,'office']];
const held=(mode,t)=>t>=41.75&&t<=(mode==='hold'?49.5:50.5)&&
  !(mode==='lift'&&t>=45.75&&t<46.75);
function decisions(a,mode){
  eq([dt,per,hz,map.jobs[10].fix,rules.stage.boot.blink,rules.stage.boot.glow],[.25,15,60,wait,2,5]);
  const fixed=mode==='hold'?49.5:50.5,events=[],path=[],paid=[],quiet=[],alarm=[];
  const cue=what=>({what,job:'J11',x:25.4,z:36.75});
  for(const [i,b] of a.entries()){
    const t=i*dt,down=t>=25.5&&t<fixed,work=held(mode,t);
    if(b.room!==path.at(-1)?.[1])path.push([t,b.room]);
    if(work)paid.push(t);
    eq([b.t,b.rule,b.step,b.prev,b.fire,b.input.fix,b.fixing,b.out,b.lure],
      [t,i+1,i*per,'free',false,work?0:-1,work&&down?0:-1,down,[null,null,null]],'rule at '+t);
    const j={idx:0,code:'J11',node:7388,secs:8,loud:false,brokeAt:25.5,
      fixedAt:down?-1:fixed,prog:paid.length*dt,walk:29.580000000000002};
    eq(b.jobs,t<25.5?[]:[j],'banked at '+t);
    eq(b.actors.map(c=>c.slice(0,3)),[['statue',false,'dormant'],
      ['lamp',t>=30,t>=30?'patrol':'dormant'],['listener',false,'dormant']]);
    const asks=[];
    // Quiet physical work has no additional work request on completion.
    if(work&&down){asks.push({what:'fixing',job:'J11',loud:false,x:25.4,z:36.8});quiet.push(t);}
    if(down){asks.push(cue('fault'));alarm.push(t);}
    if(t===25.5)asks.push(cue('fault starts'));
    if(t===fixed)asks.push(cue('fault fixed'));
    eq(b.sounds.filter(s=>s.job||s.what==='fixing'||s.what.startsWith('fault')),asks,'requests at '+t);
    for(const e of b.events)events.push([t,e]);
  }
  eq(events,[[25.5,{type:'break',job:'J11',walk:29.6}],[30,{type:'wake',who:'lamp'}],
    [fixed,{type:'fixed',job:'J11'}]]);
  eq(path,rooms);eq([paid.length,quiet.length,alarm.length],[32,31,mode==='hold'?96:100]);
  eq(quiet,paid.slice(0,-1));eq(hash(a),expected[mode]);
  return {fixed,first:paid[0],paid:paid.length,quiet:quiet.length,alarm:alarm.length,
    rooms:path,rules:hash(a),work:paid};
}
export function prompt(step,worked,old){
  if(step===183)return 'Left trigger: light on';
  if(step<2441||worked===8)return '';
  return (old?wait:hold)+' ('+(8-worked).toFixed(1)+' s)';
}
function inspect(frames,p,old,fine,fixed){
  const end=fixed*hz+1,ring=[],changes=[],steady=new Set(),lights=[],readings=[];
  let previous;
  for(const r of frames){
    const {step:s,night:n,panel:h,boot:d,tell:t}=r,active=s>=1531&&s<end;
    const worked=n.faults[0]?.worked,button=h.buttons[0],cap=r.grips[0];
    const clear=p.mode==='lift'&&s>=2732&&s<2792;
    const on=s>=2492&&s<=end&&!clear;
    eq([n.effects.camerasOut,h.kind,h.real,h.parts,h.buttons.length,h.drawn,h.broken],
      [active,'buttons',true,h.buttons,1,false,active],'state '+s);
    eq([button.body,button.measured,button.back,cap.kind,cap.code,cap.body,cap.back],
      ['recorder_restart@J11',true,true,'slide','J11',button.body,true]);
    point(button.face,[25.4,1.25,36.2+cap.value]);near(button.push,-cap.value);
    // Initial ring geometry is a fallback. The room-sized ring is first
    // installed when the prop enters range, and retained while hidden.
    const measured=s>=(fine?2106:2123);
    near(button.value,cap.value);near(button.across,.016970562895991113);
    near(h.ringR,measured?button.across+.004:.011,'ring size '+s);
    assert(cap.value>=-.002001&&cap.value<=1e-7);
    if(button.ring){assert(active);ring.push(s);}
    eq(button.ring,active&&measured,'ring '+s);
    eq([h.use,h.pressed],[on,on?0:-1],'contact '+s);
    if(h.use!==previous){changes.push([s,h.use]);previous=h.use;}
    if(s>=2462&&s<=end){
      const depth=s<=2476||clear?-.03:s<=2491?.005:.008;
      point(r.hand.tip,[25.4,1.25,36.2-depth],'tip '+s);
      near(button.fromRest,depth,'resting face '+s);
      if(on)steady.add(hash(r.hand));
      if(clear)eq(worked,4,'no credit on release at '+s);
      if(s<=2491)eq(worked,0);
    }
    const lit=Number(!active||worked>0&&Math.round(n.t/dt)%2===0);
    eq(d,{code:'J11',body:'recorder_lamp@J11',mesh:'recorder_lamp__lens__signyellow',
      shown:true,found:true,lit,glows:'#ffff3e',strength:lit*5,built:{glows:'#000000',strength:1},
      alsoWornBy:[]},'lamp '+s);
    const colour=active?(Math.round(n.t/dt)%2===0?'#ff2a1a':'#400000'):s>=end?'#30d060':'#200000';
    eq(t.tells.find(v=>v.code==='J11'),{code:'J11',colour,set:colour},'status '+s);
    if(!fine){
      const k=p.labels[r.i],cam=s>=3078?4:s>=1374?3:s>=1358?2:s>=1342?1:0;
      eq(n.player.cam,cam,'camera '+k);
      eq(r.prompt,prompt(s,worked,old),'instruction at '+s);
      if(r.prompt&&s>=2441)readings.push([s,r.prompt]);
      if(k.startsWith('tick-')||['short','touch','away','back','clear'].includes(k))
        lights.push([k,s,n.t,worked,h.use,button.ring,d.lit,colour]);
    }
  }
  eq(steady.size,1);
  eq(changes,[[0,false],[2492,true],...(p.mode==='lift'?[[2732,false],[2792,true]]:[]),[end+(fine?1:per),false]]);
  if(!fine){
    const row=k=>frames[p.labels.indexOf(k)-2];
    eq(['before','break','alert','clear','next'].map(k=>{
      const n=row(k).night;return [n.player.cam,n.player.tablet,n.effects.camerasOut];
    }),[[3,true,false],[3,true,true],[3,true,true],[3,true,false],[4,true,false]]);
    eq(['tick-16','away','tick-17','tick-20','back','tick-21','tick-32','tick-36'].map(k=>row(k).night.faults[0].worked),
      p.mode==='lift'?[4,4,4,4,4,4.25,7,8]:[4,4,4.25,5,5,5.25,8,8]);
    eq(new Set(readings.map(r=>r[1])).size,32);
  }
  return {ring:[ring[0],ring.at(-1),ring.length],changes,lights:hash(lights),promptCount:readings.length,lines:hash(readings)};
}
export async function replay(mode,old=false,fine=false){
  const p=route(mode),a=[],frames=[];
  const rows=fine?p.rows.flatMap((r,i)=>i<3?[r]:Array.from({length:r.n},()=>({...r,n:1}))):p.rows;
  const run=await playNight({seed:query.seed,offset},rows,null,{recorder:r=>frames.push(r),boundary:q=>a.push(q),
    batch:({i,pace})=>{const r=frames.at(-1);eq(r.i,i);r.pace=pace;}});
  eq([run.used,run.steps,run.ticks,frames.length,run.covers,run.result],[rows.length,3139,210,rows.length-2,[],null]);
  eq([run.end.faultsToCome,run.end.over,run.end.t],[2,false,52.25]);
  const beats=decisions(a,mode);
  eq(run.fixed,[[beats.fixed,'fixed','J11']]);
  const contacts=inspect(frames,p,old,fine,beats.fixed);
  return {p,a,frames,report:{mode,fine,steps:run.steps,...beats,...contacts}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const opts=process.argv.slice(2),old=opts[0]==='--original';eq(opts,old?['--original']:[]);
  const runs=[];
  for(const mode of modes){
    const normal=await replay(mode,old),fine=await replay(mode,old,true);
    eq(normal.a,fine.a);runs.push(normal);
    for(const {report:r} of [normal,fine])console.log('Recorder',JSON.stringify(r));
  }
  const [l,r]=runs;
  eq(l.p.k,r.p.k);eq(l.p.labels,r.p.labels);eq(l.p.photos,r.p.photos);
  eq(l.p.rows.map((row,i)=>hash(row)!==hash(r.p.rows[i])?l.p.labels[i]:null).filter(Boolean),
    ['away','tick-17','tick-18','tick-19','tick-20']);
  for(const [i,row] of l.p.rows.entries()){
    eq({...row,left:{...row.left,pos:r.p.rows[i].left.pos}},r.p.rows[i]);
  }
  eq(l.a.slice(0,183),r.a.slice(0,183));eq(l.a[183].t,45.75);
  console.log('Only the left position differs in the input. Matched through 45.5 s. First different rule:',l.a[183].t);
}
