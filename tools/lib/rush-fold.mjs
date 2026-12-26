// R729. Test static poses beyond flat. A clear final pose does not prove
// a playable sweep: the right pivot can hit the oak table on the way.
// node tools/lib/rush-fold.mjs [out/work/ledge574]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Box3,Triangle,Vector3} from 'three';
import {map,hash} from './listener-walk.mjs';
import {recorded,folder} from './rush-replay.mjs';
import {setup} from './rush-door.mjs';
import {fixed} from './parallax-depth.mjs';
import {more,arc} from './rush-swing.mjs';

const eq=assert.deepStrictEqual,angles=[90,180,195,210,225,240];
const vec=(...v)=>new Vector3(...v.map(Math.fround));
const rect=f=>new Box3(vec(f.x0,0,f.y0),vec(f.x1,f.h,f.y1));
const box=map.furn.find(f=>f.id==='sarcophagus');
const pots=map.noise.find(f=>f.code==='N23');
const room=map.rooms.find(r=>r.id===box.room);
const furniture=map.furn.filter(f=>f.room===room.id&&f!==box);
const [west,north,east,south]=room.rects[0],wall=south-map.wall;
const round=v=>+v.toFixed(6);

async function board(){
  // antiq.py:table. Check all four corners of the exported tabletop.
  const {x,y,on}=pots;
  eq([pots.room,x,y,on],['antiq',49,28.9,.75]);
  const oak=new Box3(vec(x-.5,on-.04,y-.3),vec(x+.5,on,y+.3));
  const {faces}=await fixed({recording:false});
  const top=faces.filter(({tri})=>tri.every(p=>p.y===oak.max.y&&oak.containsPoint(p)));
  eq(top.length,2);
  const corners=top.flatMap(t=>t.tri);
  for(const i of [oak.min.x,oak.max.x])for(const k of [oak.min.z,oak.max.z])
    assert(corners.some(p=>p.x===i&&p.z===k));
  return oak;
}

function clearance(set,hand,angle,oak){
  const leaf=more(set,hand,angle).filter(t=>t.name==='lid');
  const points=leaf.flatMap(t=>t.tri),bounds=new Box3().setFromPoints(points);
  const {min,max}=bounds,pin=Math.fround(hand==='left'?box.x0:box.x1);
  eq([leaf.length,min.y,max.y],[18,0,Math.fround(box.h)]);
  assert(min.x>west+map.wall&&max.x<east-map.wall&&min.z>north+map.wall);
  assert(max.z<wall&&max.y<room.ceil);
  // An open leaf touches its own side only on the vertical hinge line.
  for(const p of points){
    if(p.x===pin&&p.z===Math.fround(box.y0))continue;
    assert(p.z<Math.fround(box.y0)||(hand==='left'?p.x<pin:p.x>pin));
  }
  for(const f of furniture){
    const obstacle=f.shape==='circle'
      ?rect({x0:f.cx-f.r,x1:f.cx+f.r,y0:f.cy-f.r,y1:f.cy+f.r,h:f.h}):rect(f);
    assert(!obstacle.intersectsBox(bounds),f.id);
  }
  const table=leaf.some(({tri})=>oak.intersectsTriangle(new Triangle(...tri)));
  const gap=oak.min.x-max.x;
  // The legs lie within the top's footprint. At every accepted rest
  // position the entire face is west of that footprint, at every height.
  if(!table)assert(gap>0);
  const last=points.reduce((a,b)=>Math.abs(b.x-pin)>Math.abs(a.x-pin)?b:a);
  return {table,westOfTable:round(gap),southWall:round(wall-max.z),
    caseGap:round(min.z-furniture.find(f=>f.id==='case_q3').y1),
    tip:[round(last.x),round(angle===90?min.z:last.z)]};
}

export async function fold(run=recorded()){
  const {sets}=await setup(run),oak=await board();
  const {summary,hash:rays}=await arc(run,angles);
  const rows=summary.map(({hand,angle,eyes})=>({hand,angle,
    room:clearance(sets[hand],hand,angle,oak),eyes}));
  const right=rows.filter(t=>t.hand==='right');
  eq(right.find(t=>t.angle===180).eyes.map(e=>e.max),[153,50]);
  eq(rows.filter(t=>t.room.table).map(t=>[t.hand,t.angle]),[['right',180],['right',195]]);
  return {rays,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const proof=await fold(recorded(process.argv[2]??folder));
  for(const r of proof.rows)console.log('Rest',JSON.stringify(r));
  console.log('Fold',hash(proof),proof.rays);
}
