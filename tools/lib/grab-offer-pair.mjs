// R431 — compare a completed *wrong* pickup from grab-desktop-check with
// a verified grab-offer-live result. Call after the two tools' own checks.
// node tools/lib/grab-offer-pair.mjs OLD_DIR NEW_DIR [OLD_DIR NEW_DIR ...]
// The two title screens need not load in the same time. Match actual input
// times relative to Enter. Compare through the move, not through the retry.
import q from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';

const load=folder=>{
  const a=JSON.parse(read(join(folder,'trace.json')));
  q(a.complete&&!a.incomplete);q.equal(a.tier,'desktop');q.equal(a.seed,1);
  for(const r of a.rows){
    q(r.complete&&r.files>0&&r.mouse.locked&&!r.mouse.free&&!r.errors.length&&!r.bad.length);
    q(r.events.every(e=>e.trusted&&!e.repeat&&(!e.type.startsWith('mouse')||e.canvas)));
    for(const [tag,p] of Object.entries(r.photos)){
      q.equal(p.file,r.name+'-'+tag+'.jpg');q.match(p.file,/^[a-z0-9-]+\.jpg$/);
      const image=read(join(folder,p.file));q.equal(p.bytes,image.length);
      q.equal(p.sha,createHash('sha256').update(image).digest('hex'));
    }
  }
  return a;
};
const pick=(r,name)=>{const a=r.snapshots.filter(s=>s.stage===name);q.equal(a.length,1);return a[0];};
const events=(r,stop)=>{
  const t=r.events[0].step;q.equal(r.events[0].key,'Enter');
  return r.events.filter(e=>e.step<=stop+t).map(e=>[e.type,e.key,e.step-t,e.canvas]);
};
const view=s=>[s.body,s.at,s.look,s.pace,s.torch];
const items=s=>s.obj.map(o=>[o.code,o.x,o.z,o.broken,o.take,o.as,o.drawn]);
const expected={run:62,break:62,through:1408,edge:684};
const args=process.argv.slice(2);q(args.length&&args.length%2===0);
while(args.length){
  const a=load(args.shift()),b=load(args.shift());q(!b.free);
  for(const k of ['size','dt','bpr'])q.deepEqual(a[k],b[k]);
  q.notEqual(a.hash,b.hash);q.notEqual(a.revision,b.revision);
  for(const now of b.rows){
    const {name}=now;q(Object.hasOwn(expected,name));
    const old=a.rows.find(r=>r.name===(name==='through'?'run':name));q(old);
    const edge=name==='edge',stop=expected[name],stage=edge?'nearby':'offer';
    const before=pick(old,stage),after=pick(now,stage);
    q.equal(before.body,stop-1);q.equal(after.body,stop-1);
    q.equal(before.dom,after.dom);q.equal(before.visible,!edge);
    q.equal(before.holding,null);q.equal(after.holding,null);
    if(edge)q(old.result.unoffered&&before.prompt==='');
    else q(old.result.substitution&&old.result.announced==='N3');
    q.deepEqual(events(now,stop),events(old,stop));
    const prefix=r=>r.snapshots.filter(s=>s.body<stop).map(s=>
      [s.stage,...view(s),items(s),s.holding,s.hand,s.drawn,s.dom,s.prompt,s.visible]);
    q.deepEqual(prefix(old),prefix(now));
    if(name==='through'||edge){
      q.deepEqual(now.puts,[]);
      const ticks=r=>r.ticks.filter(t=>t[0]<stop);
      q.deepEqual(ticks(old),ticks(now));
      const motion=r=>(r.motion??r.moves).filter(m=>m[1]||m[2])
        .map(m=>[m[0]-r.events[0].step,m[1],m[2],m.at(-1)]);
      q.deepEqual(motion(old),motion(now));
    }
    const wrong=pick(old,edge?'enter':'result'),right=pick(now,'result');
    q.deepEqual(view(wrong),view(right));q.equal(right.body,stop);
    q.equal(wrong.holding,'N7');q.equal(wrong.hand.carries,'N7');q.deepEqual(wrong.drawn,['N7']);
    q.equal(pick(old,'settled').holding,'N7');
    for(const s of [wrong,right])q.deepEqual(s.obj.filter(o=>o.broken).map(o=>o.code),name==='break'?['N3']:[]);
    for(const s of [right,pick(now,'settled')]){q.equal(s.holding,null);q.equal(s.hand,null);q.deepEqual(s.air,[]);q.equal(s.shown,6);}
    q.equal(pick(now,'retry').hand.carries,'N7');q.equal(pick(now,'carried').holding,'N7');
    console.log(name,a.revision,b.revision,'same inputs to',stop,'first N7 -> empty, retry N7',
      'shots at offer byte-identical:',old.photos[stage]?.sha&&old.photos[stage].sha===now.photos[stage]?.sha);
  }
}
console.log('OFFER PAIRS PASS');
