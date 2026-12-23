// R642. Drive each fresh Meta Quest 3 emulator by inputs only, from the
// title. The three packets before gameplay and every control tick are pinned.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {routeFor,routes,pins,seed} from './rack-route.mjs';
import {compile,stock} from './rack-build.mjs';
import {game} from './rack-id.mjs';
import {canvasCounter} from './court-xr-live.mjs';
import {readPinned,recordPinned} from './between-live.mjs';
import {hash,sha} from './listener-walk.mjs';
import {tape} from './court-crate.mjs';
import {Euler,Quaternion} from 'three';
const eq=assert.deepStrictEqual;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const unroll=rows=>hash(rows.slice(3).flatMap(({n,...row})=>Array(n).fill(row)));
// Optional observer on the public session handed to the sound listener.
// Call the actual step once with its original receiver and arguments.
// No edits to an input, a state, the route, rendering or the clock.
async function trace(run){
  const ticks=[];let body,step;
  window.__game.onSounds((sounds,told,s)=>{
    if(body)return;
    body=s.body;step=body.step;
    if(body.state.steps!==0)throw Error('late observer');
    body.step=function(...args){
      const out=step.apply(this,args),b=body.state,n=s.night,c=n.C[2],i=args[0];
      if(b.steps!==ticks.length+1)throw Error('missed step');
      ticks.push(structuredClone({k:b.steps,at:[b.x,b.z],eye:b.eye,yaw:b.yaw,pitch:b.pitch,
        pace:b.pace,torch:b.torch,phase:b.phase,hide:b.hidden,tablet:b.tablet,holding:b.holding,offer:b.offer,
        intent:[i.move,i.turn,i.pace,i.use,i.grab,i.flashlight,i.crouch,i.tablet,i.beam,i.hand],
        listener:[c.mode,c.node,c.last,c.heardAt,c.loud],night:[n.step,n.t,n.P.hidden,n.P.entering,n.nmDone[14]]}));
      return out;
    };
  });
  try{return {...await run(),ticks};}finally{if(body)body.step=step;}
}
export function observeNight(){
  const G=window.__game,C=window.__play.copies,beats=[];
  const check=(ok,what)=>{if(!ok)throw Error(what);};
  let session;
  G.onSounds((sounds,events,s)=>{
    check(!session||session===s,'changed session');session=s;
    const n=s.night,b=s.body.state,a=n.C[2],m=s.body.makers[14],p=s.inputs.at(-1);
    check(!s.brain&&m.code==='N15'&&a.id==='listener'&&m.node===4710&&!m.canThrow,'wrong night');
    const at=n.posOf(a);
    beats.push(structuredClone({k:b.steps,t:n.t,step:n.step,bumps:p.bumps,pace:p.pace,flash:p.flash,mode:a.mode,
      target:a.last,node:a.node,heard:a.heardAt,loud:a.loud,at,guard:[b.x,b.z],player:n.P.node,
      distance:a.dP,physical:Math.hypot(b.x-at[0],b.z-at[1]),hidden:n.P.hidden,phase:b.phase,entering:n.P.entering,
      open:n.hideOpen[11],other:n.C.slice(0,2).map(o=>[o.id,o.mode,o.node]),held:b.holding,
      signal:n.sounds,events,sounds,trigger:m.knock,until:n.nmDone[m.i]}));
  });
  // Use actual posed vertices, not ray origins. Read the transforms that
  // Three just used. Do not advance a mixer or force an object into view.
  function bounds(m,matrix){
    const lo=[Infinity,Infinity,Infinity],hi=lo.map(x=>-x),v=m.position.clone(),n=m.geometry.attributes.position.count;
    for(let i=0;i<n;i++){
      m.getVertexPosition(i,v).applyMatrix4(matrix);
      for(let j=0;j<3;j++){const x=v.getComponent(j);lo[j]=Math.min(lo[j],x);hi[j]=Math.max(hi[j],x);}
    }
    check(n&&[...lo,...hi].every(Number.isFinite),'invalid live bounds');
    return [lo,hi];
  }
  let root=C.group;while(root.parent)root=root.parent;
  const enemy=root.getObjectByName('night creatures')?.getObjectByName('listener');
  function moving(k){
    if(k>=2430&&k<=2490){
      const gloves={};
      root.traverseVisible(m=>{
        if(!m.isSkinnedMesh||!m.userData.hand)return;
        const id=m.userData.hand;check(!gloves[id]&&m.material.visible,'not a single glove');
        gloves[id]=bounds(m,m.matrixWorld);
      });
      const list=C.group.children.filter(m=>m.userData.prop==='torch'),t=list[0];
      check(gloves.left&&gloves.right&&list.length===1&&t.visible&&C.at('torch').shown,'missing hand or torch '+k);
      const matrix=t.matrixWorld.clone();t.getMatrixAt(0,matrix);matrix.premultiply(t.matrixWorld);
      return {...gloves,torch:bounds(t,matrix),world:matrix.toArray()};
    }
  }
  // A distance between rules nodes is not contact. On the close pass
  // test the actual drawn triangles against the vertical line from the
  // player's feet to eye height. Ignore degenerate projections. This
  // proves crossings, not the absence of near misses or eye clipping.
  function axisHits(m,b){
    const g=m.geometry,idx=g.index?.array;
    if(!g.attributes.position)return [];
    const a=Array.from({length:g.attributes.position.count},(_,i)=>
      m.getVertexPosition(i,m.position.clone()).applyMatrix4(m.matrixWorld));
    const v=i=>a[idx?idx[i]:i],cross=[];
    for(let i=0;i<(idx?.length??a.length);i+=3){
      const u=v(i),p=v(i+1),q=v(i+2),x=p.x-u.x,z=p.z-u.z,X=q.x-u.x,Z=q.z-u.z;
      const det=x*Z-X*z;if(Math.abs(det)<1e-12)continue;
      const dx=b.x-u.x,dz=b.z-u.z,s=(dx*Z-X*dz)/det,t=(x*dz-z*dx)/det;
      if(s<0||t<0||s+t>1)continue;
      const y=u.y+s*(p.y-u.y)+t*(q.y-u.y);
      if(y>=0&&y<=b.eye)cross.push([m.name||m.parent?.name||'mesh',i/3,y]);
    }
    return cross;
  }
  function figure(k){
    if(k<2640)return;
    check(enemy,'Listener not found');
    const out={root:enemy.matrixWorld.toArray(),visible:enemy.visible};
    if(k>=2730&&k<=3100){
      const boxes=[];out.cross=[];
      enemy.traverseVisible(m=>{
        if(!m.isMesh||m.material?.visible===false)return;
        boxes.push(bounds(m,m.matrixWorld));
        if(!m.isInstancedMesh&&k>=2940)out.cross.push(...axisHits(m,session.body.state));
      });
      if(boxes.length)out.box=[0,1].map(i=>[0,1,2].map(j=>(i?Math.max:Math.min)(...boxes.map(b=>b[i][j]))));
    }
    return out;
  }
  function sample(){
    const b=session.body.state,n=session.night,a=n.C[2],copy=C.at('N15'),kind=copy.kind;
    const peers=C.list().filter(q=>q.kind===kind),i=peers.findIndex(q=>q.code==='N15');
    const parts=C.group.children.filter(m=>m.userData.prop===kind).map(m=>{
      const matrix=m.matrixWorld.clone();m.getMatrixAt(i,matrix);
      return [m.userData.part,m.count,m.geometry.index.count/3,matrix.premultiply(m.matrixWorld).toArray()];
    });
    check(i>=0&&parts.length>0&&copy.shown,'missing model');
    return structuredClone({k:b.steps,t:n.t,at:[b.x,b.z],yaw:b.yaw,pitch:b.pitch,phase:b.phase,pace:b.pace,
      eye:b.eye,torch:b.torch,held:b.holding,offered:b.offer,prompt:b.prompt,focus:b.focus?.o?.code,
      hidden:b.hidden,inside:n.P.hidden,open:n.hideOpen[11],mode:a.mode,actor:n.posOf(a),target:a.last,
      copy,parts,tools:moving(b.steps),figure:figure(b.steps),adjacent:['N1','N2','N6','N14','N16','N17','N33'].map(k=>C.at(k)),
      item:G.things().makers[14]});
  }
  return {sample,beats};
}

