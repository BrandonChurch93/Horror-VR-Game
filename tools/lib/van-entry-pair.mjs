// R495. Compare only the two visits at the original packet cadence.
// node tools/lib/van-entry-pair.mjs GAME CONTROL TRIAL
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readPair,receipt,network} from './van-entry-read.mjs';
import {steps,mode,control} from './van-entry-live.mjs';
import {approach,placements} from './van-entry-field.mjs';
import {images,at} from './van-right-read.mjs';
import {corners} from './van-right-field.mjs';
import {behavior} from './van-right-pair.mjs';
import {packets} from './van-xr-read.mjs';
import {hash,hz,per} from './listener-walk.mjs';

const eq=assert.deepEqual,span=v=>[Math.min(...v),Math.max(...v)];
const same=(a,b,why)=>eq(hash(a),hash(b),why);
const vary=(a,b)=>hash(a)!==hash(b);
const n=320;
const stopAt=(x,y)=>[x.clock-y.log[2].clock,x.count-y.log[0].count];
// Only position, yaw and the independently checked lens projection of
// a VISIBLE OUTSIDE board can vary. Keep size, line fit and all other
// state including the full hand, hidden board and aperture records.
export function normalize(r,v){
  const {count,clock,board,inside,...rest}=r;
  const relative=stopAt(r,v);
  if(!board||r.hide.on)return {...rest,relative,board,inside};
  eq([r.phase,r.views,board.wall,inside.length],['night',2,null,2]);
  for(const e of [0,1])corners(r,e);
  const {x,y,z,yaw,...fixed}=board;
  assert([x,y,z,yaw].every(Number.isFinite));
  return {...rest,relative,board:fixed};
}
// Do not extend this exception to the lateral test, a different title,
// or any of the input, camera or simulation fields in the first packet.
// The strict comparator is still available and must fail for this pair.
function titleOnly(a,b,x,y){
  eq([a.record,b.record,b.observations],[control,
    'c4b6555473442eb804c7ea37a0e31fc32c08a8d6e7c992804b232f3f11eac92a',
    '7be85dfc28d803be53f1cf465f647f75ca37c8cf633ef57499e90dd9c6b28ba4']);
  eq([hash(x),hash(y)],['a3e222e1b0462643eed7975f7b4c4ef9b5254a712b06e13c9498d28982fe7017',
    '39b0998edf1f76affcfdef98372efd5bb8c1092f3d6dc9a7fcb4e662325da080']);
  const split=({gloves,fit,...common})=>{
    const {lowest:{left,...height},curls:{right,...curl},...rest}=fit;
    return {drawing:{gloves,left,right},state:{...common,fit:{...rest,lowest:height,curls:curl}}};
  };
  const first=split(x),second=split(y);
  eq(first.state,second.state,'additional difference on title');
  eq(first.drawing,{gloves:'gloves',left:.9409421274069661,right:[.5,.65]});
  eq(second.drawing,{gloves:'blocks',left:.9416421242058277,right:[.45,1]});
  for(const {v} of [a,b]){
    eq(v.log.slice(0,3).map(r=>[r.i,r.phase,r.game.steps,r.t,r.fit.floor]),
      [[0,'title',0,undefined,null],[1,'title',0,undefined,null],[2,'night',0,0,null]]);
    eq(split(v.log[1]).drawing,first.drawing);
    assert(v.log.slice(1).every(r=>r.gloves==='gloves'));
    eq(v.shots[0].index,165);
  }
  return {packet:0,fullMatch:false,current:first.drawing,trial:second.drawing,
    firstMatched:1,nightFrom:2,firstPhoto:165};
}
export function motion(a,b,{strictTitle=false}={}){
  eq([a.record,a.mode,b.v.control,b.mode,b.v.mode],[control,'right-new',control,mode,mode]);
  const v=a.v,w=b.v;
  eq([v.log.length,v.beats.length,v.shots.length,v.eye,hz,per],[344,306,82,n,60,15]);
  eq(network(v,w),b.network);
  eq(a.route.payload,b.route.payload);eq(a.route.timeline,b.route.timeline);
  for(const r of [a,b]){
    eq(packets(r.v,r.route),r.timing);eq(r.v.stop,null);eq(r.v.interruption,null);
    eq(r.v.log.map(x=>x.controls),r.route.payload.rows);
    eq(r.v.shots.map(s=>s.step),r.route.payload.marks);
  }
  for(const k of ['version','card','iwer','query','eye','before','first','final','device','tape','commands'])
    eq(v[k],w[k],k);
  same(v.beats,w.beats,'rules, events, creature or audio cues');
  const input=hash(v.log.map(r=>r.controls));eq(input,v.commands);
  const changes=[],checks=[],pictures=[],hands=[];
  let title=null;
  for(const [i,r] of v.log.entries()){
    const s=w.log[i],k=r.game.steps,A=normalize(r,v),B=normalize(s,w);
    if(i===0&&!strictTitle&&vary(A,B))title=titleOnly(a,b,A,B);
    else eq(A,B,'non-prompt differences at packet '+i);
    checks.push(i===0?[hash(A),hash(B)]:hash(A));
    if(i>0)hands.push(hash([r.hand,r.raw,r.held,r.fit,r.gloves,r.near,r.pulses,r.last,r.edge]));
    if(vary([r.board,r.inside],[s.board,s.inside])){
      assert(r.board&&!r.hide.on&&steps.includes(k),'unexpected outside change at '+k);
      changes.push(k);
    }
  }
  for(const [i,s] of v.shots.entries()){
    const t=w.shots[i],k=s.step;
    const A=key(v,s),B=key(w,t);eq(A,B,'different head, view or frame '+k);
    eq(A.frames.map(f=>f.mask),[false,true,false]);
    for(const shot of [s,t])eq(shot.frames[0].image.rgb,shot.frames[2].image.rgb);
    const id=q=>q.frames.map(f=>f.image.rgb),changed=vary(id(s),id(t));
    if(!changes.includes(k))eq(id(s),id(t),'unrelated pixels changed at '+k);
    pictures.push({step:k,moved:changes.includes(k),changed,pose:hash(A)});
  }
  return {clocks:[a,b].map(u=>[u.timing.offset,u.v.log[0].count]),
    title,packets:v.log.length,dispatch:hash(checks),handsFromSecond:hash(hands),input,
    rules:v.beats.length,events:hash(v.beats),changes,frames:hash(pictures),
    shots:pictures.length,restored:2*pictures.length,changed:pictures.filter(q=>q.changed).map(q=>q.step)};
}
export function key(v,s){
  const {clock,frames,...common}=s;
  return {...common,k:clock-v.log[2].clock,frames:frames.map(({image,gl,frame,...r})=>
    ({...r,ordinal:frame-v.log[0].count,eyes:gl.map(({mean,lit,hash,...eye})=>eye)}))};
}
// Compare every channel outside both projected rectangles. Conservatively
// count a pixel footprint touching either rectangle as belonging to it.
// The rectangle is NOT the letter shape or the glove silhouette.
export function footprint(A,B,u,v,e){
  eq([A.length,B.length],[6*n*n,6*n*n]);
  const boxes=[u,v].map(r=>corners(r,e));
  const meets=(x,y)=>boxes.some(({across:[l,r],down:[t,b]})=>
    x+1>=l*n&&x<=r*n&&y+1>=t*n&&y<=b*n);
  let changed=0,outside=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x);
    if(A[i]===B[i]&&A[i+1]===B[i+1]&&A[i+2]===B[i+2])continue;
    changed++;if(!meets(x,y))outside++;
  }
  assert(changed>0);eq(outside,0,'pixels beyond the boards at '+u.game.steps+' eye '+e);
  return {changed,outside};
}
async function comparePixels(a,b,record){
  const rows=[];
  for(const k of record.changed){
    const u=at(a,k),v=at(b,k);
    const left=await images(a,k),right=await images(b,k);
    for(const frame of [0,1])for(const e of [0,1]){
      const {changed,outside}=footprint(left[frame],right[frame],u,v,e);
      rows.push({step:k,omitted:frame===1,eye:e,changed,outside});
    }
  }
  return {rows,total:rows.reduce((n,r)=>n+r.changed,0),outside:rows.reduce((n,r)=>n+r.outside,0)};
}
function inside(item){
  const {mode,reach,boards,...other}=behavior(item);
  const log=item.v.log.filter(r=>r.hide.on);
  const side=log.filter(r=>r.board.wall==='right');
  const gaps=side.map(({board:b,hide:h})=>h.place[1]+h.side.y[0]-h.side.soft.under-b.y-b.high/2);
  eq([log.length,side.length,boards.notWhole],[88,77,[]]);
  assert(gaps.every(g=>Number.isFinite(g)&&Math.abs(g-.01)<1e-8));
  if(boards.margin)eq(boards.margin,span(gaps));
  eq([reach.firstClose,reach.atGrip.step,reach.atGrip.close],[at(item,reach.firstClose).game.steps,3460,true]);
  return {...other,boards:{...boards,margin:span(gaps)},firstNear:reach.firstClose};
}
export async function measure(a,b){
  const matched=motion(a,b);
  const anchors=[placements(a.v,35),placements(b.v,12)];
  eq(anchors.map(x=>x.all),[93,93]);
  for(const p of anchors)eq(p.words.length,5);
  eq(anchors[0].words.slice(0,4),anchors[1].words.slice(0,4),'other instructions on this route');
  const readings=[await approach(a),await approach(b)];
  const covers=[a,b].map(inside);eq(covers[0],covers[1],'different hiding, chase or exit');
  const poses=readings.map(r=>r.rows.map(q=>[q.step,q.near,q.pressed,q.listener,q.eyes.map(e=>[e.hand,e.grip])]));
  eq(poses[0],poses[1],'hand or Listener changed during entry');
  const compared=await comparePixels(a,b,matched);
  const {snapshots,...cover}=covers[0];
  return {visits:[a,b].map(receipt),matched,compared,anchors,readings,
    cover:{...cover,searchHash:hash(snapshots)}};
}
export async function pair(...args){
  eq(args.length,3);
  const {a,b}=await readPair(...args),result=await measure(a,b);
  return {a,b,result};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  console.log(JSON.stringify((await pair(...process.argv.slice(2))).result));
}
