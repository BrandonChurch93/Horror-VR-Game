// R591. Two nights, one difference at the grip. Check the closing
// camera, hand-off to catch lighting, and both reports. No live game
// writes or changes to the already recorded visits.
// node tools/lib/locker-pair-check.mjs PREFIX R590_PREFIX
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {WORDS} from '../../src/game/input.js';
import {hash,hz,per,dt,rules,map} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {near} from './return-xr-trace.mjs';
import {chain} from './tent-xr-check.mjs';
import {phase} from './statue-return-check.mjs';
import {warning} from './turn-run-trace.mjs';
import {load as earlier} from './locker-dash-live.mjs';
import {play,start} from './locker-dash-route.mjs';
import {build,load,visits} from './locker-pair-live.mjs';
import {get,at,common,packets,match,history,exposure,light,door} from './locker-pair-trace.mjs';
import {pixels,separate} from './locker-pair-pixels.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,round=x=>+x.toFixed(6);
const unit=a=>new Vector3(...a);
const endText='Grey-box stand-ins: nothing here is final.';
function report(v,line){
  const {result,clock}=v.final,{win,reason,jobs,jobsFixed,caughtBy,hides,bumps,faultsAtEnd}=result;
  eq([jobs,jobsFixed,hides,bumps,faultsAtEnd],[['J3','J6','J11'],3,3,1,[]]);
  const t={night:1,seed:v.first.seed,win,reason,caughtBy,endT:v.final.t,clock,jobs,jobsFixed,
    order:v.first.order,shut:v.first.hides.shut,line};
  const title=['Horror VR Game',line,WORDS.headset.start,
    'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.',
    ...WORDS.headset.help,endText];
  for(const r of v.log.slice(v.interruption.i)){
    eq([r.reports,r.result,r.t,r.alerts,r.player,r.actors,r.pulses],
      [[t],result,v.final.t,v.final.faults,v.final.player,v.final.creatures,win?6:7]);
    if(r.phase==='title')eq([r.isTitle,r.summaryLine,r.title,r.screen],[true,line,title,'title']);
    else eq([r.isTitle,r.summaryLine],[false,'']);
  }
  eq(v.log.at(-1).veil.dark,0);
  return {t,title};
}

export function dawn(v,p){
  const {final:f,interruption:h}=v,{dawn:d}=rules.stage,last=get(v,p,'last-look');
  const words='6 AM. The chain drops from the front doors.';
  const line='Night 1: you made it to 6 AM with all '+rules.jobs.count+' faults fixed. The chain dropped from the front doors.';
  const {t}=report(v,line),links=[chain({...last,label:'last-look'},0)],views=[];
  eq([f.t,f.clock,f.over,f.phase,f.caught,f.brain,h.i-last.i,last.game.phase,last.player.hidden,last.pulses],
    [rules.night-dt,'6:00 AM',true,'title',null,null,1,'free',null,6]);
  eq([last.game.steps,last.phase,last.clockText,last.t,last.game.torch,last.result],
    [hz*rules.night-per,'night','5:59 AM',rules.night-2*dt,true,null]);
  const room=map.rooms.find(m=>m.id==='lobby').rects.reduce((a,b)=>a[3]>b[3]?a:b);
  const point=[(room[0]+room[2])/2,room[3]-map.wall-.06-4.2];
  for(const [i,r] of v.log.slice(h.i).entries()){
    const age=r.clock-v.log[2].clock-h.step,seconds=age/hz,title=seconds>=d.doors+d.words;
    const label=i?'end-'+age:'interrupted',closing=!title&&seconds>d.doors*.35;
    const at=title?[map.start.x,map.start.y]:point;
    eq([r.rig.x,r.rig.z,r.rig.yaw].map(round),[...at,180].map(round),label+' doors');
    eq([r.phase,r.clockText,r.closing,r.prompt,r.catch,r.caught,r.fit.body.lift,r.fit.body.hideEye,r.hide.on],
      [title?'title':'dawn','6:00 AM',closing?words:'',null,null,null,0,null,false],label);
    if(!title)eq([r.screen,r.title],[closing?'words':null,closing?[words]:[]]);
    const fade=title?0:.85*Math.min(1,Math.max(0,(seconds-d.doors)/.6));
    const cut=!i||age===(d.doors+d.words)*hz?Math.max(0,1-r.controls.n/(hz*XR.dark.cut)):0;
    eq([r.veil.cut,r.veil.dark].map(round),[cut,Math.max(fade,cut)].map(round),label+' dawn cut');
    links.push(chain({...r,label},title?0:age));
    views.push({label,age,phase:r.phase,screen:r.screen,veil:r.veil.dark});
  }
  eq([links[0].hash,links[2].hash,links.at(-1).hash],[links[1].hash,links[1].hash,links[1].hash]);
  eq([new Set(links.map(a=>a.hash)).size,links[1].first,links.find(a=>a.age===180).first],[4,1.15,.05]);
  eq(views.map(q=>q.age),[15,60,90,120,180,240,300,360,389,390,450]);
  return {report:t,words,views,links};
}

