// R474. Observe the neck on the title as well as in play. Record a
// mesh's world transform in its actual camera callback, not while hidden
// or culled. Never alter a hinge, the renderer state or a light.
export async function observeListener({hz,width,height}){
  const d=window.__court,g=window.__game,r=d.renderers[0],scene=d.scene;
  const check=(ok,why)=>{if(!ok)throw Error(why);};
  const root=scene.getObjectByName('night creatures').getObjectByName('listener'),nodes=[],meshes=[];
  root.traverse(o=>{nodes.push(o);if(o.isMesh)meshes.push(o);});
  const head=meshes[1],neck=head.parent,hinges=meshes.slice(2,5).map(o=>o.parent);
  check(meshes.length===9&&head.geometry.type==='SphereGeometry'&&
    hinges.every(o=>o.parent===neck)&&new Set(hinges).size===3,'wrong rig');
  const roll=()=>neck.rotation.z;
  const parts={ids:nodes.map(o=>[o.type,o.name,nodes.indexOf(o.parent),o.geometry?.type??null]),
    geometry:meshes.map(m=>({id:nodes.indexOf(m),type:m.geometry.type,color:m.material.color.getHexString(),
      position:Array.from(m.geometry.attributes.position.array),index:Array.from(m.geometry.index.array)})),
    neck:nodes.indexOf(neck),hinges:hinges.map(o=>nodes.indexOf(o))};
  for(const [i,m] of meshes.entries()){
    const before=m.onBeforeRender;
    m.onBeforeRender=function(renderer,s,camera,geo,material,...args){
      if(renderer===r&&s===scene&&camera===d.cam&&m.material===material){
        check(!d.draws[i]&&geo===m.geometry,'duplicate mesh or changed geometry');
        d.draws[i]=m.matrixWorld.toArray();
      }
      return before.call(this,renderer,s,camera,geo,material,...args);
    };
  }
  const spot=scene.children.find(o=>o.isSpotLight&&o.map),dust=scene.getObjectByName('dust');
  const sha=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),x=>x.toString(16).padStart(2,'0')).join('');
  const optics={cookie:await sha(spot.map.image.data),dust:await sha(dust.geometry.attributes.position.array),
    wob:await sha(dust.geometry.attributes.wob.array)};
  const light=o=>[o.type,o.name,o.visible,o.intensity,o.color.toArray(),o.position.toArray(),
    o.target?.position.toArray()??null,o.angle??null,o.distance??null,o.decay??null,o.penumbra??null];
  d.keys=[];d.ticks=[];d.seams=[];d.lights=[];
  for(const type of ['keydown','keyup'])window.addEventListener(type,e=>{
    if(e.code==='Enter')d.keys.push([e.type,e.isTrusted,e.repeat,g.clock().steps,g.screen().title]);
  },true);
  g.onSounds((c,t,s)=>{check(s.seed===d.seed,'mixed sessions');d.lights.push(window.__sounds(c,t,s));});
  g.onScreen(phase=>d.seams.push([phase,d.started,roll()]));
  const loop=d.loops[0];
  d.loops[0]=ms=>{
    // Catch-stage can advance through several frames before returning.
    // Never count a submission made on an intermediate display twice.
    d.draws=meshes.map(()=>null);loop(ms);
    const a=g.clock(),c=r.domElement;
    check(a.pictures===d.ticks.length+3&&Math.abs(a.alpha-.5)<1e-7,'display slip');
    check(c.width*height===c.height*width&&[width,width/4].includes(c.width),'resolution');
    d.ticks.push([a.steps,c.width===width]);
  };
  d.cold=grid=>{
    for(const [k,full] of grid){
      const w=full?width:width/4,h=full?height:height/4;
      if(r.domElement.width!==w)g.setFormat({width:w,height:h});
      check(k>g.clock().steps&&k-g.clock().steps<=58,'bad increment');
      d.loops[0](d.now=1000+(k+.5)*1000/hz);
      check(g.clock().steps===k&&g.screen().title&&!d.started&&!g.nights().length,'premature start');
    }
  };
  d.arm=({seed,commands})=>{
    const seq=commands.flatMap(([n,v])=>Array.from({length:n},()=>structuredClone(v)));
    d.lights=[];
    const entry=d.prepare({seed,who:'listener',seq});
    return {entry,clock:g.clock(),last:g.screen().last,armed:g.screen().starts.key,roll:roll()};
  };
  d.look=({offset,full})=>{
    const f=d.frame({offset,full}),a=g.screen(),v=g.night(),s=d.session,lights=[];
    check(!v.brain&&g.speed()===1&&!a.tablet,'unexpected player or tablet');
    f.roll=roll();f.visible=root.visible;
    f.neck=neck.rotation.toArray();f.hinges=hinges.map(o=>o.rotation.toArray());
    f.draws=d.draws;
    check(Number(!!d.draws[1])===(f.pose?.calls??0),'head submission');
    scene.traverseVisible(o=>{if(o.isLight&&o.intensity>0)lights.push(light(o));});
    f.env={lights,torch:light(spot),exposure:r.toneMappingExposure,
      dust:dust.material.uniforms.uTime.value,on:dust.material.uniforms.uOn.value};
    f.game={actor:s.creature(2,f.clock.alpha),facts:window.__facts(s),player:v.player,
      c:v.creatures,effects:v.effects,step:v.step,hud:[a.prompt,a.said,a.tablet]};
    return f;
  };
  return {optics,parts};
}
