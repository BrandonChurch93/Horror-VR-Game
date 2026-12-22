// R594. Cross-check the loss experiment and on-foot regression without
// relying on the recorded "continued" flag. This is separate from the
// first-view matrices: no placement used as proof that a route is playable.
// node tools/lib/locker-gap-proof.mjs GAME TREE PRIOR_ROUTES ROUTES OLD_L OLD_R NEW_L NEW_R
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {sha,hash} from './listener-walk.mjs';
import {prior} from './locker-gap-live.mjs';
import {load} from './cover-audit.mjs';
import {compare} from './locker-gap-check.mjs';
import {scope} from './cover-live.mjs';
import {plan,hands} from './cover-plan.mjs';

const eq=assert.deepEqual;
const [game,tree,before,now,...dirs]=process.argv.slice(2);
eq(dirs.length,4);
const {runs,hash:controls}=await compare(dirs);
const p=await plan(),capture=dirs.map(load),build=capture[2].v.summary;
eq([build.game,build.tree],[game,tree]);
eq(hash(p),scope);

function readAction(rows,old){
  const gaps=rows.filter(r=>!r.pad.connected||!r.trace.grip[0]||!r.trace.ray[0]);
  assert(gaps.length<=1);
  const gap=gaps[0];
  let tag='intact';
  if(gap){
    if(!gap.pad.connected){
      eq([gap.pad.squeeze,gap.trace.grip,gap.trace.ray],[null,[],[]]);
      tag=gap.n?'step':'gone';
    }else{
      eq([gap.pad.squeeze,gap.n],[1,0]);
      tag=!gap.trace.grip[0]?(!gap.trace.ray[0]?'both':'grip'):'ray';
    }
  }
  const order=rows.findIndex(r=>r.use);
  assert(order>=0);eq(rows.filter(r=>r.use).length,1);
  const a=rows[order],half=rows.findIndex(r=>r.edge.held&&r.edge.d>r.edge.need/4);
  assert(half>=0&&order>half);
  eq(rows[half].edge.spent,false);
  const to=rows.slice(half,order+1);
  eq(to[1].n,Number(tag==='step'));
  if(gap)eq(gap,to[1]);
  const opens=to.filter(r=>r.pad.connected&&r.pad.squeeze===0);
  const valid=tag==='intact'||opens.length>0;
  eq([a.pad.connected,a.pad.squeeze,a.edge.spent,a.edge.d],[true,1,true,a.edge.need]);
  if(opens.length){
    eq(opens.length,1);
    assert(to.indexOf(opens[0])>2);
    eq([to.at(-2).pad.squeeze,to.at(-2).edge.held,to.at(-2).edge.spent],[1,true,false]);
    assert(to.at(-2).edge.d<.001);
    assert(to.slice(2,to.indexOf(opens[0])).every(r=>!r.edge.held&&!r.edge.spent&&!r.use));
  }else eq(a,to[2]);
  eq(!valid,old&&['gone','both','ray'].includes(tag));
  return [tag,a.edge.mode,a.key,a.step-1,valid];
}
const rejected=[];
const counts=capture.map(({v,visit},i)=>{
  const old=i<2,{pictures,attempts,...q}=runs[i];
  eq(q.visit,visit);eq(q.hand,hands[i%2]);eq(v.summary,old?prior:build);
  const actions=[];
  for(const a of v.visits)for(const mode of ['in','out']){
    const rows=a.log.filter(r=>r.key.startsWith(mode+'-'));
    const r=readAction(rows,old);
    eq(r.slice(0,2),[a.id.slice(4),mode]);
    actions.push(r);
    if(!old){
      // An old request smuggled back before the release cannot pass.
      const copy=structuredClone(rows);
      if(r[0]==='intact')copy.find(r=>r.use).pad.squeeze=0;
      else copy.find(r=>r.key===mode+'-cancel').pad.squeeze=1;
      assert.throws(()=>readAction(copy,old),{code:'ERR_ASSERTION'});
      rejected.push(q.hand+'/'+a.id+'/'+mode);
    }
  }
  eq(actions.map(r=>r.slice(0,4)),attempts.map(a=>[a.kind,a.mode,a.sent,a.step]));
  eq(actions.filter(a=>!a[4]).length,q.bad.length);
  eq(pictures.map(x=>x.whole),pictures.map(()=>[true,true]));
  return {...q,actions,images:pictures.length};
});
eq(new Set(rejected).size,24);
eq(counts[0].actions,counts[1].actions);eq(counts[2].actions,counts[3].actions);
const input=read(before),output=read(now),decode=b=>JSON.parse(gunzipSync(b,{maxOutputLength:16*1024*1024}));
eq(sha(input),'a2720d14a5aac5f43c8a1e659a573ff6330c4e1e66b9a66cab969e789e600366');
const {summary:old,...reference}=decode(input),{summary,...fresh}=decode(output);
eq(old,prior);eq(summary,build);eq(fresh,reference);
const {results}=fresh;
eq([hash(results),fresh.scope],[fresh.digest,scope]);
const todo=new Map();
for(const row of p.rows)for(const kind of row.open?['normal','between','gap']:['denied'])
  todo.set([row.hand,row.code,kind].join('/'),row);
let pairs=0,refused=0,interruptions=0;
for(const r of results){
  const id=[r.hand,r.code,r.variant].join('/'),a=todo.get(id);
  assert(a&&todo.delete(id));eq([r.seed,r.open,r.stats.starts,r.stats.rooms[0]],[a.seed,a.open,1,'office']);
  assert(r.stats.gap<1e-8&&r.stats.run>0&&r.stats.seconds<p.times.wake);
  if(r.open){
    pairs++;
    eq(r.stats.phases.map(b=>b.phase),['entering','hidden','exiting','free']);
    eq(r.stats.uses.map(b=>b.step),[r.entry.request,r.exit.request]);
    eq(r.loss.length,r.variant==='normal'?0:2);interruptions+=r.loss.length;
    eq(r.turns.length,r.variant==='between'?0:1);
    for(const loss of r.loss)assert(loss.resumed<(loss.mode==='in'?r.entry:r.exit).request);
  }else{
    refused++;eq([r.stats.phases,r.stats.notes,r.turns],[[],[],[]]);assert(r.refusal.includes(a.warning));
  }
}
eq([todo.size,results.length,pairs,refused,interruptions],[0,168,138,30,184]);
eq([fresh.routes,fresh.pairs,fresh.refused,fresh.interruptions],[results.length,pairs,refused,interruptions]);
// Preserve original key order of the printed route report.
const {results:unused,...walk}=decode(output);
const facts={build,version:capture[2].v.version,renderer:capture[2].v.card,counts,controls,walk,
  priorFile:sha(input),routeFile:sha(output),rejected};
console.log(JSON.stringify({...facts,digest:hash(facts)}));
console.log('Cover evidence '+hash(facts));
process.exit(0);
