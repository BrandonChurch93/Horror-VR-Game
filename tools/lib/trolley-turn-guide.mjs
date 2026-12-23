// R604. Keep the instruction, physical hand target and aperture separate.
// Check the board on every hidden display from both eye centres. The
// 320-square ray grid is a geometry test, not recognition or a pixel ID.
// node tools/lib/trolley-turn-guide.mjs PASS_DIR TURN_DIR [OPENING_DIR]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Ray,Box3,Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {map,rules,hash} from './listener-walk.mjs';
import {board,lens,field,world,size} from './xr-cover-field.mjs';
import {load} from './trolley-pass-live.mjs';
import {marks,saved} from './trolley-turn-live.mjs';
import {angle} from './trolley-look.mjs';
import {exitWords} from './trolley-turn-check.mjs';
import {unpack} from './van-xr-pixels.mjs';
const eq=assert.deepStrictEqual,d=Math.PI/180,round=x=>+x.toFixed(7);
const near=(x,y,eps,k)=>assert(Math.abs(x-y)<eps,k+' expected '+y+', got '+x);
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
function trolley(){
  const m=map.hides.find(q=>q.code==='H9'),{fov,crouch:eye}=rules.hand;
  const {far:f,soft,handFloor}=XR.hide,{inside:I,bar:{long,thick}}=XR.way;
  const [a,b,c,e]=rules.stage.hide.band.map(x=>f*Math.tan(fov*d/2)*(50-x)/50);
  const halfWidth=f*Math.tan(fov*d/2)*16/9,side=Math.max(XR.hide.room,halfWidth+soft);
  const yaw=Math.atan2(m.x-m.look[0],m.y-m.look[1])/d;
  const centre=[-I.aside,Math.max(handFloor+I.least-eye,-I.under),I.far];
  const grip=centre.map((v,j)=>{const r=(j?thick:long)/2;return [v-r,v+r];});
  eq([m.kind,m.posture,XR.hands.light,XR.words.inSpot.clear.H9],['under','crouch','right',undefined]);
  return {f,halfWidth,side,ceil:a,top:b,floor:c,bottom:e,place:[m.x,eye,m.y],yaw,centre,grip};
}
function axis(s,r){
  const k=r.game.steps,{board:b,head:h}=r,wall=b.wall;
  const beta=wrap((h.yaw-s.yaw)*d)/d,p=board(s,beta,wall),at=world(s,p.centre);
  const target=world(s,s.centre);
  eq([h.pitch,h.roll,r.inner,r.edge.handle,r.near,r.cur.held,r.hide.place],
    [0,0,r.cur.rest,r.cur.rest,false,false,s.place],k+' at rest');
  for(const [j,t] of [b.x,b.y,b.z].entries()){
    near(t,at[j],1e-6,k+' panel');near(r.inner[j],target[j],1e-9,k+' target');
  }
  near(r.hide.room,s.side,1e-9,k+' room');
  near(b.wide,p.w,1e-12,k+' width');near(b.high,p.h,1e-12,k+' height');
  near(wrap(b.yaw-s.yaw*d-(wall==='left'?Math.PI/2:0)),0,1e-10,k+' plane');
  const eyes=[0,1].map(i=>{
    const projected=lens(i,beta).extent(p.corners),stamp=r.inside[i];
    eq([projected.whole,projected.ahead],[stamp.whole,true],k+' clipping '+i);
    let closest=1;
    for(const key of ['across','down'])for(const [j,v] of projected[key].entries()){
      near(v/size,stamp[key][j],.000501,k+' '+key+' '+i);
      closest=Math.min(closest,v/size,1-v/size);
    }
    return round(closest);
  });
  const side=r.hide.side;
  // Compare the whole board to the aperture INCLUDING the soft edge.
  // They share a plane, so a lean cannot put one on top of the other.
  const gap=wall==='front'?s.bottom-p.up-p.h/2:!side?null:
    p.up-p.h/2-(side.y[1]+side.soft.over);
  if(gap!==null)assert(gap>=XR.words.inSpot.gap-1e-9,k+' opening');
  return {k,wall,beta:round(beta),gap:gap===null?null:round(gap),eyes};
}
// A conservative box around the fully projected panel and a separate
// centre ray to the bar for each native pixel. Used only to test pixels
// that differ between the two recordings; there is no shader readback
// for the panel during the turn.
export function protect(r,n,i){
  if(!r.hide.on)return ()=>({word:false,bar:false});
  const s=trolley(),{wall,beta}=axis(s,r),p=board(s,beta,wall);
  const c=lens(i,beta),bounds=c.extent(p.corners),scale=size/n;
  const box=new Box3(...[0,1].map(k=>new Vector3(...s.grip.map(x=>x[k]))));
  const ray=new Ray(new Vector3(...c.origin));
  return (x,y)=>{
    const u=(x+.5)*scale,v=(y+.5)*scale;
    const inside=(q,b)=>q>=b[0]-scale&&q<=b[1]+scale;
    const word=inside(u,bounds.across)&&inside(v,bounds.down);
    ray.direction.fromArray(c.ray(u-.5,v-.5)).normalize();
    return {word,bar:ray.intersectsBox(box)};
  };
}

