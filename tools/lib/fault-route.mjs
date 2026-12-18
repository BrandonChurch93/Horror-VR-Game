// QA 7. One normal first fault per visit, from the desk. The guard may
// run to a waiting point *before* the alarm, then has to run back.
// No teleports, quiet night switches, job fixtures or forcing a wake.
// node tools/lib/fault-route.mjs CHECKOUT [find|out/work/RESULT.json]
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {museum,walker} from './shelter-route.mjs';
import {digest,atBody} from './locker-night.mjs';

const eq=assert.deepEqual;
const back=['staff','workshop','plant','corridor'],dock=['dock','storage','corridor'];
const lure=(who,rooms)=>({who,rooms});
const listener=rooms=>lure('listener',rooms),lamp=rooms=>lure('lamp',rooms);
const normal={dark:false,haze:false,camerasOut:false,pa:false,mask:false,strobe:false,fireDoors:false,water:[],pull:[]};
export const faults={
  J1:{dark:true},J2:{mask:true,pull:[listener(back)]},J3:{haze:true},
  J4:{water:['storage','corridor']},J5:{pull:[lamp(dock),listener(dock)]},
  J6:{strobe:true,pull:[lamp(['armour','corridor'])]},
  J7:{pull:[listener(['antiq','hall','paintings'])]},
  J8:{mask:true,pull:[listener(['paintings','antiq','lobby'])]},
  J9:{pa:true},J10:{fireDoors:true},J11:{camerasOut:true},J12:{water:['rest','lobby']}
};
// Discovery runs may end in a catch. These are inputs, not overrides.
const candidates=[[14,32,92],[44,78,8],[83,127,40],[34,93,111],[9,10,73],[54,13,49],
  [97,5,98],[55,33,61],[54,9,11],[97,49,5],[132,138,28],[55,36,91]];
export const visits=Object.keys(faults).map((code,i)=>({code,seed:candidates[i][0],
  start:['J3','J4'].includes(code)?'J8':i>=8?'J4':null}));
export async function setup(dir){
  const m=await museum(dir),{XR}=await m.pkg.site.load('src/xr/numbers.js');
  m.xr=XR;
  eq(m.data.map.jobs.map(j=>j.code),Object.keys(faults));
  eq(m.data.map.jobs.filter(j=>j.loud).map(j=>j.code),['J4','J5']);
  return m;
}

// Also sampled at each rules callback in the browser. Include the actual
// effects and emitted cues, not just which job the director selected.
export function reading(s){
  const v=s.state(),n=s.night,b=s.body.state;
  return [b.steps,v.t,+b.x.toFixed(5),+b.z.toFixed(5),b.tablet,b.torch,
    v.faults,v.effects,v.doors.shut,v.lit,v.told,
    v.sounds.filter(q=>q.job||q.what==='steps'||q.what==='fire door bangs'),
    n.C.map(c=>[c.id,c.awake,c.node,c.mode,c.station,c.lit])];
}

