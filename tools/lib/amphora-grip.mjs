// R511. Pair the three actual views at the same head pose. Pixel
// centres in a projected box are not necessarily visible bar pixels.
// The prompt is composited AFTER the bar (orders 1000 and 998).
// node tools/lib/amphora-grip.mjs SHORT PUSH OPEN
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Vector3,Ray,Box3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hash,sha} from './listener-walk.mjs';
import {camera} from './amphora-sight.mjs';
import {record,pick} from './egress-read.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {variants} from './amphora-after.mjs';

const eq=assert.deepEqual,N=320,bar=XR.way.bar;
const palette={amber:0xe6a23c,grey:0x8a8f96,green:0x58c070};
const text='Left grip on the edge, pushed open: get out';
export const marks=[17232,17233,17239,17244,17245,17246,17250];
const index=(x,y,e)=>3*(2*N*y+N*e+x);
function handle(r){
  const t=r.cur;
  eq([r.game.phase,r.player.hidden,r.hide.i,r.hide.on,r.game.tablet,r.tablet,r.prompt,r.lines,r.veil.cut],
    ['hidden','H17',16,true,false,false,text,[text],0]);
  eq(r.edge,t);
  eq([t.mode,t.kind,t.code,t.need,t.way,r.board.wall,r.board.fits,r.inside.map(e=>e.whole)],
     ['out','shut','H17',.15,[0,0,-1],'front',true,[true,true]]);
  eq(t.handle,t.rest.map((p,i)=>p+t.d*t.way[i]));
  return new Box3().setFromCenterAndSize(new Vector3(...t.handle),new Vector3(bar.thick,bar.long,bar.thick));
}
export function matched(vs,k){
  assert(marks.includes(k));eq(vs.length,3);
  const rs=vs.map(v=>pick(v,k)),[a,b,c]=rs;
  for(const r of rs){
    handle(r);
    for(const key of ['head','rig','board','inside','hide','lines','veil','game','t','i','clock'])
      eq(r[key],c[key],key+' @ '+k);
    eq(r.controls.left.axes,[null,null,0,0]);
  }
  eq(b.hand,c.hand);
  if(k!==17245)eq(a.hand,b.hand);
  const held=k>=17233&&k<=17245;
  eq(rs.map(r=>r.cur.held),[held,held,false]);
  eq(rs.map(r=>r.cur.spent),[false,k===17245,false]);
  eq(rs.map(r=>r.near),[true,true,k!==17245]);
  eq(c.cur.d,0);
  if(k===17245)assert(Math.abs(a.cur.d-.149)<1e-6&&b.cur.d===.15);
  return rs;
}
function colour(r){
  return r.cur.spent?'green':r.cur.held||r.near?'amber':'grey';
}
function rayAt(r,e){
  const cam=camera(r,e),ray=new Ray(cam.position.clone()),p=new Vector3();
  return (x,y,box)=>{
    ray.direction.set((2*x+1)/N-1,1-(2*y+1)/N,0).unproject(cam).sub(ray.origin).normalize();
    return ray.intersectBox(box,p)!==null;
  };
}
const inside=(a,x,y)=>x+.5>=N*a.across[0]&&x+.5<N*a.across[1]&&
  y+.5>=N*a.down[0]&&y+.5<N*a.down[1];

// Relative to the open hand, count the actual changes at warm prompt
// sites, including faint edges, with more than one brightness cut.
// The prompt is on black here. Never use this as a general OCR test.
export function readGrip(r,open,image,base,e){
  const w=handle(r),fixed=handle(open),hit=rayAt(r,e),tint=colour(r),wanted=palette[tint];
  eq([image.length,base.length],[6*N*N,6*N*N]);
  const area=r.inside[e],levels=[1,32,64,100].map(min=>({min,warm:0,changed:0,centre:0}));
  const marks=[],actual=Object.fromEntries(Object.keys(palette).map(name=>[name,0]));
  let altered=0,box=0,full=0,onBar=0,paint=0,other=0;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const i=index(x,y,e),v=image.readUIntBE(i,3),u=base.readUIntBE(i,3);
    if(v!==u)altered++;
    if(v===wanted){actual[tint]++;if(hit(x,y,w))onBar++;}
    else if(v===palette.grey)actual.grey++;
    else if(v===palette.amber)actual.amber++;
    else if(v===palette.green)actual.green++;
    if(!inside(area,x,y))continue;
    const here=hit(x,y,w);box+=Number(here);
    const [R,G,B]=[base[i],base[i+1],base[i+2]];
    if(R<G||G<B||R-B>27||!R)continue;
    assert(!hit(x,y,fixed),'reference bar over the reference ink');
    for(const s of levels)if(R>=s.min){
      s.warm++;
      if(v!==u){s.changed++;s.centre+=Number(here);}
    }
    if(v===u||R<32)continue;
    marks.push([x,y,u,v,here]);
    if(v===wanted)full++;
    if(image[i+1]>=G&&image[i]>=R&&image[i+2]>=B)paint++;else other++;
  }
  const points=marks.map(v=>v[0]),span=marks.length?[Math.min(...points),Math.max(...points)]:null;
  eq(levels[1].changed,marks.length);
  assert(actual[tint]>0&&onBar>0&&levels[3].warm>0);
  for(const k of Object.keys(palette))if(k!==tint)eq(actual[k],0);
  return {tint,exact:actual[tint],onBar,altered,box,levels,full,paint,other,span,sites:hash(marks)};
}
export function gripRows(kept){
  eq(kept.map(x=>x.mode),variants);
  const vs=kept.map(x=>x.v);
  const rows=marks.map(k=>{
    const rs=matched(vs,k),images=kept.map(q=>q.pixels.get(k));
    if(k<=17244)eq(sha(images[0]),sha(images[1]));
    if(k<=17233)for(const b of images)eq(sha(b),sha(kept[2].pixels.get(17232)));
    const tests=kept.map(({mode},i)=>{
      const r=rs[i],eyes=[0,1].map(e=>readGrip(r,rs[2],images[i],images[2],e));
      return {mode,mm:r.cur.d*1000,held:r.cur.held,spent:r.cur.spent,eyes};
    });
    return {k,tests};
  });
  return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2),all=[];eq(dirs.length,3);
  for(const [i,dir] of dirs.entries()){
    const v=record(dir).data,pixels=new Map();
    for(const k of marks){
      const s=v.shots.find(s=>s.step===k);
      const [a,,c]=await unpack(s,key=>read(join(dir,key)),N);
      assert(a.equals(c));pixels.set(k,a);
    }
    all.push({v,mode:variants[i],pixels});
  }
  const rows=gripRows(all);
  for(const r of rows)console.log('Grip',JSON.stringify(r));
  console.log('Overlap',hash(rows));
}
