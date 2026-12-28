// R792. Compare the installed night against the in-cover shortcut.
// node tools/lib/torchpass-check.mjs hands|chase|work
// Each group starts at the real title. No checkpoints, repositioning,
// menu automation, substituted repair progress or time skips.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per} from './listener-walk.mjs';
import {fixtures} from './torchpass-game.mjs';
import {other,tape} from './torchpass-input.mjs';
import {play,options} from './torchpass-play.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(5);
const days=['left','right'],entered=[[3301,'entering'],[3376,'hidden']];
const opening=[[1800,'wake','listener'],[1800,'break','J3'],[3375,'hide','H23']];
const prefix=[['title',0],['night',0]],haze=['No picture.','The cameras see only haze.'];
const fault='Broken: Climate alarm (Workshop)',ok='Nothing broken right now.';
const assets='b05e4d8e8cf40453942caf7a14199e73ddd02599f37a1f7605076f866d959be4';
const sample=(r,k)=>{const rows=r.samples.filter(s=>s[0]===k);eq(rows.length,1);return rows[0];};
const fixed=(r,keys='steps path gaze actors rules seal')=>keys.split(' ').map(k=>r[k]);
const side=h=>h==='left'?36.35:36.65;
const mirror=h=>h==='left'?[1,1]:[-1,-1];
const caption=h=>(h==='left'?'Left':'Right')+' grip on the edge, pushed open: get out';
const more={refuse:options.exit,long:{route:'quiet',wait:600},late:{route:'quiet',wait:900},
  direct:{...options.escape,action:'same'}};

// Check both controller assignments before, during and after the change.
// The settings row changes first. The physical new grip and prompt have
// to arrive together, on the next controller picture, not retroactively.
function hands(r,p,stock,key){
  const {hand:h,out,marks:m,wait}=p,t=other(h),skip=stock||['same','none','tablet'].includes(key);
  const used=skip?h:t,actual=key==='double'?h:used,miss=out!==actual;
  eq([r.hand,r.out,r.seed,r.assets,r.inputs],[h,out,19,assets,p.inputs]);
  eq([m.grab,m.pull,m.inside,m.grip,m.push,m.ready],[3285,3298,3376,3426+wait,3439+wait,3525+wait]);
  eq(r.calls,[[3298,'H23','in'],...miss?[]:[[m.push,'H23','out']]]);
  eq(r.changes,miss?entered:entered.concat([[3451+wait,'exiting'],[3496+wait,'free']]));
  const start=miss?opening:opening.concat([[3495+wait,'unhide',null]]);
  eq(r.events.slice(0,start.length),start);
  const fail=key==='refuse',again=key==='double',result=fail?'unsaved':'kept';
  eq(r.settings,skip?[]:[[m.pass,h,1,fail?0:1,result],...again?[[3402,t,2,2,'kept']]:[]]);
  eq(r.writes,skip?[]:[[m.pass+hz,{light:h}],...again?[[3402+hz,{light:t}]]:[]]);
  for(const k of [m.pass-1,m.pass,m.pass+1,m.grip,m.push]){
    const a=k<=m.pass?h:k===m.pass+1?used:actual;
    const light=k===m.pass?other(used):other(a),bad=fail&&k>=m.pass;
    eq(r.bindings.find(s=>s[0]===k),
      [k,a,other(a),light,mirror(a),bad?'unsaved':'kept',bad?{light:h}:{},side(a)]);
    const s=sample(r,k);
    eq(s.slice(1,6),['hidden',light,36.5,39.1,side(a)]);
    eq(s[10],false); // no modal Settings board while in the night
    if(key!=='tablet')eq(s[8],caption(a));
    if(k===m.grip||k===m.push)eq(s.slice(6,8),[!miss,!miss&&k===m.push]);
  }
  if(key==='guards'){
    eq([m.pass,r.probes.length,new Set(r.probes.map(s=>s[0])).size],[3523,53,53]);
    eq(r.probes.filter(s=>s[2]===0).length,6);
    for(const [name,k,,,a,b,pulses] of r.probes){
      assert(k<m.pass&&pulses===1);
      for(const [pad,which] of [[a,h],[b,t]])eq(pad,name===which+'-pad-down'||name===which+'-pad-prior'?null:which);
    }
  }else eq(r.probes,[]);
  if(p.route==='exit'){
    eq([r.stop,r.events,r.screens,r.jobs,r.distance],[m.ready,start,prefix,[['J3',30,-1,0]],0]);
    eq(r.finish,miss?['night','hidden',22,36.5,39.1,false,false]:['night','free',-1,36.5,37.95,false,false]);
    eq(r.reads,key==='tablet'?[[3388,1],[3395,2],[3407,2]].map(([k,i])=>[k,i,'12:28 AM',fault,haze]):[]);
  }else assert(!miss);
}

