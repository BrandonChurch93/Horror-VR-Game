// R413. Independent replay of the nine drop pairs, not a headset or a balance run.
// Use the game's body, session, map and paths, not the producing test. Nothing
// below calls its code. The optional saved report is compared AFTER fresh play.
// node tools/lib/grab-neighbour-check.mjs GAME [--record JSON] [--save NEW.json.gz]
import q from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {gzipSync,gunzipSync} from 'node:zlib';
const {values:opts,positionals}=parseArgs({allowPositionals:true,options:{record:{type:'string'},save:{type:'string'}}});
q.equal(positionals.length,1);
const root=resolve(positionals[0]),file=p=>resolve(root,p),json=p=>JSON.parse(read(file(p)));
const lib=p=>import(pathToFileURL(file(p)).href);
const sha=b=>createHash('sha256').update(b).digest('hex');
const bodyHash=sha(read(file('src/game/body.js')));
const {loadWorld}=await lib('tools/lib/world-node.mjs');
const {makeBody}=await lib('src/game/body.js');
const {blankIntent}=await lib('src/game/input.js');
const {openSession}=await lib('src/game/session.js');
const {createSim}=await lib('src/sim/night.js');
const {BODY_DT}=await lib('src/core/time.js');
const map=json('data/map.json'),rules=json('config/rules.json');
const world=loadWorld(file('data'),{losTable:false,keep:1500});
const {nav,sight}=world,sim=createSim(world),free=new Uint8Array(read(file('data/free.u8')));
rules.wakes.fill(1e6);
const body=makeBody({nav,sight,map,rules,free}),s=body.state;
const loose=body.makers.filter(m=>m.canThrow);
q.equal(loose.length,9);
q.deepEqual(loose.map(m=>m.code),map.noise.filter(m=>m.throw).map(m=>m.code));
const code=i=>i<0?'nothing':body.makers[i].code;
const round=(v,n=2)=>+v.toFixed(n),at=(p,n=2)=>p.map(x=>round(x,n));
const pos=m=>[m.x,m.z],dist=(p,t)=>Math.hypot(p[0]-t[0],p[1]-t[1]);
const directions=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
const still=[0,0],tick=()=>{
  const i=blankIntent(),k=s.steps;
  i.flashlight=false;i.pace='still';
  // Match the supplied test stimulus, not a pose measured from hardware.
  i.hand=[s.x-Math.sin(s.yaw)*.35+.03*Math.sin(k*.4),1.1+.02*Math.cos(k*.3),
    s.z-Math.cos(s.yaw)*.35+.03*Math.cos(k*.5)];
  return i;
};
let input,session;
function step(fields={}){
  const k=s.steps;
  input=Object.assign(tick(),fields);
  session.step();
  q.equal(s.steps,k+1);q(!session.over);
}
const nodeOf=m=>[nav.x[m.node],nav.y[m.node]];
function place(p,face){
  q(body.put(...p,...face));q.deepEqual(pos(s),p);
}
function drop(a,b){
  input=blankIntent();
  session=openSession({sim,nav,map,rules,seed:1,body,source:{read:()=>input}});
  q(!a.broken&&!b.broken&&!a.air&&!b.air);q.equal(s.holding,-1);
  place(nodeOf(a),pos(a));step({grab:true});q.equal(s.holding,a.i);
  place(nodeOf(b),pos(b));
  for(let k=0;k<3;k++)step();
  const {yaw}=s;
  step({throw:{dir:[-Math.sin(yaw),.25,-Math.cos(yaw)],speed:0}});
  q(a.air);q.equal(s.holding,-1);
  for(let k=0;k<120&&a.air;k++)step();
  q(!a.air&&!b.air&&!b.broken);q.equal(a.y,0);q.equal(a.broken,a.kind==='shatter');
  return {where:pos(a),other:pos(b),broken:a.broken,landed:s.steps};
}
function* grid([x,z],radius){
  for(let a=-radius;a<=radius+1e-9;a+=.3)for(let b=-radius;b<=radius+1e-9;b+=.3){
    const p=[x+a,z+b];
    if(body.ok(...p))yield {p,r:Math.hypot(a,b)};
  }
}
const pairs=[],trials=[],singles=[],switches=[],pristineSwitches=[],changed=[];
const count=(o,k)=>o[k]=(o[k]??0)+1;
function inspectBroken(a,b,rest){
  const {where}=rest;
  const rows=[];
  for(const {p,r} of grid(where,a.take)){
    if(r>a.take||!(r<.4||body.clearLine(...p,...where)))continue;
    const attempts=[];
    // Use a fresh session for each side. Reclassify the one landed object in
    // memory in the counterfactual; this does NOT edit the resolver or a file.
    for(const intact of [false,true]){
      q.deepEqual(drop(a,b),rest);place(p,where);q(a.broken);
      if(intact)a.broken=false;
      const named=body.takeable();
      q.equal(s.holding,-1);
      step({grab:true});q.deepEqual(pos(s),p);
      const taken=s.holding;q.equal(taken,named);
      q([-1,a.i,b.i].includes(taken));
      if(!intact){
        q.notEqual(taken,a.i);q(a.broken);q.deepEqual(pos(a),where);q.equal(a.y,0);
      }
      attempts.push({named:code(named),taken:code(taken)});
    }
    if(attempts[1].taken!==a.code)q.deepEqual(attempts[1],attempts[0]);
    rows.push({p,cm:r*100,broken:attempts[0],intact:attempts[1]});
  }
  q(rows.length>0);q(rows.some(r=>r.broken.taken===b.code));
  q(rows.some(r=>r.intact.taken===a.code));
  q.equal(new Set(rows.map(r=>r.p.join(':'))).size,rows.length);
  const summary=key=>{
    const gave={};for(const r of rows)count(gave,r[key].taken);
    const example=r=>r?{at:at(r.p),cmFromIt:round(r.cm,1),...r[key]}:null;
    return {broke:true,lies:at(where),reachCm:round(a.take*100,1),places:rows.length,rows:rows.length,
      named:rows.filter(r=>r[key].named===a.code).length,taken:gave[a.code]??0,namedIsNotTaken:0,gave,
      example:example(rows[0]),exampleOfItNamed:example(rows.find(r=>r[key].named===a.code))};
  };
  singles.push({carried:a.code,to:b.code,rest,rows,actual:summary('broken'),control:summary('intact')});
}
function inspectWhole(a,b,rest){
  const {where,other}=rest;
  const mid=where.map((c,i)=>(c+other[i])/2);
  const inReach=(m,p)=>{
    const d=dist(pos(m),p);return d<=m.take&&(d<.4||body.clearLine(...p,...pos(m)));
  };
  for(const {p} of grid(mid,1.2))for(const way of [still,...directions]){
    const move={move:way,pace:way===still?'still':'run'};
    function once(warm){
      q.deepEqual(drop(a,b),rest);place(p,other);
      const first=code(body.takeable()),both=inReach(a,p)&&inReach(b,p);
      let twin,atEnd;
      if(warm){
        // The original trial first moves without a grab, then puts only the
        // feet back. This can break a neighbour and is not a fresh trial.
        step(move);atEnd=pos(s);twin=code(body.takeable());place(p,other);
      }
      const named=code(body.takeable()),knocked=body.makers.filter(m=>m.broken).map(m=>m.code);
      step({...move,grab:true});
      const end=pos(s),taken=code(s.holding);
      if(warm){q.deepEqual(end,atEnd);q.equal(taken,twin);}
      if(way===still){q.deepEqual(p,end);q.equal(named,taken);}
      return {first,named,taken,end,both,knocked,brokenAfter:body.makers.filter(m=>m.broken).map(m=>m.code)};
    }
    const repeated=once(true),fresh=once(false);
    q.deepEqual(repeated.end,fresh.end);q.equal(repeated.first,fresh.first);q.equal(fresh.first,fresh.named);
    const row={carried:a.code,to:b.code,from:p,way,repeated,fresh};trials.push(row);
    if(repeated.named!==fresh.named||repeated.taken!==fresh.taken)changed.push(row);
    const distances=t=>({['cmTo'+a.code]:round(dist(where,t)*100),['cmTo'+b.code]:round(dist(other,t)*100)});
    for(const [result,save] of [[repeated,switches],[fresh,pristineSwitches]]){
      const {named,taken,end}=result;
      if(named===taken||named==='nothing'||taken==='nothing')continue;
      q.notEqual(way,still);q.deepEqual(new Set([named,taken]),new Set([a.code,b.code]));
      q(dist(p,end)<=rules.player.run*BODY_DT+1e-9);
      save.push({carried:a.code,to:b.code,pace:move.pace,way,from:at(p,4),feetEndAt:at(end,4),
        wentCm:round(dist(p,end)*100),namedBeforeTheStep:named,takenInTheStep:taken,
        before:distances(p),after:distances(end),reachCm:{[a.code]:round(a.take*100,1),[b.code]:round(b.take*100,1)}});
    }
  }
}
for(const [i,b] of loose.entries()){
  const a=loose[(i+1)%loose.length],rest=drop(a,b);
  pairs.push({carried:a.code,to:b.code,lies:at(rest.where),broke:rest.broken,inTheAir:false,
    apartCm:round(dist(rest.where,rest.other)*100,1)});
  if(rest.broken)inspectBroken(a,b,rest);else inspectWhole(a,b,rest);
}
const total=singles.reduce((r,g)=>{
  const n=g.actual.rows;
  r.places+=n;r.ignored+=g.actual.gave.nothing??0;r.neighbour+=g.actual.gave[g.to];
  r.broken+=g.actual.taken;r.reclassified+=g.control.taken;
  return r;
},{places:0,ignored:0,neighbour:0,broken:0,reclassified:0});
const diff={names:changed.filter(t=>t.fresh.named!==t.repeated.named).length,
  grabs:changed.filter(t=>t.fresh.taken!==t.repeated.taken).length,
  priorBreak:changed.filter(t=>t.repeated.knocked.includes(t.to)).length};
