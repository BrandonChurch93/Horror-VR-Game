// Independent checks of the geometry reader. No controller run or rendered
// image. Known nearest triangles and opacity, including a closer wall.
import assert from 'node:assert/strict';
import * as T from 'three';
import {bucket,span,pieces,sight} from './van-xr-motion.mjs';
import {stereo} from './van-xr-pane.mjs';
import {size} from './xr-cover-field.mjs';
const eq=assert.deepEqual,errors=[];
function bad(key,fn){
  assert(!errors.includes(key));assert.throws(fn,{code:'ERR_ASSERTION'});errors.push(key);
}
const box=(a,b)=>new T.Box3(new T.Vector3(...a),new T.Vector3(...b));
const cam=new T.PerspectiveCamera(90,1,.01,50);cam.updateMatrixWorld(true);
eq([bucket(.25),bucket(.2499999),bucket(.2500001),bucket(.250002),bucket(.5),bucket(.999998),
    bucket(.9999999),bucket(1),bucket(1.0000001)],['pane','pane','pane','edge','edge','edge','black','black','black']);
for(const [k,v] of [['low',.24999],['high',1.00001],['nan',NaN],['infinite',Infinity],['text','1']])
  bad(k,()=>bucket(v));
bad('empty',()=>span(new T.Box3(),cam));
bad('nan bound',()=>span(box([0,0,-1],[1,NaN,0]),cam));
bad('orthographic',()=>span(box([0,0,-3],[1,1,-2]),new T.OrthographicCamera()));
eq(span(box([-.1,-.1,-.04],[.1,.1,.01]),cam),[0,size-1,0,size-1]);
for(const [a,b] of [
  [[-3,-1,2],[1,1,3]], [[-1,-1,-60],[1,1,-52]], [[1.2,-1,-1],[2,1,-.9]],
  [[-2,-1,-1],[-1.2,1,-.9]], [[-1,-2,-1],[1,-1.2,-.9]], [[-1,1.2,-1],[1,2,-.9]]
])eq(span(box(a,b),cam),null);

// Check conservative projection against lattice points that are not box
// corners. Include both eyes, tipped and level, and partial crops.
let points=0,crops=0;
for(const i of [0,1])for(const turn of [-90,0])for(const pitch of [-48,0]){
  const eye=stereo(i,turn,pitch);
  for(const cx of [-2,-1,0,1,2])for(const cy of [-1,0,1]){
    const mid=new T.Vector3(cx,cy,-2).applyMatrix4(eye.matrixWorld);
    const region=new T.Box3().setFromCenterAndSize(mid,new T.Vector3(.6,.7,.9));
    const crop=span(region,eye);assert(crop);crops++;
    for(let u=0;u<=4;u++)for(let v=0;v<=4;v++)for(let w=0;w<=4;w++){
      const p=region.getSize(new T.Vector3()).multiply(new T.Vector3(u/4,v/4,w/4)).add(region.min).project(eye);
      const [x,y]=[Math.floor((1+p.x)*size/2),Math.floor((1-p.y)*size/2)];
      if(x<0||y<0||x>=size||y>=size)continue;
      assert(x>=crop[0]&&x<=crop[1]&&y>=crop[2]&&y<=crop[3]);points++;
    }
  }
}

const pane=v=>{
  const g=new T.PlaneGeometry(2,2);
  g.setAttribute('color',new T.Float32BufferAttribute(Array(4).fill([0,0,0,v]).flat(),4));
  const m=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}));m.position.z=-.5;
  m.updateMatrixWorld(true);return m;
};
const part=(z,w=.2,x=0)=>{
  const m=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial());
  m.position.set(x,0,z);m.updateMatrixWorld(true);return m;
};
const black=pane(1),open=pane(.25),soft=pane(.5),leg=part(-1),head=part(-2,.4),miss=part(-1,.3,3);
const probe={first(){return {free:true};}},wall={first(){return {free:false};}};
const half={first(o,p){eq(o,[0,0,0]);return {free:p[0]<0};}};
const scan=(p,from=black,to=open,list=[[miss,'head'],[head,'torso'],[leg,'legs']])=>{
  const bound=new T.Box3();
  for(const [m] of list)bound.expandByObject(m,true);
  return sight(new Map(list),bound,cam,p,from,to);
};
const pixels=32*32,full=scan(probe),blocked=scan(wall),split=scan(half),edge=scan(probe,black,soft);
eq([full.hits,full.free,full.closer,full.base.black,full.base.pane,full.trial.pane],
   [pixels,pixels,0,pixels,0,pixels]);
eq(full.trial.through,{head:0,torso:0,jaw:0,ears:0,legs:pixels});
eq(blocked.raw,full.raw);eq(blocked.blocked,full.raw);eq([blocked.closer,blocked.free],[pixels,0]);
eq([split.hits,split.closer,split.trial.pane,split.trial.through.legs],[pixels,pixels/2,pixels/2,pixels/2]);
eq([edge.hits,edge.trial.edge,edge.trial.pane],[pixels,pixels,0]);
eq(scan(probe,black,black).trial,full.base);
eq(scan(probe,open,open).base,full.trial);
eq(scan(probe,black,open,[[miss,'head']]).hits,0);
eq(scan(probe,black,open,[[head,'head']]).trial.through.head,pixels);
eq(scan(probe,black,open,[[part(-.25,.05),'jaw']]).trial.through.jaw,pixels);
bad('darker',()=>scan(probe,open,black));
bad('invisible',()=>{const p=pane(.25);p.visible=false;scan(probe,black,p);});
bad('missing triangle',()=>scan(probe,black,part(-1,.01,3)));
bad('sleeping',()=>pieces({root:{visible:false}}));
bad('other creature',()=>pieces({root:{visible:true,name:'lamp'}}));
const root=new T.Group(),body=new T.Group();root.add(body);root.name='listener';
const group=m=>{const g=new T.Group();g.add(m);body.add(g);return g;};
const put=()=>part(-1);
const torso=put(),face=put();body.add(torso,face);
const rig={root,body,head:face,jaw:group(put()),ears:[group(put()),group(put())],legs:Array.from({length:4},()=>group(put()))};
eq([...pieces(rig).values()],['torso','head','jaw','ears','ears','legs','legs','legs','legs']);
bad('one ear',()=>pieces({...rig,ears:[rig.ears[0]]}));
bad('repeated leg',()=>pieces({...rig,legs:Array(4).fill(rig.legs[0])}));
face.visible=false;bad('missing face',()=>pieces(rig));face.visible=true;
face.material.transparent=true;bad('transparent',()=>pieces(rig));face.material.transparent=false;
face.material.side=T.BackSide;bad('back faces',()=>pieces(rig));face.material.side=T.FrontSide;
face.matrixWorld.elements[4]=NaN;bad('invalid joint',()=>pieces(rig));
console.log(JSON.stringify({scope:'constructed geometry only',crops,points,pixels,blocked:blocked.closer,partial:split.closer,
  errors,refused:errors.length}));
