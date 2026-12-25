// R694. A projected bulb, a foreground object and a visible actor are
// three different things. Compare masks at a locked pose using both
// buffers in each pair. Never call an omission layer a player's view.
import assert from 'node:assert/strict';
import {hash,sha} from './listener-walk.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {pair} from './bellwire-eyes.mjs';
import {cut,from} from './bolt-route.mjs';
import {probes,ages,tests} from './wick-live.mjs';
const eq=assert.deepStrictEqual,n=640,both=[0,1];
const differs=(a,b,j)=>a[j]!==b[j]||a[j+1]!==b[j+1]||a[j+2]!==b[j+2];
const compact=x=>[x.changed,x.strong,x.projected,x.inside,x.headStrong];

// Count gains, losses and changed shading separately. In particular,
// a fade can repaint every pixel of a model without exposing its head.
export function masks({s,b},e,name,base){
  const whole=b[name],empty=b[name+'Lamp'],head=s.lantern.head[e];
  const probe=compareEye(whole,empty,n,e,head);
  let gained=0,lost=0,repainted=0,kept=0,surface=0;
  for(let y=0;y<n;y++)for(let j=3*n*(2*y+e),stop=j+3*n;j<stop;j+=3){
    const a=differs(b.live,b.noLamp,j),c=differs(whole,empty,j),d=differs(b.live,whole,j);
    if(d)surface++;
    if(a&&c){
      kept++;
      if(d||differs(b.noLamp,empty,j))repainted++;
    }else if(a)lost++;else if(c)gained++;
  }
  eq([kept+lost,kept+gained,probe.projected],[base.changed,probe.changed,base.projected]);
  assert(repainted<=kept&&probe.headStrong<=probe.inside&&probe.inside<=probe.projected);
  return {surface,gained,lost,repainted,actor:compact(probe)};
}
export function faces(s){
  const {steel,plate,case:back}=s.faces;
  eq([steel.length,plate.length,back.length],[60,10,10]);
  for(const a of [steel,plate,back]){
    assert(a.every((x,j)=>Number.isInteger(x)&&x%3===0&&x>=0&&x<882&&(!j||x>a[j-1])&&steel.includes(x)));
  }
  assert(plate.every(x=>!back.includes(x)));
  return hash(s.faces);
}
export function frame(a,p){
  const {s,r,b}=a,age=s.age??0,why='H6 +'+age;
  eq([s.step,r.catch.steps,r.actors[1].id,r.views,r.game.hidden,r.game.phase,r.hide.on],
    [cut,age,'lamp',2,5,'entering',false],why);
  eq(s.frames.map(f=>[f.mode,f.rgb]),Object.entries(b).map(([k,v])=>[k,sha(v)]),why);
  assert(b.live.equals(b.held)&&b.live.equals(b.again),why);
  const q=pair(a,p,p.windows,from);
  const inspect=tests.includes(age),o=s.occluders;
  eq([q.age,q.phase,q.cut,!!o,!!s.faces],[age,'caught',age===85,inspect,inspect],why);
  if(inspect){
    eq([o.panel,o.edge,o.lining],[false,false,false],why);
    eq(o.opacity,r.veil.dark,why);
    assert(!r.veil.dark||o.fade);
  }
  const eyes=both.map(e=>{
    const full=q.lantern.eyes[e],base=compareEye(b.live,b.noLamp,n,e,s.lantern.head[e]);
    eq(compact(base),compact(full),why);
    const marks={};
    if(inspect){
      for(const key of probes)marks[key]=masks(a,e,key,base);
      for(const name of ['pull','lining',...!r.veil.dark?['fade']:[]]){
        assert(b.live.equals(b[name])&&b.noLamp.equals(b[name+'Lamp']),why+' '+name);
      }
    }
    return {actor:compact(base),bulb:full.aim.centre,box:full.box,marks};
  });
  return {age,dark:q.fade,occluders:o??null,metal:inspect?faces(s):null,
    head:r.catch.aim?.head??null,bulb:s.lantern.bulb,eyes};
}
export function trace(a,p,verbose=false){
  const frames=a.observations.filter(o=>o.s.step===cut);
  const rows=frames.map(o=>frame(o,p)),scan=rows.filter(r=>r.age<=22),checked=scan.filter(r=>r.metal);
  eq(rows.map(r=>r.age),[0,...ages]);
  eq([scan.length,checked.map(r=>r.age),new Set(checked.map(x=>x.metal)).size],[23,tests,1]);
  const first=(fn,series=scan)=>both.map(e=>series.find(r=>fn(r.eyes[e]))?.age??null);
  const entry={bulb:first(x=>x.bulb==='inside'),projected:first(x=>x.actor[2]>0),
    model:first(x=>x.actor[0]>0),inside:first(x=>x.actor[3]>0),strong:first(x=>x.actor[4]>0)};
  const sensitivity=Object.fromEntries(probes.map(key=>[key,{
    tested:tests,visible:first(x=>x.marks[key].actor[0]>0,checked),head:first(x=>x.marks[key].actor[4]>0,checked),
    gain:first(x=>x.marks[key].gained>0,checked),
    total:both.map(e=>['surface','gained','lost','repainted'].map(k=>
      checked.reduce((sum,x)=>sum+x.eyes[e].marks[key][k],0)))
  }]));
  if(verbose){
    for(const x of rows)console.log('Wick eyes',x.age,x.dark,...x.eyes.map(m=>
      [m.bulb,...m.actor,...probes.map(k=>m.marks[k]?.gained)].join('/')));
    console.log('First',JSON.stringify(entry));
    console.log('Sensitivity',JSON.stringify(sensitivity));
    console.log('At twelve',JSON.stringify(rows[12]));
  }
  return {entry,sensitivity,rows,stamp:hash(rows)};
}