// The first pictured catch is not age zero. game.step freezes the
// interpolated creature, one body step into this rules interval;
// caught() publishes a rounded origin. The XR turn uses that origin
// against the alpha-zero flat view. Do not substitute the chase node.
export function impact(v){
  const {interruption:h}=v,c=rules.stage.catch,b=v.beats.at(-1);
  const line='Night 1: The Statue caught you at '+v.final.clock+', with 3 of 3 faults fixed.';
  const {t}=report(v,line),views=[],end=v.log[h.i];
  const g=end.game,previous=v.beats.at(-2).track[0][4],next=b.track[0][4];
  eq([h.step-b.step,b.step%per,per,b.witness.t],[1,0,15,h.t]);
  const position=previous.map((u,i)=>u+(next[i]-u)/per),cm=x=>+x.toFixed(2);
  const from=position.map(cm),far=cm(Math.hypot(position[0]-g.x,position[1]-g.z));
  const [px,pz]=b.witness.guard,face=Math.atan2(px-from[0],pz-from[1]);
  assert.notDeepEqual(from,next.map(cm));
  eq([from,far],[[19.51,37.44],2.34]);
  eq([g.phase,b.caught,b.witness.hidden,v.final.player.hidden,h.result.hides,h.catch.steps],
    ['entering','getting in',-1,null,3,2]);
  const after=+(c.turn*.5+c.face*c.gutter).toFixed(3);
  eq(b.sounds.filter(q=>['scream','catch hit'].includes(q.what)),
    [{what:'scream',who:'statue'},{what:'catch hit',who:'statue',after}]);
  let cut=v.log[h.i-1].veil.cut;eq(cut,1);
  for(const r of v.log.slice(h.i)){
    const {caught:a,catch:hit,torch:l,fit:{body:o}}=r;
    const k=r.clock-v.log[2].clock-h.step,title=k>=(c.turn+c.face+c.black)*hz;
    if(title){eq(r.phase,'title');continue;}
    const q=phase(k),aim=hit.aim,why='catch step '+k;
    cut=Math.max(0,cut-r.controls.n/(hz*XR.dark.cut));
    eq([r.veil.cut,r.veil.dark].map(round),[cut,q.black?1:cut].map(round),why+' cut');
    eq([hit.steps,hit.who,a.k,a.beam,a.black,l.on,a.from,a.far,a.since],
      [k,0,q.k,q.beam,q.black,q.beam,from,far,+(k/hz).toFixed(3)],why);
    const view={age:k,fade:r.veil.dark,...q};views.push(view);
    if(q.black){eq(aim,null);continue;}
    eq([hit.shown,aim.head],[true,hit.head],why+' head');
    const u=Math.min(1,k/(hz*c.turn)),d=o.look*rad-face;
    near(aim.pitch,g.pitch*rad*(g.pitch>0?q.k*q.k:u),1e-7,why+' pitch');
    near(aim.yaw,face+u*Math.atan2(Math.sin(d),Math.cos(d)),1e-7,why+' turn');
    const origin=new Vector3(o.hx,o.eye,o.hz),head=unit(hit.head);
    const lamp=unit(XR.catch.light).applyEuler(new Euler(aim.pitch,aim.yaw,0,'YXZ')).add(origin);
    near(lamp.distanceTo(unit(l.pos)),0,1e-7,why+' spotlight');
    const target=head.clone().sub(lamp).normalize().multiplyScalar(10).add(lamp);
    near(target.distanceTo(unit(l.aim)),0,1e-7,why+' target');
    const relative=head.sub(origin).applyEuler(new Euler(-aim.pitch,-aim.yaw,0,'ZXY'));
    if(q.k===1)near(-relative.z,c.reach,.013,why+' reach');
    view.depth=-relative.z;view.distance=relative.length();
  }
  eq(views.map(q=>q.age),[2,6,18,36,50,72,85,120]);
  return {report:t,views,after,face,position,from,far};
}

