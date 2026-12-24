// R670. Second stereo read without loading the simulator, tape generator,
// cloud decoder or first pixel meter. Check the physical evidence for the
// two outcomes, including whether the different words appear in BOTH eyes.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import sharp from 'sharp';
import {evidence} from './shrine-guards.mjs';
import {count} from './lattice-guards.mjs';
const eq=assert.deepStrictEqual,n=640,modes=['probe','rush','hold','open'];
const rev='4fba1ddfbad12b6c7bd16346b87737934d281e48';
const lens=l=>new Matrix4().fromArray(l.proj).multiply(new Matrix4().fromArray(l.view).invert());
const changed=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const strong=(a,b,i)=>Math.abs(a[i]+a[i+1]+a[i+2]-b[i]-b[i+1]-b[i+2])>9;
const index=(e,x,y)=>3*((y*2+e)*n+x);

// Independent inverse projection: intersect a near-to-far ray with the
// local plane of the strip, instead of solving its forward homography.
// Test the second quarter of the strip where the work order is drawn.
function compareStrip(left,right,images,side){
  const {s,live}=left,{world,size}=s.draw.faces.strip;
  eq(size,[.24,.03]);eq(s.draw.faces.strip,right.draw.faces.strip);
  const unproject=lens(s.draw.eyes[side]).multiply(new Matrix4().fromArray(world)).invert();
  const near=new Vector3(),far=new Vector3(),b=images.get('live'),bare=images.get('bare');
  const missing=images.get('noTablet');
  assert(bare&&missing);
  let dots=0,delta=0,ink=0,visible=0,bright=0,first=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const u=2*(x+.5)/n-1,v=1-2*(y+.5)/n;
    near.set(u,v,-1).applyMatrix4(unproject);
    far.set(u,v,1).applyMatrix4(unproject);
    const f=near.z/(near.z-far.z);
    if(!(f>=0&&f<=1))continue;
    near.lerp(far,f);
    if(Math.abs(near.x)>=size[0]/2||near.y<=0||near.y>size[1]/2)continue;
    const i=index(side,x,y);
    if(near.y>size[1]/4){first+=+strong(live,b,i);continue;}
    dots++;delta+=+strong(live,b,i);
    ink+=+changed(b,bare,i);
    if(changed(b,missing,i)){
      visible++;
      bright+=+(Math.max(b[i],b[i+1],b[i+2])>=128);
    }
  }
  // Rendering a changed strip does not guarantee human legibility.
  const part=right.q.eyes[side].strip.parts[1];
  eq([dots,ink,visible,bright],[part.pixels,part.ink,part.visible,part.bright]);
  assert(delta>0&&bright>0);
  return {first,dots,delta,ink,visible,bright};
}

// Not an isolated handle render: the fingers close too. Compare 17x17
// pixels about the projection of the gripped model with the same hand
// path, lamp and view in the open-hand run, WITHOUT the floating words.
function handleRegion(a,b,side){
  const p=new Vector3(...a.r.lever.handle).applyMatrix4(lens(a.s.draw.eyes[side]));
  assert(p.z>=-1&&p.z<=1);
  const x=Math.floor((p.x+1)*n/2),y=Math.floor((1-p.y)*n/2);
  let different=0;
  for(let v=y-8;v<=y+8;v++)for(let u=x-8;u<=x+8;u++){
    assert(u>=0&&u<n&&v>=0&&v<n);
    different+=+strong(a.bare,b.get('bare'),index(side,u,v));
  }
  return [x,y,different];
}

