// R505 integration comparison. Two games x two routes. Leave R504's
// prompt, game pins and fail controls intact; never compare different
// routes as if they were the same input. All time indices are body steps.
// node tools/lib/case-green-read.mjs SNEAK OLD_EARLY OLD_FULL NEW_EARLY NEW_FULL
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,map,rules} from './listener-walk.mjs';
import {buildTablet} from '../../src/game/tablet.js';
import {review} from './case-finish-pair.mjs';
import {changes} from './case-key-read.mjs';
import {verify,keyWords} from './case-finish-check.mjs';
import {baseline,inspect} from './case-finish-read.mjs';
import {samples,signal} from './case-finish-signal.mjs';
import {marks,modes,endTurn,finish} from './case-finish-route.mjs';
import {target} from './case-green-live.mjs';

const eq=assert.deepEqual,job=map.jobs.find(j=>j.code==='J7');
const completed=mode=>mode==='early'?finish:endTurn;
const live=(mode,k)=>k>=7021&&k<completed(mode);
const copy=structuredClone;
eq([job.secs,job.fix,keyWords],[3,'Swing the case door shut and turn the key','Turn the key until the light is green']);

// Shape loading is asynchronous at the very first title read. Match the
// exact two shapes tested in R504. Keep all other fields (including both
// hands' positions), every rendered title pixel hash and every later sample.
function title(row){
  const block=row.gloves==='blocks';
  assert(block||row.gloves==='gloves');
  eq([row.phase,row.i,row.fit.curls.right,row.fit.lowest.left],block?
    ['title',0,[.45,1],.9416421242058277]:['title',0,[.5,.65],.9409421274069661]);
  const result=row.gloves;
  delete row.gloves;delete row.fit.curls.right;delete row.fit.lowest.left;
  return result;
}
function message(v,r,after){
  const f=r.faults[0],words=after?keyWords:job.fix;
  eq([f.code,f.secs,f.fixedAt,r.game.phase,r.player.room],['J7',job.secs,-1,'free','antiq']);
  assert(f.worked>=f.secs/2&&f.worked<f.secs);
  const next=words+' ('+(f.secs-f.worked).toFixed(1)+' s)';
  eq([r.game.prompt,r.lines,r.prompt],[next,[next],next],'wrong prompt '+r.game.steps);
  eq([r.board.fits,r.board.small,...r.inside.map(e=>e.whole)],[true,1,true,true]);
  eq(r.phase,'night');assert(live(v.mode,r.game.steps));
  delete r.game.prompt;delete r.lines;delete r.prompt;
}
function display(a,b,k,changed){
  if(!changed){eq(a,b,'unexpected display difference '+k);return;}
  const body=d=>{
    const {eyes,unlike,...rest}=d;
    return {...rest,eyes:eyes.map(({hash,mean,lit,...geometry})=>geometry)};
  };
  eq(body(a),body(b));eq(a.eyes.length,2);
  for(const [j,e] of a.eyes.entries())assert.notEqual(e.hash,b.eyes[j].hash,'no prompt change at '+k+' in '+e.eye);
}
function row(v,w,i){
  const a=copy(v.log[i]),b=copy(w.log[i]),k=a.game.steps,reworded=live(v.mode,k);
  eq(a.i,i);eq(k,b.game.steps);
  let shapes;
  if(i===0)shapes=[title(a),title(b)];
  if(i===1)eq([a.gloves,b.gloves],['gloves','gloves']);
  if(reworded){message(v,a,false);message(w,b,true);}
  else assert(!b.prompt?.includes(keyWords));
  eq(a,b,'difference other than words at '+i+' step '+k);
  display(v.displays[i],w.displays[i],k,reworded);
  return {k,reworded,shapes};
}
export function motion(v,w){
  eq([v.summary,w.summary],[baseline,target]);eq(v.mode,w.mode);assert(modes.includes(v.mode));
  for(const field of ['version','card','iwer','query','eye','commands','program','device','before','first',
    'stop','interruption','failed','blocked','errors','final'])eq(v[field],w[field],field);
  eq(v.beats,w.beats,'rule, actor, work, sound request, event or input changed');
  eq([v.log.length,w.log.length,v.beats.length],[516,516,497]);
  const events=v.beats.flatMap(b=>b.events.map(q=>[b.witness.t,q.type,q.who??q.job??null]));
  eq(events.filter(e=>['hunt','hide','giveup','unhide','fixed'].includes(e[1])).map(([t,name])=>[t,name]),
    [[33.25,'hunt'],[39.25,'hide'],[46.75,'giveup'],[53.25,'unhide'],[v.mode==='early'?122:118.75,'fixed']]);
  const parsed=v.log.map((_,i)=>row(v,w,i)),diff=parsed.filter(q=>q.reworded).map(q=>q.k);
  const early=v.mode==='early';
  eq([diff.length,diff[0],diff.at(-1)],early?[65,7023,7320]:[24,7023,7125]);
  const known=k=>w.log.find(r=>r.game.steps===k);
  eq([known(7020).prompt,known(7023).prompt,known(completed(v.mode)).prompt],
    [job.fix+' (1.8 s)',keyWords+' (1.5 s)',null]);
  const updates=[];
  for(const r of w.log)if(live(v.mode,r.game.steps)&&updates.at(-1)?.[2]!==r.prompt)
    updates.push([r.game.steps,r.t,r.prompt]);
  eq(updates.map(x=>x[1]),[117,117.5,117.75,118,118.25,118.5]);
  return {steps:w.log.at(-1).game.steps,packets:parsed.length,rules:w.beats.length,initial:parsed[0].shapes,
    changed:diff.length,first:diff[0],last:diff.at(-1),cleared:completed(v.mode),updates,events,
    displaysMatched:parsed.length-diff.length,controls:hash(v.log.map(r=>r.controls)),decisions:hash(w.beats),
    hands:hash(w.log.map(r=>[r.hand,r.grip,r.torch])),actors:hash(w.log.map(r=>r.actors))};
}
function entireFrame(x,step){
  const {v,pixels}=x,i=marks.indexOf(step),s=v.shots[i],rgb=pixels[i],d=v.displays[s.index],r=v.log[s.index];
  eq([s.step,r.game.steps,d.aligned,s.frames.length,s.frames[0].mask],[step,step,true,1,false]);
  eq(d.samePNG,true,'do not replace a moving frame with a different redraw');
  eq([sha(rgb),s.frames[0].gl],[s.frames[0].image.rgb,d.eyes]);
  let sum=0;
  for(let k=0;k<rgb.length;k+=6*v.eye)
    for(let p=k;p<k+3*v.eye;p++)sum+=Math.abs(rgb[p]-rgb[p+3*v.eye]);
  eq(sum/(v.eye*v.eye)/3,d.unlike);
  return rgb;
}
export function difference(a,b){
  eq(a.v.mode,b.v.mode);
  const frames=[];
  for(const [i,k] of marks.entries()){
    const old=entireFrame(a,k),fresh=entireFrame(b,k);
    const n=b.v.eye,eyes=changes(old,fresh,n),r=b.v.log[b.v.shots[i].index];
    if(live(b.v.mode,k)){
      for(const [e,{count,box}] of eyes.entries()){
        assert(count>0&&box,'empty change in eye '+e);
        const [x,y,u,v]=box,{across,down,whole}=r.inside[e];
        // Bounds were rounded to thousandths of a viewport. Compare pixel
        // centres to the conservative limits of those reported corners.
        const inView=(a,z,[lo,hi])=>(a+.5)/n>=lo-.0005&&(z+.5)/n<=hi+.0005;
        assert(whole&&inView(x,u,across)&&inView(y,v,down),'change outside prompt rectangle '+k+' eye '+e+' '+box);
      }
    }else{eq(eyes.map(p=>p.count),[0,0],'visible change after lock '+k);assert(old.equals(fresh));}
    frames.push({step:k,prompt:!!r.prompt,tablet:r.game.tablet,eyes});
  }
  return frames;
}
export function sameRun(a,b){
  const {mode}=a.v;
  const history=motion(a.v,b.v);
  eq([a.info.timing.rules,a.info.timing.controls,a.info.served.shared],
     [b.info.timing.rules,b.info.timing.controls,b.info.served.shared]);
  eq([a.info.delta,b.info.delta],[[],[]]);
  const before=verify(a.v,false),now=verify(b.v,true);
  for(const f of ['charge','tablet'])eq(before[f],now[f]);
  for(const f of ['hue','changes','grips','shown'])eq(before.signal[f],now.signal[f],f);
  assert.notEqual(before.signal.words,now.signal.words);
  const frames=difference(a,b),lit=samples(b);
  eq(lit,samples(a),'the coloured light changed in the image');
  const changed=frames.filter(q=>q.prompt).length;
  eq(changed,mode==='early'?10:3);
  return {mode,history,frames,changed,identical:frames.length-changed,firstGreen:lit.firstGreen,
    completion:now.charge.done,light:lit.tally,grips:now.signal.grips,words:now.signal.words,
    visit:b.info.visit,observations:b.info.observations,images:b.info.motion,responses:b.info.served.responses,
    shared:b.info.served.shared,displays:b.info.timing.displays,old:a.info.visit};
}
// The tablet's switch, its live list and the lowering slab are not the
// same signal. In particular the list is already null on the first closing
// display. XR's worst bound is measured at the four corners in one eye:
// a projected corner outside the viewport does NOT mean the tablet is gone.
// These are sparse observations, not a pixel test on the closing displays.
export function tabletWindows(v){
  const spans=[[7172,7173,7203,7204,7207,7210,7213,7216,7219,7230],
               [7367,7368,7398,7399,7402,7405,7408,7411,7414,7444]];
  return spans.map((steps,i)=>{
    const rows=v.log.filter(r=>r.game.steps>=steps[0]&&r.game.steps<=steps.at(-1));
    eq(rows.map(r=>r.game.steps),steps);
    const pending=!i&&v.mode==='early',saved=[],inBoth=[],lowering=[];
    for(const [j,r] of rows.entries()){
      const k=steps[j],up=j===1||j===2,slab=j>0&&j<steps.length-1;
      eq([r.game.tablet,r.tablet,!!r.words,r.attached,!!r.prompt,r.views],
         [up,slab,up,true,pending,2],'tablet state '+k);
      eq(r.controls.left.buttons[4],Number(j===1||j===3));
      if(up)eq([r.words.camera,r.words.jobs.length],[1,+pending]);
      else eq(r.words,null);
      if(v.shots.some(s=>s.index===r.i))saved.push(k);
      if(!slab){eq(r.eyes,null);continue;}
      eq(r.eyes.length,2);
      assert(r.eyes.every(e=>e.front&&Number.isFinite(e.worst)&&e.worst!==1));
      const inside=r.eyes.map(e=>e.worst<1);
      eq(inside,[j<=3,j<=3],'tablet corner projection '+k);
      if(inside.every(Boolean))inBoth.push(k);
      if(!up)lowering.push(k);
    }
    eq(saved,[steps[2]]);
    return {pending,open:steps[1],close:steps[3],lowering,inBoth,saved,firstAbsentSample:steps.at(-1)};
  });
}
// Separate Node component test, not new browser observations. Reuse the
// switch lengths from the headset and feed each packet its end label. The
// last drawn strip is distinct from words(), which clears on the first
// step down. Count updates on the actual strip texture, not scene pixels.
export function tabletSteps(v,windows){
  assert(!('document' in globalThis));
  let tablet;
  try{
    globalThis.document={createElement(name){
      eq(name,'canvas');
      const g={ink:[],fillText(t){this.ink.push(t);},fillRect(){this.ink=[];},strokeText(){},strokeRect(){}};
      return {getContext(kind){eq(kind,'2d');return g;}};
    }};
    tablet=buildTablet({map,rules,camera:{add(){}},renderer:{}});
  }finally{delete globalThis.document;}
  const bar=tablet.face().strip;
  const strips=tablet.group.children.filter(p=>p.position.y===bar.at[1]&&p.geometry.parameters.height===bar.size[1]);
  eq(strips.length,1);
  const tex=strips[0].material.map,g=tex.image.getContext('2d');
  const ink=()=>[tex.version,g.ink];
  return windows.map(({open,close,firstAbsentSample})=>{
    const rows=v.log.filter(r=>r.game.steps>=open&&r.game.steps<=firstAbsentSample);
    const active=[],hidden=[];
    let label,step=open-1;
    for(const r of rows){
      const on=r.game.tablet;
      const session={clock:r.words?.clock,night:{F:{},jobs:r.faults},body:map,
        roomName:job=>map.rooms.find(t=>t.id===job.room).name};
      eq(step+r.controls.n,r.game.steps);
      for(let i=0;i<r.controls.n;i++){
        ++step;eq(on,step<close);
        tablet.step({on,cam:0,session});
        if(on){
          assert(tablet.group.visible);eq(g.ink,r.words.lines);label=copy(ink());
        }else{
          eq(tablet.words(),null);eq(ink(),label,'strip repainted during lowering at '+step);
          (tablet.group.visible?active:hidden).push(step);
        }
      }
      eq([tablet.group.visible,tablet.words()],[r.tablet,r.words]);
    }
    eq(close-open,31);eq(active,Array.from({length:16},(_,i)=>close+i));
    eq(hidden[0],close+16);eq(hidden.at(-1),firstAbsentSample);
    return {open,close,enabled:active.length,off:hidden[0],retained:label[1]};
  });
}
export async function compareGame(prior,ea,fa,eb,fb){
  const a=await review(prior,ea,fa),b=await review(prior,eb,fb,target);
  for(const f of ['same','prefix','squeezed','poses','path','different','pause','delay','precedent'])
    eq(a.pair[f],b.pair[f],f);
  const cases=a.runs.map((run,i)=>sameRun(run,b.runs[i]));
  const old=signal(a.runs),after=signal(b.runs);
  eq(old.lenses,after.lenses);
  eq(old.footer.map(q=>q.coincident),[39,28]);
  for(const [i,r] of old.footer.entries()){
    const z=after.footer[i];
    eq([r.base,r.box,r.control,r.second],[z.base,z.box,0,0]);
  }
  const windows=b.runs.map(r=>tabletWindows(r.v));
  eq(windows,a.runs.map(r=>tabletWindows(r.v)));
  const cycles=runs=>runs.map((r,i)=>tabletSteps(r.v,windows[i]));
  const component=cycles(b.runs);eq(component,cycles(a.runs));
  const proof={cases,windows,component,old:old.footer,after:after.footer,path:b.pair.path,squeezed:b.pair.squeezed,
    light:hash(after.lenses),chase:hash(b.runs.map(q=>q.v.beats.map(v=>v.witness)))};
  return {a,b,proof};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);
  if(paths.length===3){
    const [mode,old,next]=paths;
    console.log('Case',JSON.stringify(sameRun(await inspect(mode,old),await inspect(mode,next,target))));
  }else{
    eq(paths.length,5);console.log('Comparison',JSON.stringify((await compareGame(...paths)).proof));
  }
}
