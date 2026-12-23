// R643: first-person, unassisted title starts. Every stick, trigger,
// hand and grip is pinned to R642. Only the two look tests change the
// HMD quaternion, on the still interval AFTER release, never the rig.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {plan,anchor,checkTicks} from './rack-live.mjs';
import {route,hearing} from './rack-pair.mjs';
import {recordPinned,readPinned} from './between-live.mjs';
import {compile as before} from './rack-build.mjs';
import {game as installed} from './rack-id.mjs';
import {hash,sha,rules,map} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,j=JSON.stringify;
export const paths={level:'knock199',down:'knock199',aisle:'knock199',back:'knock199back',
  hide:'knock201',miss:'miss199',quiet:'miss199back',covered:'knock201back',safe:'miss201',safeBack:'miss201back'};
export const routes=['probe',...Object.keys(paths)];
export const points=[2761,2775,2857,2865,2971,3000,3016,3031,3046,3061,3076,3090,3358,3375,3397];
const extent=map.furn.find(f=>f.id==='tent');
eq([extent.x0,extent.x1,extent.y0,extent.y1,extent.h],[13,16.2,26.4,29.6,2.6]);
eq(rules.hand.body,.04);

// A passive listener for Three's own observation event. No object
// placement, layer change, camera override, mixer step or redraw here.
function attach(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),all=new Set();
  hub.addEventListener('observe',({detail:o})=>{if(o.isWebGLRenderer)all.add(o);});
  window.__passEyes=()=>{
    const active=[...all].filter(r=>r.xr?.isPresenting);
    if(active.length!==1)throw Error('Ambiguous renderer');
    const pair=active[0].xr.getCamera().cameras;
    if(pair.length!==2)throw Error('Not stereo');
    return pair;
  };
}
export const observeScene='('+attach+')();';

// Work in world metres, including vertical and edge-on triangles.
// A finite guard column ends at eye height. Clip each triangle to this
// slab before asking for the shortest horizontal distance. The box
// comparison to the tent is conservative; also test actual faces.
export function column(poly,x,z){
  let min=Infinity,l=Infinity,r=-Infinity;
  for(let i=0;i<poly.length;i++){
    const a=poly[i],b=poly[(i+1)%poly.length],u=b.x-a.x,w=b.z-a.z,p=x-a.x,q=z-a.z;
    const f=Math.min(1,Math.max(0,(p*u+q*w)/(u*u+w*w||1))),side=u*q-w*p;
    min=Math.min(min,Math.hypot(p-f*u,q-f*w));l=Math.min(l,side);r=Math.max(r,side);
  }
  return l>0||r<0?0:min;
}
function sampleSpace(enemy,b,project,column){
  const clip=(v,fn)=>{
    const out=[];
    for(let j=0;j<v.length;j++){
      const p=v[j],q=v[(j+1)%v.length],s=fn(p),t=fn(q);
      if(s>=0)out.push(p);
      if(s*t<0)out.push(p.clone().lerp(q,s/(s-t)));
    }
    return out;
  };
  const views=project?window.__passEyes().map(c=>{
    const matrix=c.projectionMatrix.clone().multiply(c.matrixWorldInverse);
    const plane=(i,sign)=>{
      const e=matrix.elements;
      return p=>(e[3]+sign*e[i])*p.x+(e[7]+sign*e[4+i])*p.y+
        (e[11]+sign*e[8+i])*p.z+e[15]+sign*e[12+i];
    };
    const planes=[plane(2,1),plane(2,-1),plane(0,1),plane(0,-1),plane(1,1),plane(1,-1)];
    return {eye:c.matrixWorld.toArray(),lens:c.projectionMatrix.toArray(),planes,
      high:planes.map(()=>-Infinity),count:0,head:0};
  }):[];
  const tent=[v=>v.x-13,v=>16.2-v.x,v=>v.z-26.4,v=>29.6-v.z,v=>v.y,v=>2.6-v.y];
  let gap=Infinity,faces=0,hits=0,low=Infinity,high=-Infinity,east=-Infinity,south=-Infinity,west=Infinity,north=Infinity,meshes=0;
  const shape=[];
  enemy.traverseVisible(m=>{
    if(!m.isMesh||m.material?.visible===false)return;
    if(m.isInstancedMesh||m.isSkinnedMesh||Array.isArray(m.material))throw Error('unsupported rig');
    const g=m.geometry,idx=g.index?.array;
    const a=Array.from({length:g.attributes.position.count},(_,i)=>
      m.getVertexPosition(i,m.position.clone()).applyMatrix4(m.matrixWorld));
    const v=i=>a[idx?idx[i]:i];
    meshes++;shape.push(m.matrixWorld.toArray());
    for(const p of a){
      low=Math.min(low,p.y);high=Math.max(high,p.y);west=Math.min(west,p.x);east=Math.max(east,p.x);
      north=Math.min(north,p.z);south=Math.max(south,p.z);
      for(const s of views)for(const [i,f] of s.planes.entries())s.high[i]=Math.max(s.high[i],f(p));
    }
    for(let i=0;i<(idx?.length??a.length);i+=3){
      const t=[v(i),v(i+1),v(i+2)];faces++;
      const poly=clip(clip(t,p=>p.y),p=>b.eye-p.y);
      if(poly.length)gap=Math.min(gap,column(poly,b.x,b.z));
      if(t.some(p=>p.x>=13)&&tent.reduce(clip,t).length)hits++;
      for(const s of views)if(s.planes.reduce(clip,t).length){
        s.count++;if(g.type==='SphereGeometry')s.head++;
      }
    }
  });
  if(!meshes||!faces||![gap,low,high,north,south,west,east].every(Number.isFinite))throw Error('invalid posed points');
  return {gap,faces,meshes,hits,box:[[west,low,north],[east,high,south]],
    views:views.map(({planes,...v})=>v),shape:project?shape:undefined};
}

