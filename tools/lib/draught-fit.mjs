// R787. Test the actual N32 drawing against the two boxes, the map,
// its own joints and every observed dryer event. No WebGL or sound.
// node tools/lib/draught-fit.mjs model|sneak|walk|run|short
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hz,hash,nav} from './listener-walk.mjs';
import {shape,mm} from './swivel-clearance.mjs';
import {walking,gap,extent,pose as matrices} from './skirt-contact.mjs';
import {both,fixture,check} from './draught-check.mjs';
import {fan,slats,attach,fit,pose,phase,motor} from './draught-fan.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a);
const deg=x=>+T.MathUtils.radToDeg(x).toFixed(6),metalOf=pool=>pool.room.group.getObjectByName('rest_metal');
const last=hz*motor.seconds;
eq([hz,last,slats,motor],[60,204,[-64,-32,0,32,64],{up:.3,down:.6,seconds:3.4,turns:3}]);
const clean=m=>m.meshes.map(o=>[o.name,shape(o)]);
const box=m=>new T.Box3().setFromObject(m,true);
const xyz=p=>p.toArray().map(mm);

// Use the most distant actual vertex on each moving object. These
// cylinders enclose the full swing, not just a list of sampled poses.
function radius(mesh,a,b){
  const p=mesh.geometry.getAttribute('position');let r=0;
  for(let i=0;i<p.count;i++)r=Math.max(r,Math.hypot(p[a](i),p[b](i)));
  return r;
}
function clear(m){
  const {leaves,rotor}=m,leaf=leaves[0],g=leaf.geometry.boundingBox,hub=rotor.geometry.boundingBox;
  const r=radius(leaf,'getY','getZ'),wheel=radius(rotor,'getX','getY');
  for(const [j,o] of leaves.entries()){
    assert(o.geometry===leaf.geometry);eq(xyz(o.position),[0,slats[j],33]);
  }
  // Cheeks close the well at x=±87, y=±83; the seat for each
  // journal ends at x=±82.5. The rear ribs reach z=9.
  const result={leaves:mm(.032-2*r),housing:mm(.083-.064-r),ends:mm(.087-Math.max(-g.min.x,g.max.x)),
    front:mm(.048-.033-r),fan:mm(.033-r-hub.max.z),back:mm(hub.min.z-.009),sides:mm(.083-wheel)};
  eq([mm(g.min.x),mm(g.max.x)],[-82.5,82.5]);
  for(const [k,v] of Object.entries(result))assert(v>0,k+' gap '+v);
  return result;
}
function plate(m,fixture){
  const {bounds:[body,spout]}=fixture,parts={},v=V();
  const p=m.fixed.geometry.getAttribute('position');
  for(const d of m.fixed.userData.parts){
    const a=parts[d.piece]??=new T.Box3();
    for(let i=d.start;i<d.end;i++)a.expandByPoint(v.fromBufferAttribute(p,i).applyMatrix4(m.fixed.matrixWorld));
  }
  const shell=box(m.root),[rear,front]=extent(parts.back),[base,top]=extent(parts.shoe);
  eq([front[0],top[1]],[body[0],spout[1]]);
  for(const i of [1,2])assert(rear[i]>body[i]&&front[i]<body[i+3]);
  for(const i of [0,2])assert(base[i]<spout[i]&&top[i]>spout[i+3]);
  for(const [key,s] of Object.entries(parts)){
    if(['shoe','outlet','fin'].includes(key))assert(mm(s.max.y)<=spout[1]);
    else assert(mm(s.max.x)<=body[0]);
  }
  eq(extent(parts.cheek),[[39644,1141,36107],[39685,1319,36293]]);
  eq(extent(parts.journal),[[39655,1164,36113],[39659,1296,36287]]);
  eq(extent(shell),[[39642,1045,36077],[39814,1355,36323]]);
  return shell;
}
function grid(shell){
  const {NX,NY,res}=nav,free=read('data/free.u8');eq([free.length,res],[NX*NY,.1]);
  const rows=[];let d=Infinity;
  for(let i=0;i<free.length;i++)if(free[i]===1){
    const x=i%NX,z=Math.floor(i/NX);
    // Every corner of a legal body must be in a free cell. At the
    // wall the body is narrower than a cell. Include the closed ends.
    if(z*res>shell.max.z+.1||(z+1)*res<shell.min.z-.1)continue;
    const b=new T.Box3(V(x*res,0,z*res),V((x+1)*res,2,(z+1)*res));
    d=Math.min(d,gap(b,shell));rows.push([x,z]);
  }
  assert(d>0&&d<.1);
  return {cells:rows.length,clearance:mm(d),hash:hash(rows)};
}

