// R639. Keep the recorded route, the controller test stands and the
// geometry verdict separate. "Clear" is only for the sampled surfaces.
// node tools/lib/repair-line-audit.mjs DIRECTORY 'release' 'full' ...
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inspect,compare} from './repair-line-pair.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
function tally(result){
  const {v,summary:s,rows}=result;
  const clipped=s.clipped.length;
  const byEye=[0,1].map(eye=>{
    const a=rows.filter(r=>r.eye===eye);
    const keys=[...new Set(a.flatMap(x=>x.hits.map(([k])=>k)))].sort();
    const any=a.filter(x=>x.hits.length).length;
    const hits=Object.fromEntries(keys.map(k=>[k,a.filter(x=>x.hits.some(([key])=>key===k)).length]));
    const first=a.find(x=>x.hits.length)?.step??null,last=a.findLast(x=>x.hits.length)?.step??null;
    return {any,hits,first,last};
  });
  const contact=Object.fromEntries(Object.entries(s.contacts).map(([k,a])=>[k,[a.length,a[0],a.at(-1)]]));
  const proof=v.shots.map(({step,index,frames:[f]})=>{
    const d=f.draw;
    return [step,v.log[index].prompt,d.on,d.drawn,d.font??null,d.ink??null,d.labels,d.camera,d.tiles,d.strip];
  });
  const fonts=[...new Set(v.shots.map(s=>s.frames[0].draw.font).filter(Boolean))];
  return {game:v.summary.game,visit:s.visit,card:v.card,packets:s.packets,shots:s.shots,saved:s.saved,
    feeds:s.feeds,sample:s.sample,checks:s.checks,byEye,clipped,contact,subjects:s.subjects,
    fonts,appearance:hash(proof),feedSeal:hash(v.cams),state:hash(v.final),sweep:hash(rows)};
}
export async function audit(base,trial,mode){
  const a=await inspect(base),b=await inspect(trial);
  const old=tally(a),now=tally(b);
  console.log('Before',mode,JSON.stringify(old));
  console.log('After',mode,JSON.stringify(now));
  eq([a.v.mode,b.v.mode],[mode,mode]);
  const paired=compare(a,b);
  for(const k of ['card','packets','shots','saved','feeds','sample','checks','subjects','fonts','appearance','feedSeal','state'])
    eq(old[k],now[k],k);
  if(mode==='release'){
    for(const eye of old.byEye)eq([eye.any,eye.hits.tiles,eye.first,eye.last],[110,110,22458,22567]);
    eq(a.rows.length,272);eq(b.rows.length,272);
    // The first timer contact differs by one moving draw between the
    // two reference renderers. Keep both measurements, not a tolerance.
    const timer=old.card.includes('SwiftShader')?[110,22458,22567]:[109,22459,22567];
    if(!old.card.includes('SwiftShader'))assert(/NVIDIA.*T4/.test(old.card));
    for(const eye of [0,1]){
      eq(old.contact[eye+' tiles action'],[110,22458,22567]);
      eq(old.contact[eye+' tiles seconds'],timer);
    }
  }
  if(mode==='full')eq([paired.changed,paired.same,now.checks],[0,13,0]);
  console.log('Match',mode,JSON.stringify(paired));
  return {mode,old,now,paired};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,...modes]=process.argv.slice(2);assert(modes.length&&new Set(modes).size===modes.length);
  const out=[];
  for(const mode of modes){
    assert(['release','full','key','left','right'].includes(mode));
    const dir=side=>root.endsWith('-')?root+side+'-'+mode:join(root,side+'-'+mode);
    out.push(await audit(dir('base'),dir('trial'),mode));
  }
  console.log('Verdict',JSON.stringify({modes,clear:out.every(x=>x.paired.clear),digest:hash(out)}));
}
