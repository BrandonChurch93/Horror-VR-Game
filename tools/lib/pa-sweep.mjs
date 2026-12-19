// Lead 962, R454: planning only. Reproject the actual oak of the shut
// cupboard round the axis of its knuckles. No room edit, substitute
// framebuffer, new player pose or claim that this is the swinging prop.
// node tools/lib/pa-sweep.mjs out/work/trial344 out/work/witness344.json
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {Matrix4,Triangle,Vector3} from 'three';
import {sha,digest} from './locker-night.mjs';
import {mounted,swung} from './comfort-release.mjs';
import {modes,plan} from './pa-check.mjs';
import {partition,verifyWood,fixture,plaster} from './pa-wood.mjs';
import {cast} from './case-rays.mjs';

const [dir,receipt,...rest]=process.argv.slice(2),eq=assert.deepEqual;
eq(rest,[]);
const home=resolve('out/work');
for(const p of [dir,receipt])eq(dirname(resolve(p)),home);
const bytes=read(receipt),data=JSON.parse(bytes),source=await plan(dir,mounted);
eq([data.game,data.tree,data.old],[mounted.game,mounted.tree,swung.game]);
const {leaf,fixed}=partition(source.wood.triangles);
eq([leaf.length,fixed.length],[238,88]);
const bounds=data.visits['new-quest'].seat.bounds;
const contact=fixture(source.m.pkg,source.rooms.sculpture,bounds);
console.log('STATIC MOUNT',JSON.stringify(contact));
const parts=[fixed,leaf].map((triangles,i)=>({
  id:i?'leaf':'carcass',geom:{vertices:triangles.flat().flatMap(v=>v.toArray()),indices:null}
}));
// room.py: amp_cupboard. Use the outside edge of the frame, not the
// forward extent of the brass handle, and a 3 mm gap above/below.
const x=Math.max(...leaf.flat().map(v=>v.x)),z=Math.max(...leaf.flat().map(v=>v.z));
const X=.15+.26+.020+.002,Z=36.9+.60/2-.003+.0015;
assert(Math.abs(x+.002-X)<1e-5&&Math.abs(z+.0015-Z)<1e-5);
const axis=new Vector3(X,0,Z),identity=new Matrix4().toArray();
const angles=Array.from({length:19},(_,i)=>i*5);
const matrix=deg=>{
  if(deg===0)return identity;
  const turn=new Matrix4().makeTranslation(X,0,Z)
    .multiply(new Matrix4().makeRotationY(-Math.PI*deg/180))
    .multiply(new Matrix4().makeTranslation(-X,0,-Z));
  assert(axis.clone().applyMatrix4(turn).distanceTo(axis)<1e-9);
  // The knob side must go out into the room, not through the cupboard.
  assert(new Vector3(x,1.55,36.603).applyMatrix4(turn).x>x);
  return turn.toArray();
};
// A few sampled angles can miss a near pass between two poses. Bound
// the distance over the continuous turn and actually attain the bound
// with an edge of the indexed mesh. A triangle's horizontal radius
// from the hinge cannot exceed the largest radius of its vertices.
// If a point on that rim at eye height aligns with the eye during
// this quarter turn, the difference of the radii is the minimum.
const radius=v=>Math.hypot(v.x-X,v.z-Z);
const bearing=v=>Math.atan2(v.z-Z,v.x-X);
const outer=Math.max(...leaf.flat().map(radius));
const faces=leaf.map(t=>new Triangle(...t));
function separation(from){
  const eye=new Vector3(...from),lower=radius(eye)-outer;
  assert(lower>0,'eye not outside the swept radius; recalculate the bound');
  const distance=deg=>{
    const local=eye.clone().applyMatrix4(new Matrix4().fromArray(matrix(deg)).invert());
    const hit=new Vector3();
    return Math.min(...faces.map(t=>t.closestPointToPoint(local,hit).distanceTo(local)));
  };
  const keyAngles=[0,22.5,45,67.5,90],at=keyAngles.map(distance);
  assert(at.every(d=>d>=lower-1e-9));
  for(const t of leaf)for(let j=0;j<3;j++){
    const a=t[j],b=t[(j+1)%3];
    if(a.y===b.y)continue;
    const f=(eye.y-a.y)/(b.y-a.y);
    if(f<0||f>1)continue;
    const p=a.clone().lerp(b,f);
    if(Math.abs(radius(p)-outer)>1e-9)continue;
    const turn=(bearing(eye)-bearing(p))*180/Math.PI;
    if(turn<0||turn>90)continue;
    const nearest=p.clone().applyMatrix4(new Matrix4().fromArray(matrix(turn)));
    assert(Math.abs(nearest.distanceTo(eye)-lower)<1e-9);
    // Independent nearest-point query against every face at that angle.
    assert(Math.abs(distance(turn)-lower)<1e-9);
    return {keyAngles,at,minimum:lower,turn,nearest:nearest.toArray(),edge:[a.toArray(),b.toArray()]};
  }
  assert.fail('no edge proves the continuous lower bound at this eye');
}
const cache=new Map(),views={};
for(const view of modes){
  const v=data.visits['new-'+view];eq(dirname(resolve(v.dir)),home);
  const raw=read(join(v.dir,'session.json.gz'));eq(sha(raw),v.session);
  const a=JSON.parse(gunzipSync(raw,{maxOutputLength:8e6}));
  eq([a.release,a.view,a.served,a.errors,a.query.seed],[mounted,view,mounted.js,[],54]);
  eq(verifyWood(a,source.wood),v.wood);
  const first=a.frames[0],{piece,views:cameras}=first.state;
  eq([first.tag,first.raw,piece.matrix[12]<.2],['red',v.images.red,true]);
  eq(plaster(a.history,piece.matrix,source.wall,source.wood),v.seat);
  eq(v.seat.bounds,bounds);
  for(const frame of a.frames){
    eq(frame.state.views,cameras);eq(frame.state.piece.matrix,piece.matrix);
  }
  for(const [eye,c] of cameras.entries()){
    const who=cameras.length===1?view:view+'-glove-'+['left','right'][eye]+'-eye';
    const {width,height}=v.size,screen={...c,width:width/cameras.length,height};
    const base=data.comparisons[who].current.red.light.report;
    // Viewports are relative to one eye, even for the right framebuffer.
    eq(c.viewport,[eye*screen.width,0,screen.width,height]);
    const key=digest([screen,piece.matrix]);
    if(!cache.has(key)){
      const rows=angles.map(deg=>{
        const wood=[{id:'carcass',side:0,world:identity},{id:'leaf',side:0,world:matrix(deg)}];
        const {report:r}=cast(screen,{...piece,wood},parts);
        if(!deg)eq(r,base,'closed projection must reproduce the live test exactly');
        eq([r.bounds,r.sampled],[base.bounds,base.sampled]);
        eq(r.clear+(r.blocked.leaf??0),r.sampled);
        return r.clear;
      });
      cache.set(key,{base,rows});
    }
    const result=cache.get(key);eq(base,result.base);
    const from=c.world.slice(12,15),gap=separation(from);
    views[who]={from,samples:base.sampled,clear:result.rows,gap};
    console.log('OAK ONLY',who,'of',base.sampled,'clear by angle',result.rows.join(','));
    console.log('PLANNED EYE GAP',who,'from',from.join(','),'min mm',gap.minimum*1000,
      'at degrees',gap.turn,'quarter-turn steps mm',gap.at.map(d=>(1000*d).toFixed(2)).join(','));
  }
}
source.m.pkg.site.clean();
eq(Object.keys(views).length,6);
console.log('HYPOTHETICAL, NOT A RENDER. Axis x,z',X,Z,'degrees out',angles.join(','));
console.log('LIGHT SIGHTLINE PLAN',digest({input:sha(bytes),contact,angles,axis:[X,Z],views}));
