// R457: can three repairs in different wings all be at least the minimum
// walk from a *fixed* navigation point? A property of the layout, not
// an estimate of how often players visit those points or of win rates.
// node tools/lib/night-options.mjs GAME LEDGER TAP --write|--verify REPORT
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {digest,sha} from './locker-night.mjs';
import {setup} from './night-draw.mjs';
import {summarize} from './night-ledger.mjs';

const [dir,path,tap,op,file]=process.argv.slice(2),eq=assert.deepEqual;
assert(['--write','--verify'].includes(op));eq(dirname(resolve(file)),resolve('out/work'));
const raw=read(path),study=JSON.parse(raw),forks=read(tap),walks=JSON.parse(forks);
const m=await setup(dir),{nav,rules,map}=m.data,{N,jobs}=nav;
const {count,minWalk:metres}=rules.jobs,limit=metres*100;
eq([study.pin,study.seeds,study.summary],[m.pin,m.seeds,summarize(study.rows)]);
eq([walks.pin,walks.ledger,walks.minimum],[m.pin,sha(raw),metres]);
eq([map.job_rule,nav.jobrule],Array(2).fill({count,min_walk:metres}));
eq([count,metres],[3,25]);
const wings=[...new Set(jobs.map(j=>j.wing))].sort();
eq(wings,['back','east','front','west']);
const codes=jobs.map(v=>v.code);
const triples=[];
for(const [a,x] of jobs.entries())for(const [b,y] of jobs.entries())if(b>a&&x.wing!==y.wing)
  for(const [c,z] of jobs.entries())if(c>b&&x.wing!==z.wing&&y.wing!==z.wing)
    triples.push([a,b,c]);
// Enumerate unordered job triples. Also check the same count without
// making any triples: sum the product of eligible choices over wings.
const groups=wings.map(w=>jobs.map((j,k)=>j.wing===w?k:-1).filter(k=>k>=0));
const combos=ns=>ns.reduce((s,_,i)=>s+ns.reduce((p,x,j)=>j===i?p:p*x,1),0);
eq(triples.length,combos(groups.map(g=>g.length)));

// The game may look a route up in either direction. Check reciprocity
// before computing a full row from each repair with the shipped search.
const {makePaths}=await m.pkg.site.load('src/sim/paths.js');
const ways=makePaths(nav,{keep:0}),reverse=jobs.map(j=>ways.search(j.node));
for(let u=0;u<N;u++)for(let i=nav.indptr[u];i<nav.indptr[u+1];i++){
  const v=nav.indices[i];
  assert(nav.indices.slice(nav.indptr[v],nav.indptr[v+1]).includes(u),'one-way edge '+u+' to '+v);
}
const histogram=()=>new Array(wings.length+1).fill(0);
const rooms=Object.fromEntries(nav.rooms.map(r=>[r.id,{total:0,possible:0,short:0,byWingCount:histogram()}]));
const at=[],bad=[],byWingCount=histogram(),pairs=[],table=[],only={},closest=[];
for(let a=0;a<wings.length;a++)for(let b=a+1;b<wings.length;b++)
  pairs.push({used:[wings[a],wings[b]],noThird:0});
const visited=new Set([...study.rows.flatMap(r=>r.breaks.map(j=>j.player)),
  ...walks.results.map(r=>r.chosen.node)]);
let shortBy=0,nearest=Infinity;
for(let k=0;k<N;k++){
  const room=nav.rooms[nav.room[k]].id,r=rooms[room];
  const row=reverse.map(d=>d[k]);
  if(op==='--write'){
    // Independent queue relaxation in the forward direction, using
    // actual edge lengths. Compare every centimetre, not just the sign.
    const independent=m.walks(k);
    eq(row,codes.map(code=>independent[code]),'walks at '+k);
  }
  assert(row.every((cm,i)=>cm>0||jobs[i].node===k));
  table.push(row);
  const counts=groups.map(g=>g.filter(j=>row[j]>=limit).length);
  const maxima=groups.map(g=>Math.max(...g.map(j=>row[j])));
  const valid=wings.filter((w,i)=>counts[i]>0);
  let best=-1,possible=0;
  for(const [x,y,z] of triples){
    const min=Math.min(row[x],row[y],row[z]);
    if(min>=limit)possible++;
    best=Math.max(best,min);
  }
  eq(possible,combos(counts));eq(possible>0,valid.length>=count);
  eq(best,[...maxima].sort((a,b)=>b-a)[count-1]);
  byWingCount[valid.length]++;r.byWingCount[valid.length]++;r.total++;
  for(const pair of pairs)if(!valid.some(w=>!pair.used.includes(w)))pair.noThird++;
  if(possible)r.possible++;
  else{
    r.short++;
    bad.push([k,best]);
    const key=valid.join('+');only[key]=(only[key]??0)+1;
    shortBy=Math.max(shortBy,limit-best);
    if(best<nearest){nearest=best;closest.length=0;}
    if(best===nearest)closest.push([k,room,nav.x[k],nav.y[k]]);
  }
  if(visited.has(k)){
    eq(row,jobs.map(j=>ways.search(k)[j.node]));
    at.push({k,room,point:[nav.x[k],nav.y[k]],maxima,valid,possible,best});
  }
}
eq(at.length,visited.size);
for(const result of walks.results){
  const {chosen,taken,control}=result,p=at.find(v=>v.k===chosen.node);
  eq(table[p.k],codes.map(c=>chosen.distances[c]));
  eq([...taken].sort(),['back','east']);
  eq(p.possible>0,control);eq(chosen.fallback,!control);
  eq(chosen.cm,p.best);
}
eq(Object.values(rooms).reduce((n,r)=>n+r.total,0),N);
eq(Object.values(rooms).reduce((n,r)=>n+r.short,0),bad.length);
const result={pin:m.pin,ledger:sha(raw),tap:sha(forks),N,limit,wings,codes,
  choices:triples.length,walks:N*jobs.length,walkHash:digest(table),
  byWingCount,rooms,only,pairs,missing:bad.length,shortBy,worst:closest,at,bad};
const bytes=Buffer.from(JSON.stringify(result)+'\n');
if(op==='--write'){
  const fs=statfsSync('.');
  assert(fs.bavail*fs.bsize>2101248*1024+bytes.length+65536);
  write(file,bytes,{flag:'wx'});
}
eq(read(file).equals(bytes),true);m.pkg.site.clean();
console.log(op,sha(bytes),bytes.length,'bytes;',result.walks,'walks;',triples.length,'triples');
console.log(N,'points',bad.length,'incompatible',byWingCount,only,'largest deficit (cm)',shortBy,closest);
console.log('rooms',Object.entries(rooms).filter(([,v])=>v.short).map(([r,v])=>[r,v.short,v.total]));
console.log('wing pairs',pairs,'observed',at);
