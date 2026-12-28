// R801. Run each case in a clean process:
// node --max-old-space-size=3900 tools/h22-replay.mjs exitL [rim]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {Box3,Triangle,Vector3} from 'three';
import {hash,sha} from './lib/listener-walk.mjs';
import {contact,controls} from './lib/repair-grasp-geometry.mjs';

const eq=assert.deepStrictEqual;
// Only the new instance of the signed replay imports the new attachment.
// Keep its drive, input, collision, catch and end-of-night checks intact.
const replay=new URL('./lib/knuckle-test.mjs?h22-801',import.meta.url);
eq(sha(readFileSync(replay)),'2c140bdb85ff60c52c4514499e72b0a2cb27fea31abf725fc3921a7b5ede27ea');
const hook=`let match;export function initialize(data){match=data}
export function resolve(s,c,next){
  return c.parentURL===match.parent&&s==='./knuckle-front.mjs'
    ?{shortCircuit:true,url:match.target}:next(s,c);
}`;
register('data:text/javascript,'+encodeURIComponent(hook),
  {data:{parent:replay.href,target:new URL('./h22-grips.mjs',import.meta.url).href}});
export const {run}=await import(replay.href);

// From R800's nine final Record rows. Include all path hashes, night
// evidence except the old overlap and row hash, both catch sweeps, head
// windows, and existing gear/rear/floor faults. Do not bless new hits.
const before={
  exitL:'f968309befe4d8b19ab8310a90da4d9dbb56402963a88ccc00820ca649101074',
  exitR:'375d0f8512e2f30c8da555929a05add3e6f22d25f06537b7158788e3fed64fdf',
  left:'feddd49a542e53709745228d95bda2f5e482db8d129136b1eb9e64013869a6c3',
  right:'bf263c0cb31caee2df013d5fb8c6a97fc0d4e92af21a409994affd0dc6c557f0',
  clear:'81e5e903ef4bbac45dfb9e43899f68e9711d69b243a24b476434e68a04caba9c',
  hush:'faac25c4de1bd6e3e73ed18b7cc4da2964b9bf0a3058b3187911370d33b48ac8',
  heard:'d492e617fc50ccaae8812e852004b1c1ec7d39286d503a540f5a21714d34a65b',
  turn:'a2d2843a01e049eb674d50f1a3fe11c5d74473854a5e20dfe023a011c8886d29',
  search:'2477bff057cedb9d829b65929878a0c9d64f0f411b7bae21ed4acc4ad26878df'
};
export function invariant({path,grip:{series,grip,...fixed},caught:c}){
  return hash([path,fixed,c?[c.gear,c.room,c.sweep,c.approach,c.stereo,c.substepHits]:null]);
}
function triangles({name,faces}){
  return faces.map(({tri:p},n)=>{
    const t=new Triangle(...p),normal=t.getNormal(new Vector3());
    return {p,t,n,name,normal,box:new Box3().setFromPoints(p)};
  });
}
const mm=x=>+x.toFixed(4);
const range=a=>[mm(Math.min(...a)),mm(Math.max(...a))];
// Seven samples between consecutive glove poses in moving yoke space.
// This checks chords of the posed surface, not physical hand tracking
// between frames. In particular, count the pad the user DIDN'T press.
function withdrawal(){
  let previous,solid;
  const rows=[];
  function sample(t,hand,bars){
    const matrix=bars[0].world;
    assert(matrix.equals(bars[1].world));
    const inv=matrix.clone().invert();
    const local=({name,faces})=>({name,faces:faces.map(({tri})=>({tri:tri.map(p=>p.clone().applyMatrix4(inv))}))});
    solid??=bars.flatMap(o=>triangles(local(o)));
    const here=local(hand);
    if(previous){
      eq(previous.faces.length,here.faces.length);
      for(let i=1;i<=8;i++){
        const faces=previous.faces.map(({tri},j)=>({tri:tri.map((v,k)=>
          v.clone().lerp(here.faces[j].tri[k],i/8))}));
        const r=contact(triangles({name:hand.name,faces}),solid);
        rows.push([t-1+i/8,mm(r.gapMm),r.pairs,r.nearest?.mesh??r.witness?.mesh]);
      }
    }
    previous=here;
  }
  function finish(){
    eq(rows.length,80);
    return {samples:rows.length,interior:rows.filter(a=>!Number.isInteger(a[0])).length,
      at34:rows.find(a=>a[0]===34),min:rows.reduce((a,b)=>a[1]<b[1]?a:b),
      hits:rows.filter(r=>r[2]||!r[1]),series:hash(rows)};
  }
  return {sample,finish};
}
export async function measure(key,rim=false){
  assert(Object.hasOwn(before,key)&&(!rim||key==='exitL'));
  const exit=key.startsWith('exit'),name=exit?(key==='exitL'?'push0':'push1'):'pull';
  const samples=key==='search'?[]:Array.from({length:exit?69:96},(_,i)=>i-32);
  const gaps=[],sweep=exit&&!rim?withdrawal():null;
  const rec=await run(key,(t,{row,parts,pieces})=>{
    const hand=parts.hands.find(m=>m.name==='hand: left'),metal=pieces.find(m=>m.name===name);
    const {gapMm:gap,pairs}=contact(triangles(hand),triangles(metal));
    gaps.push({t,held:row.gripError!==null,gap,pairs});
    if(sweep&&t>=26)sweep.sample(t,hand,pieces.filter(o=>o.name.startsWith('push')));
  },samples,{rim});
  const {path,grip:g,caught:c,proof,selected}=rec;
  assert(proof.parent&&proof.parent!==proof.stamp);
  const held=gaps.filter(a=>a.held),release=held.at(-1)?.t+1;
  const gap=t=>mm(gaps[t+32].gap);
  const distance=held.length?{n:held.length,minMax:range(held.map(r=>r.gap)),
    open:gap(-1),grasp:gap(0),last:gap(release-1),release,off:[0,1,2,3,4,5,6,7].map(i=>gap(release+i)),
    hits:gaps.filter(v=>v.pairs).map(v=>[v.t,v.pairs]),series:hash(gaps)}:null;
  const record={key,rim,stamp:proof.stamp,path:hash(path),invariant:invariant(rec),steps:g.count,
    grip:g.grip,steel:g.steel,frame:g.frame,other:g.other,distance,bar:sweep?.finish(),selected,
    catch:c&&[c.approach,c.stereo,c.sweep[0],c.grip,c.other,c.frame,c.steel],
    hash:hash(rec)};
  console.log('Fit '+JSON.stringify(record));
  if(rim){
    eq(g.steel['hand: left/centre'][0],[[42975,42975]]);
    return record;
  }
  eq(record.invariant,before[key],key+' changed a control');
  eq(g.grip,{},key+' crossing');
  if(sweep)eq(record.bar.hits,[]);
  if(c)eq([c.steel,c.frame,c.other,c.grip,c.substepHits],[{},{},{},{},[]]);
  if(key!=='search'){
    const [[first,last]]=g.held;
    eq(held.map(v=>v.t),Array.from({length:last-first+1},(_,i)=>i));
    assert(gaps.every(r=>r.pairs===0&&r.gap>0));
    // A small positive air gap, never a claim of physical pressure.
    assert(held.every(r=>r.gap<.25));assert(gap(release+7)>gap(release));
  }else eq([held,path.sample.map(a=>a[1])],[[],[0,0]]);
  return record;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,profile,...args]=process.argv.slice(2);
  eq(args,[]);assert(!profile||profile==='rim');
  if(profile)controls();
  await measure(key,profile==='rim');
}
