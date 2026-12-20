// R478. Refusal tests on disposable copies, never in the browser or
// on a stored recording. Run AFTER verifying the two reports separately.
// node tools/lib/last-beam-challenge.mjs GAME FOLDER PAIR GLANCE
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sha,digest} from './locker-night.mjs';
import {model,schedules,sameWalk} from './last-beam-plan.mjs';
import {load,controls,pageCheck,paired,finish,sequence} from './last-beam-read.mjs';
import {project} from './last-beam-view.mjs';
import {turnChecks,patch} from './last-beam-review.mjs';

const eq=assert.deepEqual,[game,folder,report,glance,...extra]=process.argv.slice(2);
eq(extra,[]);assert(glance);
const m=await model(game),base=readFileSync(report),p=JSON.parse(base),q=JSON.parse(readFileSync(glance));
eq(sha(base),q.pair);eq(p.pin,m.pin);
const [a,b,c]=[34245,34260,'glance'].map(id=>load(folder,id)),late=p.views[1];
eq([a,b,c].map(x=>[x.page,x.views]),[...p.views,q.turned].map(x=>[x.page,x.views]));
const frame=(x,name)=>x.v.frames.find(f=>f.name===name);
const mapped=(v,name)=>v.projections.find(f=>f.name===name);
const route=schedules()[1];
const witness=load(folder,34260).r;
// Use an independent, unmodified copy of this recording for injection
// tests only. The real audit uses the isolated model with Chromium trig.
const control={commands:route.commands.filter(([k])=>k<witness.traces.length),
  summary:{body:witness.traces.length,result:witness.final.result,t:witness.final.result.endT,inputs:late.walked.inputs},
  traces:witness.traces,raw:witness.inputs,beats:witness.beats,senses:witness.senses,story:witness.story,
  final:witness.final,steps:late.walked.path};
const keys=()=>controls(b,control),files=()=>pageCheck(m,b,route);
const ended=()=>finish(a,m.data),lost=()=>finish(b,m.data);
const match=()=>paired(a,b,p.views),walk=()=>sameWalk(a.r.traces,b.r.traces);
const turn=()=>turnChecks(b,c,late,q.turned);
const camera=()=>project(frame(b,'last'),b.r,m.data.rules.hand);
const packet=c.v.photos.find(x=>x.name==='aisle');
const colour=()=>patch(packet,mapped(q.turned,'aisle'));
function clean(){
  eq(keys(),late.walked);eq(files(),late.replies);
  eq(ended(),p.views[0].ending);eq(lost(),late.ending);
  eq(match(),p.proof);eq(walk(),p.proof.path);eq(camera(),mapped(late,'last'));
  eq(sequence(b.r),late.order);eq(turn(),{variation:q.variation,pass:q.pass});
  eq(colour().hash,q.patches.find(x=>x.name==='aisle').region.hash);
}
clean();
const refused=[];
function fail(label,obj,key,change,read){
  assert(Object.hasOwn(obj,key),label);
  const before=obj[key];assert.notDeepEqual(before,change,label);
  try{
    obj[key]=change;
    assert.throws(read,{code:'ERR_ASSERTION'},label);
    refused.push(label);
  }finally{obj[key]=before;}
}
fail('untrusted start',b.r.keys[0],2,false,keys);
fail('pointer not locked',b.v.start,6,false,files);
fail('unlocked movement',b.r.keys.at(-1),4,false,keys);
fail('simulated controller',b.r.ticks[100],5,'script',keys);
fail('active brain',b.r.ticks[10],4,true,keys);
fail('extra F press',b.r.keys,5,b.r.keys[2],keys);
fail('off step moved',b.r.keys.find(x=>x[0]===34260),0,34245,keys);
fail('early image',frame(b,'switch'), 'body',34245,keys);
fail('skipped draw',b.r.draws[40],0,1234,keys);
fail('changed beam input',b.r.inputs[571*4],'flash',false,keys);
fail('sight on wrong side of release',b.r.senses[571*4],'seen',false,keys);
fail('different code',b.v.identity,'js','changed',files);
fail('lost WebGL',b.r,'losses',1,files);
fail('bad asset',b.v.requests[10],'hash','changed',files);
fail('one changed position',b.r.traces[320],1,b.r.traces[320][1]+1e-9,walk);
fail('one changed look',b.r.traces.at(-1),4,b.r.traces.at(-1)[4]+.01,walk);
fail('one early dark step',b.r.traces[34245],7,false,walk);
fail('projected from another eye',frame(b,'last').view.eye,0,25,camera);
fail('changed lens',frame(b,'last').view.projection,0,2,camera);
fail('missing mesh matrix',frame(b,'last').view.matrices,'length',13,camera);
fail('lost warning',late.order.warnings.at(-1),0,571,match);
fail('an actor in the aisle view',mapped(late,'aisle'),'calls',1,match);
fail('bulb claimed on screen',mapped(late,'impact').bulb,'inside',1,match);
fail('catch head missing',mapped(late,'turn').head,'calls',0,match);
fail('not inside the tent',frame(a,'tent').player,'hidden',null,match);
fail('wrong repair count',a.r.history[0],'jobsFixed',2,ended);
fail('padlock still up',frame(a,'down').links.m,157,.85,ended);
for(let i=0;i<9;i++)fail('stationary link '+(i+1),frame(a,'down').links.m,16*i+13,1.15,ended);
fail('chain on loss changed',frame(b,'impact').links.at,1,.05,lost);
fail('blackout missing',frame(b,'black').screen,'black',0,lost);
fail('wrong title',frame(b,'report').screen,'last',a.r.history[0].line,lost);
fail('keys armed early',b.v.frames.at(-2).screen.starts,'key',true,lost);
fail('glance changed pace',c.r.beats.at(-2).pose,6,'run',turn);
fail('glance lit the room',frame(c,'aisle'),'torch',true,turn);
fail('glance cut the corner',c.r.traces.at(-2),1,c.r.traces.at(-2)[1]+.1,turn);
fail('glance lost the bulb patch',packet.bulb,'data','',colour);
fail('glance moved the sample',packet.bulb,'x',packet.bulb.x+1,colour);
clean();m.pkg.site.clean();
eq(new Set(refused).size,refused.length);
console.log('Refused each changed record, same three positives before and after');
console.log(refused.join('; '));
console.log('Refusals',refused.length,digest(refused));