// On the straight control only, words and grip were each removed
// independently, both with and without the creature. Differentiate
// background padding from visible text, using any channel change.
export async function ink(dir){
  const {v}=load(dir,'pass'),get=f=>read(join(dir,f)),n=v.eye;
  const rows=[];
  for(const step of [5131,5178,5238]){
    const shots=[undefined,'words','edge'].map(part=>v.shots.find(q=>q.step===step&&q.part===part));
    const [s,t,b]=shots,r=v.log[s.index];
    eq([s.display.identical,r.board.wall,t.index,b.index],[true,'front',s.index,s.index]);
    const frames=await Promise.all(shots.map(q=>unpack(q,get,n)));
    for(const f of frames)assert(f[2].equals(frames[0][0]),'failed restoration');
    const cases=[0,1].map(mask=>{
      const [a,b,c]=frames.map(f=>f[mask]);
      return [0,1].map(i=>{
        const words=[n,n,-1,-1,0],edge=[...words],common=[...words];
        const point=(box,x,y)=>{
          box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);
          box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);box[4]++;
        };
        const guard=protect(r,n,i);let outside=0;
        for(let y=0;y<n;y++)for(let x=0;x<n;x++){
          const k=3*((2*y+i)*n+x);
          const diff=u=>a[k]!==u[k]||a[k+1]!==u[k+1]||a[k+2]!==u[k+2];
          const w=diff(b),g=diff(c);
          if(w){point(words,x,y);outside+=+!guard(x,y).word;}
          if(g)point(edge,x,y);
          if(w&&g)point(common,x,y);
        }
        eq(outside,0);assert(words[4]&&edge[4]);
        return {words,edge,common:common[4],clearRows:edge[1]-words[3]-1};
      });
    });
    eq(cases[0],cases[1]);rows.push({step,eyes:cases[0]});
  }
  return rows;
}

function guide(v,moving){
  const s=trolley(),hidden=v.log.filter(r=>r.game.phase==='hidden'),rows=[],grid=[];
  const stops=new Set(moving?marks:[5131]);
  for(const r of hidden){
    const q=axis(s,r),{k,beta,wall}=q;
    near(beta,moving?angle(k):0,2e-5,k+' heading');
    rows.push(q);
    if(stops.has(k))grid.push({k,beta,wall,eyes:[0,1].map(i=>{
      const {stats:t}=field(s,i,beta,0,wall);
      return {grip:t.grip.n,board:t.textBox.n,overGrip:t.boardOverBar,
        inFront:t.boardInOuter,gripRows:t.grip.rows,boardRows:t.textBox.rows};
    })});
  }
  const byWall=['front','left'].map(wall=>{
    const list=rows.filter(q=>q.wall===wall);
    const gaps=list.map(q=>q.gap).filter(q=>q!==null);
    return {wall,count:list.length,gap:gaps.length?Math.min(...gaps):null,
      margin:list.length?[0,1].map(i=>Math.min(...list.map(q=>q.eyes[i]))):null};
  });
  return {byWall,clipped:rows.filter(q=>q.eyes.some(x=>x<0)),grid,
    projection:hash(rows.map(({gap,...r})=>r)),all:hash(rows),target:world(s,s.centre)};
}
export function check(front,turned,variant){
  const a=guide(load(front,'pass').v,false),v=saved(turned).v,route=exitWords(v);
  const b=guide(v,true);
  const baseline=a.grid[0].eyes;assert(baseline.every(e=>e.grip>0));
  for(const q of b.grid.filter(q=>!angle(q.k)))eq(q.eyes,baseline);
  const bad=structuredClone(v.log.find(r=>r.game.steps===5131));
  bad.board.z+=.001;assert.throws(()=>axis(trolley(),bad),/panel/);
  bad.board.z-=.001;bad.inside[1].across[1]+=.002;
  assert.throws(()=>axis(trolley(),bad),/across/);
  const c=variant?guide(saved(variant).v,true):null;
  if(c){
    const {byWall,all,...old}=b,{byWall:newWall,all:newAll,...now}=c;
    eq(now,old);eq(newWall[0],byWall[0]);assert(newAll!==all&&newWall[1].gap>0);
  }
  return {route,front:a,turn:b,trial:c};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert([2,3].includes(args.length));
  const q={...check(...args),ink:await ink(args[0])};
  for(const [k,v] of Object.entries(q))if(v)console.log('Exit '+k,JSON.stringify(v));
  console.log('Exit projection',hash(q));
}
