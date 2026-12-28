// R800. H22 only, reversible controller-replay fixture. The spring
// and hinges read the night. They cannot write to it, the hands, or XR.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import * as T from 'three';
import {hash,sha,hz,rules,per} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p),M=()=>new T.Matrix4();
const W=XR.way,D=W.inside,X=21.2,Z=39.15,crease=X-.3,wide=2*W.aside;
const west=X-.898,east=X+.898,metal='office_metal';
const inside=[X-D.aside,X+D.aside],Y=rules.hand.eye-D.under;
eq([hz,per,W.aside,W.pull,D.push,W.back,Y.toFixed(2)],[60,15,.18,.2,.15,.4,'1.32']);
// Keep the signed earlier experiments immutable. Append test-only
// exports to a copy of each exact module, never replace a game import.
export async function borrow(file,digest,names){
  const u=new URL('./'+file+'.mjs?knuckle800',import.meta.url),source=readFileSync(u,'utf8');
  eq(sha(source),digest);
  const hook='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook)+'#knuckle800-'+file,
    {data:{url:u.href,code:source+'\nexport {'+names+'};'}});
  const module=await import(u.href);
  for(const name of names.split(','))assert(Object.hasOwn(module,name),name);
  return module;
}
const {builder,clip,subtract,mount:base,angle,breach,pull}=await borrow('burst-front',
  '04a21c2b16ac380fc37e37adc254b9042619615bef59a2ae80db893125308d59','builder,clip,subtract');
const lip=.001,meeting=21.5-lip;
function split(g,bay,rim){
  eq(g.index.count,659*3);
  const {position:p,normal:n,uv:u,uv1:v}=g.attributes;
  const point=i=>[p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),
    u.getX(i),u.getY(i),v.getX(i),v.getY(i)];
  const wing=builder(),door=builder();
  for(let j=0;j<g.index.count;j+=3){
    const t=[0,1,2].map(k=>point(g.index.getX(j+k)));
    // The old lap and its weld bridged two leaves turning the same
    // way. A two-way fold needs a clean meeting edge, not that bridge.
    if(j>=3*(659-24)){
      assert(t.every(([x,,z])=>x>21.4959&&x<21.5041&&z<39.165));continue;
    }
    wing.fan(clip(t,0,crease-lip,-1));
    const cut=clip(t,0,crease+lip,1);
    if(cut.length>=3)for(const a of subtract(cut,bay))door.fan(a);
  }
  const F=Z+.004,B=Z+.018;
  function side(part,x,b,t,f,s){
    part.quad([[x,b,f],[x,t,f],[x,t,B],[x,b,B]],[s,0,0]);
  }
  for(const [a,b,d] of [[.1,1.28,.014],[1.28,1.826,.004],[1.826,1.898,.014]]){
    side(wing,crease-lip,a,b,Z+d,1);side(door,crease+lip,a,b,Z+d,-1);
  }
  // The rimmed control leaves a 41 mm strip beside the hand. With
  // the recess open right to the meeting seam, the other leaf closes
  // this edge at rest. No floating return may remain in the aperture.
  const [l,end,b,t]=bay,r=rim?end:meeting;
  side(door,l,b,t,F,1);if(rim)side(door,r,b,t,F,-1);
  for(const [y,s] of [[b,1],[t,-1]])door.quad([[l,y,F],[r,y,F],[r,y,B],[l,y,B]],[0,s,0]);
  return [wing.finish(),door.finish()];
}
// All dimensions are in the unrolled front's coordinates. Bolt the
// bottom crank to the sill. Two small plungers pass under the upper
// return; the game can be played with either flashlight setting.
function hardware(){
  const pieces=new Map();
  function put(name,g,x,y,z){
    g.translate(x,y,z);
    const b=pieces.get(name)??builder();pieces.set(name,b);
    const {position:p,normal:n,uv:u}=g.attributes;
    for(let i=0;i<g.index.count;i+=3)b.fan([0,1,2].map(k=>{
      const j=g.index.getX(i+k);
      return [p.getX(j),p.getY(j),p.getZ(j),n.getX(j),n.getY(j),n.getZ(j),u.getX(j),u.getY(j),0,0];
    }));
    g.dispose();
  }
  const box=(name,x,y,z,a,b,c)=>put(name,new T.BoxGeometry(a,b,c),x,y,Z+z);
  const rod=(name,x,a,b,r)=>put(name,new T.CylinderGeometry(r,r,b-a,12),x,(a+b)/2,Z);
  const pivot=X-W.aside,free=X+W.aside;
  box('sockets',pivot,.863,.001,.067,.038,.024);
  rod('sockets',pivot,.865,.893,.017);
  box('crank',X,.906,0,wide,.020,.021);
  for(const x of [pivot,free])rod('crank',x,.892,.922,.016);
  rod('pull',free,.917,1.054,.012);
  for(const y of [.945,.956,1.041,1.052])rod('pull',free,y-.003,y+.003,.014);
  for(const [j,x] of inside.entries()){
    box('sockets',x,1.318,.012,.039,.016,.016);
    // The stroke is straight. Vary only the exposed length of the
    // plunger, never stretch the paddle or the grip.
    box('shaft'+j,x,1.312,.003,.014,.009,.006);
    rod('push'+j,x,1.233,1.319,.011);
    for(const y of [1.236,1.248,1.301,1.315])rod('push'+j,x,y-.003,y+.003,.013);
  }
  return Object.fromEntries([...pieces].map(([name,b])=>[name,b.finish()]));
}
const move=(x,y,z)=>M().makeTranslation(x,y,z);
const spin=(x,z,a)=>move(x,0,z).multiply(M().makeRotationY(a)).multiply(move(-x,0,-z));
const turn=Math.PI*72/180;
const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b);
const travel={entering:Math.ceil(rules.player.hideEnter/rules.dt)*per,
  exiting:(Math.ceil(rules.player.hideExit/rules.dt)-1)*per};
