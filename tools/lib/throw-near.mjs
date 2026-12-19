// R464: how sensitive is a result to aim? Two neighbours per moving
// throw, one angular increment either way. Keep all 72 canonical paths
// unchanged. Do not select or reject a neighbour based on its outcome.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {cases,key} from './throw-check.mjs';
import {throwLine,flat,blocked} from './throw-line.mjs';
import {distance,near,wrap} from './xr-shelter-stick.mjs';
import {releaseLab,pair} from './throw-contact.mjs';
import {world} from './throw-skin.mjs';
import {packed} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual;
const [dir,source,path,mode,before,...extra]=process.argv.slice(2);
assert(!extra.length&&path&&['--make','--read','--strict'].includes(mode));
const lab=await releaseLab(dir);
try{
  const old=lab.identity.game===packed.game,sweep=read(source);
  eq(sha(sweep),'5f67e91001d2ff1816e7654aea3e37af18df253c8e9ee170ea4143707bdcf351');
  eq(old,!before);
  const original=before&&read(before);
  const prior=original&&JSON.parse(original);
  if(prior){
    eq(sha(original),'415ee28c41990b1b84451e72d6ecd5943a24c58f70007351f490ecd5bc74f599');
    eq(prior.rows.length,108);
    eq(prior.identity.game,packed.game);eq(prior.identity.manifest,packed.manifest);
    for(const k of ['inventory','grid'])eq(prior.identity[k],lab.identity[k]);
  }
  const rooms=await world(lab,JSON.parse(sweep)),rows=[];
  for(const t of cases.filter(q=>q.kind!=='drop'))for(const side of [-1,1]){
    const r=lab.routes.get(t.code),{item,p}=r,alias=(t.method==='mouse'?'mouse':'xr')+'-'+t.kind;
    const base=item.paths[alias],yaw=wrap(base.yaw+side*Math.PI/72);
    const cmd=throwLine(lab.m,p,item.height,t.method,t.kind,yaw);
    // Only the immutable input plan changes. The game still starts at
    // its desk, walks, takes the object and makes a full controller turn.
    const routes=new Map(lab.routes);
    routes.set(t.code,{...r,item:{...item,paths:{...item.paths,[alias]:cmd}}});
    let rest;
    const probe={mode:'actual',actual:true,add:x=>{assert(!rest);rest=x.actual;}};
    const {a,b,skin,thrown,held}=pair({...lab,routes},t,rooms,probe);
    const x=a.row,y=b.row,u=x.events[0],last=x.flight.at(-1);
    eq([x.events.length,x.voices.length,y.events,y.voices],[1,1,[],[]]);
    eq([x.mark,x.floor,x.due,x.physics,x.beats],[y.mark,y.floor,y.due,y.physics,y.beats]);
    eq([u.step,u.rule.what,x.voices[0].key],[x.due,t.code,'land.'+t.code]);
    eq([u.rule.x,u.rule.y],flat(last).map(n=>+n.toFixed(2)));
    eq(held.length,thrown.length);
    for(const [k,z] of held.entries()){
      eq(z.throws,[]);
      eq(thrown[k],k===(x.due-1)/lab.m.period?{...z,throws:[{i:item.i,x:last[0],y:last[2]}]}:z);
    }
    near(distance(x.velocity,cmd.v),0);
    if(t.method!=='mouse')near(distance(x.thrown.foot,cmd.from),0);
    assert(x.flight.every(v=>!blocked(lab.m,v)));
    const plan={id:key(t),side,yaw,gridStop:cmd.path.stop,start:cmd.from,command:digest(cmd),
      prefix:digest(a.commands.filter(f=>f.step<=x.mark)),mark:x.mark};
    const reference=prior?.rows[rows.length];
    if(prior)eq(plan,reference.plan);
    if(old){
      eq(x.flight.length,cmd.path.samples.length);
      for(const [k,v] of x.flight.entries())near(distance(v,cmd.path.samples[k]),0);
    }
    const motion=digest(x.flight),hit=skin.hits>0,gap=rest.worst>.00001;
    const changed=old?false:motion!==reference.motion;
    const regression=!!reference&&!reference.hit&&!reference.gap&&changed;
    near(distance(rest.at,last),0,.00001);
    const row={plan,motion,last,hit,first:skin.witnesses[0]??null,contact:skin.proof,
      gap,worst:rest.worst,changed,regression,pair:[digest(a),digest(b)],rest:digest(rest)};
    if(t.method==='right'){
      const left=rows.find(v=>v.plan.id===key({...t,method:'left'})&&v.plan.side===side);
      eq([row.motion,row.contact,row.rest],[left.motion,left.contact,left.rest]);
    }
    rows.push(row);
    if(hit||gap||regression)console.log('Neighbour',plan.id,side,hit?'contact':'clear',
      row.first?.mesh??'-',rest.worst.toFixed(6),regression?'changed clear control':'');
  }
  eq(rows.length,108);
  const count=f=>rows.filter(f).length;
  const stats={n:rows.length,contact:count(v=>v.hit),unsupported:count(v=>v.gap),
    openHits:count(v=>v.hit&&v.plan.id.endsWith('-open')),wallHits:count(v=>v.hit&&v.plan.id.endsWith('-wall')),
    stoppedOnGrid:count(v=>v.plan.gridStop!==null),changed:count(v=>v.changed),changedClear:count(v=>v.regression)};
  const record={identity:lab.identity,stepDegrees:2.5,control:original?sha(original):null,stats,rows};
  console.log('Neighbouring aims',JSON.stringify(stats));
  const bytes=Buffer.from(JSON.stringify(record)+'\n');
  if(old){
    eq(sha(bytes),'415ee28c41990b1b84451e72d6ecd5943a24c58f70007351f490ecd5bc74f599');
    eq(rows.filter(v=>v.hit&&v.plan.gridStop===null).map(v=>[v.plan.id,v.plan.side,v.first.mesh]),
      [['N29-left-wall',1,'lobby_plaster'],['N29-right-wall',1,'lobby_plaster'],['N29-mouse-wall',-1,'lobby_plaster']]);
  }
  if(mode==='--make')write(path,bytes,{flag:'wx'});
  assert(read(path).equals(bytes));console.log('Neighbour receipt SHA-256',sha(bytes));
  if(mode==='--strict'&&(stats.contact||stats.unsupported||stats.changedClear))process.exitCode=2;
}finally{await lab.close();}