function caught(r,hunt,stop,pace,delta){
  eq(r.events.slice(4),[[hunt,'hunt','listener'],[stop,'caught','listener']]);
  eq([r.stop,r.pace,r.distance,r.jobs,r.ticks,r.reads],[stop+1,pace,delta,[['J3',30,-1,0]],[],[]]);
  eq(r.screens,prefix.concat([['caught',stop+1],['title',stop+1]]));
  eq(r.tail,[0,1,6,16,24,84,85,179].map(age=>[age,2,+(age>=85),age>=85]));
  assert(r.drift<=.000001);
}
function repair(r,p,wrist){
  const {marks:m,wait,dial}=p,still=dial==='still',shift=wait-300;
  eq([m.arch,m.hover,m.pressed,m.lift,m.take,m.half,m.turned,m.dialRelease,m.end],
    [4717,7155,7335,7336,7366,7426,7486,7487,7704].map(k=>k+shift));
  eq([r.stop,r.finish,r.screens,r.first,r.heard,r.distance,r.pace,r.drift],
    [m.end,['night','free',-1,40.2,1,false,false],prefix,null,0,61.65,{sneak:2811,run:222},0]);
  eq(r.cross,[[4000,33.983333,37.55],[4821,30,29.983333],[6389,30,13.983333],[6915,36,9.983333]]
    .map(([k,x,z])=>[k+shift,x,z]));
  const tick=m.turned-1;
  eq(r.events.slice(4),still?[]:[[tick,'fixed','J3']]);
  eq(r.jobs,[['J3',30,still?-1:tick/hz,still?3.25:5]]);
  eq(r.ticks,Array.from({length:still?13:20},(_,i)=>[m.hover+(i+1+(i>=12?2:0))*per,(i+1)/4]));
  eq(wrist,[[m.take,0],[m.half,still?0:-45],[m.turned,still?0:-90]]);
  eq(sample(r,m.hover).slice(11),[0,[0,-90]]);
  eq(sample(r,m.lift).slice(11),[3,[-.009167,-90]]);
  eq(sample(r,m.half).slice(11),still?[3.25,[0,-77.142857]]:[4,[0,-51.428571]]);
  for(const k of [m.turned,m.dialRelease,m.resultRead,m.end])
    eq(sample(r,k).slice(11),still?[3.25,[0,-77.142857]]:[5,[0,0]]);
  eq(r.reads.map(([k,cam,,line,loss])=>[k,cam,line,loss]),
    [m.resultUp,m.resultRead].map(k=>[k,1,still?fault:ok,still?haze:null]));
}

