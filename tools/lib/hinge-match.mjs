// Cross-check the earlier build against the candidate. The same stick,
// controller and button stream must yield a different *grip*, but the
// same walk, release gates and final exit. No comparison by eye alone.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {outage,hinged} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual,close=(v,t,eps=.001)=>assert(Math.abs(v-t)<eps,v+' vs '+t);
const names=['Left','Right'];
const point=(list,name)=>{const hits=list.filter(v=>v[0]===name);eq(hits.length,1);return hits[0];};
const retain=(v,keys)=>Object.fromEntries(keys.map(k=>{assert(k in v,k);return [k,v[k]];}));
function validate(b,n){
  const old=b.base,now=n.base;
  const sources=Object.keys(old.identity.sources);
  eq(sources,Object.keys(now.identity.sources));
  eq(sources.filter(k=>old.identity.sources[k]!==now.identity.sources[k]),['src/xr/way.js']);
  const {game,measured,...result}=old.outcome;
  eq(now.outcome,{game:hinged.game,measured:now.outcome.measured,...result});
  eq([result.open,result.exits,result.refused,result.absent,result.falseEntries],
    [128,128,56,10,38]);
  eq([result.byKind,result.squeezeOnly],[{shut:72,soft:36,among:10,under:10},20]);
  eq(old.offsets.map(p=>p[0]),[0,40,80,120,160,199,200]);
  eq(now.offsets,old.offsets.map(([d])=>[d,0]));
  eq(old.offsets.slice(-2),[[199,60.00167],[200,60.66741]]);
  const same=['historical','inputs','sampleCount','other','ids','hands','guards'];
  eq(retain(old,same),retain(now,same));
  eq([old.hands,old.ids.length,old.sampleCount,old.other],[{left:36,right:36},12,1628,1076]);
  assert.notEqual(old.readings,now.readings);
  for(const [v,g] of [[b,outage],[n,hinged]]){
    const m=v.base.identity,r=v.path.report;
    eq([m.game,m.tree,m.js,m.manifest,v.base.outcome.game,r.game],[g.game,g.tree,g.js,g.manifest,g.game,g.game]);
    eq([r.tests,r.readings,r.offAxis,v.path.rows.length],[24,2208,192,24]);
    eq(r.inputs,digest(v.path.rows.map(x=>x.visits)));
    eq(r.outcomes,digest(v.path.rows.map(({test,pull,enter,push,leave})=>({test,pull,enter,push,leave}))));
    eq(v.path.rows.map(x=>x.test.code+x.test.hand).sort(),old.ids.flatMap(k=>['left','right'].map(h=>k+h)).sort());
    eq([r.peakMM,r.caught,r.wrong,r.miss,r.over],v===b?[60.66741,0,96,48,48]:[0,24,0,0,0]);
    for(const x of v.path.rows){
      eq(x.catch,v===n);
      const [single,runs]=x.trace;
      eq(single.length,15);eq(runs.length,77);
      const free=runs.filter(p=>p[0].startsWith('free-'));eq(free.length,24);
      eq(free.at(-1).slice(2,4),[0,false]);
      eq(x.checks.map(c=>c.slice(0,2)),[...Array(2)].flatMap(()=>[['catch',139],['catch',141],['keep',299],['keep',301]]));
      for(const c of x.checks)eq(c[3],c[v===b?4:5]);
      for(const t of [single,runs])for(const [,step,d,held,separation,gap] of t){
        assert(step>0&&d>=0&&d<=200&&typeof held==='boolean'&&separation>=0);
        close(gap,v===n?0:360-Math.sqrt(360**2-d**2),.00002);
      }
      eq(point(single,'recatch')[3],v===n);
      eq(point(single,'draw-back')[2],v===n?80:165);
      eq(point(single,'pull-199')[2],199);
      eq(point(single,'in-cross')[2],200);
    }
  }
  eq(n.path.report.inputs,b.path.report.inputs);eq(n.path.report.outcomes,b.path.report.outcomes);
  for(const [i,x] of n.path.rows.entries()){
    const y=b.path.rows[i];
    eq(x.checks.map(c=>c.toSpliced(3,1)),y.checks.map(c=>c.toSpliced(3,1)));
    for(const j of [0,1])eq(x.trace[j].map(c=>c.slice(0,2)),y.trace[j].map(c=>c.slice(0,2)));
  }
  for(const side of names){
    const l=b[side],r=n[side],hand=side.toLowerCase();
    const fixed=['hand','commands','inputs','actual','steps','phases','signals','positions','eyes','controls'];
    eq(retain(l,fixed),retain(r,fixed));
    eq(l.hand,hand);eq(l.controls.length,12);
    eq([l.game,r.game,l.caught,r.caught,l.back],[outage.game,hinged.game,false,true,165]);
    // IWER quantises each pose. Compare with the nominal millimetres
    // here and with the unrounded, recorded hand below.
    close(r.back,80,.00002);
    close(l.peak,60.66741);eq(r.peak,0);
    close(l.actualReach,120);close(l.logicalReach,169.19906);
    close(r.actualReach,120);close(r.logicalReach,120);
    for(const a of [l,r]){
      const row=b.path.rows.find(q=>q.test.code==='H22'&&q.test.hand===hand);
      // The last saved command checks the settled view two rule ticks
      // after we are free again. Do not confuse it with the exit step.
      eq([a.inputs,a.commands,a.steps,a.signals],[row.visits[0],59,526,[row.pull,row.push]]);
      eq(a.phases,[[316,'entering'],[row.enter,'hidden'],[451,'exiting'],[row.leave,'free']]);
      eq([row.enter,row.leave],[391,496]);
      eq([a.positions,a.eyes,Object.keys(a.measures).length],[17,34,17]);
      const at=a.measures;
      eq(at['draw-back'].d,a.back);
      close(a.short,199);close(a.exitShort,149);
      eq([at['in-cross'].d,at['out-cross'].d,at['out-cross'].gap,at.loose.d],[200,150,0,0]);
      eq([at.fall.held,at.recatch.held,at['draw-back'].held],[false,a===r,a===r]);
      eq(a.capture.map(x=>x[0]),['recatch','draw-back',...(a===r?['pull-199','in-cross','in-settle','out-short-by-mm']:[])]);
      for(const [k,x] of Object.entries(at)){
        eq(x.eyes.length,2);if(a===r)eq([x.gap,...x.eyes.map(e=>e.px)],[0,0,0]);
        if(!['recatch','draw-back'].includes(k)){
          const y=l.measures[k];
          eq([x.d,x.held],[y.d,y.held]);
          // Adding the radius to the pivot vs subtracting the sagitta
          // from rest can round to adjacent doubles (e.g. on forward).
          // Check world XYZ and both lens projections independently.
          eq([x.at.length,y.at.length],[3,3]);
          x.at.forEach((v,i)=>close(v,y.at[i],1e-12));
          x.eyes.forEach((e,i)=>{
            eq([e.centre.length,y.eyes[i].centre.length],[2,2]);
            e.centre.forEach((v,j)=>close(v,y.eyes[i].centre[j],1e-8));
          });
        }
      }
    }
    assert(l.across.every(x=>x>0)&&r.across.every(x=>x===0));
  }
}
function controls(b,n){
  const changed={
    wider:t=>t.path.rows[0].checks[1][3]=true,
    lost:t=>t.path.rows[0].checks[0][3]=false,
    phantom:t=>t.base.outcome.falseEntries--,
    retreat:t=>t.Left.measures['draw-back'].d+=.00001,
    threshold:t=>t.Right.exitShort--,
    drift:t=>t.Left.measures.reverse.eyes[0].px++,
    world:t=>t.Left.measures.forward.at[0]+=1e-9,
    lens:t=>t.Right.measures.forward.eyes[1].centre[1]+=.0001,
    trajectory:t=>t.path.rows[0].trace[1].at(-1)[5]++,
    shipped:t=>t.base.identity.js=outage.js,
    input:t=>t.Left.actual='0'.repeat(64)
  };
  for(const [k,edit] of Object.entries(changed)){
    const copy=structuredClone(n);edit(copy);assert.throws(()=>validate(b,copy),assert.AssertionError,k);
  }
  return Object.keys(changed);
}

