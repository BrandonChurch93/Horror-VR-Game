// Lead QA 15. Runs on a single compiled, loopback-only page. Never use a
// developer stand/put, force a catch, play a sound, or change night rules.
export function mount({hz,cast,width,height}){
  const d=window.__court,g=window.__game,renderer=d.renderers[0],scene=d.scene;
  const check=(v,why)=>{if(!v)throw Error(why);};
  const creatures=scene.getObjectByName('night creatures');
  const spill=creatures.getObjectByName('flashlight spill at a catch');
  const torch=scene.children.find(o=>o.isSpotLight&&o.map);
  check(spill && torch && !renderer.xr.isPresenting,'not the flat player');
  const before=scene.onBeforeRender;
  scene.onBeforeRender=function(r,s,camera,...args){
    if(r===renderer&&s===scene&&camera.isPerspectiveCamera)d.cam=camera;
    return before.call(this,r,s,camera,...args);
  };

  // Record actual head geometry and the camera passed to the renderer,
  // independently of caught().k and the nominal 45 cm setting. The head
  // of the Statue is a skin on a bone; the other two use rigid spheres.
  const actors=cast.map((who,i)=>{
    const root=creatures.getObjectByName(who),parts=[],heads=[];
    root.traverse(o=>{
      parts.push(o);
      if(i===0?o.isSkinnedMesh:o.geometry?.type==='SphereGeometry'&&o.material?.isMeshStandardMaterial)heads.push(o);
    });
    check(heads.length===1,who+' ambiguous stand-in head');
    const mesh=heads[0],skin=i===0,attrs=mesh.geometry.attributes;
    const joint=skin?mesh.skeleton.bones.find(j=>j.name==='head'):mesh;
    const vertices=[];
    for(let k=0;k<attrs.position.count;k++){
      if(!skin||mesh.skeleton.bones[attrs.skinIndex.getX(k)]===joint)vertices.push(k);
    }
    check(joint&&vertices.length>0,'head missing');
    const callback=mesh.onBeforeRender;
    const a={root,mesh,parts,joint,vertices,calls:0};
    mesh.onBeforeRender=function(r,s,c,geometry,m,...args){
      if(r===renderer && s===scene && c===d.cam && m===mesh.material)a.calls++;
      return callback.call(this,r,s,c,geometry,m,...args);
    };
    return a;
  });
  const identity=actors.map(({parts,vertices})=>({
    nodes:parts.map(o=>[o.type,o.name,parts.indexOf(o.parent),o.geometry?.type??null]),
    headVertices:vertices.length
  }));
  function pose(){
    const {root,mesh,parts,joint,vertices,calls}=d.actor,cam=d.cam;
    check(!!cam,'no rendered view');
    const p=root.position.clone(),clip=v=>[(v.x+1)/2,(1-v.y)/2];
    const head=p.setFromMatrixPosition(joint.matrixWorld).toArray();
    p.applyMatrix4(cam.matrixWorldInverse);
    const xyz=p.toArray(),distance=p.length(),centre=clip(p.applyMatrix4(cam.projectionMatrix));
    const bounds=[Infinity,Infinity,-Infinity,-Infinity];let clipped=0,minDepth=Infinity;
    for(const k of vertices){
      mesh.getVertexPosition(k,p).applyMatrix4(mesh.matrixWorld).applyMatrix4(cam.matrixWorldInverse);
      minDepth=Math.min(minDepth,-p.z);
      if(-p.z<cam.near){clipped++;continue;}
      const [x,y]=clip(p.applyMatrix4(cam.projectionMatrix));
      bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
      bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
    }
    return {calls,shown:root.visible,head,xyz,distance,centre,clipped,minDepth,
      bounds:clipped===vertices.length?null:bounds,eye:cam.position.toArray(),camera:cam.matrixWorld.toArray(),
      view:cam.projectionMatrix.toArray(),near:cam.near,spill:spill.intensity,beam:torch.visible,
      transforms:parts.map(o=>[...o.position.toArray(),...o.quaternion.toArray(),...o.scale.toArray()])};
  }

  // Register just once. The page increments the seed on each Enter.
  d.started=0;d.transitions=[];
  g.onScreen(phase=>d.transitions.push([phase,d.started,d.trace?.feet.length??0]));
  g.onSounds((sounds,told,s)=>{
    check(s.seed===d.seed && (!d.session||d.session===s),'mixed night');
    d.session=s;
    d.trace.rows.push(window.__listen(sounds,told,s));
  });
  check(g.source({name:'QA 15 normal office route',
    start(seed){check(seed===d.seed && !d.start,'wrong seed '+seed);d.started++;d.start=seed;},
    stop(){check(!d.stopped,'extra stop');d.stopped=true;},
    read(b,s){
      check(d.session===s && b.steps===d.trace.feet.length && d.seq[b.steps],'input '+b.steps);
      d.trace.feet.push(window.__foot(b));
      return d.seq[b.steps];
    }
  }),'source missing');
  d.prepare=({seed,who,seq})=>{
    check(g.screen().title && g.screen().starts.key,'title not ready');
    d.seed=seed;d.seq=seq;d.base=g.clock().steps;d.start=null;d.stopped=false;
    d.trace={feet:[],rows:[]};d.actor=actors[cast.indexOf(who)];d.session=null;
    return {base:d.base,number:d.started+1,history:g.nights().length};
  };
  const tick=k=>{
    const t=1000+(k+.5)*1000/hz;
    check(t>d.now,'repeated frame');
    d.cam=null;d.actor.calls=0;
    d.loops[0](d.now=t);
    const c=g.clock();
    check(c.steps===k && Math.abs(c.alpha-.5)<1e-7,'display debt '+JSON.stringify(c));
  };
  d.frame=({offset,full})=>{
    const k=d.base+d.seq.length+offset;
    if(!d.trace.feet.length){
      check(d.start===d.seed && g.night().phase==='night' && g.clock().steps===d.base,'start');
      g.setFormat({width:width/4,height:height/4});
    }
    while(k-g.clock().steps>58)tick(g.clock().steps+58);
    const w=full?width:width/4,h=full?height:height/4;
    if(renderer.domElement.width!==w)g.setFormat({width:w,height:h});
    tick(k);
    check(renderer.domElement.width===w&&renderer.domElement.height===h,'format');
    check(!renderer.getContext().isContextLost()&&!renderer.xr.isPresenting,'context');
    // Flush the queue of preceding approach draws before measuring a
    // composed screenshot. The canvas alone does not include the blackout.
    const synced=full?renderer.domElement.toDataURL('image/png').length:0;
    check(!full||synced>22,'no WebGL readback');
    const {night,seed,phase,t,caught}=g.night(),{title,last,starts,black,hidden,dot,closing}=g.screen();
    check(seed===d.start && night===d.started,'wrong night');
    return {offset,k,width:w,height:h,night,seed,phase,t,caught,synced,clock:g.clock(),
      screen:{title,last,starts,black,hidden,dot,closing},body:d.trace.feet.length,
      pose:phase==='title'?null:pose()};
  };
  d.end=()=>({trace:d.trace,stopped:d.stopped,result:g.nights().at(-1),
    transitions:d.transitions.slice(-3),start:d.start});
  d.endRun=()=>({transitions:d.transitions,nights:g.nights(),clock:g.clock()});
  return identity;
}
