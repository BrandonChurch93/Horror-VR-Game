// R606. Continue the successful visit into the second hiding place.
// node tools/lib/trolley-gap.mjs plan | offline | record ONE DIRECTORY
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {candidate,planFor} from './passage-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {run} from './trolley-cover-play.mjs';
import {visit,cover,from,tape,start,edge} from './trolley-cover.mjs';
import {schedules,saved,repeated,observer,capture} from './trolley-stride-live.mjs';
import {reference} from './trolley-stride-replay.mjs';

const eq=assert.deepStrictEqual;
const pins=['0df5512dfd94f6b36dc649fa0de4fcbc06b798412d36b8cc2653e9866d08a3b3',
  '4439bf472b06e9d021e12c0fe1a064c3502ca3b71b950788b2095c35d5f96ae4',
  '24ec50c2783b97bddb66589256d798c9ecf4c62083e7010dec6a916808a90d3b'];

// Only the sneak is photographed. The running and open-hand controls
// are independent, offline replays beginning on the same title.
export async function plan(){
  const base=await visit(),p=cover(base),L=p.labels;
  eq([base.commands,p.commands,p.rows.length,p.timeline.at(-1).k],[tape,pins[0],501,8369]);
  eq(p.rows.slice(0,450),base.rows);eq(p.timeline.slice(0,450),base.timeline);
  const marks=[from,L.facedIn,L.cornerGap,7588,L.wayIn,L.facedGap,L.reachEdge,L.takeEdge,
    7777,7787,L.drawnEdge,7807,7882,L.keptEdge,L.insideGap,L.tabletUp,8068,L.readingTablet,L.tabletDown,L.stayedGap];
  const q=planFor('gap',p,marks,L.dark,L.waits);
  Object.assign(q.payload,{liveAt:q.timeline.filter(t=>marks.includes(t.k)).map(t=>t.i),inspect:[],layers:{}});
  eq(q.payload.liveAt.length,marks.length);eq(q.query.sound,0);
  eq(repeated(q).length,446);
  const code=observer(q);
  assert(code.includes("c===L?'x-button':'a-button'")&&code.includes('words:screen.tabletWords'));
  new Function('return '+code);
  return q;
}

// As in trolley-pass-check.follow, read the interpolated roots in
// addition to the positions at the 4 Hz game-rules boundary.
export function followGap(api,p){
  const roots=[];
  const ref=run({...api,makeWay(o){
    const w=api.makeWay(o);
    return {...w,frame(a){
      const result=w.frame(a),s=o.game.session;
      roots.push(s.over?null:[0,1,2].map(i=>{
        const {id,x,z,awake}=s.creature(i,0);
        return {id,x,z,awake};
      }));
      return result;
    }};
  }},p);
  eq(roots.length,ref.frames.length);
  return {...ref,roots};
}
export async function offline(){
  const {api}=await engine(),base=await visit(),b=await reference(api,{...base,mode:'one'});
  const reports=[],first=cover(base);
  eq(b.steps.at(-1).slice(0,3),start);eq(b.steps.length,from);
  eq(b.events.filter(e=>e.type==='fixed').map(e=>[e.job,e.step,e.t]),[['J1',6990,116.5]]);
  for(const [i,p] of [first,cover(base,{pace:'run'}),cover(base,{grab:false})].entries()){
    eq(p.commands,pins[i]);
    const x=await reference(api,{...p,mode:'gap'},followGap),L=p.labels;
    for(const k of ['steps','beats','events','frames','roots','poses','actions','atDisplay'])
      eq(x[k].slice(0,b[k].length),b[k],k+' prefix');
    const s=x.summary,a=x.steps.slice(from),beat=x.beats.slice(b.beats.length),last=a.at(-1);
    eq([s.result,s.calls,last[5],last[6]],[null,Math.ceil(s.steps/per),i===2?'free':'hidden',i===2?-1:6]);
    const uses=a.flatMap((q,j)=>q[9]?[j+from+1]:[]),page=a.flatMap((q,j)=>q[8]?[j+from+1]:[]);
    eq(uses,[[7788],[7536],[]][i]);
    eq([page[0],page.at(-1),page.length],[L.tabletUp,L.readingTablet,2*hz+1]);
    eq(a.filter(q=>q[4]===p.pace).length,i===1?84:336);
    eq(beat.flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t))),[]);
    const at=x.frames.find(q=>q.k===L.reachEdge),c=at.cur;
    eq([c.code,c.rest,c.way,c.need,c.kind],['H7',edge.rest,edge.way,edge.need,'soft']);
    const controls=p.rows.slice(450);
    eq(controls.filter(q=>q.left.buttons[4]).length,2);
    for(const q of controls)eq([q.head,q.right.pos,q.right.buttons,q.left.buttons[0]],
      [base.rows.at(-1).head,base.rows.at(-1).right.pos,Array(7).fill(0),0]);
    if(i===2){
      const changed=[];
      for(const [j,q] of p.rows.entries()){
        const a=structuredClone(first.rows[j]);
        if(j>=450&&a.left.buttons[1]){a.left.buttons[1]=0;changed.push(j);}
        eq(a,q,'open control '+j);
      }
      eq(changed,Array.from({length:15},(_,j)=>470+j));
    }
    const leg=beat.map(b=>[b.t,b.actors[1].direct,b.actors[1].mode]);
    const on=beat.filter(b=>b.input.tablet).map(b=>b.actors[1].direct);
    const prompts=[],grips=[];
    for(const f of x.frames.filter(f=>f.k>from)){
      if(prompts.at(-1)?.[1]!==f.prompt)prompts.push([f.k,f.prompt]);
      if(f.k>=L.reachEdge&&f.k<=L.drawnEdge)grips.push([f.k,f.near,f.cur?.held,f.cur?.d,f.pulses]);
    }
    reports.push({mode:['sneak','run','open'][i],tape:p.commands,body:s.body,rules:s.rules,rows:p.rows.length,
      calls:s.calls,steps:s.steps,t:s.t,changes:s.changes.filter(q=>q[0]>from),uses,grips,prompts,
      orders:beat.filter(q=>q.input.hide>=0).map(q=>[q.step,q.input.hide]),
      events:x.events.filter(q=>q.step>from),tablet:[page[0],page.at(-1),page.length,on.length,Math.min(...on)],
      lamp:leg.reduce((a,q)=>q[1]<a[1]?q:a),end:last,preview:x.frames.filter(f=>f.label&&f.k>from)
        .map(f=>[f.label,f.k,f.t,f.pace,f.phase,f.pulses,f.tablet])});
  }
  return reports;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [op,first,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(op==='record'?first&&dir:['plan','offline'].includes(op)&&!first&&!dir);
  const q=await plan();
  console.log('Boiler plan',JSON.stringify({commands:q.commands,frames:q.rows.length,program:sha(observer(q)),
    marks:q.payload.marks,skip:repeated(q).length}));
  if(op==='offline'){
    const r=await offline();
    for(const a of r)console.log('Installed route',JSON.stringify(a));
    console.log('Boiler inputs',hash(r));
  }
  if(op==='record'){
    const v=saved(first,(await schedules()).one).v,build=await candidate();
    network(v,build);eq(v.log.map(r=>r.controls),q.rows.slice(0,450));
    eq([v.final.result,v.log.at(-1).breaker.dark,v.log.at(-1).game.steps],[null,false,from]);
    await capture(q,dir,build);
    const {visit,observations}=saved(dir,q);
    console.log('Boiler recording',visit,observations);
  }
}
