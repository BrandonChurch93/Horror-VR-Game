// R655. One moving image first; each stopped comparison changes one
// actor on an identical background. Never subtract a stripped Lobby
// from a furnished Lobby and call the difference a creature.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {original,omit,frames,same} from './rail-stride-fit.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {measure} from './coat-pixels.mjs';
import {cloth} from './impact-check.mjs';
import {managed as before} from './slip-live.mjs';
import {managed,order,extra} from './veil-live.mjs';
import {cloud} from './veil-run.mjs';
import {layers,fixed} from './veil-check.mjs';
import {geometry,lensRays,footprint,add} from './veil-rays.mjs';
const eq=assert.deepStrictEqual;
const keys=['live','shell','scenery','both','loose','structure'];
const without=k=>k==='live'?'enemy':k+'Enemy';
const round=x=>+x.toFixed(6);

// The inserted draws advance the render counter only. Check each
// expected increment, even on packets with no saved picture. The JS
// program differs on three tapes. Its commands cannot change at all.
export function preserved(a,b){
  const m=b.mode,p=managed(m),old=before(m);
  const fields=v=>({...omit(v,'program','shots','log','assets'),assets:[...v.assets].sort()});
  same(fields(a),fields(b),m+' unchanged night and equipment');
  eq([a.program,b.program,a.commands,b.commands,b.log.length,b.shots.length],
    [old.program,p.program,old.commands,old.commands,a.log.length,a.shots.length],m);
  let delta=0,j=0,kept=0;
  for(const [i,r] of b.log.entries()){
    const q=a.log[i],id=m+' packet '+i;
    same({...r,count:r.count-delta},q,id);
    if(a.shots[j]?.index!==i)continue;
    const s=b.shots[j],t=a.shots[j++];
    same(omit(s,'audit','frames'),omit(t,'frames'),id+' original pose');
    layers(s,r,p);
    const x=frames(t),y=frames(s);
    eq(omit(y,...extra),x,id+' original RGB');
    let fc=0;
    for(const f of s.frames){
      if(extra.includes(f.mode)){delta++;continue;}
      const o=t.frames[fc++];
      eq({...f,frame:f.frame-delta},o,id+' original readback '+f.mode);
      kept++;
    }
    eq(fc,t.frames.length,id);
  }
  eq([j,delta],[a.shots.length,(p.study?.points.length??0)*extra.length],m);
  return {m,packets:b.log.length,poses:j,kept,extra:delta,controls:b.commands};
}

export function visibility(pairs,key){
  const flag=k=>pairs[k][key]>0;
  if(flag('live'))return 'live';
  if(flag('shell'))return flag('scenery')?'either':'shell';
  if(flag('scenery'))return 'scenery';
  return flag('both')?'joint':'none';
}

