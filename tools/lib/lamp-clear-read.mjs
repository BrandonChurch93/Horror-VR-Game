// Lead 967. The original single photograph, both keyboard settings and
// real controller inputs in an emulated headset are different controls.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {Matrix4,Ray,Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {actorOf,round} from './creature-geometry.mjs';
import {nearLoss} from './creature-camera.mjs';
import {identify} from './lamp-jaw-shape.mjs';
import {traffic} from './lamp-jaw-read.mjs';
import {gl} from './xr-edge-pair.mjs';
import {wide,expected} from './report-route.mjs';
import {per,hz,plain,keySteps,routeSound,rules,C} from './catch-routes.mjs';
import {progress} from './catch-poses.mjs';
import {digest,sha} from './locker-night.mjs';
import {recessed} from './comfort-release.mjs';
import {seed,p,meta,trace,hit} from './lamp-jaw-route.mjs';
import {input,run,release,lower,schedule,pixel} from './lamp-clear-plan.mjs';

const eq=assert.deepEqual,stop=meta.body;
const close=(x,y,eps=2e-7)=>assert(Math.abs(x-y)<eps,x+' != '+y);
const point=(x,z,foot)=>assert(Math.hypot(x-foot[1],z-foot[2])<.001,'player at '+foot[0]);
const stamp=c=>({camera:c.camera,view:c.view,near:c.near,viewport:c.viewport});

function keyboard(r,original){
  const {end,frames}=r,{feet,rows}=end.trace;
  eq(r.input,digest(input));
  if(!original)eq([r.entry,r.device,r.p],[{base:0,number:1,history:0},null,p]);
  eq([end.start,end.stopped,end.transitions],[seed,true,[['night',1,0],['caught',1,stop],['title',1,stop]]]);
  eq([feet.length,rows.length],[stop,meta.batches]);
  eq(plain(feet.slice(0,stop+run+1)),trace.feet.slice(0,stop+run+1));
  eq(plain(rows.slice(0,-1)),trace.rows.slice(0,-1));
  for(let k=stop+run+1;k<stop;k++){
    const [step,x,z,pace,phase]=feet[k],old=feet[k-1],moving=k<=stop+release;
    eq([step,pace,phase],[k,moving?'run':'still','free']);
    close(Math.hypot(x-old[1],z-old[2]),moving?rules.player.run/hz:0,.001);
  }
  const lens=frames.find(f=>f.offset===2).pose.lenses[0];
  const target=rules.hand.crouch+(rules.hand.eye-rules.hand.crouch)*(.75**3+.75**4)/2;
  close(lens.camera[13],target);point(lens.camera[12],lens.camera[14],feet.at(-1));
  return rows;
}

