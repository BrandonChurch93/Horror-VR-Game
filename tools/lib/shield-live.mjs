// R636. One unmodified night per fresh page. Snapshot both eyes on the
// actual XR callback; there is no actor, prop or camera manipulation.
// node tools/lib/shield-live.mjs stock miss out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {route,modes,seed,start} from './shield-route.mjs';
import {compile} from './tent-lower-build.mjs';
import {trial as stock} from './tent-lower-pair.mjs';
import {canvasCounter} from './court-xr-live.mjs';
import {readPinned,recordPinned} from './between-live.mjs';
import {hash,sha,per} from './listener-walk.mjs';
export {stock};
const eq=assert.deepStrictEqual;
export const pictures=['wall','front','approach','closest','afterRule','passed','across','back','overShoulder',
  'door','short','pull','listen','near','passing','search'];

// Same native rules observation on desktop, both emulated eyes and the
// T4. The rules callback occurs before the next body step, not on a shot.
export function observeNight(){
  const G=window.__game,C=window.__play.copies,beats=[];
  const check=(ok,what)=>{if(!ok)throw Error(what);};
  let session;
  G.onSounds((sounds,events,s)=>{
    check(!session||session===s,'changed session');session=s;
    const n=s.night,b=s.body.state,a=n.C[2],m=s.body.makers[16],p=s.inputs.at(-1);
    check(!s.brain&&m.code==='N17'&&a.id==='listener'&&m.node===2705&&!m.canThrow,'wrong night');
    const at=n.posOf(a);
    beats.push(structuredClone({k:b.steps,t:n.t,step:n.step,bumps:p.bumps,pace:p.pace,flash:p.flash,mode:a.mode,
      target:a.last,node:a.node,heard:a.heardAt,loud:a.loud,at,guard:[b.x,b.z],player:n.P.node,
      distance:a.dP,physical:Math.hypot(b.x-at[0],b.z-at[1]),hidden:n.P.hidden,phase:b.phase,entering:n.P.entering,
      open:n.hideOpen[10],other:n.C.slice(0,2).map(o=>[o.id,o.mode,o.node]),held:b.holding,
      signal:n.sounds,events,sounds,trigger:m.knock,until:n.nmDone[m.i]}));
  });
  function sample(){
    const b=session.body.state,n=session.night,a=n.C[2],copy=C.at('N17'),kind=copy.kind;
    const peers=C.list().filter(q=>q.kind===kind),i=peers.findIndex(q=>q.code==='N17');
    const parts=C.group.children.filter(m=>m.userData.prop===kind).map(m=>{
      const matrix=m.matrixWorld.clone();m.getMatrixAt(i,matrix);
      return [m.userData.part,m.count,m.geometry.index.count/3,matrix.premultiply(m.matrixWorld).toArray()];
    });
    check(i>=0&&parts.length>0&&copy.shown,'missing model');
    return structuredClone({k:b.steps,t:n.t,at:[b.x,b.z],yaw:b.yaw,pitch:b.pitch,phase:b.phase,pace:b.pace,
      eye:b.eye,torch:b.torch,held:b.holding,offered:b.offer,prompt:b.prompt,focus:b.focus?.o?.code,
      hidden:b.hidden,inside:n.P.hidden,open:n.hideOpen[10],mode:a.mode,actor:n.posOf(a),target:a.last,
      copy,parts,adjacent:['N1','N2','N6','N14','N15','N16','N33'].map(k=>C.at(k)),
      item:G.things().makers[16]});
  }
  return {sample,beats};
}

