// Both packages already contain R472. The old torch-audit deliberately
// requires the original *failure*. Do not turn it into an acceptance test.
// node tools/lib/held-release.mjs NIGHT203 VR261 RUN_NUMBER write|read REPORT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {inspectBuild,listenerReset,heldReturn} from './comfort-release.mjs';
import {observe,rejectionTests} from './torch-check.mjs';
import {checkTitle} from './relay-title.mjs';
import {checkHide} from './relay-hide.mjs';
import {checkFallback} from './held-fallback.mjs';
import {replies} from './mist-check.mjs';
import {sha,digest} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';

const [old,trial,run,mode,dest,...rest]=process.argv.slice(2),eq=assert.deepEqual;
local(old,trial,dest);assert(!rest.length&&/^\d+$/.test(run));
const games=[listenerReset,heldReturn],packages=[inspectBuild(old),inspectBuild(trial)];
const iwer=sha(read('node_modules/iwer/build/iwer.min.js'));
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const companions=packages.map((pkg,i)=>{
  eq(pkg.summary.game,games[i].game);
  return pkg.list.filter(([f])=>!['index.html',games[i].asset].includes(f));
});
eq(companions[0],companions[1]);eq(companions[0].length,128);
const visits={},guards=[],totals={sessions:0,displays:0,requests:0,rules:0,flashlightPairs:0,fallbackPairs:0};
let version,card;
function same(a,b,name){
  // No sorting, filtering or time alignment of frames. Request order
  // alone may vary. Each distinct entry was verified against its package.
  const trace=({release,served,requests,files,...rest})=>rest;
  eq(trace(a),trace(b),name+' different display, rule or input');
  const shared=q=>q.requests.filter(r=>!['index.html',q.release.asset].includes(r.key))
    .map(r=>[r.key,r.hash,r.n,r.type]).sort(([x],[y])=>x.localeCompare(y));
  eq(shared(a),shared(b),name+' different requests');
}
function checkEnv(a){
  card??=a.card;version??=a.version;
  eq([a.version,a.card,a.iwer??a.device],[version,card,iwer]);
  assert(card.includes('SwiftShader')&&a.requests.length>0);
  totals.sessions++;totals.requests+=a.requests.length;
}
function negative(a,key,check,edits){
  for(const [label,edit] of Object.entries(edits)){
    const x=structuredClone(a),frames=x.frames??x.rows;
    edit(Object.fromEntries(frames.map(f=>[f.tag,f])),x);
    assert.throws(()=>check(x),assert.AssertionError,key+' '+label);
    guards.push([key,label]);
  }
}
for(const hand of ['right','left']){
  const lights=[];
  for(const [i,release] of games.entries()){
    const tag=(i?'261':'203')+'-'+hand,dir='out/work/torch'+run+'-'+tag;
    const v=await observe(dir,hand,false,packages[i],release);
    const {a,meta}=v;lights.push(v);visits['torch-'+tag]=meta;checkEnv(a);
    const bad=rejectionTests(a,hand,false);eq(new Set(bad).size,14);
    guards.push(...bad.map(k=>['torch-'+tag,k]));
    totals.displays+=meta.draws;totals.rules+=meta.rules;totals.flashlightPairs+=Object.keys(meta.images).length;
    eq(meta.changes.map(t=>t[1]),[61,107,213,228,257]);
    console.log('TORCH',tag,meta.session,meta.draws,meta.rules,meta.requests,JSON.stringify(meta.changes));
  }
  const [a,b]=lights;same(a.a,b.a,hand+' torch');eq(a.meta.images,b.meta.images);
  for(const {raw} of Object.values(a.meta.images))assert(a.cache.get(raw).equals(b.cache.get(raw)));
}
for(const id of ['203','261']){
  const [a,b]=['right','left'].map(h=>visits['torch-'+id+'-'+h]);
  eq([a.changes,a.events,a.clock],[b.changes,b.events,b.clock]);
}
for(const name of ['title','carry','cover','hide'])for(const hand of name==='hide'?['']:['right','left']){
  const both=[];
  for(const [i,release] of games.entries()){
    const pkg=packages[i],tag=(i?'261':'203')+(hand?'-'+hand:''),key=name+'-'+tag;
    const path='out/work/'+name+run+'-'+tag+'.json.gz',bytes=read(path);
    const a=JSON.parse(gunzipSync(bytes,{maxOutputLength:2e6}));both.push(a);
    replies(a.requests,{release,m:{pkg}});checkEnv(a);
    const check=x=>name==='title'?checkTitle(x,release,hand):name==='hide'?checkHide(x,release,'enter'):
      checkFallback(x,release,hand,name==='cover',pkg);
    const result=check(a),rows=a.frames??a.rows;
    const rules=(a.steps??a.history?.steps??[]).length;
    totals.displays+=rows.length;totals.rules+=rules;totals.fallbackPairs+=result.photos?.length??0;
    visits[key]={path,session:sha(bytes),requests:a.requests.length,samples:rows.length,rules,result};
    console.log('CHECK',key,sha(bytes),a.requests.length,rows.length,rules,digest(result));
    const edits=name==='title'?{
      'trigger did not start':f=>f.start.screen='title','hold switched off':f=>f.held.beam=false,
      'release not observed':f=>f.up.down=1,'lost new pull':f=>f.pull.guard=true
    }:name==='carry'?{
      'extra pickup':f=>f.back.intent.grab=true,'phantom grip':f=>f.gone.buttons=[0,0],
      'missed fresh pickup':f=>f.fresh.game.holding=-1,'lost object':f=>f.missing.game.holding=-1,
      'release without pose':f=>f.blind.intent.throw=true,'nonzero drop':f=>f.drop.intent.throw.speed=1
    }:name==='cover'?{
      'lost trigger':f=>f.back.buttons=[0,0],'unexpected pull':f=>f.waiting.intent.use=true,
      'pose not masked':f=>f.fresh.masked=0,'missed use':f=>f.fresh.intent.use=false,
      'duplicate exit':f=>f.held.intent.use=true,'still hidden':f=>f.clear.game.phase='hidden'
    }:{
      'early blackout':f=>f.joined.beam=false,'failed blackout':f=>f.read.torch=true,
      'unchanged rules':f=>f.rule.rules=true
    };
    negative(a,key,check,edits);
  }
  same(...both,name+' '+hand);
}
for(const p of packages)p.site.clean();
eq([totals.sessions,totals.flashlightPairs,totals.fallbackPairs,guards.length],[18,16,28,126]);
console.log('EQUAL AT IDENTICAL INPUTS',JSON.stringify(totals),guards.length,'negative controls');
receipt(mode,dest,{games,companions:digest(companions[0]),iwer,version,card,totals,guards,visits},'R473 RELEASE');