// A live hunter can be outside the player's field of view. Use the
// actual view matrices, not a bearing from a smoothed game waypoint.
// Root and bulb are points, not a bounding box: retain the projected
// head area and the independently counted body pixels alongside them.
export function bearings(s,record){
  return s.draw.eyes.map(({view,proj},side)=>{
    eq([proj[0],proj[8],proj[11]],[1,0,-1]); // horizontal limits ±45°
    const eye=new Matrix4().fromArray(view).invert();
    const angle=point=>{
      const {x,z}=new Vector3(...point).applyMatrix4(eye);
      return +(Math.atan2(x,-z)*180/Math.PI).toFixed(2);
    };
    const [body,bulb,area]=record[side+1];
    return [angle(s.source.root),angle(s.source.bulb),area,body[1],body[3],bulb[1]];
  });
}
export async function check(){
  sharp.cache(false);sharp.concurrency(1);
  const {visit,decode,book,finish}=evidence(517,'fuse',rev,modes);
  const held=new Map(),seen=[],control=[],exits=[],cuts=[],evidenceRows=[],sight=[];
  let frames=0,body=null;
  for(const [i,mode] of modes.entries()){
    const v=visit(i);
    eq([v.first.seed,v.first.night],[12,1]);
    const late=i>=2;
    if(i){
      const log=v.log.filter(r=>r.game.steps>0&&!r.catch?.steps);
      const exit=log.find(r=>r.game.phase==='exiting'),free=log.find(r=>r.i>exit.i&&r.game.phase==='free');
      const push=log.find(r=>r.cur?.mode==='out'&&r.cur.spent);
      const before=v.log[push.i-1],heldMM=r=>Math.round(1000*r.cur.d);
      const shift=late?600:0;
      eq([heldMM(before),before.cur.spent,heldMM(push),push.cur.spent,push.pulses,
          push.game.steps,exit.game.steps,free.game.steps,free.t],
         [149,false,150,true,2,5249+shift,5251+shift,5296+shift,late?98.25:88.25]);
      const times=log.filter(r=>r.controls.left.buttons[4]).map(r=>r.game.steps);
      eq(times,late?[5055,5222,7089]:[5055,5222]);
      const fixes=log.filter(r=>r.alerts[0]?.fixedAt>=0);
      if(mode==='hold'){
        eq([fixes[0].game.steps,fixes[0].alerts[0].fixedAt,fixes[0].alerts[0].worked],[7006,116.75,3]);
        const atTop=log.find(r=>r.game.steps===6991);
        assert(atTop.lever.under>.03&&fixes[0].lever.under<.03);
        eq([atTop.lever.use,atTop.alerts[0].worked],[false,2.75]);
      }else eq(fixes,[]);
      const w=v.beats.at(-1).witness;
      exits.push([mode,push.game.steps,free.game.steps,free.t,w.t,w.mode,w.direct]);
      if(late){
        // Compare real installed readings, not the intended packet list.
        const state=log.map(r=>[r.game.steps,r.head,r.grasp,r.game.x,r.game.z,r.game.torch,
          r.game.tablet,r.game.phase,r.actors,r.controls.left.buttons[1]]);
        if(mode==='hold')body=state;
        else{
          eq(state.length,body.length);
          const changed=[];
          for(const [j,row] of state.entries()){
            eq(row.slice(0,-1),body[j].slice(0,-1));
            if(row.at(-1)!==body[j].at(-1)){
              eq([body[j].at(-1),row.at(-1)],[1,0]);changed.push(row[0]);
            }
          }
          eq([changed.length,changed[0],changed.at(-1)],[48,6788,7038]);
        }
      }else eq([v.interruption.t,v.interruption.result.caughtBy],[93.75,'lamp']);
    }
    for(const s of v.shots){
      const q=book.views[seen.length],r=v.log[s.index],k=s.step,id=[mode,k,s.age??0];
      eq([q.m,q.k,q.age,q.t,q.phase,q.live,q.cover,q.room,q.root,q.mode],
        [...id,r.t,r.phase,s.frames[0].rgb,r.game.phase,r.player.room,s.source.root,r.actors[1].mode]);
      const images=await decode(mode,s);frames+=images.size;
      for(const key of ['held','again'])assert(images.get(key).equals(images.get('live')));
      const record=[id,...[0,1].map(e=>count(images,e,s,q,false))];
      seen.push(record);
      if(record.slice(1).every(r=>!r[5]))cuts.push(id);
      if(mode==='rush'&&k>=5501&&(s.age??0)<=6||mode==='hold'&&k>=6738){
        const both=bearings(s,record);
        for(const [root,light,area,body,face,glow] of both){
          if(mode==='hold'){
            assert(root>90&&light>90);eq([area,body,glow],[0,0,0]);
          }else if(k<=5581){
            assert(root>0&&root<45&&light>0&&light<45&&area&&body);
            if(k===5581)assert(face&&glow);
          }else if(s.age===6){
            assert(root>45&&area&&body&&face);
          }else{
            assert(root>45&&light>45);eq([area,body,glow],[0,0,0]);
          }
        }
        sight.push([id,...both]);
      }
      if(!late||![6738,6788,6898,6991,7089,7119].includes(k))continue;
      if(mode==='hold'){
        held.set(k,{s,r,live:images.get('live'),bare:images.get('bare')});continue;
      }
      const a=held.get(k);
      eq([s.draw.eyes,r.grasp,r.t,s.source],[a.s.draw.eyes,a.r.grasp,a.r.t,a.s.source]);
      eq([r.lever.held,r.lever.share,r.alerts[0].worked,r.alerts[0].fixedAt],[false,0,0,-1]);
      control.push([k,images.get('live').equals(a.live),a.r.lever.value,r.lever.value]);
      if(k===6898||k===6991)evidenceRows.push([k,...[0,1].map(e=>handleRegion(a,images,e))]);
      if(k===7119){
        eq([a.s.draw.strip[0],a.s.draw.strip[1],s.draw.strip[1]],
          [s.draw.strip[0],'Nothing broken right now.','Broken: Breaker (Plant room)']);
        evidenceRows.push([k,...[0,1].map(e=>compareStrip(a,{draw:s.draw,q},images,e))]);
      }
    }
  }
  eq([seen.length,book.views.length,control.length],[53,53,6]);
  eq(cuts,[['rush',5251,0],['rush',5295,0],['rush',5626,85]]);
  const files=finish(frames);
  eq(sight.length,18);
  console.log('Bearings',JSON.stringify(sight));
  console.log('Outcomes',JSON.stringify({exits,cuts,control,evidenceRows}));
  const hash=createHash('sha256').update(JSON.stringify({seen,control,exits,evidenceRows})).digest('hex');
  console.log('Independent eyes',seen.length,frames,files,hash);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await check();
