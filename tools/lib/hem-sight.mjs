// R726. Never count a projected rectangle as lettering, or a shadow as
// a hand. Compare the two removals in the real moving player view against
// the front-most triangles of the two actors, separately for each eye.
// AMBER=out/work/amber561 CLASP=out/work/clasp569 BRONZE=out/work/bronze571 \
//   node tools/lib/hem-sight.mjs [out/work/taper572]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {map,rules,hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {buildCreatures} from '../../src/creatures/standins.js';
import {skin} from './crypt-depth.mjs';
import {gloves,handsAt} from './pintle-hands.mjs';
import {fixed,distances,checkHead} from './parallax-depth.mjs';
import {rehearsal,ends} from './clasp-live.mjs';
import {ink} from './shrine-eyes.mjs';
import {score} from './van-xr-pixels.mjs';
import {pair,schedule,folder} from './taper-run.mjs';
const eq=assert.deepStrictEqual,n=640,mode='beam';
export const marks=[38970,38990,39015,39021,39027,39028];
export const control='5f52bd8dbd0f7ec3c5ca68d1a80c521b4267637ac0041a371f68788394594c48';
export const views=visit=>marks.map(k=>{
  const rows=visit.observations.filter(q=>q.s.step===k);
  eq(rows.length,1);return rows[0];
});

// The recording uses the previous feet and the just-stepped joints.
// Advance from the actual title inputs; don't fit the mesh to the image.
export async function walking(samples=marks){
  assert(marks.every(k=>samples.includes(k)));
  const {api}=await engine(),actors=buildCreatures(map,rules),rig=actors.rigs[0];
  const frames=new Map();
  actors.reset();let last=0;
  const {v,u}=await rehearsal({...api,makeHands(o){
    const h=api.makeHands(o),game=o.game;
    return {...h,rest(...args){
      const ret=h.rest(...args),s=game.session,b=game.body.state;
      if(!s||b.steps===last)return ret;
      eq(b.steps,++last);
      actors.step([s.creature(0,1)],null,b.phase==='free'?[b.x,b.eye,b.z]:null);
      if(samples.includes(last)){
        eq([b.phase,b.torch,s.over],['free',true,false]);
        actors.place([s.creature(0,0)]);
        const at=rig.root.position.toArray().map(x=>+x.toFixed(2));
        frames.set(last,{...skin(rig),at});
      }
      return ret;
    }};
  }},schedule(mode));
  eq([...frames.keys()],samples);
  eq(v.summary.steps,ends.beam.last);
  return {frames,body:u.body,rules:u.rules,changes:u.changes};
}

const diff=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const luma=(a,i)=>.2126*a[i]+.7152*a[i+1]+.0722*a[i+2];
const item=()=>({pixels:0,changed:0,strong:0,ink:0,shared:0,bright:0,covered:0,rows:0,across:0,
  bounds:[n,n,-1,-1]});
