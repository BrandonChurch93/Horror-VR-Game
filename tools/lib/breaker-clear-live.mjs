// R628. Only schedule camera reads on the existing sneak tape. A controller
// packet, including an unsampled one, is never skipped or subdivided.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {schedule as sneak} from './after-cover-live.mjs';
import {controls} from './breaker-clear-hands.mjs';

const eq=assert.deepStrictEqual,j=JSON.stringify;
export const visits=['left','right','release','look'];
export const study=[22037,22068,22172,22275];
export const marks=[19680,19741,19759,19877,22007,22037,22067,22068,22072,
  22172,22275,22276,22292,22387,22447,22567,22597];
export const masks=['panel','hand','lever','statue','lamp','listener'];

// A second driver's head motion, not an assist in the game. The handle on
// the level-head recording was 55.37 degrees below the eye at the grip,
// 46.99 at halfway and 12.31 at the last count. Follow those bearings
// with a fixed tape. There is no scene feedback and no new frame boundary.
const pitchKnots=[[21947,0],[22007,-27],[22037,-55.37],[22072,-55.37],
  [22112,-56.42],[22132,-55.34],[22152,-52.27],[22172,-46.99],
  [22192,-44.79],[22212,-35.8],[22232,-33.25],[22252,-22.76],
  [22272,-13.49],[22275,-12.31],[22276,-12.31],[22292,0]];
export function pitchAt(k){
  const i=pitchKnots.findIndex(([step])=>step>=k);
  if(i<1)return 0;
  const [a,x]=pitchKnots[i-1],[b,y]=pitchKnots[i];
  return x+(y-x)*(k-a)/(b-a);
}
function followHandle(){
  // Several consecutive packets reuse the same head array.
  const p=controls('left'),rows=p.rows.map(r=>structuredClone(r));
  for(const {k,i} of p.timeline){
    const a=pitchAt(k)*Math.PI/360;
    if(!a)continue;
    eq(rows[i].head.slice(3),[0,0,0,1]);
    rows[i].head.splice(3,4,Math.fround(Math.sin(a)),0,0,Math.fround(Math.cos(a)));
  }
  eq(rows.map((r,i)=>({...r,head:[...r.head.slice(0,3),...p.rows[i].head.slice(3)]})),p.rows);
  return {...p,rows,commands:hash(rows)};
}

// This runs before the client. Three's observation hook gives the ACTUAL
// rendered objects and lens matrices, not a reconstruction from player yaw.
function watch(){
  const scenes=new Set(),views=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',({detail:o})=>{
    if(o.isScene)scenes.add(o);
    if(o.isWebGLRenderer)views.add(o);
  });
  window.__readLever=()=>{
    const main=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.getObjectByName('breaker_lever@J1'));
    const clients=[...views].filter(x=>x.xr?.isPresenting);
    if(main.length!==1||clients.length!==1)throw Error('not one game and headset');
    const find=name=>{
      const m=main[0].getObjectByName(name);
      if(!m?.isMesh||!m.visible||!m.parent.visible||m.layers.mask===2**31)throw Error('expected '+name);
      return m;
    };
    const lever=find('breaker_lever__lever__metal');
    if(lever.parent.name!=='breaker_lever@J1')throw Error('not the installed lever');
    return {panel:find('xr words prompt'),hand:find('hand: left'),lever,cameras:clients[0].xr.getCamera().cameras};
  };
}

