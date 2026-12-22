// R590. The eye, the right hand and the night rules can disagree.
// Audit the intact visit first, then try to break the comparisons.
// node tools/lib/locker-dash-check.mjs PREFIX PREVIOUS
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz,per,dt,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {near} from './return-xr-trace.mjs';
import {warning} from './turn-run-trace.mjs';
import {load as earlier} from './desk-ward-live.mjs';
import {build,load} from './locker-dash-live.mjs';
import {itinerary,play,start} from './locker-dash-route.mjs';
import {packets,prefix,history,crossing,handLight,pursuit} from './locker-dash-trace.mjs';
import {doorway} from './locker-dash-door.mjs';
import {choices,checkChoices,pullOnly,wristOnly,earlySqueezes,checkSqueezes} from './locker-dash-choice.mjs';
import {pixels} from './locker-dash-pixels.mjs';

const eq=assert.deepEqual,rad=Math.PI/180;
const key=(v,k)=>v.log.find(r=>r.game.steps===k);
const stop=34276;

// Once caught, the light no longer belongs to the hand. Reconstruct
// the position and sightline of that light from the viewer's head.
export function impact(v){
  const {i,clock}=v.interruption,c=rules.stage.catch,proof=[],unit=a=>new Vector3(...a);
  const facing=v.log[i].catch.aim.yaw,after=(c.turn/2+c.face*c.lunge)*hz;
  const ages=[];
  for(const r of v.log.slice(i)){
    const k=r.clock-clock,s=k/hz;
    if(r.phase==='title'){
      assert(k>=(c.turn+c.face+c.black)*hz);continue;
    }
    const {fit:{body:b},caught,catch:hit,torch:t}=r,a=hit.aim;
    const u=Math.min(1,s/c.turn),travel=Math.min(1,Math.max(0,(s-c.turn/2)/(c.face*c.lunge)));
    const dark=s>c.turn+c.face;
    eq([hit.who,hit.steps,caught.k,caught.black,caught.beam,t.on],[2,k,+travel.toFixed(3),dark,true,true]);
    ages.push(k);
    if(dark){eq([a,r.veil.dark],[null,1]);continue;}
    eq([hit.shown,hit.head,r.veil.dark],[true,a.head,0]);
    const d=b.look*rad-facing;
    near(a.pitch,u*r.game.pitch*rad,1e-7,'head pitch');
    near(a.yaw,facing+u*Math.atan2(Math.sin(d),Math.cos(d)),1e-7,'head yaw');
    const base=new Vector3(b.hx,b.eye,b.hz),head=unit(hit.head);
    const pos=unit(XR.catch.light).applyEuler(new Euler(a.pitch,a.yaw,0,'YXZ')).add(base);
    const target=head.clone().sub(pos).normalize().multiplyScalar(10).add(pos);
    near(pos.distanceTo(unit(t.pos)),0,1e-7,'lunge light');
    near(target.distanceTo(unit(t.aim)),0,1e-7,'lunge aim');
    const relative=head.sub(base).applyEuler(new Euler(-a.pitch,-a.yaw,0,'ZXY'));
    proof.push({k,travel,relative:relative.toArray(),depth:-relative.z});
  }
  eq(ages,[0,6,18,36,50,72,85,120]);near(after,24,1e-9,'contact to hit');
  return {ages,after,proof};
}

// Compare drawn actors to the interpolated game, not the position at
// the next rules update. Record how far off centre each pursuer is.
export function framing(v,ref){
  const poses=[],samples=[],p=ref.plan,cm=x=>+x.toFixed(2)||0;
  for(const a of ref.frames.filter(f=>f.i>=p.split-1)){
    const r=v.log[a.i];
    if(r.phase!=='night'){eq(a.shown,null);continue;}
    const posed=a.shown.map(({id,awake,x,z,up},j)=>({name:id,shown:j===0||awake,at:[cm(x),j?0:cm(.5*up),cm(z)]}));
    eq(r.figures,posed,'presentation '+a.k);
    poses.push(posed);
    if(!p.payload.marks.includes(a.k))continue;
    const {x,z,yaw,pitch}=r.head;
    const dirs=[0,2].map(j=>{
      const f=a.shown[j],dx=f.x-x,dz=f.z-z;
      eq([r.actors[j].id,f.id,f.awake],j?['listener','listener',true]:['statue','statue',true]);
      const heading=Math.atan2(-dx,-dz)/rad,relative=((heading-yaw+540)%360+360)%360-180;
      return {actor:f.id,at:[f.x,f.z],relative,range:Math.hypot(dx,dz)};
    });
    samples.push({step:a.k,yaw,pitch,dirs});
  }
  eq(samples.map(s=>s.step),p.payload.marks.filter(k=>k<stop));
  return {count:poses.length,roots:hash(poses),samples};
}

