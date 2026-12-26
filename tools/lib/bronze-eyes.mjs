// R724. Compare like with like: two *recorded* games and, within each,
// one stopped redraw without the Statue. A projected head alone does
// not show a visible head. A change in the background is not a hand.
// AMBER=out/work/amber561 node tools/lib/bronze-eyes.mjs [out/work/bronze571]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import sharp from 'sharp';
import {sha,hash,rules,hz} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sampleCover} from './daybreak-eyes.mjs';
import {score} from './van-xr-pixels.mjs';
import {schedule,ends,order} from './clasp-live.mjs';
import {measure as baseline} from './clasp-eyes.mjs';
import {advance,freeze,lunge,skin,target} from './crypt-depth.mjs';
import {fixed,distances,checkHead} from './parallax-depth.mjs';
import {load,split} from './crypt-trial.mjs';
import {approach,interrupted} from './crypt-source.mjs';
import {headFit} from './crypt-clear.mjs';
import {clearance} from './crypt-approach.mjs';
import {times,local} from './bronze-check.mjs';
import {pair,current} from './bronze-run.mjs';

const eq=assert.deepStrictEqual,n=640,sides=[0,1],c=rules.stage.catch;
const round=x=>+x.toFixed(6),metres=x=>+x.toFixed(9);
const bodyKey=(k,age)=>'sneak:'+k+':'+age;
const at=m=>new Vector3().setFromMatrixPosition(m);
const any=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const sum=(a,i)=>a[i]+a[i+1]+a[i+2];
const strong=(a,b,i)=>Math.abs(sum(a,i)-sum(b,i))>9;
const bin=()=>({pixels:0,changed:0,strong:0,lighter:0,white:0,peak:0,live:0,without:0});
function add(t,a,b,i){
  const l=sum(a,i),r=sum(b,i);
  t.pixels++;t.changed+=+any(a,b,i);t.strong+=+(Math.abs(l-r)>9);
  t.lighter+=+(l>r+9);t.white+=+(l===765);t.peak=Math.max(t.peak,l);
  t.live+=l;t.without+=r;
}
function averages(bins){
  for(const b of Object.values(bins))for(const key of ['live','without'])
    b[key]=b.pixels?round(b[key]/(3*b.pixels)):null;
  return bins;
}

// A qualifying cell at the opening may be a shadow or a silhouette
// edge. Recompute the existing grid, then retain only 4x4 cells whose
// sixteen centres all land on the same front group. Never replace a
// failing whole-eye check with a different alignment or a crop.
function interior(groups,live,removed,e,reference){
  const cell=()=>({full:0,changed:0,bright:0,delta:0});
  const out={head:cell(),hands:cell()},all=cell();
  const luma=(b,i)=>(.2126*b[i]+.7152*b[i+1]+.0722*b[i+2])/16;
  const addCell=(b,a,c)=>{
    b.full++;const d=Math.abs(a-c);
    if(d>12){b.changed++;b.delta+=d;b.bright+=+(a>c);}
  };
  for(let y=0;y<n;y+=4)for(let x=0;x<n;x+=4){
    let a=0,b=0,which=groups[y*n+x];
    for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++){
      const i=3*((2*(y+dy)+e)*n+x+dx);
      if(groups[(y+dy)*n+x+dx]!==which)which=0;
      a+=luma(live,i);b+=luma(removed,i);
    }
    addCell(all,a,b);
    if(which)addCell(which===1?out.head:out.hands,a,b);
  }
  for(const d of [all,...Object.values(out)]){
    d.meanDifference=d.changed?+(d.delta/d.changed).toFixed(1):0;
    delete d.delta;
  }
  eq([all.full,all.changed,all.bright,all.meanDifference],
    [reference.squares,reference.changed,reference.bright,reference.meanDifference]);
  assert(out.head.changed+out.hands.changed<=all.changed);
  return out;
}

