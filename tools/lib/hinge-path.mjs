// Lead 954. Look for a real change in what a grip takes, not just corrected
// debug text. No game placement or direct writes to a controller's intent.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import {digest,sha} from './locker-night.mjs';
import {outage,pins} from './comfort-release.mjs';
import {start,approach,loadNight,near,distance,other,home} from './xr-shelter-stick.mjs';
import {gesture,settle} from './xr-shelter-trials.mjs';
import {geometry,legacyOffer} from './hinge-replay.mjs';
const eq=assert.deepEqual;
const point=(a,b,d)=>a.map((v,i)=>v+b[i]*d);
const same=(a,b)=>near(distance(a,b),0);
const mm=v=>+(1000*v).toFixed(5);
const fixed=lab=>lab.identity.game!==outage.game;
const inputs=commands=>commands.map(({label,count,head,raw,axes,click,turn,grab,trigger})=>
  ({label,count,head,raw,axes,click,turn,grab,trigger}));

// The bar describes a circle around the opposite edge. Construct inputs
// solely from the rest position, local axes and opening width.
export function path(edge,W){
  const {rest,left2,way,need}=edge,side=[left2[0],0,left2[1]],width=2*W.aside;
  eq([edge.kind,need,W.inside.push,W.grip,W.hold,W.back,width],['shut',.2,.15,.14,.3,.4,.36]);
  near(side[0]*way[0]+side[2]*way[2],0);near(Math.hypot(...side),1);near(Math.hypot(...way),1);
  const line=d=>point(rest,way,d);
  const arc=(d,offset=0)=>point(line(d),side,offset+Math.sqrt(width**2-d**2)-width);
  return {arc,line,side};
}

function setup(lab,test){
  const d=start(lab,test.seed,test.code,test.hand),offer=approach(d);
  eq([d.open,d.absent,offer.edge.kind],[true,false,'shut']);
  const W=lab.api.XR.way,per=W.pull/(d.m.hz*W.back);
  const e=offer.edge,{arc,line,side}=path(e,W),samples=[];
  function take(label,at,grab,held,travel,count=1,pulses=0){
    const c=d.frame(label,count,{at,grab}),w=d.way.state();
    eq([c.phase,c.pulses,c.held,c.trigger,w.cur?.code,w.cur?.mode],
      ['free',pulses,held,false,test.code,'in'],test.code+' '+label);
    near(c.d,travel);same(d.source.last.hand,at);
    near(c.x,offer.x);near(c.z,offer.z);eq(w.cur,w.drawn);
    const mesh=name=>d.way.group.getObjectByName(name);
    const bar=mesh('way edge'),leaf=mesh('way panel'),v=new Vector3();
    assert(d.way.group.visible&&bar.visible&&leaf.visible&&w.panel);
    const world=bar.getWorldPosition(v).toArray();
    same(world,arc(c.d));same(world,w.bar);
    same(leaf.localToWorld(v.set(.5,0,0)).toArray(),world);
    same(leaf.localToWorld(v.set(-.5,0,0)).toArray(),point(e.rest,side,-2*W.aside));
    same(bar.scale.toArray(),[W.bar.thick,W.bar.long,W.bar.thick]);
    const gap=geometry(e,{d:c.d,panel:w.panel,at:world,logic:w.cur.handle},W,fixed(lab));
    samples.push([label,c.step,mm(c.d),c.held,mm(distance(at,world)),gap]);
    return c;
  }
  return {d,e,arc,line,side,take,samples,offer,per,W};
}

