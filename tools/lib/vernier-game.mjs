// R790. Keep the installed modules and the old failing replay callable.
// Only the query-suffixed entry point sees the alternate pair of modules.
// node tools/lib/vernier-game.mjs [brush|wide|quiet|dash]
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {room,visit} from './baffle-room.mjs';
import {control} from './baffle-check.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
export const keys=['brush','wide','quiet','dash'],hands=['left','right'];
const W=XR.way;
eq([hz,per,W.grip,W.hold,W.pull,W.back,W.inside.push],[60,15,.14,.3,.2,.4,.15]);
const pins={
  index:'47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569',
  input:'40f1c0ab34ad876985d0e95f8b8734e82c26d81ab083eb03a550d7838039c0c3',
  way:'417b16a44536211a57c03baea7fced065932ba934da1793d31a2bab8506db349'
};
function change(src,old,next){
  eq(src.split(old).length,2,old);return src.replace(old,()=>next);
}
// The browser package uses the same two source strings. Only the
// import of the helper needs a relative, portable module specifier.
export function variant(stop=new URL('./vernier-stop.mjs',import.meta.url).href){
  const urls={},source={};
  for(const [name,h] of Object.entries(pins)){
    const url=new URL('../../src/xr/'+name+'.js?vernier',import.meta.url);
    const s=read(url,'utf8');eq(sha(s),h);
    urls[name]=url.href;source[name]=s;
  }
  for(const name of ['input','way']){
    const file='./'+name+'.js';
    source.index=change(source.index,"from '"+file+"'","from '"+file+"?vernier'");
  }
  // L is the current acting hand, NOT a particular physical side.
  source.input=change(source.input,'lost: !!f.gap }) : null;',
    'lost: !!f.gap, tracking: !full && L ? {pose: L, rig: s} : null }) : null;');
  const acquire='if (!c.held) { if (closed && near';
  const check='    c.d = d;\n    return d >= c.need - 1e-9 ? pulse() : false;';
  let s=change(source.way,acquire,'const taking = !c.held;\n    '+acquire);
  // Both reach tests, the interrupted-grip logic, off-axis hold
  // check and all non-stall actions precede or bypass this change.
  s=change(s,check,[
    "    if (c.code === 'H23' && c.mode === 'in') {",
    '      if (taking) c.reference = begin(c, hand, flags, along);',
    '      if (continueStroke(c, flags, along)) { c.d = c.need; return pulse(); }',
    '    }',check
  ].join('\n'));
  source.way='import {begin,continueStroke} from '+JSON.stringify(stop)+';\n'+s;
  return {urls,source};
}
async function alternate(){
  const {urls,source}=variant();
  const data=Object.fromEntries(Object.keys(pins).map(k=>[urls[k],source[k]]));
  const loader='let m;export function initialize(x){m=x}export function load(u,c,next){'+
    'return Object.hasOwn(m,u)?{format:"module",shortCircuit:true,source:m[u]}:next(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),{data});
  return (await import(urls.index)).installXR;
}

export async function fixtures(){
  const stock=await room(),installXR=await alternate();
  assert(installXR!==stock.lib.installXR);
  eq((await import('../../src/xr/index.js')).installXR,stock.lib.installXR);
  return {stock,trial:{...stock,lib:{...stock.lib,installXR}}};
}
const drop=(o,fields)=>Object.fromEntries(Object.entries(o).filter(([k])=>!fields.includes(k)));
const shadow=o=>drop(o,['travel','arm','control','inputs']);
const snapshot=({b,state:s,vr,k})=>[k,b.x,b.z,b.yaw,b.pace,b.holding,b.hand,s.way.cur,
  s.way.pulses,vr.source.last.use,s.way.panel?.turn,s.veil.dark,s.rig];

// Compare the whole run, not just the final event. baffle-check is
// deliberately unchanged: it must still reproduce the four misses.
export async function compare(f,key){
  assert(keys.includes(key));
  const tests=[],before=[],after=[];
  for(const hand of hands){
    const old={},now={};
    for(const travel of [199,200,201]){
      const prefix=[],again=[];
      const watch=a=>ctx=>{if(ctx.k<ctx.p.marks.pull)a.push(hash(snapshot(ctx)));};
      const a=old[travel]=await visit(f.stock,hand,key,watch(prefix),travel),stock=control(a);
      const b=now[travel]=await visit(f.trial,hand,key,watch(again),travel);
      eq(prefix,again);assert(prefix.length>0);
      const corrected=hand==='right'&&travel===200,used=travel>=200;
      if(!corrected){eq(a,b);eq(control(b),stock);}
      else{
        eq([a.calls,a.arm[2]], [[],[3298,199.9999595,true,false,0,199.9999595]]);
        for(const k of ['inputs','baseline','ear','control','expected','assets'])eq(b[k],a[k],k);
        eq(a.arm.slice(0,2),b.arm.slice(0,2));
        eq(b.arm[2],[3298,200,true,true,1,199.9999595]);
      }
      eq(a.arm.map(r=>r[5]),b.arm.map(r=>r[5]));
      eq(b.calls,used?[[3298,'H23','in']]:[]);
      eq(b.arm.map(r=>r[4]),[0,0,+used,+used]);
      eq(b.arm[1][3],false);eq(b.arm[3][2],false);
      const event=name=>b.events.find(e=>e[1]===name)?.[0]??null;
      eq(b.expected,{use:b.calls[0]?.[0]??null,enter:b.changes.length?b.changes[0][0]-1:null,
        hide:event('hide'),catch:event('caught'),last:b.stop-1});
      const summary={key,hand,travel,raw:a.arm[2][5],corrected,inputs:b.inputs,prefix:hash(prefix),
        stock:hash(a),trial:hash(b),old:a.expected.use!==null&&!!a.calls.length,
        pulse:b.calls[0]?.[0]??null,change:b.changes,events:b.events,steps:[a.stop,b.stop],
        path:hash(shadow(b)),rules:b.night,body:b.steps,views:b.views,finish:b.seal,end:b.end};
      tests.push(summary);before.push(a);after.push(b);
      console.log('Stroke',hash(summary),JSON.stringify(summary));
    }
    eq(shadow(now[200]),shadow(old[201]));
    eq(now[200].arm.map(v=>v.slice(0,5)),old[201].arm.map(v=>v.slice(0,5)));
    if(hand==='right')eq(old[200].night,old[199].night);
  }
  const steps=rows=>rows.reduce((s,r)=>s+r.stop,0);
  const answer={key,stock:hash(before),trial:hash(after),steps:[steps(before),steps(after)],
    runs:tests.length,changed:tests.filter(t=>t.stock!==t.trial).map(t=>[t.hand,t.travel]),
    catches:after.filter(a=>a.report).length,hides:after.filter(a=>a.events.some(e=>e[1]==='hide')).length,
    misses:after.filter(a=>!a.calls.length).length,results:hash(tests)};
  eq(answer.changed,[['right',200]]);
  console.log('Approach',hash(answer),JSON.stringify(answer));return answer;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,...more]=process.argv.slice(2);eq(more,[]);
  const f=await fixtures();
  for(const k of key?[key]:keys)await compare(f,k);
}
