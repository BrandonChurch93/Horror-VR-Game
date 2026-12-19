// R461: sign and depth come from the skin, coverage from the camera model,
// and the visible change from paired unmodified screenshots. Neither run
// is allowed to move the viewer, retime the catch or change the blackout.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inspectBuild,restored} from './comfort-release.mjs';
import {digest,sha} from './locker-night.mjs';
import {visit,modes,hit} from './statue-reach-read.mjs';
import {difference,skin} from './statue-reach-skin.mjs';
import {round} from './creature-geometry.mjs';

const eq=assert.deepEqual;
function original({facts:t}){
  eq(t.tips,[-1.482155,-1.482155]);
  eq(t.world,[-3.112525,-3.112525]);
  assert(t.closerBy[1]<0&&t.toPlayer[1]<0);
  if(t.key!=='stereo'){
    const mask=t.contact[0].mask;
    eq(t.full,[49,83]);
    eq(mask.area,{front:0,behind:3862});eq(mask.blockers,{head:3862});
  }
}
function compare(a,b,aa,bb){
  const {r:x}=a,{r:y}=b;
  for(const k of ['parts','entry','device','p','end','size','query','key'])eq(y[k],x[k],x.key+' '+k);
  for(const k of ['card','version'])eq(y.identity[k],x.identity[k]);
  const cut=a.info.cut;
  eq(b.info.cut,cut);
  const stills=[];
  for(const [k,im] of a.pictures){
    const after=b.pictures.get(k);
    eq(im.length,after.length);
    const same=im.equals(after);
    if(k<=0||k===cut)assert(same,x.key+' control '+k);
    if(k===hit)assert(!same,x.key+' no visible change');
    stills.push([k,same]);
  }
  for(const [i,{pose:p,gl:unused,...f}] of x.frames.entries()){
    const {pose:q,gl:next,...g}=y.frames[i];
    eq(g,f,'catch schedule '+f.offset);
    if(f.offset<=0||!p){eq(q,p);continue;}
    for(const k of ['head','spill','lenses'])eq(q[k],p[k],k+' '+f.offset);
    eq(aa.poses[f.offset].body,bb.poses[f.offset].body);
  }
  const t=bb.facts;
  for(const k of ['full','near','head','dark','held','offsets','views'])eq(t[k],aa.facts[k]);
  assert(t.nearestMargin>0,'a sleeve or hand reached the near plane');
  assert(t.tips[0]>0&&t.toPlayer[0]>0,'a tip still points backwards');
  for(const m of t.advance){
    assert(m.forward>0&&m.moving>0,'no forward stroke '+m.name);
    assert(m.gain>0,'the hand did not get closer to eye '+m.eye+' '+m.name);
  }
  eq(t.together,t.held,'missing hand at full reach');
  const pixels=bb.contact.map(mask=>difference(a.pictures.get(hit),b.pictures.get(hit),mask));
  for(const lens of pixels)for(const hand of lens){
    assert(hand.pixels>0&&hand.changed>0&&hand.over9>0,'no native change inside the projected hand');
  }
  const fits=({fit})=>{
    const range=values=>[Math.min(...values),Math.max(...values)].map(round);
    return {samples:fit.length,worstGap:Math.max(...fit.map(f=>f.gap)),
      hand:range(fit.map(f=>f.hand)),extendedSleeve:range(fit.filter(f=>f.full).map(f=>f.arm))};
  };
  const sleeves={before:fits(aa),after:fits(bb)};
  eq(sleeves.after.hand,[1,1]);
  const backs=bb.poses[0].eyes.flatMap((_,eye)=>[0,1].map(j=>{
    const d=bb.poses.slice(0,t.full[0]+1).map(p=>p.eyes[eye].metric.tips[j].endDistance);
    const retreat=d.slice(1).map((v,i)=>round(v-d[i])).filter(v=>v>0);
    return {eye,hand:j,count:retreat.length,largest:Math.max(0,...retreat)};
  }));
  console.log('Wrist and distance controls',x.key,JSON.stringify({sleeves,backs}));
  return {key:x.key,stills,pixels,sleeves,backs,control:a.info,candidate:b.info,before:aa.facts,after:t};
}

function show(label,t){
  console.log(label,t.key,'lenses',t.views,'through',t.offsets,'steps; full',...t.full,'both',t.together,
    'of',t.held,'dark',t.dark.length,'lit pairs',t.stillPairs,'limb depths',t.limb,'margin',t.nearestMargin);
  console.log('forward',t.tips,'scaled',t.world,'toward eye',t.toPlayer,'closer by',t.closerBy,'rays',t.rays);
  console.log('Travel',t.key,JSON.stringify(t.advance));
  for(const {mask} of t.contact){
    console.log('contact',mask.width,mask.height,'hands projected / exposed',
      mask.hands.map(h=>[h.projected,h.visible]),'blocked by',mask.blockers,'head',mask.head);
  }
}
export async function run(old,base,next,trial,keys=modes){
  const before=inspectBuild(old),after=next?inspectBuild(next):null;
  eq(before.summary.game,restored.game);
  if(next){
    const {git}=after.site;
    eq(git('rev-parse','HEAD^^'),before.summary.game);
    eq(git('diff','--name-only','HEAD^','HEAD'),'src/creatures/standins.js');
    eq(git('diff','--name-only','HEAD^^','HEAD','--','src','public','config','data','index.html',
      'package.json','package-lock.json','pipeline','vite.config.js'),'src/creatures/standins.js');
  }
  const data=[];
  for(const key of keys){
    const a=await visit(before,base,key),aa=await skin(before,a);
    show('ORIGINAL',aa.facts);original(aa);
    if(next){
      const b=await visit(after,trial,key),bb=await skin(after,b);
      show('CANDIDATE',bb.facts);
      const row=compare(a,b,aa,bb);
      console.log('Contact RGB',key,JSON.stringify(row.pixels));
      data.push(row);
    }else data.push({key,info:a.info,facts:aa.facts});
  }
  before.site.clean();after?.site.clean();
  return data;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [mode,old,base,next,trial,file,...rest]=process.argv.slice(2);
  if(mode==='baseline'){
    const keys=process.argv.slice(5);
    const data=await run(old,base,null,null,keys.length?keys:modes);
    console.log('ORIGINAL REACH',digest(data));
  }else{
    assert(['write','read'].includes(mode)&&!rest.length&&file);
    const data=await run(old,base,next,trial);
    eq(data.map(d=>d.key),modes);
    for(const side of ['before','after']){
      const [flat,desktop]=data.map(row=>row[side]);
      eq(flat.history,desktop.history,'flat lenses, transforms, timing and coverage');
    }
    const report=Buffer.from(JSON.stringify(data,null,2)+'\n');
    if(mode==='write')write(file,report,{flag:'wx'});
    assert(read(file).equals(report));
    console.log('STATUE REACH',sha(report));
  }
}