// A continuous route used both in Node and by the compiled headset. The
// pad inputs do not depend on which build succeeds in catching the door.
export function sequence(lab,test){
  const {d,e,arc,side,take,samples,offer,per,W}=setup(lab,test);
  const delta=.190-per,catchAt=point(arc(delta),side,-.120);
  take('touch',e.rest,false,false,0,2);
  take('grip',e.rest,true,true,0);
  take('swing',arc(.11),true,true,.11,2);
  take('reverse',arc(.06),true,true,.06,2);
  take('forward',arc(.190),true,true,.190,2);
  take('fall',arc(.190),false,false,delta);
  const caught=fixed(lab);
  const c=take('recatch',catchAt,true,caught,caught?delta:delta-per);
  assert(c.fresh);eq(d.way.state().near,caught);
  take('draw-back',arc(.08),true,caught,caught?.08:delta-2*per);
  take('loose',e.rest,false,false,0,Math.ceil(d.m.hz*W.back));
  eq([d.uses,d.pulses,d.phases],[[],[],[]]);
  take('in-squeeze',e.rest,true,true,0);
  for(const n of [50,100,150,199])take('pull-'+n,arc(n/1000),true,true,n/1000,2);
  // The pad goes 2 mm beyond the gate. The handle itself stops at 200 mm.
  const pull=take('in-cross',point(arc(e.need),e.way,.002),true,true,e.need,1,1);
  d.frame('in-release');
  const inside=settle(d,{mode:'in',request:pull.step});
  const push=gesture(d,'out',false),outside=settle(d,push);
  eq(d.phases.map(v=>v.phase),['entering','hidden','exiting','free']);
  eq(d.uses.map(v=>[v.step,v.label,v.trigger]),[[pull.step,'in-cross',false],[push.request,'out-cross',false]]);
  assert(!d.n.C.some(v=>v.awake)&&!d.n.jobs.length&&d.stats().starts===1);
  const {commands}=d,raw=digest(inputs(commands));
  return {offer,samples,commands,raw,inside,outside,push,stats:d.stats(),caught};
}

// A fixed pose on either edge of the real 14 cm/30 cm spheres. Some
// poses are in the old sphere and outside the new one or vice versa.
// A larger tolerance, a moved highlight or an impact-only fix cannot pass.
function boundaries(lab,test,paired){
  const {d,e,arc,line,side,take,samples,offer,per,W}=setup(lab,test);
  const checks=[],reset=Math.ceil(d.m.hz*W.back),threshold=limit=>[limit-.001,limit+.001];
  const begin=()=>{take('settle',e.rest,false,false,0,reset);take('take',e.rest,true,true,0);};
  function testSphere(kind,at,t,prior,limit){
    const fromArc=distance(at,arc(t)),fromLine=distance(at,line(t));
    const old=fromLine<=limit,next=fromArc<=limit,held=fixed(lab)?next:old;
    const c=take(kind,at,true,held,held?t:Math.max(0,prior-per));
    eq(c.fresh,kind==='catch');
    if(kind==='catch')eq(d.way.state().near,held);
    checks.push([kind,mm(fromArc),mm(fromLine),held,old,next]);
    if(paired||!held){
      // The original control followed misses only. For the A/B test also
      // feed the same pose after successes. This way even the next sample
      // and the following reset have identical inputs in the two builds.
      // A closed grip cannot recover a miss by moving onto the bar.
      const back=Math.max(0,prior-per);
      take('closed',arc(back),true,held,held?back:Math.max(0,prior-2*per));
    }
  }
  for(const sign of [-1,1]){
    for(const r of threshold(W.grip)){
      begin();take('open',arc(.19),true,true,.19);
      const t=.19-per;
      take('drop',arc(.19),false,false,t);
      testSphere('catch',point(arc(t),side,sign*r),t,t,W.grip);
    }
    for(const r of threshold(W.hold)){
      begin();take('follow',arc(.12),true,true,.12);
      testSphere('keep',point(arc(.19),side,sign*r),.19,.12,W.hold);
    }
  }
  // A true reversal before release, then inspect every single step
  // of the unassisted closing track right through rest.
  begin();
  for(const n of [40,100,160,199,110,30,175])take('reverse-'+n,arc(n/1000),true,true,n/1000);
  for(let k=1;k<=reset;k++)take('free-'+k,arc(.175),false,false,Math.max(0,.175-per*k));
  eq([d.pulses,d.uses,d.phases,d.b.phase,d.p.hidden],[[],[],[],'free',-1]);
  assert(!d.n.C.some(v=>v.awake)&&!d.n.jobs.length);
  eq(checks.map(x=>x[5]),[true,false,true,false,true,false,true,false]);
  eq(checks.filter(x=>x[4]!==x[5]).length,4);
  return {checks,offer,raw:digest(inputs(d.commands)),samples};
}

