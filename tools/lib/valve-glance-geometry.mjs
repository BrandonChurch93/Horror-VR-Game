// R645 -> R646. Offline geometry only. No new drawing, no game state edit.
// Run from the R645 checkout; use the recorded texture, not a replacement font.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {Matrix4,Scene,Vector3,Vector4,Quaternion,Euler} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {makeWords} from '../../src/xr/words.js';
import {rules,hash,sha} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {readInk,crop} from './valve-glance-pixels.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {evidence,recorded} from './valve-glance-evidence.mjs';

const eq=assert.deepStrictEqual,rad=Math.PI/180,vec=(...a)=>new Vector3(...a);
const M=()=>new Matrix4(),Q=()=>new Quaternion(),sign=[-1,1],one=vec(1,1,1);
const {prompt,sooner,dock}=XR.words,T=XR.tablet,feed=rules.stage.feed;
const extra=feed.tiles.tall+2*feed.tiles.gap-.016;
const width=.26,height=.24*feed.height/feed.width+.05+extra;
const size=[prompt.width,prompt.height],slabOffset=M().makeTranslation(0,extra/2,-.005);
const xyz=o=>vec(o.x,o.y,o.z);
const world=e=>M().fromArray(e.proj).multiply(M().fromArray(e.view).invert());
const delta=(a,b)=>Math.max(...a.map((x,i)=>Math.abs(x-b[i])));
const num=x=>+x.toFixed(6);

// The board position does not use the rasterizer. A stub lets the game's
// own makeWords run in Node. Its output texture is *never* used as evidence.
function boards(){
  const noop=()=>{},g={clearRect:noop,fillText:noop,strokeText:noop,measureText:()=>({width:1})};
  assert(!('document' in globalThis));
  globalThis.document={createElement:name=>{eq(name,'canvas');return {getContext:()=>g};}};
  try{return makeWords({scene:new Scene()});}finally{delete globalThis.document;}
}

// Between saved images the log holds the true eye midpoint, orientation
// and separation, not the two individual transforms. Check reconstructed
// bounds on EVERY presented pose against the game's rounded bounds.
function lenses(r,proj){
  const h=r.head,q=Q().setFromEuler(new Euler(h.pitch*rad,h.yaw*rad,h.roll*rad,'YXZ'));
  return sign.map(s=>{
    const x=vec(s*h.eyesApart/2,0,0).applyQuaternion(q).add(xyz(h));
    return {proj,view:M().compose(x,q,one).toArray()};
  });
}