// Both masks are calculated from the corresponding fitted skeleton and
// checked against the analytic runs sent back by *that* browser. Front
// triangle groups are pixel-centre estimates, not an object-ID buffer.
// Retain the edge, shadow and unexplained samples instead of assigning
// every change in the head ellipse to the head.
function attribute(e,{s,b},mesh,room,metric){
  const camera=s.draw.eyes[e],{live,pursuer}=b;
  eq(checkHead(camera,mesh.head,s.head[e]),metric.projected);
  const actor=distances(camera,mesh.faces),parts=new Uint8Array(n*n);
  const groups={head:bin(),hands:bin(),other:bin(),blocked:bin(),outside:bin()},blocks={};
  for(let j=0;j<n*n;j++){
    const i=3*(Math.floor(j/n)*2*n+e*n+j%n);
    const part=actor.names[actor.owner[j]],block=room.depth[j]>actor.depth[j];
    const area=!part?'outside':block?'blocked':part==='head'?'head':/hand/i.test(part)?'hands':'other';
    parts[j]=area==='head'?1:area==='hands'?2:0;
    if(part&&block){
      const name=room.names[room.owner[j]];
      blocks[name]=(blocks[name]??0)+1;
    }
    add(groups[area],live,pursuer,i);
  }
  for(const [key,want] of [['pixels',n*n],['changed',metric.changed],['strong',metric.strong]])
    eq(Object.values(groups).reduce((s,g)=>s+g[key],0),want);
  return {groups:averages(groups),blocks,interior:interior(parts,live,pursuer,e,metric.grid)};
}

// With the figure omitted in both visits, a change can come from the
// opening, the new lining, shadows or the re-aimed light. Keep the
// off-shell residual separate: it is NOT a pure shadow measurement.
const isCase=name=>['lid','reverse lid','sarcophagus','lining'].includes(name);
function roomChange(e,a,b,closed,open){
  const bg={lid:bin(),rim:bin(),away:bin()},old=a.pursuer,next=b.pursuer;
  let live=0,changed=0,delta=0,exposed=0;
  for(let j=0;j<n*n;j++){
    const i=3*(Math.floor(j/n)*2*n+e*n+j%n);
    const before=closed.names[closed.owner[j]],now=open.names[open.owner[j]];
    const moved=closed.depth[j]!==open.depth[j],shell=isCase(before)||isCase(now);
    const group=shell?moved?'lid':'rim':'away';
    exposed+=+(isCase(before)&&!isCase(now));
    add(bg[group],next,old,i);live+=+strong(b.live,a.live,i);
    changed+=+any(b.live,a.live,i);delta+=+any(next,old,i);
  }
  eq(bg.lid.pixels+bg.rim.pixels+bg.away.pixels,n*n);
  return {bg:averages(bg),exposed,live,changed,delta};
}

async function readShot(p,o,reference){
  const {s,b,r}=o,age=r.catch.steps,label=bodyKey(s.step,age);
  const q=await sampleCover(p,s,r,b,'entering',false);
  eq([q.age,q.k,q.phase,q.night,q.seed,q.room,q.actor,q.dark,q.lens,q.exposure,q.cut,q.black],
    [age,ends.sneak.last,'caught',1,7,'antiq','statue',reference.veil,reference.projection,9,reference.veil,false],label);
  eq([s.draw.mode,s.draw.drawn,r.views,r.caught.beam,r.torch.on,q.same,q.redraw],
    ['moving',false,2,reference.beam,reference.beam,true,null],label);
  eq(s.frames.map(f=>f.mode),['live','held','pursuer','again']);
  assert(b.live.equals(b.held)&&b.held.equals(b.again));
  for(const f of s.frames)eq([sha(b[f.mode]),sides.map(e=>gl(b[f.mode],n,e))],[f.rgb,f.gl],label);
  const count=score(b.live,b.pursuer,b.again,n,s.head);
  return q.eyes.map((eye,e)=>{
    const metric=eye.body;
    for(const [field,x] of Object.entries(metric))eq(x,count[e][field],label+' '+e+' '+field);
    return {...metric,...q.range[e],grid:count[e].grid};
  });
}

