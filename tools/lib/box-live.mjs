// R637. Only the local measurement build has access to the draw layers.
// The recorded normal eyes are always drawn first. The T4 program is a
// prefix of the same controller stream, with no scene observer or edits.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import {statfsSync} from 'node:fs';
import {compile,trial} from './shield-build.mjs';
import {observeNight} from './shield-live.mjs';
import {canvasCounter} from './court-xr-live.mjs';
import {recordPinned,readPinned} from './between-live.mjs';
import {hash,sha,per} from './listener-walk.mjs';
import {path,visits,study} from './box-search.mjs';
const eq=assert.deepStrictEqual,j=JSON.stringify;

function sceneReader(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set(),renderers=new Set();
  hub.addEventListener('observe',({detail:o})=>{
    if(o.isScene)scenes.add(o);
    if(o.isWebGLRenderer)renderers.add(o);
  });
  window.__boxView=()=>{
    const scene=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.getObjectByName('xr hide'));
    const showing=[...renderers].filter(c=>c.xr?.isPresenting);
    if(scene.length!==1||showing.length!==1)throw Error('Ambiguous game view');
    const parts={shell:'xr hide',grip:'way edge inside',words:'xr words prompt'};
    const objects={};
    for(const [key,name] of Object.entries(parts)){
      const o=scene[0].getObjectByName(name);
      if(!o?.isMesh||!o.visible||!o.parent.visible||o.layers.mask===2**31)throw Error('Missing '+name);
      objects[key]=o;
    }
    return {objects,eyes:showing[0].xr.getCamera().cameras};
  };
}

