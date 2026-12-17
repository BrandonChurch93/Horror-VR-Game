// Install before Three loads. Observe the actual meshes from the picture,
// without re-rendering, posing bones, changing visibility or moving a prop.
export function observeGrasp(){
  const observed=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',e=>{
    if(e.detail?.isScene||e.detail?.isWebGLRenderer)observed.add(e.detail);
  });
  const one=(a,kind)=>{if(a.length!==1)throw Error(kind+' count '+a.length);return a[0];};
  function objects(body){
    const shown=new Set();
    for(const s of observed)if(s.isScene)s.traverseVisible(m=>{
      if(m.isMesh&&m.material?.visible!==false)shown.add(m);
    });
    const list=[...shown];
    return {
      renderer:one([...observed].filter(r=>r.isWebGLRenderer&&r.xr.isPresenting),'renderer'),
      hand:one(list.filter(m=>m.isSkinnedMesh&&m.userData.hand==='left'),'working glove'),
      target:one(list.filter(m=>m.parent?.name===body),'second part '+body),list
    };
  }
  function shape(m,centre,range){
    const g=m.geometry,d=g.drawRange,n=g.attributes.position.count;
    if(m.isInstancedMesh||!n||m.userData.lightCopy)throw Error('Unexpected mesh '+m.name);
    const count=g.index?.count??n,stop=Math.min(count,d.start+d.count);
    if(stop%3||d.start%3)throw Error('Partial triangle '+m.name);
    const at=i=>g.index?g.index.getX(i):i;
    const v=m.position.clone();
    const points=Array.from({length:n},(_,k)=>m.getVertexPosition(k,v).applyMatrix4(m.matrixWorld).toArray());
    const matrix=m.matrixWorld.toArray(),index=[];
    if(!centre){
      for(let i=d.start;i<stop;i++)index.push(at(i));
      return {name:m.name,matrix,index,points};
    }
    // AABB rejection only. Keep whole faces even when no corner is near
    // the hand. An entire pane or a long post can pass through this cube.
    const local=[],face=[],ids=new Map();
    for(let i=d.start;i<stop;i+=3){
      const f=[at(i),at(i+1),at(i+2)];
      if(centre.some((x,k)=>f.every(t=>points[t][k]<x-range)||f.every(t=>points[t][k]>x+range)))continue;
      face.push(i/3);
      for(const t of f){
        if(!ids.has(t)){ids.set(t,local.length);local.push(points[t]);}
        index.push(ids.get(t));
      }
    }
    return {name:m.name,parent:m.parent.name,matrix,face,points:local,index};
  }
  window.__graspRead=({serial,body,leaf,room,around})=>{
    const {renderer,hand,target,list}=objects(body),s=window.__gameXR.state();
    if(s.counts.pictures!==serial||s.hands.drawn!=='gloves'||s.views!==2||!s.hands.leftShown)
      throw Error('Different frame or missing glove '+serial);
    const eyes=renderer.xr.getCamera().cameras;
    const layers=m=>eyes.every(c=>c.layers.test(m.layers));
    if(!layers(hand)||!layers(target))throw Error('Unexpected eye mask');
    const scan={step:s.step,serial,glove:shape(hand),target:shape(target),
      parent:target.parent.matrixWorld.toArray(),
      eyes:eyes.map(c=>({view:c.matrixWorldInverse.toArray(),projection:c.projectionMatrix.toArray(),
        viewport:c.viewport.toArray()}))};
    if(around){
      const centre=target.parent.matrixWorld.toArray().slice(12,15),range=.30;
      const neighbours=list.filter(m=>m.parent?.name===room||m.parent?.name===leaf);
      if(!neighbours.some(m=>m.parent.name===room)||!neighbours.some(m=>m.parent.name===leaf))
        throw Error('Missing room or leaf '+room+' '+leaf+' '+neighbours.map(m=>m.name));
      const parts=neighbours.filter(layers).map(m=>shape(m,centre,range)).filter(p=>p.face.length);
      scan.around={centre,range,room,leaf,parts};
    }
    return scan;
  };
  // Move the emulated *ray* by the change in the real part's world frame
  // since the take. The offset of the controller grip belongs to IWER.
  window.__graspFollow=(body,pose)=>{
    const {target}=objects(body),part=target.parent.matrixWorld.clone();
    const {rig}=window.__gameXR.state(),p=target.position.clone(),q=target.quaternion.clone(),s=target.scale.clone();
    const floor=part.clone().makeRotationY(rig.yaw*Math.PI/180).setPosition(rig.x,rig.y,rig.z);
    const original=part.clone().fromArray(pose.part);
    const ray=part.clone().compose(p.fromArray(pose.position),q.fromArray(pose.orientation).normalize(),s.set(1,1,1));
    const world=part.multiply(original.invert()).multiply(floor).multiply(ray);
    floor.clone().invert().multiply(world).decompose(p,q,s);
    return {position:p.toArray(),orientation:q.toArray()};
  };
}