// Record the live drawing first. Only then, on a frozen simulation tick,
// omit Listener meshes for one exposure and require exact restoration.
// The public game contains none of this recorder.
async function difference(G,X,counter,s,t,k,check){
  const base=s.frames[0],str=JSON.stringify;
  const pose=()=>[G.night(),X.promptIn(),window.__passEyes().map(c=>[c.matrixWorld.toArray(),c.projectionMatrix.toArray()])];
  const state=str(pose());
  const head=X.headIn(2,160,160);
  check(head?.length===2,'head footprint');
  s.headRays=head.map(list=>list.length);
  const capture=async mask=>{
    counter.begin(false);
    const [a,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    const draws=counter.read(),z=a.state;
    for(const q of [z,p.state]){
      check(q.game.steps===k&&q.step===t.step&&q.phase==='night'&&q.counts.pictures===z.counts.pictures&&
        q.views===2&&q.way.pulses===t.way.pulses&&q.game.phase===t.game.phase&&q.words.prompt===t.words.prompt,'drift '+k);
      for(const key of ['head','rig','veil','catch'])check(str(q[key])===str(t[key]),key+' changed '+k);
    }
    check(!draws.error&&draws.canvas>0&&!draws.omit&&!draws.skipped,'missing picture');
    return {mask,frame:z.counts.pictures,url:a.url,gl:p.eyes,draws};
  };
  const n=X.leaveOut(2,true);let omitted;
  try{check(n>0,'no listener');omitted=await capture(2);}
  finally{check(X.leaveOut(2,false)===n,'lost rig');}
  const again=await capture(0);
  check(again.url===base.url&&str(again.gl)===str(base.gl)&&str(pose())===state,'restoration '+k);
  check(omitted.frame>base.frame&&again.frame>omitted.frame,'no redraw');
  s.frames.push(omitted);s.parts=n;
  s.restore={frame:again.frame,draws:again.draws,gl:again.gl,identical:true};
}
const flatten=rows=>rows.slice(3).flatMap(({n,...row})=>Array(n).fill(row));
function turn(mode,k){
  const t=Math.max(0,Math.min(1,(k-2630)/120)),f=t*t*(3-2*t),d=Math.PI/180;
  const y=mode==='aisle'?-90+171*f:-90,p=mode==='aisle'?-52*f:-65*f;
  return new Quaternion().setFromEuler(new Euler(p*d,y*d,0,'YXZ')).toArray().map(Math.fround);
}
export function schedule(mode){
  assert(routes.includes(mode));const probe=mode==='probe',key=probe?'knock199':paths[mode];
  const p=plan(key,{only:probe?2442:null});anchor(key,p);
  const same=key==='knock199'&&!probe,change=same&&mode!=='level';
  const marks=probe?[2442]:same?[2442,p.labels.pull,...points]:p.caught?[2442,p.labels.pull,3000,3015,3016,3028,3052,3101]:
    mode==='hide'?[2442,p.labels.pull,2671,3000,3046,3061,3076]:[2442,p.labels.pull,3000,3046];
  const inspect=same?points:mode==='hide'?[3000,3046,3061,3076]:[];
  const cuts=new Set(marks);
  if(same){
    for(let k=2630;k<=2750;k+=3)cuts.add(k);
    // Include the earlier pass and departure. Keep the original
    // 121 consecutive poses even when no colour is read from a frame.
    for(let k=2710;k<=3440;k+=mode==='level'?1:5)cuts.add(k);
  }
  if(mode==='back')for(let k=2950;k<=3016;k++)cuts.add(k);
  const rows=[],timeline=[];
  for(const [i,e] of p.timeline.entries()){
    const row=p.rows[i];
    let prev=e.k-row.n;
    const emit=k=>{
      const r={...row,n:k-prev};
      if(change&&k>2630)r.head=[...r.head.slice(0,3),...turn(mode,k)];
      timeline.push({i:rows.length,k,label:k===e.k?e.label:''});rows.push(r);prev=k;
    };
    if(i>2)for(let k=prev+1;k<e.k;k++)if(cuts.has(k))emit(k);
    emit(e.k);
  }
  const original=flatten(p.rows),actual=flatten(rows);
  eq(rows.slice(0,3),p.rows.slice(0,3));eq(actual.length,original.length);
  const noTurn=actual.map((a,i)=>{
    if(!change||i<2630)return a;
    eq(a.head.slice(0,3),original[i].head.slice(0,3));eq(a.left.axes.slice(2),[0,0]);
    eq(a.right.axes.slice(2),[0,0]);eq(a.left.buttons[1],0);
    return {...a,head:original[i].head};
  });
  eq(hash(noTurn),p.expanded);
  const steps=timeline.map(t=>t.k);
  eq(steps.filter(k=>marks.includes(k)),marks);
  const omit=timeline.filter(t=>t.i>=5&&!marks.includes(t.k)).map(t=>t.i);
  const payload={...p.payload,steps,rows,omit,marks};
  let code=p.code;
  const once=(a,b)=>{eq(code.split(a).length,2,a.slice(0,65));code=code.replace(a,()=>b);};
  once(j(p.payload),j(payload));
  once('if(k>=2730&&k<=3100){',
    'if(k>=2710&&k<=3440){out.space=('+sampleSpace+')(enemy,session.body.state,'+j(inspect)+'.includes(k),('+column+'));');
  once("console.log('Van XR',k,",
    'if('+j(inspect)+'.includes(k))await ('+difference+')(G,X,counter,shots.at(-1),t,k,check);'+
    "console.log('Van XR',k,");
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain)\(/.test(code));
  new Function('return '+code);new Function(observeScene);
  return {...p,mode,key,rows,commands:hash(rows),expanded:hash(actual),original:p.expanded,timeline,payload,
    code,marks,inspect,observeScene};
}

