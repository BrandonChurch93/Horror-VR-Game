// R495. Reject false matches before interpreting an apparent improvement.
// Changes are made only to disposable copies or the synthetic RGB fixture.
// node tools/lib/van-entry-test.mjs GAME CONTROL TRIAL [SIDE_35 SIDE_12]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {pair,motion,footprint} from './van-entry-pair.mjs';
import {contribution,occlusion,pair as lateral,compare,lastSound} from './van-side-pair.mjs';
import {boardLog} from './van-entry-field.mjs';
import {at,images} from './van-right-read.mjs';
import {network} from './van-entry-read.mjs';
import {packets} from './van-xr-read.mjs';
import {hash,rules} from './listener-walk.mjs';

const eq=assert.deepEqual;
const signature=q=>hash([q.record,q.observations,q.v,q.route,q.photos]);
const step=(v,k)=>v.shots.find(s=>s.label==='step-'+k);
const seal=(...args)=>args.map(signature);
// R441: the sidestep and sprint share this prefix. Count the transition
// once, not as four independent encounters. This is a recorded defect,
// not the behaviour a future release should be required to reproduce.
export function diversion(beats){
  const i=beats.findIndex((b,i)=>i>0&&b.witness.player&&!beats[i-1].witness.player);
  assert(i>1);
  const [p,x,y]=beats.slice(i-2,i+1);
  eq([p.witness.mode,x.witness.mode,y.witness.mode],['patrol','hunt','hunt']);
  eq([x.step,y.step,x.witness.t,y.witness.t,y.witness.heard],[3315,3330,55.25,55.5,55.5]);
  eq([x,y].map(b=>b.witness.sound.map(s=>[s.what,s.byPlayer])),[[['thrown',false]],[['run',true]]]);
  eq(x.sounds.filter(s=>s.what==='landed').map(s=>[s.thing,s.kind]),[['N3','shatter']]);
  const listen=b=>b.sounds.filter(s=>s.what==='music').flatMap(s=>s.near).filter(a=>a.who==='listener');
  const music=[x,y].map(b=>{
    const a=listen(b);
    eq(a.length,1);eq(a[0].far,+b.witness.dist.toFixed(2));assert(a[0].far<=a[0].within);
    return [a[0].far,a[0].within];
  });
  const hunted=[x,y].map(b=>b.sounds.filter(s=>s.what==='heartbeat').map(s=>s.hunted));
  eq(hunted,[[false],[true]]);
  eq(y.sounds.filter(s=>s.what==='breath').map(s=>s.how),['fast']);
  const start=y.events.filter(e=>e.type==='hunt'&&e.who==='listener');
  const warning=y.sounds.filter(s=>s.who==='listener'&&['sting','hunt starts'].includes(s.what));
  eq(start,[]);eq(warning,[]);
  eq(y.events.filter(e=>e.type==='aware'&&e.who==='listener').map(e=>e.sting),[false]);
  assert(y.witness.dist<rules.sting);
  return {at:[x.witness.t,y.witness.t],music,hunted,baseStingDistance:rules.sting,
    events:start.length,cues:warning.length,prefix:hash([p,x,y])};
}
function harness(){
  const refused=[],proved=[];
  const reject=(what,op)=>{
    assert.throws(op,{name:'AssertionError'},what);
    refused.push(what);
  };
  function cases(item,check,edits){
    for(const [text,edit] of edits){
      const copy=structuredClone(item);
      edit(copy);
      reject(text,()=>check(copy));
    }
  }
  return {refused,proved,reject,cases};
}
function colours({reject,proved}){
  // A channel swap has zero mean change. Equal changed-pixel counts in
  // the two arms are not proof that the same pixels or colours survived.
  const len=6*320*320;
  for(const e of [0,1]){
    const A=Buffer.alloc(len),B=Buffer.alloc(len),X=Buffer.alloc(len),j=320*3*e;
    A[j]=X[j+1]=42;
    A[j+3]=65;X[j+6]=65;
    A[j+9]=31;X[j+9]=1;
    A[j+12]=1;X[j+12]=31;
    const one=[A,B,Buffer.from(A)],two=[X,B,Buffer.from(X)];
    const x=contribution(one,two,e,[[0,4]]);
    eq([x.before,x.after,x.oldHead,x.newHead],[4,4,3,3]);
    eq(x.all,{pixels:5,missing:1,gained:1,reduced:1,raised:1,other:1});
    eq(x.onHead,{...x.all,pixels:4,raised:0});
    eq(contribution(one,two,1-e,[]).all.pixels,0);
    const bad=Buffer.from(X);bad[j+1]^=1;
    reject('changed restoration '+e,()=>contribution(one,[X,B,bad],e,[]));
    reject('overlapping head rays '+e,()=>contribution(one,two,e,[[0,3],[2,1]]));
    reject('out of bounds ray '+e,()=>contribution(one,two,e,[[320*320-1,2]]));
    proved.push('channel swap, displaced, reduced and raised contribution in eye '+e);
  }
}
export async function test(...args){
  assert([3,5].includes(args.length));
  const h=harness(),{cases,refused,proved,reject}=h;
  const {a,b,result}=await pair(...args.slice(0,3)),initial=seal(a,b);
  assert.throws(()=>motion(a,b,{strictTitle:true}),/non-prompt differences at packet 0/);
  eq(result.matched.title.fullMatch,false);proved.push('strict title mismatch retained');
  cases(b,q=>motion(a,q),[
    ['other record',q=>q.record='1'.repeat(64)],
    ['other early record',q=>q.observations='1'.repeat(64)],
    ['other title curls',q=>q.v.log[0].fit.curls.right[0]+=.01],
    ['extra title difference',q=>q.v.log[0].rig.x+=.01],
    ['blocks still on next title',q=>q.v.log[1].gloves='blocks'],
    ['lost hand in play',q=>at(q,3460).fit.leftShown=false],
    ['grip no longer close',q=>at(q,3460).near=false],
    ['changed grip pulse',q=>at(q,3460).pulses++],
    ['changed line size',q=>at(q,3435).board.small-=.01],
    ['moved exit',q=>at(q,3582).board.y+=.001],
    ['changed direction',q=>at(q,3432).head.yaw+=1],
    ['lost photo',q=>q.v.shots.shift()],
    ['changed catch risk',q=>q.v.beats.at(-1).witness.guard[0]+=.01],
    ['extra sound',q=>q.v.beats[230].sounds.push({what:'extra'})],
    ['wrong projected head',q=>step(q.v,3582).head[0].push([2,3])],
    ['different return image',q=>step(q.v,4590).frames[1].image.rgb='0'.repeat(64)]
  ]);
  cases(b,q=>packets(q.v,q.route),[
    ['new controller pose',q=>at(q,3435).controls.head[3]+=.01],
    ['earlier squeeze',q=>at(q,3459).controls.left.buttons[1]=1],
    ['one tick longer',q=>at(q,3435).controls.n++],
    ['extra drawing',q=>at(q,3450).count++],
    ['second eye missing',q=>at(q,3450).views=1]
  ]);
  cases(b,q=>network(a.v,q.v),[
    ['different JS',q=>q.v.script=a.v.script],
    ['missing asset',q=>q.v.requests=q.v.requests.filter(r=>r.key!=='index.html')],
    ['extra HTML',q=>q.v.requests.push(q.v.requests.find(r=>r.key==='index.html'))],
    ['unreported script error',q=>q.v.errors=['error']]
  ]);
  reject('control threshold on trial',()=>boardLog(b.v,35));
  reject('trial threshold on control',()=>boardLog(a.v,12));
  for(const e of [0,1]){
    const k=3435,u=at(a,k),v=at(b,k);
    cases(b,q=>boardLog(q.v,12),[
      ['wrong rounded edge '+e,q=>at(q,k).inside[e].across[0]-=.02],
      ['changed containment '+e,q=>at(q,k).inside[e].whole=false]
    ]);
    const [left]=await images(a,k),[right]=await images(b,k);
    const sample=footprint(left,right,u,v,e);
    const wrong=Buffer.from(right);wrong[3*(319*640+320*e+319)]^=1;
    reject('one pixel far from words '+e,()=>footprint(left,wrong,u,v,e));
    eq(footprint(left,wrong,u,v,1-e),footprint(left,right,u,v,1-e));
    assert(sample.changed>0&&sample.outside===0);
    proved.push('one-pixel boundary in eye '+e);
  }
  colours(h);
  const approach=await occlusion(a,b);
  eq(approach.triplets,result.matched.restored);
  eq(approach.changedPixels,0);eq(approach.shared,[]);
  eq(approach.beyond,0);eq(approach.losses,[]);
  eq(seal(a,b),initial);
  const main={records:initial,comparison:hash(result),actor:hash(approach),inspected:approach.inspected};
  let side=null,transition=null;
  if(args.length===5){
    const {a:x,b:y,result:z}=await lateral(args[0],args[1],args[3],args[4]);
    const start=seal(x,y);
    cases(y,q=>compare(x,q),[
      ['lateral drift',q=>at(q,3410).game.z+=.003],
      ['lateral press',q=>at(q,3411).controls.left.buttons[1]=1],
      ['changed pause length',q=>at(q,3411).controls.n++],
      ['changed side turn',q=>at(q,3415).controls.head[4]-=.01],
      ['later heading',q=>at(q,3426).head.yaw-=1],
      ['lost side capture',q=>q.v.shots.splice(7,1)],
      ['altered last rule result',q=>q.v.beats.at(-1).witness.mode='changed'],
      ['late ending',q=>q.v.log.at(-1).clock++]
    ]);
    cases(y.v,lastSound,[
      ['stale sound',q=>q.beats.at(-1).witness.heard-=3],
      ['unheard footstep',q=>q.beats.at(-7).witness.sound[0].byPlayer=false],
      ['another noise',q=>q.beats.at(-2).witness.sound.push({what:'run'})],
      ['out of reach',q=>q.beats.at(-1).witness.at[0]+=2],
      ['missing catch cue',q=>q.beats.at(-1).sounds.pop()],
      ['terminal step advanced',q=>q.beats.at(-1).rule++],
      ['wrong interval before contact',q=>q.beats.at(-2).witness.t-=.25],
      ['missing footstep batch',q=>{const b=q.beats.at(-7);b.sounds=b.sounds.filter(s=>s.what!=='steps');}],
      ['wrong cadence',q=>q.beats.at(-7).sounds.find(s=>s.what==='steps').pace='run']
    ]);
    transition=diversion(x.v.beats);
    for(const item of [a,b,y])eq(diversion(item.v.beats),transition);
    const window=y.v.beats.filter(b=>b.witness.t>=55&&b.witness.t<=55.5);
    cases(window,diversion,[
      ['missing warning music',q=>q[2].sounds.find(s=>s.what==='music').near=[]],
      ['hunt event reported',q=>q[2].events.push({type:'hunt',who:'listener'})],
      ['sting reported',q=>q[2].sounds.push({what:'sting',who:'listener'})],
      ['heartbeat not hunting',q=>q[2].sounds.find(s=>s.what==='heartbeat').hunted=false]
    ]);
    eq(seal(x,y),start);eq(seal(a,b),initial);
    side={records:start,comparison:hash(z),actor:hash(z.actor),inspected:z.actor.inspected};
  }
  eq(new Set(refused).size,refused.length);
  return {main,side,transition,refused:refused.length,failuresDetected:refused,proved};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  console.log(JSON.stringify(await test(...process.argv.slice(2))));
}
