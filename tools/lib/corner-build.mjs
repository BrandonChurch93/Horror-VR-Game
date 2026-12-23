// R638. Run the controller and layer program exactly as sealed for R637.
// Only the two-file game under test can differ. No changes to any earlier tool.
// node tools/lib/corner-build.mjs package ROOT SHA [compare OLD_ROOT]
// node tools/lib/corner-build.mjs record ROOT PACKAGE search|patrol OUT
// node tools/lib/corner-build.mjs desktop ROOT PACKAGE knock OUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {compileVR,compare} from './vr-delivery.mjs';
import {compile as before,trial as stock} from './shield-build.mjs';
import {plan} from './box-live.mjs';
import {per} from './listener-walk.mjs';
import {recordPinned,readPinned} from './between-live.mjs';
import {recordDesk} from './shield-desktop.mjs';
import {receipt} from './service-build.mjs';
import {game,delivery} from './corner-id.mjs';
const eq=assert.deepStrictEqual;
export async function compile(root,id){
  if(id===stock.game)return before(root,id);
  eq(id,game);return compileVR(root,id,delivery);
}
export function readCorner(dir,mode,pin){
  const p=plan(mode),r=readPinned(dir,p,pin),v=r.v;
  eq(v.summary,pin);eq([v.device,v.before.phase,v.first.seed,v.first.player.room],['Meta Quest 3','title',1,'office']);
  const input=v.log.filter(l=>l.i!==null);
  eq(input.map(l=>l.controls),p.rows);
  eq(input.map(l=>l.k),p.timeline.map(q=>q.k));eq(v.interruption?.result?.caughtBy??null,p.who);
  eq(v.final.phase,p.who?'title':'night');
  eq(v.shots.filter(s=>s.label.startsWith('step-')).map(s=>s.step),p.marks);
  eq(v.beats.length,Math.ceil(p.timeline.at(-1).k/per));
  for(const l of v.log){
    assert(!l.draws.error&&l.views===2);
    if(l.i!==null)eq(l.draws.omit,p.payload.omit.includes(l.i));
    if(l.draws.omit)eq(l.draws.canvas,0);
  }
  console.log('Visit',mode,r.visit,r.observations,input.length,v.beats.length,v.shots.length,v.final.phase);
  return r;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,id,key,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='package'){
    const b=await compile(root,id);
    if(key==='compare'){
      const a=await compile(dir,stock.game);
      console.log('Unchanged 132 files',compare(a,b));
      console.log('Trial receipt',JSON.stringify(receipt(b)));
    }else assert(!key);
    console.log('Pinned package',JSON.stringify(b.summary));
  }else{
    const pin=JSON.parse(read(id));eq(pin.game,game);
    const b=await compile(root,pin.game);eq(b.summary,pin);
    if(op==='record'){
      await recordPinned(dir,plan(key),b,pin);
      readCorner(dir,key,pin);
    }else {eq(op,'desktop');await recordDesk(dir,key,b);}
  }
}
