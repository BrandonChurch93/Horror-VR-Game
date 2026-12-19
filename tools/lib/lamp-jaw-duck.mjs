// R475: Is there an ordinary, reachable catch where a low eye sees
// the head crossing the drawing plane? This is a negative control, not
// the unchanged R447 route. Keep both records when a failure is found.
// node tools/lib/lamp-jaw-duck.mjs play|read GAME OUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join,dirname,resolve} from 'node:path';
import {Matrix4,Ray,Vector3} from 'three';
import sharp from 'sharp';
import {inspectBuild} from './comfort-release.mjs';
import {visit} from './report-page.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {mount} from './catch-stage.mjs';
import {watchMouth} from './lamp-jaw-page.mjs';
import {cast,foot,listen,hz,per,sha,plain,keySteps,rules} from './catch-routes.mjs';
import {wide as size} from './report-route.mjs';
import {seed,meta,seq,trace,hit} from './lamp-jaw-route.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {nearLoss} from './creature-camera.mjs';
import {digest} from './locker-night.mjs';
import {identify} from './lamp-jaw-shape.mjs';

const [mode,dir,out,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(['play','read'].includes(mode)&&!extra.length);
for(const path of [dir,out])eq(dirname(resolve(path)),resolve('out/work'));
const key='duck',query={mode:'live',tier:'quest',seed,sound:0},who=meta.who;
const start=meta.body-1-per,run=8,down=meta.body-4,step=2;
const input=seq.map((s,i)=>i>=start&&i<start+run?{...s,pace:'run',move:[0,1]}:i>=down?{...s,crouch:true}:s);
const offsets=[-per-1,0,1,step,3,6,hit,keySteps.cut,keySteps.return];
eq([start,down,input.length],[3375,3387,3391]);
async function play(page,store){
  eq(await page.evaluate(title),[true,'statue',true,0]);
  await page.evaluate('window.__foot=('+foot+');window.__listen=('+listen+');void 0');
  await page.evaluate(mount,{hz,cast,...size});
  const parts=await page.evaluate(watchMouth,false);
  await page.evaluate(p=>window.__court.prepare(p),{seed,who,seq:input});
  await page.keyboard.press('Enter');
  const frames=[];
  for(const offset of offsets){
    const full=offset===step;
    const f=await page.evaluate(a=>window.__court.single(a),{offset,full});
    frames.push(f);
    if(full){
      await store(key,await page.screenshot({type:'png',timeout:60000}));
      eq(await page.evaluate(()=>window.__game.clock().steps),f.steps);
    }
  }
  const end=await page.evaluate(()=>window.__court.end());
  return {parts,frames,end,input:digest(input)};
}
if(mode==='play')await visit({dir,out,key,query,size,init:observePage,run:play});
const pkg=inspectBuild(dir),{site,files,summary}=pkg;
const path=join(out,key),archive=read(join(path,'visit.json.gz'));
const data=JSON.parse(gunzipSync(archive)),{identity:i,frames,end,photos,parts}=data;
eq([data.query,data.input,data.size,data.errors,data.bad],[query,digest(input),size,[],[]]);
eq([i.game,i.manifest,i.served],[summary.game,summary.manifest,files.get(site.asset).hash]);
for(const r of data.requests)eq([r.method,r.status,r.hash,r.rejected],['GET',200,files.get(r.key).hash,null]);
eq([photos.length,photos[0].name,photos[0].crop],[1,key,null]);
const buf=read(join(path,key+'.webp'));eq(sha(buf),photos[0].stored);
const rgb=await sharp(buf).removeAlpha().raw().toBuffer();
eq([rgb.length,sha(rgb)],[size.width*size.height*3,photos[0].full]);eq(photos[0].full,photos[0].rgb);
eq(frames.map(f=>f.offset),offsets);
eq(frames.map(f=>f.phase),['night',...offsets.slice(1,-1).map(()=>'caught'),'title']);
eq([end.result.reason,end.result.caughtBy,end.result.endT,end.stopped],['caught',who,meta.caught,true]);
eq(end.trace.feet.length,meta.body);eq(end.trace.rows.length,meta.batches);
// The route oracle already went through plain(). Apply the same seven
// decimal serialization here as in the standing walk, never to the lens.
eq(plain(end.trace.feet.slice(0,start+1)),trace.feet.slice(0,start+1));
eq(plain(end.trace.rows.slice(0,-1)),trace.rows.slice(0,-1));
eq(plain(end.trace.rows.at(-1).slice(-2)),trace.rows.at(-1).slice(-2));
const footwork=end.trace.feet.slice(start);
for(const [j,[k,x,z,pace,phase]] of footwork.entries()){
  eq([k,phase,pace],[start+j,'free',j>0&&j<=run?'run':'still']);
  const from=footwork[Math.max(0,j-1)];
  assert(Math.abs(Math.hypot(x-from[1],z-from[2])-(j>0&&j<=run?rules.player.run/hz:0))<.001);
}
const f=frames.find(v=>v.offset===step),c=f.pose.lenses[0];
eq([f.caught.who,f.t,f.body,f.black,frames.at(-2).black],[who,meta.caught,meta.body,0,1]);
eq(c.viewport,[0,0,size.width,size.height]);
eq([c.view[8],c.view[9],c.near],[0,0,.05]);
assert(Math.abs(f.alpha-.5)<1e-7);
const expected=rules.hand.crouch+(rules.hand.eye-rules.hand.crouch)*(.75**3+.75**4)/2;
assert(Math.abs(c.camera[13]-expected)<1e-7);
const {buildCreatures}=await site.load('src/creatures/standins.js'),a=actorOf(buildCreatures,1);
eq(a.ids,parts.ids);a.at(f.pose.transforms);
const index=a.meshes.indexOf(a.r.head);
eq([c.draws[index],parts.geometry[index].type],[1,'SphereGeometry']);
eq(f.pose.worlds[index],a.r.head.matrixWorld.toArray());
const inv=new Matrix4().fromArray(c.camera).invert();
const blocks=a.geometry('world').map(({pts,tri,name})=>({pts:pts.map(p=>p.applyMatrix4(inv)),tri,name}));
// Ray through the centre of a specific native pixel. Check EVERY face
// of this actor, front faces only, before and after the near-plane test.
// This is not a claim about whether a whole pixel looks wrong to a person.
function sample(col,row){
  const point=new Vector3(),ray=new Ray(new Vector3(),new Vector3(
    (2*(col+.5)/size.width-1)/c.view[0],(1-2*(row+.5)/size.height)/c.view[5],-1).normalize());
  const hits=[];
  for(const {pts,tri,name} of blocks)for(const [i,j,k] of tri){
    const p=ray.intersectTriangle(pts[i],pts[j],pts[k],true,point);
    if(p)hits.push({name,tri:[i,j,k],depth:-p.z});
  }
  hits.sort((a,b)=>a.depth-b.depth);
  const seen=hits.find(t=>t.depth>=c.near);
  const first=hits[0],n=3*(size.width*row+col);
  return {col,row,first,after:seen??null,cut:!!first&&first.depth<c.near,rgb:[...rgb.subarray(n,n+3)]};
}
const witness=sample(452,16),checks=[];
const {summary:loss,at,removed}=nearLoss(a,c);
eq(at(witness.col,witness.row),[witness.first?.name??'none',witness.after?.name??'none',witness.cut]);
// Compare the entire playing path and the exact set of native screen
// positions touched by the plane. Do not require the replacement surface
// (or its colour) to match: the old and new jaws are different meshes.
const {keep,keepMeshes,tree}=identify(a);
const same=frames.map(({pose,...clock})=>{
  if(!pose)return clock;
  const {worlds,transforms,lenses,...body}=pose;
  return {clock,body,worlds:keepMeshes(worlds),transforms:keep(transforms),
    lenses:lenses.map(({draws,...lens})=>({...lens,draws:keepMeshes(draws)}))};
});
eq(removed.length,size.width*size.height);
eq(removed.reduce((a,k)=>a+k,0),loss.lost);
eq(removed[witness.row*size.width+witness.col],Number(witness.cut));
console.log('Crouch route and cut mask',digest({query,size,input:data.input,end,tree,same}),sha(removed));
for(const frame of frames.filter(t=>t.pose&&t.offset>=0)){
  const lens=frame.pose.lenses[0];
  checks.push([frame.offset,lens.clipped,round(lens.minDepth)]);
}
console.log('DUCK',sha(archive),i.game,photos[0].full);
console.log('Run, stand, crouch',start,start+run,down,'eye',c.camera.slice(12,15),'far',f.caught.far);
console.log('Head [step, vertices behind plane, minimum depth]',JSON.stringify(checks));
console.log('Near',c.near,'witness',JSON.stringify(witness));
console.log('Lost at the actual plane',JSON.stringify(loss));
console.log(loss.lost?'R475 FAIL: visible-ray intersection nearer than the drawing plane':'R475 sample clear; full sweep still required');
site.clean();
// Store a complete visit even on defect. Distinguish this outcome from
// broken evidence or a failed assertion (exit 1).
process.exit(loss.lost?2:0);
