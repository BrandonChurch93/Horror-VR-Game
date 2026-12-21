// R512. The rejected lower lip: compare original head masks and restored
// RGB in each eye. The alternate board ABOVE the opening was a geometry
// test only. Use the real push in addition to the owner's open-hand test.
// node tools/lib/amphora-lip.mjs WALK PUSH [LIP SHOTS]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Box3,Ray,Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hash,sha} from './listener-walk.mjs';
import {camera} from './amphora-sight.mjs';
import {record,pick} from './egress-read.mjs';
import {unpack,score} from './van-xr-pixels.mjs';

const eq=assert.deepEqual,n=320,keys=[12125,12185,12245];
const subpixel=x=>+x.toFixed(3);
function project(r,board,e){
  const c=camera(r,e),b=board,xs=[],ys=[];
  eq([b.yaw,b.wall,b.wide,b.high],[0,'front',.375,.09375]);
  for(const i of [-1,1])for(const j of [-1,1]){
    const q=new Vector3(b.x+i*b.wide/2,b.y+j*b.high/2,b.z).project(c);
    assert(q.z>0&&q.z<1);
    xs.push(n*(q.x+1)/2);ys.push(n*(1-q.y)/2);
  }
  const m=Math.min(...xs),M=Math.max(...xs),t=Math.min(...ys),T=Math.max(...ys);
  return {corners:[m,t,M,T].map(subpixel),whole:m>=0&&M<=n&&t>=0&&T<=n,
    outside:M<=0||m>=n||T<=0||t>=n};
}

export function above(v){
  const hidden=v.log.filter(r=>r.game.phase==='hidden'&&r.player.hidden==='H17'&&r.board);
  const rows=hidden.map(r=>{
    const h=r.hide,b=r.board;
    // On the entry boundary the first words already exist, not the
    // exit grip. This is the only sample without the H17 handle.
    eq([h.i,h.look,b.z,r.edge?.code],[16,0,h.at[2],r.game.steps===11986?undefined:'H17']);
    const y=h.at[1]+h.over+h.soft.over+XR.words.inSpot.gap+b.high/2;
    const actual=[0,1].map(e=>project(r,b,e)),high=[0,1].map(e=>project(r,{...b,y},e));
    eq(actual.map(z=>z.whole),r.inside.map(x=>x.whole));
    return {k:r.game.steps,pitch:subpixel(r.head.pitch),held:r.edge?.held??false,
      tablet:r.tablet,button:r.game.tablet,whole:high.every(q=>q.whole),
      out:high.every(q=>q.outside),top:high.map(q=>q.corners[1]),bottom:high.map(q=>q.corners[3])};
  });
  const held=rows.filter(r=>r.held),tablet=rows.filter(r=>r.tablet),press=held.at(-1);
  eq(held.map(r=>r.k),Array.from({length:13},(_,j)=>17233+j));
  assert(held.every(r=>r.out&&Math.max(...r.bottom)<0));
  const lift=rows.find(r=>r.k===17056);
  assert(lift.button&&!lift.whole&&lift.top.every(t=>t < -38&&t > -40));
  const total=g=>({n:g.length,clip:g.filter(r=>!r.whole).length,out:g.filter(r=>r.out).length});
  return {hidden:total(rows),held:total(held),tablet:total(tablet),lift,press,proof:hash(rows)};
}

