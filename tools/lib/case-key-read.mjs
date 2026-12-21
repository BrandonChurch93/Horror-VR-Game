// R499. Check the recorded visits offline. No scene or commands are
// reconstructed from an outcome. The R498 full turn is a third control.
// node tools/lib/case-key-read.mjs SNEAK BEFORE [AFTER]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per,rules,map} from './listener-walk.mjs';
import {original} from './van-entry-read.mjs';
import {packets,events} from './van-xr-read.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {transport,active} from './doorway-observe.mjs';
import {record,pick,aligned} from './egress-read.mjs';
import {lock,onKey} from './egress-case.mjs';
import {route} from './egress-route.mjs';
import {work} from './egress-check.mjs';
import {plan,marks,turn,again,stopped} from './case-key-route.mjs';
const eq=assert.deepEqual;
const job=map.jobs.find(x=>x.code==='J7');
const delta=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const close=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-5,a+' vs '+b);
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const angle=r=>r.job.parts[1];
const past='a23d5f44bab42e4dc50600a5bbc47a3054f9a644a8a5445316c7a498de751c97';
const commands='b1bb56258cc5d4f2c47344a4e6bf418f007919cf11d04f068ba5e42aacc141a7';
const halfway=job.secs/2;
eq([job.room,job.secs,rules.dt,hz,per],['antiq',3,.25,60,15]);

