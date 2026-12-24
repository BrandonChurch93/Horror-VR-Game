// R650. Match the player inputs, rules and two-eye display on both installs.
// Do not infer the location of the board from the rendered head on a run:
// the body owns the placement, and its picture can trail that body by a step.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {software,identity} from './rail-stride-run.mjs';
import {pairs} from './rail-stride-live.mjs';
import {place,warning} from './rail-return-fit.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
const near=(x,y,name)=>assert(Math.abs(x-y)<1e-5,name+' '+x+' / '+y);
const round=x=>+x.toFixed(5);
export const take=(v,k)=>{const r=v.log.filter(t=>t.game.steps===k);eq(r.length,1,v.mode+' '+k);return r[0];};
export const omit=(q,...keys)=>Object.fromEntries(Object.entries(q).filter(([k])=>!keys.includes(k)));
export const same=(a,b,name)=>eq(hash(a),hash(b),name);
const active=t=>t.game.focus?.i===20&&t.game.focus.kind==='hide'&&t.prompt===place;
export function original(w,bank,m){
  const r=join(w,bank+'-cloud'),f=m+'/visit.json.gz',file=read(join(r,f));
  const b=read(join(r,'receipt.json')),receipt=JSON.parse(b);
  eq([receipt.ok,receipt.errors,receipt.entries[f]],[true,[],[file.length,sha(file)]]);
  const v=JSON.parse(gunzipSync(file));
  const baseline=bank==='stride497'&&m.startsWith('old');
  const game=baseline?'82c96802666ec059e19caafeb5dc7e7aeef6cf25':receipt.game;
  if(baseline)eq(receipt.game,identity(w).game);
  eq([v.mode,v.summary.game,v.card],[m,game,receipt.test.name]);
  return v;
}
// Compute an independent bearing in world space. Report offsets relative to
// the previous physical placement, not the one the trial subsequently chooses.
function trace(v,trial){
  const resets=[],clipped=[],heads=[];
  let last=null,at;
  for(const r of v.log){
    const {board:b,game:g}=r,k=g.steps;
    if(!active(r)){last=null;continue;}
    eq([r.phase,g.phase,g.hidden,r.lines,r.said,r.pulses,r.tablet],
      ['night','free',-1,[place],'',0,false]);
    eq([b.wide,b.high,b.wall,b.small,b.fits],[.9,.225,null,1,true]);
    near(b.y,r.head.y-.38,'height');
    if(r.inside.some(x=>!x.whole))clipped.push(k);
    const yaw=g.yaw*rad;
    if(last!==null){
      const p=last.board;
      const travel=Math.hypot(g.x-at.x,g.z-at.z),turn=Math.abs(wrap(yaw-p.yaw));
      const worst=Math.max(...[-.45,.45].map(d=>Math.abs(wrap(
        Math.atan2(g.x-p.x-d*Math.cos(p.yaw),g.z-p.z+d*Math.sin(p.yaw))-yaw))));
      const edge=worst>22*rad+Math.atan(.45/1.2);
      const changed=hash(b)!==hash(p);
      if(Math.abs(travel-.4)>1e-7||turn>22*rad||(trial&&edge))
        eq(changed,travel>.4||turn>22*rad||trial&&edge,v.mode+' bearing '+k);
      heads.push([k,round(turn/rad),round(travel),round(worst/rad),changed]);
      if(!changed){last=r;continue;}
    }
    near(b.x,g.x-1.2*Math.sin(yaw),'placement x');near(b.z,g.z-1.2*Math.cos(yaw),'placement z');
    near(b.yaw,yaw,'placement yaw');resets.push(k);last=r;at=g;
  }
  if(trial)eq(clipped,[],v.mode+' new crop');
  return {resets,clipped,heads};
}
export function frames(s){
  const out={};
  for(const f of s.frames){
    const id=f.rgb??f.png??out[f.copy];
    assert(/^[0-9a-f]{64}$/.test(id));out[f.mode]=id;
  }
  return out;
}
export function compare(a,b){
  const m=b.mode;
  for(const k of ['commands','program','query','eye','iwer','device','version','card','first',
    'before','beats','final','cameras','interruption','errors','failed','blocked','stop']){
    assert(k in a&&k in b,k);same(a[k],b[k],m+' '+k);
  }
  if(b.assets){
    const assets=v=>v.assets.map(k=>k===v.summary.asset?'ENTRY':k).sort();
    eq(assets(a),assets(b),m+' same files');eq(a.init,b.init);
  }
  eq([a.log.length,a.shots.length],[b.log.length,b.shots.length]);
  const old=trace(a,false),now=trace(b,true),changed=[],pics=[];
  for(const [i,r] of b.log.entries()){
    const p=a.log[i],k=r.game.steps,id=m+' '+k;
    if(hash(p)===hash(r))continue;
    // The archived control alone drew the fallback hands one title packet
    // longer. Pin both complete readings, not an exemption for hand drift.
    // The next packet must match in full before the first movement.
    if(m==='control'&&i===1&&k===0&&r.phase==='title'){
      eq([p.phase,p.game.steps,p.gloves,r.gloves,a.shots[0].index,b.shots[0].index],
        ['title',0,'blocks','gloves',70,70],id+' startup');
      const stable=q=>({...omit(q,'drawn','gloves'),draws:omit(q.draws,'canvas'),fit:omit(q.fit,'lowest','curls')});
      eq(stable(p),stable(r),id+' startup input');
      eq([hash(p),hash(r)],['f635b1adabc16926ee1c6b77f71fba2396d51151f1ef478a14e7dc00b44596c6',
        '5d8b48970dfbe55f737b3ef68c91b8d5eac4faf6c2eb29b3881e4e3341729e4c'],id+' startup drawings');
      eq([a.log[2].gloves,a.log[2].game.steps],['gloves',0]);
      same(a.log[2],b.log[2],id+' startup convergence');
      continue;
    }
    same(omit(p,'board','inside'),omit(r,'board','inside'),id+' not placement');
    assert(p.board&&r.board&&hash(p.board)!==hash(r.board),id);
    same(omit(p.board,'x','z','yaw'),omit(r.board,'x','z','yaw'),id+' fixed size');
    assert(active(r)||r.prompt===warning,id+' unrelated prompt');
    // The ordinary board is reused for the short-lived refusal. In the
    // full sprint the old and new anchors are 20 cm apart at 2696.
    // The next metre of travel must bring both back to the same place.
    assert(k>=2640&&k<=2696||k>=3303&&k<3454,id+' downstream');
    eq(r.inside.map(e=>e.whole),[true,true],id+' fit');changed.push(k);
  }
  let bare=0,unchanged=0;
  for(const [i,s] of b.shots.entries()){
    const t=a.shots[i],k=s.step,id=m+' '+k;
    const x=frames(t),y=frames(s);
    same(omit(s,'draw','frames'),omit(t,'draw','frames'),id+' scene');
    same(omit(s.draw,'board'),omit(t.draw,'board'),id+' eyes');
    if(!changed.includes(k)){
      same(t.draw,s.draw,id+' placement');same(x,y,id+' exact picture');
      unchanged++;continue;
    }
    eq([x.bare,x.bareEnemy],[y.bare,y.bareEnemy],id+' uncovered scene');
    assert(x.bare&&x.bareEnemy&&x.live!==y.live,id+' text-only change');
    eq(x.held,x.live);eq(y.held,y.live);bare++;
    pics.push(k);
  }
  if(['slide','pivot'].includes(m))eq([changed,old.clipped],[[],[]],m+' isolated');
  if(m==='warn'){
    eq(old.clipped,[2640,2641,2642]);
    for(const k of [2640,2641,2642])assert(pics.includes(k));
    eq(now.resets.slice(0,2),[2634,2640]);
    eq(changed.at(-1),2696);
    for(const k of [2711,2741,2756,2760,2761])eq(take(a,k),take(b,k),'rejoined '+k);
    for(const v of [a,b]){
      eq([take(v,2641).message,take(v,2641).intent.use,take(v,2642).intent.use],
        [[warning,'shut spot',2791],true,false]);
      eq(take(v,2756).lines,[warning,'Left trigger: light on']);
      eq([v.final.phase,v.final.t,v.final.result.caughtBy],['caught',46,'listener']);
    }
  }
  return {m,old,now,changed,pics,bare,unchanged,packets:b.log.length,shots:b.shots.length};
}
export function testSoftware(w){
  const runs=[];
  for(const m of pairs){
    const a=software(w,'base',m),b=software(w,'live',m);
    assert(a.card.includes('SwiftShader'));eq(b.summary,identity(w));
    const result=compare(a,b);console.log('Software pair',JSON.stringify(result));runs.push(result);
  }
  console.log('Software seal',hash(runs));return runs;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  testSoftware(process.argv[2]);
