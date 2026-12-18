// node tools/lib/shelter-risk.mjs BUILT_CHECKOUT WALK.json [--report NEW.json]
// A guard who got in unnoticed before the first wake. In each spot, stay
// still. Change only tablet up/down after concealment. No forced attack,
// modified rule, relocated creature, scripted repair or shortened clock.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {museum} from './shelter-route.mjs';
import {approach,validate} from './shelter-walk.mjs';
import {sha,digest} from './locker-night.mjs';

const [dir,walk,opt,file,...extra]=process.argv.slice(2);
assert(!extra.length&&(!opt||(opt==='--report'&&file)));
const eq=assert.deepEqual,m=await museum(dir),{sim,rules}=m.data;
const bytes=read(walk),test=JSON.parse(bytes);
eq(test.pin,m.pin);eq(test.summary,validate(m,test.nights,test.rows));
eq([rules.exit,rules.night,rules.lamp.seeTablet,rules.jobs.count],[false,720,14,3]);
const actors=['statue','lamp','listener'],sum=a=>a.reduce((n,v)=>n+v,0);
function play(seed,code,tablet){
  const {w,h}=approach(m,seed,code),{s,b,n}=w,{P,C}=n;
  eq(C.map(c=>c.id),actors);assert(n.hideOpen[h.i]);
  w.step({use:true});
  for(let i=0;i<=m.period+m.entry&&b.phase!=='hidden';i++)w.step();
  eq([b.phase,b.hidden,P.hidden,P.flash,P.tablet,P.node],['hidden',h.i,h.i,false,false,h.node]);
  assert(!n.jobs.length&&!C.some(c=>c.awake)&&n.t<rules.wakes[0]);
  const seat={code,seed,at:n.t,steps:b.steps,commands:digest(w.commands),trace:w.stats().path};
  const firstInput=s.inputs.length,history=[],exposures=[];
  const stats=actors.map(id=>({id,ticks:0,near:0,contact:0,closest:null}));
  // At the beginning of the next rules step the guard is stationary;
  // the previous end positions precede all three patrol moves.
  const before=()=>C.map(c=>[c.node,c.px,c.py,c.eP,c.dP,c.mode,c.knowsHide]);
  let prior=before(),discovery=null;
  s.onStep((sounds,events)=>{
    eq([P.hidden,b.hidden,b.phase,P.flash,P.tablet,P.node,P.mode,P.entering>0,P.exiting>0],
      [h.i,h.i,'hidden',false,tablet,h.node,'still',false,false]);
    assert(!n.sounds.some(x=>x.byPlayer));
    assert(sounds.some(x=>x.what==='breath'&&x.how==='held'));
    assert(sounds.some(x=>x.what==='heartbeat'&&x.hiding));
    eq([s.inputs.at(-1).tablet,s.inputs.at(-1).flash],[tablet,false]);
    const found=events.filter(e=>e.type==='found');
    const clear=prior.map(([node],i)=>!!(C[i].awake&&n.t>=C[i].graceUntil&&sim.los(node,h.node)));
    const eligible=clear[1]&&prior[1][3]<=rules.lamp.seeTablet;
    if(eligible&&!exposures.length)exposures.push({t:n.t,node:prior[1][0],player:h.node,
      metres:prior[1][3],line:clear[1],mode:prior[1][5]});
    eq(found,tablet&&eligible&&prior[1][6]<0?[{type:'found',who:'lamp',hide:code}]:[]);
    if(found.length){
      assert(!discovery);discovery={...exposures[0],after:C[1].dP};
      eq([discovery.t,C[1].mode,C[1].knowsHide],[n.t,'open',h.i]);
    }
    for(const [i,c] of C.entries()){
      if(!c.awake||n.t<c.graceUntil)continue;
      const q=stats[i];q.ticks++;
      if(c.dP<=rules.music)q.near++;
      if(c.dP<=1.2)q.contact++;
      if(q.closest===null||c.dP<q.closest.d)q.closest={t:n.t,d:c.dP};
      assert(!c.sees,code+' ordinary detection while hidden');
      if(i<2)eq(c.knowsHide,i===1&&discovery?h.i:-1);
      if(i===2)assert(c.heardHide!==h.i);
    }
    history.push([n.t,prior,clear,C.map(c=>c.awake),n.jobs.map(j=>j.code)]);
    prior=before();
  });
  // Source.read now returns a constant neutral command with the chosen
  // screen state. Keep passing every body step, even after all wakes.
  w.step({screen:tablet});
  while(!s.over){
    assert(b.steps<rules.night*m.hz);
    s.step();
    assert(b.phase==='hidden'&&b.hidden===h.i&&b.x===h.x&&b.z===h.z&&!b.torch&&b.tablet===tablet);
  }
  const {reason,win,alive,caughtBy,catchWhile,tCatch,hides,jobsFixed,faultsAtEnd,order}=n.result;
  eq([win,hides,jobsFixed,n.t,b.steps],[false,1,0,(s.inputs.length-1)*rules.dt,(s.inputs.length-1)*m.period+1]);
  eq(s.inputs.length-firstInput,history.length);eq(s.story.filter(e=>e.type==='unhide').length,0);
  eq(s.story.filter(e=>e.type==='hide').map(e=>[e.hide,e.t,e.forced]),[[code,seat.at,false]]);
  if(reason==='caught'){
    eq([tablet,caughtBy,catchWhile,tCatch,alive],[true,'lamp','hidden',n.t,false]);
    assert(discovery&&discovery.t<=n.t&&C[1].dP<=1.2);
    eq(s.story.filter(e=>e.type==='caught').map(e=>[e.t,e.who]),[[n.t,'lamp']]);
    assert(history.length===1||history.at(-1)[1][1][4]>1.2||n.t===discovery.t);
  }else{
    eq([reason,alive,faultsAtEnd.length,n.t+rules.dt],['jobs left broken',true,rules.jobs.count,rules.night]);
    assert(stats.every(q=>q.ticks>0));
  }
  const spot={tablet,reason,until:n.t,steps:b.steps,callbacks:s.inputs.length,order,stats,discovery,
    opportunity:exposures[0]??null,missed:faultsAtEnd,found:s.story.filter(e=>e.type==='found'),
    history:digest(history),inputs:digest(s.inputs)};
  return {spot,seat,history,inputs:s.inputs,firstInput};
}
function pair(code){
  const seed=test.rows.find(r=>r.code===code&&r.open).seed;
  const down=play(seed,code,false),up=play(seed,code,true);
  eq(up.seat,down.seat);eq(up.firstInput,down.firstInput);
  eq(down.spot.discovery,null);eq(down.spot.reason,'jobs left broken');
  eq(up.spot.order,down.spot.order);eq(up.spot.opportunity,down.spot.opportunity);
  assert(up.inputs.length<=down.inputs.length);
  for(const [i,input] of up.inputs.entries()){
    const {tablet,...rest}=input;eq(tablet,i>=up.firstInput);
    eq({...rest,tablet:false},down.inputs[i],code+' input '+i);
  }
  // Compare the *entire* prefix, including the pre-move positions on
  // the first eligible tick. A different patrol cannot explain the find.
  const from=up.seat.at,found=up.spot.discovery;
  const through=found?(found.t-from)/rules.dt:down.history.length;
  assert(through>0&&through<=up.history.length);
  eq(digest(down.history.slice(0,through)),digest(up.history.slice(0,through)),code+' prefix');
  if(found)eq(up.spot.found.map(e=>e.t),[down.spot.opportunity.t]);
  else eq([up.spot.reason,up.spot.history],['jobs left broken',down.spot.history]);
  const example={...up.seat,sameInputsExceptTablet:up.inputs.length,sameBefore:through,
    down:down.spot,up:up.spot};
  console.log(code,seed,from,'down',down.spot.reason,down.spot.until,'up',found?.t??'-',up.spot.reason,up.spot.until);
  return example;
}
const rows=Object.keys(m.faces).map(pair);
const caught=rows.filter(r=>r.up.reason==='caught'),seen=rows.filter(r=>r.up.discovery);
const summary={pairs:rows.length,downLostAtDawn:rows.filter(r=>r.down.reason==='jobs left broken').length,
  found:seen.length,caught:caught.length,notFound:rows.filter(r=>!r.up.discovery).map(r=>r.code),
  downByActor:actors.map((id,i)=>({id,active:sum(rows.map(r=>r.down.stats[i].ticks)),
    closeSpots:rows.filter(r=>r.down.stats[i].near).length,contact:rows.filter(r=>r.down.stats[i].contact).map(r=>r.code)})),
  sameInputsExceptTablet:sum(rows.map(r=>r.sameInputsExceptTablet)),sameBefore:sum(rows.map(r=>r.sameBefore)),
  steps:sum(rows.map(r=>r.down.steps+r.up.steps)),callbacks:sum(rows.map(r=>r.down.callbacks+r.up.callbacks))};
eq([rows.length,summary.downLostAtDawn],[23,23]);assert(caught.length>0);
const report={pin:m.pin,walk:sha(bytes),summary,rows};
m.pkg.site.clean();
console.log(JSON.stringify(summary));console.log('report',digest(report));
if(file)write(file,JSON.stringify(report)+'\n',{flag:'wx'});
