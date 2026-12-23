// R633. Title to dawn. Only the head samples between two stationary
// packets change. A lean in tracking space is NOT a move of the player.
// The eye comparisons are taken from the normal live pass. Optionally
// inspect individual draw layers *after* it, on that same held tick.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {plan as thrown} from './gauntlet-lure.mjs';
import {trial as stock} from './gauntlet-stage.mjs';
import {compile} from './gauntlet-build.mjs';
import {readPinned,recordPinned} from './between-live.mjs';
import {compress} from './night-xr-tape.mjs';
import {hz,hash,sha} from './listener-walk.mjs';
export {stock};
const eq=assert.deepStrictEqual,j=JSON.stringify,copy=structuredClone;
export const looks=['turn','down','lean','quiet','short','ahead'];

// Find the one installed stereo view, not the view from a security camera.
function observe(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set(),views=new Set();
  hub.addEventListener('observe',({detail:m})=>{
    if(m.isScene)scenes.add(m);
    if(m.isWebGLRenderer)views.add(m);
  });
  window.__tentView=()=>{
    const main=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.getObjectByName('xr hide'));
    const clients=[...views].filter(c=>c.xr?.isPresenting);
    if(main.length!==1||clients.length!==1)throw Error('No unique tent and XR camera');
    const find=name=>{
      const o=main[0].getObjectByName(name);
      if(!o?.isMesh||!o.visible||!o.parent.visible||o.layers.mask===2**31)throw Error('Not visible: '+name);
      return o;
    };
    return {shell:find('xr hide'),panel:find('xr words prompt'),edge:find('way edge inside'),
      hand:find('hand: left'),cameras:clients[0].xr.getCamera().cameras};
  };
}

// Inside the live photograph callback. All layer changes are temporary,
// on the emulator only. Keep two independent GL reads per stereo pair.
async function inspect(s,grip){
  const {panel,shell,edge,hand,cameras}=window.__tentView(),joint=s.frames[0],objects={panel,shell,edge,hand};
  check(r.player.hidden==='H12'&&r.game.phase==='hidden'&&r.edge.code==='H12'&&
    r.edge.mode==='out'&&r.actors[2].id==='listener'&&r.veil.dark===0&&cameras.length===2,'not inside H12');
  const poses=()=>Object.values(objects).map(o=>({name:o.name,mask:o.layers.mask,
    order:o.renderOrder,matrix:o.matrixWorld.toArray()}));
  const eyes=()=>cameras.map(c=>c.projectionMatrix.clone().multiply(c.matrixWorld.clone().invert())
    .multiply(panel.matrixWorld).toArray());
  const snap=()=>JSON.stringify([G.night(),poses(),eyes(),X.promptIn()]);
  const start=snap(),tex=panel.material.map.image,png=tex.toDataURL('image/png');
  const {width,height}=panel.geometry.parameters;
  s.ink={pose:poses(),eyes:eyes(),size:[width,height],texture:png};
  const put=(part,a,b,c)=>{
    check(a.url===c.url&&JSON.stringify(a.gl)===JSON.stringify(c.gl),'not restored: '+part);
    shots.push({index:s.index,clock:s.clock,label:part+'-'+s.step,part,step:s.step,
      frames:[{...a,mask:0},{...b,mask:part},{...c,mask:0}]});
  };
  async function photo(){
    counter.begin(false);
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]),a=f.state;
    for(const u of [a,p.state])check(u.game.steps===s.step&&u.step===r.clock&&u.views===2&&
      u.words.prompt===r.prompt&&u.way.pulses===r.pulses&&u.counts.pictures===a.counts.pictures,'tick changed');
    return {draws:counter.read(),url:f.url,gl:p.eyes,frame:a.counts.pictures,head:a.head,
      rig:a.rig,torch:a.torch,veil:a.veil,hide:a.hide,catch:a.catch,edge:a.way.drawn,words:a.words.promptLines};
  }
  async function pair(part,base,o=null){
    const mask=o?.layers.mask;
    let hidden,parts;
    try{
      if(o)o.layers.set(31);
      else{parts=X.leaveOut(2,true);check(parts>0,'no Listener');}
      hidden=await photo();
      if(o)check(o.layers.mask===2**31,'slot changed');
    }finally{
      if(o)o.layers.mask=mask;
      else check(X.leaveOut(2,false)===parts,'failed to restore Listener');
    }
    put(part,base,hidden,await photo());
  }
  // At the grip, measure the hand and edge with the ink removed so
  // an opaque glyph cannot hide its own intersection from the check.
  await pair('visible',joint);
  const p=panel.layers.mask,h=shell.layers.mask;
  let clear;
  try{
    panel.layers.set(31);clear=await photo();
    await pair('clear',clear);
    if(grip){await pair('edge',clear,edge);await pair('hand',clear,hand);}
    else{
      shell.layers.set(31);
      const bare=await photo();
      await pair('bare',bare);
      check(shell.layers.mask===2**31&&panel.layers.mask===2**31,'shell mask changed');
      shell.layers.mask=h;check((await photo()).url===clear.url,'shell not restored');
    }
  }finally{panel.layers.mask=p;shell.layers.mask=h;}
  put('panel',joint,clear,await photo());
  check(start===snap()&&png===tex.toDataURL('image/png'),'scene moved');
  s.display.identical=true;
}

