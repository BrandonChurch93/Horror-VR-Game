// R787. Independent checks on the room, grille, pedal support and
// walking grid. Reuse R786's stops and routes all the way into H23.
// node tools/lib/skirt-room.mjs room|rim|stops|stall [wall|lip]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,nav,rules} from './listener-walk.mjs';
import {bin,paths} from './bin-route.mjs';
import {shape} from './swivel-clearance.mjs';
import {triangles} from './pass-room.mjs';
import {mm,near} from './stile-contact.mjs';
import {position,settle,strike} from './treadle-bin.mjs';
import {pair} from './treadle-check.mjs';
import {wallBin} from './skirt-bin.mjs';
import {bench} from './skirt-check.mjs';
import {r,epsilon,sub,gap,extent,walking,pose,touch} from './skirt-contact.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p);
const {NX,NY,res}=nav,free=read('data/free.u8');
eq([NX*NY,r,res,rules.hand.bump],[free.length,.04,.1,.45]);
const open=(x,z)=>free[Math.floor(z/res)*NX+Math.floor(x/res)]===1;
const legal=(x,z)=>[-r,r].every(a=>[-r,r].every(b=>open(x+a,z+b)));
const degrees=x=>+T.MathUtils.radToDeg(x).toFixed(4);

// The game checks the four corners at cell edges. Divide centre
// positions at every possible change of cell for either corner. Within
// each interval the corner test is constant; include both ends in the
// distance measurement. This is intentionally conservative at seams.
function regions(high){
  function spans(k){
    const a=Math.floor((high.min[k]-r)/res)-2,b=Math.ceil((high.max[k]+r)/res)+2;
    const lines=[];
    for(let i=a;i<=b;i++)lines.push(i*res-r,i*res+r);
    return lines.slice(1).map((x,i)=>[lines[i],x]);
  }
  let d=Infinity,where=null,n=0;const cells=[];
  for(const [x,X] of spans('x'))for(const [z,Z] of spans('z')){
    n++;
    if(!legal((x+X)/2,(z+Z)/2))continue;
    const swept=walking(x,z).union(walking(X,Z)),m=gap(swept,high);
    const row=[[x,X,z,Z].map(mm),mm(m)];
    if(m<d){d=m;where=row[0];}
    cells.push(row);
  }
  assert(d>0&&d<res&&cells.length);
  return {n,allowed:cells.length,mm:mm(d),where,cells:hash(cells)};
}

function tile(pool,envelopes,bounds){
  const tiles=[],room={};
  pool.room.group.updateMatrixWorld(true);
  pool.room.group.traverse(m=>{
    if(!m.isMesh||!m.name.startsWith('rest_'))return;
    assert(m.visible);
    for(const {box,t} of triangles(m,m.matrixWorld,m.name)){
      if(m.name==='rest_floor'){
        eq([box.min.y,box.max.y],[0,0]);
        if(box.intersectsBox(bounds))tiles.push({box,t});
        continue;
      }
      const s=room[m.name]??={faces:0,clear:Infinity};
      s.faces++;
      for(const e of envelopes)s.clear=Math.min(s.clear,mm(gap(e,box)));
    }
  });
  eq(Object.keys(room).sort(),['rest_metal','rest_plaster','rest_wood']);
  for(const s of Object.values(room))assert(s.clear>0,JSON.stringify(s));
  eq(tiles.length,2);
  const floor=tiles[0].box;eq(floor,tiles[1].box);
  eq([floor.min.toArray(),floor.max.toArray()],[[34.15,0,35.15],[39.85,0,36.8]].map(p=>p.map(Math.fround)));
  const indices=tiles.map(({t})=>[t.a,t.b,t.c].map(p=>{
    assert([floor.min.x,floor.max.x].includes(p.x)&&[floor.min.z,floor.max.z].includes(p.z));
    return Number(p.x===floor.max.x)+2*Number(p.z===floor.max.z);
  }));
  for(const ids of indices)eq(new Set(ids).size,3);
  eq(new Set(indices.flat()).size,4);
  const shared=indices[0].filter(v=>indices[1].includes(v));eq(shared[0]^shared[1],3);
  const margin=mm(Math.min(...['x','z'].flatMap(k=>[bounds.min[k]-floor.min[k],floor.max[k]-bounds.max[k]])));
  assert(margin>0);return {room,floor:extent(floor),margin};
}