// Independent reconstruction of the holder in hands.js for these tracks.
// The tablet follows the logical left grip, even when the light swaps.
function slabAt(r,up){
  eq([r.fit.floor,r.onGlove],[null,true]);
  const h=vec().fromArray(r.controls.head),q=Q().fromArray(r.controls.head,3),inv=q.clone().invert();
  const off=vec().fromArray(r.fit.inRig.left).add(vec(0,T.up,0)).sub(h).applyQuaternion(inv);
  off.z=Math.min(off.z,-T.near);
  const limit=Math.tan(T.inside*rad),rot=Q(),c=vec();
  const fits=k=>{
    c.set(off.x*k,off.y*k,off.z).applyQuaternion(q).add(h);
    rot.setFromRotationMatrix(M().lookAt(h,c,vec(0,1,0)));
    for(const x of sign)for(const y of sign){
      const a=vec(x*width/2,y*height/2,0).applyQuaternion(rot).add(c).sub(h).applyQuaternion(inv);
      if(a.z>-.05||Math.max(Math.abs(a.x)+T.eyes/2,Math.abs(a.y))>-a.z*limit)return false;
    }
    return true;
  };
  if(!fits(1)){
    let lo=0,hi=1;
    for(let i=0;i<12;i++){const k=(lo+hi)/2;if(fits(k))lo=k;else hi=k;}
    assert(fits(lo));
  }
  const rig=M().makeRotationY(r.rig.yaw*rad).setPosition(xyz(r.rig));
  const centre=rig.multiply(M().compose(c,rot,one));
  const raised=centre.clone().multiply(slabOffset);
  const moving=centre.multiply(M().makeTranslation(0,-.3*(1-up),0))
    .multiply(M().makeRotationX(-.9*(1-up))).multiply(slabOffset);
  return {raised,moving};
}
function corners(m){
  const a=[];
  for(const x of sign)for(const y of sign)for(const z of sign)
    a.push(vec(x*width/2,y*height/2,z*.004).applyMatrix4(m).toArray());
  return a;
}
function placement(eyes,slab){
  const see=eyes.map(e=>({m:world(e),x:1/e.proj[0],y:1/e.proj[5]}));
  const h=vec();for(const e of eyes)h.add(vec().fromArray(e.view,12));
  const whole=(pts,lim)=>pts.every(p=>see.every(({m})=>{
    const v=new Vector4(...p,1).applyMatrix4(m);
    return v.w>0&&Math.max(Math.abs(v.x),Math.abs(v.y))<=lim*v.w;
  }));
  return {head:h.multiplyScalar(.5).toArray(),slab:corners(slab.raised),moving:corners(slab.moving),see,whole};
}
function capture(log,shots,turn){
  const s=boards(),proj=shots[0].draw.eyes[0].proj;
  const rows=log.filter(r=>r.board&&r.inside&&r.game.focus?.kind==='job'&&r.game.focus.i===3);
  eq([rows.length,rows[0].game.steps,rows.at(-1).game.steps],[128,6911,7290]);
  eq(log[log.indexOf(rows[0])-1].prompt,null);
  const out=[],original=turn===prompt.turnAway;
  assert(!Object.hasOwn(sooner,'J4'));
  // Isolated Node process only. Keep original branch unmodified for the
  // control, restore the in-memory setting even on a failed assertion.
  if(!original)sooner.J4=turn;
  let up=0,maxError=0;
  try{
    for(const [i,r] of rows.entries()){
      const k=r.game.steps,b=r.fit.body,t=shots.find(q=>q.step===k);
      const eyes=t?.draw.eyes??lenses(r,proj);
      if(i)eq(log[log.indexOf(rows[i-1])+1],r);
      for(let j=0;j<r.controls.n;j++){
        up+=((r.game.tablet?1:0)-up)*.25;
        if(!r.game.tablet&&up<.01)up=0;
      }
      const slab=up?slabAt(r,up):null;
      if(t){
        eq(!!slab,t.draw.drawn);
        if(slab){
          const d=delta(slab.moving.elements,t.draw.faces.slab.world);
          assert(d<1e-5,'slab '+k+' '+d);maxError=Math.max(maxError,d);
        }
      }
      s.dockAt(slab?placement(eyes,slab):null);
      s.frame({prompt:{lines:[{text:r.prompt}]},head:[b.hx,b.eye,b.hz],yaw:b.look*rad,about:'J4'});
      const board=s.boards.small;
      board.mesh.updateMatrixWorld();
      const face={size,world:board.mesh.matrixWorld.toArray()};
      const both=eyes.map(l=>plane(l,face,1));
      if(original){
        const d=delta(face.world.slice(12,15),xyz(r.board).toArray());
        assert(d<1e-5,'board '+k+' '+d);maxError=Math.max(maxError,d);
        if(t){
          const err=delta(face.world,t.draw.board.world);
          assert(err<1e-5,'signed pose '+k+' '+err);maxError=Math.max(maxError,err);
        }
        for(const [j,p] of both.entries()){
          const a=r.inside[j],bounds=[a.across[0],a.down[0],a.across[1],a.down[1]];
          assert(a.ahead&&a.whole===(p.worst<=1)&&delta(p.box,bounds)<.00051,'eye '+j+' at '+k);
        }
      }
      out.push({k,t,eyes,face,yaw:board.yaw,docked:!!board.docked,up:!!slab,
        margin:Math.min(...both.map(a=>(1-a.worst)/2))});
    }
  }finally{if(!original)delete sooner.J4;}
  return {rows:out,error:maxError};
}

