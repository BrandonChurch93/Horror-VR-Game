// R494. Check the geometry of the photographed views, not just the centre
// of a view. These calculations are specific to the square 90 degree IWER
// eyes. They are not an error bound for a physical Quest display.
import assert from 'node:assert/strict';
import {Quaternion,Euler,Vector3} from 'three';
import {images,at,view} from './van-right-read.mjs';
import {search} from './van-right-route.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepEqual,rad=q=>q*Math.PI/180;
const bounds=xs=>[Math.min(...xs),Math.max(...xs)];
const half=[-.5,.5];
// Independently put the prompt board in each native eye. Compare against
// the game's rounded in-picture bounds; do not round to decide containment.
export function corners(r,e){
  const h=r.head,p=r.board;
  assert(Number.isInteger(e)&&(e===0||e===1)&&p.wide>0&&p.high>0&&h.eyesApart>0);
  const rotation=new Quaternion().setFromEuler(new Euler(rad(h.pitch),rad(h.yaw),rad(h.roll),'YXZ'));
  const origin=new Vector3(half[e]*h.eyesApart,0,0).applyQuaternion(rotation).add(h);
  const inv=rotation.clone().invert();
  const pts=half.flatMap(i=>half.map(j=>{
    const a=new Vector3(p.wide*i*Math.cos(p.yaw),p.high*j,-p.wide*i*Math.sin(p.yaw));
    const q=a.add(p).sub(origin).applyQuaternion(inv);
    assert(q.z<0,'behind lens');
    return [(1-q.x/q.z)/2,(1+q.y/q.z)/2];
  }));
  const across=bounds(pts.map(a=>a[0])),down=bounds(pts.map(a=>a[1]));
  const within=Math.min(across[0],down[0],1-across[1],1-down[1]);
  const seen=r.inside[e];
  eq([seen.ahead,seen.whole],[true,within>=0]);
  const err=Math.max(...[...across,...down].map((q,i)=>Math.abs(q-[...seen.across,...seen.down][i])));
  assert(err<.000501,'board and lens disagree at '+r.game.steps+' by '+err);
  return {across,down,within,err};
}
export function prompts(item){
  const {v,route}=item;
  const rows=[];
  for(const [i,r] of v.log.entries()){
    if(!r.hide.on&&!['reach','take','let go'].includes(route.timeline[i].label))continue;
    assert(r.board.fits&&r.inside.length===2);
    const eyes=[0,1].map(e=>corners(r,e));
    rows.push({i,step:r.game.steps,where:r.board.wall??'outside',eyes,
      whole:eyes.every(p=>p.within>=0),image:v.shots.some(s=>s.index===i)});
  }
  const clipped=rows.filter(r=>!r.whole),reach=rows.filter(r=>r.where==='outside');
  eq(reach.length,14);eq(reach.filter(r=>!r.image).map(r=>r.step),[3462]);
  assert(reach.filter(r=>!r.whole).every(r=>r.image));
  return {total:rows.length,over:clipped.length,projection:hash(rows),
    maxRoundingDifference:Math.max(...rows.flatMap(r=>r.eyes.map(e=>e.err))),
    outside:clipped.map(({step,where,image,eyes})=>({step,where,image,
      margins:eyes.map(p=>p.within),left:eyes.map(p=>p.across[0])}))};
}
// The fixed wall is z = van.z + room. Looking level down world +Z,
// eye-right is -X, and forward along the van is world +X. Test both
// pictures (with the Listener, without him) instead of subtracting their
// differences. A pixel footprint touching the edge is not wholly outside.
export function pane(r,e,A,B,n){
  eq([r.hide.look,r.board.wall,n,e===0||e===1],[-90,'right',320,true]);
  const {head:h,hide:sh}=r,s=sh.side;
  assert(Math.abs(Math.abs(h.yaw)-180)<1e-4&&Math.abs(h.pitch)<1e-4&&Math.abs(h.roll)<1e-4);
  eq([A.length,B.length],[6*n*n,6*n*n]);eq(s.wall,'right');
  const [x,y,z]=sh.place,d=z+sh.room-h.z;
  assert(d>0&&h.eyesApart>0);
  const ax=h.x-x-half[e]*h.eyesApart,ay=h.y-y;
  const lo=s.fwd[0]-s.soft.back,hi=s.fwd[1]+s.soft.front;
  const under=s.y[0]-s.soft.under,over=s.y[1]+s.soft.over;
  assert(lo<hi&&under<over);
  const footprint=d/n;
  const stat={different:0,centresOut:0,footprintsOut:0,underBoard:0,strip:0};
  for(let j=0;j<n;j++){
    const v=ay+d*(1-2*(j+.5)/n);
    for(let i=0;i<n;i++){
      const k=3*((2*j+e)*n+i);
      if(A[k]===B[k]&&A[k+1]===B[k+1]&&A[k+2]===B[k+2])continue;
      const f=ax-d*(2*(i+.5)/n-1);
      const outside=Math.max(lo-f,f-hi,under-v,v-over);
      stat.different++;
      if(outside>0)stat.centresOut++;
      if(outside>footprint)stat.footprintsOut++;
      if(v<=r.board.y-y+r.board.high/2)stat.underBoard++;
      if(f>=s.fwd[0]&&f<=s.fwd[1]&&v>=s.y[0]&&v<=s.y[1])stat.strip++;
    }
  }
  return stat;
}

export async function aperture(a,b){
  const rows=[];
  for(const k of search){
    const r=at(b,k);
    const old=await images(a,k),trial=await images(b,k);
    eq([view(a,k).rgb,view(b,k).rgb],[a,b].map(u=>u.v.shots.find(t=>t.step===k).frames[0].image.rgb));
    for(const e of [0,1])for(const i of [0,1]){
      const q=pane(r,e,old[i],trial[i],b.v.eye);
      rows.push({k,e,shown:i===0,...q});
    }
  }
  const total=field=>rows.reduce((c,r)=>c+r[field],0);
  return {count:rows.length,comparison:hash(rows),different:total('different'),core:total('strip'),
    centresOut:total('centresOut'),footprintsOut:total('footprintsOut'),underBoard:total('underBoard'),
    range:bounds(rows.map(r=>r.different)),where:rows.filter(r=>r.footprintsOut||r.underBoard)};
}
