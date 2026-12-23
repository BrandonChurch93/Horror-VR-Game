// R639: follow the tablet mesh, including frames after X is released.
// This is a test-only page driver. No game assets, clocks or lenses are replaced.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {schedule} from './after-cover-live.mjs';
import {controls,releaseAfter} from './breaker-clear-hands.mjs';
import {probeCode,install} from './tablet-motion-observer.mjs';
import {plan as keyRoute,program} from './tablet-motion-live.mjs';
import {control} from './tablet-motion-stand.mjs';
import {interval,expanded} from './doorway-route.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,j=JSON.stringify;
export const init=';('+install.toString()+')();';
export const modes=['release','full','key','left','right'];
export const swapCamera=22509;
export const watch=[22172,22182,22275,22276,22387,...interval(22447,22597)];
const capture=[22182,22275,22447,22452,22462,22508,22509,22567,22568,22569,22575,22585,22597];
function once(code,a,b){
  eq(code.split(a).length,2,'expected one '+a.slice(0,40));return code.replace(a,()=>b);
}

// Record the bounds of submitted vertices, not just the centre of a grip.
// Do not exclude an occluded pixel from this conservative test. Read
// skinned positions after the actual update. Use the eye pass only.
function subjects(scene,current){
  const rootNames=['statue','lamp','listener','breaker_lever@J1','case_key@J7','valve_wheel@J4'];
  const seen=[];
  scene.traverse(m=>{
    if(!m.isMesh)return;
    let root=m;
    while(root&&!rootNames.includes(root.name)&&!/^hand: (left|right)$/.test(root.name))root=root.parent;
    if(!root)return;
    seen.push(root.name);
    const done=m.onAfterRender;
    m.onAfterRender=function(renderer,s,camera){
      done.apply(this,arguments);
      const d=current();
      if(!d||d.feed)return;
      const e=renderer.xr.getCamera().cameras.indexOf(camera);
      if(e<0)return;
      const M=camera.projectionMatrix.clone().multiply(camera.matrixWorld.clone().invert()).multiply(m.matrixWorld);
      const a=M.elements,p=m.position.clone(),n=camera.viewport.w/2;
      let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity,back=0;
      const count=m.geometry.attributes.position.count;
      for(let i=0;i<count;i++){
        m.getVertexPosition(i,p);
        if(a[3]*p.x+a[7]*p.y+a[11]*p.z+a[15]<=0){back++;continue;}
        p.applyMatrix4(M);
        const x=(1+p.x)*n,y=(1-p.y)*n;
        l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
      }
      d.subjects.push({name:root.name,e,count,back,box:back===count?null:[l,t,r,b]});
    };
  });
  return [...new Set(seen)].sort();
}