// Inject faults into isolated copies. In particular, "entering", a
// successful pull, a lit actor and a visible head are four different
// statements. Reject each incorrect statement for its own reason.
async function controls(item,old,ref,result,wait){
  const {v,plan:p}=item,L=p.labels,hit=v.interruption,take=p.name==='take';
  const original=hash(v),checks=[];
  const reject=(name,fn)=>{
    assert.throws(fn,e=>e.code==='ERR_ASSERTION',name);checks.push(name);
  };
  const change=(name,key,i,alter,verify)=>{
    const list=v[key].slice();
    assert(Number.isSafeInteger(i)&&list[i],name);
    const entry=structuredClone(list[i]);alter(entry);assert.notDeepEqual(entry,list[i],name);
    list[i]=entry;reject(name,()=>verify({...v,[key]:list},p));
  };
  const row=(name,k,alter,test=packets)=>change(name,'log',at(v,k).i,alter,test);
  const beat=(name,k,alter)=>change(name,'beats',k/per,alter,x=>history(x,p,ref));
  const end=(name,i,alter)=>change(name,'log',hit.i+i,alter,take?impact:dawn);
  row('wrong camera before leaving the desk',L['court-feed'],r=>r.climate.words.camera=5,x=>common(x,p,old));
  row('controller changed at watch',start,r=>r.controls.right.buttons[0]=1);
  row('missing step of the approach',L.middle,r=>r.game.steps--);
  row('left stick run click',L.launch,r=>r.controls.left.buttons[3]=1,door);
  row('left grip not tracked',L.offer,r=>r.fit.inRig.left[0]+=.01,grips);
  row('misplaced head',L.quarter,r=>r.head.z+=.02,lenses);
  row('skipped draw on first squeeze',L.grasp,r=>r.draws.omit=true);
  row('early squeeze',L.offer,r=>r.controls.left.buttons[1]=1,door);
  row('hand missed the handle',L.grasp,r=>r.near=false,door);
  row('hinge jumped',L['arc-100'],r=>r.panel.at[2]+=.02,door);
  row('glove not on the arc',L['arc-199'],r=>r.hand[0]+=.02,door);
  row('wrong pull accepted',L.commit,r=>r.cur.spent=!r.cur.spent,door);
  row('false travel',L.commit,r=>r.cur.d+=.001,door);
  row('second hide pulse',L.threshold,r=>r.pulses++,door);
  row('entry mistaken for cover',L.cross,r=>r.player.hidden='H22',door);
  row('frozen mesh moved',L.brake,r=>r.meter.bones[2][1][13]+=.01,light);
  row('wrist turned without input',L.commit,r=>r.controls.right.rot=[0,0,0,1],light);
  row('spotlight shifted',L.threshold,r=>r.torch.pos[0]+=.01,light);
  row('beam changed at transition',L.cross,r=>r.intent.beam.dir[1]+=.02,light);
  beat('misread grip request',L.threshold,r=>r.input.hide=take?-1:21);
  beat('Statue ignored a hold',L.threshold,r=>r.watch.seen[0][1]=false);
  beat('recorder repair not credited',L.threshold,r=>r.jobs[2][1]=-1);
  beat('light hold changed after the pull',L.threshold+per,r=>r.recorder.lit=!r.recorder.lit);
  change('post-stride path length','beats',L.threshold/per+1,b=>b.watch.seen[0][2]+=.01,exposure);
  change('claimed earlier contact','beats',L.threshold/per,b=>b.caught='getting in',exposure);
  end('false winning report',0,r=>r.reports[0].win=!r.reports[0].win);
  end('different report on title',v.log.length-1-hit.i,r=>r.summaryLine='');
  if(take){
    row('invisible cut removed',L.cross,r=>r.veil.dark=0,door);
    row('changed right trigger on matched pull',L.commit,r=>r.controls.right.buttons[0]=1,
      x=>match(wait,{...item,v:x}));
    beat('claimed safe locker',34545,r=>r.witness.hidden=21);
    end('first catch mislabeled as instant',0,r=>r.catch.steps=0);
    end('chase node substituted for the catch origin',0,r=>r.caught.from=v.beats.at(-1).track[0][4].map(x=>+x.toFixed(2)));
    end('changed lunge distance',0,r=>r.caught.far+=.01);
    end('catch spotlight not on head',1,r=>r.torch.aim[2]+=.02);
    end('catch without black',6,r=>r.veil.dark=0);
  }else{
    row('short pull created entry',L.cross,r=>r.game.phase='entering',door);
    beat('dropped final light',43185,r=>r.input.flash=false);
    end('chain did not drop',4,r=>r.links[13]=1.15);
    end('missing dawn words',5,r=>r.closing='');
  }
  const {list}=result.photos;
  for(const [name,edit] of [
    ['duplicate image',a=>a[1].label=a[0].label],
    ['held light means visible',a=>{const e=a[0].eyes[0];assert(!e.signal);e.signal=true;}],
    ['ending counts as a warning',a=>a.find(q=>q.phase!=='night').phase='night']
  ]){
    const fake=structuredClone(list);edit(fake);reject(name,()=>separate(v,fake));
  }
  const shots=v.shots.slice();shots[0]=structuredClone(shots[0]);
  shots[0].frames[2].image.rgb='0'.repeat(64);
  await assert.rejects(()=>pixels({...item,v:{...v,shots}}),e=>e.code==='ERR_ASSERTION'&&e.message.includes('original RGB'));
  checks.push('restoration did not match');
  eq(hash(v),original);eq(checks.length,new Set(checks).size);
  return checks;
}