export function join(v,frames,photos,portal){
  const night=photos.list.filter(m=>m.phase==='night');
  eq([night.length,frames.samples.length,night.at(-1).step],[photos.night,photos.night,stop-1]);
  const warnings=[],single=[],partial=[];
  for(const [j,m] of night.entries()){
    const a=frames.samples[j],slot=j===0?0:1,object=a.dirs[slot];
    eq([m.step,m.actor,m.phase,m.beam],[a.step,object.actor,'night',true]);
    if(j===0){
      for(const [i,e] of m.eyes.entries()){
        eq(portal.eyes[i].projection.total,e.count);
        eq([e.changed,e.strong],[0,0]);assert(e.count>0);
      }
      continue;
    }
    // We ran away from the Listener. An absence here should not be
    // diagnosed as a low-contrast face inside the field of view.
    assert(Math.abs(object.relative)>90);
    for(const e of m.eyes)eq([e.count,e.body,e.strong,e.type],[0,0,0,'outside']);
    const pass=m.eyes.map(e=>e.strong>0&&e.cells>=12&&e.mean>=16);
    eq(pass,m.eyes.map(e=>e.signal));
    if(pass.every(Boolean))warnings.push(m.step);
    else if(pass.some(Boolean))single.push(m.step);
    if(m.eyes.some(e=>e.clipped))partial.push(m.step);
  }
  eq(warnings,photos.preContact);
  eq([warnings,single,partial,photos.complete],[[],[],[],[]]);
  eq([photos.catchSignals,photos.wholeCatch],[[6,18,36,50,72],[6,18]]);
  eq(photos.list.filter(a=>a.black||a.phase==='title').map(a=>a.label),['end-85','end-240']);
  const contact=v.interruption.step;
  return {warnings,whole:photos.complete,single,partial,contact,leadSteps:warnings.map(k=>contact-k)};
}