async function measure({G,X,counter,s,shots,r,check,eye}){
  const {objects,eyes}=window.__boxView(),base=s.frames[0],same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  check(r.grip?.mode==='out'&&r.grip.code==='H11'&&r.game.phase==='hidden'&&!r.game.torch&&
    r.now.inside===10&&r.now.mode==='search'&&base.veil.dark===0&&eyes.length===2,'not looking through H11');
  const poses=()=>Object.values(objects).map(o=>[o.name,o.layers.mask,o.renderOrder,o.matrixWorld.toArray()]);
  const state=()=>[G.night(),poses(),eyes.map(c=>[c.matrixWorld.toArray(),c.projectionMatrix.toArray()]),X.promptIn()];
  const before=JSON.stringify(state());
  function runs(pts){
    const a=[];
    for(const t of pts){const z=a.at(-1);if(z&&z[0]+z[1]===t)z[1]++;else a.push([t,1]);}
    return a;
  }
  s.head=X.headIn(2,eye,eye).map(runs);s.poses=poses();s.corners=X.promptIn();
  s.restores=[];
  const meta=f=>[f.head,f.rig,f.veil,f.hide,f.words,f.torch,f.edge,f.catch];
  const restored=(key,start,end)=>{
    check(start.url===end.url&&same(start.gl,end.gl)&&same(meta(start),meta(end)),'not restored: '+key);
    s.restores.push({key,frame:end.frame,gl:end.gl,draws:end.draws});
  };
  const photo=async mask=>{
    counter.begin(false);
    const [a,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    const t=a.state,draws=counter.read();
    for(const u of [t,p.state])check(u.game.steps===s.step&&u.step===r.clock&&u.phase==='night'&&
      u.views===2&&u.counts.pictures===t.counts.pictures&&u.way.pulses===r.pulses&&
      u.words.prompt===r.prompt&&u.game.phase===r.game.phase,'changed tick');
    const q={mask,url:a.url,gl:p.eyes,frame:t.counts.pictures,draws,head:t.head,rig:t.rig,veil:t.veil,
      hide:t.hide,words:t.words.promptLines,torch:t.torch,edge:t.way.drawn,catch:t.catch};
    check(!draws.error&&!draws.omit&&draws.canvas&&!draws.skipped&&same(meta(base),meta(q)),'bad frame');
    return q;
  };
  // The outer comparison removes only the selected layer. From that
  // fixed baseline remove only the Listener, then restore it and the
  // layer, in reverse order. No lighting or simulation state is altered.
  async function listener(key,start){
    const n=X.leaveOut(2,true);
    s.parts??=n;
    let omitted;
    try{check(n>0&&n===s.parts,'missing Listener');omitted=await photo(key+'-listener');}
    finally{check(X.leaveOut(2,false)===n,'lost parts');}
    const again=await photo(start.mask);restored(key+'-listener',start,again);
    return omitted;
  }
  s.frames.push(await listener('live',base));
  for(const [key,o] of Object.entries(objects)){
    const prior=o.layers.mask;
    let clear,empty;
    try{
      o.layers.set(31);
      clear=await photo(key);empty=await listener(key,clear);
      check(o.layers.mask===2**31,'bad layer '+key);
    }finally{o.layers.mask=prior;}
    restored(key,base,await photo(0));
    // Full shell-off pixels have a different background. Grip/words
    // differ locally, so store those as XORs from the original live view.
    shots.push({label:key+'-'+s.step,index:s.index,step:s.step,clock:s.clock,part:key,
      frames:key==='shell'?[clear,empty]:[{...base},clear,empty]});
  }
  check(before===JSON.stringify(state()),'world, panel or cameras moved');
  s.identical=true;
}

async function visit({rows,steps,marks,omit,seed,study,eye,after},counter,observe,measure){
  const H=window.__headset,G=window.__game,X=window.__gameXR,L=H.controllers.left,R=H.controllers.right;
  const {sample,beats}=observe(),before=G.night(),log=[],shots=[],idle=new Set(omit);
  const check=(ok,reason)=>{if(!ok)throw Error(reason);};
  const xyz=p=>[p.x,p.y,p.z],rot=p=>[...xyz(p),p.w];
  const pad=c=>{const g=c.inputSource.gamepad;return {pos:xyz(c.position),rot:rot(c.quaternion),
    axes:[...g.axes],buttons:g.buttons.map(b=>b.value)};};
  function use(c,r){
    c.position.set(...r.pos);c.quaternion.set(...r.rot);c.updateAxes('thumbstick',...r.axes.slice(2));
    for(const [name,i] of [['trigger',0],['squeeze',1],['thumbstick',3]])c.setButtonValueImmediate(name,r.buttons[i]);
  }
  function apply(a){
    H.position.set(...a.head.slice(0,3));H.quaternion.set(...a.head.slice(3));use(L,a.left);use(R,a.right);
  }
  let first=null,interruption=null;
  async function tick(i,n,save,label){
    counter.begin(i===null?!save:idle.has(i));X.hold(true,n||1);
    const [t,a,p]=await Promise.all([X.after(n),save&&X.picture('image/png'),save&&X.probe()]);
    const controls={n,head:[...xyz(H.position),...rot(H.quaternion)],left:pad(L),right:pad(R)};
    const draws=counter.read(),k=i===null?null:steps[i];
    check(!draws.error&&t.presenting&&t.seen.now==='visible'&&t.views===2&&t.wish.hands===2&&
      t.source==='VR sticks and hands'&&t.tier==='quest'&&t.settings.light==='right','headset '+i);
    const r={i,controls,k,draws,clock:t.step,frame:t.counts.pictures,phase:t.phase,views:t.views,game:t.game,
      head:t.head,rig:t.rig,wish:t.wish,hand:t.hands.left,grip:t.way.cur,last:t.way.last,
      pulses:t.way.pulses,prompt:t.words.prompt,catch:t.catch,veil:t.veil};
    if(i!==null){
      if(i<2)check(t.phase==='title','left the title early');
      else{
        if(i===2){
          first=G.night();
          check(first.night===1&&first.seed===seed&&!first.brain&&first.player.room==='office'&&first.step===0,'start');
        }
        check(t.game.steps===k&&['night','caught'].includes(t.phase),'stopped at '+k+' '+t.phase+' '+t.game.steps);
        if(t.phase==='caught'){
          const end=G.night();
          interruption={i,step:k,clock:t.step,t:end.t,result:end.result,catch:t.catch,phase:t.phase};
        }else if(i>2){r.now=sample();check(r.now.k===k,'body clock');}
      }
    }
    if(save)r.figure=G.screen().creatures?.[2];
    const index=log.length;log.push(structuredClone(r));
    if(save){
      for(const v of [a.state,p.state])check(v.step===t.step&&v.counts.pictures===r.frame&&
        v.game.steps===t.game.steps&&v.views===2&&v.words.prompt===r.prompt&&v.way.pulses===r.pulses,'drift '+k);
      check(!draws.omit&&draws.canvas>0&&draws.skipped===0,'no canvas '+label);
      const s={index,label,step:t.game.steps,clock:t.step,frames:[{mask:0,draws,frame:r.frame,gl:p.eyes,
        url:a.url,head:t.head,rig:t.rig,veil:t.veil,hide:t.hide,words:t.words.promptLines,
        torch:t.torch,edge:t.way.drawn,catch:t.catch}]};
      shots.push(s);
      console.log('Van XR',label,t.phase,t.game.phase,r.now?.mode,r.now?.t,r.pulses,r.prompt);
      if(study.includes(k))await measure({G,X,counter,s,shots,r,check,eye});
    }
    return t;
  }
  check(before.phase==='title'&&!before.night,'not the first title');
  apply(rows[0]);X.hold(true,1);check(await X.enter(),'could not enter');
  for(const [i,row] of rows.entries()){
    apply(row);const k=steps[i];await tick(i,row.n,i>2&&marks.includes(k),'step-'+k);
    if(interruption)break;
  }
  if(interruption){
    let at=interruption.catch.steps;
    for(const k of after){
      if(k<=at)continue;
      check(k-at<=60,'long interval');
      await tick(null,k-at,[12,85,180].includes(k),'end-'+k);at=k;
    }
    check(G.night().phase==='title','did not return to title');
  }
  return {device:H.name,before,first,log,beats,shots,interruption,stop:null,final:G.night()};
}

export function plan(mode,cloud=false){
  const a=path(mode),L=a.labels;
  const end=cloud?L.closestPass:mode==='search'?L.halfMetre:L.pause;
  const timeline=a.timeline.filter(q=>q.k<=end),rows=a.rows.slice(0,timeline.length);
  const steps=timeline.map(q=>q.k),marks=cloud?[end]:[...study,L.heldShort,
    ...(mode==='search'?[L.free,L.last,L.halfMetre]:[L.halfMetre,L.five])];
  const omit=timeline.filter(t=>t.i>=5&&!marks.includes(t.k)).map(t=>t.i);
  const payload={rows,steps,marks,omit,seed:a.seed,study:cloud?[]:study,eye:640,after:cloud?[]:[12,60,84,85,120,179,180,240]};
  eq(steps.at(-1),end);eq(steps.filter(k=>marks.includes(k)),marks);
  const code='('+visit+')('+j(payload)+',('+canvasCounter+')(),('+observeNight+'),'+(cloud?'null':'('+measure+')')+')';
  const observeScene=cloud?null:'('+sceneReader+')();';
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain)\(/.test(code));
  if(cloud)assert(!/leaveOut|layers\.set|__boxView/.test(code));
  new Function('return '+code);if(observeScene)new Function(observeScene);
  return {...a,rows,timeline,payload,marks,commands:hash(rows),code,observeScene,who:!cloud&&mode==='search'?'listener':null};
}
export function readVisit(dir,mode){
  const p=plan(mode),r=readPinned(dir,p,trial),v=r.v;
  eq(v.summary,trial);eq([v.device,v.before.phase,v.first.seed,v.first.player.room],['Meta Quest 3','title',1,'office']);
  const input=v.log.filter(l=>l.i!==null);
  eq(input.map(l=>l.controls),p.rows);
  eq(input.map(l=>l.k),p.timeline.map(q=>q.k));eq(v.interruption?.result?.caughtBy??null,p.who);
  eq(v.final.phase,p.who?'title':'night');
  eq(v.shots.filter(s=>s.label.startsWith('step-')).map(s=>s.step),p.marks);
  eq(v.beats.length,Math.ceil(p.timeline.at(-1).k/per));
  for(const l of v.log){
    assert(!l.draws.error&&l.views===2);
    if(l.i!==null)eq(l.draws.omit,p.payload.omit.includes(l.i));
    if(l.draws.omit)eq(l.draws.canvas,0);
  }
  console.log('Visit',mode,r.visit,r.observations,input.length,v.beats.length,v.shots.length,v.final.phase);
  return r;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,w,...keys]=process.argv.slice(2);
  if(op==='plan'){
    for(const [mode,cloud] of [['search',false],['patrol',false],['patrol',true]]){
      const p=plan(mode,cloud);
      console.log(mode,cloud?'T4':'compare',p.rows.length,p.commands,sha(p.code),p.marks.join(','));
    }
  }else{
    assert(['read','record'].includes(op));
    const b=op==='record'?await compile(root,trial.game):null;
    if(b)eq(b.summary,trial);
    for(const mode of keys.length?keys:visits){
      const dir=join(w,'box484-'+mode);
      const f=statfsSync('.');console.log('Free KiB',f.bsize*f.bavail/1024);
      if(b)await recordPinned(dir,plan(mode),b,trial);
      readVisit(dir,mode);
    }
  }
}