export async function verify(group){
  assert(['hands','chase','work'].includes(group));
  const f=await fixtures(),log=[],records=new Map();
  async function run(hand,key,which='trial'){
    const args=options[key]??more[key];assert(args);
    const p=tape(hand,args),m=p.marks,wrist=[],angle=[];
    const r=await play(f[which],p,{refuse:key==='refuse',watch:({k,phase,b,state:s})=>{
      if(phase!=='night')return;
      if(k===m.take||k===m.half||k===m.turned){
        const j=s.fix.pieces.J3,d=j.parts[1];
        eq([j.real,d.kind,d.body,d.takes],[true,'knob','climate_dial@J3',1]);
        wrist.push([k,round(d.turned)||0]);
      }
      if([3555,3585,4035,4050].includes(k))angle.push([k,b.yaw,b.pitch]);
    }});
    hands(r,p,which==='stock',key);
    if(['sprint','leftward'].includes(key))caught(r,3540,3585,{run:61},4.066667);
    if(['quiet','rightward'].includes(key))caught(r,4035,4050,{sneak:526},8.766667);
    if(key==='late')caught(r,6960,6975,{sneak:2295},38.25);
    if(['direct','escape','still','long'].includes(key))repair(r,p,wrist);
    const id=[which,hand,key].join(':');
    assert(!records.has(id));records.set(id,{r,angle});
    const row=[id,hash(r),r.inputs,r.stop,r.probes.length,r.settings.length,r.events.at(-1),r.jobs[0].slice(2),r.drift];
    log.push(row);console.log('Replay',JSON.stringify(row));return r;
  }
  if(group==='hands')for(const h of days){
    const stock=await run(h,'exit','stock'),same=await run(h,'same','stock'),tab=await run(h,'tablet','stock');
    const exit=await run(h,'exit'),no=await run(h,'none');
    eq(stock.inputs,exit.inputs);eq(fixed(stock),fixed(no));eq(fixed(exit),fixed(same));
    eq(await run(h,'same'),same);eq(await run(h,'tablet'),tab);
    for(const key of ['hold','double','refuse'])eq(fixed(await run(h,key)),fixed(exit));
    await run(h,'guards');
  }
  if(group==='chase'){
    for(const [h,key,turn,deg] of [['left','sprint','leftward',55],['right','quiet','rightward',-63]]){
      const a=await run(h,key),b=await run(h,turn);
      eq(fixed(a,'actors seal catch'),fixed(b,'actors seal catch'));
      eq([a.events,a.finish,a.first],[b.events,b.finish,b.first]);
      for(const q of ['gaze','rules','steps','inputs'])assert.notEqual(a[q],b[q]);
      const angles=name=>records.get('trial:'+h+':'+name).angle;
      // The sensor goes through a float32 transform. Bound each raw
      // angular error before rounding for the log. No timing tolerance.
      eq(angles(turn).length,angles(key).length);
      const diffs=angles(turn).map(([k,y,p],i)=>{
        const [t,u,v]=angles(key)[i];eq(k,t);
        assert(Math.abs(y-u-deg*Math.PI/180)<1e-6);
        assert(Math.abs(p-v+14*Math.PI/180)<1e-6);
        return [k,round((y-u)*180/Math.PI),round((p-v)*180/Math.PI)];
      });
      assert(diffs.length>=2);
      console.log('Glance',key,JSON.stringify([diffs,a.actors,a.seal,a.first,a.drift,b.drift]));
    }
    await run('left','late');
  }
  if(group==='work'){
    let first;
    for(const h of days){
      const a=await run(h,'escape'),still=await run(h,'still'),stock=await run(other(h),'direct','stock');
      eq(fixed(a),fixed(stock));eq(fixed(a,'actors gaze path'),fixed(still,'actors gaze path'));
      assert.notEqual(a.seal,still.seal);assert.notEqual(a.tablet,still.tablet);
      if(first)eq(fixed(first),fixed(a));else first=a;
      console.log('Repair',h,JSON.stringify([a.cross,a.pace,a.distance,a.closest,a.reads,still.reads,a.path,a.actors]));
    }
    await run('left','long');
  }
  const digest=hash(log);
  console.log('Verified',group,log.length,digest);return {log,digest};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [group,...extra]=process.argv.slice(2);eq(extra,[]);await verify(group);
}
