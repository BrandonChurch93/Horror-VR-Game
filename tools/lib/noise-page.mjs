// On an isolated compiled page only. No game-state writes. Feed normal
// intent until the last part of the route. For throws return to the mouse
// BEFORE the pickup offer is pictured, then again before the release.
export function attach({index,commands,watch,hz,width,height}){
  const g=window.__game,d=window.__court,m=window.__tap,sound=window.__sound;
  const trace=d.trace={rules:[],signal:[],pulses:[],inputs:[],changes:[],hands:[],events:[],screens:[]};
  const assert=(yes,msg)=>{if(!yes)throw Error(msg);};
  const cv=d.renderers[0],clock=()=>g.clock().steps;
  assert(!!sound?.ready()&&sound.facts().made&&sound.facts().steps===0,'sound not ready');
  assert(clock()===0&&g.screen().phase==='night'&&g.speed()===1,'not at desk');
  m.watch=watch;m.step=1;
  for(const what of ['keydown','keyup','mousedown','mouseup'])addEventListener(what,e=>{
    trace.events.push([what,e.code??e.button,e.isTrusted,clock(),g.screen().offer,g.mouse().locked]);
  },true);
  g.onScreen(s=>trace.screens.push(s));
  const objectPlayed=o=>Object.fromEntries(Object.entries(o).filter(([k])=>/^(knock|land|lure)\./.test(k)));
  let heard='',loop=false;
  g.onSounds((sounds,told,s)=>{
    assert(!d.session||d.session===s,'session changed');
    d.session=s;
    const n=s.night,k=trace.rules.length+1,fx=sound.facts();
    trace.rules.push(window.__reading(s,index));
    assert(fx.steps===k&&fx.context==='running'&&m.step===k,'audio step '+k+' versus '+fx.steps);
    const cues=sounds.filter(q=>q.thing||q.what==='lure'),on=fx.loops.includes('lure N8');
    const player=objectPlayed(fx.played),encoded=JSON.stringify(player);
    if(cues.length||encoded!==heard||loop!==on){
      trace.pulses.push({k,t:n.t,cues,player,on});heard=encoded;loop=on;
    }
    if(n.sounds.some(v=>v.loud&&!v.self))trace.signal.push({t:n.t,events:n.sounds.filter(v=>v.loud&&!v.self)});
    m.step=k+1;
  });
  const route={words:'keys',read(b,s){
    assert(commands[b.steps]&&s===d.session,'missing input '+b.steps);
    trace.inputs.push(b.steps);return commands[b.steps];
  }};
  d.source=what=>{
    assert(g.source(what==='route'?route:null),'refused source');
    trace.changes.push([clock(),what,g.screen().offer]);
  };
  d.source('route');
  const to=k=>{
    const ms=1000+(k+.5)*1000/hz;
    assert(ms>d.now,'bad order');d.loops[0](d.now=ms);
    assert(clock()===k&&Math.abs(g.clock().alpha-.5)<1e-7,'step '+clock()+' vs '+k);
  };
  const advance=k=>{while(k-clock()>58)to(clock()+58);if(k>clock())to(k);};
  d.stopAt=k=>{
    if(k-clock()>120){
      g.setFormat({width:256,height:144});advance(k-30);g.setFormat({width,height});
    }
    advance(k);
    const s=d.session,n=s.night,b=s.body.state,ui=g.screen(),view=g.things(),item=view.makers[index];
    const f=sound.facts(),clockNow=g.clock();
    assert(b.steps===k&&clock()===k&&!cv.xr.isPresenting&&!cv.getContext().isContextLost(),'frame lost');
    const listener=n.C[2];
    const cameras=[...d.scenes].flatMap(s=>s.children.filter(q=>q.isCamera&&q.children.some(o=>o.name==='tablet')));
    assert(cameras.length===1,'not the first-person view');
    const cam=cameras[0];
    const rect=e=>{const a=e.getBoundingClientRect();return [a.x,a.y,a.width,a.height];};
    const prompt=ui.prompt?[...document.querySelectorAll('div')].filter(x=>!x.childElementCount&&
      x.textContent===ui.prompt&&getComputedStyle(x).visibility==='visible'&&+getComputedStyle(x).opacity>0).map(rect):[];
    return {k,clock:clockNow,t:n.t,phase:ui.phase,room:g.night().player.room,
      viewport:[innerWidth,innerHeight,cv.domElement.width,cv.domElement.height],torch:b.torch,
      face:[b.x,b.z,b.yaw,b.pitch,b.eye],camera:cam.matrixWorld.toArray(),projection:cam.projectionMatrix.toArray(),
      pose:[item.x,item.y,item.z,item.air,s.body.makers[index].broken,s.body.makers[index].moved,b.holding],
      item,hand:view.hand,offer:ui.offer,prompt:ui.prompt,print:prompt,said:ui.said,mouse:g.mouse(),
      brain:!!s.brain,mode:listener.mode,goal:listener.last,at:n.posOf(listener),body:ui.creatures[2],
      by:listener.ep?.player??null,heardAt:listener.heardAt,
      audio:{played:objectPlayed(f.played),loop:f.loops.includes('lure N8'),steps:f.steps,
        context:f.context,dropped:f.dropped,late:f.lateSteps}};
  };
}

export async function collect(){
  const f=window.__sound.facts(),d=window.__court;
  const a=await window.__tap.result();
  return {trace:d.trace,native:a,facts:f,end:window.__game.night().result};
}
