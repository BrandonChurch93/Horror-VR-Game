// R734. Independently check the physical pull, the game input it makes,
// the rule clock, sight BEFORE the lamp moves and contact AFTER it moves.
// node tools/lib/regrip-play.mjs sample|sweep
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,dt,sim,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {playCover} from './earpiece-replay.mjs';
import {sightLine} from './bolt-check.mjs';
import {contact} from './catchplate-live.mjs';
import {matched,attempt,first,cut,before,travel,miss,full} from './regrip-route.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const duration=per*Math.ceil(rules.player.hideEnter/dt);
const seals={
  prefix:['55cb931816e23cc08ae0888188f5ad8f90d8e55aba20e672bccb6906d3557d45',
    '535b08e6f8bb3bc440b39c2162053ce81e7c915eccc7496290ea5c1f8d8e2f95'],
  outside:['e65bb26e7541219f4e4c8d1eeee1a026661073ca8d84f1b88c78c45acd47a076',
    '758a69776ad78763b79c18cd0359645b92ec8659f10b8835aea60c2b51f91949'],
  inside:['536cffc4d90380a93601cdb9df6468a8079d803a67dafed284a8314dfb19a727',
    'adb00a72db2c9eeae30a6f0e7ba2adc8d06850e9e069bf9b0fbd0acda02198d4']
};
export const lastSafe=23940,firstSeen=24015,lastInside=23985;
eq([duration,lastSafe+duration,contact-1,hz,per,rules.catchR],[75,firstSeen,24075,60,15,1]);
const entry=k=>per*Math.ceil(k/per);
const finish=p=>p.mode==='pull'?entry(p.opts.k)+duration:null;
const phase=p=>p.mode!=='pull'?'outside':p.opts.k<=lastSafe?'unseen':p.opts.k<=lastInside?'inside':'entering';
const name='Left grip on the edge, pulled open: hide in here (Staff locker)';
function glove({plan:p,summary,steps,frames,beats}){
  const k=p.opts.k,accepted=p.mode==='pull',closed=accepted||p.mode==='short';
  eq(hash(p.rows.slice(0,579)),before);
  eq([hash(steps.slice(0,cut)),hash(beats.filter(b=>b.step<cut))],seals.prefix);
  const sample=(t,held,spent,depth,count)=>{
    const f=frames.find(q=>q.k===t),c=f.cur;
    eq([f.phase,f.focus,f.prompt,f.torch,f.tablet,c.code,c.held,c.spent,c.need,f.pulses],
      ['free','H6',name,false,false,'H6',held,spent,.2,count],'grip at '+t);
    assert(Math.abs(c.d*1000-depth)<.001,'handle travel '+t+': '+c.d);
  };
  sample(21904,true,false,199,2);
  sample(21905,false,false,199-1000/(.4*hz)*.2,2);
  sample(cut,false,false,0,2);
  sample(k-6,closed,false,0,2);
  sample(k,closed,accepted,accepted?200:closed?199:0,accepted?3:2);
  eq(summary.uses.filter(a=>a[0]>cut),accepted?[[k,'free']]:[]);
  eq(beats.filter(b=>b.step>cut&&b.input.hide>=0).map(b=>[b.step,b.input.hide]),
    accepted?[[entry(k),5]]:[]);
  // The one-frame command must not skip across the next rules tick.
  if(accepted)assert(entry(k)>=k&&entry(k)-k<per);
  return [travel(p,21904),travel(p,k),closed,accepted];
}

// The guard and the lamp move in the same tick. Use this tick's rule
// target, not the camera or the player's interpolated draw position.
function patrol({beats}){
  const glimpses=[],found=[],touch=[],tablets=[],watch=[],trace=[];
  for(let i=1;i<beats.length;i++){
    const b=beats[i],{step:t,actors,ray,hidden,entering,input}=b;
    if(t<=cut)continue;
    const c=actors[1],prev=beats[i-1].actors[1],at=ray.slice(2),d=distance(prev.at,at);
    // A terminal tick calls finish() instead of advancing the rule index.
    const terminal=b.events.some(e=>e.type==='caught');
    eq([b.t,b.rule,c.id,c.awake,b.flash,b.own],[t/hz,t/per+(terminal?0:1),'lamp',true,false,true]);
    assert(Math.abs(distance(c.at,at)-c.direct)<1e-6);
    let clear,hits;
    if(hidden<0){
      const check=sightLine(prev.at,at);
      clear=!check.blocked;
      eq([input.flash,input.tablet,c.sees,c.knows],[false,false,check.ordinary,-1],'sight '+t);
      if(c.sees)glimpses.push(t);
      hits=c.sees&&(entering>0?c.mode==='chase'&&c.path<=rules.catchR+.5:
        c.direct<=rules.catchR&&c.path<=rules.catchR+1.2);
    }else{
      clear=sim.los(prev.node,b.guardNode);
      eq([hidden,b.guardNode,c.sees],[5,170,false]);
      if(input.tablet){
        assert(!clear||d>rules.lamp.seeTablet);
        tablets.push(t);
      }
      if(beats[i-1].hidden<0){
        // finishEnter runs before lampStep, which overwrites sees.
        eq(c.knows,prev.sees?5:-1);
        if(prev.sees)found.push(t);
      }
      eq(c.mode,c.knows===5?'open':'patrol');
      hits=c.knows===5&&c.path<=1.2;
    }
    if(hits)touch.push(t);
    const line=[t,hidden,round(entering),c.mode,c.sees,c.knows,round(d),clear,
      round(c.direct),round(c.path),!!hits];
    trace.push(line);
    if(t>=24000&&t<=24075)watch.push(line);
  }
  return {glimpses,found,touch,tablets,watch,trace:hash(trace)};
}