export function room(g){
  const {home,model,pool,sweep,limits:bounds}=g;
  const shapes=model.meshes.map(shape),poses=new Map(),track=[],v=V();
  const envelopes=model.meshes.map(()=>new T.Box3());
  eq(shapes.map(s=>s.faces),[5000,1700,288,model.fitting==='lip'?5092:5072,1068]);
  const feet=[],landings=[];
  let separation=Infinity,boot=Infinity,mat=Infinity;
  for(let j=0;j<=sub*settle;j++){
    const age=j/sub,f=g.form(age),{roll,cap,lever}=position(model,home,age);
    const angles=[roll,cap,lever].map(degrees),id=pose(model);
    eq(id,f.matrices);eq(model.plate.scale.y,model.link.scale.y);
    const [body,head,pedal,plate,post]=f.objects.map((o,i)=>{
      envelopes[i].union(o.box);return o.box;
    });
    near(body.min.y,0);near(plate.min.y,0);assert(head.min.y>0&&pedal.min.y>0);
    assert(plate.max.y<=.012+epsilon);
    const contact=pedal.min.y-post.max.y;
    if(j===0){
      near(contact,0);
      // The nickel release touches the flat lower face of the tread,
      // not just some other corner with the same height.
      const top=post.max.y;
      const pad=new T.Box3(V(home.x-.196,top-epsilon,home.z+.329),V(home.x-.194,top+epsilon,home.z+.331));
      eq(touch(f,pad).map(([s,p])=>[s,p]),[['pedal','tread'],['link','plunger']]);
    }else assert(contact>0,String(age)+' tread intersects the release');
    // The whole pedestal is to the side of the tall can. Its low
    // connecting heel lies under the button, clear of the falling can.
    const apron=plate.clone();apron.min.x=home.x-.11;
    const heel=new T.Box3(V(home.x-.222,0,home.z+.308),V(home.x-.109,.0051,home.z+.352));
    for(const a of [body,head,pedal]){
      mat=Math.min(mat,gap(a,apron),gap(a,heel));
      if(a!==pedal)boot=Math.min(boot,gap(a,post));
    }
    if(j)separation=Math.min(separation,contact);
    const touched=new Set(),p=model.shell.geometry.getAttribute('position');
    for(const part of model.shell.userData.parts)for(let i=part.start;i<part.end;i++){
      v.fromBufferAttribute(p,i).applyMatrix4(model.shell.matrixWorld);
      if(v.y<epsilon)touched.add(part.piece);
    }
    assert(touched.has('sole')&&[...touched].every(s=>s==='sole'||s==='rim'));
    if(touched.has('rim'))landings.push(age);
    feet.push([age,[...touched],mm(contact),mm(plate.max.y)]);
    track.push([age,id,angles]);
    if(j%sub===0)poses.set(age,{hash:id,angles,box:f.box});
  }
  assert(mat>0&&boot>0);eq(landings,[strike,42,settle]);
  eq(poses.get(strike).hash,poses.get(settle).hash);
  const grid=regions(sweep),surfaces=tile(pool,envelopes,bounds);
  eq([grid.n,grid.allowed,grid.mm,surfaces.margin],[595,184,20.18,80.178]);
  const proof={shape:hash(shapes),sweep:g.proof,assets:hash(pool.assets),track:hash(track),feet:hash(feet),
    landings,grid,...surfaces,postGap:mm(separation),canPost:mm(boot),canMat:mm(mat),
    ranges:envelopes.map(extent)};
  position(model,home,null);eq(pose(model),poses.get(0).hash);
  return {home,bounds,poses,proof};
}