export function planHinge(lab,hand){
  assert(['left','right'].includes(hand));
  const test={seed:1,code:'H22',hand,method:'hinge'},r=sequence(lab,test);
  const query={mode:'live',tier:'quest',seed:test.seed,sound:0,xrlight:other(hand)};
  const shots=['recatch','draw-back'];
  if(fixed(lab))shots.push('pull-199','in-cross','in-settle','out-short-by-mm');
  const watch=[...r.samples.map(v=>v[0]),'out-short-by-mm','out-cross'];
  return {test,key:'hinge-'+hand,query,shots,watch,commands:r.commands,home,
    target:r.commands.find(x=>x.label==='grip').raw,expected:r.raw};
}

function all(lab,matrix,paired){
  const bytes=read(matrix);
  eq(sha(bytes),'088ecae78fbdec3491bea14e6c7c52083f1ae63d1fc3638cd37dce6b2600ecee');
  const ids=new Set(),rows=[];
  for(const row of JSON.parse(bytes).rows){
    const {seed,code,hand,kind,open}=row,k=code+hand;
    if(!open||kind!=='shut'||ids.has(k))continue;
    ids.add(k);
    const test={seed,hand,code},a=sequence(lab,test),b=boundaries(lab,test,paired);
    for(const offer of [a.offer,b.offer])eq(digest(legacyOffer(offer,lab.api.XR.way,fixed(lab))),digest(row.offer));
    rows.push({test,visits:[a.raw,b.raw],catch:a.caught,pull:a.stats.uses[0].step,
      enter:a.inside.end,push:a.push.request,leave:a.outside.end,checks:b.checks,
      trace:[a.samples,b.samples]});
  }
  eq([ids.size,...['left','right'].map(h=>rows.filter(r=>r.test.hand===h).length)],[24,12,12]);
  const s=rows.flatMap(r=>r.trace.flat()),gates=rows.flatMap(r=>r.checks);
  const report={game:lab.identity.game,tests:rows.length,inputs:digest(rows.map(r=>r.visits)),
    outcomes:digest(rows.map(({test,pull,enter,push,leave})=>({test,pull,enter,push,leave}))),
    caught:rows.filter(r=>r.catch).length,readings:s.length,peakMM:Math.max(...s.map(r=>r[5])),
    offAxis:gates.length,wrong:gates.filter(g=>g[3]!==g[5]).length,
    miss:gates.filter(g=>!g[3]&&g[5]).length,over:gates.filter(g=>g[3]&&!g[5]).length};
  eq([report.caught,report.miss,report.over],fixed(lab)?[24,0,0]:[0,48,48]);
  eq([report.readings,report.offAxis],[paired?2208:2112,192]);
  return {report,rows};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,id,walk,matrix,mode,file,...opts]=process.argv.slice(2);
  assert(['--read','--save'].includes(mode)&&new Set(opts).size===opts.length&&
    opts.every(k=>['--strict','--paired'].includes(k)));
  const lab=await loadNight(dir,walk,pins(id));
  try{
    const result=all(lab,matrix,opts.includes('--paired'));
    if(mode==='--save')write(file,JSON.stringify(result)+'\n',{flag:'wx'});
    eq(digest(result),digest(JSON.parse(read(file))));
    console.log('MEASURED',JSON.stringify(result.report),sha(read(file)));
    if(opts.includes('--strict')&&(result.report.peakMM||result.report.wrong)){
      console.error('R462: controls fail the actual hinge-sphere limits.');process.exitCode=2;
    }
  }finally{await lab.close();}
}