export function program(key,p,rows,marks,study=[],grip=false,end=null){
  let k=-hz;
  const timeline=rows.map(({n},i)=>({i,k:k+=n}));
  const contact=end?.step??p.contact,who=end?.who??p.who;
  const liveAt=timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
  eq(liveAt.map(i=>timeline[i].k),marks);eq(marks.at(-1),contact);
  assert(study.every(t=>marks.includes(t)&&t<contact));compress(rows);
  const omit=timeline.filter(t=>t.i>=5&&!liveAt.includes(t.i)).map(t=>t.i);
  const after=who?[1,4,8,12,18,30,60,84,85,120,179,180,240]:p.after;
  const payload={...p.payload,rows,marks,liveAt,after};
  let code=p.code;
  const swap=(a,b)=>{eq(code.split(a).length,2,a.slice(0,52));code=code.replace(a,()=>b);};
  swap(j(p.payload),j(payload));
  swap('idle=new Set('+j(p.omit)+')','idle=new Set('+j(omit)+')');
  if(who){
    assert(['listener','statue','lamp'].includes(who));
    swap("check(interruption.phase==='dawn'&&!t.catch&&interruption.result.win,'not the expected dawn');",
      "check(interruption.phase==='caught'&&t.catch&&interruption.result.caughtBy==="+j(who)+",'wrong catch');");
    swap("check(at===0&&interruption.step===43186,'wrong dawn time');",
      "check(at===t.catch.steps&&interruption.step==="+contact+",'wrong catch time');");
  }
  let observeScene;
  if(study.length){
    observeScene='('+observe.toString()+')();';new Function(observeScene);
    const tag='edge:v.way.drawn,words:v.words.promptLines}]});';
    swap(tag,tag+'\n    if('+j(study)+'.includes(r.game.steps)&&label.startsWith("step-"))await ('+
      inspect.toString()+')(shots.at(-1),'+j(grip)+');');
  }
  assert(!/\.(put|stand|place|startNight|setSource|setPose|carry|lightOut|hideEye|handsOut|feedAgain)\(/.test(code));
  new Function('return '+code);
  return {...p,mode:key,rows,timeline,commands:hash(rows),code,observeScene,marks,study,grip,
    liveAt,after,omit,payload,contact,who};
}

export function plan(key,compact=false){
  assert(looks.includes(key));
  const lean=['lean','quiet'].includes(key),low=lean||key==='down';
  const p=thrown(['short','quiet'].includes(key)?'short':'reach'),rows=[];
  for(const {i,k} of p.timeline){
    const r=p.rows[i];
    if(k<=39871||k>40471){rows.push(copy(r));continue;}
    eq([r.n,r.head.slice(3),r.left.axes.slice(2),r.right.axes.slice(2)],[60,[0,0,0,1],[0,0],[0,0]]);
    // Same 60 Hz clock. Split ten stationary packets into five-step
    // readings, with a smooth voluntary lean before the closest pass.
    for(let t=k-55;t<=k;t+=5){
      const row=copy(r);row.n=5;
      const turn=Math.min(1,(t-39871)/180,(40471-t)/180);
      const bend=Math.max(0,Math.min(1,(t-40051)/105,(40351-t)/105));
      const ease=bend*bend*(3-2*bend),u=lean?ease:0;
      const pitch=key==='ahead'?0:-12*turn-(low?10*ease:0),yaw=key==='ahead'?0:-42*turn;
      const a=Math.PI/180,q=new Quaternion().setFromEuler(new Euler(pitch*a,yaw*a,0,'YXZ'));
      row.head=[.09*u,r.head[1]-.15*u,-.08*u,...q.toArray()].map(x=>Math.fround(x)||0);
      rows.push(row);
    }
  }
  const marks=[39337,39338,39379,39406,39481,39571,39871,39991,40051,40111,40141,
    40156,40171,40186,40201,40216,40231,40246,40261,40276,40291,40321,40351,40471,43186];
  const study=key==='turn'||key==='lean'?[40186,40201,40216]:key==='down'?[40201]:[];
  // The short readback uses exactly the same commands, actor clocks,
  // end and observation times. Only save the layer pairs at closest pass.
  const out=program(key,p,rows,marks,compact?study.filter(t=>t===40201):study);
  eq(out.timeline.at(-1).k,p.contact);
  return out;
}

export function readVisit(dir,p,pin=stock){
  const item=readPinned(dir,p,pin),{v}=item;
  eq([v.first.seed,v.summary,v.interruption.step,v.interruption.result.caughtBy,v.final.phase],
    [32,pin,p.contact,p.who,'title']);
  eq(v.log.filter(r=>r.i!==null).map(r=>r.controls),p.rows.slice(0,v.interruption.i+1));
  const live=v.shots.filter(s=>!s.part);
  eq(live.map(s=>s.label),[...p.marks.slice(0,-1).map(k=>'step-'+k),'interrupted',...p.after.map(k=>'end-'+k)]);
  eq(live.filter(s=>s.ink).map(s=>s.step),p.study);
  for(const s of live){
    const r=v.log[s.index],f=s.frames[0];
    eq([s.clock,s.step,f.mask,f.gl,f.frame,f.draws.error,f.draws.omit],[r.clock,r.game.steps,0,s.display.gl,r.count,0,false]);
    assert(f.draws.canvas>0);
  }
  return item;
}
export async function run(dir,p,b){
  await recordPinned(dir,p,b,b.summary);
  const {visit,observations,v}=readVisit(dir,p,b.summary);
  console.log(p.mode,visit,observations,v.log.length,v.beats.length,v.shots.length);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,key,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='plan')for(const k of looks){
    const p=plan(k);console.log(k,p.commands,sha(p.code),p.rows.length,p.marks.length,p.study.length);
  }else if(op==='record'||op==='brief'){
    const b=await compile(root,stock.game);eq(b.summary,stock);
    await run(dir,plan(key,op==='brief'),b);
  }else{
    assert(['read','brief-read'].includes(op));const {visit,v}=readVisit(dir,plan(key,op==='brief-read'));
    console.log(visit,v.shots.length);
  }
}