// A regular sample across the intake. Count rays that reach the rotor
// before a shutter, not triangle overlaps or lit pixels on screen.
function face(m){
  const hits={wheel:0,shutter:0,case:0},ray=new T.Raycaster(V(),V(1,0,0),0,.3);
  for(let z=-80;z<=80;z+=2)for(let y=-80;y<=80;y+=2){
    ray.ray.origin.set(39.5,1.230+y/1000,36.2+z/1000);
    const item=ray.intersectObjects(m.meshes,false)[0]?.object;
    assert(item);hits[item===m.rotor?'wheel':item===m.fixed?'case':'shutter']++;
  }
  return hits;
}
export async function model(){
  const pool=await both(),stock=fixture(pool),iron=metalOf(pool),m=fan(),initial=clean(m);
  const old=iron.children.slice();
  attach(m,iron,stock.bounds);const rest=matrices(m),spaces=clear(m),shell=plate(m,stock);
  const map=grid(shell),trace=[],steps=[],views=[];
  let previous=0;
  for(let i=0;i<=last*4;i++){
    const age=i/4,p=pose(m,age),now=matrices(m);
    assert(p.vent<=0&&deg(p.vent)>=-68);
    const full=age>=18&&age<=168;
    eq(deg(p.vent)===-68,full);
    const spin=age===last?-6*Math.PI:p.angle;
    if(i)assert(spin<previous&&previous-spin<.027);
    previous=spin;
    for(const o of m.leaves){
      eq(o.rotation.x,p.vent);
      const d=box(o);assert(shell.containsBox(d));
      assert(d.min.x>39.642&&d.max.x<39.6715);
    }
    assert(shell.containsBox(box(m.rotor)));
    if([0,18,204].includes(age))views.push(face(m));
    if(Number.isInteger(age))steps.push(now);
    trace.push([age,deg(spin),deg(p.vent),now]);
  }
  eq(steps.length,205);eq(steps.at(-1),rest);eq(views[0],views[2]);
  assert(views[1].wheel>views[0].wheel&&views[1].shutter<views[0].shutter);
  for(const age of [316,5,201,7,18,0,168,9,null,205]){
    pose(m,age);eq(matrices(m),steps[age]??rest);
  }
  eq(clean(m),initial);m.root.removeFromParent();eq(fixture(pool),stock);
  assert(old.length===iron.children.length&&old.every((o,j)=>o===iron.children[j]));
  const result={stock:hash(stock),triangles:initial.reduce((n,[,s])=>n+s.faces,0),
    objects:initial.length,geometry:hash(initial),bounds:extent(shell),grid:map,spaces,views,
    samples:trace.length,trace:hash(trace),steps:hash(steps),rest};
  m.dispose();console.log('Shutters',hash(result),JSON.stringify(result));return result;
}

// The four unmodified replays are kept as controls. The full hashes
// include both controller rows, the body, poses, rule events, result,
// mode, meter, all groups and the restored room. Only attachment
// transforms are deliberately omitted from the control trace.
const controls={walk:'8fb5a37cc4113367f97b5b98f368b3f441b70ca4dbdfbe914f051f44ae756ed7',
  run:'3a54e8cbe721895037f4d062c9371089d051f8a67e4ae11f09dc216c570438e7',
  short:'f97031b634db805ff01ad67cb813ebda7843664291331e9b7c4c9dc8d708c5d9',
  sneak:'edf8e5d98259972609a2c8d174fbc1a2097cdaff66d645ffdfbf20c3dd631081'};
export async function coupled(group){
  const m=fan(),initial=hash(clean(m)),rows=[],track=[];
  let shell,rest,stock;
  const baseline=await check(group,(pool,metal)=>{
    stock=hash(metal);
    return {mount(q){
      assert(!m.root.parent&&q.pool===pool);
      const a=fit(m,metal.bounds,q);
      shell=plate(m,metal);rest=matrices(m);
      rows.push({hand:q.hand,starts:a.starts,frames:0,active:0,full:0,reset:0,closest:Infinity});return a;
    },observe(q,p){
      const {trial:t,b,hand}=q,k=b.steps,record=rows.at(-1);
      const age=p.sound!==null&&k>p.sound?k-p.sound-1:null,active=age!==null&&age>0&&age<last;
      assert(m.root.parent===metalOf(pool));eq(t.age,age);eq(t.starts,age===null?[]:[p.sound]);
      const current=matrices(m);eq(current===rest,!active);eq(hand,record.hand);
      eq(m.rotor.rotation.z,phase(age).angle);
      for(const leaf of m.leaves)eq(leaf.rotation.x,phase(age).vent);
      if(k>=p.marks.face){
        const space=mm(gap(walking(b.x,b.z),shell));assert(space>0);
        record.closest=Math.min(record.closest,space);
      }
      if(active)record.active++;
      if(deg(m.leaves[2].rotation.x)===-68)record.full++;
      if(age>=last)record.reset++;
      record.frames++;track.push([k,age,current]);
    }};
  });
  eq(hash(baseline),controls[group]);eq(hash(baseline.metal),stock);
  assert(!m.root.parent);eq(hash(clean(m)),initial);m.dispose();
  eq(rows.length,baseline.nights);eq(track.length,baseline.frames);
  eq(rows.filter(r=>r.starts.length).length,baseline.activations);
  for(const [j,q] of rows.entries()){
    if(j%2)eq(q,{...rows[j-1],hand:'right'});
    assert(Number.isFinite(q.closest));eq(q.starts.length>0,q.full>0&&q.active>0);
    if(!q.starts.length)eq([q.active,q.full,q.reset],[0,0,0]);
    if(group==='short'&&q.starts.length)assert(q.reset>0);
  }
  const sum=k=>rows.reduce((n,r)=>n+r[k],0);
  const record={group,control:hash(baseline),shape:initial,stock,nights:rows.length,frames:sum('frames'),
    sounds:baseline.activations,active:sum('active'),open:sum('full'),restored:rows.filter(r=>r.reset).length,
    minimum:Math.min(...rows.map(r=>r.closest)),rows:hash(rows),trace:hash(track)};
  console.log('Coupled',hash(record),JSON.stringify(record));return record;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,3);
  if(process.argv[2]==='model')await model();else await coupled(process.argv[2]);
}
