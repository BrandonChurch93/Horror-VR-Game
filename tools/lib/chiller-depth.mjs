// R672. A different pursuit means that R671's screenshot is not
// an observation of this run. Reconstruct the moving mesh again.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {audit} from './flue-depth.mjs';
import {managed} from './chiller-live.mjs';
import {crossing} from './chiller-sight.mjs';
const eq=assert.deepStrictEqual;

function observe(row,prev,{input,witness}){
  const {m,k,sample:{feet},sees}=row;
  const exact=crossing(prev.at,[input.x,input.y]);
  eq([feet.through,feet.samples,feet.blocked.length],[exact.chiller,exact.samples,exact.hits]);
  const {flash,tablet}=input;
  if(k>=7081){
    eq([!!flash,!!tablet],[m==='lit',false]);
    if(m!=='lit'&&exact.solid>0)eq(sees,false,m+' '+k);
  }
  if(m==='sprint'&&k===7186)eq([exact.chiller,sees,witness.mode],[2.141643,false,'search']);
  if(m==='check'&&k===7156)eq([exact.solid,sees],[0,true]);
  if(m==='check'&&k===7171)eq([row.nodes[2],exact.solid,sees],[false,0,true]);
  if(k===7201&&m!=='sprint')eq([exact.chiller,sees],[.313102,m==='lit']);
  row.moving=exact;row.lights=[!!flash,!!tablet];
}

export async function check(soft){
  const report=await audit(soft,{name:'chiller519',book:'pixels519.json',plan:managed,end:7246,observe});
  const get=(m,k)=>report.results.find(q=>q.m===m&&q.k===k);
  const a=get('check',7201),b=get('lit',7201);
  eq(a.moving,b.moving);eq([a.sees,b.sees],[false,true]);
  assert(get('sprint',7186)&&get('check',7156));
  if(!soft){
    for(const t of [7201,7216,7231]){
      const q=get('check',t);assert(q.moving.chiller>0&&!q.sees);
    }
    assert(get('check',7246).sees);
  }
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);eq(args,[]);assert(['software','scan','write','read'].includes(op));
  const r=await check(op==='software'),b=Buffer.from(JSON.stringify(r)+'\n'),path='out/work/depth519.json';
  if(op==='write')fs.writeFileSync(path,b,{flag:'wx',flush:true});
  if(op==='write'||op==='read')assert(b.equals(fs.readFileSync(path)));
  console.log('Depth evidence',sha(b),r.triangles,r.chiller,r.results.length,hash(r.results));
}
