// R649. The live image is always first. Test one eye at a time on
// identically timed redrafts. A projection by itself proves no visibility.
import assert from 'node:assert/strict';
import {Matrix4,Vector3,Box3,Frustum} from 'three';
import {compareEye} from './stall-xr-pixels.mjs';
import {readInk,crop} from './valve-glance-pixels.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,matrix=a=>new Matrix4().fromArray(a);
const diff=(a,b,k)=>a[k]!==b[k]||a[k+1]!==b[k+1]||a[k+2]!==b[k+2];
// Six separating planes in each part's local space. A bounding box
// can over-report possible overlap, never certify a visible surface.
function possible(lens,parts){
  const clip=matrix(lens.proj).multiply(matrix(lens.view).invert());
  const reach=[];
  for(const [j,{world,bounds,shown}] of parts.entries()){
    eq(world.length,16);assert(world.every(Number.isFinite));
    assert([1,3].includes(bounds.length)&&bounds.every(x=>Number.isFinite(x)&&x>0));
    if(!shown)continue;
    const h=bounds.length===1?new Vector3().setScalar(bounds[0]):new Vector3(...bounds).multiplyScalar(.5);
    const f=new Frustum().setFromProjectionMatrix(clip.clone().multiply(matrix(world)));
    if(f.intersectsBox(new Box3(h.clone().negate(),h)))reach.push(j);
  }
  return reach;
}
function subject(a,b,n,e,rays){
  const {changed,strong,projected,inside,headStrong,peakSum,box}=compareEye(a,b,n,e,rays);
  return {changed,strong,projected,inside,headStrong,peakSum,box};
}
// Use the two states of the same enemy, each with and without words.
// Count actual coincident pixels, not intersections of bounding boxes.
function over(b,n,e,rays){
  const under={ink:0,both:0,head:0,lost:0,lostHead:0,gained:0,altered:0};
  const mask=new Uint8Array(n*n);
  for(const [a,l] of rays)mask.fill(1,a,a+l);
  for(let y=0;y<n;y++){
    let k=(2*y+e)*3*n;
    for(let x=0;x<n;x++,k+=3){
      const a=diff(b.bare,b.bareEnemy,k),c=diff(b.held,b.enemy,k),h=mask[y*n+x];
      const ink=diff(b.bare,b.held,k),change=ink||diff(b.bareEnemy,b.enemy,k);
      if(ink)under.ink++;
      if(a&&change){under.both++;under.head+=h;}
      if(a&&!c){under.lost++;under.lostHead+=h;}
      if(!a&&c)under.gained++;
      if(a&&c&&change)under.altered++;
    }
  }
  eq(under.lost+under.altered,under.both);
  return under;
}
const classify=({seen,plain,open,parts,words},shown)=>{
  if(!shown)return 'not drawn';
  if(!parts.length&&!plain.projected&&!plain.changed)return 'outside';
  if(!seen.changed&&plain.changed)return 'covered by prompt';
  if(!plain.changed&&open?.changed)return 'behind scenery';
  if(!seen.changed)return 'no signal';
  if(words?.lost)return 'partly covered';
  if(words?.altered)return 'overlap';
  return 'signal';
};
export async function measure(p,s,q,b){
  const n=p.eye,ink=await readInk(s),d=s.draw;
  eq([n,d.drawn,!!b.bare,!!b.open,!!s.shown],[640,false,!!ink,!!b.openEnemy,q.figures[2].shown]);
  eq(d.prompt.join(' '),q.lines.join(' '));
  const both=b.live.equals(b.held);
  const eyes=d.eyes.map((lens,e)=>{
    const rays=s.head[e],parts=possible(lens,s.rig);
    const seen=subject(b.held,b.enemy,n,e,rays);
    const plain=ink?subject(b.bare,b.bareEnemy,n,e,rays):seen;
    const words=ink?over(b,n,e,rays):null;
    const open=b.open?subject(b.open,b.openEnemy,n,e,rays):null;
    if(words)eq(plain.changed-words.lost+words.gained,seen.changed);
    assert(plain.changed===0||parts.length>0,'colour outside all nine bounds');
    const check={seen,plain,open,parts,words};
    return {...check,crop:crop(d,lens,n,ink),state:classify(check,s.shown)};
  });
  return {m:p.mode,k:s.step,phase:q.phase,cover:q.game.phase,body:[q.game.x,q.game.z],
    player:[q.head.x,q.head.y,q.head.z],yaw:-q.game.yaw,pitch:q.game.pitch,torch:q.game.torch,
    t:q.t,hand:q.hand,until:q.message[2],said:q.said,lines:q.lines,lunge:q.catch?.steps??null,
    mode:q.actors[2].mode,shown:s.shown,at:q.figures[2].at,actor:hash(s.rig),lens:hash(d.eyes),
    live:s.frames[0].rgb,ink:ink?.seal??null,both,eyes};
}
export function report(views){
  const list=m=>views.filter(v=>v.m===m);
  const get=(m,k)=>{const xs=list(m).filter(x=>x.k===k);eq(xs.length,1,m+' '+k);return xs[0];};
  const states={},clips=[],overlap=[],geometry=[],drift=[],pairs=[];
  for(const v of views){
    const {m,k,eyes}=v;
    if(!v.both)drift.push([m,k]);
    for(const [j,e] of eyes.entries()){
      states[e.state]=(states[e.state]??0)+1;
      if(e.crop?.out)clips.push([m,k,j,e.crop.out,e.crop.all]);
      if(e.words?.both)overlap.push([m,k,j,e.words.both,e.words.lost,e.words.head,e.words.lostHead]);
      if(e.open)geometry.push([m,k,j,e.seen.changed,e.plain.changed,e.open.changed]);
    }
    console.log('View',m,k,eyes.map(e=>[e.state,e.seen.changed,e.seen.strong,e.seen.inside,
      e.seen.projected,e.words?.lost??0,e.crop?.out??0].join('/')).join('  '),v.lines.join(' | '));
  }
  // Isolate the warning on the active chase. After the glove returns,
  // match real lens matrices, all nine actor transforms and bare RGB
  // contribution counts. Neither the rules nor the torch is adjusted.
  for(const a of list('look').filter(x=>x.k>=2666)){
    const b=get('warn',a.k);
    eq([a.actor,a.lens,a.body,a.t,a.hand,a.torch],[b.actor,b.lens,b.body,b.t,b.hand,b.torch],'same look '+a.k);
    eq(a.eyes.map(e=>e.plain),b.eyes.map(e=>e.plain),'same uncovered Listener '+a.k);
    pairs.push([a.k,a.live===b.live,a.lines,b.lines]);
  }
  console.log('Coverage',JSON.stringify({states,clips,overlap,geometry,drift,pairs}));
  return {states,clips,overlap,geometry,drift,pairs};
}