function grow(p,x,y){
  p[0]=Math.min(p[0],x);p[1]=Math.min(p[1],y);
  p[2]=Math.max(p[2],x);p[3]=Math.max(p[3],y);
}
export function classify(cam,e,mesh,runs,room,hands,b,expected,plot){
  const {live,bare,pursuer}=b;
  const analytic=checkHead(cam,mesh.head,runs);
  eq(analytic,expected.projected);
  const actor=distances(cam,mesh.faces),player=distances(cam,hands);
  const solid=distances(cam,room.faces);
  const names=['head','hands 0','hands 1','arms 0','arms 1','body','legs 0','legs 1',
    'left','right','lamp','blocked','outside'];
  const parts=Object.fromEntries(names.map(s=>[s,item()]));
  const box=[n,n,-1,-1],both=[n,n,-1,-1];
  let inkN=0,light=0,shared=0,changed=0,strong=0;
  // "across" counts rows in which the prompt alters every open pixel
  // of the SAME limb (at least four pixels). No perception cutoff is
  // implied. Count bright type and any RGB difference separately.
  for(let y=0;y<n;y++){
    const spans={};
    for(let x=0;x<n;x++){
      const j=y*n+x,i=3*((2*y+e)*n+x);
      const raw=actor.names[actor.owner[j]],glove=player.names[player.owner[j]];
      const inFront=glove&&player.depth[j]>Math.max(actor.depth[j],solid.depth[j]);
      const key=inFront?glove:!raw?'outside':solid.depth[j]>actor.depth[j]?'blocked':raw;
      const q=parts[key],printed=diff(live,bare,i),seen=diff(live,pursuer,i);
      const white=printed&&Math.min(live[i],live[i+1],live[i+2])>=128;
      const bold=Math.abs(live[i]+live[i+1]+live[i+2]-pursuer[i]-pursuer[i+1]-pursuer[i+2])>9;
      const covered=printed&&Math.abs(luma(bare,i)-luma(live,i))>12;
      q.pixels++;q.ink+=+printed;q.bright+=+white;q.covered+=+covered;
      q.changed+=+seen;q.shared+=+(seen&&printed);q.strong+=+bold;
      inkN+=+printed;light+=+white;shared+=+(seen&&printed);changed+=+seen;strong+=+bold;
      if(printed)grow(box,x,y);
      if(printed&&seen)grow(both,x,y);
      if(key!=='outside'){
        grow(q.bounds,x,y);
        const row=spans[key]??=[0,0];row[0]++;row[1]+=+printed;
      }
      if(plot)plot(j,key,printed,seen,white,covered);
    }
    for(const [key,[all,marked]] of Object.entries(spans)){
      const part=parts[key];part.rows+=+(marked>0);part.across+=+(all>=4&&all===marked);
    }
  }
  eq([inkN,light,shared],Object.values(ink(b,e,n)));
  eq([changed,strong],[expected.changed,expected.strong]);
  eq(Object.values(parts).reduce((s,q)=>s+q.pixels,0),n*n);
  for(const [key,q] of Object.entries(parts))if(!q.pixels||key==='outside')q.bounds=null;
  return {analytic,changed,strong,ink:inkN,light,shared,box,both:shared?both:null,parts};
}
export async function prepare(visit,samples=marks){
  const {frames,...sim}=await walking(samples),room=await fixed({recording:false}),pool=await gloves();
  const positions=new Map();
  for(const s of views(visit))eq(s.s.actor,0);
  for(const r of visit.v.log.filter(v=>samples.includes(v.game.steps))){
    const mesh=frames.get(r.game.steps);
    eq([r.phase,r.game.phase,r.figures[0].at,r.figures[0].shown,r.tablet],
      ['night','free',mesh.at,true,false]);
    const hands=Object.values(handsAt(r,pool)).flat().map(({t:{a,b,c},name})=>({tri:[a,b,c],name}));
    positions.set(r.game.steps,{mesh,hands});
  }
  eq([...positions.keys()],samples);
  return {positions,sim,room};
}
export function inspect(visit,{positions,room,sim},paint=null){
  const records=views(visit).map(({s,b,r})=>{
    const {mesh,hands}=positions.get(s.step);
    eq(s.draw.eyes.length,2);eq(r.game.steps,s.step);
    assert(b.live.equals(b.held)&&b.live.equals(b.again)&&b.bare&&b.pursuer);
    const metric=score(b.live,b.pursuer,b.again,n,s.head);
    const eyes=s.draw.eyes.map((cam,e)=>classify(cam,e,mesh,s.head[e],room,hands,b,metric[e],paint?.(s.step,e)));
    return {step:s.step,pose:mesh.bones,grip:r.grasp.grip,head:r.head,board:s.draw.board,
      held:r.edge?.held,pull:r.edge?.d,frame:sha(b.live),bare:sha(b.bare),without:sha(b.pursuer),eyes};
  });
  return {sim,room:room.stamp,visit:visit.visit,records};
}
export function report(measured){
  console.log('Walking',JSON.stringify(measured.sim));
  for(const {step,eyes} of measured.records)for(const [e,q] of eyes.entries()){
    console.log('Eye',step,e,'ink',q.ink,'box',q.box.join(','),'shared',q.shared,'at',q.both?.join(',')??'-');
    for(const [name,p] of Object.entries(q.parts)){
      if(!p.pixels||name==='outside'&&!p.shared)continue;
      console.log(name,p.pixels,p.changed,p.strong,p.ink,p.shared,p.bright,p.covered,p.rows,p.across,p.bounds?.join(',')??'-');
    }
  }
  console.log('Attribution',hash(measured));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  assert(process.argv.length<=3);sharp.concurrency(1);sharp.cache(false);
  const {trial}=await pair(process.argv[2]??folder);
  eq(hash(trial.store),control);
  const visit=trial.result.beam,prepared=await prepare(visit);
  const measured=inspect(visit,prepared);
  eq(measured.records.slice(0,2).map(a=>a.eyes.map(e=>e.shared)),[[6,11],[168,182]]);
  report(measured);
}
