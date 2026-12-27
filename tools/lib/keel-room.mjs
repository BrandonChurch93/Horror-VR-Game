// R775. One version per process. Load the real game and installXR via
// the R774 fixture. Only the candidate process intercepts any game code.
// node tools/lib/keel-room.mjs installed|supported left|right escape ...
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {register} from 'node:module';
import {hash,sha,per} from './listener-walk.mjs';
import {take} from './matins-input.mjs';
import {check} from './matins-check.mjs';
import {links,lock} from './redial-metal.mjs';
import {checkSAT,doorway} from './shackle-contact.mjs';
import {source,clean,file,once,stock,revision} from './keel-drop.mjs';
import {contacts} from './keel-contact.mjs';
const eq=assert.deepStrictEqual;
let launched=false;
export async function open(which){
  assert(['installed','supported'].includes(which)&&!launched);launched=true;
  const trial=which==='supported';
  clean();checkSAT();
  const url=new URL('./matins-room.mjs?keel',import.meta.url);
  const target=new URL('../../'+file,import.meta.url).href;
  // Add the observer BEFORE serial gating so the next title and the
  // first night-2 frame are checked even if no body step has elapsed.
  let code=read(url,'utf8');
  code=once(code,'inspect=()=>{},capture){','inspect=()=>{},capture,probe){');
  code=once(code,'      if(serial!==1)return;',
    '      probe({scene,game,cameras,serial,phase,elapsed,row,torch,state:s});\n      if(serial!==1)return;');
  if(trial){
    code="import {readTrial} from './keel-contact.mjs';\n"+code;
    code=once(code,'doors.push(metal(scene,elapsed,win))','doors.push(readTrial(scene,elapsed,win))');
    code=once(code,'    metal(scene,0,false);','    readTrial(scene,0,false);');
  }
  const loader='let s;export function initialize(x){s=x}export function load(u,c,n){return s.has(u)?{format:"module",shortCircuit:true,source:s.get(u)}:n(u,c)}';
  const data=new Map([[url.href,code]]);
  if(trial)data.set(target,source());
  register('data:text/javascript,'+encodeURIComponent(loader),{data});
  const {lab,play}=await import(url.href),f=await lab();
  const a=await doorway(),b=await doorway('desktop');eq(a.seal,b.seal);
  eq(a.seal,'979e2ebdabe0156edfef52473009ac74328d17a7ca257080368f09679a6355b9');
  return {play,f,trial,doors:a.doors,seal:a.seal,which,js:trial?revision:stock};
}
// Include the two eyes and EVERY other instance in the same draw on
// every submitted frame. No visual differences outside the ten matrix
// slots are expected. Include colours and glow even on those ten.
function watch(){
  const eyes=createHash('sha256'),other=createHash('sha256'),cards=createHash('sha256');
  let count=0;
  function frame({game,cameras,serial,phase,elapsed,row,torch,state:s}){
    count++;
    eq(cameras.length,2);
    for(const c of cameras){
      eyes.update(new Float64Array(c.matrixWorld.elements));
      eyes.update(new Float64Array(c.projectionMatrix.elements));
    }
    eyes.update(JSON.stringify([serial,phase,elapsed,row.head,torch,s.veil.dark]));
    cards.update(JSON.stringify([s.words.screenLines,s.words.prompt,s.hide.on,s.tablet.shown]));
    const {all,makers}=game.things.boxes;
    for(const mesh of [all,makers]){
      const mat=mesh.instanceMatrix.array;
      if(mesh===all){
        assert(mesh.count>lock);other.update(mat.subarray(0,links[0]*16));
        other.update(mat.subarray((lock+1)*16));
      }else other.update(mat);
      other.update(mesh.instanceColor.array);other.update(mesh.geometry.getAttribute('glow').array);
    }
  }
  const done=()=>({count,eyes:eyes.digest('hex'),other:other.digest('hex'),cards:cards.digest('hex')});
  return {frame,done};
}
export const routes=['escape','dark','late','back'];
export async function playOne(lab,hand,key,look,see){
  const {trial,play,f,doors}=lab;
  assert(routes.includes(key));const p=take(hand,key);
  const win=key==='escape',caught=['late','back'].includes(key);
  const j=contacts(trial,doors,win,caught,see),w=watch();
  const r=await play(f,p,look,undefined,c=>{w.frame(c);j.sample(c);});
  if(!trial)check(r,p); // original negative control, including the buried lock
  const detail=j.finish(),draw=w.done();clean();
  const {doors:motion,...other}=r;
  eq([draw.count,r.report.win,r.report.jobsFixed,r.finish,r.stop,r.starts.at(-1)[0]],
    [r.frames,win,key==='dark'?2:3,caught?'caught':'dawn',caught?41956:43186,20]);
  if(!caught){
    eq(motion[180].at(-1),win?(trial?.045:-.03025):.85);
    eq(r.calls.at(-1).slice(1),['H22','in']);
    eq(r.pages.length,121);eq(r.pages.at(-1)[3],win?3:-1);
  }else eq([motion.length,r.ages.length,r.report.caughtBy],[0,180,'listener']);
  const {phases,reset,floor,timing}=detail;
  const fixed={hand,key,seal:lab.seal,steps:r.stop,rules:Math.ceil(r.stop/per),...draw,phases,reset,floor,timing,
    report:r.report.line,pad:r.pad,tail:r.tail,body:r.body,beats:r.rules,events:hash(r.events),
    camera:hash([r.requests,r.pages]),grip:hash([r.grip,r.calls,r.hidden]),next:r.next,summary:hash(other)};
  return {which:lab.which,js:lab.js,fixed,detail,heights:hash(motion),full:hash(r)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which,hand,...keys]=process.argv.slice(2),lab=await open(which);
  for(const key of keys.length?keys:routes){
    const r=await playOne(lab,hand,key);
    console.log('Night',which,hand,key,r.fixed.report,r.fixed.count,hash(r.fixed),hash(r));
    console.log('Contact',JSON.stringify(r.detail));
  }
}