eq(travel,{entering:75,exiting:45});
export const flat=()=>({fold:0,burst:0,d:0,push:[0,0]});
// No absolute replay timestamps. A successful latch starts only
// after the hand releases. Entry folds towards the cabinet, exit
// towards the room. On a catch, lock the knuckle and use R799's arc.
export function driver(){
  let phase,first,old=flat(),latched,released,previous;
  return ctx=>{
    const {phase:game,elapsed,k,state:s}=ctx,b=ctx.game.body.state;
    const here=ctx.game.body.hides[b.hidden]?.code==='H22';
    const mode=game==='night'&&here?b.phase:'free';
    const q=flat(),w=s.way.drawn;
    const grip=game==='night'&&w?.code==='H22'?w:null;
    if(breach(ctx)){q.burst=angle(elapsed);}
    else if(game==='night'){
      if(grip){
        if(grip.mode==='in')q.d=grip.d;
        else{
          const side=inside.findIndex(x=>Math.abs(x-grip.rest[0])<.000001);
          eq(grip.mode,'out');assert(side>=0);q.push[side]=grip.d;
        }
        // way clears spent on the very same sample as release. Capture
        // the accepted pulse first. A short tug doesn't prime the hinge.
        if(grip.held){
          latched=grip.open&&grip.spent?grip.mode:null;
          released=undefined;
        }else if(grip.open&&latched===grip.mode)released??=k;
        else latched=released=undefined;
      }
      if(mode in travel){
        if(mode!==phase)first=k;
        const dt=k-first;
        assert(dt>=0&&dt<travel[mode]);
        q.d=Math.max(0,old.d-W.pull/(hz*W.back));
        q.push=old.push.map(v=>Math.max(0,v-D.push/(hz*W.back)));
        const start=released??first;
        const span=mode==='entering'?15:12;
        q.fold=(mode==='entering'?-1:1)*turn*smooth(k,start,start+span)*
          (1-smooth(dt,travel[mode]-18,travel[mode]-1));
      }else if(released!==undefined&&grip){
        const entry=grip.mode==='in';
        q.fold=(entry?-1:1)*turn*smooth(k,released,released+(entry?15:12));
      }else if(!grip)latched=released=undefined;
    }
    if(game!=='night')latched=released=undefined;
    if(q.fold&&previous!==undefined)eq(k,previous+1);
    phase=mode;old=q;previous=k;return q;
  };
}
export function mount(pool,{rim=false}={}){
  // For an open end, cut beyond the outermost float32 vertex. Use
  // the exact meeting coordinate for the horizontal steel returns.
  const bay=[20.942,rim?21.458:21.5,.88,1.320];
  const rig=base(pool,{slot:false}),{mesh,doors:[linked,short]}=rig;
  eq(rig.proof.stamp,'dee65c64b557df57da6281a0704f7bb305e65b3768efde18a17950bdf2e09e4c');
  const geo={},nodes={},parents=[linked.parent,short.parent];
  function restore(){
    for(const m of Object.values(nodes))mesh.remove(m);
    for(const g of Object.values(geo))if(g!==short.geometry)g.dispose();
    parents[0].add(linked);parents[1].add(short);rig.restore();
  }
  try{
    [geo.west,geo.centre]=split(linked.geometry,bay,rim);geo.east=short.geometry;
    Object.assign(geo,hardware());
    linked.removeFromParent();short.removeFromParent();
    for(const [name,g] of Object.entries(geo)){
      const m=new T.Mesh(g,mesh.material);m.name=metal;m.matrixAutoUpdate=false;
      assert(m.material.depthTest&&m.material.depthWrite&&!m.material.transparent);
      mesh.add(m);nodes[name]=m;
    }
    function set(q){
      const {fold:a,burst:b,d,push}=q;
      assert(!a||!b);assert(Math.abs(a)<=turn&&b>=0&&b<=Math.PI/2&&d>=0&&d<=W.pull);
      // Double acting hinges. The pivot lies on the outside of each
      // bend, not in the middle of the material. The second leaf is
      // driven through the first, including its two original skins.
      const front=Z,rear=Z+.025;
      const root=spin(west,a<0?rear:front,a+b);
      const centre=root.clone().multiply(spin(crease,a<0?front:rear,-2*a));
      const opposite=spin(east,a>0?front:rear,b-a);
      const arm=centre.clone().multiply(spin(X-W.aside,Z,Math.asin(d/wide)));
      const matrices={west:root,centre,east:opposite,sockets:centre,crank:arm,pull:arm};
      for(const [j,p] of push.entries()){
        assert(p>=0&&p<=D.push);
        matrices['push'+j]=centre.clone().multiply(move(0,0,-p));
        matrices['shaft'+j]=centre.clone().multiply(move(0,0,Z+.006))
          .multiply(M().makeScale(1,1,1+p/.006)).multiply(move(0,0,-Z-.006));
      }
      for(const [id,o] of Object.entries(nodes)){
        o.matrix.copy(matrices[id]);o.matrixWorldNeedsUpdate=true;
      }
      mesh.updateWorldMatrix(true,true);
      assert(mesh.matrixWorld.equals(M()));
      return [V(...pull).applyMatrix4(arm),...inside.map((x,j)=>V(x,Y,Z).applyMatrix4(matrices['push'+j]))];
    }
    const counts=Object.fromEntries(Object.entries(geo).map(([k,g])=>[k,g.index.count/3]));
    const stamp=hash(Object.entries(geo).map(([k,g])=>[k,sha(g.attributes.position.array),sha(g.index.array)]));
    if(rim)eq(stamp,'2c66bdbccf54bbdef0da2b19334ff244578265022c4f2ec7bbeb2c7cbaae97a0');
    const drive=driver();
    set(flat());
    return {mesh,nodes,restore,drive,set,proof:{counts,stamp,bay,travel}};
  }catch(e){restore();throw e;}
}