function sticks(r,oracle){
  const {entry,end:{feed,changes,rows},frames}=r,{feet,rows:flat}=oracle.end.trace;
  eq(r.device,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq([r.p,r.input,entry.arrive,entry.torch,changes],[p,null,p.arrive,true,['title','night','caught','title']]);
  eq(rows.length,flat.length);
  const wait=XR.words.startAfter*hz;
  eq(feed.slice(0,3).map(v=>[v.n,v.down,v.phase]),[[0,false,'title'],[wait,false,'title'],[0,true,'night']]);
  let steps=0;
  for(const [j,f] of feed.entries()){
    const start=steps-wait;
    assert(Number.isInteger(f.n)&&f.n>=0&&f.n<=hz);steps+=f.n;
    eq(f.steps,steps);if(j)eq(f.pic,feed[j-1].pic+1);
    if(j<3)continue;
    const move=p.moves.find(m=>start>=m.from&&start<m.to);
    if(move)assert(start+f.n<=move.to);
    const sprint=start>=stop+run&&start<stop+release;
    if(sprint)assert(f.n>0&&start+f.n<=stop+release);
    eq(f.axes,sprint?[0,-1]:move?.axes??[0,0]);eq(f.down,false);
    eq(f.body,Math.min(steps-wait,stop));
    point(f.x,f.z,feet[Math.min(f.body,stop-1)]);
  }
  eq(steps,wait+stop+keySteps.return);
  for(const [i,v] of rows.entries()){
    const k=i*per,target=flat[i];
    eq(v.slice(0,5),target.slice(0,5));
    close(v[5][0],target[5][0],.001);close(v[5][1],target[5][1],.001);
    eq(v.slice(6,8),target.slice(6,8));point(v[8],v[9],feet[k]);if(i)eq(v[10],true);
  }
  // settle() advances the physical eye; rig(0) draws the PREVIOUS
  // offset. This remains true while catchOnHead follows the current body.
  // Test each one against the requested stick motion, not against the other.
  const top=frames[0].pose.lenses[0].camera[13];
  close(top,rules.hand.eye);
  const travel=top*(1-rules.hand.crouch/rules.hand.eye);
  const drop=k=>-travel*Math.max(0,Math.min(1,(k-lower)/(hz*XR.crouch.time)));
  for(const [i,{offset:k,controls:b,pose}] of frames.entries()){
    const previous=frames[i-1]?.offset;
    const held=k>run&&k<=release;
    eq(b.buttons,[held,previous===lower]);
    if(k<0)eq([b.pace,b.crouch,b.asked],[held?'run':'still',k>lower,k>lower]);
    if(k<keySteps.return){
      close(b.eye,top+drop(k));close(b.rig,drop(k-1));
    }
    if(!pose)continue;
    const [l,r]=pose.lenses.map(c=>c.camera.slice(12,15));
    close(l[1],r[1]);close(l[1],top+b.rig);
    point((l[0]+r[0])/2,(l[2]+r[2])/2,feet[Math.min(stop+k-1,stop-1)]);
    close(Math.hypot(...l.map((v,i)=>v-r[i])),.063,1e-6);
  }
  const height=k=>frames.find(f=>f.offset===k).controls.eye;
  assert(height(lower)>height(-1)&&height(-1)>height(0));
  close(frames.find(f=>f.offset===hit).controls.eye,rules.hand.crouch);
  return rows;
}

// Independent intersection at the original native pixel. Intersect all
// front-facing triangles in camera space before applying the near test.
function ray(a,c){
  const [x,y]=pixel,[,,w,h]=c.viewport;
  const inv=new Matrix4().fromArray(c.camera).invert(),v=new Vector3();
  const dir=new Vector3((2*(x+.5)/w-1)/c.view[0],(1-2*(y+.5)/h)/c.view[5],-1);
  const beam=new Ray(new Vector3(),dir.normalize()),hits=[];
  for(const {name,pts,tri} of a.geometry()){
    const eye=pts.map(t=>t.applyMatrix4(inv));
    for(const [i,j,k] of tri){
      if(beam.intersectTriangle(eye[i],eye[j],eye[k],true,v))hits.push({name,tri:[i,j,k],depth:-v.z});
    }
  }
  hits.sort((u,v)=>u.depth-v.depth);
  return {first:hits[0]??null,after:hits.find(t=>t.depth>=c.near)??null};
}

async function images(path,r,shots,cut,xr,original){
  const names=shots.map(k=>original?'duck':'step'+k);
  eq(r.photos.map(v=>v.name),names);
  eq(readdirSync(path).sort(),['visit.json.gz',...names.map(n=>n+'.webp')].sort());
  const photos=new Map();
  for(const [i,t] of r.photos.entries()){
    const k=shots[i],buf=read(join(path,t.name+'.webp')),im=sharp(buf),m=await im.metadata();
    eq([t.size,t.crop,t.length,t.stored],[r.size,null,buf.length,sha(buf)]);
    eq([m.format,m.width,m.height],['webp',r.size.width,r.size.height]);
    const rgb=await im.removeAlpha().raw().toBuffer();
    eq([sha(rgb),t.rgb],[t.full,t.full]);eq(rgb.every(n=>!n),k===cut);
    if(xr)eq([0,1].map(j=>gl(rgb,m.height,j)),r.frames.find(f=>f.offset===k).gl);
    photos.set(k,rgb);
  }
  return photos;
}

export async function readVisit(pkg,dir,key,oracle,dense=false){
  const path=join(dir,key),bin=read(join(path,'visit.json.gz')),r=JSON.parse(gunzipSync(bin));
  const original=key==='duck',xr=key==='stereo',wait=xr?XR.words.startAfter*hz:0;
  assert(!dense||!original);
  const plan=schedule(xr,dense),cut=plan.cut,shots=original?[2]:plan.shots;
  const offsets=original?[run,0,1,2,3,6,hit,cut,keySteps.return]:plan.offsets;
  traffic(r,key,pkg);
  const {site,summary}=pkg,{frames,parts,end}=r;
  const old=summary.game===recessed.game;
  if(original&&old)eq(sha(bin),'01c4fd45d6090c2c25c632cf45a5c41982d88914f45f8a0740ed72a1289342ac');
  const pictures=await images(path,r,shots,cut,xr,original);
  const rows=xr?sticks(r,oracle):keyboard(r,original),last=rows.at(-1);
  const {result:v}=end;
  eq([v.night,v.seed,v.reason,v.caughtBy,v.endT,v.jobsFixed,v.win,v.line],
    [1,seed,'caught',meta.who,meta.caught,0,false,expected(v).line]);
  eq(plain(last.slice(6,8)),trace.rows.at(-1).slice(6,8));
  const {shots:cue}=routeSound(last[7],meta.who);
  if(oracle){
    eq(v,oracle.end.result);
    if(!xr)eq(end,oracle.end);
  }
  const {buildCreatures}=await site.load('src/creatures/standins.js'),a=actorOf(buildCreatures,1);
  const {bits}=identify(a);eq([parts.ids,parts.geometry],[a.ids,bits]);
  eq(frames.map(f=>f.offset),offsets);
  const masks=[],records=[],fixed=[],approach=[];
  let witness,mask,owners;
  for(const f of frames){
    const {offset:k,phase,pose:t,gl:probe,...event}=f,before=k<0;
    eq([event.seed,event.steps,phase],[seed,stop+wait+k,before?'night':k<keySteps.return?'caught':'title']);
    close(f.alpha,xr?0:.5);
    if(phase==='caught')eq([f.t,f.body,f.caught.who,f.caught.far],[meta.caught,stop,'lamp',.63]);
    if(before)eq(f.body,stop+k);
    eq(f.black,Number(k>=cut&&phase==='caught'));eq(Boolean(t),k<cut);
    fixed.push({k,phase,event,cameras:t?.lenses.map(stamp)});
    if(!t)continue;
    eq(t.lenses.length,xr?2:1);
    a.at(t.transforms);eq(a.meshes.length,t.worlds.length);
    a.meshes.forEach((m,j)=>m.matrixWorld.toArray().forEach((v,i)=>close(v,t.worlds[j][i])));
    eq(t.bulb,t.worlds[a.meshes.indexOf(a.piece('bulb').mesh)]);
    if(!before){
      const u=progress(1,(k+f.alpha)/hz).u;
      close(t.transforms[0][7],1+(C.loom[1]-1)*u*u*(3-2*u));eq(t.spill,C.spill.candela);
    }
    for(const [eye,c] of t.lenses.entries()){
      const width=shots.includes(k)?wide.width:wide.width/4,height=shots.includes(k)?wide.height:wide.height/4;
      eq(c.viewport,xr?[eye*640,0,640,640]:[0,0,width,height]);
      eq([c.view[8],c.view[9],c.near],[0,0,.05]);
      const pos=c.camera.slice(12,15),head=a.meshes.indexOf(a.r.head);
      eq(c.draws.length,a.meshes.length);
      const inv=new Matrix4().fromArray(c.camera).invert();
      const z=a.geometry('world',[a.piece('head')])[0].values.map(v=>-v.applyMatrix4(inv).z);
      eq(z.filter(v=>v<c.near).length,c.clipped);close(Math.min(...z),c.minDepth);
      const distance=Math.hypot(...t.head.map((v,j)=>v-pos[j]));
      records.push([k,eye,round(pos[1]),round(distance),round(c.minDepth),c.clipped,c.draws[head]]);
      if(k>=hit){
        eq([c.draws[head],c.draws[a.meshes.indexOf(a.piece('jaw').mesh)],c.clipped],[1,1,0]);
      }
      if(k<0){
        // A frame from the approach cannot be certified by a catch
        // sweep. Check the last running, stopped and lowering samples
        // in their own poses, before the lunge has moved anything.
        if(dense||k!==run){
          const {removed,surface,summary:s}=nearLoss(a,c,xr,dense);
          approach.push({k,eye,dimensions:c.viewport.slice(2),sha:sha(removed),
            draws:c.draws[head],clipped:c.clipped,near:c.near,minDepth:c.minDepth,
            surface,lost:s.lost,counts:s.counts});
        }
        continue;
      }
      if(k>12&&k!==hit)continue;
      const {removed,at,surface,summary:s}=nearLoss(a,c,xr,dense);
      eq(removed.reduce((a,k)=>a+k,0),s.lost);
      masks.push({k,eye,dimensions:c.viewport.slice(2),sha:sha(removed),surface,...s});
      if(k===2&&!xr){
        eq(c.draws[head],1);mask=removed;owners=at;witness=ray(a,c);
        const {first,after}=witness;
        eq(at(...pixel),[first?.name??'none',after?.name??'none',!!first&&first.depth<c.near]);
        eq(mask[pixel[1]*width+pixel[0]],Number(!!first&&first.depth<c.near));
        if(old){
          eq([s.lost,s.extent,sha(removed)],[24202,[307,0,894,64],'8fa75d1b20a95b110ed8b22a64762cca788e77a7489d9ed7b03b49a872aa61b2']);
          eq(s.counts,{'head -> none':10785,'head -> upper neck':13417});
          eq([first.name,first.tri,after.name,after.tri],['head',[114,113,131],'upper neck',[20,22,21]]);
          close(first.depth,.032806714062891075,1e-10);close(after.depth,.20920141875714998,1e-10);
        }
      }
    }
  }
  const info={key,archive:sha(bin),game:summary.game,cut,steps:stop,requests:r.requests.length,
    path:digest({fixed,end,input:r.input}),model:digest(parts),cue,records,approach,masks,witness,
    photos:r.photos.map(t=>t.full),result:v.line};
  site.clean();
  return {r,pictures,mask,owners,info};
}
