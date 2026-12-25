// R679. Compare observed time, controls, movement, alerts and all three
// hunters against a separate body and rule replay of the two X presses.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz,per,dt} from './listener-walk.mjs';
import {casework} from './spill-replay.mjs';
import {matchPlay} from './lattice-check.mjs';
import {actors,display} from './hasp-check.mjs';
import {open as previous} from './vitrine-run.mjs';
import {open,program,commands} from './lockstep-run.mjs';
import {layers,marks,tape,presses} from './lockstep-live.mjs';

const eq=assert.deepStrictEqual;
const awake=t=>t<30?[]:t<270?['lamp']:t<530?['lamp','listener']:['statue','lamp','listener'];
const on=k=>k>=presses[0]&&k<presses[1];
const at=(v,k)=>{const r=v.log.find(x=>x.game.steps===k);assert(r,'missing '+k);return r;};
const last=36135;
const packet=r=>[r.game.steps,r.game.tablet,r.controls.left.buttons[1],
  r.cabinet.parts[1].held,r.cabinet.parts[1].takes,r.cabinet.parts[1].lets,
  r.alerts[2].worked,r.lampCase.set,r.actors[0].mode,r.prompt];

function readPackets(v,p){
  eq([v.before,v.first.phase,v.first.night,v.first.seed,v.first.player.room,v.first.step,v.first.faults],
    [{phase:'title',night:0},'night',1,12,'office',0,[]]);
  eq([v.device,v.query,v.mode,v.interruption??null,v.log.length,v.beats.length],
    ['Meta Quest 3',p.query,'secure',null,p.rows.length,2418]);
  eq([hz,per,dt,p.rows.length,p.commands,p.program,hash(v.log.map(r=>r.controls))],
    [60,15,.25,1235,commands,program,commands]);
  const shots=new Map(v.shots.map(s=>[s.index,s])),clock=v.log[2].clock;
  eq(shots.size,marks.length);
  let frame=v.log[0].count,k=-hz,readbacks=0;
  for(const [i,r] of v.log.entries()){
    const a=p.rows[i],s=shots.get(i),label='packet '+i;
    k+=a.n;const n=Math.max(0,k),ticks=Math.ceil(n/per);
    eq([p.timeline[i].i,p.timeline[i].k,r.i,r.clock,r.count,r.game.steps,r.asked,r.nightSteps,r.phase],
      [i,n,i,clock+k,frame,n,n,n,i<2?'title':'night'],label);
    eq([r.source,r.tier,r.present,r.seen,r.views,r.wish.hands,r.light,r.catch,r.reports],
      ['VR sticks and hands','quest',true,'visible',2,2,'right',null,[]],label);
    if(i>=2)eq([r.rule,r.t,r.result,r.actors.map(c=>c.id)],[ticks,Math.max(0,ticks-1)*dt,null,['statue','lamp','listener']],label);
    if(!s){frame++;continue;}
    eq([s.step,s.clock,s.label,s.draw.step,s.draw.mode,s.frames[0].draws,s.actor],
      [k,r.clock,'step-'+k,k,'moving',r.draws,0],label);
    eq(s.frames.map(f=>f.mode),layers(s));
    const past=new Map();
    for(const f of s.frames){
      eq([f.frame,f.draws.error,f.draws.omit,f.draws.skipped,f.gl.length],[frame++,0,false,0,2],label);
      assert(f.draws.canvas>0);
      if(f.copy!==null){
        const o=past.get(f.copy);assert(o&&o.copy===null);eq([o.rgb,o.gl],[f.rgb,f.gl],label);
      }
      past.set(f.mode,f);readbacks++;
    }
    eq(past.get('held').rgb,s.frames.at(-1).rgb);
  }
  const r=v.log.at(-1);
  eq([k,r.t,r.game.phase,r.player.room,r.game.tablet],[36259,604.25,'free','antiq',false]);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  return readbacks;
}

