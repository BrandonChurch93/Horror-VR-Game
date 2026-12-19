// Read only after rerunning throw-contact and throw-listener on each build.
// A changed landing is not, by itself, a changed destination: the Listener
// investigates a reachable navigation node, not a sub-cell position.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {sha,digest} from './locker-night.mjs';
import {cases,key} from './throw-check.mjs';
import {flat,sub} from './throw-line.mjs';
import {near,distance} from './xr-shelter-stick.mjs';
import {packed,pins,solidGame,surfaceGame} from './comfort-release.mjs';

const eq=assert.deepEqual;
const [oldTrace,oldPatrol,newTrace,newPatrol,...extra]=process.argv.slice(2);
assert(oldPatrol&&!extra.length&&!!newTrace===!!newPatrol);
const range=a=>[Math.min(...a),Math.max(...a)];
const wallIds=cases.filter(v=>v.kind==='wall').map(key);
const span=(rows,fn)=>range(rows.map(fn));
function load(name,path,ear){
  const b=read(path),e=read(ear),game=JSON.parse(b),hear=JSON.parse(e);
  const {identity:i,rows}=game,p=pins(i.game),map=new Map(rows.map(r=>[r.id,r]));
  eq(hear.contact,sha(b));
  eq(rows.map(v=>v.id),cases.map(key));
  eq(hear.rows.map(v=>v.id),wallIds);
  for(const k of ['game','tree','js','manifest'])eq(i[k],p[k]);
  if(name==='control'){
    eq(p,packed);
    eq(sha(b),'f2fb2b510e5ac35d39afe1efb44fd913e63b8599dfc4fd6adee1895b8ace67f3');
  }else{
    assert(p.solid);
    const key=p.solid.file.endsWith('.bin')?'data/solid.bin':'data/solid.u8';
    eq(i.sources[key],p.solid.sha);
  }
  for(const h of hear.rows){
    const q=map.get(h.id),w=h.window,z=q.event.loud;
    eq([h.goal,h.heard,h.repeat.reference,h.last],[z.node,[[w.time,'thrown',z.r,+w.d.toFixed(1)]],q.flight,h.repeat.last]);
    eq(w.before[1],'patrol');
    assert(w.wait>0&&w.time>q.event.t&&h.split>=w.time&&h.split<=h.arrived);
    eq(h.repeat.flight===q.flight,h.repeat.max===0);
    near(h.repeat.max,0);near(h.repeat.speed,0);near(h.repeat.swing,0);
    near(distance(h.last,q.last),0);
    near(distance(h.at,flat(h.last)),h.snap);
    assert(h.active!==h.quiet);
  }
  const summary={game:i.game,contacts:sha(b),patrol:sha(e),n:hear.rows.length,
    distance:span(hear.rows,h=>h.window.d),timeToSearch:span(hear.rows,h=>h.arrived-h.window.time),
    snap:span(hear.rows,h=>h.snap),cueDelay:span(rows,q=>q.lag),
    altered:hear.rows.filter(h=>h.repeat.flight!==h.repeat.reference).map(h=>h.id),
    max:Object.fromEntries(['swing','max','speed'].map(k=>[k,Math.max(...hear.rows.map(h=>Math.abs(h.repeat[k])))]))};
  console.log(name,JSON.stringify(summary));
  return {game,map,summary,visits:hear.rows};
}
const before=load('control',oldTrace,oldPatrol);
if(newTrace){
  const after=load('trial',newTrace,newPatrol),report=[];
  const a=before.game,b=after.game;
  eq([a.previous,a.fixed,a.examples,a.identity.grid,a.identity.inventory],
     [b.previous,b.fixed,b.examples,b.identity.grid,b.identity.inventory]);
  for(const [k,v] of Object.entries(a.identity.sources)){
    if(!['src/game/body.js','src/game/things.js','src/game/game.js'].includes(k))eq(b.identity.sources[k],v,k);
  }
  // A released item can draw the Listener to a physically impossible
  // landing. Keep this failed build as a negative control: compare all
  // patrols, identify same-window pairs, and still return a rejection.
  if([solidGame.game,surfaceGame.game].includes(b.identity.game)){
    const first=b.identity.game===solidGame.game;
    eq(after.summary.contacts,first?'62d774f92f913cdb471317a85111d2949b726bb26bdee5762befa85eae10100b':
      'd23dd2a104f2b6cff9dd75703fcab3986adb34250b2d730192c381e697fc17f0');
    const hits=b.rows.filter(q=>q.skin.hits).map(q=>q.id);
    const changed=b.rows.filter(q=>q.kind!=='wall'&&q.firstChange!==null).map(q=>q.id);
    const stalled=b.rows.filter(q=>q.refusedRise).map(q=>q.id);
    eq(hits,first?['N26-left-wall','N26-right-wall','N26-mouse-wall','N29-mouse-wall','N31-left-wall','N31-right-wall']:
      ['N29-mouse-wall']);
    eq(changed,first?['N31-left-open','N31-right-open']:[]);
    eq(stalled,first?['N29-left-wall','N29-right-wall']:[]);
    if(!first){
      for(const q of b.rows)if(q.kind!=='wall')eq(q,before.map.get(q.id),q.id);
      const lobby=after.map.get('N29-mouse-wall');
      eq([lobby.stop,lobby.mark,lobby.skin.stages],[254,254,['fall','rest']]);
    }
    for(const [j,v] of after.visits.entries()){
      const u=before.visits[j],id=wallIds[j],c=before.map.get(id),q=after.map.get(id);
      eq([u.id,v.id],[id,id]);
      eq([q.mark,q.start,q.gap,q.method,q.breaks,q.skin.forms],[c.mark,c.start,c.gap,c.method,c.breaks,c.skin.forms]);
      const same=u.window.seed===v.window.seed&&u.window.time===v.window.time;
      if(same)eq(u.window.before,v.window.before);
      const move=distance(flat(c.last),flat(q.last));
      assert(move>0);
      near(distance(flat(q.start),flat(c.last))-distance(flat(q.start),flat(q.last)),move);
      report.push({id,same,move,old:u.goal,now:v.goal,relocated:u.goal!==v.goal});
    }
    const n=f=>report.filter(f).length;
    console.log('Rejected trial patrols',JSON.stringify({n:report.length,same:n(r=>r.same),
      changedGoal:n(r=>r.relocated),both:n(r=>r.same&&r.relocated),metres:span(report,r=>r.move)}));
    console.log('Rejected outcomes SHA-256',digest([before.summary,after.summary,report,hits,changed,stalled]));
    process.exitCode=2;
  }else{
  for(const q of b.rows){
    const c=before.map.get(q.id);
    if(q.kind!=='wall'){eq(q,c,q.id);continue;}
    for(const k of ['room','mark','gap','start','breaks','again','kind','method','code'])eq(q[k],c[k],q.id+' '+k);
    eq(q.skin.forms,c.skin.forms);eq(q.skin.hits,0);
    assert(c.skin.hits>0&&q.firstChange!==null);
    if(q.air===c.air){
      for(const k of ['quiet','hold','floor','due'])eq(q[k],c[k],q.id+' '+k);
    }
    const here=after.visits.find(h=>h.id===q.id),there=before.visits.find(h=>h.id===q.id);
    const dx=distance(flat(q.start),flat(c.last))-distance(flat(q.start),flat(q.last));
    const move=distance(flat(q.last),flat(c.last));
    near(dx,move);assert(move>0);
    near(q.shift,Math.hypot(move,sub(c.last,q.last)[1]));
    const common=here.window.seed===there.window.seed&&here.window.time===there.window.time;
    if(common)eq(here.window.before,there.window.before);
    const first=Math.min(...c.skin.witnesses.filter(v=>v.stage==='travel').map(v=>v.step));
    assert(Number.isInteger(first)&&q.firstChange<=first);
    if(first===c.mark){
      eq(q.id,'N29-mouse-wall');
      eq([q.firstChange,q.stop],[first,first]);
      near(distance(flat(q.last),flat(c.start)),0);
    }
    if(q.skin.closest.type==='raised'){
      assert(q.skin.closest.best,'No surface under '+q.id);
      console.log('Raised',q.id,JSON.stringify(q.skin.closest));
    }
    report.push({id:q.id,from:c.stop,to:q.stop,move,old:there.goal,now:here.goal,common,
      first,changedAt:q.firstChange,stoppedBefore:q.firstChange<=first,
      support:q.skin.closest,relocated:here.goal!==there.goal});
  }
  eq(report.length,wallIds.length);
  const n=f=>report.filter(f).length;
  for(const r of report)console.log(r.id,r.from,'->',r.to,'metres',r.move.toFixed(4),'goal',r.old,'->',r.now,
    r.common?'same patrol':'different window',r.support.type);
  console.log('Comparison',JSON.stringify({n:report.length,metres:span(report,r=>r.move),
    supported:n(r=>r.support.type==='raised'),byFirstContact:n(r=>r.stoppedBefore),
    changedGoal:n(r=>r.relocated),samePatrol:n(r=>r.common),both:n(r=>r.common&&r.relocated)}));
  console.log('Paired outcomes SHA-256',digest([before.summary,after.summary,report]));
  }
}
