// R602. Check the fixed opening in the actual proposed modules. No game
// writes, renderer or creature. A clear pane is NOT a visibility result.
// node tools/lib/lintel-room.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Scene,Vector3,REVISION} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {makeHide} from '../../src/xr/hide.js';
import {makeBody as gameBody} from '../../src/game/body.js';
import {makeBody as rigBody} from '../../src/xr/body.js';
import {map,nav,world,rules,hash,sha} from './listener-walk.mjs';
import {start,boards,opacity} from './van-xr-pane.mjs';
import {proposal,over} from './lintel-source.mjs';
import {stockIntact} from './slat-live.mjs';
const eq=assert.deepStrictEqual,near=(a,b,t=1e-7)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=t,a+' vs '+b);
const [hide,numbers]=proposal(),moduleURL=src=>'data:text/javascript;base64,'+Buffer.from(src).toString('base64');
eq([hide.file,numbers.file,REVISION],['src/xr/hide.js','src/xr/numbers.js','187']);
const constants=moduleURL(numbers.text),settings=await import(constants);
const body=hide.text.replace("from 'three'","from '"+import.meta.resolve('three')+"'")
  .replace("from './numbers.js'","from '"+constants+"'");
const edit=await import(moduleURL(body));
const H=XR.hide,base={XR,makeHide},candidate={XR:settings.XR,makeHide:edit.makeHide};
const {over:added,...unchanged}=settings.XR.hide;
eq({...settings.XR,hide:unchanged},XR);eq(added,{spots:{H14:over}});
const free=new Uint8Array(read('data/free.u8')),spots=gameBody({map,rules,nav,free,sight:world.sight}).hides;
const spot=spots.find(s=>s.code==='H14'),{x,eye,z}=spot;
eq([spots.length,new Set(spots.map(p=>p.code)).size,spot.i,x,eye,z,spot.kind],[23,23,13,16.2,1.48,39,'shut']);
const a=start(base),b=start(candidate);
const raw=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
function shape(m){
  const {attributes:{position:p,color:c},index}=m.geometry;
  eq([p.itemSize,c.itemSize,c.count,index.itemSize],[3,4,p.count,1]);
  const material=m.material,props=['vertexColors','transparent','depthTest','depthWrite','fog','toneMapped','side'];
  return {xyz:sha(raw(p.array)),rgba:sha(raw(c.array)),triangles:sha(raw(index.array)),
    pose:m.matrixWorld.toArray(),order:m.renderOrder,params:props.map(k=>material[k])};
}
const changed=new Set(),rows=[],old=.2301980963936881;
const sequence=[...spots,...[...spots].reverse(),...[1,13,12,13,1,13].map(j=>spots[j])];
for(const p of sequence){
  a.place(p);b.place(p);
  eq([a.wayOut(p),a.lookOut(p),a.aim(p)],[b.wayOut(p),b.lookOut(p),b.aim(p)]);
  const m=shape(a.mesh),n=shape(b.mesh);
  if(p===spot){
    eq(a.state.over,old);eq(a.state.dim,.25);
    eq({...a.state,over,tall:over+a.state.under},b.state);
    eq({...m,xyz:n.xyz},n);assert.notEqual(m.xyz,n.xyz);
    const A=a.mesh.geometry.attributes.position,B=b.mesh.geometry.attributes.position;
    eq(A.count,B.count);
    for(let i=0;i<A.count;i++){
      const pos=j=>[j.getX(i),j.getY(i),j.getZ(i)],expected=pos(A);
      if(i>=18&&i<30){
        const extra=i<24?0:a.state.soft.over;
        eq(expected[1],Math.fround(old+extra));expected[1]=Math.fround(over+extra);
      }
      eq(pos(B),expected);
    }
    changed.add(p.code);
  }else{eq(b.state,a.state,p.code);eq(n,m,p.code);}
  rows.push([p.code,hash(m),hash(n)]);
}
eq([...changed],['H14']);eq(b.state.place,[x,eye,z]);eq(b.state.at,[x,eye,z-H.far]);
const h=b.state,soft=h.soft.over;
console.log('Hides',JSON.stringify({spots:spots.length,visits:rows.length,changed:[...changed],old,over,soft,vertices:12,dim:h.dim,hash:hash(rows)}));