// Whole walking square against the actual mesh. Do not use the
// formula for the profile to measure its own error. A half-degree
// radial survey is a set of samples, not a continuous guarantee.
function rim(g){
  const {home,form}=g,rows=[],edge=[],centre=[];
  const f=form(null),flat=form(2);
  const pts=(t,d)=>[home.x+d*Math.sin(t),home.z+d*Math.cos(t)];
  function on(s,x,z){
    const hits=touch(s,walking(x,z));
    assert(hits.every(([part])=>part==='plate'));return !!hits.length;
  }
  for(let i=0;i<720;i++){
    const t=i*Math.PI/360;
    const tested=[.449,.45,.451].map(d=>pts(t,d));
    const good=tested.map(v=>legal(...v));
    if(!good.some(Boolean))continue;
    const hits=tested.map(p=>on(f,...p));
    eq(tested.map(p=>on(flat,...p)),hits);
    if(good[0])assert(hits[0],i+' misses 449');
    if(good[2])assert(!hits[2],i+' reaches 451');
    if(good[1]){
      centre.push(hits[1]);
      if(g.model.fitting==='lip'){
        // On the three axes the 80 mm footprint has a flat side.
        // The closest corner governs only outside these strips.
        if(Math.min(Math.abs(Math.sin(t)),Math.abs(Math.cos(t)))*.45>r)assert(hits[1],i+' outside flat');
      }
    }
    rows.push([i/2,good,hits]);
    if(!good.every(Boolean))continue;
    let lo=.449,hi=.451;
    // 2 mm / 4096 < half a micrometre.
    for(let j=0;j<12;j++){
      const d=(lo+hi)/2;
      if(on(f,...pts(t,d)))lo=d;else hi=d;
    }
    edge.push([i/2,mm(lo),mm(hi)]);
  }
  const near=edge.reduce((a,b)=>a[1]<b[1]?a:b),far=edge.reduce((a,b)=>a[2]>b[2]?a:b);
  const proof={bearings:720,allowed:rows.length,full:edge.length,
    eligible:[0,1,2].map(i=>rows.filter(a=>a[1][i]).length),on450:centre.filter(Boolean).length,
    miss450:centre.filter(v=>!v).length,near,far,rows:hash(rows),edge:hash(edge)};
  eq([rows.length,edge.length,centre.length],[391,391,391]);
  if(g.model.fitting==='wall')eq(proof.on450,32);
  else assert(proof.on450>32&&proof.miss450>0);
  console.log('Radius',hash(proof),JSON.stringify(proof));
}

async function forward(g,fit,mode){
  const jobs=mode==='stops'?Object.keys(paths).map(k=>[k]):[
    ['early','walk'],['late','walk'],['early','walk',199],['brush','walk'],['clear','walk'],['quiet','walk'],
    ['early','run'],['late','run'],['early','sneak'],['late','sneak'],['early','walk',200,true],['late','walk',200,true]];
  const list=[];
  for(const hand of ['left','right'])for(const [i,job] of jobs.entries()){
    let n=0,on=0,pass=0,before=Infinity;
    const v=await pair(g.pool,g.model,fit,hand,job,(t,route)=>{
      const {b:{x,z,steps:k}}=t,f=g.form(t.age),p=walking(x,z);
      const hits=touch(f,p);n++;
      assert(hits.every(([s])=>s==='plate'));
      before=Math.min(before,gap(p,f.high));
      if(hits.length)on++;
      if(k===route.marks.pass){
        eq(hits.length,Number(route.mm===449));pass++;
      }
    });
    eq([pass,n],[1,v.frames]);assert(before>0);
    const row={...v,on,clear:mm(before)};
    if(hand==='right')for(const key of ['job','ear','outcome','frames','steps','poses','on','clear'])eq(row[key],list[i][key]);
    list.push(row);console.log('Matched',hand,job.join('/'),hash(row),JSON.stringify([on,v.minimum,v.outcome]));
  }
  const sum=f=>list.reduce((n,x)=>n+f(x),0);
  const proof={mode,pairs:list.length,sessions:2*list.length,steps:2*sum(v=>v.steps),frames:2*sum(v=>v.frames),
    falls:sum(v=>!!v.first),interrupts:sum(v=>v.interrupted),on:sum(v=>v.on),clear:Math.min(...list.map(v=>v.clear)),
    hands:[0,1,2].map(j=>Math.min(...list.map(v=>v.hands[j]))),
    hunts:sum(v=>!!v.outcome.hunt),catches:sum(v=>!!v.outcome.catch),hides:sum(v=>!!v.outcome.hide),
    control:hash(list.map(v=>v.control)),results:hash(list)};
  eq([proof.pairs,proof.falls,proof.hunts,proof.catches,proof.hides],mode==='stops'?[12,6,6,6,0]:[24,20,12,12,10]);
  console.log('Forward',hash(proof),JSON.stringify(proof));
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,fitting='wall',...rest]=process.argv.slice(2);
  assert(['room','rim','stops','stall'].includes(mode));eq(rest,[]);
  const g=await bench(wallBin(fitting)),fit=room(g);
  eq([g.home.x,g.home.z],[bin.x,bin.y]);
  console.log('Tile',hash(fit.proof),JSON.stringify(fit.proof));
  if(mode==='rim')rim(g);
  if(mode==='stops'||mode==='stall')await forward(g,fit,mode);
}
