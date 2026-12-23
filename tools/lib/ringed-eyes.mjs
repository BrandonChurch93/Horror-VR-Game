// R612. Compare the full stereo buffers, not the compressed attachments.
// At the 640 px eye size, project the same word plane as van-entry-pair
// (that test uses 320). Coverage is a bound, not a legibility verdict.
// node tools/lib/ringed-eyes.mjs BEFORE AFTER
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {corners} from './van-right-field.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {pictures,pulse} from './trolley-armour-eyes.mjs';
import {pair} from './ringed-proof.mjs';

const eq=assert.deepStrictEqual,n=640;
const both=[0,1],readShot=(s,item)=>unpack(s,f=>read(join(item.dir,f)),n);
function difference(a,b,r,e){
  eq([a.length,b.length],[6*n*n,6*n*n]);
  const {across:[l,h],down:[t,u],within}=corners(r,e);
  assert(within>=0);
  let total=0,lighter=0,darker=0,outside=0;
  let x0=n,y0=n,x1=0,y1=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x);
    const red=b[i]-a[i],green=b[i+1]-a[i+1],blue=b[i+2]-a[i+2];
    if(!red&&!green&&!blue)continue;
    if(x+1<l*n||x>h*n||y+1<t*n||y>u*n)outside++;
    total++;
    const change=red+green+blue;
    if(change>36)lighter++;
    if(change< -36)darker++;
    if(x<x0)x0=x;if(y<y0)y0=y;if(x>x1)x1=x;if(y>y1)y1=y;
  }
  eq(outside,0,'outside the word plane at '+r.game.steps+' eye '+e);
  assert(total>0&&lighter>0&&darker>0,'no change in lettering');
  return {e,total,outside,lighter,darker,box:[x0,y0,x1,y1]};
}
export async function inspect(item){
  const {v,plan,dir}=item;
  const {views,summary}=await pictures(v,plan,dir);
  eq([v.eye,summary.count,summary.matched,summary.readings,summary.liveOnly],[n,50,50,128,[]]);
  const light=await pulse({...item,views});
  return {...item,views,summary,light};
}
function frameShape(shot){
  const {clock,frames,display:{gl,frame,...display},...other}=shot;
  return {...other,display,frames:frames.map(({image,words,gl,frame,...rest})=>rest)};
}
export async function verify(before,after){
  const {a,b,cues,all}=await pair(before,after);
  const old=await inspect(a),now=await inspect(b);
  const summary=({records,...other})=>other;
  eq(summary(old.summary),summary(now.summary));
  const rows=[],updated=new Map(cues.lines.map(q=>[q.i,q]));
  let identical=0,frames=0,diffs=0,outside=0,pixels=0;
  const steps=[];
  for(const [i,q] of now.views.entries()){
    const p=old.views[i],u=a.v.shots[i],v=b.v.shots[i],r=b.v.log[v.index];
    eq([q.index,q.label,q.shown,q.clock-all.clock,q.matches],[p.index,p.label,p.shown,p.clock,true]);
    eq(frameShape(v),frameShape(u),q.label+' camera and draw state');
    const view=({words,clock,liveRGB,...other})=>other;
    eq(view(q),view(p),q.label+' subject, light and visibility');
    const line=updated.get(q.index);
    if(!line){
      eq(q.liveRGB,p.liveRGB,'outside repair '+q.label);
      eq(v.frames.map(f=>[f.image.rgb,f.words,f.gl]),u.frames.map(f=>[f.image.rgb,f.words,f.gl]),q.label);
      identical++;frames+=v.frames.length;continue;
    }
    eq([q.words,p.words,q.whole,q.matches,p.matches,q.step,q.light],[line.text,line.old,[true,true],true,true,line.k,line.cd]);
    eq([v.frames.length,u.frames.length],[3,3]);
    const A=await readShot(u,old),B=await readShot(v,now);
    eq([sha(A[0]),sha(B[0])],[p.liveRGB,q.liveRGB]);
    let eyes;
    for(const [j,f] of v.frames.entries()){
      eq([u.frames[j].words,f.words],[[line.old],[line.text]]);
      const delta=both.map(e=>difference(A[j],B[j],r,e));
      if(!j)eyes=delta;
      else eq(delta,eyes,'lettering moved during omission or restoration');
      for(const d of delta)outside+=d.outside;
      frames++;diffs++;
    }
    if(!rows.length){
      for(const e of both){
        const changed=Buffer.from(B[0]);changed[3*e*n]^=1;
        assert.throws(()=>difference(A[0],changed,r,e),/outside the word plane/);
      }
      assert.throws(()=>difference(A[0],A[0],r,0),/no change in lettering/);
    }
    for(const d of eyes)pixels+=d.total;
    steps.push(q.step);
    rows.push({step:q.step,t:q.t,key:line.ring,pressed:line.pressed,word:q.words,cd:q.light,eyes});
  }
  eq(steps,[31893,31959,32019,32079,32120,32131,32176,32206,32251,32281,32326,32356,32386]);
  eq([frames,diffs,rows.length,identical,outside],[128,39,13,37,0]);
  const pulses=['1','5','9','Enter'].map(key=>{
    const byKey=rows.filter(r=>r.key===key),levels=[...new Set(byKey.map(q=>q.cd))].sort((a,b)=>a-b);
    eq(levels,[0,90],key+' light levels');
    return [key,...levels.map(k=>byKey.filter(q=>q.cd===k).length)];
  });
  const green=now.light.rows.filter(q=>q.step>=32401);
  eq(green.map(q=>[q.step,q.job,q.signal,q.key]),[[32401,4,'#30d060',3],[32435,4,'#30d060',-1]]);
  eq(green,old.light.rows.filter(q=>q.step>=32401));
  const ending=green.map(q=>({step:q.step,green:q.eyes.map(x=>x.green)}));
  const report={before:old.visit,after:now.visit,leftRight:now.summary.count,frames,identical,changed:rows.length,
    changedReadings:diffs,eyes:rows.length*2,pixels,outside,pulses,ending,brightness:now.light.light.map(
      q=>({eye:q.e,brighter:q.flash.brighter,control:q.rest.brighter})),data:hash(rows),original:old.summary.records,new:now.summary.records};
  return {old,now,rows,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,4);sharp.cache(false);sharp.concurrency(1);
  const {rows,report}=await verify(...process.argv.slice(2));
  for(const q of rows)console.log('Word plane',JSON.stringify(q));
  console.log('Ring views',JSON.stringify(report));console.log('Ring pixels',hash(report));
}