function hand(v,ref){
  const poses=new Map(ref.cabinet.map(q=>[q.k,q])),rows=[];
  for(const r of v.log){
    const k=r.game.steps;if(k<36030)continue;
    const id='case at '+k,q=poses.get(k),c=r.cabinet,j=r.alerts[2];
    eq([j.code,j.worked,j.fixedAt,r.lampCase.set,c.broken,c.use,c.turn],
      ['J7',q.work,q.fixed,q.light,q.fixed<0,q.part.use,q.part.turn],id);
    for(const [i,x] of c.parts.entries()){
      const t=q.part.parts[i];
      for(const field of ['body','kind','role','held','takes','lets'])eq(x[field],t[field],id+' '+field);
      for(const field of ['value','angle'])assert(Math.abs(x[field]-t[field])<1e-9,id+' '+field);
    }
    const key=c.parts[1];
    assert(Math.abs(key.turned-q.part.parts[1].turned)<3e-5,id+' roll');
    if(k>=36046&&k<=last){
      eq([r.controls.left.buttons[4],r.controls.left.buttons[1],r.game.tablet,r.onGlove,
        c.parts[0].held,key.held,c.use,key.takes,key.lets,r.game.focus],
        [+presses.includes(k),1,on(k),true,false,true,true,1,0,{kind:'job',i:6}],id);
      eq(r.prompt,'Turn the key until the light is green ('+(3-j.worked).toFixed(1)+' s)',id);
      rows.push(packet(r));
    }
    if(k>last)eq([key.held,key.takes,key.lets,key.value,j.worked,j.fixedAt,r.lampCase.set,r.prompt],
      [false,1,1,90,3,602.25,'#30d060',null],id);
  }
  eq([at(v,36030).cabinet.parts[0].held,at(v,36033).cabinet.use,at(v,36045).cabinet.use],
    [true,false,false]);
  eq(v.beats.filter(b=>b.step>=36046&&b.step<=last).map(b=>[b.step,b.input.fix,b.input.tablet,b.progress[2][1]]),
    [36060,36075,36090,36105,36120,36135].map((k,i)=>[k,2,on(k),1.75+i*.25]));
  eq(at(v,36213).tabletWords.sheet,'Nothing broken right now.');
  return rows;
}

// Separate the effects of the new X edges from the placement trial.
function baseline(v){
  const old=previous('old').visits.secure,now=new Map(v.log.slice(2).map(r=>[r.game.steps,r]));
  const changed=[],different=[],switches=[],subdivided=[];
  const was=new Map(old.log.slice(2).map(r=>[r.game.steps,r]));
  for(const r of old.log.slice(2)){
    const k=r.game.steps,b=now.get(k);assert(b);
    const fields=['x','z','yaw','pitch','pace','torch','phase','cam'];
    for(const j of fields)eq(b.game[j],r.game[j],k+' '+j);
    if(r.game.tablet!==b.game.tablet)changed.push(k);
    if(r.prompt!==b.prompt)different.push(k);
    if(k>=36030){
      let expected=r.cabinet;
      if(k===36096||k===36111){
        // knob.step samples the demand before the part advances. A new X
        // transition splits these five steps into 1+1+3. Check both entry
        // readings against their actual preceding angles, never the exit.
        const demand=(row,log,n)=>{
          eq(row.controls.n,n);
          const key=row.cabinet.parts[1],prior=log.get(k-n).cabinet.parts[1];
          eq([prior.held,key.held,key.from,key.sweep],[true,true,0,-90]);
          eq(key.wanted,prior.angle);
          return key.wanted;
        };
        const a=demand(r,was,5),z=demand(b,now,3);
        assert(Math.abs(z-a+2.4)<1e-9);
        subdivided.push([k,a,z]);
        expected={...expected,parts:[expected.parts[0],{...expected.parts[1],wanted:z}]};
      }
      eq([b.cabinet,b.alerts,b.lampCase],[expected,r.alerts,r.lampCase],String(k));
    }
  }
  for(const [i,b] of v.beats.entries()){
    const a=old.beats[i];
    if(a.input.tablet!==b.input.tablet)switches.push(b.step);
    eq({...b.input,tablet:a.input.tablet},a.input,'X alone at '+b.step);
    eq([b.jobs,b.progress],[a.jobs,a.progress]);
  }
  eq(switches,[36060,36075,36090]);
  eq(changed,old.log.filter(r=>on(r.game.steps)).map(r=>r.game.steps));
  eq(different,[]);
  eq(subdivided.map(x=>x[0]),[36096,36111]);
  eq(v.beats.map(b=>b.witness.cast),old.beats.map(b=>b.witness.cast));
  return {old:old.log.length,changed,switches,different,subdivided,
    sameActors:hash(old.beats.map(b=>b.witness.cast))===hash(v.beats.map(b=>b.witness.cast))};
}