// The defaults not involved here must retain their exact original mesh.
// Keep each switch in a separate module, never change installed XR options.
const options=[];
for(const key of ['off','slot','upright','invalid','noRule','lower']){
  const vals=(key==='off'?{eye:false}:key==='slot'?{byBand:false}:{});
  const switchText='\nObject.assign(XR.hide,'+JSON.stringify(vals)+');';
  const test=key==='noRule'?'delete XR.hide.over;':key==='lower'?'XR.hide.over.spots.H14=0.1;':'';
  const shell=async (src,nums)=>{
    const u=moduleURL(nums+switchText+(nums===numbers.text?test:''));
    const {makeHide}=await import(moduleURL(src.replace("from 'three'","from '"+import.meta.resolve('three')+"'")
      .replace("from './numbers.js'","from '"+u+"'")));
    const view=()=>({...rules.stage.hide,fov:rules.hand.fov,...(key==='upright'?{upright:true}:key==='invalid'?{band:[0,81,80,100]}:{})});
    const scene=new Scene(),wall=makeHide({scene,view});
    wall.frame({spot,eye});scene.updateMatrixWorld(true);
    const record=[shape(wall.mesh),wall.state];
    wall.mesh.geometry.dispose();wall.mesh.material.dispose();return record;
  };
  const original=await shell(read(hide.file,'utf8'),read(numbers.file,'utf8'));
  const newShell=await shell(hide.text,numbers.text);
  eq(newShell,original,key);options.push([key,hash(original)]);
}
console.log('Exceptions',JSON.stringify(options));
// Run the same body the XR reader uses. Check the 1:1 world head movement,
// the fade boundary and the full front board against the real indexed mesh.
const rig=rigBody({grid:nav,free,sight:world.sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
const height=rules.hand.eye,after=phase=>rig.after({x,z,phase},false,{phase,eye,roof:spot.roof});
rig.setHead(0,height,0,0,0);rig.place(x,z,0);after('entering');rig.face(b.lookOut(spot));
const fixed=[a,b].map(u=>u.mesh.geometry),oldPanel=boards(),newPanel=boards();
function follow(dx,dy,dz,yaw){
  rig.setHead(dx,height+dy,dz,yaw,0);after('hidden');
  const s=rig.state;near(s.hx,x+dx);near(s.eye,eye+dy);near(s.hz,z+dz);near(s.look,yaw);
  return {head:[s.hx,s.eye,s.hz],yaw:s.look,dark:s.dark};
}
const l=H.leanFrom,r=H.riseFrom,k=l/Math.SQRT2;
eq([l,r,H.leanTo,H.riseTo],[.2,.2,.35,.35]);
const shifts=[[0,0],[l,0],[-l,0],[0,l],[0,-l],[k,k],[k,-k],[-k,k],[-k,-k]];
const poses=shifts.flatMap(([dx,dz])=>[-r,0,r].map(dy=>[dx,dy,dz]));
poses.push([0,-.190,-.185]);
const turns=[...Array.from({length:73},(_,i)=>-180+i*5),...Array.from({length:72},(_,i)=>175-i*5)];
const walls={},gaps=[],rays=[],traces=[];
for(const pos of poses){
  // Anchor the prompt to the same head, and check all four corners, not
  // the letter ink. A no-paint canvas supplies only measureText.
  for(const deg of turns){
    const q=follow(...pos,deg*Math.PI/180);near(q.dark,0);
    const ins=[a,b].map((u,i)=>{
      u.frame({spot,eye:q.head[1]});assert(u.mesh.geometry===fixed[i]);
      eq(u.mesh.position.toArray(),[x,eye,z]);
      const w=i?newPanel:oldPanel;
      w.frame({...q,shell:u.state,prompt:{lines:[{text:'Exit'}]}});
      const panel=w.where().prompt,mesh=w.boards.small.mesh;
      assert(panel&&mesh.visible);mesh.updateMatrixWorld(true);
      const P=mesh.geometry.attributes.position;eq(P.count,4);
      const corners=Array.from({length:4},(_,i)=>new Vector3().fromBufferAttribute(P,i).applyMatrix4(mesh.matrixWorld).toArray());
      return {panel,corners};
    });
    eq(ins[1],ins[0]);
    const {panel:{wall},corners}=ins[1];walls[wall]=(walls[wall]??0)+1;
    if(wall==='front'){
      const gap=eye-h.under-h.soft.under-Math.max(...corners.map(p=>p[1]));
      near(gap,XR.words.inSpot.gap);gaps.push(gap);
      for(const pt of corners){near(pt[2],z-H.far);near(opacity(b.mesh,q.head,pt),1);}
    }
    traces.push(hash([pos,deg,ins[1]]));
  }
  const q=follow(...pos,0);
  for(const side of [-1,1]){
    const from=q.head.slice();from[0]+=side*H.side.eyes/2;
    for(const u of [old,old+soft/2,old+soft,over,over+soft/2,over+soft]){
      const alphas=[a,b].map(w=>{
        const d=opacity(w.mesh,from,[x,eye+u,z-H.far]),t=Math.min(1,Math.max(0,(u-w.state.over)/soft));
        near(d,h.dim+(1-h.dim)*t,1e-6);return d;
      });
      assert(alphas[1]<=alphas[0]+1e-6);rays.push([pos,side,u,alphas]);
    }
  }
}
eq(Object.keys(walls).sort(),['back','front','left','right']);
const fades=[[l+.001,0,0],[0,0,-l-.001],[0,r+.001,0],[0,-r-.001,0]].map(p=>{
  near(follow(0,0,0,0).dark,0);const d=follow(...p,0).dark;assert(d>0&&d<1);return d;
});
const record={poses:poses.length,turns:turns.length,placements:traces.length,walls,
  frontGap:[Math.min(...gaps),Math.max(...gaps)],fades,eyePairs:rays.length/2,panels:hash(traces),rays:hash(rays)};
console.log('Movement',JSON.stringify(record));
console.log('Geometry',hash([rows,options,record]));
a.end();b.end();stockIntact();
