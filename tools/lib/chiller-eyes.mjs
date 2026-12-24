// R672. Inspect the moving frame from each eye. Never conflate the
// hunter's rule sight, a projected head, its bare bulb or its body.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {cloud} from './chiller-run.mjs';
import {order,ages,pictures,contact} from './chiller-live.mjs';
import {lampEyes} from './fuse-eyes.mjs';
const eq=assert.deepStrictEqual;
const key=(m,k,a=0)=>[m,k,a].join(':');
const mm=d=>Math.round(d*1000);

export async function sample(p,s,r,b){
  const k=s.step,m=p.mode,hit=k===contact[m],id=key(m,k,s.age);
  const taking=m!=='miss'&&k>=(m==='sprint'?7291:7366);
  const inside=m==='sprint'&&k>=7366;
  const phase=inside?'hidden':taking?'entering':'free';
  const q=await lampEyes(p,s,r,b,phase,taking?6:-1,inside?'H7':null,hit);
  if(m==='probe')return q;
  eq([q.room,q.shown,q.torch,q.black,q.panel.fixed,q.panel.worked],
    ['plant',true,k<7074||m==='lit',s.age===85,116.75,3],id);
  eq([q.device,r.player.gettingIn,r.hide.on],
    [!['wait','sprint'].includes(m)&&k>=7089&&k<7120,phase==='entering',inside],id);
  const c=r.cur,grip=c?.code==='H7'&&c.mode==='in'
    ?[mm(c.d),c.held,c.spent,r.pulses,r.intent.use]:null;
  if(phase==='hidden')eq([r.hide.i,r.player.hidden],[6,'H7'],id);
  if(hit)eq([r.caught.who,q.prompt,r.catch.steps,q.hidden],['lamp',null,q.age,null],id);
  return {...q,grip,look:[r.game.yaw,r.game.pitch],moving:r.controls.left.axes.slice(2)};
}

export function evaluate(views,stats){
  const at=new Map(),dark=[],clip=[],screens=[],slide=[],turn=[],inside=[],impact=[];
  const partial=[],onlyBulb=[],off=[],both=[];
  eq(stats.map(x=>x.mode),order);
  for(const m of order){
    const end=contact[m];
    eq(views.filter(q=>q.m===m).map(q=>[q.k,q.age]),
      [...pictures[m].map(k=>[k,0]),...end?ages.map(a=>[end,a]):[]]);
  }
  for(const q of views){
    const {m,k,age,eyes}=q,id=key(m,k,age);
    assert(!at.has(id));at.set(id,q);
    if(m==='probe')continue;
    if(eyes.some(e=>e.words?.out))clip.push([id,eyes.map(e=>e.words?.out??0)]);
    if(q.tablet){
      eq([q.face,q.cam,q.strip[1]],['picture',0,'Nothing broken right now.'],id);
      const parts=eyes.map(e=>{
        eq(e.calls,[1,1,1],id);
        const p=e.strip.parts[1];
        return [e.face.parts[0].visible,e.tiles.parts.filter(t=>t.visible).length,p.pixels,p.visible,p.bright];
      });
      screens.push([id,q.device,q.exposure,parts]);
      if(k===7089)for(const [face,,pixels] of parts){assert(face>0);eq(pixels,0);}
      if(k===7119)for(const e of eyes){
        eq([e.face.inFrame,e.tiles.inFrame,e.strip.inFrame],[true,true,true],id);
        for(const f of [e.face.parts[0],...e.tiles.parts,...e.strip.parts.slice(0,2)])
          assert(f.bright>0&&f.visible>0,id);
      }
    }
    if(q.grip)slide.push([id,q.hand,...q.grip]);
    const counts=eyes.map(e=>[e.body.strong,e.body.headStrong,e.bulb.strong,e.body.grid.clears]);
    const row=[id,q.t,q.mode,q.actor.sees,q.dist,...counts];
    if(q.phase==='caught')impact.push(row);
    else if(q.cover==='hidden')inside.push(row);
    else if(q.pace==='run')turn.push(row);
    if(q.dark===1||q.black){dark.push(id);continue;}
    assert(q.range.every(e=>e.lit>0),id);
    const visible=eyes.filter(e=>e.body.strong).length;
    (visible===2?both:visible===1?partial:off).push(id);
    if(eyes.some(e=>!e.body.strong&&e.bulb.strong))onlyBulb.push(id);
  }
  eq(at.size,74);
  const get=(...args)=>{const id=key(...args);assert(at.has(id),id);return at.get(id);};
  for(const m of ['wait','check','lit','miss']){
    const held=m!=='miss';
    const a=get(m,7356);eq(a.grip,held?[200,true,true,3,true]:[0,false,false,2,false]);
    if(m!=='wait')eq(get(m,7355).grip,held?[199,true,false,2,false]:[0,false,false,2,false]);
    if(['wait','check'].includes(m)){
      eq([get(m,7119).device,get(m,7119).actor.sees],[m==='check',true]);
      eq([get(m,7156).actor.sees,get(m,7201).actor.sees],[true,false]);
    }
  }
  const run=k=>get('sprint',k);
  eq(run(7278).grip,[199,true,false,2,false]);
  eq(run(7279).grip,[200,true,true,3,true]);
  eq([run(7186).phase,run(7186).t,run(7186).actor.sees],['night',119.75,false]);
  eq([run(7291).cover,run(7365).cover,run(7366).cover],['entering','entering','hidden']);
  eq([run(7366).t,run(7366).hidden,run(7771).t,run(7771).mode],[122.75,'H7',129.5,'patrol']);
  const last=run(7964);
  eq([last.t,last.mode,last.hidden,last.torch,last.device],[132.5,'patrol','H7',false,false]);
  eq([get('check',7201).actor.sees,get('lit',7201).actor.sees],[false,true]);
  for(const [m,k] of Object.entries(contact)){
    const touch=get(m,k),end=get(m,k,85);
    eq([touch.cover,touch.black,end.black],[m==='miss'?'free':'entering',false,true]);
    for(const a of [17,22,42]){
      const lunge=get(m,k,a);
      assert(lunge.eyes.every(e=>e.body.grid.clears&&e.body.headStrong),key(m,k,a));
    }
  }
  const findings={dark,clip,screens,slide,turn,inside,impact,partial,onlyBulb,off,both};
  for(const [label,rows] of Object.entries(findings))console.log(label,JSON.stringify(rows));
  return findings;
}

export async function audit(w='out/work'){
  const {visits,views,...record}=await cloud(w,sample);
  eq(Object.keys(visits),order);
  return {...record,findings:evaluate(views,record.stats),views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const obj=await audit(),bytes=Buffer.from(JSON.stringify(obj)+'\n'),file='out/work/pixels519.json';
  if(op==='write')fs.writeFileSync(file,bytes,{flag:'wx',flush:true});
  if(op!=='scan')assert(bytes.equals(fs.readFileSync(file)));
  console.log('Evidence',sha(bytes),bytes.length,hash(obj.findings));
}
