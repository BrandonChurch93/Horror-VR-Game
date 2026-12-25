// R678 B, geometry only. Hold one real headset / hand packet at a
// time and feed the tablet motion to both implementations continuously.
// No claim that the open case and raised tablet co-occur on this tape.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {hash} from './listener-walk.mjs';
import {game} from './vitrine-id.mjs';
import {alternate} from './vitrine-source.mjs';
import {open} from './vitrine-run.mjs';
import {points} from './vitrine-live.mjs';
import {code,tabletAt,hits,mat} from './vitrine-tablet.mjs';
import {readInk,crop} from './valve-glance-pixels.mjs';

const eq=assert.deepStrictEqual,deg=Math.PI/180;
const motion=read('src/game/tablet.js','utf8').split('\n').filter(l=>l.trim().startsWith('up += '));
eq(motion.length,1);
const move=new Function('up','on',motion[0]+'\nreturn up;');
const sequence=[];
let up=0;
for(let i=0;i<32;i++)sequence.push(['up',up=move(up,true)]);
assert(up>.999&&up<1);
while(up>0){assert(sequence.length<64);sequence.push(['down',up=move(up,false)]);}
eq(sequence.at(-1),['down',0]);
const [op,...more]=process.argv.slice(2);eq(more,[]);
assert(['steps','heights'].includes(op));
const steps=op==='steps'?sequence:[.25,.5,.75,1,0].map(x=>['height',x]);
const [a,b]=await Promise.all([code(game),code(game,alternate())]);
const rows=[],bad=[],log=open('old'),slot={upper:0,lower:0,plain:0};
let tested=0,returns=0,minimum=Infinity;
function prime(c,r,s){
  const w=c.make({scene:new T.Scene()}),board=w.boards.small,mesh=board.mesh;
  const args={screen:null,head:[r.game.x,r.head.y,r.game.z],yaw:r.game.yaw*deg,pitch:r.game.pitch*deg,
    prompt:{lines:s.draw.prompt.map(text=>({text}))},about:'J7',at:null};
  w.frame(args);
  mat(s.draw.board.world).decompose(mesh.position,mesh.quaternion,mesh.scale);
  board.yaw=r.board.yaw;
  const far=c.options.words.prompt.far;
  board.at=[r.board.x+Math.sin(board.yaw)*far,r.board.z+Math.cos(board.yaw)*far];
  return (dock,caseView)=>{
    w.dockAt(dock);w.frame({...args,caseView});mesh.updateMatrixWorld();
    assert(mesh.visible);eq(w.state.promptLines,s.draw.prompt);
    return {world:mesh.matrixWorld.toArray(),size:s.draw.board.size,docked:!!board.docked};
  };
}
const close=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<1e-6);
function gap(eye,board,t){
  const m=mat(eye.proj).multiply(mat(eye.view).invert());
  const y=p=>320*(1-new T.Vector3(...p).applyMatrix4(m).y);
  const bottom=Math.max(...[...t.d.slab,...t.d.moving].map(y));
  const [w,h]=board.size,grid=[-.5,.5].flatMap(u=>[-.5,.5].map(v=>
    new T.Vector3(u*w,v*h,0).applyMatrix4(mat(board.world)).toArray()));
  return Math.min(...grid.map(y))-bottom;
}
for(const [m,ks] of Object.entries(points)){
  const v=log.visits[m];
  for(const k of ks){
    const s=v.shots.find(q=>q.step===k),r=v.log[s.index],eyes=s.draw.eyes;
    const ink=await readInk(s),drawA=prime(a,r,s),drawB=prime(b,r,s);
    eq([r.game.focus,r.tablet,r.game.tablet,eyes.length],[{kind:'job',i:6},false,false,2]);
    const startView=tabletAt(r,eyes,1,b).d;
    const start=drawB(null,startView);eq(drawA(null,startView),start);
    assert(!start.docked&&!close(start.world,s.draw.board.world));
    const positions=new Set();
    for(const [direction,u] of steps){
      const t=tabletAt(r,eyes,u,b),before=tabletAt(r,eyes,u,a);
      if(!u){
        eq([t,before],[null,null]);eq(drawB(null,startView),start);eq(drawA(null,startView),start);
        for(const draw of [drawA,drawB]){
          const back=draw(null,null);assert(!back.docked&&close(back.world,s.draw.board.world));
        }
        returns++;continue;
      }
      eq([t.d.slab,t.d.moving,t.d.head,t.toLocal,t.box],[before.d.slab,before.d.moving,before.d.head,before.toLocal,before.box]);
      const first=drawA(before.d,null),next=drawB(t.d,t.d);
      eq(first.docked,next.docked);
      const kind=next.docked?'upper':close(next.world,start.world)?'lower':'plain';
      slot[kind]++;positions.add(kind);
      if(next.docked)eq(next,first);
      if(kind==='lower')eq(next,start);
      const counts=eyes.map(e=>{
        const hit=hits(e,next,ink,t),out=crop({...s.draw,board:next},e,640,ink).out;
        tested+=ink.light;
        if(kind==='lower')minimum=Math.min(minimum,gap(e,next,t));
        return [hit,out];
      });
      if(counts.flat().some(Boolean))bad.push([m,k,direction,u,kind,counts]);
      rows.push([m,k,direction,u,kind,counts,hash(next)]);
    }
    eq(positions.size,1,'unstable slot at '+k);
  }
}
const summary={op,poses:returns,positions:rows.length,slot,intersectionsOrCrops:bad.length,
  tested,minLowerPixels:+minimum.toFixed(3),digest:hash(rows)};
console.log('Continuous placement',JSON.stringify(summary));
if(bad.length)console.log('First intersections',JSON.stringify(bad.slice(0,5)));
eq(returns,11);eq(rows.length,11*(steps.length-1));eq(bad.length,0);
assert(slot.upper&&slot.lower&&!slot.plain&&minimum>=320*b.options.words.caseLine.slabGap);