// Direct projection of saved fill centres only, not a colour count or a
// promise of visibility. Where the tablet lies below the glyphs, test
// the actual quadrilateral, not just its bounding box. Count a sample
// once per face. A hit doesn't imply a hit on a specific printed letter.
function occupied(eye,lens,face,t,ink){
  const out={picture:0,strip:0,tiles:0};
  if(!t.draw.drawn)return out;
  const P=world(lens).multiply(M().fromArray(face.world));
  const faces=Object.keys(out).filter(k=>t.draw.calls.some(([name,i])=>name===k&&i===eye))
    .map(k=>[k,plane(lens,t.draw.faces[k],1)]);
  const p=new Vector4();
  for(const row of ink.rows)for(const [x,y] of row.pts){
    p.set(((x+.5)/ink.w-.5)*size[0],(.5-(y+.5)/ink.h)*size[1],0,1).applyMatrix4(P);
    const u=.5*p.x/p.w,v=-.5*p.y/p.w;
    if(Math.max(Math.abs(u),Math.abs(v))>.5)continue;
    for(const [k,f] of faces)if(f.inside(u,v))out[k]++;
  }
  return out;
}
// Like R640, compare the four projected edges independently. In these
// recordings the available regions are the two rows of light fill. Keep
// cropped originals out of the shortest-ratio result.
function lengths(lens,face,ink){
  const P=world(lens).multiply(M().fromArray(face.world));
  const point=(x,y)=>{
    const p=new Vector4((x/ink.w-.5)*size[0],(.5-y/ink.h)*size[1],0,1).applyMatrix4(P);
    assert(p.w>0);return [p.x/p.w,p.y/p.w];
  };
  return ink.rows.map(({pts})=>{
    let l=ink.w,r=0,t=ink.h,b=0;
    for(const [x,y] of pts){
      l=Math.min(l,x);r=Math.max(r,x+1);t=Math.min(t,y);b=Math.max(b,y+1);
    }
    const corners=[point(l,t),point(r,t),point(r,b),point(l,b)];
    return corners.map(([x,y],i)=>{
      const [u,v]=corners[(i+1)%4];return Math.hypot(u-x,v-y);
    });
  });
}