export async function inspect(prefix,control){
  const {api}=await engine(),bundle=await build();
  try{
    const old=earlier(control,'dash'),visitsByName=visits.map(mode=>load(prefix,mode));
    const paired=match(...visitsByName),runs=[];
    for(const item of visitsByName){
      const {v,plan:p,visit,observations}=item,name=p.name;
      const net=network(v,bundle),shared=common(v,p,old),timing=packets(v,p),draw=timing.draws;
      const hands=grips(v,p),eyes=lenses(v);
      eq([hands.poses,eyes.count],[v.log.length*2,v.log.length]);
      const ref=await play(api,p),result=history(v,p,ref),lamp=light(v,p),latch=door(v,p);
      const ending=name==='wait'?dawn(v,p):impact(v);
      const music=warning(v),photos=await pixels(item);
      eq([photos.list.length,ending.report.line],[timing.shots,timing.report]);
      const pursuit=exposure(v,p);
      const r={name,visit,observations,net,shared,timing,draw,hands,eyes,result,lamp,latch,pursuit,ending,music,photos};
      r.rejected=await controls(item,old,ref,r,visitsByName[0]);
      runs.push(r);
    }
    const [a]=visitsByName;
    eq(runs[0].shared,runs[1].shared);
    eq(runs[0].latch.rows.slice(0,6),runs[1].latch.rows.slice(0,6));
    eq(runs[0].lamp.held,runs[1].lamp.held);
    const data={build:bundle.summary,version:a.v.version,renderer:a.v.card,iwer:a.v.iwer,paired,runs};
    return {...data,digest:hash(data)};
  }finally{bundle.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,control,...rest]=process.argv.slice(2);eq(rest,[]);assert(prefix&&control);
  const r=await inspect(prefix,control);console.log(JSON.stringify(r));
  console.log('Paired visits',r.digest);
}