export async function match(dir){
  const pins={};
  function load(file){const b=read(join(dir,file));pins[file]=sha(b);return JSON.parse(b);}
  function get(tag,label){
    const data={base:load(label+'336.json'),path:load(label+'Paired336.json')};
    for(const v of names)data[v]=load(tag+v+'336.json');
    return data;
  }
  const old=get('old','before'),now=get('new','after');
  validate(old,now);
  const bad=controls(old,now);
  const pairs=[];
  for(const side of names){
    const hand=side.toLowerCase(),a=old[side],b=now[side],files=[];
    for(const [tag,f] of [['old',a],['new',b]]){
      const where=join(tag+'Eyes336','hinge-'+hand),log=join(where,'visit.json'),raw=load(log);
      eq(pins[log],f.log);eq(raw.identity.game,f.game);
      const back=raw.trace.filter(x=>x.label==='draw-back');
      eq(back.length,1);
      const [{world,edge}]=back;
      const distance=edge.way.reduce((s,u,i)=>s+u*(world[i]-edge.rest[i]),0);
      eq(+(edge.d*1000).toFixed(5),f.back);
      if(tag==='new')eq(edge.d,distance);
      else assert(edge.d>distance);
      eq(raw.views.map(x=>[x.label,x.step,x.stored,x.rgb]),f.capture);
      const images={};
      for(const [name,step,hash,rgb] of f.capture){
        const file=join(where,name+'.png'),p=read(join(dir,file));
        eq(sha(p),hash);const pixels=await sharp(p).raw().toBuffer();
        eq(pixels.length,1280*640*3);eq(sha(pixels),rgb);images[name]=pixels;
      }
      files.push(images);
    }
    const delta={};
    for(const name of ['recatch','draw-back']){
      const [prev,next]=files.map(x=>x[name]),changed=[0,0];
      for(let i=0;i<prev.length;i+=3)if(prev[i]!==next[i]||prev[i+1]!==next[i+1]||prev[i+2]!==next[i+2])
        changed[Math.floor(i/3/640)%2]++;
      assert(changed.every(v=>v>0));
      delta[name]=changed;
    }
    pairs.push({hand,inputs:a.inputs,actual:a.actual,steps:a.steps,signals:a.signals,phases:a.phases,
      positions:a.positions,eyes:a.eyes,peak:[a.peak,b.peak],atGate:[a.across,b.across],delta,
      reach:[a.actualReach,a.logicalReach,b.actualReach,b.logicalReach],travel:[a.back,b.back],
      old:a.capture,now:b.capture});
  }
  return {old:outage.game,game:hinged.game,tree:hinged.tree,hashes:pins,offsets:[old.base.offsets,now.base.offsets],
    stream:now.base.inputs,outcome:now.base.outcome,range:[old.path.report,now.path.report],pairs,controls:bad};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,output,mode,...other]=process.argv.slice(2);assert(!other.length&&output&&(!mode||mode==='read'));
  const data=await match(dir),raw=Buffer.from(JSON.stringify(data)+'\n');
  if(!mode)write(output,raw,{flag:'wx'});
  eq(read(output),raw);
  console.log('Matched stick stream',data.stream);
  for(const {old,now,...p} of data.pairs)console.log('Paired XR',JSON.stringify(p));
  console.log('Controls',data.controls.join(' '));
  console.log('Pair SHA-256',sha(raw));
}
