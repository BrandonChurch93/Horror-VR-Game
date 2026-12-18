// R436. Cross-check two completed valve-target-check reports against the
// ENTIRE unmasked stereo image, including the filtered edge of the figure.
// No knowledge of lens projection, texture sampling or the posed triangles.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import sharp from 'sharp';
import {hash} from './tablet-warning-fixture.mjs';

const eq=assert.deepEqual,valid=s=>typeof s==='string'&&/^[a-z0-9-]+$/i.test(s);
const dir=t=>'out/work/tablet-warning-'+t+'/';
function site(tag){
  assert(valid(tag));
  const file=read('out/work/valve-target-'+tag+'.json'),data=JSON.parse(file);
  const keys=Object.keys(data.reports);
  eq(keys.length,6);eq(data.eyes.length,6);eq(data.pictures.length,9);
  const cases=keys.slice(2).map((key,i)=>{
    assert(valid(key));
    const bytes=read(dir(key)+'report.json');
    eq(hash(bytes),data.reports[key]);
    const r=JSON.parse(bytes);
    eq([r.complete,r.rev,r.tree,r.bundle,r.errors,r.network],[true,data.rev,data.tree,data.bundle,[],[]]);
    eq(r.subject,{...data.subject,visibility:i<2?'shown':'absent'});
    eq(r.sight,i%2?'action':'live');
    return {key,r};
  });
  return {data,cases,refs:keys.slice(0,2),digest:hash(file)};
}
async function pictures(group,id){
  const out=[];
  for(const [i,{r,key}] of group.cases.entries()){
    const f=r.shots[id];
    if(f.reuse)eq(f.reuse,group.refs[i%2]);
    eq(f.name,id+'.webp');
    const source=read(dir(f.reuse??key)+f.name);
    eq(hash(source),f.digest);
    const {data,info}=await sharp(source).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,hash(data)],[1280,640,3,f.rgb]);
    out.push(data);
  }
  return out;
}
function count([both,figure,words,empty],side,view){
  const t={off:0,on:0,lost:0,new:0,changed:0,nonzeroOff:0,nonzeroOn:0};
  for(let y=0;y<640;y++)for(let x=0,k=3*(1280*y+side*640);x<640;x++,k+=3){
    let a=0,b=0,change=false;
    for(let j=k;j<k+3;j++){
      const pre=figure[j]-empty[j],post=both[j]-words[j];
      a=Math.max(a,Math.abs(pre));b=Math.max(b,Math.abs(post));
      if(pre!==post)change=true;
    }
    t.off+=+(a>8);t.on+=+(b>8);t.lost+=+(a>8&&b<=8);t.new+=+(a<=8&&b>8);
    t.nonzeroOff+=+(a>0);t.nonzeroOn+=+(b>0);t.changed+=+change;
  }
  // Compare only AFTER counting the full image. Require stable background;
  // otherwise a change in brightness could be mistaken for part of the rig.
  eq([view.beyond,view.peakBeyond,view.offPicture],[0,0,0]);
  const groups=[view.figure,view.neighbourhood];
  const sum=(n,key)=>groups.reduce((s,c)=>s+c.thresholds.find(z=>z.gt===n)[key],0);
  for(const field of ['on','off','lost','new'])eq(t[field],sum(8,field));
  eq([t.nonzeroOff,t.nonzeroOn],[sum(0,'off'),sum(0,'on')]);
  eq(t.off-t.lost+t.new,t.on);
  return t;
}
eq(process.argv.length,4);
const [a,b]=process.argv.slice(2).map(site);
for(const field of ['rev','tree','bundle','prior','inputs','states','pictures','exposures'])eq(a.data[field],b.data[field]);
eq(a.refs,b.refs);assert.notEqual(a.data.subject.node,b.data.subject.node);
eq(new Set([...a.cases,...b.cases].map(x=>x.key)).size,8);
for(let i=0;i<4;i++){
  const l=a.cases[i].r,r=b.cases[i].r;
  eq(l.rows,r.rows);eq(l.payload,r.payload);eq(l.observed.draws,r.observed.draws);
  eq(l.observed.mips,r.observed.mips);eq(l.observed.mips,a.cases[0].r.observed.mips);
  if(i>=2)eq(l.passes,r.passes);
}
let changed=0,losses=0;
for(const id of ['grasp','turn','lower']){
  const first=await pictures(a,id),second=await pictures(b,id);
  for(const j of [2,3])assert(first[j].equals(second[j]),'unmatched empty controls');
  for(const [group,images] of [[a,first],[b,second]])for(const [side,eye] of ['left','right'].entries()){
    const view=group.data.eyes.find(v=>v.id===id&&v.eye===eye);
    const t=count(images,side,view);
    console.log('R436 whole eye',group.data.subject.node,id,eye,JSON.stringify(t));
    changed+=+(t.changed>0);losses+=+(t.lost>0);
  }
}
console.log('R436 pair complete',a.digest,b.digest,'views with any signal change',changed,'with strong losses',losses);
if(losses)process.exitCode=2;