export function compare(a,b){
  const moved=[],different=[];
  for(const key of ['device','before','first','final','beats','cameras','iwer','query','commands','program','card','version'])
    eq(hash(a[key]),hash(b[key]),key);
  const normalized=v=>v.log.map(r=>{
    const {clock,count,board,inside,...fields}=r;
    const state={...fields,clock:clock-v.log[0].clock,count:count-v.log[0].count};
    if(r.game.focus?.kind!=='job'||r.game.focus.i!==6||!r.prompt)return {...state,board,inside};
    eq([r.game.phase,r.phase,r.said,r.alerts[2].code,r.alerts[2].fixedAt],['free','night','','J7',-1]);
    const {x,y,z,yaw,...style}=board;
    return {...state,style};
  });
  const x=normalized(a),y=normalized(b);eq(x.length,y.length);
  for(const [i,r] of x.entries()){
    const k=a.log[i].game.steps;
    if(hash(r)!==hash(y[i])){
      assert.fail('packet '+i+' step '+k+' changed '+Object.keys(r).filter(j=>JSON.stringify(r[j])!==JSON.stringify(y[i][j])).join('/'));
    }
    if(hash(a.log[i].board)!==hash(b.log[i].board))moved.push(k);
  }
  for(const [i,s] of a.shots.entries()){
    const t=b.shots[i],k=s.step;
    for(const key of ['step','index','actor','head','letters','gap'])eq(s[key],t[key],k+' '+key);
    for(const key of ['eyes','faces','strip','tiles','card','drawn','camera','prompt'])eq(s.draw[key],t.draw[key],k+' '+key);
    const active=moved.includes(k);
    for(const [j,f] of s.frames.entries()){
      const g=t.frames[j];eq(f.mode,g.mode);
      if(!active||/^(bare|clear)/.test(f.mode))eq([f.rgb,f.gl],[g.rgb,g.gl],k+' '+f.mode);
    }
    if(s.frames[0].rgb!==t.frames[0].rgb){assert(active);different.push(k);}
  }
  return {different,moved,states:hash(x),rules:hash(a.beats),cameras:hash(a.cameras)};
}
export async function verify(id){
  const a=await open(id),v=a.visit,p=tape(),frames=readPackets(v,p);
  const base=baseline(v),paired=id==='trial'?compare((await open('game')).visit,v):null;
  const {api}=await engine(),ref=await casework(api,p);
  eq([ref.summary.steps,ref.summary.t,ref.summary.calls,ref.summary.tape,ref.frames.length],
    [36259,604.25,2418,commands,p.rows.length-2]);
  const {orders,errors,events,clipped}=matchPlay(v,p,ref,awake);
  eq(orders,[[4440,74,19],[7290,121.5,6],[21390,356.5,21]]);
  const rows=hand(v,ref),world=actors(v,ref),shutter=display(v);
  const after=events.filter(e=>e.step>=35000&&e.type!=='aware').map(e=>[e.step,e.type,e.who??e.job??null]);
  console.log('Control without X vs with X',JSON.stringify(base));
  console.log('Last actions',JSON.stringify(after),'clipping',JSON.stringify(clipped));
  console.log('Key',JSON.stringify(rows.filter(([k])=>marks.includes(k))));
  console.log('Camera 2',shutter.times.filter(k=>k>35000).join(','),shutter.readbacks);
  if(paired)console.log('Only board placement',JSON.stringify(paired));
  const report={id,archive:a.digest,packets:v.log.length,beats:v.beats.length,frames,base,paired,errors,
    orders,after,clipped,body:ref.summary.body,rules:ref.summary.rules,rows,world,shutter};
  console.log('Checked',id,v.log.length,v.beats.length,frames,hash(report));
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [id,...args]=process.argv.slice(2);eq(args,[]);await verify(id);
}
