// R779. Independent reference: use exhaustive 3D triangle interval SAT
// from R778 with a wider mesh selection. Not the candidate's trees, ray
// tests, edge intersection routine, bounds or contact ordering.
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {hash} from './listener-walk.mjs';
import {load} from './soffit-room.mjs';
import {readModule,replace} from './jamb-room.mjs';
const eq=assert.deepStrictEqual,V=(...x)=>new Vector3(...x);
export const near=(a,b,tol=1e-8)=>assert(a.distanceTo(b)<tol,a.toArray()+' vs '+b.toArray());
export async function reference(pool){
  const src=readModule('soffit-sweep.mjs','4c1f98d16fb59e829cbc3b62fc1262aa8e92e5c4f5b1ec43632a43e133b60b4f');
  let text=replace(src.text,src.text.split('\n').find(l=>l.startsWith('const zone=')),
    'const zone=new Box3(V(25.65,1e-7,36.35),V(26.35,2.56,38.65));');
  text=replace(text,'eq(side.length,40);',"eq(side.length,label==='office'?165:172);");
  const {build,sweep}=await load({...src,text});
  const shape=build(pool);
  eq([shape.faces.length,shape.wall.length,shape.diagram.stack],
    [688,337,'46591baace1d77b2f3c6a5daa84496b19ed6e81105cf11d5e145270b81d4f520']);
  // Reject any evidence outside the actual selection. Only skip when
  // *all* vertices are clear of the doorway slab for the entire step.
  const {extent,lintel}=shape;
  shape.test=(a,b)=>{
    if(Math.max(a.x,b.x)+extent.max.x<lintel.min.x||Math.min(a.x,b.x)+extent.min.x>lintel.max.x)return null;
    assert(Math.min(a.y,b.y)+extent.min.y>=0&&Math.max(a.y,b.y)+extent.max.y<2.56);
    assert(Math.min(a.z,b.z)+extent.min.z>36.35&&Math.max(a.z,b.z)+extent.max.z<38.65);
    return sweep(shape,a,b);
  };
  return shape;
}

function witness(shape,e){
  const at=V(...e.at),point=V(...e.point),n=V(...e.normal);
  const a=shape.faces.find(f=>f.id===e.prop),b=shape.wall.find(f=>f.id===e.wall);
  const local=point.clone().sub(at);
  near(local,a.tri.closestPointToPoint(local,V()),1e-9);
  near(point,b.tri.closestPointToPoint(point,V()),1e-9);
  const v=V(...e.v),w=V(...e.bounce),before=v.dot(n),after=w.dot(n);
  assert(before<0&&after>0&&w.lengthSq()<v.lengthSq());
  assert(Math.abs(n.length()-1)<1e-10&&Math.abs(after/before+.1)<1e-10);
  const slip=v.addScaledVector(n,-before),out=w.addScaledVector(n,-after);
  const speed=Math.max(0,slip.length()-.35*(after-before));
  near(out,slip.normalize().multiplyScalar(speed));
}

// Bracket the *lateral translation* of a complete passing trajectory
// that first causes contact. This is not a Euclidean distance or a
// physical measurement of clearance in a headset.
function margin(shape,steps,direction){
  const test=mm=>{
    const d=V(0,0,direction*mm/1000);
    for(const [k,a,b] of steps){
      const h=shape.test(a.clone().add(d),b.clone().add(d));
      if(h)return [k,h.prop,h.wall];
    }
    return null;
  };
  let lo=0,hi=5;eq(test(lo),null);assert(test(hi));
  for(let j=0;j<14;j++){
    const m=(lo+hi)/2;
    if(test(m))hi=m;else lo=m;
  }
  eq(test(lo),null);const touches=test(hi);assert(touches);
  return {direction,lo,hi,touches};
}

export function checks(shape,stock,key){
  const steps=[],traces=[];
  let failure=null;
  function check(k,prev,pos,events,drawBefore,drawAfter){
    if(stock&&failure)return;
    const visible=shape.test(drawBefore,drawAfter);
    if(stock){
      const h=shape.test(prev,pos);
      if(h||visible){
        assert(h&&visible);
        failure={k,t:h.t,wall:h.wall,prop:h.prop,draw:visible.t};
      }
      return;
    }
    assert(!visible,'display cuts plaster '+k+' '+visible?.wall);
    if(!events.length){
      assert(!shape.test(prev,pos),'unreported impact '+k);
      if(Math.max(prev.x,pos.x)>25.5&&Math.min(prev.x,pos.x)<26.5)steps.push([k,prev,pos]);
      return;
    }
    let a=prev;
    for(const [i,e] of events.entries()){
      near(a,V(...e.from));
      const b=V(...e.proposed),skip=i?1e-6:0;
      const h=shape.test(a.clone().lerp(b,skip),b);
      assert(h,'no physical collision '+k);
      const t=skip+(1-skip)*h.t;
      assert(Math.abs(t-e.t)<1e-8,[k,t,e.t]);
      near(a.clone().lerp(b,t),V(...e.at));
      witness(shape,e);traces.push([k,t,h.wall,h.prop]);
      a=V(...e.at);
    }
    assert(!shape.test(a.clone().lerp(pos,1e-6),pos),'missed residual hit '+k);
  }
  function finish(events){
    eq(traces.length,events.length);
    const shifted=!stock&&key.startsWith('near')?margin(shape,steps,key==='nearN'?-1:1):null;
    return {failure,shifted,traces,clear:hash(steps)};
  }
  return {check,finish};
}