async function rejectCorruption(item,ref,old,result){
  const {v,plan:p}=item,items=[],L=p.labels;
  const bad=(id,f)=>{assert.throws(f,e=>e.code==='ERR_ASSERTION',id);items.push(id);};
  const alter=(id,field,i,edit,fn)=>{
    const a=v[field].slice();
    assert(Number.isInteger(i)&&a[i],id);
    edit(a[i]=structuredClone(a[i]));
    bad(id,()=>fn({...v,[field]:a},p));
  };
  const frame=(id,k,edit,fn=packets)=>alter(id,'log',key(v,k).i,edit,fn);
  const beat=(id,k,edit,fn=pursuit)=>alter(id,'beats',k/per,edit,fn);
  const same=a=>prefix(a,p,old),records=a=>history(a,p,ref);
  frame('different camera at the desk',L['court-feed'],r=>r.climate.words.camera=5,same);
  frame('blank second camera',L['next-feed'],r=>r.recorder.feed.calls=0,same);
  frame('different light before leaving',start,r=>r.torch.on=false,same);
  frame('missing run click',L.launch,r=>r.controls.left.buttons[3]=0);
  frame('right stick released',L.quarter,r=>r.controls.right.axes[2]=0);
  frame('unexpected left grip',L.brake,r=>r.controls.left.buttons[1]=1);
  frame('missing right-hand pose',L.glance,r=>r.fit.inRig.right[1]+=.01,grips);
  frame('head shifted',L.middle,r=>r.head.z+=.01,lenses);
  frame('skipped doorway',start,r=>r.draws.omit=true);
  frame('beam not on the hand',L.brake,r=>r.torch.pos[0]+=.1,handLight);
  frame('frozen head moves',L.middle,r=>r.meter.bones[2][1][13]+=.01,handLight);
  frame('wrist direction changed',L.quarter,r=>r.controls.right.rot=[0,0,0,1],handLight);
  frame('wrong turn compensation',L.glance,r=>r.fit.body.look+=2,handLight);
  frame('locker not in reach',L.reach,r=>r.near=false,records);
  frame('invented lever travel',L.reach,r=>r.cur.d=.01,records);
  frame('extra hand action',L.brake,r=>r.pulses++,records);
  frame('Listener shifted',L.glance,r=>r.figures[2].at[2]+=.01,a=>framing(a,ref));
  frame('camera mismatch',start,r=>r.portal.eyes[0].world[12]+=.05,a=>doorway(key(a,start),a.shots[0]));
  frame('moved skin vertex',start,r=>r.portal.positions[0][0]+=.01,a=>doorway(key(a,start),a.shots[0]));
  frame('missing wall survey',start,r=>r.portal.surfaces=[],a=>doorway(key(a,start),a.shots[0]));
  beat('dropped sprint noise',34200,b=>b.witness.sound=[]);
  beat('mistimed hearing',34215,b=>b.witness.heard-=dt);
  beat('different direct distance',34245,b=>b.direct+=.1);
  beat('incorrect route',34245,b=>{b.witness.dist+=.1;b.watch.seen[2][2]+=.1;});
  beat('false locker entry',34260,b=>b.witness.hidden=21);
  beat('hunt request omitted',34200,b=>b.sounds=b.sounds.filter(s=>s.what!=='hunt starts'));
  beat('music omitted',34260,b=>b.sounds=b.sounds.filter(s=>s.what!=='music'));
  beat('impact late',34275,b=>b.sounds.find(q=>q.what==='catch hit').after+=dt);
  beat('premature contact',34260,b=>b.caught='idle');
  beat('Statue ignores the beam',34230,b=>b.watch.seen[0][1]=false,records);
  beat('credit reversed',34245,b=>b.jobs[2][1]=-1,records);
  alter('catch light misses', 'log',v.interruption.i+1,r=>r.torch.aim[0]+=.05,impact);
  alter('missing cut','log',v.interruption.i+7,r=>r.veil.dark=0,impact);
  alter('duplicated exposure','shots',1,q=>q.frames[0].frame=q.frames[1].frame,packets);
  const photos=structuredClone(result.photos);
  photos.list.find(m=>m.phase==='caught').phase='night';
  bad('lunge counted as warning',()=>join(v,result.frames,photos,result.door));
  const options=result.options;
  function twist(id,edit){
    const {runs,record}=structuredClone(options);
    edit(Object.fromEntries(runs.map(q=>[q.name,q])),record);
    bad(id,()=>checkChoices(runs,record));
  }
  twist('false dawn',({take})=>take.result.win=true);
  twist('short pull credited',({wait})=>wait.uses.push([34506,'free']));
  twist('forgotten entry',({brace})=>brace.seen=false);
  twist('different stop',(_,r)=>r.take.before='other');
  const wait=itinerary('wait'),take=itinerary('take'),over=itinerary('over');
  const j=wait.timeline.find(t=>t.k===wait.labels.commit).i;
  take.rows[j].right.buttons[0]=1;
  bad('extra trigger on the 201 mm pull',()=>pullOnly(wait,take));
  take.rows[j].right.buttons[0]=0;take.rows[j].left.pos[0]+=.001;
  bad('unmatched hand during wrist test',()=>wristOnly(over,take));
  const quick=structuredClone(result.early);
  quick[1].hidden=true;
  bad('entry mistaken for cover',()=>checkSqueezes(quick));
  quick[1].hidden=false;quick[0].held=true;
  bad('closed outside the grip radius',()=>checkSqueezes(quick));
  quick[0].held=false;quick[2].motion.at(-1)[4]++;
  bad('duplicate grip pulse on entry',()=>checkSqueezes(quick));
  const shots=v.shots.slice();shots[0]=structuredClone(shots[0]);
  shots[0].frames[2].image.rgb='0'.repeat(64);
  await assert.rejects(()=>pixels({...item,v:{...v,shots}}),e=>e.code==='ERR_ASSERTION'&&e.message.includes('original RGB'));
  items.push('changed restored image');
  return items;
}

export async function inspect(prefixPath,control){
  const {api}=await engine(),b=await build();
  try{
    const item=load(prefixPath),old=earlier(control,'guard'),{v,plan:p,visit,observations}=item;
    const net=network(v,b),shared=prefix(v,p,old),timing=packets(v,p);
    const hands=grips(v,p),eyes=lenses(v),draw=timing.draws;
    eq([hands.poses,eyes.count],[v.log.length*2,v.log.length]);
    const ref=await play(api,p),result=history(v,p,ref),travel=crossing(ref);
    const frames=framing(v,ref),light=handLight(v,p),door=doorway(key(v,start),v.shots[0]);
    const sound=pursuit(v),statue=warning(v),caught=impact(v),photos=await pixels(item);
    const visible=join(v,frames,photos,door),options=await choices(api,ref);
    eq([options.base.controls,result.steps,result.planned,timing.shots,frames.count],
      [shared.inputs,stop,stop+1,photos.list.length,light.poses]);
    eq([sound.contact,sound.after,options.runs[0].proof.body],[result.t,caught.after/hz,result.body]);
    const early=await earlySqueezes(api,ref);
    const r={name:p.name,visit,observations,net,draw,hands,eyes,shared,timing,result,travel,frames,light,door,
      sound,statue,caught,photos,visible,options,early};
    r.ignored=await rejectCorruption(item,ref,old,r);
    const data={build:b.summary,renderer:v.card,version:v.version,iwer:v.iwer,runs:[r]};
    return {...data,digest:hash(data)};
  }finally{b.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,previous,...extra]=process.argv.slice(2);eq(extra,[]);assert(prefix&&previous);
  const r=await inspect(prefix,previous);
  console.log(JSON.stringify(r));console.log('Checked',r.digest,r.runs.length);
}