// Project the centre of each strong pixel of the measured threat and
// wheel, and each red pixel of the lamp area, back into the same saved
// texture. This is NOT the filtered result of drawing the new placement.
function risk(n,e,ink,t,a,b,raw,stats){
  const head=new Uint8Array(n*n),mask=new Uint8Array(ink.w*ink.h);
  for(const [start,count] of t.head[e])head.fill(1,start,start+count);
  for(const row of ink.rows)for(const [x,y] of row.pts)mask[y*ink.w+x]=1;
  const plots=[a,b].map(face=>plane(t.draw.eyes[e],face,n));
  const range=stats.lamp.box;
  const hit=[[0,0,0],[0,0,0]],totals=[0,0,0],rgb=raw.bare;
  const strong=(i,omit)=>Math.abs(rgb[i]-omit[i]+rgb[i+1]-omit[i+1]+rgb[i+2]-omit[i+2])>9;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x);
    const enemy=head[y*n+x]&&strong(i,raw.bareEnemy),wheel=strong(i,raw.bareRim);
    const red=!!range&&x+.5>=range[0]&&x+.5<range[2]&&y+.5>=range[1]&&y+.5<range[3]&&
      rgb[i]>=128&&rgb[i]>=2*rgb[i+1]&&rgb[i]>=2*rgb[i+2];
    if(!enemy&&!wheel&&!red)continue;
    totals[0]+=+enemy;totals[1]+=+wheel;totals[2]+=+red;
    for(const [j,p] of plots.entries()){
      const uv=p.inside(x,y);
      if(!uv||!mask[Math.floor(uv[1]*ink.h)*ink.w+Math.floor(uv[0]*ink.w)])continue;
      hit[j][0]+=+enemy;hit[j][1]+=+wheel;hit[j][2]+=+red;
    }
  }
  eq(totals,[stats.enemy.plain.headStrong,stats.rim.plain.strong,stats.lamp.withoutWords??0],
    'undisturbed colours '+t.step+' '+e);
  return hit;
}
async function compare(v,table,get){
  const base=capture(v.log,v.shots,prompt.turnAway),test=capture(v.log,v.shots,22);
  const saved=table.views.filter(t=>t.mode===v.mode);
  const exposures=[],edges=[],risks=[];
  for(const [i,a] of base.rows.entries()){
    const b=test.rows[i];eq(a.k,b.k);if(!a.t)continue;
    const t=a.t,ink=await readInk(t),source=saved.find(q=>q.k===a.k);
    eq(ink.seal,source.ink);
    const raw=await decode(t,v.eye,get);
    for(const [j,lens] of a.eyes.entries()){
      const q=source.eyes[j],hit=risk(v.eye,j,ink,t,a.face,b.face,raw,q);
      if(hit.flat().some(Boolean))risks.push([a.k,j,...hit]);
      const old=lengths(lens,a.face,ink),trial=lengths(lens,b.face,ink);
      for(const [row,d] of old.entries()){
        if(q.crop.runs[row].out)continue;
        for(const [line,x] of d.entries()){
          const ratio=trial[row][line]/x;assert(Number.isFinite(ratio)&&ratio>0);
          // The supplied eyes are square. Include both lengths in pixels
          // so a smaller projection can't pass as a better fit by itself.
          edges.push([num(ratio),a.k,j,row,line,num(x*v.eye/2),num(trial[row][line]*v.eye/2)]);
        }
      }
    }
    const evaluate=r=>r.eyes.map((lens,j)=>{
      const d={...t.draw,board:r.face};
      const c=crop(d,lens,v.eye,ink);
      if(r===a)eq(c.out,source.eyes[j].crop.out);
      const p=occupied(j,lens,r.face,t,ink);
      return [c.out,p.picture,p.strip,p.tiles];
    });
    exposures.push([a.k,evaluate(a),evaluate(b)]);
  }
  const report=({rows})=>({
    resets:rows.filter((r,i)=>i&&Math.abs(r.yaw-rows[i-1].yaw)>1e-6).map(r=>r.k),
    misses:rows.filter(r=>r.margin<0).length,min:num(Math.min(...rows.map(r=>r.margin))),
    raised:rows.filter(r=>r.up).length,docked:rows.filter(r=>r.docked).length
  });
  edges.sort((a,b)=>a[0]-b[0]);
  const size={samples:edges.length,min:edges[0],short:edges.filter(p=>p[0]<.99999).length,
    minWidth:edges.find(p=>p[4]%2===0),minHeight:edges.find(p=>p[4]%2===1),all:hash(edges)};
  return {mode:v.mode,poses:base.rows.length,maxError:base.error,base:report(base),test:report(test),size,risks,exposures};
}
export async function projection(folder,table){
  const data=evidence(folder,table);recorded(table,data);
  eq([prompt.turnAway,dock.raised,width,height],[35,[0,-.02,-.26],.26,.197]);
  const reports=[],receipt=JSON.parse(read(join(folder,'receipt.json')));
  eq(sha(read(new URL('../../src/xr/words.js',import.meta.url))),
    'a971be9f8b6f732fd907d5c851aa650d4d1e27543353592e8d71a6639d0465ce');
  eq(sha(read(new URL('../../src/xr/numbers.js',import.meta.url))),
    '0d30c0ea2b602954f236ed6e543b0b1d40e834ec6dd5bfc9dc3b4dfc0cf71014');
  for(const mode of ['left','right','tablet','swap']){
    const get=file=>{
      assert(/^(?:visit\.json\.gz|step-\d+-[a-zA-Z]+\.webp)$/.test(file));
      const x=read(join(folder,mode,file));eq([x.length,sha(x)],receipt.entries[mode+'/'+file]);
      return x;
    };
    const v=JSON.parse(gunzipSync(get('visit.json.gz')));
    const report=await compare(v,table,get);
    reports.push(report);console.log('Geometry',JSON.stringify(report));
  }
  console.log('Projection',hash(reports));
  return reports;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [folder,json,...flags]=process.argv.slice(2);
  if(flags.length)eq(flags,['--recorded']);
  const reports=await projection(folder,JSON.parse(read(json)));
  if(flags.length){
    eq(reports.map(r=>[r.poses,r.base.misses,r.test.misses,r.exposures.length]),
      [65,65,65,61].map(m=>[128,m,0,17]),'board poses');
    for(const r of reports){
      assert(r.exposures.every(([,a,b])=>b.every(([cut,feed,,buttons])=>!cut&&!feed&&!buttons)));
      assert(r.risks.every(([,,a,b])=>!a[0]&&!b[0]));
    }
    const [,,tab,swap]=reports;
    eq(tab.size.minWidth,[.741322,7203,1,1,0,62.652965,46.446002],'narrow timer row');
    eq(tab.size.minHeight,[.794096,7197,1,0,3,7.825392,6.214116],'short instruction row');
    eq(tab.exposures.find(([k])=>k===7164)[2][1],[0,0,52,0],'new strip contact');
    eq(swap.risks.filter(([k])=>k===7056).map(r=>r[3]),[[0,0,19],[0,0,22]],'early red contact');
    eq(hash(reports),'7fd22a90b98002170c6a108534ec7314962657dcf063ed1f6811569d1aa7cb8c');
    console.log('Verified original and 22 degree projection only, no trial render');
  }
}