export function verifyVisit(v,p){
  const ticks=checkTicks(v,p);
  for(const s of v.shots){
    const study=p.inspect.includes(s.step);
    eq(s.frames.map(f=>f.mask),study?[0,2]:[0]);
    if(!study)continue;
    const [live,gone]=s.frames,r=v.log[s.index].now;
    eq([s.restore.identical,s.restore.gl,s.restore.draws.error],[true,live.gl,0]);
    assert(s.parts>0&&live.frame<gone.frame&&gone.frame<s.restore.frame);
    eq(s.headRays.length,2);eq(r.figure.space.views.length,2);
    eq(r.figure.box,r.figure.space.box);
  }
  if(p.mode==='probe')return {ticks};
  const result=hearing(v,p);route(v,p);
  return {ticks,events:hash(v.beats),result};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,side,mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='anchor'){
    eq(column([{x:1,z:1},{x:1,z:2},{x:1,z:3}],1,0),1);
    eq(column([{x:0,z:0},{x:2,z:0},{x:0,z:2}],.5,.5),0);
    eq(column([{x:0,z:0},{x:2,z:0},{x:0,z:2}],1,1),0);
    for(const mode of routes){
      const p=schedule(mode);
      console.log('Pinned',mode,p.rows.length,p.last,p.marks.length,p.inspect.length,p.commands,sha(p.code));
    }
  }else{
    assert(['record','read'].includes(op)&&['base','trial'].includes(side)&&dir);
    const root='out/work/trial'+(side==='base'?489:490),pin=JSON.parse(read(root+'.package'));
    if(side==='base')eq(pin.game,installed);
    const p=schedule(mode);
    if(op==='record'){
      const build=side==='base'?before:(await import('./pass-build.mjs')).compile;
      const b=await build(root,pin.game);eq(b.summary,pin);
      await recordPinned(dir,p,b,pin);
    }
    const {v,visit}=readPinned(dir,p,pin),metric=verifyVisit(v,p);
    console.log('Verified',mode,visit,metric.ticks,metric.events,v.shots.length,v.final.phase);
  }
}
