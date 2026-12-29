// Historical work-light fixture. Reuse the playable carrier geometry.
import * as T from 'three';
import { grasp } from './caddy-grip.mjs';
import { caddy, centre } from '../../src/game/spray-bottles.js';
export { caddy, centre };
const V = (...a) => new T.Vector3(...a);

// The fallen box is centred halfway up its former width. Rest the
// new silhouette on that same surface, using the actual vertex minimum
// rather than its bounding box, which includes empty corners.
export function support(mesh,rotation){
  const v=V(),a=mesh.geometry.attributes.position;
  let bottom=Infinity;
  for(let j=0;j<a.count;j++)bottom=Math.min(bottom,v.fromBufferAttribute(a,j).applyQuaternion(rotation).y);
  return -bottom;
}

// Attach only to a fixture containing the real, distinct room and fallen
// cart. sync after hands.frame. Never change 'held thing' visibility or
// position: the hands and the next throw both read that anchor.
export function mount(setup,{fit=true}={}){
  const {things,held,box,b,o,i,down}=setup;
  if(o.code!=='N12'||o.tall!==centre||!held.isInstancedMesh||!box.isInstancedMesh)
    throw new Error('Not the N12 shape fixture');
  const mesh=caddy(),hidden=new T.Matrix4().makeScale(0,0,0),tmp=new T.Matrix4(),size=V(),p=V();
  const rot=new T.Quaternion(),flat=new T.Quaternion(),upright=new T.Quaternion();
  let side=false,high=0,last='',lift=0,closed=false;
  const replace=(source,k)=>{
    const saved=new T.Matrix4();let owns=false;
    function put(m){source.setMatrixAt(k,m);source.instanceMatrix.needsUpdate=true;}
    return {
      hide(){
        source.getMatrixAt(k,tmp);
        if(!tmp.equals(hidden)){saved.copy(tmp);owns=true;put(hidden);}
        if(!owns)throw new Error('N12 anchor missing');
        return saved;
      },
      release(){
        if(!owns)return;
        source.getMatrixAt(k,tmp);
        if(tmp.equals(hidden))put(saved);
        owns=false;
      },
      forget(){owns=false;}
    };
  };
  const slot=replace(box,i),hand=replace(held,0);
  const pose=fit?grasp(setup,mesh):null;
  things.group.add(mesh);mesh.visible=false;
  function sync(){
    if(closed)throw new Error('Detached caddy');
    pose?.rest();
    const state=things.drawn(i);
    if(things.as(i)!=='shape'||o.broken){
      mesh.visible=false;hand.release();slot.release();last='';return;
    }
    mesh.visible=true;
    if(b.holding===i){
      // The original code already cleared the stand. The model is hung
      // from the grip. On the side pickup the wrist rolls upright as
      // the hand rises, then stays vertical even when lowered again.
      slot.forget();hand.hide();
      if(last==='fallen'){side=true;high=held.position.y+centre/2;}
      mesh.position.copy(held.position);mesh.position.y-=centre/2;
      mesh.quaternion.copy(held.quaternion);
      if(side){
        high=Math.max(high,held.position.y+centre/2);
        const t=T.MathUtils.smoothstep(high,.90,1.34);
        mesh.quaternion.slerpQuaternions(flat,upright,t);
        mesh.position.y+=centre;
        mesh.position.sub(p.set(0,centre,0).applyQuaternion(mesh.quaternion));
        if(t>=1)side=false;
      }
    }else{
      hand.release();side=false;
      const m=slot.hide();
      m.decompose(mesh.position,rot,size);mesh.quaternion.copy(rot);
      if(state==='fallen'&&down.visible){
        if(last!=='fallen'||!flat.equals(rot)){
          flat.copy(rot);lift=support(mesh,rot);
        }
        mesh.position.sub(p.set(0,centre/2,0).applyQuaternion(rot));
        mesh.position.y+=lift-size.x/2;
      }else mesh.position.y-=size.y/2;
    }
    last=state;pose?.fit();
  }
  function remove(){
    if(closed)return;
    pose?.rest();slot.release();hand.release();mesh.removeFromParent();
    mesh.geometry.dispose();mesh.material.dispose();closed=true;
  }
  return {mesh,sync,remove,rest:pose?.rest};
}
