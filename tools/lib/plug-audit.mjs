// node tools/lib/plug-audit.mjs [--arc] OLD NEW write|read FILE DIRECTORY ...
// Order: old late L R, old snap L R, new late L R, new snap L R,
// then the original and new keyboard visits. "read" takes no directories.
// A prefix is allowed only in "inspect" mode and cannot produce a receipt.
// With --arc the control is the fixed plug build. Insert the L R arc
// visits before each build's L R late and snap plug visits.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {sha,digest} from './locker-night.mjs';
import * as builds from './comfort-release.mjs';
import {plan,visit as keys} from './pa-check.mjs';
import {controller,rules,reference,visit} from './plug-check.mjs';
import {delta} from './case-meter.mjs';

const hinge=process.argv[2]==='--arc';
const [oldGame,game,mode,file,...args]=process.argv.slice(hinge?3:2),eq=assert.deepEqual;
const tests=hinge?['arc','late','snap']:['late','snap'],count=tests.length*4+2;
const survey=mode==='inspect',check=mode==='read',home=resolve('out/work');
assert(survey||check||mode==='write');if(check)eq(args,[]);
const inputs=check?JSON.parse(read(file)).inputs:args;
eq(new Set(inputs.map(v=>resolve(v))).size,inputs.length);
assert(survey?inputs.length>0&&inputs.length<=count:inputs.length===count);
for(const v of [oldGame,game,file,...inputs])if(v!=='-')eq(dirname(resolve(v)),home);
const old=await plan(oldGame,hinge?builds.pulled:builds.signalled);
const now=game==='-'?null:await plan(game,hinge?builds.swung:builds.pulled);
if(!survey||inputs.length>tests.length*2)assert(now);
if(now){
  eq(now.row,old.row);eq(now.trace,old.trace);eq(now.commands,old.commands);
  eq(now.m.xr.fix,old.m.xr.fix);
  eq([now.m.xr.fix.grip,now.m.xr.fix.hold,now.m.xr.fix.slack],[.12,.2,.03]);
}
const visits={},pairs={},guards=[],cache=new Map(),hands=['left','right'];
let version,card;
const record=(key,v)=>{
  const m=visits[key]=v.metadata;
  version??=m.version;card??=m.card;eq([m.version,m.card],[version,card]);
  console.log('VERIFIED',key,m.session,'requests',m.requests,'rules',m.rules,'draws',m.draws,
    m.controller??m.trace,m.signals?.park??'');
};
const bad=(key,fn)=>{assert.throws(fn,undefined,key);guards.push(key);};
const measure=a=>a.history.hand.map(s=>[s.tag,s.k,s.n,s.grab,s.grip,s.xyz,s.body,s.lightAt]);
function match(a,b){
  const arc=a.a.test==='arc',unchanged=hinge&&!arc;
  eq(a.a.query,b.a.query);eq(a.a.inputs,b.a.inputs);eq(a.a.device,b.a.device);
  eq(a.a.entry,b.a.entry);eq(a.a.path,b.a.path);
  eq(measure(a.a),measure(b.a),'actual controllers are not matched');
  for(const [key,f] of Object.entries(a.rows)){
    const g=b.rows[key];
    eq(f.eyes,g.eyes,key);
    for(const attr of ['pose','views','beam','torch','tablet','t','k'])eq(f.state[attr],g.state[attr],key+' '+attr);
    if(unchanged||(arc?['grip','open','out2','end','release']:['swing2','open','grip']).includes(key))
      eq(g.raw,f.raw,'unexplained change at '+key);
  }
  const changed={};
  for(const tag of arc?Object.keys(a.rows):['open','grip','park','end','release']){
    changed[tag]=[0,1].map(e=>delta(a.rows[tag],e,a.pixels[tag],b.pixels[tag]).changed);
    if(!unchanged&&(tag==='park'||(arc&&['lateStill','swing2','half'].includes(tag))))
      assert(changed[tag].every(v=>v>0),tag);
  }
  if(unchanged){
    eq(a.a.history.steps,b.a.history.steps);
    eq(a.metadata.controller,b.metadata.controller);
    eq(a.metadata.signals,b.metadata.signals);
    eq(a.metadata.images,b.metadata.images);
  }else if(arc){
    const u=a.observed,v=b.observed;
    eq([u.park.worked,v.park.worked,u.lateStill.worked,v.lateStill.worked],[.25,0,.5,0]);
    eq([u.half.worked,v.half.worked,u.end.fixed,v.end.fixed],[.75,.5,53.75,53.75]);
    eq(a.a.history.steps.slice(0,185),b.a.history.steps.slice(0,185));
    assert.notDeepEqual(a.a.history.steps[185],b.a.history.steps[185]);
  }else{
    eq(a.observed.park.worked,2);eq(b.observed.park.worked,b.observed.grip.worked+(b.a.test==='snap'?.25:0));
  }
  eq(a.observed.end.worked,b.observed.end.worked);eq(b.observed.end.worked,2);
  return {inputs:digest(measure(a.a)),changed,atRest:[a.observed.park.worked,b.observed.park.worked],
    fixedAt:[a.observed.end.fixed,b.observed.end.fixed]};
}
let index=0;
for(const [side,p] of [['old',old],['new',now]])for(const test of tests){
  if(index>=inputs.length)break;
  const ref=reference(p,test);
  let left;
  for(const hand of hands){
    if(index>=inputs.length)break;
    const key=side+'-'+hand+'-'+test,id=hand+'-'+test,dir=inputs[index++];
    const v=await visit(dir,p,hand,test,ref);
    record(key,v);
    if(!left)left=v;
    else{
      eq(v.a.history.steps,left.a.history.steps);
      eq(v.metadata.controller.paid,left.metadata.controller.paid);
      eq(v.metadata.controller.still,left.metadata.controller.still);
    }
    const tamper=(what,edit,reader=controller)=>{
      const changed=structuredClone(v.a);
      edit(changed.history);bad(key+' '+what,()=>reader(changed,ref));
    };
    tamper('moved grip',h=>{h.hand.find(x=>x.tag==='park').grip[0]+=.001;});
    tamper('skipped arc',h=>{h.hand.splice(6,1);});
    tamper('released grip',h=>{h.hand.find(x=>x.tag==='second').grab=false;});
    tamper('wrong work',h=>{h.steps[191][6][0].worked+=.25;},rules);
    tamper('missing fault sound',h=>{h.steps[183][11].pop();},rules);
    if(test==='arc'){
      tamper('pretend miss was held',h=>{h.hand.find(x=>x.tag==='pass').held[0]=true;});
      tamper('pretend no grip',h=>{h.hand.find(x=>x.tag==='park').held[0]=false;});
      tamper('skip reversal',h=>{h.hand.find(x=>x.tag==='reverse').grip=h.hand.find(x=>x.tag==='repeat').grip;});
      tamper('credit retake',h=>{h.hand.find(x=>x.tag==='half').worked+=.25;});
    }
    if(side==='old')cache.set(id,v);
    else{
      const first=cache.get(id);
      const entry=pairs[id]=match(first,v);
      console.log('PAIR',id,entry);
      if(hinge&&test!=='arc'){
        tamper('moved repair tick',h=>{h.steps[183][6][0].worked=0;},rules);
      }else bad(key+' old trace on new rules',()=>rules(first.a,ref));
      const changed=structuredClone(v.a);
      changed.history.hand.at(-1).xyz[2]+=.01;
      bad(key+' shifted control',()=>match(first,{...v,a:changed}));
    }
  }
}
if(index<inputs.length){
  assert(now&&inputs.length===count);
  const before=await keys(inputs[index++],old,'quest'),after=await keys(inputs[index++],now,'quest');
  record('old-key',before);record('new-key',after);
  eq(before.a.history.steps,after.a.history.steps);
  eq(before.a.history.keys,after.a.history.keys);
  eq(before.metadata.images,after.metadata.images);
  for(const tag of Object.keys(before.rows))eq(before.rows[tag].state,after.rows[tag].state);
  pairs.keys={matched:Object.keys(before.rows),steps:before.a.history.keys,time:before.rows.fixed.state.job.fixedAt};
  console.log('KEYS',pairs.keys);
}
eq(index,inputs.length);
old.m.pkg.site.clean();now?.m.pkg.site.clean();
const totals={sessions:index,draws:0,viewports:0,rules:0,requests:0,controllerSamples:0};
for(const v of Object.values(visits)){
  totals.controllerSamples+=v.controller?.samples??0;
  totals.viewports+=v.draws*(v.controller?2:1);
  for(const k of ['rules','draws','requests'])totals[k]+=v[k];
}
console.log('VISITS',totals,'guards',guards.length);
if(!survey){
  eq([totals.sessions,Object.keys(pairs).length,guards.length],hinge?[14,7,88]:[10,5,48]);
  const report={old:old.release.game,game:now.release.game,tree:now.release.tree,
    version,card,inputs,visits,pairs,guards,totals};
  const b=Buffer.from(JSON.stringify(report,null,2)+'\n');
  if(!check){
    const s=statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+b.length+65536);
    write(file,b,{flag:'wx'});
  }
  assert(read(file).equals(b));
  console.log('Measurement SHA-256',sha(b));
}
