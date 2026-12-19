// Instrument the real game, including the displayed lens and the skin
// attached to it. No stand(), set pose, forced end, click or clock seek.
export async function observeRestart({hz,width,height}){
  const g=window.__game,d=window.__court,r=d.renderers[0],check=d.check;
  const mesh=d.mesh,root=mesh.parent,scene=d.scene;
  const spot=scene.children.find(v=>v.isSpotLight&&v.map),dust=scene.getObjectByName('dust');
  const sha=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),x=>x.toString(16).padStart(2,'0')).join('');
  const optics={cookie:await sha(spot.map.image.data),dust:await sha(dust.geometry.attributes.position.array),
    wob:await sha(dust.geometry.attributes.wob.array)};
  const names=mesh.skeleton.bones.map(b=>b.name);
  const joint=id=>mesh.skeleton.bones[names.indexOf(id)];
  const q=o=>o.quaternion.toArray();
  const lamp=o=>[o.type,o.name,o.visible,o.intensity,o.color.toArray(),o.position.toArray(),o.target?.position.toArray()??null];
  const vec=root.position.clone();
  d.keys=[];d.lights=[];d.ticks=[];
  for(const name of ['keydown','keyup'])window.addEventListener(name,e=>{
    if(e.code==='Enter')d.keys.push([e.type,e.isTrusted,e.repeat,g.clock().steps,g.screen().title]);
  },true);
  g.onSounds((c,t,s)=>{if(s.seed===d.seed)d.lights.push(window.__lightState(s));});
  // Track actual display calls; the schedule in the reader is independent.
  const loop=d.loops[0];
  d.loops[0]=ms=>{
    // One requested observation can advance through many real displays.
    // The lens and the mesh counter must refer to the same last display.
    d.draws=[];
    loop(ms);
    const a=g.clock(),canvas=r.domElement;
    check(a.pictures===d.ticks.length+3&&Math.abs(a.alpha-.5)<1e-7,'display slip');
    check(canvas.width*height===canvas.height*width&&[width,width/4].includes(canvas.width),'resolution');
    d.ticks.push([a.steps,canvas.width===width]);
  };
  d.cold=grid=>{
    for(const [k,full] of grid){
      const w=full?width:width/4,h=full?height:height/4;
      if(r.domElement.width!==w)g.setFormat({width:w,height:h});
      check(k>g.clock().steps&&k-g.clock().steps<=58,'skipped step');
      d.loops[0](d.now=1000+(k+.5)*1000/hz);
      check(g.clock().steps===k&&g.screen().title&&!d.started&&!g.nights().length,'cold page started');
    }
  };
  d.arm=({seed,commands})=>{
    const seq=commands.flatMap(([n,x])=>Array.from({length:n},()=>structuredClone(x)));
    d.lights=[];
    const entry=d.prepare({seed,who:'statue',seq});
    return {entry,clock:g.clock(),last:g.screen().last,armed:g.screen().starts.key};
  };
  d.look=({offset,full,measure})=>{
    const f=d.frame({offset,full}),v=g.night(),a=g.screen();
    check(!v.brain&&g.speed()===1&&!a.tablet,'unexpected player or tablet');
    f.neck=q(joint('neck'));
    if(measure&&f.pose&&f.pose.calls){
      const {head,corners,lenses}=d.snapshot();
      check(lenses.length===1&&lenses[0].draws===f.pose.calls,'lens count '+[f.k,lenses[0]?.draws,f.pose.calls]);
      f.corners=corners;
      f.pixel=vec.fromArray(head).project(d.cam).toArray().slice(0,2).map((v,i)=>i?(1-v)*height/2:(1+v)*width/2);
    }
    if(measure){
      const s=d.session,lights=[];
      scene.traverseVisible(o=>{if(o.isLight&&o.intensity>0)lights.push(lamp(o));});
      f.env={lights,flash:lamp(spot),cone:spot.angle,exposure:r.toneMappingExposure,dust:dust.material.uniforms.uTime.value,
        dustOn:dust.material.uniforms.uOn.value};
      f.game={actor:s.creature(0,f.clock.alpha),facts:window.__lightState(s),player:v.player,
        c:v.creatures,effects:v.effects,step:v.step,hud:[a.prompt,a.said,a.tablet]};
    }
    return f;
  };
  return optics;
}
