// A read-only snapshot of the visible skinned glove and the real second
// part in both eyes. No scene changes, manual posing or extra renderer calls.
// Used only in the --surfaces path of repair-hand-live.mjs.
export function watchRepairSurfaces(){
  const objects=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',ev=>{
    const x=ev.detail;
    if(x?.isScene||x?.isWebGLRenderer)objects.add(x);
  });
  window.__repairSurfaces=(name,serial)=>{
    const visible=new Set();
    for(const scene of objects)if(scene.isScene)scene.traverseVisible(o=>{
      if(o.isMesh&&o.material?.visible!==false)visible.add(o);
    });
    const renderers=[...objects].filter(o=>o.isWebGLRenderer&&o.xr.isPresenting);
    const palms=[...visible].filter(o=>o.isSkinnedMesh&&o.userData.hand==='left');
    const parts=[...visible].filter(o=>o.parent?.name===name);
    if([renderers,palms,parts].some(a=>a.length!==1))
      throw Error(name+' visible XR, glove, part: '+[renderers.length,palms.length,parts.length]);
    const glove=palms[0],part=parts[0],step=window.__gameXR.state();
    if(step.counts.pictures!==serial||step.hands.drawn!=='gloves'||part.userData.lightCopy)
      throw Error('Unmatched pose or substitute '+name+' '+serial);
    const triangles=o=>{
      const g=o.geometry;
      if(!g.index||g.drawRange.start!==0||g.drawRange.count<g.index.count)
        throw Error('Incomplete '+o.name);
      return {name:o.name,matrix:o.matrixWorld.toArray(),index:Array.from(g.index.array),
        points:Array.from({length:g.attributes.position.count},(_,i)=>
          o.getVertexPosition(i,o.position.clone()).applyMatrix4(o.matrixWorld).toArray())};
    };
    const eyes=renderers[0].xr.getCamera().cameras.map(c=>({
      viewport:c.viewport.toArray(),view:c.matrixWorldInverse.toArray(),projection:c.projectionMatrix.toArray(),
      includesBoth:c.layers.test(glove.layers)&&c.layers.test(part.layers)
    }));
    return {name,serial,step:step.step,eyes,glove:triangles(glove),target:triangles(part),
      parent:part.parent.matrixWorld.toArray()};
  };
}