// Inside photograph(), where the joint display, rig and game clock are
// already known. Compare each subject with the text OFF. Otherwise opaque
// letters would erase the very pixels being tested for overlap.
async function inspect(){
  const {panel,hand,lever,cameras}=window.__readLever(),tex=panel.material.map.image;
  const pose=()=>[panel,hand,lever].map(o=>({name:o.name,mask:o.layers.mask,order:o.renderOrder,
    matrix:o.matrixWorld.toArray()}));
  const eyes=()=>cameras.map(c=>c.projectionMatrix.clone().multiply(c.matrixWorld.clone().invert())
    .multiply(panel.matrixWorld).toArray());
  const snap=()=>JSON.stringify([G.night(),pose(),eyes(),X.promptIn()]);
  const start=snap(),image=tex.toDataURL('image/png'),{width,height}=panel.geometry.parameters;
  check(cameras.length===2&&r.prompt&&r.game.phase==='free'&&s.display.identical,'no original '+s.step);
  check(r.breaker.panel.real&&r.breaker.panel.body===lever.parent.name&&hand.isSkinnedMesh,'wrong grip');
  s.ink={pose:pose(),size:[width,height],texture:image,eyes:eyes()};
  const joint=s.frames[0],saved=panel.layers.mask;
  async function read(mask){
    counter.begin(false);
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]),a=f.state;
    for(const u of [a,p.state])check(u.game.steps===s.step&&u.step===r.clock&&u.views===2&&
      u.words.prompt===r.prompt&&u.way.pulses===r.pulses&&u.counts.pictures===a.counts.pictures,
      'clock moved '+mask);
    return {mask,draws:counter.read(),url:f.url,gl:p.eyes,frame:a.counts.pictures,head:a.head,rig:a.rig,
      torch:a.torch,veil:a.veil,hide:a.hide,catch:a.catch,edge:a.way.drawn,words:a.words.promptLines};
  }
  function put(part,frames){
    shots.push({index:s.index,clock:s.clock,label:part+'-'+s.step,part,step:s.step,frames});
  }
  let bare;
  try{
    panel.layers.set(31);
    bare=await read('panel');
    check(panel.layers.mask===2**31,'text remained on its original layer');
    for(const [part,obj,actor] of [['hand',hand],['lever',lever],['statue',null,0],['lamp',null,1],['listener',null,2]]){
      const mask=obj?.layers.mask;
      let off,count;
      try{
        if(obj)obj.layers.set(31);
        else{count=X.leaveOut(actor,true);check(count>0&&state.creatures[actor].id===part,'actor '+part);}
        off=await read(part);
        check(panel.layers.mask===2**31&&(!obj||obj.layers.mask===2**31),'mask drift '+part);
      }finally{
        if(obj)obj.layers.mask=mask;
        else check(X.leaveOut(actor,false)===count,'restore actor '+part);
      }
      const back=await read(0);
      check(back.url===bare.url,'background not restored '+part);
      put(part,[{...bare,mask:0},off,back]);
    }
  }finally{panel.layers.mask=saved;}
  const restored=await read(0);
  check(restored.url===joint.url&&start===snap()&&image===tex.toDataURL('image/png'),'display not restored');
  put('panel',[{...joint},bare,restored]);
}

export function schedule(key){
  assert(visits.includes(key));
  const p=sneak('sneak'),next=key==='look'?followHandle():controls(key);
  const {rows,commands,timeline,hand,query}=next;
  eq([p.rows.length,p.seed,p.cover,p.commands],[551,425,'H9','c5776cc966e2c0a06c3b832e0b5e751774e2e03affa1c7ec9b3ee5bafa63d4eb']);
  eq([commands,timeline],[hash(rows),p.timeline]);
  eq(query,{...p.query,xrlight:key==='right'?'left':'right'});
  eq(hand,key==='right'?'right':'left');
  if(key==='left')eq(rows,p.rows);
  const liveAt=timeline.filter(t=>marks.includes(t.k)).map(q=>q.i);
  eq(liveAt.map(i=>timeline[i].k),marks);
  assert(marks.every(k=>p.marks.includes(k)));
  // Leave the original drawing schedule intact. Read just the pair of
  // displays at the listed steps instead of saving every corridor turn.
  const payload={...p.payload,rows,marks,liveAt};
  let code=p.code;
  function swap(a,b){eq(code.split(a).length,2);code=code.replace(a,()=>b);}
  swap(j(p.payload),j(payload));
  if(key==='right')swap('r.light==="right"','r.light==="left"');
  const where="check(JSON.stringify(state)===JSON.stringify(G.night()),'night changed during '+label);";
  swap(where,'if('+j(study)+'.includes(s.step))await ('+inspect.toString()+')();\n    '+where);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain)\(/.test(code));
  const observeScene='('+watch.toString()+')();';
  new Function('return '+code);new Function(observeScene);
  return {...p,mode:'breaker-'+key,hand,query,rows,commands,timeline,marks,payload,code,observeScene};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const key of visits){
    const p=schedule(key);
    console.log(key,p.rows.length,p.commands,sha(p.code),sha(p.observeScene),p.payload.liveAt.length);
  }
}
