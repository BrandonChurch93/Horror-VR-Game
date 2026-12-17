// R396/R397. Pixel comparison of cover-live-check's two production runs, same rig and same hand.
// node tools/lib/cover-pair-check.mjs old-left new-left old-right new-right
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import sharp from 'sharp';

const tags=process.argv.slice(2);
assert.equal(tags.length,4,'supply both pairs, left working hand first');
assert.equal(new Set(tags).size,4);
const codes=['H19','H21','H1'],stages=['start','squeeze'];
function page(tag,hand,before){
  assert(/^[a-z0-9-]+$/i.test(tag));
  const dir='out/work/cover-live-'+tag+'/';
  const r=JSON.parse(readFileSync(dir+'report.json','utf8'));
  assert(r.pass&&!r.failure&&r.checks.length&&r.checks.every(c=>c.ok),tag);
  for(const k of ['network','errors','stacks'])assert.deepEqual(r[k],[]);
  assert.equal(r.hand,hand);assert.equal(r.before,before);
  assert.equal(r.light,hand==='left'?'right':'left');
  assert.equal(r.seed,1);assert.equal(r.frames.length,codes.length*stages.length);
  assert.deepEqual(r.cases.map(c=>c.code),codes);
  return {r,dir};
}
async function pixels({r,dir},code,stage,step){
  const name=code+'-'+stage+'.png',frame=r.frames.find(f=>f.name===name);
  assert.equal(frame.step,step);
  const bytes=readFileSync(dir+name);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),frame.sha);
  const {data,info}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  assert.equal(info.width,1280);assert.equal(info.height,640);assert.equal(info.channels,4);
  return data;
}
// Count differences with no brightness, colour or dithering tolerance. The box is the
// fixed close-up on the review sheets, in eye-local coordinates, NOT a recentered crop.
function compare(a,b,eye){
  let changed=0,outside=0,left=640,right=-1,top=640,bottom=-1;
  for(let y=0;y<640;y++)for(let x=0;x<640;x++){
    const i=4*(1280*y+eye*640+x);
    if(a.readUInt32LE(i)===b.readUInt32LE(i))continue;
    ++changed;
    if(x<160||x>=480||y<220||y>=427)++outside;
    left=Math.min(x,left);right=Math.max(x,right);top=Math.min(y,top);bottom=Math.max(y,bottom);
  }
  return {changed,outside,bounds:changed?[left,top,right,bottom]:null};
}
const failures=[],pairs=[];
for(const [index,hand] of ['left','right'].entries()){
  const old=page(tags[2*index],hand,true),now=page(tags[2*index+1],hand,false);
  assert.equal(old.r.iwer,now.r.iwer);assert.deepEqual(old.r.shut,now.r.shut);
  assert.notEqual(old.r.bundle,now.r.bundle);
  pairs.push([old.r.bundle,now.r.bundle]);
  for(const [i,code] of codes.entries()){
    const a=old.r.cases[i],b=now.r.cases[i];
    for(const k of ['pose','target','centre','warning','i'])assert.deepEqual(a[k],b[k]);
    for(const entry of [a,b]){
      const t=entry.states;
      assert.equal(t.triggerUp.step,t.trigger.step+1);
      assert.equal(t.triggerUp.picture,t.trigger.picture+1);
      assert(t.trigger.trigger&&!t.triggerUp.trigger&&!t.triggerUp.use);
      assert.notEqual(t.start.picture,t.squeeze.picture);
    }
    for(const stage of stages){
      const s=a.states[stage],t=b.states[stage];
      for(const k of ['step','pose','hand','drawn','flash','game','lines'])assert.deepEqual(s[k],t[k]);
      assert.equal(s.views,2);assert.equal(t.views,2);
      const u=await pixels(old,code,stage,s.step),v=await pixels(now,code,stage,t.step);
      for(const eye of [0,1]){
        const diff=compare(u,v,eye);
        const row={hand,code,stage,eye:eye?'right':'left',...diff};
        console.log(JSON.stringify(row));
        if(diff.outside!==0||(diff.changed>0)!==(code!=='H1'))failures.push(row);
      }
    }
  }
}
assert.deepEqual(pairs[0],pairs[1],'different production bundles between hands');
assert.deepEqual(failures,[],'inspect differences outside the grip or on the unchanged crate');
console.log('COVER EYE PAIRS MATCH');
