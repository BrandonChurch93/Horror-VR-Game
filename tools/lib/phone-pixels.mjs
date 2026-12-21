// R518–519. Use raw, independently decoded 640-square eye buffers.
// Coordinates are for this one locked headset pose, not a UI contract.
import assert from 'node:assert/strict';
import {original} from './alarm-pixels.mjs';
import {eye} from './phone-route.mjs';
import {ear,tilt} from './phone-replay.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepEqual;
const rgb=(x,y,e)=>3*((2*y+e)*eye+x);
function signal(px,e,green){
  const mid=e?308:331;
  let red=0,lit=0;
  for(let y=372;y<=384;y++)for(let x=mid-14;x<=mid+14;x++){
    const i=rgb(x,y,e),r=px[i],g=px[i+1],b=px[i+2];
    if(r>100&&r>2*g&&b<80)red++;
    if(g>215&&g>2*r&&b>120)lit++;
  }
  eq([red,lit],green?[0,377]:[377,0],(green?'green':'red')+' eye '+e);
  return [red,lit];
}
export async function indicators(record){
  const result=[];
  for(const k of record.evidence.local){
    const s=record.v.shots.find(x=>x.label===k);
    if(s.step<3061||s.step>3496)continue;
    const {px,r}=await original(record,k);
    assert(Math.abs(r.game.pitch+24)<1e-5&&Math.abs(r.game.yaw-450)<1e-5,k);
    const green=s.step>=3466;
    eq(r.tell.tells[1].colour==='#30d060',green);
    const eyes=[0,1].map(e=>signal(px,e,green));
    if(k==='green'||k==='rest'){
      // A one-eye failure must not be hidden by good pixels in the other.
      for(const e of [0,1]){
        const copy=Buffer.from(px);copy[rgb(e?308:331,375,e)+Number(green)]=0;
        assert.throws(()=>signal(copy,e,green),{name:'AssertionError'});
        eq(signal(copy,1-e,green),eyes[1-e]);
      }
    }
    result.push({k,green,eyes});
  }
  assert(result.some(b=>b.k==='rest'));
  return result;
}
function bounds(old,next,e){
  const boxes=[old,next].map(({r})=>{
    const {across:[a,b],down:[c,d]}=r.inside[e];
    assert(a>0&&b<1&&c>0&&d<1);
    return [Math.floor(a*eye),Math.floor(c*eye),Math.ceil(b*eye),Math.ceil(d*eye)];
  });
  let pixels=0,left=eye,right=-1,top=eye,bottom=-1;
  for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
    const i=rgb(x,y,e),a=old.px,b=next.px;
    if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2])continue;
    assert(boxes.some(([l,t,r,d])=>x>=l&&x<=r&&y>=t&&y<=d),'unexpected pixel '+e+' '+x+' '+y);
    pixels++;left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  assert(pixels>0&&bottom<372);
  return {pixels,bounds:[left,top,right,bottom],boxes};
}
export async function pair(a,b){
  const x=a.v,y=b.v,changed=[],decoded=[];
  eq(a.evidence.local,b.evidence.local);
  for(const k of ['mode','version','card','device','iwer','query','commands','program','before','first','final','beats'])
    eq(x[k],y[k],k);
  const prompts=[];
  for(const [i,r] of x.log.entries()){
    const s=y.log[i],k=r.label;
    if(r.game.focus?.kind!=='job'){eq(s,r,k);continue;}
    assert(r.prompt.startsWith(ear+' ('));eq(s.prompt,r.prompt.replace(ear,tilt));
    const copy=structuredClone(r);
    copy.prompt=copy.game.prompt=s.prompt;copy.lines=[s.prompt];copy.inside=s.inside;
    eq(s,copy,'only prompt '+i);prompts.push(s.game.steps);
  }
  eq(prompts.length,31);
  for(const [i,s] of x.shots.entries()){
    const k=s.label,q=y.shots[i],expected=prompts.includes(s.step);
    eq([s.index,s.step,s.label,s.clock],[q.index,q.step,q.label,q.clock]);
    const was=s.frames[0],now=q.frames[0];
    eq(now.image.rgb!==was.image.rgb,expected,k+' RGB');
    for(const e of [0,1])eq(now.gl[e].hash!==was.gl[e].hash,expected,k+' eye '+e);
    if(expected)changed.push(k);else eq(s,q,'unchanged stereo '+k);
    if(!a.evidence.local.includes(k))continue;
    const old=await original(a,k),next=await original(b,k);
    eq(old.px.equals(next.px),!expected,k);
    decoded.push({k,step:s.step,eyes:expected?[0,1].map(e=>bounds(old,next,e)):[]});
  }
  eq(decoded.map(d=>d.k),a.evidence.local);
  eq(a.evidence.indicators,b.evidence.indicators);
  return {mode:y.mode,prompts,changed,unchanged:x.shots.length-changed.length,decoded,rules:hash(y.beats)};
}
