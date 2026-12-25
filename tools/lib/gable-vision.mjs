// R689. Join actual moving images to the independent skinned replay.
// Report three distinct things: projected rays stopped by wood, skin
// facing an eye rather than another part, and pixels changed by the
// whole Statue's omission. A changed pixel is not proof of recognition.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {inspect} from './crossing-eyes.mjs';
import {wood,depth} from './crossing-cover.mjs';
import {skin} from './dusk-exposure.mjs';
import {hash,sha} from './listener-walk.mjs';
import {readVisit,folder,schedule} from './gable-run.mjs';
import {test} from './gable-shell.mjs';
import {compare} from './gable-pair.mjs';
import {folder as baseline} from './crossing-run.mjs';
const eq=assert.deepStrictEqual,n=640;
function exposure(a,o,e,q,oak){
  const {s,b}=o,d=depth(o,e,oak),v=s.draw.eyes[e];
  const {front,id,check,edge,blocked}=skin(a,v,s.head[e]);
  eq([d.projected,d.changed],[q.projected,q.inside]);
  const {projected,front:potential}=check.surface;
  let area=0,contrast=0,ink=0,mean=0,difference=0;
  for(let j=0;j<front.length;j++)if(front[j]===id){
    const x=j%n,y=(j-x)/n,k=3*((2*y+e)*n+x),p=b.live,r=b.pursuer;
    const red=p[k]-r[k],green=p[k+1]-r[k+1],blue=p[k+2]-r[k+2];
    area++;
    if(red||green||blue)ink++;
    if(Math.abs(red+green+blue)>9)contrast++;
    mean+=.2126*p[k]+.7152*p[k+1]+.0722*p[k+2];
    difference+=Math.abs(.2126*red+.7152*green+.0722*blue);
  }
  eq([area,check.summary.lost],[potential,0]);
  const avg=x=>area?+(x/area).toFixed(2):null;
  return {smooth:d,projected,area,ink,contrast,mean:avg(mean),difference:avg(difference),
    blocked,edge,lost:check.summary.lost,mask:sha(front)};
}
export async function review(dir=folder,old=baseline,log=false){
  const {track,trial,report}=await test(old);
  const prior=track.control,run=await readVisit(dir,'again',prior),p=schedule('again');
  const oak=await wood(),rows=[];
  const match=compare(run.v,prior);
  eq(hash(report),'883c03e58c86c28217306732f7640996ec7a5298f528a95b46f3020f9fc9dfa6');
  for(const o of run.observations){
    const {s,r,b}=o,k=s.age??0;
    const q=inspect(p,o);
    if(s.step!==7051)continue;
    const row={k,light:r.torch.on,black:q.black,pixels:q.eyes.map(x=>[x.seen.changed,x.seen.strong,x.seen.headStrong]),
      live:q.live,removed:q.removed};
    if(k<=84){
      const t=trial[k*4];eq(t.k,k);eq(t.lit,r.torch.on);
      const errors=[];
      for(const key of ['feet','head','neck'])s.drawnPose[key].forEach((x,i)=>
        errors.push(Math.abs(x-t.drawnPose[key][i])));
      row.maxError=Math.max(...errors);
      assert(row.maxError<2e-7,'browser and skin differ at '+k+': '+row.maxError);
      eq(r.catch.head,s.drawnPose.head.slice(12,15));eq(r.catch.aim.head,r.catch.head);
      if(k>=12){
        track.a.at(t.pose);
        row.eyes=q.eyes.map((x,e)=>exposure(track.a,o,e,x.seen,oak));
        if([12,22].includes(k)){
          const prev=prior.observations.find(a=>a.s.age===k);
          assert(prev.b.live.equals(prev.b.pursuer));
          row.old=[0,1].map(e=>depth(prev,e,oak));
          for(const v of row.old)eq([v.behind,v.changed],[v.projected,0]);
        }
      }
    }else{
      eq([k,q.black],[85,true]);assert(b.live.every(x=>x===0));
    }
    rows.push(row);
    if(log)console.log('View',JSON.stringify(row));
  }
  eq(rows.map(r=>r.k),[0,...p.ages]);
  const first=rows.filter(r=>[12,15,22,25].includes(r.k)).flatMap(r=>r.eyes);
  const total=(xs,f)=>xs.reduce((n,v)=>n+f(v),0);
  const priorRays=total(rows.flatMap(r=>r.old??[]),v=>v.behind);
  eq(priorRays,36274);
  const summary={visit:run.visit,poses:match.poses,priorRays,
    whole:first.every(v=>v.edge.whole),allContrasting:first.every(v=>v.contrast>0),
    inFront:first.every(v=>v.smooth.behind===0),
    samples:first.length,area:total(first,v=>v.area),ink:total(first,v=>v.ink),strong:total(first,v=>v.contrast),
    posesChecked:rows.filter(r=>r.maxError!==undefined).length,
    maxError:Math.max(...rows.map(r=>r.maxError??0)),measure:hash(rows)};
  if(log)console.log('Vision',hash(summary),JSON.stringify(summary));
  return {summary,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [d,old,...rest]=process.argv.slice(2);eq(rest,[]);await review(d,old,true);
}
