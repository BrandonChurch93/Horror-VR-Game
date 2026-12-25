// R680. A timing match is necessary but not sufficient. Check the
// instruction, the moving slab and the light separately in BOTH eyes.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector4} from 'three';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {marks,objects,cutaways} from './lockstep-live.mjs';
import {compare} from './lockstep-check.mjs';
import {reader} from './lockstep-guards.mjs';
import {game as installed,manifest as present} from './casket-id.mjs';
import {game as candidate,manifest as proposed} from './lockstep-id.mjs';
import {plane} from './tablet-motion-pixels.mjs';

const eq=assert.deepStrictEqual,w='out/work/',n=640;
const diff=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const file=p=>read(w+p);
const pinned=['b5ff32554e72685f79d679294274f1e40896a4d44aca83ee35ee51a5e55339e0',
  '4eafbca3388433e1c89ecc563231f0199c662f0d561c98b071dce5607fcbf037'];
function load(side){
  const a=reader(side),raw=file('lockstep526-'+side+'.eyes.json'),eyes=JSON.parse(raw);
  const old=side==='game',v=a.v;
  if(old)eq([a.digest,sha(raw)],pinned);
  eq([eyes.id,eyes.record,eyes.views.map(x=>x.k)],[side,a.digest,marks]);
  eq([v.summary.game,v.summary.manifest,v.script,v.eye,v.before.phase],
    [old?installed:candidate,old?present:proposed,v.summary.js,n,'title']);
  return {...a,eyes,seal:sha(raw)};
}
// Include the near and far surfaces of the slab. A 2-D centre test can
// miss one corner of the tilted tablet. Positive = words entirely below.
function gap(d,e){
  const slab=d.faces.slab,eye=d.eyes[e],m=a=>new Matrix4().fromArray(a);
  const clip=m(eye.proj).multiply(m(eye.view).invert()).multiply(m(slab.world));
  const [w,h]=slab.size,ys=[];
  for(const i of [-1,1])for(const j of [-1,1])for(const z of [-.004,.004]){
    const p=new Vector4(i*w/2,j*h/2,z,1).applyMatrix4(clip);
    assert(p.w>0&&Math.abs(p.z)<p.w);ys.push(n/2*(1-p.y/p.w));
  }
  const board=plane(eye,d.board,n);assert(board.worst<=1);
  return +(board.box[1]-Math.max(...ys)).toFixed(4);
}
function measure(a,b,e,ink){
  const row={changed:0,covered:0,conflicts:0,refresh:0,extra:0};
  // The old and new held views are both compared to the SAME unlettered
  // eye. Never count an exposure difference as a lost control.
  if(ink)assert(a.bare.equals(b.bare));
  for(let y=0;y<n;y++)for(let j=0,i=3*n*(e+2*y);j<n;j++,i+=3){
    const change=diff(a.live,b.live,i);
    const old=ink&&diff(a.held,a.bare,i),trial=ink&&diff(b.held,b.bare,i);
    if(change)row.changed++;
    if(diff(b.live,b.held,i))row.refresh++;
    if(trial&&b.clear&&diff(b.bare,b.clear,i))row.conflicts++;
    if(old&&a.clear&&diff(a.bare,a.clear,i))row.covered++;
    if(change&&!old&&!trial)row.extra++;
  }
  return row;
}
function invariants(a,b,p,q){
  eq([p.k,p.time,p.open,p.tablet,p.prompt,p.ink,p.strip,p.led],
    [q.k,q.time,q.open,q.tablet,q.prompt,q.ink,q.strip,q.led]);
  for(const key of ['calls','mode','feed','camera','drawn','card','eyes','faces','strip','tiles','prompt'])
    eq(a.draw[key],b.draw[key],p.k+' '+key);
  eq([a.lamp,a.head,a.wheel],[b.lamp,b.head,b.wheel]);
  if(p.prompt){
    eq(a.draw.board.size,b.draw.board.size);
    eq([p.board,q.board],[a.draw.board.world,b.draw.board.world]);
  }
  else eq(p,q);
  for(const [i,f] of a.frames.entries()){
    const g=b.frames[i];eq(f.mode,g.mode);
    if(!p.prompt||/^(bare|clear)/.test(f.mode))eq([f.rgb,f.gl],[g.rgb,g.gl],p.k+' '+f.mode);
  }
}
// A passing measurement is local to this observed trace. A hand already
// between the key and an eye is not a loss caused by the new text.
export function accept(summary){
  eq([summary.frames,summary.active,summary.both,summary.cutaways],[19,15,11,6]);
  eq([summary.packets,summary.rules,summary.photos,summary.held,summary.layers],[1235,2418,18,25,298]);
  eq(summary.sample.map(r=>[r.k,r.e]),marks.flatMap(k=>[[k,0],[k,1]]));
  eq(summary.sample.filter(r=>r.gap!==null).length,2*summary.both);
  eq(summary.sample.filter(r=>r.timer!==null).length,2*summary.active);
  eq(summary.sample.filter(r=>r.warningCovered).map(r=>[r.k,r.e]),
    [36058,36061,36092,36093].flatMap(k=>[[k,0],[k,1]]));
  eq(summary.poses,1,'the shelf must stay still on this held turn');
  eq(summary.changes,marks.filter(k=>k<=36135));
  eq([summary.drift,summary.defects],[0,[]]);
  for(const s of summary.sample){
    eq(s.extra,0,'moving image changed outside the two instruction masks');
    eq(s.conflicts,0,'slab hit at '+s.k);
    if(s.gap!==null)assert(s.gap>=summary.required,'insufficient tablet gap at '+s.k);
    if(s.timer!==null)assert(s.timer>0&&s.white>0,'missing timer at '+s.k);
  }
  for(const t of summary.after){
    eq(t.lost,objects.map(()=>0));eq(t.altered,objects.map(()=>0));
    eq([t.picture,t.repair,...t.buttons],Array(11).fill(0));
  }
  eq(summary.before.map(t=>t.slab),summary.after.map(t=>t.slab));
}
export async function proof(){
  const a=load('game'),b=load('trial'),x=a.v,y=b.v;
  const match=compare(x,y),active=y.log.filter(r=>r.game.focus?.kind==='job'&&r.game.focus.i===6&&r.prompt);
  eq([active.length,active[0].game.steps,active.at(-1).game.steps],[61,35876,36135]);
  assert(read('src/game/tablet.js','utf8').includes('H + 0.05 + more, 0.008)'));
  assert(file('owners526/numbers.js').toString().includes('slabGap: 0.04,'));
  const held=active.filter(r=>r.game.steps>=36046),positions=new Set(held.map(r=>hash(r.board)));
  for(const r of active){
    eq([r.board.small,r.board.fits,r.inside.map(e=>[e.ahead,e.whole])],[1,true,[[true,true],[true,true]]]);
  }
  const q=b.eyes.views.filter(v=>v.prompt),both=q.filter(v=>v.tablet);
  const summary={control:a.digest,trial:b.digest,eyes:[a.seal,b.seal],packets:x.log.length,rules:x.beats.length,
    photos:x.cameras.length,frames:x.shots.length,layers:y.shots.reduce((t,s)=>t+s.frames.length,0),
    active:q.length,both:both.length,cutaways:0,
    changes:match.different,moves:match.moved,trace:match.states,simulation:match.rules,feeds:match.cameras,
    poses:positions.size,held:held.length,required:n*.04/2,drift:0,defects:[],sample:[],
    before:a.eyes.totals,after:b.eyes.totals};
  for(const [j,k] of marks.entries()){
    const p=a.eyes.views[j],q=b.eyes.views[j],s=x.shots[j],t=y.shots[j];
    invariants(s,t,p,q);
    const v=await a.decode(k),u=await b.decode(k);
    for(const [l,z] of [[v,p],[u,q]])eq([sha(l.live),sha(l.held),sha(l.again)],[z.live,z.held,z.held]);
    if(cutaways.includes(k))summary.cutaways++;
    for(const e of [0,1]){
      const A=p.eyes[e],B=q.eyes[e],info=measure(v,u,e,!!q.prompt);
      const off=problem=>summary.defects.push([k,e,problem]);
      eq(A.slab,B.slab);eq(A.body,B.body);
      if((B.refresh?.size??0)!==info.refresh)off('exposure');
      if(B.lens){
        // The moving tablet itself crosses the broader warning. Compare
        // that effect, but fail any hit by the instruction, any obstruction
        // of the small lens, or any difference in the two coloured faces.
        eq([A.tell,A.lens],[B.tell,B.lens]);
        if(B.tell.ink||B.lens.ink||B.lens.slab)off('light');
        const [on,offColour]=k<=36135?['red','green']:['green','red'];
        if(!B.lens.total||B.lens[on][3]!==B.lens.total||B.lens[offColour][3])off('signal');
      }
      if(q.prompt){
        const h=B.type;
        if(h.letters.out||h.parts.some(f=>!f.liveWhite))off('letters');
        eq(A.type.parts.map(x=>[x.box,x.source]),h.parts.map(x=>[x.box,x.source]));
        for(const name of objects){
          const r=A.prompt[name],t=B.prompt[name];
          eq([r.possible,r.plainStrong],[t.possible,t.plainStrong]);
          if(t.lost||t.altered||t.gained)off(name);
        }
      }
      if(q.tablet)for(const face of ['picture','tiles','strip']){
        const {whole,parts,box}=B[face];eq([box,whole],[A[face].box,true]);
        if(parts.some(t=>t.ink||t.lost||t.brightRemoved||t.brightAdded))off(face);
        const raw=p=>p.parts.map(t=>[t.total,t.plain]);
        eq(raw(A[face]),raw(B[face]));
      }
      if(!q.prompt)summary.drift+=info.changed;
      summary.sample.push({k,e,...info,warningCovered:!!B.tell?.total&&B.tell.slab===B.tell.total,
        gap:q.prompt&&q.tablet?gap(t.draw,e):null,
        timer:B.type?.parts[2].height[1]??null,white:B.type?.parts[2].liveWhite??null});
    }
  }
  return summary;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);sharp.concurrency(1);sharp.cache(false);
  const s=await proof();
  console.log('Comparison',JSON.stringify(s));accept(s);
  for(const mutate of [
    a=>a.after[1].buttons[0]++,a=>a.sample[2].extra++,a=>a.sample[5].gap=-1,
    a=>a.after[0].lost[1]++,a=>a.sample[0].white=0,a=>a.poses++,
    a=>a.sample[6].warningCovered=false,a=>a.sample.pop()
  ]){
    const bad=structuredClone(s);mutate(bad);assert.throws(()=>accept(bad),assert.AssertionError);
  }
  console.log('Clearance',s.trial,hash(s),'8 negative checks');
}