async function stereo({rows,steps,marks,omit,seed},counter,observe){
  const H=window.__headset,G=window.__game,X=window.__gameXR,L=H.controllers.left,R=H.controllers.right;
  const {sample,beats}=observe(),before=G.night(),log=[],shots=[],idle=new Set(omit);
  let first=null;
  const check=(ok,reason)=>{if(!ok)throw Error(reason);};
  function use(c,r){
    c.position.set(...r.pos);c.quaternion.set(...r.rot);
    c.updateAxes('thumbstick',...r.axes.slice(2));
    for(const [name,i] of [['trigger',0],['squeeze',1],['thumbstick',3]])c.setButtonValueImmediate(name,r.buttons[i]);
  }
  function apply(a){
    H.position.set(...a.head.slice(0,3));H.quaternion.set(...a.head.slice(3));use(L,a.left);use(R,a.right);
  }
  const xyz=p=>[p.x,p.y,p.z],rot=p=>[...xyz(p),p.w];
  const pad=c=>{const g=c.inputSource.gamepad;return {pos:xyz(c.position),rot:rot(c.quaternion),
    axes:[...g.axes],buttons:g.buttons.map(b=>b.value)};};
  check(before.phase==='title'&&!before.night,'not the first title');
  apply(rows[0]);X.hold(true,1);check(await X.enter(),'could not enter');
  for(const [i,row] of rows.entries()){
    const {n}=row,k=steps[i],save=marks.includes(k)&&i>2;
    apply(row);counter.begin(idle.has(i));X.hold(true,n||1);
    const [t,shot,probe]=await Promise.all([X.after(n),save&&X.picture('image/png'),save&&X.probe()]);
    const controls={n,head:[...xyz(H.position),...rot(H.quaternion)],left:pad(L),right:pad(R)};
    const draws=counter.read();
    check(!draws.error&&t.presenting&&t.seen.now==='visible'&&t.views===2&&t.wish.hands===2&&
      t.source==='VR sticks and hands'&&t.tier==='quest'&&t.settings.light==='right','headset '+i);
    const rec={i,controls,k,draws,clock:t.step,frame:t.counts.pictures,phase:t.phase,views:t.views,
      game:t.game,head:t.head,rig:t.rig,wish:t.wish,hand:t.hands.left,grip:t.way.cur,
      last:t.way.last,pulses:t.way.pulses,prompt:t.words.prompt};
    if(i<2)check(t.phase==='title','left the title early');
    else{
      if(i===2){
        first=G.night();
        check(first.night===1&&first.seed===seed&&!first.brain&&first.player.room==='office'&&first.step===0,'start');
      }
      check(t.phase==='night'&&t.game.steps===k,'stopped at '+k+' '+t.phase+' '+t.game.steps);
      if(i>2){rec.now=sample();check(rec.now.k===k,'body clock');}
    }
    log.push(structuredClone(rec));
    if(save){
      for(const v of [shot.state,probe.state])check(v.step===t.step&&v.counts.pictures===rec.frame&&
        v.game.steps===k&&v.views===2&&v.words.prompt===rec.prompt&&v.way.pulses===rec.pulses,'drift '+k);
      check(!draws.omit&&draws.canvas>0&&draws.skipped===0,'no canvas '+k);
      shots.push({index:i,label:'step-'+k,step:k,clock:t.step,frames:[{mask:0,draws,frame:rec.frame,
        gl:probe.eyes,url:shot.url,head:t.head,rig:t.rig,veil:t.veil,hide:t.hide,words:t.words.promptLines}]});
      console.log('Van XR',k,rec.now.at,rec.now.item.drawn,rec.now.mode,rec.now.phase,rec.prompt);
    }
  }
  return {device:H.name,before,first,log,beats,shots,interruption:null,stop:null,final:G.night()};
}
export function plan(mode,{single}={}){
  const r=route(mode),labels=single?[single]:pictures;
  const marks=labels.map(l=>r.labels[l]);
  const index=single?r.timeline.findIndex(t=>t.k===marks[0]):r.timeline.length-1;
  const timeline=r.timeline.slice(0,index+1),rows=r.rows.slice(0,index+1),steps=timeline.map(t=>t.k);
  eq(steps.filter(k=>marks.includes(k)),marks);
  const omit=timeline.filter(t=>t.i>=5&&!marks.includes(t.k)).map(t=>t.i);
  const payload={rows,steps,marks,omit,eye:640,seed};
  const code='('+stereo+')('+JSON.stringify(payload)+',('+canvasCounter+')(),('+observeNight+'))';
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain|leaveOut)\(/.test(code));
  new Function('return '+code);
  return {...r,rows,commands:hash(rows),timeline,payload,code,marks,who:null};
}
export function readXR(dir,mode,pin){
  const p=plan(mode),r=readPinned(dir,p,pin),{v}=r;
  eq(v.summary,pin);eq(v.first.seed,seed);eq(v.final.phase,'night');
  eq(v.log.map(a=>a.controls),p.rows);eq(v.log.map(a=>a.k),p.timeline.map(a=>a.k));
  eq(v.shots.map(s=>s.step),p.marks);
  for(const l of v.log){
    assert(!l.draws.error&&l.views===2);
    eq(l.draws.omit,p.payload.omit.includes(l.i));
    if(l.draws.omit)eq(l.draws.canvas,0);
  }
  eq(v.beats.length,Math.ceil(p.labels.safe/per));
  return r;
}
export async function runXR(dir,key,b,pin){
  await recordPinned(dir,plan(key),b,pin);
  const {visit,observations,v}=readXR(dir,key,pin);
  console.log('Checked',key,visit,observations,v.log.length,v.beats.length,v.shots.length);
  const changes=v.beats.filter((q,i)=>q.t>=start/60&&(q.bumps.length||q.mode!==v.beats[i-1].mode||
    q.hidden!==v.beats[i-1].hidden||q.heard!==v.beats[i-1].heard));
  for(const q of changes)console.log('Rules',q.k,q.t,q.mode,q.target,q.heard,q.hidden,JSON.stringify(q.signal));
  console.log('Shelter',v.log.at(-1).now.phase,v.log.at(-1).now.at,v.log.at(-1).now.mode);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,key,dir,pin,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='plan'){
    for(const m of modes){
      const p=plan(m);console.log(m,p.commands,sha(p.code),p.rows.length,p.marks,JSON.stringify(p.labels));
    }
  }else if(op==='stock')await runXR(dir,key,await compile('.',stock.game),stock);
  else{
    eq(op,'read');const r=readXR(dir,key,pin?JSON.parse(read(pin)):stock);
    console.log(r.visit,r.observations,r.v.log.length,r.v.beats.length);
  }
}