// Read each ink extent, including the timer as a separate part. The R506
// omission code is not run in this pass; the pixels on screen are unchanged.
function witness(){
  let code=probeCode();
  code=once(code,'scene.onBeforeRender=function(renderer,s,camera,target){',
    'const roster=('+subjects.toString()+')(scene,()=>active);scene.onBeforeRender=function(renderer,s,camera,target){');
  code=once(code,"check(hide.length,'nothing to omit');omit(renderer,hide,w,h);",
    "if(mode!=='read'){check(hide.length,'nothing to omit');omit(renderer,hide,w,h);}");
  code=once(code,"if(want==='action'||want==='seconds'){",`
    if(want==='moving'){
      active.subjects=[];active.roster=roster;
      active.depth=faces.slab.geometry.parameters.depth;
      active.labels=X.state().words.promptLines;
      active.game=G.screen().prompt;
      active.on=X.state().game.tablet;
      if(board.visible&&/\\(\\d+\\.\\d s\\)$/.test(q.ink.at(-1)??'')){
        active.paint=separate(renderer,'read');
        active.font=source.getContext('2d').font;
        active.ink=source.toDataURL('image/png');
      }
    }
    if(want==='action'||want==='seconds'){`);
  return code;
}
function breaker(mode){
  const base=schedule('sneak'),p=controls(mode==='release'?'release':'left');
  eq([p.rows.length,p.labels.secondUp,p.labels.secondRead,p.labels.secondDown,p.timeline.at(-1).k,releaseAfter],
    [551,22448,22567,22568,22597,22182]);
  const rows=[],timeline=[];
  for(const {i,k,label} of p.timeline){
    const b=p.rows[i],count=k>=22448?b.n:1;
    for(let z=0;z<count;z++){
      const step=k-count+z+1,row=structuredClone(b);
      if(k>=22448)row.n=1;
      if(step===swapCamera){eq(row.left.buttons[5],0);row.left.buttons[5]=1;}
      timeline.push({i:rows.length,k:step,label:step===k?label:''});rows.push(row);
    }
  }
  // Every held pad and head sample matches the old input after undoing
  // the single, documented Y press. The quiet route is not re-timed.
  eq(rows.slice(0,546),p.rows.slice(0,546));
  const audit=expanded(rows);eq(audit.length,22597);
  eq(audit[swapCamera-1].left.buttons[5],1);audit[swapCamera-1].left.buttons[5]=0;
  eq(audit,expanded(p.rows));rows[timeline.find(x=>x.k===swapCamera).i].left.buttons[5]=1;
  const liveAt=timeline.filter(t=>watch.includes(t.k)).map(t=>t.i);
  eq(liveAt.map(i=>timeline[i].k),watch);
  const skip=timeline.filter(t=>t.i>=5&&!liveAt.includes(t.i)).map(t=>t.i);
  const payload={...base.payload,rows,marks:watch,liveAt};
  let code=base.code;
  const swap=(a,b)=>{code=once(code,a,b);};
  swap(j(base.payload),j(payload));
  const old=code.match(/idle=new Set\(\[[0-9,]+\]\)/)?.[0];assert(old);
  swap(old,'idle=new Set('+j(skip)+')');
  swap("[c===L?'x-button':'a-button',4]","[c===L?'x-button':'a-button',4],[c===L?'y-button':'b-button',5]");
  const from=code.indexOf('  async function photograph('),until=code.indexOf("check(JSON.stringify(state)===JSON.stringify(G.night()),'night changed during '+label);",from);
  assert(from>0&&until>from);
  code=code.slice(0,from)+`
  let motion=null;
  async function photograph(r,label,shot,probe){
    const state=G.night(),k=r.game.steps,draw=motion.take(t);
    check(t.views===2&&t.counts.pictures===r.count&&!r.draws.omit&&r.draws.canvas>0,'stereo '+label);
    check(draw.drawn===r.tabletState&&draw.on===r.game.tablet,'surface '+label);
    if(shot)for(const s of [shot.state,probe.state]){
      check(s.step===r.clock&&s.game.steps===k&&s.counts.pictures===r.count&&s.views===2,'live '+label);
    }
    shots.push({index:log.length-1,label,step:k,frames:[{draw,frame:r.count,url:shot?.url??null,gl:probe?.eyes??null}]});
    `+code.slice(until);
  swap('first=G.night();','first=G.night();motion='+witness()+';');
  swap("const [display,shot,probe]=await Promise.all([X.after(n),live&&X.picture('image/png'),live&&X.probe()]);",`
    if(live)motion.arm('moving');
    const save=live&&${j(capture)}.includes(t.game.steps+n);
    const [display,shot,probe]=await Promise.all([X.after(n),save&&X.picture('image/png'),save&&X.probe()]);`);
  swap('interruption,stop,final:G.night()','interruption,stop,cams:stop?[]:await motion.finish(),final:G.night()');
  assert(!/\.(stand|put|place|leaveOut|setSource|startNight|carry|hideEye|handsOut|feedAgain)\(/.test(code));
  return {mode,query:p.query,eye:payload.eye,rows,timeline,commands:hash(rows),code};
}
export function plan(mode){
  assert(modes.includes(mode));
  let p;
  if(mode==='key'){
    const key=keyRoute('early');
    p={mode,query:key.query,eye:key.payload.eye,commands:key.commands,rows:key.payload.rows,code:program(key)};
  }else if(mode==='left'||mode==='right')p=control(mode);
  else p=breaker(mode);
  if(['key','left','right'].includes(mode)){
    p.code=once(p.code,probeCode(),witness());
    // Moving only: additional held images would change the exposure schedule.
    p.code=once(p.code,'await motion.compare('+(mode==='key'?'t':'s')+')','[]');
  }
  new Function('return '+p.code);
  return p;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const k of modes){const p=plan(k);console.log(k,p.rows?.length,p.eye,p.commands,sha(p.code));}
}
