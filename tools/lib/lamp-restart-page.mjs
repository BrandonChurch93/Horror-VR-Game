// R474. Read Euler components straight from the two joints, including
// on the hidden title. Only read submitted geometry on actual draws.
export async function observeLamp({hz,width,height}){
  const d=window.__court,g=window.__game,r=d.renderers[0],scene=d.scene,check=d.check;
  const root=scene.getObjectByName('night creatures').getObjectByName('lamp'),parts=[];
  root.traverse(o=>parts.push(o));
  const head=parts.find(o=>o.geometry?.type==='SphereGeometry'&&o.material.isMeshStandardMaterial);
  const n3=head.parent,n2=n3.parent,fire=parts.find(o=>o.isSpotLight);
  const bulb=parts.find(o=>o.material?.isMeshBasicMaterial);
  check(root.getObjectByName('lower jaw').parent.parent===n3&&bulb.parent===fire.parent,'wrong rig');
  const turns=()=>[n2.rotation.z,n3.rotation.y];
  const spot=scene.children.find(o=>o.isSpotLight&&o.map),dust=scene.getObjectByName('dust');
  const sha=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),x=>x.toString(16).padStart(2,'0')).join('');
  const optics={cookie:await sha(spot.map.image.data),dust:await sha(dust.geometry.attributes.position.array),
    wob:await sha(dust.geometry.attributes.wob.array)};
  const light=o=>[o.type,o.name,o.visible,o.intensity,o.color.toArray(),o.position.toArray(),
    o.target?.position.toArray()??null,o.angle??null,o.distance??null,o.decay??null,o.penumbra??null];
  const xyz=o=>o.matrixWorld.toArray().slice(12,15);
  d.keys=[];d.ticks=[];d.seams=[];d.lights=[];
  for(const type of ['keydown','keyup'])window.addEventListener(type,e=>{
    if(e.code==='Enter')d.keys.push([e.type,e.isTrusted,e.repeat,g.clock().steps,g.screen().title]);
  },true);
  g.onSounds((c,t,s)=>{check(s.seed===d.seed,'mixed sessions');d.lights.push(window.__facts(s));});
  g.onScreen(phase=>d.seams.push([phase,d.started,turns()]));
  const loop=d.loops[0];
  d.loops[0]=ms=>{
    // Catch-stage can advance through several frames before returning.
    // Never count a submission made on an intermediate display twice.
    d.draws=[];loop(ms);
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
    const entry=d.prepare({seed,who:'lamp',seq});
    return {entry,clock:g.clock(),last:g.screen().last,armed:g.screen().starts.key,turns:turns()};
  };
  d.look=({offset,full})=>{
    const f=d.frame({offset,full}),a=g.screen(),v=g.night(),s=d.session,lights=[];
    check(!v.brain&&g.speed()===1&&!a.tablet,'unexpected player or tablet');
    f.turns=turns();f.visible=root.visible;
    if(root.visible&&!a.black&&f.pose?.calls){
      f.draw=d.snapshot();
      check(f.draw.lenses.length===1,'flat only');
      f.source={lamp:xyz(fire),bulb:xyz(bulb),target:xyz(fire.target)};
    }
    scene.traverseVisible(o=>{if(o.isLight&&o!==fire&&o.intensity>0)lights.push(light(o));});
    f.env={lights,torch:light(spot),lantern:light(fire),exposure:r.toneMappingExposure,
      dust:dust.material.uniforms.uTime.value,on:dust.material.uniforms.uOn.value};
    f.game={actor:s.creature(1,f.clock.alpha),facts:window.__facts(s),player:v.player,
      c:v.creatures,effects:v.effects,step:v.step,hud:[a.prompt,a.said,a.tablet]};
    return f;
  };
  return {optics,joints:[parts.indexOf(n2),parts.indexOf(n3)]};
}
