// R495. Read each held pose, not a curve between poses. Check the printed
// board in the XR cameras independently of the game's rounded bounds.
import assert from 'node:assert/strict';
import {Vector3,Euler,Quaternion} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {images,at} from './van-right-read.mjs';
import {corners} from './van-right-field.mjs';
import {steps} from './van-entry-live.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepEqual,rad=d=>d*Math.PI/180,n=320,W=XR.words.prompt;
const norm=x=>Math.atan2(Math.sin(x),Math.cos(x));
const span=xs=>[Math.min(...xs),Math.max(...xs)];
const near=(x,y)=>assert(Number.isFinite(x)&&Math.abs(x-y)<1e-8,x+' vs '+y);
const centre=b=>[b.x,b.y,b.z];
const length=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
export function camera(h,eye){
  assert([0,1].includes(eye));
  const q=new Quaternion().setFromEuler(new Euler(rad(h.pitch),rad(h.yaw),rad(h.roll),'YXZ'));
  const origin=new Vector3((eye-.5)*h.eyesApart,0,0).applyQuaternion(q).add(h),inv=q.invert();
  return point=>{
    const a=new Vector3(...point).sub(origin).applyQuaternion(inv);
    return a.z<0?[(1-a.x/a.z)*n/2,(1+a.y/a.z)*n/2]:null;
  };
}
// Verify every reset independently against the recorded body used to
// place the board. Measure both the movement in the world and its shift
// *at the new pose*, so head motion is not counted as a board jump.
export function boardLog(v,limit){
  eq([W.width,W.height,W.far,W.up,W.turnAway,W.walkAway],[.9,.225,1.2,-.38,35,.4]);
  assert([W.turnAway,12].includes(limit));
  const resets=[],outside=[],groups=new Map();
  let prev,anchor;
  for(const r of v.log){
    const b=r.board,k=r.game.steps;
    if(!b||r.hide.on){prev=anchor=null;continue;}
    eq([b.wall,b.wide,b.high,b.fits,r.inside.length],[null,W.width,W.height,true,2]);
    const {body:{hx:x,hz:z,eye:y,look}}=r.fit,yaw=rad(look);
    const d=anchor?Math.hypot(x-anchor.x,z-anchor.z):0;
    const turned=anchor?Math.abs(norm(yaw-anchor.yaw)):0;
    const reset=!prev||d>W.walkAway||turned>rad(limit);
    eq(reset,!prev||length(centre(b),centre(prev))>1e-8,'placement '+k);
    if(reset){
      const pixels=[0,1].map(e=>{
        if(!prev)return null;
        const project=camera(r.head,e),before=project(centre(prev)),after=project(centre(b));
        return before&&after?length(before,after):null;
      });
      resets.push({step:k,why:!prev?'new':d>W.walkAway?'walk':'turn',metres:d,
        degrees:turned*180/Math.PI,shift:prev?length(centre(prev),centre(b)):null,pixels});
      anchor={x,y,z,yaw};
    }
    near(b.x,anchor.x-W.far*Math.sin(anchor.yaw));near(b.z,anchor.z-W.far*Math.cos(anchor.yaw));
    near(b.y,Math.max(.3,anchor.y+W.up));near(b.yaw,anchor.yaw);
    const margins=[0,1].map(e=>n*corners(r,e).within);
    const record={k,caption:r.prompt,reset,margins,whole:margins.every(x=>x>=0),board:b};
    outside.push(record);prev=b;
    if(!groups.has(r.prompt))groups.set(r.prompt,[]);
    groups.get(r.prompt).push(record);
  }
  const words=[...groups].map(([caption,rows])=>({caption,n:rows.length,
    first:rows[0].k,last:rows.at(-1).k,moves:rows.filter(r=>r.reset).map(r=>r.k),
    over:rows.filter(r=>!r.whole).map(r=>r.k),hash:hash(rows)}));
  return {limit,all:outside.length,words,resets,outside};
}
export function placements(v,limit){
  const {outside,words,resets}=boardLog(v,limit);
  const entry=outside.filter(o=>steps.includes(o.k));
  eq(entry.map(o=>o.k),steps.slice(1));
  const moves=resets.filter(x=>x.step>3423&&x.step<=3462);
  return {limit,all:outside.length,words,resets,entry:{poses:entry.length,
    clipped:entry.filter(r=>!r.whole).map(r=>r.k),both:entry.filter(r=>r.margins.every(x=>x<0)).map(r=>r.k),
    least:[0,1].map(e=>Math.min(...entry.map(r=>r.margins[e]))),
    turns:moves.map(x=>x.step),jump:span(moves.flatMap(x=>x.pixels)),
    metres:span(moves.map(x=>x.shift)),digest:hash(entry)}};
}
// Use exactly the bright-stroke floor of the original edge reader. The
// check is NOT OCR. A board crossing, a lit edge, and visibly missing
// letters are three separate things. The hand centre is not its outline.
export function ink(r,b,e){
  eq(b.length,6*n*n);
  const q=corners(r,e),project=camera(r.head,e);
  const eye=p=>p&&p.every(x=>x>=0&&x<n)?p:null;
  const hand=eye(project(r.hand)),grip=eye(project(r.edge.handle));
  const gap=[Infinity,Infinity];let x0=n,y0=n,x1=-1,y1=-1,hits=0,left=0,other=0;
  for(let y=Math.max(0,Math.floor(q.down[0]*n));y<=Math.min(n-1,Math.ceil(q.down[1]*n));y++){
    for(let x=Math.max(0,Math.floor(q.across[0]*n));x<Math.min(n,Math.ceil(q.across[1]*n));x++){
      const i=3*((2*y+e)*n+x);
      if(Math.min(b[i],b[i+1],b[i+2])<109)continue;
      x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);hits++;
      if(!x)left++;if(!y||x===n-1||y===n-1)other++;
      for(const [j,p] of [hand,grip].entries())if(p)gap[j]=Math.min(gap[j],length(p,[x+.5,y+.5]));
    }
  }
  return {whole:q.within>=0,margin:q.within*n,hits,left,other,
    box:hits?[x0,y0,x1,y1]:null,hand,grip,gap:gap.map(x=>Number.isFinite(x)?x:null)};
}
export async function approach(item){
  const {v}=item;eq(v.eye,n);
  const rows=[];
  for(const k of steps){
    const r=at(item,k),s=v.shots.find(s=>s.step===k);
    if(k===3399){eq([r.board,r.prompt],[null,null]);continue;}
    eq([r.game.phase,r.game.focus,r.hide.on,r.edgeShown,r.gloves,r.fit.leftShown,r.fit.rightShown],
      ['free',{kind:'hide',i:1},false,true,'gloves',true,true]);
    eq([r.edge.mode,r.edge.code,r.edge.upright,r.edge.handle,r.board.small],
      ['in','H2',false,[3.8,.5,6],.92]);
    if(!s)continue;
    const [normal,absent]=await images(item,k),eyes=[0,1].map(e=>ink(r,normal,e));
    const p=item.photos.find(p=>p.step===k);
    const listener=p.eyes.map(e=>e.changed);
    eq(normal.equals(absent),listener.every(x=>!x));
    rows.push({step:k,eyes,near:r.near,pressed:r.controls.left.buttons[1],listener});
  }
  eq(rows.map(r=>r.step),[3421,...steps.slice(6,-1)]);
  const minGap=(rows,j)=>[0,1].map(e=>{
    const d=rows.flatMap(r=>r.eyes[e].gap[j]===null?[]:[[r.step,r.eyes[e].gap[j]]]);
    return d.sort((a,b)=>a[1]-b[1])[0]??null;
  });
  return {photos:rows.length,edge:[0,1].map(e=>rows.filter(r=>r.eyes[e].left).map(r=>r.step)),
    both:rows.filter(r=>r.eyes.every(e=>e.left)).map(r=>r.step),
    otherEdge:rows.filter(r=>r.eyes.some(e=>e.other)).map(r=>r.step),
    handCentre:minGap(rows,0),gripCentre:minGap(rows,1),
    near:rows.filter(r=>r.near).map(r=>r.step),rows};
}
