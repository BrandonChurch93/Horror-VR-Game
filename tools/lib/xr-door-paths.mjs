// Check the night's line of sight and what the existing sound table
// requests. No AudioContext, bank, waveform, rate or audibility test.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {sha,digest} from './locker-night.mjs';
import {near} from './xr-shelter-stick.mjs';
import {alarm,doorLab,codes,visits} from './xr-door-route.mjs';
import {check} from './xr-door-check.mjs';
import {passage} from './xr-door-clearance.mjs';
const [dir,raw,report,mode,out,base,...ids]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(out&&['make','read'].includes(mode)&&new Set(ids).size===ids.length&&ids.every(k=>Object.hasOwn(visits,k)));
const lab=await doorLab(dir);
try{
  const {identity,rows}=JSON.parse(gunzipSync(read(raw)));eq(identity,lab.identity);
  const summary=check(rows,lab);eq(summary,JSON.parse(read(report)));
  const {site}=lab.m.pkg,{map,sim,nav}=lab.m.data;
  const [{N},{makePlaces},{PLAY,standing}]=await Promise.all(['numbers','place','table'].map(s=>site.load('src/audio/'+s+'.js')));
  const sources=Object.fromEntries(['numbers','place','table','engine','core'].map(s=>[s,sha(site.read('src/audio/'+s+'.js'))]));
  const places=makePlaces(map,N);
  const fireDoor=d=>d.kind==='door'&&d.corridor;
  assert(site.read('src/audio/core.js').toString().includes("fireDoor: (d) => d.kind === 'door' && d.corridor,"));
  eq(places.doors.filter(fireDoor).map(d=>d.code),codes);
  const browser=ids.map(key=>{
    const v=JSON.parse(read(join(base,key,'visit.json')));eq(v.test,visits[key]);eq(v.identity,identity);
    eq(v.plan,digest(rows.find(row=>row.test.key===v.test.key)));
    return v;
  });
  const phases=['open','closed','outside','first','swing','wide','release','return','shut'];
  const routes=[];
  for(const a of rows){
    const cmd=l=>a.commands.find(c=>c.label===l),first=cmd('open'),last=cmd('beyond');
    const {code,side,kind,key}=a.test,desk=browser.find(v=>v.test.key===key);
    const point=q=>sim.nodeAt(q.x,q.z),start=point(first),finish=point(last);
    const rooms=[start,finish].map(k=>nav.rooms[nav.room[k]].id);
    eq(rooms,a.events.map(q=>q.room));
    assert(sim.los(start,finish)&&sim.los(finish,start));
    const ear={x:first.x,z:first.z,yaw:first.look};
    // Use the same two measured floor positions throughout. Only the
    // standing filter and command routing are tested. No sound is played.
    const shots=[];let shut;
    const ctx={places,ear,fireDoor,lit:new Set(),playing:{},mem:{clear:{},duck:1},
      e:{setShut:f=>{shut=f;},shot:(id,{at,when})=>shots.push({id,...at,when})}};
    const states=phases.map(label=>{
      const c=cmd(label),q=a.samples[c.step-alarm+1],v=desk?.trace.find(f=>f.label===label);
      eq([c.x,c.z,c.look],[ear.x,ear.z,ear.yaw]);
      if(desk)eq([v.step,v.fire,v.shut,v.pair.degrees],[c.step,q.fire,q.fire?codes:[],q.angles]);
      const state={effects:{fireDoors:q.fire}};
      // When a recording exists, supply the actual compiled shut list as
      // well; other source runs only supply the recorded fire flag.
      if(v)state.doors={shut:v.shut};
      ctx.when=q.t;shut=undefined;standing(ctx,state);
      assert(shut!==undefined);
      eq(places.doors.filter(d=>shut?.(d)).map(d=>d.code),q.fire?codes:[]);
      const w=places.way(ear.x,ear.z,last.x,last.z,shut);
      eq(w.through,[{code,kind:'door',shut:q.fire}]);
      const {far,gain,cut,pan}=places.hear(ear,last.x,last.z,shut);
      assert(far>0&&gain>0&&cut>0);
      return {label,step:c.step,degrees:q.angles,closed:w.through[0].shut,far,gain,cut,pan};
    });
    const [before,closed]=states;
    near(closed.gain/before.gain,N.place.shut.gain/N.place.door.gain);
    near(closed.cut/before.cut,N.place.shut.cut/N.place.door.cut);
    for(const q of states.slice(2))eq([q.far,q.gain,q.cut,q.pan],[closed.far,closed.gain,closed.cut,closed.pan]);
    eq(shots,[]);
    const e=a.events[1];ctx.when=e.t;PLAY[e.what](ctx,e);
    eq(shots,[{id:'door.bang',x:e.x,z:e.z,when:e.t}]);
    // The door model and the room boundary have different z coordinates.
    // At alpha=0 the eye is at the previous body position. The event is
    // on the first rule step after entering the next room, not on contact.
    const past=(f)=>a.samples.find(f).step;
    const feet=past(q=>side*(q.z-a.door.z)<=0),eye=past(q=>q.flat[0][1]<=0);
    const wall=past(q=>side*(q.z-e.z)<=0),room=past(q=>q.room===rooms[1]);
    const tick=Math.ceil(room/lab.m.period)*lab.m.period+1;
    eq([eye,wall,e.step],[feet+1,room,tick]);
    const prior=a.samples[tick-lab.m.period-alarm],now=a.samples[tick-alarm];
    eq([prior.room,now.room],rooms);
    if(desk){
      const b=desk.beats.find(v=>v.step===tick);
      eq([b.room,b.bang,b.t],[rooms[1],[code],e.t]);
      near(b.x,now.x,1e-5);near(b.z,now.z,1e-5);
      eq(desk.events,a.events);
    }
    const angleAtEvent=a.samples[e.step-alarm+1].angles;
    const clocks={feet,eye,wall,room,tick,afterEye:tick-eye};
    const sprint=passage(lab,a);
    eq([sprint.feet,sprint.centre],[feet,eye]);
    routes.push({key,code,side,kind,rooms,start,finish,los:true,states,shots,angleAtEvent,
      clocks,sprint,recording:desk?.key??null});
  }
  const result={sources,matrix:sha(read(raw)),table:sha(read(report)),
    gain:N.place.shut.gain/N.place.door.gain,cut:N.place.shut.cut/N.place.door.cut,
    routes,recordings:browser.map(d=>d.key)};
  if(mode==='make')write(out,JSON.stringify(result)+'\n',{flag:'wx'});
  eq(JSON.parse(read(out)),result);
  console.log('Sight and filter routes',routes.length,'samples',phases.length*routes.length,'compiled lists',ids);
  console.log('Identical sight, live factor changes',result.gain,result.cut,
    'opening angles at bang',Array.from(new Set(routes.map(r=>r.angleAtEvent[0]))));
  console.log('Clocks',Array.from(new Set(routes.map(r=>JSON.stringify(r.clocks)))));
  const runs=routes.map(r=>r.sprint);
  console.log('Full opening, body and eye',Array.from(new Set(runs.map(r=>[r.full,r.feet,r.centre].join('/')))));
  console.log('Running samples',runs.reduce((s,r)=>s+r.steps,0),'minimum horizontal envelope gaps (mm)',
    runs[0].points.map((p,i)=>[p.name,Math.min(...runs.map(r=>r.points[i].lowerMm))]));
  console.log('Door paths SHA-256',sha(read(out)));
}finally{await lab.close();}
process.exit(0);
