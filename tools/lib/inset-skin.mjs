// Lead 963. A read-only witness installed on the local test page. At the
// return from each XR callback, read the triangles actually posed by the
// game. A ray, a grip origin and even a rigid glove box are not a hand.
// The working hand is always the left *model*, mirrored for a right grip.
export function observeSleeves(){
  const d=window.__court,{scene,check}=d,hand=d.hand;
  const skin=d.skin={rows:[],shapes:[],models:{}},cache=new Map();
  const one=(a,label)=>{check(a.length===1,label+' count: '+a.length);return a[0];};
  function glove(mesh,id){
    const g=mesh.geometry,v=mesh.position.clone(),matrix=mesh.matrixWorld.toArray();
    check(!mesh.isInstancedMesh&&mesh.isSkinnedMesh&&mesh.material.visible&&
      mesh.layers.mask!==1<<31&&g.drawRange.start===0&&g.drawRange.count>=g.index.count,'hidden or incomplete glove');
    if(!skin.models[id]){
      skin.models[id]={name:mesh.name,index:Array.from(g.index.array),count:g.attributes.position.count};
    }
    const xyz=[];
    for(let j=0;j<g.attributes.position.count;j++){
      mesh.getVertexPosition(j,v).applyMatrix4(mesh.matrixWorld);
      xyz.push(v.x,v.y,v.z);
    }
    const key=JSON.stringify([id,matrix,xyz]);
    if(!cache.has(key)){cache.set(key,skin.shapes.length);skin.shapes.push({id,matrix,xyz});}
    return cache.get(key);
  }
  const root=one(scene.getObjectByName('fix by hand (headset only)').children.filter(o=>
    o.isGroup&&Math.hypot(o.position.x-.48,o.position.y-1.55,o.position.z-36.9)<1e-6),'J9');
  const [swing,slide,plate]=root.children;
  check(swing.isGroup&&swing.children.length===2&&slide.isMesh&&plate.isMesh,'wrong controls');
  const matrix=m=>m.matrixWorld.toArray();
  const box=m=>[matrix(m),m.visible,m.geometry.parameters.width,
    m.geometry.parameters.height,m.geometry.parameters.depth];
  d.hand=s=>{
    const row=hand(s);
    if(row.k!==skin.rows.at(-1)?.k){
      const list=[];
      scene.traverseVisible(m=>{if(m.isSkinnedMesh&&m.userData.hand)list.push(m);});
      const sample=side=>glove(one(list.filter(m=>m.userData.hand===side),side),side);
      check(root.visible&&root.parent.visible&&slide.visible&&plate.visible,'missing control');
      skin.rows.push({k:row.k,working:sample('left'),light:sample('right'),
        eyes:d.renderers[0].xr.getCamera().cameras.map(matrix),swing:matrix(swing),
        old:swing.visible,bar:box(swing.children[1]),slide:box(slide),plate:box(plate)});
    }
    return row;
  };
}
