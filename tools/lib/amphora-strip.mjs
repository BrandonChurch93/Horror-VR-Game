// R511. Reconstruct the tablet from the actual grip and measure the
// saved frame, not the text reported by the game. No OCR or headset claim.
// node tools/lib/amphora-strip.mjs RECORDING
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {rules,hash} from './listener-walk.mjs';
import {camera} from './amphora-sight.mjs';
import {record,pick} from './egress-read.mjs';
import {unpack} from './van-xr-pixels.mjs';

const eq=assert.deepEqual,N=320,feed=rules.stage.feed,W=.24,H=W*feed.height/feed.width;
const {gap,tall}=feed.tiles,more=Math.max(0,tall+2*gap-.016);
const vec=(...a)=>new Vector3(...a);
const slab=[W+.02,H+.05+more],plane=[W,.03],top=.009+H/2+gap,strip=.009-H/2-.002;
const height=k=>1-Math.pow(.75,k-17055);
const lines=['2:22 AM    Camera 1 of 9: Lobby','Broken: Burst pipe (Storage)'];
const exit='Left grip on the edge, pushed open: get out';
export const lifts=[17056,17100,17160];
const channel=(x,y,e)=>3*(2*N*y+N*e+x);
export function paperState(r,k){
  eq([r.game.steps,r.game.phase,r.game.tablet,r.tablet,r.attached,r.player.hidden,r.eyes.length],
    [k,'hidden',true,true,true,'H17',2]);
  eq([r.words.clock,r.words.name,r.words.camera,r.words.cameras,r.words.lines,r.words.noPicture],
    ['2:22 AM','Lobby',1,9,lines,null]);
  eq(r.words.jobs,[{code:'J4',words:'Burst pipe (Storage)',row:2}]);
  eq([r.faults.map(a=>[a.code,a.fixedAt]),r.faults[1].brokeAt,r.prompt,r.lines],
    [[['J7',122],['J4',-1]],283.75,exit,[exit]]);
  eq([r.hide.on,r.hide.i,r.hide.look,r.hide.side,r.board.wall,r.inside.map(o=>o.whole)],
    [true,16,0,null,'front',[true,true]]);
  assert(r.eyes.every(e=>e.front&&e.worst<1));
}

// The plate is above this grip, not below the cyclopean camera.
// Prove the common (not pulled in or floor-clamped) case first.
function transform(r,k){
  const h=vec().copy(r.head),c=vec(...r.hand);c.y+=XR.tablet.up;
  const mount=new Matrix4().lookAt(h,c,vec(0,1,0)).setPosition(c);
  const view=camera(r,0),eyeToHand=c.clone().sub(h).applyQuaternion(view.quaternion.clone().invert());
  assert(c.y>r.fit.floor+slab[1]/2&&eyeToHand.z<=-XR.tablet.near);
  const point=vec(),limit=Math.tan(XR.tablet.inside*Math.PI/180);
  for(const a of [-1,1])for(const b of [-1,1]){
    point.set(a*slab[0]/2,b*slab[1]/2,0).applyMatrix4(mount).sub(h)
      .applyQuaternion(view.quaternion.clone().invert());
    assert(point.z<-.05&&Math.max(Math.abs(point.y),Math.abs(point.x)+XR.tablet.eyes/2)<-point.z*limit);
  }
  const drop=1-height(k);
  return mount.multiply(new Matrix4().makeRotationX(-.9*drop).setPosition(0,-.3*drop,0));
}