// A 3D intersection is not a text mask. Check the grey grip colour
// independently in those columns of the board in the original frame.
function across(r,b,e,pixels,reference){
  const cam=camera(r,e),{thick,long}=XR.way.bar;
  const obj=new Box3().setFromCenterAndSize(new Vector3(...r.edge.handle),new Vector3(thick,long,thick));
  const ray=new Ray(cam.position.clone()),p=new Vector3(),xs=new Set(),ys=new Set();
  const box=project(r,b,e),[l,t,u,d]=box.corners;
  assert(box.whole);
  let hit=0,grey=0,paint=0;
  const shape=new Set(),differences=new Set();
  for(let y=Math.floor(t);y<d;y++)for(let x=Math.floor(l);x<u;x++){
    if(x+.5<l||x+.5>u||y+.5<t||y+.5>d)continue;
    ray.direction.set((2*x+1)/n-1,1-(2*y+1)/n,0).unproject(cam).sub(ray.origin).normalize();
    if(!ray.intersectBox(obj,p))continue;
    hit++;shape.add(x);
    const k=3*(2*n*y+n*e+x);
    if(pixels.readUIntBE(k,3)===0x8a8f96){grey++;xs.add(x);ys.add(y);}
    if(reference&&reference.readUIntBE(k,3)===0x8a8f96&&pixels.readUIntBE(k,3)!==0x8a8f96){
      paint++;differences.add(x);
    }
  }
  return {corners:box.corners,hit,geometry:shape.size,grey,columns:xs.size,
    span:xs.size?[Math.min(...xs),Math.max(...xs)]:null,rows:ys.size,paint,different:differences.size};
}
async function compare(v,src,lip,extra){
  const a=JSON.parse(read(join(lip,'h17.json'))),report=JSON.parse(read(join(extra,'vr-291-h17-shots.json')));
  eq(a.game,'613012c1042b1e5044ab889f1eb485dfe41692d8');
  eq([a.commands,a.rules],[hash(v.log.map(r=>r.controls)),hash(v.beats)]);
  eq(report.source.sha256,'b4a56825f8025dfe687f59bbc3ff588d3f9ac9aabf6e4912bbe5bf34dd38cf8f');
  eq(report.shots.map(s=>s.step),keys);
  for(const [name,f] of Object.entries(report.files)){
    assert(/^step-(12125|12185|12245)(-xor1)?\.webp$/.test(name));
    const bytes=read(join(extra,name));
    eq([bytes.length,sha(bytes)],[f.bytes,f.sha256]);
  }
  const clips=[];
  for(const s of report.shots){
    const k=s.step,r=pick(v,k),ref=v.shots.find(o=>o.step===k);
    const info=a.rows.find(q=>q.step===k),b=info.board;
    eq([s.label,s.index,s.head,s.parts],[ref.label,ref.index,ref.head,ref.parts]);
    eq([s.frames.map(f=>f.mask),r.edge.held,r.t,r.player.hidden],[[false,true,false],false,Math.floor(k/60),'H17']);
    for(const f of s.frames){
      eq([f.rig,f.head,f.veil,f.edge,f.words,f.torch],[r.rig,r.head,r.veil,r.edge,r.lines,r.torch]);
      assert(Math.abs(f.hide.under-r.hide.under-.31)<1e-9);
      eq([f.hide.lip,f.hide.over,f.hide.at],[info.lip,r.hide.over,r.hide.at]);
    }
    const first=await unpack(ref,q=>read(join(src,q)),n);
    const next=await unpack(s,q=>read(join(q==='step-12185.webp'?lip:extra,q)),n);
    const side=images=>score(...images,n,s.head,r.rays).map(x=>
      [x.projected,x.inside,x.headStrong,x.changed,x.grid.changed,x.grid.meanDifference,x.grid.clears]);
    const before=side(first),after=side(next);
    eq(after.map(q=>[q[0],q[1],q[3]]),info.eyes.map(q=>[q.head,q.headSeen,q.listenerSeen]));
    const bar=[0,1].map(e=>across(r,b,e,next[0],first[0])),current=[0,1].map(e=>across(r,r.board,e,first[0]));
    const level=[0,1].map(e=>project({...r,head:{...r.head,pitch:0,yaw:0,roll:0}},b,e));
    eq(level.map(q=>q.whole),[true,false]);
    // The original board can cross the grip at its blank margin. Count
    // the CHANGED pixels on previously plain grey, not the box alone.
    assert(bar.every((q,i)=>q.grey>0&&q.paint>0&&q.geometry>current[i].geometry),JSON.stringify({bar,current}));
    clips.push({k,t:r.t,before,after,bar,current,level,frame:s.frames[0].image.rgb});
  }
  const mid=clips[1];
  eq(mid.before.map(q=>q[1]),[0,0]);eq(mid.after.map(q=>q[1]),[1855,1847]);
  return {trial:a.game,ownerVisit:report.source.sha256,commands:a.commands,rules:a.rules,clips};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [walk,push,lip,extra]=process.argv.slice(2);
  const orig=record(walk),back=record(push);
  eq(orig.record,'6f4b3703d6830db91072a4a7473e62ab79f3e980568ee1a9f2ea5d7e8bb7af3e');
  eq(back.record,'7528aebc6a6844a3e4746358e1c140ab3f220dddbbfce591c967afe18c0e713e');
  const result=above(back.data);
  console.log('Above',JSON.stringify(result));
  if(lip||extra){
    const both=await compare(orig.data,walk,lip,extra);
    console.log('Lip',JSON.stringify(both));
    console.log('Compared',hash([result,both]));
  }
}