export function verify(v){
  const {plan:p,summary:s,steps,beats,events,frames}=v,{k}=p.opts;
  const hand=glove(v),result=phase(p),checked=patrol(v);
  const ok=result==='unseen',inside=result==='inside',outside=result==='outside';
  const end=ok?full.last:result==='entering'&&k<=24060?24061:contact;
  eq([steps.length,s.steps,s.calls,s.t],[end,end,Math.ceil(end/per),Math.floor((end-1)/per)*dt]);
  const want=outside?[]:[[entry(k)+1,entry(k)/hz,'entering']];
  if(inside||ok)want.push([finish(p)+1,finish(p)/hz,'hidden']);
  eq(s.changes.filter(a=>a[0]>cut),want);
  const news=events.filter(e=>e.step>cut&&e.type!=='aware');
  eq(news.map(e=>[e.step,e.type,e.who??e.job??e.hide]),[
    ...ok?[]:[[firstSeen,'hunt','lamp']],
    ...inside?[[finish(p),'found','lamp']]:[],
    ...ok||inside?[[finish(p),'hide','H6']]:[],
    ...ok?[[30600,'wake','listener'],[31695,'break','J7']]:[[end-1,'caught','lamp']]
  ]);
  if(inside)eq(news[1].how,'saw you get in');
  const {glimpses,found,touch,tablets}=checked;
  eq(glimpses,ok?[]:Array.from({length:((inside?finish(p):end-1+per)-firstSeen)/per},(_,i)=>firstSeen+i*per));
  eq(found,inside?[finish(p)]:[]);eq(touch,ok?[]:[end-1]);
  eq(tablets.length,ok?4:0);
  if(ok){
    eq(s.result,null);
    eq([hash(steps.slice(24100)),hash(beats.filter(b=>b.step>=24100))],seals.inside);
    eq([frames.at(-1).phase,frames.at(-1).tablet,frames.at(-1).pulses],['hidden',false,3]);
  }else{
    const r=s.result;
    eq([r.caughtBy,r.tCatch,r.catchMode,r.catchWhile,r.jobsFixed],
      ['lamp',s.t,inside?'open':'chase',outside?'idle':inside?'hidden':'getting in',2]);
    if(outside)eq(s.rules,seals.outside[1]);
    if(p.mode==='wait')eq(s.body,seals.outside[0]);
  }
  eq(hash(p.rows),p.commands);
  return {action:p.mode,k,hand,result,steps:end,time:s.t,changes:want,commands:p.commands,
    body:s.body,rules:s.rules,...checked};
}

export const borders=[23925,lastSafe,lastSafe+1,lastInside,lastInside+1,24060,24061,24075];
export async function sample(api){
  const {group,changed}=matched(),checks=[];
  const a=await playCover(api,miss);
  eq([a.summary.body,a.summary.rules],seals.outside);
  const b=await playCover(api,full);
  eq([hash(b.steps.slice(24100)),hash(b.beats.filter(x=>x.step>=24100))],seals.inside);
  for(const p of [...group,...borders.map(k=>attempt('pull',k))]){
    const row=verify(await playCover(api,p));
    checks.push(row);
  }
  eq(checks[0].trace,checks[1].trace);eq(checks[0].trace,checks[2].trace);
  eq(checks[3].k,first);
  return {before,changed,seals,checks};
}
export async function sweep(api){
  const runs=[],rows=[];
  // Eleven full 15-step windows, including every movement tick of the
  // last two safe windows and every later finish before the idle catch.
  for(let k=lastSafe-2*per+1;k<contact;k++){
    const r=verify(await playCover(api,attempt('pull',k)));
    const key=[r.result,r.time];
    if(runs.at(-1)?.[2]!==key[0]||runs.at(-1)[3]!==key[1])runs.push([k,k,...key]);
    runs.at(-1)[1]=k;
    rows.push([k,r.commands,r.body,r.rules,r.trace,r.changes]);
    if(k%per===0)console.log('Window',k-per+1,k,r.result,r.time,hash(rows.slice(-per)));
  }
  eq(runs,[[23911,23940,'unseen',537.5],[23941,23985,'inside',401.25],
    [23986,24060,'entering',401],[24061,24075,'entering',401.25]]);
  return {runs,count:rows.length,trace:hash(rows)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);assert(['sample','sweep'].includes(op));
  const {api}=await engine(),r=await (op==='sample'?sample:sweep)(api);
  console.log('Regrip',op,hash(r),JSON.stringify(r));
}