// Independent second count. Geometry is consulted only where a
// same-background toggle really changed the submitted RGB. Count the
// union and intersections too: layers can cover different body parts.
function trace(b,lens,n,e,q,pairs){
  const ray=lensRays(lens,n,q);
  const list=keys.map(k=>[b[k],b[without(k)]]);
  const all=keys.map(()=>footprint()),strong=keys.map(()=>footprint());
  const combinations={},mask=new Uint8Array(n*n);
  for(let y=0;y<n;y++)for(let x=0,i=(2*y+e)*n*3;x<n;x++,i+=3){
    let a=null,bits=0;
    for(let j=0;j<list.length;j++){
      const [u,v]=list[j],dr=u[i]-v[i],dg=u[i+1]-v[i+1],db=u[i+2]-v[i+2];
      if(!(dr||dg||db))continue;
      a??=ray(x,y);bits|=1<<j;add(all[j],a);
      if(Math.abs(dr+dg+db)>9)add(strong[j],a);
    }
    if(bits){combinations[bits]=(combinations[bits]??0)+1;mask[y*n+x]=bits;}
  }
  for(const [i,k] of keys.entries()){
    eq([all[i].pixels,strong[i].pixels],[pairs[k].changed,pairs[k].strong],k);
    for(const t of [all[i],strong[i]]){
      eq(t.opening+t.soft+t.below+t.above+t.side+t.away,t.pixels);
      eq(t.board.concat(t.coat).reduce((a,b)=>a+b,0)-t.both+t.neither,t.pixels);
    }
  }
  return {combinations,mask:sha(mask),rays:Object.fromEntries(keys.map((k,i)=>
    [k,{all:all[i],strong:strong[i]}]))};
}
function eye(p,s,q,b,e,live){
  const n=p.eye,head=s.head[e],pairs={};
  for(const k of keys)pairs[k]=compareEye(b[k],b[without(k)],n,e,head);
  eq(omit(pairs.live,'coarse','headPeakSum','rgb'),live.seen);
  const restored=visibility(pairs,'changed'),high=visibility(pairs,'strong');
  return {e,pairs,restored,high,...trace(b,s.draw.eyes[e],n,e,q,pairs)};
}
async function inspect(p,s,q,b){
  const v=await measure(p,s,q,b,cloth),id=p.mode+' '+s.step;
  assert(v.both,id);
  eq([s.step,s.clock],[q.game.steps,q.clock],id);
  const audit=layers(s,q,p);
  if(p.mode==='probe')return v;
  eq([q.figures[2].name,q.actors[2].id,q.figures[2].at,q.figures[2].shown],
    ['listener','listener',v.at,v.shown],id);
  v.head=[q.head.yaw,q.head.pitch,q.head.y].map(round);
  v.cut=round(q.veil.cut);v.inside=q.inner;
  v.drawDistance=round(Math.hypot(v.player[0]-v.at[0],v.player[2]-v.at[2]));
  if(audit){
    assert(b.live.equals(b.again)&&b.live.equals(b.held),id);
    const sides=v.eyes.map((result,e)=>eye(p,s,q,b,e,result));
    for(const {e,pairs,restored,high} of sides){
      console.log('Study',id,e,restored,high,keys.map(k=>pairs[k].changed+'/'+pairs[k].strong).join(' '));
    }
    v.study={audit,sides};
  }
  return v;
}
const history=w=>{
  const b=read(join(w,'pixels501.json')),prior=JSON.parse(b);
  eq(sha(b),'55291ae6ff4b2e66411b6d6ef954595004d515254447075a08c16811a9141455');
  eq(prior.receipt,sha(read(join(w,'slip501-cloud/receipt.json'))));
  return prior;
};
function summary(views,prior){
  eq(views.length,prior.views.length);
  const lost=[],counts={},high={},selected=[],live=[],byPose={};
  for(const [i,v] of views.entries()){
    const id=v.m+':'+v.k;
    same(omit(v,'study'),prior.views[i],id+' all R654 measurements');
    if(v.cover==='hidden'&&v.phase==='night'&&!v.cut){
      for(const [e,r] of v.eyes.entries()){
        if(r.state!=='no signal')continue;
        eq([r.seen.changed,r.plain.changed],[0,0],id);
        assert(v.study,id+' missing study');lost.push([v.m,v.k,e]);
      }
    }
    if(!v.study)continue;
    byPose[id]=v;
    for(const {e,pairs,restored,high:state,rays} of v.study.sides){
      counts[restored]=(counts[restored]??0)+1;high[state]=(high[state]??0)+1;
      const row=[v.m,v.k,e,restored,state,...keys.map(k=>pairs[k].strong)];
      selected.push(row);
      if(restored==='live')live.push(rays.live.all);
      else{
        const res=['shell','loose','structure','scenery','both'].map(k=>rays[k].all);
        console.log('Recovered',id,e,restored,JSON.stringify(res.map(a=>[a.pixels,a.below,a.side,a.coat,a.board,a.neither])));
      }
    }
  }
  eq([selected.length,lost.length,live.length],[30,15,15]);
  eq(lost,selected.filter(r=>r[3]!=='live').map(r=>r.slice(0,3)));
  for(const k of [2805,2820,3045]){
    const a=byPose['sweep:'+k],b=byPose['lower:'+k];
    eq([a.at,a.actor,a.mode,a.body,a.head.slice(0,2)],[b.at,b.actor,b.mode,b.body,b.head.slice(0,2)]);
    eq([a.head[2],b.head[2]],[1.62,1.54]);
  }
  const liveRays=live.reduce((s,a)=>s+a.pixels,0);
  const outside=live.reduce((s,a)=>s+a.pixels-a.soft-a.opening,0);
  return {keys,counts,high,lost,selected,liveRays,outside};
}
export async function analyse(w){
  const room=geometry(join(w,'veil502-stage/site')),prior=history(w);
  const {visits,views,stats,totals,receipt}=await cloud(w,inspect);
  const kept=order.map(m=>preserved(original(w,'slip501',m),visits[m]));
  const sum=k=>kept.reduce((n,r)=>n+r[k],0);
  eq([sum('packets'),sum('poses'),sum('kept'),sum('extra')],[1504,95,561,150]);
  const report=summary(views,prior);
  console.log('Preserved',hash(kept),JSON.stringify(kept.map(({m,packets,poses,kept,extra})=>[m,packets,poses,kept,extra])));
  console.log('Findings',JSON.stringify(omit(report,'selected','lost')));
  return {receipt,stats,totals,views,kept,report,room,fixed};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...args]=process.argv.slice(2);eq(w,'out/work');
  sharp.cache(false);sharp.concurrency(1);
  eq(args,[]);
  const f=join(w,'pixels502.json'),doc=await analyse(w),b=Buffer.from(JSON.stringify(doc)+'\n');
  if(!existsSync(f))writeFileSync(f,b,{flag:'wx',flush:true});
  assert(read(f).equals(b));console.log('Evidence',sha(b),b.length);
}
