// R688. Alter only detached copies of observations. Each unmodified
// observation must first pass the very check that rejects the change.
// node tools/lib/crossing-guards.mjs [recording]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {current} from './sill-build.mjs';
import {engine} from './dock-throw-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {schedule} from './crossing-live.mjs';
import {pair,isolate} from './crossing-route.mjs';
import {play,chase} from './crossing-play.mjs';
import {tablet,sensor} from './crossing-check.mjs';
import {keypad} from './crossing-panel.mjs';
import {open} from './crossing-run.mjs';
import {inspect} from './crossing-eyes.mjs';

export async function challenge({result}){
  const rejected=[],{api}=await engine();
  const early=schedule('dash'),late=schedule('clear'),repeat=schedule('again');
  const ref=await play(api,late),isolated=isolate();
  const at=(v,k)=>v.log.find(r=>r.game.steps===k);
  const beat=(v,t)=>v.beats.find(b=>b.witness.t===t);
  const shot=(v,k)=>v.shots.find(s=>s.step===k);
  function test(label,source,check,change){
    const before=hash(source);
    check(source);
    const copy=structuredClone(source);
    change(copy);
    assert.notEqual(hash(copy),before,label);
    assert.throws(()=>check(copy),{code:'ERR_ASSERTION'},label);
    assert.equal(hash(source),before,label);
    rejected.push(label);
  }
  const {dash,clear,again,quiet}=result;
  test('different stick speed',early,x=>pair(x,late,isolated.first),x=>{
    x.rows[x.timeline.find(t=>t.k===5809).i].left.axes[2]+=.05;
  });
  test('extra tablet toggle',repeat,x=>pair(x,late,isolated.second),x=>{
    x.rows[x.timeline.find(t=>t.k===6741).i].left.buttons[4]=0;
  });
  test('camera update skipped',again.v,v=>tablet(v,repeat),v=>{v.cameras.pop();});
  test('wrong room on tablet',dash.v,v=>tablet(v,early),v=>{at(v,5536).tabletWords.lines[1]='Broken: Motion sensor (Lobby)';});
  test('stale open fault',again.v,v=>tablet(v,repeat),v=>{shot(v,6800).draw.strip[1]='Broken: Motion sensor (Armour hall)';});
  test('hunt omitted',quiet.v,v=>chase(v.beats,'quiet'),v=>{beat(v,91.5).events=[];});
  test('moonlight sight lost',clear.v,v=>chase(v.beats,'clear'),v=>{beat(v,95.5).witness.sees=false;});
  test('missed second sight',again.v,v=>chase(v.beats,'again'),v=>{beat(v,112.5).witness.lit=false;});
  test('extra repair credit',clear.v,sensor,v=>{beat(v,107).input.fix=0;});
  test('sentry box open',clear.v,sensor,v=>{beat(v,121).sensor.box=1;});
  const press=v=>keypad(v,late,ref);
  test('credit on shallow reach',clear.v,press,v=>{at(v,6422).keys.pressed=0;});
  test('finger displaced',clear.v,press,v=>{at(v,6691).grasp.tip[0]+=.001;});
  test('wrong cap moves',clear.v,press,v=>{at(v,6526).keys.parts[0].value-=.001;});
  test('red after repair',clear.v,press,v=>{at(v,6706).tell.colour='#ff2a1a';});
  test('missing right eye',clear.v,v=>observe(v,late,current),v=>{at(v,6451).views=1;});
  test('early blackout',again.v,v=>observe(v,repeat,current),v=>{v.log.at(-2).caught.black=true;});
  const cap=clear.observations.find(o=>o.s.step===6691);
  const read=s=>inspect(late,{...cap,s});
  test('wrong lens',cap.s,read,s=>{s.draw.eyes[1].vp[0]=0;});
  test('wrong key origin',cap.s,read,s=>{s.faces[3][12]+=.001;});
  for(const [v,p,k,mode,e] of [[again,repeat,6800,'clearPursuer',0],[clear,late,6691,'noKeys',1]]){
    const o=v.observations.find(q=>q.s.step===k);
    inspect(p,o);
    const layer=o.b[mode],copy=Buffer.from(layer),before=sha(layer);
    copy[3*o.r.views*p.eye*320+3*(e*p.eye+320)]^=1;
    assert.notEqual(sha(copy),before);
    assert.throws(()=>inspect(p,{...o,b:{...o.b,[mode]:copy}}),{code:'ERR_ASSERTION'});
    assert.equal(sha(layer),before);
    rejected.push('one changed '+mode+' pixel in eye '+e);
  }
  assert.equal(new Set(rejected).size,rejected.length);
  return rejected;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,...rest]=process.argv.slice(2);assert.deepEqual(rest,[]);
  const denied=await challenge(await open(dir));
  for(const s of denied)console.log('Rejected',s);
  console.log('Refused',denied.length,'corruptions',hash(denied));
}
