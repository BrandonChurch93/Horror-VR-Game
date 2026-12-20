// R471. From the repo root: node tools/lib/grip-relay.mjs
//     old|current|old-light|current-light out/work/NAME.json.gz
// The old driver has its own argv, module state, Vite server and exit().
// Run each visit in its own Node process, directly from memory. Do not
// edit the historical driver, a checkout or a gameplay module.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,dirname} from 'node:path';
import {spawnSync,execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import {sha,digest} from './locker-night.mjs';

const [mode,out,...more]=process.argv.slice(2),eq=assert.deepEqual;
assert(!more.length&&/^(old|current)(-light)?$/.test(mode));
assert(/^out\/work\/[a-z0-9-]+\.json\.gz$/.test(out));
const named=out.split('/').at(-1).split('.')[0];
fs.mkdirSync(dirname(out),{recursive:true});
eq(fs.realpathSync(dirname(out)),resolve('out/work'));assert(!fs.existsSync(out));
const current=mode.startsWith('current'),extra=mode.endsWith('-light');
const read=p=>fs.readFileSync(p,'utf8');
const original=read('tools/xredge.mjs'),game=read('src/game/game.js'),xr=read('src/xr/index.js');
eq(sha(original),'676609f466e25e0d4293255205785c09a34d36eabf1ac2ea9ffb8cf993dccdca');
// Stop for review if the two extracted interfaces are moved or changed.
eq(sha(game),'21556dcbcd17546633033c56d407ae76a7a3904954caadd86cae5449e37224e3');
eq(sha(xr),'8444c7dc0793aae21f6a206a5bae58e5726500d270b2a59bab16e5837e9fe0cd');
const head=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const between=(text,first,last)=>{
  const a=text.indexOf(first),b=text.indexOf(last,a+1);
  assert(a>=0&&a===text.lastIndexOf(first)&&b>a,first);
  return text.slice(a,b);
};
let code=original;
function change(a,b){
  assert(code.includes(a)&&code.indexOf(a)===code.lastIndexOf(a),a.slice(0,40));
  code=code.replace(a,()=>b);
}
const controls=between(game,'  let shownOffer = -1;', '  const creatures = buildCreatures(');
const headset=between(xr,'  const source = makeSource({','  // The headset\'s own drawing numbers:');
// The keyboard is the game's own. No DOM or pointer lock: give each
// instance an isolated event target. There are no physical keys here.
let before="import {gzipSync} from 'node:zlib';\nprocess.chdir('..');\n";
if(current){
  before+="import {makeKeyboardMouse} from '../src/game/input.js';\n"+
    "globalThis.document={pointerLockElement:null};\n";
  change('const vr = makeSource({ body: r, input, hands, fix, way });',`
    const live=game.live;
    const vr=((body,gb)=>{
      const n={started:0},cutNow=()=>{}; // no display on this bench
      ${headset}
      return source;
    })(r,body);`);
  change(between(original,"    // the game's own change of source (src/game/game.js, setSource):",
    '    let session = game.session'),`
    const events=new EventTarget(),canvas=new EventTarget();
    globalThis.addEventListener=events.addEventListener.bind(events);
    const brain=null,settings=null,tuning=null,screens={source(){}};
    let phase='title',keysNext={};
    ${controls}
    // Retain exactly the historical fixture's special pickup/drop
    // requests. They are NOT mouse events. Do not allow light overrides.
    const readKeys=keys.read.bind(keys);
    keys.read=(b,s)=>{
      if(Object.keys(keysNext).some(k=>k!=='grab'&&k!=='throw'))throw Error('unexpected override');
      return {...readKeys(b,s),...keysNext};
    };
    const wrap=source;
    setSource(vr);phase='night';
    `);
  // Session entry sets the current wish before the first tracked pose.
  // For an in-night change setSource will then start the receiver.
  change('vr.reset?.(); setSource(vr);','vr.reset?.(); input.wish.flashlight=!!b.torch; setSource(vr);');
  change('vr.reset?.(); setSource(keys);','vr.reset?.(); setSource(null);');
}
if(extra){
  // Separate light probes use the SAME open(), step scheduling, hands,
  // placement and source switch. No observation hooks in either full run.
  before+="import {observe,probes} from './lib/grip-relay-cases.mjs';\n";
  change('let session = game.session = openSession(',`
    const watch=observe(vr,keys,wrap,pads,hand,()=>filler,${current?'events':'null'});
    let session = game.session = openSession(`);
  change('return { leave, enter, flat, night, go, picture,','return { watch, leave, enter, flat, night, go, picture,');
  change(between(original,'  // === A THING ', '} finally { await server.close(); }'),
    `  report.cases=probes({open,by,body,things,rules,XR,HANDS,BODY_PER_RULE,current:${current}});\n`);
}
// Keep even the first write compressed. The historical module otherwise
// emits over 20 MB and does not support exclusive compressed destinations.
const end=code.indexOf('fs.mkdirSync(path.dirname(out),');
assert(end>code.indexOf('} finally { await server.close(); }'));
code=code.slice(0,end)+`
  const result=gzipSync(JSON.stringify(report)+'\\n',{level:9});
  fs.writeFileSync(${JSON.stringify(out)},result,{flag:'wx'});
  if(failed)process.exitCode=1;
`;
// stdin resolves the original relative imports from tools/. Once the
// imports have loaded the driver expects to read files from project root.
const run=spawnSync(process.execPath,['--input-type=module','-', '--name='+named],
  {cwd:resolve('tools'),input:before+code,encoding:'utf8',maxBuffer:4e6});
if(run.error)throw run.error;
if(run.stderr)process.stderr.write(run.stderr);
if(run.status!==0)process.stderr.write(run.stdout.slice(-3000));
eq([run.status,run.signal],[0,null]);
const buf=fs.readFileSync(out),raw=gunzipSync(buf,{maxOutputLength:30e6}),r=JSON.parse(raw);
eq([r.base,r.xr,r.dirty,r.replaced,r.paired],[head,head,false,[],true]);
console.log(mode,head,'driver',sha(original),'dispatch',sha(controls),'receiver',sha(headset));
console.log(out,buf.length,'compressed',sha(buf),'decoded',raw.length,sha(raw));
if(extra)console.log('light probes',r.cases.hide.length,r.cases.carry.length,digest(r.cases));
else{
  const n=r.lines.filter(x=>x.ok===true).length;
  eq([n,r.lines.length-n,r.runs.length],[81,19,2274]);
  console.log('asked',n,'notes',r.lines.length-n,'runs',r.runs.length,digest(r.runs));
}