export async function measure({stock,trial}){
  const check=await baseline(stock),control=hash(check);
  eq(control,'d3ae6f012f3daefd08c7d4be84e0bc0d1a9e97e9d0faac198c633d65b76147b1');
  const room=await fixed({recording:false}),{g}=await load(),opened=split(g,'left',true);
  const fixedParts=room.faces.filter(f=>f.name!=='sarcophagus'),solids=fixedParts.concat(opened.faces);
  eq([room.faces.length-fixedParts.length,solids.length-room.faces.length],[58,58]);
  const frozen=await freeze(),{actors,spot,at:standing}=frozen,rig=actors.rigs[0],fit=headFit();
  const p=schedule('sneak'),rows=[],cuts=[],first={},lenses=new Map();
  const cache=(cam)=>{
    const k=hash(cam);
    if(!lenses.has(k))lenses.set(k,[distances(cam,room.faces),distances(cam,solids)]);
    return lenses.get(k);
  };
  let tick=0,same=0,identical=0,frames=0;
  for(const m of order){
    const previous=stock.result[m].observations,now=trial.result[m].observations;
    eq(previous.length,now.length);
    for(const [i,b] of now.entries()){
      const a=previous[i],{r,s}=b,age=s.age??0;
      eq([s.index,s.step,age,s.draw.eyes],[a.s.index,a.s.step,a.s.age??0,a.s.draw.eyes]);
      eq(Object.keys(a.b),Object.keys(b.b));
      frames+=s.frames.length;
      if(!local(m,r)){
        for(const k of Object.keys(a.b)){
          assert(a.b[k].equals(b.b[k]),m+' '+s.index+' '+k);
          identical++;
        }
        same++;
        if(r.caught?.black){
          eq([s.head,r.veil.dark,b.b.live.some(x=>x!==0)],[null,1,false]);
          cuts.push([m,age,r.count]);
        }
        continue;
      }
      const prior=check.rows.find(x=>x.mode===m&&x.k===s.step&&x.age===age);
      eq([prior.live,prior.body,prior.beam],[sha(a.b.live),'entering',r.caught.beam]);
      const metric=await readShot(p,b,prior);
      while(tick<age)actors.step([{...standing,lit:advance(++tick/hz).beam,vx:0,vz:0}],null);
      const original=lunge(frozen,a.r),aim=target(r);
      const box=interrupted(r.phase,r.game,spot,r.caught);assert(box===spot.piece);
      approach(rig,box,aim,age/hz,c);
      const scale=fit.apply(rig,aim,c.clear),adjusted=skin(rig);
      const error=at(adjusted.head).distanceTo(new Vector3(...r.catch.head));
      assert(error<1e-6,'centre +'+age+' '+error);
      eq(rig.root.position.toArray().map(x=>+x.toFixed(2)),r.figures[0].at);
      const gaps=clearance(adjusted,s.draw.eyes);
      assert(gaps[0]>=c.clear);
      const eyes=sides.map(e=>{
        const [old,open]=cache(s.draw.eyes[e]);
        const before={...prior.eyes[e].body,grid:prior.eyes[e].grid},after=metric[e];
        return {before,after,old:attribute(e,a,original,old,before),
          next:attribute(e,b,adjusted,open,after),room:roomChange(e,a.b,b.b,old,open)};
      });
      const item={age,frame:r.count,veil:prior.veil,beam:prior.beam,scale:metres(scale),gaps:gaps.map(metres),
        error:metres(error),lens:prior.projection,stock:prior.live,live:sha(b.b.live),without:sha(b.b.pursuer),eyes};
      rows.push(item);
      for(const [k,fn] of Object.entries({change:e=>e.after.changed,contrast:e=>e.after.strong,
        ellipse:e=>e.after.headStrong,head:e=>e.next.groups.head.strong,hands:e=>e.next.groups.hands.strong,
        grid:e=>e.after.grid.clears?e.after.grid.changed:0})){
        const values=eyes.map(fn);
        if(!first[k]&&values.every(x=>x>0))first[k]=[age,...values];
      }
      fit.clear();
    }
  }
  eq(rows.map(r=>r.age),times);eq(same+rows.length,check.rows.length);
  eq(cuts.map(q=>q.slice(0,2)),['run','sneak'].flatMap(m=>[85,145,179].map(age=>[m,age])));
  eq(rows.map(r=>r.scale<1),times.map(age=>age>=72));
  const last=rows.at(-1),penult=rows.at(-2);
  eq([last.lens,last.scale,last.gaps],[penult.lens,penult.scale,penult.gaps]);
  return {control,trial:hash(trial.store),code:current.trial,lining:opened.fingerprint,room:room.stamp,
    lenses:lenses.size,same,identical,frames,cuts,first,rows};
}

export function report(out){
  for(const r of out.rows)console.log('Pair',JSON.stringify(r));
  const {rows,...rest}=out;
  console.log('Stereo',JSON.stringify(rest));
  console.log('Measured Bronze',hash(out),rows.length);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  report(await measure(await pair(process.argv[2])));
}
