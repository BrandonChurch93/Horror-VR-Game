// Compare two unmodified releases. See FLOWS for the capture order.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inspectBuild,reaching} from './comfort-release.mjs';
import {digest,sha} from './locker-night.mjs';
import {modes,hit} from './lamp-jaw-route.mjs';
import {visit} from './lamp-jaw-read.mjs';
import {analyse,difference} from './lamp-jaw-shape.mjs';

const eq=assert.deepEqual;
function control({summary:t}){
  // QA 12 independently found one pose under the turning head. The
  // signed distance is at the front midpoint, not the back edge.
  eq([t.poses,t.approachPoses],[1,1]);
  eq(t.contact.m.clearance[0],-.014839);
  if(t.key!=='stereo'){
    const mask=t.contact.eyes[0].mask;
    eq(mask.area,{front:0,behind:50347});
    eq(mask.blockers,{head:50347});
  }
}
function compare(a,b,aa,bb){
  const x=a.r,y=b.r;
  for(const k of ['entry','device','p','end','size','query','key'])eq(y[k],x[k],x.key+' '+k);
  for(const k of ['card','version'])eq(y.identity[k],x.identity[k]);
  eq(b.info.cut,a.info.cut);
  const before=aa.summary,after=bb.summary;
  for(const k of ['tree','graph','frames','views','full','near','head'])eq(after[k],before[k],k);
  for(const [i,{pose,gl,...f}] of x.frames.entries()){
    const {pose:other,gl:otherGl,...g}=y.frames[i];
    eq(g,f,'clock or catch '+f.offset);eq(Boolean(other),Boolean(pose));
    if(!pose)continue;
    eq(other.lenses.length,pose.lenses.length);
    for(const k of ['head','spill','bulb','glow'])eq(other[k],pose[k],k+' at '+f.offset);
  }
  for(const [i,f] of aa.record.entries()){
    const g=bb.record[i];
    eq([g.k,g.fixed,g.m.head],[f.k,f.fixed,f.m.head],'non-mouth pose or lens at '+f.k);
  }
  const stills=[],pixels=[];
  for(const [k,im] of a.pictures){
    const next=b.pictures.get(k);eq(im.length,next.length);
    const same=im.equals(next);stills.push([k,same]);
    if(k===a.info.cut){assert(same);continue;}
    const masks=bb.views.get(k);
    eq(masks.length,x.key==='stereo'?2:1);
    const byEye=masks.map(mask=>difference(im,next,mask));
    const inside=masks.map(mask=>difference(im,next,mask,'throat'));
    pixels.push({k,byEye,inside});
    console.log('Native',x.key,k,JSON.stringify([...byEye,...inside].map(e=>[e.pixels,e.changed,e.over9,e.largestSquare])));
    if(k===hit||k===60){
      assert(!same);
      for(const r of [...byEye,...inside])assert(r.pixels>0&&r.changed>0&&r.over9>0,'no RGB change inside jaw or mouth mask');
    }
  }
  assert(after.poses>1&&after.contact.m.shape!==after.approach.m.shape);
  // Require a real front gap head-relative, before the loss and during
  // the entire sampled hold. A moving hinge with a shut mouth fails.
  assert(after.approach.m.opening>0,'no resting head / interior / jaw in the face section');
  assert(after.opening[0]>after.approach.m.opening,'centre opening did not grow');
  assert(after.gap[0]>after.approach.m.front,'leading edge did not descend');
  for(const e of after.approach.eyes)assert(e.mask.span.columns>0,'no head / interior / lip on approach');
  assert(after.margin[0]>0,'jaw through a near plane on the ordinary walk');
  eq(after.seen,after.full,'jaw hidden at full extension');
  eq(after.open,after.full,'interior hidden at full extension');
  eq(after.bounded,after.full,'mouth not framed between head and jaw throughout the sampled hold');
  return {key:x.key,stills,pixels,control:a.info,candidate:b.info,before,after};
}
function show(label,t){
  const points=s=>s.eyes.map(e=>[e.mask.target.projected,e.mask.target.visible]);
  console.log(label,t.key,t.frames,'sampled',t.poses,'shapes',t.seen.length,'of',t.full.length,
    'held',t.heldPixels,'pixels',t.rays,'rays',t.margin,'plane margin');
  console.log('Lip below skull minimum',t.key,t.approach.m.front,t.contact.m.front,'tilt',t.tilt,
    'projected / exposed',points(t.approach),points(t.contact),points(t.late));
  if(t.opening)console.log('Head / interior / jaw',t.key,t.approach.m.opening,t.contact.m.opening,t.opening);
  for(const row of t.onset??[])console.log('Early',t.key,row.k,JSON.stringify(row.eyes));
  console.log('Interior',t.key,t.interiorPixels,t.open,'bracketed',t.bounded);
}
export async function run(old,base,next,trial,keys=modes){
  const before=inspectBuild(old),after=next?inspectBuild(next):null;
  eq(before.summary.game,reaching.game);
  if(after){
    const {git}=after.site;
    eq(git('rev-parse','HEAD^^'),before.summary.game);
    eq(git('diff','--name-only','HEAD^','HEAD'),'src/creatures/standins.js');
    eq(git('diff','--name-only','HEAD^^','HEAD','--','src','public','config','data','index.html',
      'package.json','package-lock.json','pipeline','vite.config.js'),'src/creatures/standins.js');
  }
  const rows=[];
  for(const key of keys){
    const a=await visit(before,base,key),aa=await analyse(before,a);
    show('ORIGINAL',aa.summary);control(aa);
    if(!after){rows.push({key,info:a.info,summary:aa.summary});continue;}
    const b=await visit(after,trial,key),bb=await analyse(after,b);
    show('CANDIDATE',bb.summary);
    rows.push(compare(a,b,aa,bb));
  }
  before.site.clean();after?.site.clean();return rows;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [mode,old,base,next,trial,file,...more]=process.argv.slice(2);
  if(mode==='baseline'){
    const keys=process.argv.slice(5);
    const rows=await run(old,base,null,null,keys.length?keys:modes);
    console.log('ORIGINAL JAW',digest(rows));
  }else{
    assert(['write','read'].includes(mode)&&!more.length&&file);
    const rows=await run(old,base,next,trial);
    eq(rows.map(r=>r.key),modes);
    for(const side of ['before','after']){
      const [flat,desktop]=rows.map(r=>r[side]);
      eq(flat.history,desktop.history,'same flat lenses, lamp, masks and timing');
    }
    const data=Buffer.from(JSON.stringify(rows,null,2)+'\n');
    if(mode==='write')write(file,data,{flag:'wx'});
    assert(read(file).equals(data));
    console.log('LAMP JAW',sha(data));
  }
}
