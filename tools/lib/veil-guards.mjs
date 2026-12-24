// R655. Test the witnesses on copies. A missing draw is not evidence of
// zero signal; a delta is meaningless without precisely its own base.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {Vector3,Matrix4,Ray,Box3} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {original} from './rail-stride-fit.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {managed} from './veil-live.mjs';
import {layers,fixed} from './veil-check.mjs';
import {lensRays,geometry} from './veil-rays.mjs';
import {preserved,visibility} from './veil-pixels.mjs';
import {hearing} from './slip-hearing.mjs';
const eq=assert.deepStrictEqual;
const [w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
sharp.cache(false);sharp.concurrency(1);
const rejects=[],assertion=e=>e.code==='ERR_ASSERTION';
const changed=x=>x.slice(0,-1)+(x.endsWith('0')?'1':'0');
const frame=(s,k)=>s.frames.find(f=>f.mode===k);
const shot=(v,k)=>v.shots.find(s=>s.step===k);
const read=m=>original(w,'veil502',m);
const tape=m=>original(w,'slip501',m);
const firstSteps=pick=>hearing({hurry:pick('hurry'),escape:pick('escape')});
const result=firstSteps(read);eq(result,firstSteps(tape));
console.log('Verified first steps',hash(result));

// Check the pixel-centre convention independently: unproject through
// the actual inverse projection matrices; use finite, flat board boxes.
let tests=0,lenses=0;
const panels=geometry(join(w,'veil502-stage/site')).boards.map(({z,left,right,top})=>
  new Box3(new Vector3(left,0,z),new Vector3(right,top,z)));
for(const label of ['sweep','lower','escape']){
  const rec=read(label),points=managed(label).study.points;
  for(const pose of rec.shots.filter(s=>points.includes(s.step))){
    const packet=rec.log[pose.index],r=rec.eye,half=new Vector3(.06,.575,.075);
    const cloth=packet.coats.drawn.map(c=>
      new Box3(new Vector3(...c).sub(half),new Vector3(...c).add(half)));
    for(const lens of pose.draw.eyes){
      const clip=new Matrix4().fromArray(lens.proj).invert();
      const world=new Matrix4().fromArray(lens.view),eye=new Vector3().setFromMatrixPosition(world);
      const project=lensRays(lens,r,packet);lenses++;
      for(let x=3;x<r;x+=19)for(let y=4;y<r;y+=17){
        const d=new Vector3((x+.5)*2/r-1,1-(y+.5)*2/r,0)
          .applyMatrix4(clip).applyMatrix4(world).sub(eye).normalize();
        const ray=new Ray(eye,d),a=project(x,y);
        const hit=boxes=>boxes.findIndex(o=>ray.intersectBox(o,new Vector3())!==null)+1;
        eq(a.coat,hit(cloth));eq(a.board,hit(panels));
        if(a.zone==='below'){
          const point=ray.at((fixed.w.at[0]-eye.x)/d.x,new Vector3()).sub(new Vector3(...fixed.w.at));
          assert(Math.abs(a.pad-(-point.y-fixed.w.under-fixed.w.soft.under))<1e-7);
        }
        tests++;
      }
    }
  }
}
eq([lenses,tests],[30,38760]);console.log('Unprojected rays',lenses,tests);

// Assert the evidence for each explanation, not merely the total number
// of missing views. A ray can intersect more than one object. Only count
// a recovery when removing that layer actually restores actor pixels.
function findings({views,report}){
  const classes={live:'live',scenery:'loose',shell:'shell',joint:'both'};
  const totals={},lost=[],studied=new Set();
  for(const v of views){
    if(!v.study)continue;
    const {m,k}=v,id=m+':'+k;
    assert(!studied.has(id));studied.add(id);
    eq(v.study.sides.map(s=>s.e),[0,1],id);
    for(const {e,pairs,rays,restored,high} of v.study.sides){
      const expected=m==='escape'?'joint':
        (m==='lower'&&k===2820||m==='sweep'&&[2835,2880].includes(k))?'shell':
        k===2781||k===2784&&e===1?'scenery':'live';
      eq([restored,high,visibility(pairs,'changed'),visibility(pairs,'strong')],
        Array(4).fill(expected),id);
      if(expected!=='live'){
        lost.push([m,k,e]);
        eq([pairs.live.changed,pairs.structure.changed],[0,0],id);
        eq(pairs.loose.strong>0,expected==='scenery',id);
        eq(pairs.scenery.changed>0,expected==='scenery',id);
        eq(pairs.shell.changed>0,expected==='shell',id);
        assert(pairs.both.strong>0,id);
      }
      const chosen=classes[expected],{all,strong}=rays[chosen];
      eq([all.pixels,strong.pixels],[pairs[chosen].changed,pairs[chosen].strong],id);
      for(const t of [all,strong]){
        assert(t.pixels>0&&t.pixels<=all.pixels,id);
        if(expected==='scenery')eq(t.coat,[t.pixels,0],id);
        if(expected==='shell'){
          eq(t.below,t.pixels,id);assert(t.belowBy[0]>0,id);
        }else if(expected==='joint'){
          eq(t.board,[t.pixels,0],id);eq(t.side+t.away,t.pixels,id);
        }else eq(t.opening+t.soft,t.pixels,id);
        if(m==='sweep'&&k===2820)eq(t.soft,t.pixels,id);
      }
      const row=totals[expected]??={eyes:0,pixels:0,strong:0};
      row.eyes++;row.pixels+=all.pixels;row.strong+=strong.pixels;
    }
  }
  eq(studied.size,15);eq(lost.length,15);eq(lost,report.lost);
  eq(totals,{live:{eyes:15,pixels:33262,strong:29991},scenery:{eyes:3,pixels:6596,strong:5073},
    shell:{eyes:6,pixels:107597,strong:106610},joint:{eyes:6,pixels:30160,strong:29434}});
  eq([report.counts,report.high],[0,1].map(()=>Object.fromEntries(
    Object.entries(totals).map(([k,t])=>[k,t.eyes]))));
  eq([report.liveRays,report.outside],[totals.live.pixels,0]);
  return totals;
}
const evidence=JSON.parse(readFileSync(join(w,'pixels502.json')));
const counts=findings(evidence);
const errors=[
  ['sweep',2784,1,s=>s.rays.loose.all.coat[0]--],
  ['lower',2820,0,s=>s.rays.shell.all.below--],
  ['escape',3210,1,s=>s.rays.both.strong.board[0]--],
  ['sweep',2835,0,s=>s.pairs.structure.changed++],
  ['sweep',3045,1,s=>s.rays.live.all.soft--]
];
for(const [m,k,e,edit] of errors){
  const copy=structuredClone(evidence);
  edit(copy.views.find(v=>v.m===m&&v.k===k).study.sides[e]);
  assert.throws(()=>findings(copy),assertion,m+' '+k+' '+e);
}
eq(findings(evidence),counts);
console.log('Sight lines',JSON.stringify(counts));
console.log('Rejected ray edits',errors.length);

// One blue level is a real difference, but not a strong one. Test
// cancellation between colour channels and the strict 9 / 10 boundary.
const n=64,film=Buffer.alloc(6*n*n,50),clean=Buffer.from(film);
film[2]++;film[3]+=9;film[6]+=10;film[9]+=25;film[10]-=25;
const sample=e=>{const {changed,strong,box}=compareEye(film,clean,n,e,[]);return [changed,strong,box];};
eq([sample(0),sample(1)],[[4,1,[0,0,3,0]],[0,0,null]]);
const routes=['none','live','shell','live','scenery','live','either','live',
  'joint','live','shell','live','scenery','live','either','live'];
for(const [bits,expect] of routes.entries()){
  const q=Object.fromEntries(['live','shell','scenery','both'].map((k,i)=>
    [k,{changed:Number(!!(bits&(1<<i))),strong:0}]));
  eq([visibility(q,'changed'),visibility(q,'strong')],[expect,'none']);
}

for(const [m,k,edits] of [
  ['sweep',2784,{
    lens:s=>s.draw.eyes[1].view[12]+=.001,
    enemy:s=>s.rig[0].world[14]-=.01,
    first:s=>s.frames[0].rgb=changed(s.frames[0].rgb),
    held:s=>s.frames[1].copy=null,
    oldControl:s=>frame(s,'enemy').gl.pop(),
    skipped:s=>s.frames.splice(-3,1),
    switched:s=>[s.frames[7],s.frames[8]]=[s.frames[8],s.frames[7]],
    count:s=>frame(s,'shellEnemy').draws.canvas--,
    moved:s=>s.audit.shell[13]+=.08,
    list:s=>s.audit.pairs[3][1]--,
    missing:s=>delete s.audit,
    restored:s=>s.frames.at(-1).rgb=changed(s.frames.at(-1).rgb),
    drift:s=>s.frames.at(-1).frame++,
    next:(_s,_r,v)=>v.log.at(-1).count--,
    packet:(_s,r)=>r.controls.n++,
    gap:(_s,r)=>r.hide.under+=.01,
    layer:(_s,r)=>r.veil.dark=1,
    light:(_s,r)=>r.game.torch=true
  }],
  ['lower',2820,{height:(_s,r)=>r.head.y+=.08,eye:s=>s.draw.eyes.reverse()}],
  ['escape',3390,{wait:(_s,_r,v)=>v.log.find(t=>t.game.steps===3690).controls.n--,
    turn:(_s,r)=>r.head.yaw++}],
  ['hurry',4021,{catch:(_s,r)=>r.result.caughtBy='statue'}],
  ['palm',3735,{squeeze:(_s,r)=>r.intent.use=true}],
  ['avoid',2490,{hunt:(_s,_r,v)=>v.beats.find(t=>t.step===2490).witness.mode='hunt'}]
]){
  const a=tape(m),v=read(m),before=[hash(a),hash(v)];
  preserved(a,v);
  for(const [name,edit] of Object.entries(edits)){
    const c=structuredClone(v),s=shot(c,k),r=c.log.find(t=>t.game.steps===k);
    assert(r);edit(s,r,c);
    assert.notEqual(hash(c),before[1],name);
    assert.throws(()=>preserved(a,c),assertion,name);rejects.push([m,k,name]);
  }
  eq([hash(a),hash(v)],before);eq([hash(tape(m)),hash(read(m))],before);
}

const m='sweep',k=2820,p=managed(m),v=read(m),s=shot(v,k),q=v.log[s.index];
const get=file=>readFileSync(join(w,'veil502-cloud',m,file));
const cleanShot=hash(s),cleanPacket=hash(q);
layers(s,q,p);
const poses=await decode(s,p.eye,get);
for(const [name,edit] of Object.entries({
  unpaired:c=>frame(c,'shellEnemy').image.base='live',
  wrongDelta:c=>frame(c,'shell').image.delta=false,
  wrongFull:c=>frame(c,'both').image.delta=true,
  copied:c=>frame(c,'shellEnemy').copy='live',
  label:c=>frame(c,'shell').image.file='step-2820-live.webp',
  lens:c=>frame(c,'both').gl.pop(),
  read:c=>frame(c,'shellEnemy').rgb=changed(frame(c,'shellEnemy').rgb),
  stored:c=>frame(c,'shell').image.webp=changed(frame(c,'shell').image.webp)
})){
  const c=structuredClone(s);edit(c);assert.notEqual(hash(c),cleanShot);
  await assert.rejects(decode(c,p.eye,get),assertion,name);
  rejects.push([m,k,name]);
}
eq([hash(s),hash(q)],[cleanShot,cleanPacket]);
for(const f of s.frames)eq(sha(poses[f.mode]),f.rgb);
eq(hash(read(m)),hash(v));
console.log('Rejected copies',JSON.stringify(rejects));
console.log('Regression PASS',rejects.length,hash(rejects));
