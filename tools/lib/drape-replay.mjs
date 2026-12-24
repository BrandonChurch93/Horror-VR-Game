// R652. Use both installed modules, never copied formulae in place of
// the drawing. Observe the instanced mesh immediately around way.frame.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {join,resolve} from 'node:path';
import {run} from './tree-xr-replay.mjs';
import {points} from './coat-route.mjs';
import {sha} from './listener-walk.mjs';
import {game} from './drape-id.mjs';
import {game as stock} from './coat-id.mjs';
const eq=assert.deepStrictEqual;
export const cloth=[[33.1,1.145,35.52],[33.1,1.145,35.36]];
const roots=new Map([
  [stock,['trial498','683d90c2264c887832c7d76afb2ed2df5386dd46','f7642020a7c4438a40dd66945996bc96e14a1a2a']],
  [game,['trial499','a9b37642204e9bff8f0647712f380c8bed827db9','ec944b3a7f013bc4db21d8d534c998febd0b23c0']]
]);
import {createHash} from 'node:crypto';
const blob=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const path=(root,f)=>pathToFileURL(join(root,'src',f+'.js'));
const covers=things=>things.covers().find(h=>h.code==='H21');
const eq4=(a,b)=>Math.abs(a-b)<.00005;
const positions=(a,at)=>Array.from({length:a.length/16},(_,i)=>i)
  .filter(i=>at.every((x,j)=>eq4(x,a[i*16+12+j])));
export function distance(edge,bar,phase){
  if(!bar||edge?.code!=='H21'||edge.mode!=='in')return 0;
  eq([phase,edge.open,edge.rest,edge.way,bar],['free',true,points.coat,[0,0,1],edge.handle]);
  const d=bar[2]-points.coat[2];
  assert(d>=0&&d<=.20000001&&Math.abs(d-edge.d)<1e-9);
  // A still controller can report a residual of 0.000000061 m. Only
  // count motion that changes the actual Float32 instance matrix.
  return Math.fround(cloth[0][2]+d)===Math.fround(cloth[0][2])?0:d;
}
export const drawn=(empty,d)=>empty?[]:[[33.1,1.145,+Math.fround(35.52+d).toFixed(4)],cloth[1]];
export async function simulate(engine,p,id,folder='out/work'){
  assert(roots.has(id)&&p.watchRail);
  const [dir,thingsPin,wayPin]=roots.get(id),root=resolve(folder,dir);eq(realpathSync(root),root);
  const src=f=>path(root,f);
  eq([blob(read(src('game/things'))),blob(read(src('xr/way')))],[thingsPin,wayPin]);
  const rooms=read(join(root,'data/rooms.json'));
  eq(sha(rooms),sha(read('data/rooms.json')));eq(read(src('xr/numbers')),read('src/xr/numbers.js'));
  const [{buildThings},{makeWay},{readOptions,XR}]=await Promise.all(
    ['game/things','xr/way','xr/numbers'].map(f=>import(src(f))));
  const old=XR.hands.light,trial=id===game,empty=p.query.seed===666;
  const samples=[];let dispose;
  function observe(a){
    const things=a.game.things,way=makeWay(a),mesh=things.boxes.all;
    eq([!!things.slideCoat,mesh.name,mesh.isInstancedMesh],[trial,'night things: boxes',true]);
    const arr=mesh.instanceMatrix.array,ix=positions(arr,cloth[0]);
    eq(ix.length,1);const select=16*ix[0]+14;
    const rest=arr.slice(select-14,select+2);
    const size=[0,4,8].map(i=>+Math.hypot(...rest.slice(i,i+3)).toFixed(5));
    eq(size,[.15,1.15,.12]);
    function frame(q){
      // A stale slide after the game's normal show() is a failure, even
      // if the subsequent frame callback happens to repair it.
      const b=covers(things),before=arr.slice(),k=q.b.steps;
      eq(b,{code:'H21',cover:'coats',pieces:2,drawn:drawn(empty,0)},'rest '+k);
      way.frame(q);
      const {drawn:edge,bar}=way.state(),after=covers(things);
      const target=distance(edge,bar,q.b.phase),d=trial?target:0;
      if(empty)eq(target,0);
      eq(after.drawn,drawn(empty,d),'mesh at '+k);
      // Compare the entire matrix buffer, not just its rounded cover list.
      // Only the first coat's world z translation may differ.
      if(!empty){
        eq(before[select],rest[14]);
        eq(arr[select],Math.fround(cloth[0][2]+d),'translation '+k);
        if(d>0){
          assert(arr[select]>before[select]);
          assert(Math.abs(arr[select]+size[0]/2-bar[2])<.000003,'edge '+k);
          before[select]=arr[select];
        }
      }
      eq(Buffer.compare(Buffer.from(before.buffer),Buffer.from(arr.buffer)),0,'other instance change '+k);
      samples.push({k,d,target,coats:after});
    }
    // Deliberately test resets only on the discarded instance, after
    // the measured route. Never feed a synthetic movement into play.
    dispose=()=>{
      if(!trial)return;
      const check=d=>eq(covers(things).drawn,drawn(empty,d));
      things.slideCoat(.1);check(.1);
      way.hide();check(0);
      for(const bad of [NaN,-1,Infinity,0]){things.slideCoat(.1);things.slideCoat(bad);check(0);}
      things.slideCoat(.2);check(.2);
      things.before();check(0);
    };
    return {...way,frame};
  }
  try{
    readOptions('?xrlight='+p.query.xrlight);
    const v=run({...engine.api,buildThings,makeWay:observe},p,JSON.parse(rooms));
    eq(samples.map(q=>q.k),v.frames.map(f=>f.k));dispose();
    return {...v,samples};
  }finally{readOptions('?xrlight='+old);}
}
