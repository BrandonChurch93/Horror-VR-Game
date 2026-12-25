// R676. The instruction is a texture, not a rectangle. Project the
// original white fill and measure visible overlap from separate redraws
// with the lettering already removed. Never alter the moving shot.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {sample as observe,evaluate as ending} from './effigy-eyes.mjs';
import {pictures} from './effigy-live.mjs';
import {check,tape,text,missed} from './casket-live.mjs';
import {open} from './casket-run.mjs';
const eq=assert.deepStrictEqual,targets=['bareHands','bareGrip','barePursuer'];
const different=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
function silhouette(b,side,n,ink){
  const layers=targets.map(k=>b[k]),hits=targets.map(()=>[]),solid=[0,0,0],sizes=[0,0,0];
  let letters=0,bright=0;
  for(let y=0;y<n;y++){
    const first=(2*y+side)*n;
    for(let j=first;j<first+n;j++){
      const k=3*j,print=different(b.live,b.bare,k);
      const light=print&&Math.min(b.live[k],b.live[k+1],b.live[k+2])>=128;
      letters+=+print;bright+=+light;
      for(const [i,img] of layers.entries()){
        if(!different(b.bare,img,k))continue;
        sizes[i]++;
        if(print){hits[i].push(j);solid[i]+=+light;}
      }
    }
  }
  eq([letters,bright],[ink.changed,ink.bright]);assert(bright>0);
  return {sizes,hits,solid,over:hits.map(xs=>xs.length)};
}
async function sample(p,s,r,b){
  const q=await observe(p,s,r,b),watched=p.mode==='veil'&&check.includes(s.step);
  eq(targets.map(k=>!!b[k]),targets.map(()=>watched));
  if(!watched)return q;
  eq([s.hands,q.prompt,s.draw.board.size,s.letters.width,s.letters.height,r.board.fits,r.bar,r.edge.code,r.edge.mode],
     [2,text,[.9,.225],1024,256,true,r.edge.handle,'H17','in']);
  eq(s.draw.prompt,['Left grip on the edge, pulled open:','hide in here (Upright sarcophagus)']);
  q.letters=sha(s.letters.png);q.board=s.draw.board.world;q.type=r.board.small;
  for(const [side,eye] of q.eyes.entries()){
    const {runs,all,out}=eye.words;
    eq([runs.map(x=>x.row),runs.reduce((a,x)=>a+x.all,0),runs.reduce((a,x)=>a+x.out,0)],
       [s.draw.prompt,all,out]);
    assert(runs.every(x=>x.all>0&&x.right+x.top+x.foot===0));
    eye.masks=silhouette(b,side,p.eye,eye.ink);
  }
  return q;
}
async function read(id){
  const v=open(id),views=[];
  let layers=0;
  for(const [m,visit] of Object.entries(v.visits)){
    const p=tape(m);
    for(const s of visit.shots){
      const b=await v.layers(m,s);
      views.push(await sample(p,s,visit.log[s.index],b));layers+=s.frames.length;
    }
  }
  const entry=views.filter(q=>q.letters);
  eq(entry.map(q=>q.k),check);eq(new Set(entry.map(q=>q.letters)).size,1);
  const rows=entry.map(q=>[q.k,...q.eyes.map(e=>[e.words.out,e.ink.bright,e.masks.sizes,e.masks.over])]);
  const cuts=rows.filter(([,a,b])=>a[0]||b[0]),bounds=entry[0].eyes[0].words.runs.map(x=>x.all);
  const moves=entry.filter((v,i)=>i&&hash(v.board)!==hash(entry[i-1].board)).map(q=>q.k);
  const padded=v.visits.veil.log.filter(r=>r.game.steps>=37740&&r.game.steps<=37890&&
    r.inside.some(e=>!e.whole)).map(r=>r.game.steps);
  console.log(id,views.length,layers,'fill',bounds,'changes',moves,'board',padded);
  console.log(id,'coverage',JSON.stringify(rows));
  if(id==='old')eq(padded,missed);
  return {id,record:v.digest,layers,views,cuts,bounds,moves,padded};
}
export async function audit(only=false){
  const old=await read('old');
  if(only)return old;
  const fresh=await read('fresh');
  eq([old.views.length,fresh.views.length,old.bounds],[50,70,fresh.bounds]);
  const keys=vs=>new Map(vs.map(q=>[[q.m,q.k,q.age].join(':'),q]));
  const current=keys(fresh.views),changes=[],added=[],coverage=[];
  eq(current.size,70);
  for(const a of old.views){
    const k=a.k,q=current.get([a.m,k,a.age].join(':'));
    if(q.live===a.live)eq(q,a);
    else{
      assert(check.includes(k));changes.push(k);
      eq([q.type,q.letters,q.lens,q.handle,q.grip,q.prompt,q.direction,q.position],
         [a.type,a.letters,a.lens,a.handle,a.grip,a.prompt,a.direction,a.position]);
    }
    if(!q.letters)continue;
    for(const [side,e] of q.eyes.entries()){
      const last=a.eyes[side],now=e.masks,before=last.masks;
      eq(now.sizes,before.sizes);
      const more=now.hits.map((xs,i)=>{
        const was=new Set(before.hits[i]);return xs.filter(j=>!was.has(j)).length;
      });
      if(more.some(Boolean))added.push([k,side,more]);
      const bounds=e.words.runs.map(r=>r.extent);
      coverage.push([k,side,last.words.out,e.words.out,last.ink.bright,e.ink.bright,now.sizes,
        before.over,now.over,more,Math.min(...bounds.map(r=>r[0])),Math.max(...bounds.map(r=>r[1]))]);
    }
  }
  // Keep the R675 tests on their original schedule. No losing view
  // disappears from the comparison when the extra turn samples are added.
  const original=fresh.views.filter(q=>pictures[q.m].includes(q.k)||q.age);
  eq(original.length,57);const results=ending(original);
  eq(coverage.length,36);
  const clean=!!old.cuts.length&&!fresh.cuts.length&&!added.length&&!results.clipped.length;
  console.log('Before/after',JSON.stringify({changes,added,clean,cuts:old.cuts,remaining:fresh.cuts}));
  return {old,fresh,changes,coverage,added,clean,results};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);assert(['old','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const r=await audit(op==='old'),buf=Buffer.from(JSON.stringify(r)+'\n');
  const f='out/work/pixels523.json';
  if(op==='write')fs.writeFileSync(f,buf,{flag:'wx',flush:true});
  if(op!=='old')assert(fs.readFileSync(f).equals(buf));
  console.log('Evidence',sha(buf),buf.length);
}