const group=rows=>{const obj={};for(const r of rows)count(obj,r.namedBeforeTheStep+' to '+r.takenInTheStep);return obj;};
const summary={bodyHash,pairs:singles.length,total,whole:trials.length,warm:group(switches),
  fresh:group(pristineSwitches),different:changed.length,diff};
console.log(JSON.stringify(summary));
for(const g of singles)console.log(g.carried,'beside',g.to,JSON.stringify(g.actual.gave),'reclassified',JSON.stringify(g.control.gave));
if(changed.length)console.log('First order effect',JSON.stringify(changed[0]));
q.equal(total.places,total.neighbour+total.ignored);q.equal(total.broken,0);
q.equal(singles.length,5);q.equal(trials.length,1062);
const output={summary,pairs,broken:singles,whole:trials,switches,pristineSwitches};
if(opts.save){
  const b=Buffer.from(JSON.stringify(output)+'\n');
  writeFileSync(opts.save,gzipSync(b),{flag:'wx'});q(b.equals(gunzipSync(read(opts.save))));
  console.log('Saved new individual attempts, uncompressed SHA-256',sha(b));
}
if(opts.record){
  const bytes=read(opts.record),record=JSON.parse(bytes);
  q.equal(sha(bytes),'81bad38607f78fa6f133f6e0a4a0bbeb878caa003dd0cc5e62cf56d37709a424');
  q.equal(bodyHash,'18036c0d6aa923fba360fd48c3e939232c2529eb5d602b865912421953b90cb4');
  function match(record){
    const {two,flight}=record.takeable,checks=record.checks;
    q(record.pass);q.equal(checks.length,30);q(checks.every(c=>c.ok===true));
    q.deepEqual(two.pairs.map(({carried,to,lies,broke,inTheAir,apartCm})=>({carried,to,lies,broke,inTheAir,apartCm})),pairs);
    q.deepEqual(checks[18].pairs,two.pairs);
    q.equal(two.trials,trials.length);q.equal(two.brokenRows,total.places);
    q.deepEqual(two.pairs.filter(r=>r.broke).map(r=>r.broken),singles.map(g=>g.actual));
    const pack=(g,key)=>({carried:g.carried,to:g.to,...g[key]});
    q.deepEqual(checks[19].broke,singles.map(g=>pack(g,'actual')));
    q(!two.brokenControl.failed);
    q.deepEqual(two.brokenControl.pairs,singles.map(g=>pack(g,'control')));
    q.deepEqual(checks[20].control,two.brokenControl.pairs.map(({gave,example,...row})=>row));
    q.equal(checks[21].count,switches.length);q.equal(two.otherThing,switches.length);
    q.equal(checks[18].aStepChangedWhichOfTheTwo,switches.length);
    q.deepEqual(checks[21].first,switches[0]);q.deepEqual(two.otherThingAt,switches);
    q.deepEqual(flight.things.map(r=>r.code),loose.map(m=>m.code));
    for(const [i,t] of flight.things.entries()){
      q(t.airSteps>0&&t.stoodBeside>0&&t.landed.stood);q.equal(t.namedInTheAir,0);q.equal(t.grabInTheAir,0);
      q.equal(t.landed.broken,loose[i].kind==='shatter');
      q.equal(t.landed.took,t.landed.broken?-1:loose[i].i);
    }
  }
  match(record);
  const faults=[t=>delete t.pairs[1].broken,t=>t.pairs[1].broken.rows--,t=>t.pairs[1].broken.named++,
    t=>t.brokenControl.pairs.pop(),t=>t.brokenControl.pairs[0].taken=0,
    t=>t.otherThingAt[0]=t.otherThingAt[1],t=>t.otherThingAt[0].feetEndAt.reverse()];
  for(const mutate of faults){
    const copy=structuredClone(record);mutate(copy.takeable.two);q.throws(()=>match(copy),q.AssertionError);
  }
  console.log('Matched saved pair counts, examples and switches; corrupted record controls rejected:',faults.length);
}