async function stereo({rows,steps,marks,omit,seed,caught},counter,observe){
  const H=window.__headset,G=window.__game,X=window.__gameXR,L=H.controllers.left,R=H.controllers.right;
  const {sample,beats}=observe(),before=G.night(),log=[],shots=[],idle=new Set(omit);
  let first=null,interruption=null;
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
      last:t.way.last,pulses:t.way.pulses,prompt:t.words.prompt,catch:t.catch,veil:t.veil};
    if(i<2)check(t.phase==='title','left the title early');
    else{
      if(i===2){
        first=G.night();
        check(first.night===1&&first.seed===seed&&!first.brain&&first.player.room==='office'&&first.step===0,'start');
      }
      if(caught&&k>=3016){
        check(t.phase==='caught'&&t.game.steps===3016&&t.catch.steps===k-3016,'catch clock '+k);
        if(k===3016){
          const end=G.night();
          interruption={i,step:k,clock:t.step,t:end.t,result:end.result,catch:t.catch,phase:t.phase};
        }
      }else{
        check(t.phase==='night'&&t.game.steps===k,'stopped at '+k+' '+t.phase+' '+t.game.steps);
        if(i>2){rec.now=sample();check(rec.now.k===k,'body clock');}
      }
    }
    log.push(structuredClone(rec));
    if(save){
      for(const v of [shot.state,probe.state])check(v.step===t.step&&v.counts.pictures===rec.frame&&
        v.game.steps===t.game.steps&&v.views===2&&v.words.prompt===rec.prompt&&v.way.pulses===rec.pulses,'drift '+k);
      check(!draws.omit&&draws.canvas>0&&draws.skipped===0,'no canvas '+k);
      shots.push({index:i,label:'step-'+k,step:k,clock:t.step,frames:[{mask:0,draws,frame:rec.frame,
        gl:probe.eyes,url:shot.url,head:t.head,rig:t.rig,veil:t.veil,hide:t.hide,words:t.words.promptLines,catch:t.catch}]});
      console.log('Van XR',k,rec.now?.at,rec.now?.item.drawn,rec.now?.mode,t.phase,rec.prompt);
    }
  }
  return {device:H.name,before,first,log,beats,shots,interruption,stop:null,final:G.night()};
}
// k counts the input clock. In the one catch, the body holds at 3016
// and three later samples use the separate XR lunge clock.
export function plan(mode,{only=null}={}){
  const r=routeFor(mode),L=r.labels,{caught,hit,enter,step}=r;
  const end=only??(caught?3101:L.safe);
  const extra=mode==='knock199'?[2430,2436,2448,2452,2455,2458,2459,2460,2461,2462,2464,2470,2480,2490,
    2539,L.short,L.letShort,L.under,L.pull,2671,2761,2821,2881,2941,2971,3000,3016,3031,3045,3046,3061,3076,3091,3121]:
    mode==='knock201'?[L.short,L.under,L.pull,2596,2655,2671,2697,2761,2791,2821,2851,2881,2941,3000,3046,3106]:
    caught?[L.pull,3000,3006,3015,3016,3028,3052,3101]:
    mode==='miss199'?[2430,2452,2458,2460,2461,2464,2470,2490,L.pull,3046]:
    [L.pull,3006,3046];
  const marks=only?[only]:[...new Set([2442,...extra])].sort((a,b)=>a-b);
  const cuts=new Set([...marks,...range(2430,2490),2596,2671,3000,3006,3015,3016,3045,3046,end]);
  // Narrow close-pass inspection. This adds sampling boundaries only.
  // Check 2 s end-to-end outside, and from inside as a negative control.
  if(mode==='knock199'||mode==='knock201')for(const k of range(2970,3090))cuts.add(k);
  const rows=[],timeline=[];
  for(const [i,item] of r.timeline.entries()){
    const src=r.rows[i],first=item.k-src.n;
    if(i>2&&first>=end)break;
    let last=first;
    const take=k=>{timeline.push({i:rows.length,k,label:k===item.k?item.label:''});
      rows.push({...src,n:k-last});last=k;};
    if(i>2)for(let k=first+1;k<item.k&&k<=end;k++)if(cuts.has(k))take(k);
    if(item.k<=end)take(item.k);
  }
  const full=r.rows.slice(3).flatMap(({n,...q})=>Array(n).fill(q));
  eq(rows.slice(0,3),r.rows.slice(0,3));eq(hash(r.rows),pins[mode]);eq(unroll(rows),hash(full.slice(0,end)));
  const steps=timeline.map(t=>t.k);
  eq(steps.at(-1),end);eq(steps.filter(k=>marks.includes(k)),marks);
  const omit=timeline.filter(t=>t.i>=5&&!marks.includes(t.k)).map(t=>t.i);
  const payload={rows,steps,marks,omit,eye:640,seed,caught};
  const main='('+stereo+')('+JSON.stringify(payload)+',('+canvasCounter+')(),('+observeNight+'))';
  const code='('+trace+')(()=>'+main+')';
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain|leaveOut)\(/.test(code));
  new Function('return '+code);
  return {...r,rows,source:pins[mode],commands:hash(rows),expanded:unroll(rows),timeline,payload,code,marks,
    who:caught?'listener':null,last:caught?3016:end};
}
export function anchor(mode,p=plan(mode)){
  const r=routeFor(mode);
  eq(r.commands,p.source);eq(p.expanded,unroll(p.rows));
  eq(p.timeline.filter(t=>t.k>=2430&&t.k<=2490).map(t=>t.k),range(2430,Math.min(2490,p.last)));
  return {mode,source:p.source,expanded:p.expanded,program:sha(p.code),packets:p.rows.length,last:p.last,shots:p.marks.length};
}
// Separate observation controls. Keep the entire approach unchanged.
// Stop after the last running step. Turn the headset and right controller
// back to the asset, take the dark picture, then press the right trigger.
// Do not splice either observation into a route used for the hiding proof.
export function look(mode){
  assert(['floor','upright'].includes(mode));
  const hit=mode==='floor',lane=hit?'knock':'miss',route=lane+'199';
  const base=plan(route,{only:2490}),{rows,timeline}=base;
  const a=tape(seed),start=a.rows.length,d=Math.PI/180;
  const pitch=hit?-34:-13,yaw=hit?52:77;
  const face=f=>({pitch:-8+(pitch+8)*f,glance:-90+(yaw+90)*f,
    beam:new Quaternion().setFromEuler(new Euler((-9+((hit?-28:-8)+9)*f)*d,(4+((hit?62:87)-4)*f)*d,0,'YXZ'))});
  for(let i=1;i<=25;i++)a.send(3,i===25?'turned':'',face(i/25));
  a.send(1,'light',{...face(1),trigger:true});a.send(5,'lit',face(1));
  let k=2490;
  for(const [j,row] of a.rows.slice(start).entries()){
    eq(row.left.axes,[null,null,0,0]);eq(row.right.axes,[null,null,0,0]);
    k+=row.n;timeline.push({i:rows.length,k,label:a.timeline[j+start].label});rows.push(row);
  }
  const steps=timeline.map(t=>t.k),marks=[2442,2565,2571];
  eq(k,2571);eq(steps.filter(v=>marks.includes(v)),marks);
  const omit=timeline.filter(t=>t.i>=5&&!marks.includes(t.k)).map(t=>t.i);
  const payload={rows,steps,marks,omit,eye:640,seed,caught:false};
  const main='('+stereo+')('+JSON.stringify(payload)+',('+canvasCounter+')(),('+observeNight+'))';
  const code='('+trace+')(()=>'+main+')';
  new Function('return '+code);
  return {...base,mode,inspection:true,route,rows,timeline,payload,code,marks,last:k,commands:hash(rows),expanded:unroll(rows)};
}
export function checkTicks(v,p){
  eq(v.ticks.length,p.last);
  eq(v.log.map(x=>x.controls),p.rows);eq(v.log.map(x=>x.k),p.payload.steps);eq(v.shots.map(x=>x.step),p.marks);
  eq([v.first.seed,v.first.player.room,v.final.phase,v.beats.length],[27,'office',p.caught?'caught':'night',Math.ceil(p.last/15)]);
  eq(v.interruption?.result?.caughtBy??null,p.who);
  for(const [i,q] of v.ticks.entries()){
    // night.js returns finish() before step++ on the one fatal callback.
    // Time reaches 50.25; the night index stays at 201 for body step 3016.
    const n=Math.floor(i/15),terminal=p.caught&&i===3015;
    eq(q.k,i+1);eq(q.night.slice(0,2),[n+Number(!terminal),n/4]);assert(q.at.every(Number.isFinite));
  }
  for(const row of v.log){
    eq([row.draws.error,row.views,row.draws.omit],[0,2,p.payload.omit.includes(row.i)]);
    if(row.draws.omit)eq(row.draws.canvas,0);
    if(row.i<3)continue;
    if(p.caught&&row.k>=3016){eq([row.game.steps,row.phase,row.catch.steps],[3016,'caught',row.k-3016]);continue;}
    const a=v.ticks[row.k-1],b=row.now;
    for(const key of ['at','eye','yaw','pitch','pace','torch','phase'])eq(a[key],b[key],key+' '+row.k);
    eq([a.listener[0],a.night[2],a.holding],[b.mode,b.inside,b.held]);
  }
  return hash(v.ticks);
}
export function readVR(dir,mode,pin){
  const p=plan(mode),record=readPinned(dir,p,pin);eq(record.v.summary,pin);
  checkTicks(record.v,p);return record;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,side,mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='anchor'){
    for(const name of routes)console.log('Anchor',JSON.stringify(anchor(name)));
    for(const mode of ['floor','upright']){
      const q=look(mode);
      console.log('Inspection',JSON.stringify({mode,route:q.route,commands:q.commands,expanded:q.expanded,code:sha(q.code)}));
    }
    console.log('Probe',JSON.stringify(anchor('knock199',plan('knock199',{only:2442}))));
  }else{
    eq(op,'record');assert(['base','trial'].includes(side));assert(dir);
    const root='out/work/trial'+(side==='base'?488:489),pin=JSON.parse(read(root+'.package'));
    eq(pin.game,side==='base'?stock.game:game);
    const b=await compile(root,pin.game);eq(b.summary,pin);
    const p=plan(mode);await recordPinned(dir,p,b,pin);
    const {v,visit}=readVR(dir,mode,pin);
    console.log('Passed',mode,visit,hash(v.ticks),hash(v.beats),v.shots.length,v.final.phase);
  }
}