function network(v,base){
  if(v.mode==='before'){eq(v.summary,base.summary);return transport(v);}
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq([v.mode,v.version,v.card,v.query,v.iwer,v.eye,v.summary.files],
    ['after',base.version,base.card,base.query,base.iwer,base.eye,base.summary.files]);
  for(const k of ['game','tree','asset','manifest','js','html'])assert(v.summary[k]&&v.summary[k]!==base.summary[k]);
  eq(v.script,v.summary.js);
  // Turn just the two changed physical responses back into their
  // controls, then run the existing strict transport fingerprint.
  const requests=v.requests.map(r=>{
    const kind=r.key==='index.html'?'html':r.key===v.summary.asset?'js':null;
    if(!kind)return r;
    const target=base.requests.find(q=>q.key===(kind==='html'?'index.html':base.summary.asset));
    const expected={...target,n:r.n,hash:v.summary[kind]};
    if(kind==='js'){expected.key=v.summary.asset;expected.url='/'+expected.key;}
    eq(r,expected);assert(r.n>0);
    return target;
  });
  const {requests:n,unique}=transport({...v,requests,script:base.script,summary:base.summary});
  return {requests:n,unique,unchanged:unique-2,files:hash(requests)};
}
export function changes(a,b,n){
  eq(a.length,b.length);eq(a.length,6*n*n);
  return [0,1].map(side=>{
    let count=0,x0=n,y0=n,x1=-1,y1=-1;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const p=(y*2*n+side*n+x)*3;
      if(a[p]===b[p]&&a[p+1]===b[p+1]&&a[p+2]===b[p+2])continue;
      count++;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);
    }
    return {count,box:count?[x0,y0,x1,y1]:null};
  });
}
async function images(v,dir){
  const files=new Set(['observations.json.gz','visit.json.gz']),pixels=[],drift=[];
  const load=f=>{
    assert(!files.has(f));files.add(f);
    const path=join(dir,f);eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
    return read(path);
  };
  eq(v.shots.map(s=>s.step),marks);
  for(const s of v.shots){
    const r=v.log[s.index],screen=v.displays[s.index];
    eq([s.label,s.clock,s.step,r.phase,r.views,r.veil.cut],['step-'+s.step,r.clock,r.game.steps,'night',2,0]);
    eq(s.frames.map(f=>f.mask),[false,true,false]);
    eq([screen.samePNG,screen.eyes],[true,s.frames[0].gl]);
    for(const [i,f] of s.frames.entries()){
      eq([f.frame,f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
        [r.count+1+i,r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines]);
    }
    const [rgb,omitted,repeat]=await unpack(s,load,v.eye);
    assert(rgb.some(Boolean));pixels.push(rgb);
    if(!rgb.equals(repeat)){
      assert(r.game.tablet&&r.words&&omitted.equals(repeat),'unstable '+s.label);
      drift.push({step:s.step,latest:sha(rgb),repeat:sha(repeat),delta:changes(rgb,repeat,v.eye)});
    }
  }
  eq([...files].sort(),readdirSync(dir).sort());
  return {pixels,drift};
}
export function audit(v,base){
  // The same night all the way through closing the door. Rendering
  // counters differ from R498 as its retained photographs were different.
  const old=v.mode==='before',start=turn/per;
  const paid=v.beats.filter(b=>b.input.fix!==-1);
  const byType=name=>v.beats.flatMap(b=>b.events.filter(e=>e.type===name).map(e=>[b.witness.t,e.job]));
  eq(byType('break'),[[35.75,job.code]]);
  eq(v.beats.slice(0,start),base.beats.slice(0,start));
  eq(paid.length,job.secs/rules.dt);
  const paidAt=paid.map(b=>b.witness.t),finished=paidAt.at(-1);
  eq(byType('fixed'),[[finished,job.code]]);
  eq(v.beats.flatMap(b=>b.sounds.filter(x=>x.what==='fault fixed').map(x=>[b.witness.t,x.job])),byType('fixed'));
  for(const b of paid)eq([b.input.fix,b.input.pace,b.input.flash,b.input.tablet],[0,'still',true,false]);
  eq(paid.slice(0,6).map(b=>b.step),seq(6,i=>turn-(6-i)*per));
  const handPaid=paid.slice(6).map(b=>b.step);
  eq(handPaid.filter(k=>k<=stopped),seq(old?6:1,i=>turn+per*(1+2*i)));
  if(!old)assert(handPaid.slice(1).every(k=>k>again&&k<=again+2*hz));
  const b=pick(base,turn),a=pick(v,turn);
  for(const key of ['controls','t','game','player','actors','rig','head','faults','grip','prompt'])eq(a[key],b[key],key);
  eq([a.faults[0].worked,angle(a).value],[halfway,0]);
  close(a.job.parts[0].value,-50/90);
  const history=[],hold=[],amount=[],strokes=[];
  for(const r of active(v)){
    const k=r.game.steps;
    if(k<turn)continue;
    const [f]=r.faults,j=r.job,[door,key]=j.parts;
    const worked=paid.filter(b=>b.step<k).length*rules.dt,done=worked===job.secs;
    eq(r.faults.length,1);
    eq([f.code,f.room,f.secs,f.brokeAt,f.worked,f.fixedAt],[job.code,job.room,job.secs,35.75,worked,done?finished:-1]);
    eq([j.real,j.adopted,j.told,j.drawn,j.turn,j.broken],[true,true,true,false,done?-1:1,!done]);
    eq([door.body,key.body,door.held,door.takes,door.lets],['case_door@J7','case_key@J7',false,1,1]);
    close(door.value,k===turn?-50/90:0);
    eq([r.player.room,r.game.x,r.game.z,r.game.pace,r.game.phase,r.game.hidden],[job.room,b.game.x,b.game.z,'still','free',-1]);
    close(delta(key.at,lock),0);close(j.target,worked/job.secs);close(key.value,key.local*90);
    if(amount.at(-1)?.[2]!==worked)amount.push([k,r.t,worked]);
    history.push([k,worked,key.value,key.held,key.turned,j.use,r.prompt]);
    if(k>turn&&k<=stopped){
      const take=!!r.controls.left.buttons[1];
      eq([key.held,r.torch.on,r.game.tablet],[take,true,false]);
      eq(key.turned,0);eq(r.grip,a.grip);close(delta(r.grip,onKey),0);
      eq(r.controls.left.rot,a.controls.left.rot);
      hold.push([r.controls.n,take,key.takes,key.lets]);
    }
    if(k>again&&k<=again+90){
      const control=pick(base,k-again+turn);
      eq(r.controls,control.controls);
      close(delta(r.grip,onKey),0);
      if(key.held){
        assert(!old);close(key.turned,angle(control).turned);
        strokes.push([k,key.turned,key.value,worked]);
      }
    }
  }
  eq(hold.reduce((s,[n,take])=>s+(take?n:0),0),90);
  eq(hold.at(-1).slice(2),[6,6]);
  const inspect=pick(v,stopped+2*per),key=angle(inspect),check=inspect.faults[0];
  eq([inspect.torch.on,inspect.game.tablet,key.held,key.takes,key.lets,key.turned],[true,false,false,6,6,0]);
  eq([key.value,check.worked,check.fixedAt],old?[90,3,120]:[18,1.75,-1]);
  if(old)eq([strokes,inspect.prompt],[[],null]);
  else {
    assert(strokes.length>1&&strokes.at(-1)[1]<-40);
    assert(inspect.prompt?.includes('turn the key'));eq(inspect.inside.map(e=>e.whole),[true,true]);
  }
  const end=angle(v.log.at(-1)),last=marks.at(-1),page=pick(v,last);
  eq([end.held,end.value,end.takes,end.lets],[false,90,old?6:7,old?6:7]);
  eq([page.words.sheet,page.words.jobs,page.game.tablet,page.attached,page.torch.on],
    ['Nothing broken right now.',[],true,true,false]);
  eq(page.eyes.map(e=>e.front&&e.worst<1),[true,true]);
  assert(finished<page.t&&!v.log.at(-1).game.tablet);
  const points=v.shots.map(({step:k,index})=>{
    const r=v.log[index],p=angle(r);
    return [k,r.t,r.faults[0].worked,p.value,p.turned,p.held,r.prompt,r.inside?.map(e=>e.whole)??null];
  });
  return {mode:v.mode,paidAt,finished,amount,history:hash(history),hold:hash(hold),strokes,
    still:{work:check.worked-halfway,key:key.value,prompt:inspect.prompt,fixed:check.fixedAt},
    receipt:[last,page.t,page.words.sheet],points};
}

export async function review(prior,first,second){
  const ref=record(prior);eq(ref.record,past);const base=ref.data;
  transport(base);eq(work(base,route('sneak')).fixed,118.75);
  const p=plan(),runs=[];eq(p.commands,commands);
  for(const [i,dir] of (second?[first,second]:[first]).entries()){
    const {record:visit,data:v}=record(dir),obs=record(dir,'observations');
    eq(v.mode,i?'after':'before');eq(original(v),obs.data);
    eq([v.commands,v.interruption,v.stop],[commands,null,null]);
    const net=network(v,base),timing=packets(v,p),screen=aligned(v,p);
    events(v);
    const {pixels,drift}=await images(v,dir),result=audit(v,base);
    const info={mode:v.mode,visit,observations:obs.record,summary:v.summary,net,timing,screen:{...screen,black:screen.black.length},
      eyes:hash(pixels.map(sha)),drift,program:v.program,commands:v.commands,ticks:v.beats.length,beats:hash(v.beats),version:v.version};
    runs.push({dir,info,v,result,pixels});
  }
  if(!second)return {runs};
  const [a,b]=runs,[u,v]=[a.v,b.v];
  eq(a.result.hold,b.result.hold);eq(u.program,v.program);
  eq(u.log.map(r=>r.controls),v.log.map(r=>r.controls));
  eq(u.log.map(r=>[r.game.steps,r.grip,r.head,r.rig,r.t]),v.log.map(r=>[r.game.steps,r.grip,r.head,r.rig,r.t]));
  const split=u.beats.findIndex((r,j)=>r.input.fix!==v.beats[j].input.fix);
  eq(u.beats[split].witness.t,118);eq(u.beats.slice(0,split),v.beats.slice(0,split));
  const contrast=marks.map((k,j)=>[k,...changes(a.pixels[j],b.pixels[j],v.eye)]);
  for(const r of contrast.slice(0,2))eq(r.slice(1).map(e=>e.count),[0,0]);
  assert(contrast.find(r=>r[0]===stopped+2*per).slice(1).every(e=>e.count>0));
  const pair={prior:past,same:split,firstChange:u.beats[split].witness.t,poses:u.log.length,steps:p.end,contrast};
  return {runs,pair};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);assert([2,3].includes(paths.length));
  const {runs,pair}=await review(...paths);
  for(const r of runs){console.log('Visit',JSON.stringify(r.info));console.log('Result',JSON.stringify(r.result));}
  if(pair)console.log('Pair',JSON.stringify(pair));
}