export function run(m,spec,interrupt=false){
  const {seed,code,start}=spec,{hz,period,g,data}=m,{rules,nav,map}=data,dt=rules.dt;
  const w=walker(m,seed),{s,n,b,step,wait,go,body}=w,shots={},trace=[],steps=[],presses=[];
  const job=id=>map.jobs.find(q=>q.code===id),standing=id=>g.cell(job(id).x,job(id).y);
  const j=job(code),corridor=nav.doors.filter(d=>[d.a,d.b].includes('corridor')).map(d=>d.code);
  const on={...normal,...faults[code]};
  let progress=0,broken=0,worked=0,loud=0;
  const snap=name=>{assert(!Object.hasOwn(shots,name));shots[name]=b.steps;};
  s.onStep((a,e)=>{
    const row=reading(s);trace.push(row);
    const f=n.jobs[0],active=f&&f.fixedAt<0,fx=row[7];
    eq(fx,active?on:normal);eq(row[8],fx.fireDoors?corridor:[]);
    if(f)eq(f.code,code);
    eq(a.filter(q=>q.what==='fault').map(q=>q.job),active?[code]:[]);
    for(const [type,cue] of [['break','fault starts'],['fixed','fault fixed']]){
      eq(a.filter(q=>q.what===cue).map(q=>q.job),e.filter(q=>q.type===type).map(q=>q.job));
    }
    if(active)broken++;
    const pay=f&&f.prog>progress;
    if(pay){eq(f.prog-progress,dt);worked++;progress=f.prog;}
    const l=n.sounds.filter(v=>v.what==='loud job');
    eq(l.length,Number(!!pay&&j.loud));
    if(l.length){eq([l[0].loud,l[0].r,l[0].steady],[true,rules.noise.fixLoud,true]);loud++;}
    for(const q of a.filter(q=>q.what==='fixing'))eq([q.job,q.loud],[code,j.loud]);
    for(const q of a.filter(q=>q.what==='steps')){
      const z=n.sounds.find(r=>r.self&&r.what===q.pace),room=s.roomIds[nav.room[z.node]];
      const wet=fx.water.includes(room),r=rules.listener[{walk:'hearWalk',run:'hearRun',sneak:'hearSneak'}[q.pace]];
      eq([q.wet,z.r],[wet,r*(wet&&q.pace!=='run'?rules.noise.water:1)]);
      if(wet)steps.push([room,q.pace,z.r]);
    }
  });
  const look=(x,y,z)=>step({turn:[Math.atan2(b.x-x,b.z-z)-b.yaw,Math.atan2(y-b.eye,w.away(x,z))-b.pitch]});
  const to=k=>wait(k-b.steps);
  if(start)go(standing(start));
  if(code==='J3')look(46,.35,34);
  const first=atBody(Math.ceil(n.jobTimes[0]/dt)+1);
  to(first-1);eq(n.jobs.length,0);snap('before');
  step();const f=n.jobs[0];
  assert(f&&f.code===code&&f.walk>=rules.jobs.minWalk&&f.prog===0);
  eq(f.brokeAt,n.t);snap('break');
  // Look at the same floor before/after the climate fault without the tablet.
  if(code==='J3'){wait(4*hz);snap('floor');}
  wait(hz/2,{screen:true});snap('alarm');wait(hz/2,{screen:false});
  if(code==='J1'){
    const l=body.switches.find(q=>q.room==='office');go(g.cell(l.x-.65,l.z));
    look(l.x,1.2,l.z);eq(b.focus?.kind,'switch');step({use:true});wait(period);
    assert(s.story.some(q=>q.type==='click'&&q.why==='breaker'));eq(s.state().lit,[]);
  }
  // For the pipe, sprint from Paintings to the Service corridor first.
  if(code==='J4')go(g.cell(25,11.5));
  go(standing(code),on.water.length?'walk':'run');
  look(j.wx,m.xr.fix.jobs[code].height,j.wy);
  wait(2*period-1-b.steps%period);
  eq([b.phase,b.torch,b.focus?.kind,b.focus?.o.code,f.prog],['free',true,'job',code,0]);
  const prompt=b.prompt;
  assert(prompt.includes(code==='J4'?'Turn the wheel valve shut':j.fix)&&!prompt.includes('both hands'));
  snap('red');wait(period);snap('dim');wait(period);snap('ready');
  const hold=until=>{
    const from=b.steps;
    while(f.prog<until){
      assert(b.steps-from<=(j.secs+1)*hz&&b.torch);
      step({use:true});
    }
    presses.push([from,b.steps]);eq(f.prog,until);
  };
  hold(j.secs/2);snap('half');
  if(interrupt){
    // Release well beyond a rules callback and check that the count
    // neither advances nor resets, then resume at the same job.
    wait(hz);eq([f.prog,f.fixedAt,n.P.fixing],[j.secs/2,-1,-1]);snap('pause');
  }
  hold(j.secs);eq(f.fixedAt,n.t);snap('fixed');
  wait(hz);snap('green');wait(hz/2,{screen:true});snap('clear');wait(hz/2,{screen:false});snap('end');
  assert(!s.over&&b.torch&&b.focus?.kind!=='job');
  eq(s.story.filter(q=>q.job).map(q=>[q.type,q.job,q.t]),[['break',code,f.brokeAt],['fixed',code,f.fixedAt]]);
  eq([n.jobs.length,f.prog,worked,broken],[1,j.secs,j.secs/dt,(f.fixedAt-f.brokeAt)/dt]);
  eq(n.t-f.fixedAt,2);
  const bangs=s.story.filter(q=>q.type==='bang').map(q=>q.door);
  if(on.fireDoors){assert(bangs.length&&bangs.every(d=>corridor.includes(d)));eq(corridor.length,8);}
  else eq(bangs,[]);
  eq([...new Set(steps.map(r=>r[0]))].sort(),on.water.slice().sort());
  const wet=[...new Set(steps.map(q=>q.join(' ')))];
  const row={...spec,interrupt,prompt,shots,presses,break:f.brokeAt,fixed:f.fixedAt,walk:f.walk,
    expected:j.secs,worked,loud,broken,bangs,wet,splashes:steps.length,fx:on,stats:w.stats(),trace:digest(trace)};
  return {row,commands:w.commands,trace};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,out]=process.argv.slice(2),m=await setup(dir),rows=[];
  for(const [i,v] of visits.entries()){
    for(const seed of out==='find'?candidates[i]:[v.seed]){
      try{
        const p=run(m,{...v,seed}),q=run(m,{...v,seed},true);
        eq(q.row.fixed-p.row.fixed,1);
        const same=Math.ceil(q.row.shots.half/m.period);
        eq(q.trace.slice(0,same),p.trace.slice(0,same));
        rows.push(p.row,q.row);
        console.log(v.code,seed,p.row.break,p.row.fixed,p.row.worked,p.row.loud,p.row.wet,p.row.bangs);
        break;
      }catch(e){if(out!=='find')throw e;
        console.log(v.code,seed,e.message.slice(0,130),e.stack.split('\n').filter(l=>l.includes('.mjs:')).slice(0,2));}
    }
  }
  m.pkg.site.clean();console.log(rows.length,'traces',digest(rows));
  if(out&&out!=='find'){
    eq(rows.length,24);eq(dirname(resolve(out)),resolve('out/work'));
    writeFileSync(out,JSON.stringify({pin:m.pin,rows})+'\n',{flag:'wx'});
  }
}