// At every eye pixel centre project the ray to the display plane and
// separately to the front shell. The four strip rows are equal in local
// texture space, not necessarily equal in the resulting picture.
export function stripEye(r,k,rgb,e){
  assert(lifts.includes(k)&&[0,1].includes(e));paperState(r,k);
  eq([rgb.length,N,feed.width,feed.height],[6*N*N,320,480,270]);
  const view=camera(r,e),m=transform(r,k),inverse=m.clone().invert();
  const world=vec(),q=vec(),at=view.position.clone().applyMatrix4(inverse);
  let worst=0;
  for(const u of [-1,1])for(const t of [-1,1]){
    q.set(u*slab[0]/2,t*slab[1]/2+more/2,-.005).applyMatrix4(m).project(view);
    worst=Math.max(worst,Math.abs(q.x),Math.abs(q.y));
  }
  const error=Math.abs(r.eyes[e].worst-worst);
  assert(error<1e-6,JSON.stringify({k,e,error,worst,measured:r.eyes[e].worst}));
  function newBand(){return {sites:0,opaque:0,soft:0,lit:0,green:0,green64:0,first:N,last:-1};}
  const bands=Array.from({length:5},newBand),tiles=Array(9).fill(0),sig=[],extra=[];
  const edge=r.hide.at[1]-r.hide.under,black=edge-r.hide.soft.under;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    world.set((2*x+1)/N-1,1-(2*y+1)/N,0).unproject(view).sub(view.position);
    q.copy(world).transformDirection(inverse);
    if(q.z>=0)continue;
    q.multiplyScalar(-at.z/q.z).add(at);
    if(Math.abs(q.x)>=W/2)continue;
    const row=q.y>=top&&q.y<top+tall?0:
      q.y<=strip&&q.y>strip-plane[1]?1+Math.floor(4*(strip-q.y)/plane[1]):-1;
    if(row<0)continue;
    const b=bands[row],i=channel(x,y,e),[R,G,B]=[rgb[i],rgb[i+1],rgb[i+2]];
    const d=(r.hide.at[2]-view.position.z)/world.z;
    assert(d>0&&Math.abs(view.position.x+d*world.x-r.hide.at[0])<Math.min(r.hide.left,r.hide.right));
    const h=view.position.y+d*world.y;
    assert(h<r.hide.at[1]+r.hide.over);
    if(h<=black)b.opaque++;else if(h<edge)b.soft++;
    b.sites++;b.first=Math.min(b.first,y);b.last=Math.max(b.last,y);
    b.lit+=Number(R+G+B>0);sig.push([x,y,R,G,B]);
    if(G>=32&&G>=Math.max(R,B)+5){
      b.green++;b.green64+=Number(G>=64);
      if(!row)tiles[Math.floor(9*(q.x/W+.5))]++;
      if(row>2)extra.push({x,y,R,G,B,textureY:128*(strip-q.y)/plane[1]});
    }
  }
  // Green here means a colour signal only. Do not classify the words
  // from an assumed framebuffer, a hit box, or from their contrast.
  assert(bands.every(b=>b.sites>0&&b.first>0&&b.last<N-1));
  return {e,worst,error,tiles,bands,extra,digest:hash(sig)};
}
export function tablet(v,pixels){
  const rows=lifts.map(k=>{
    const r=pick(v,k),rgb=pixels.get(k);
    return {k,t:r.t,up:height(k),eyes:[0,1].map(e=>stripEye(r,k,rgb,e))};
  });
  for(const [i,r] of rows.entries())for(const eye of r.eyes){
    const [buttons,clock,job,lower,bottom]=eye.bands;
    assert(buttons.green>0&&buttons.green64>0);
    if(!i){
      for(const a of [clock,job,lower,bottom]){
        eq(a.sites,a.opaque);eq(a.green,0);
      }
    }else{
      assert(eye.tiles.every(count=>count>0));
      for(const a of [clock,job]){
        eq(a.opaque+a.soft,0);assert(a.green64>0);
      }
      // One weaker site in the left eye is in the unused third band.
      // Preserve it. A nonzero count alone cannot identify a printed row.
      eq([lower.green,bottom.green,lower.green64,bottom.green64],[1-eye.e,0,0,0]);
      eq(eye.extra.length,lower.green);
    }
  }
  return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir]=process.argv.slice(2),v=record(dir).data,pixels=new Map();
  for(const k of lifts){
    const s=v.shots.find(s=>s.step===k);eq(v.log[s.index].game.steps,k);
    const [a,,b]=await unpack(s,name=>read(join(dir,name)),v.eye);
    assert(a.equals(b));pixels.set(k,a);
    console.log('Bands',k,JSON.stringify([0,1].map(e=>stripEye(pick(v,k),k,a,e))));
  }
  console.log('Paper',hash(tablet(v,pixels)));
}
