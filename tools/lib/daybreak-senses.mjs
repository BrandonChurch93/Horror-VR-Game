// R662. Verify the recorded late encounters independently of the route
// generator. Hearing and line of sight are sampled BEFORE the pursuer moves;
// catch range uses the resulting position. This checks cues, not an audio mix.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {sim,rules,hz,per,sha,hash} from './listener-walk.mjs';
import {range,pair} from './relay-hearing.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),plain=o=>JSON.parse(JSON.stringify(o));
const {statue:S,listener:E}=rules;
eq([hz,per,S.seeLit,S.seeDark,E.hearRun,E.hearSneak],[60,15,30,8,20,2.5]);
// First hunt and last rule tick are not necessarily the first image
// of the pursuer and are deliberately distinct from the renderer keys.
const expected={
  hold:['statue',41985,42090],look:['statue',41985,42090],run:['listener',41310,41475],
  sneak:['statue',41730,41775],tomb:['statue',41805,41925],near:['statue',42840,42960],
  bull:[null,null,43185]
};
const control=['run','near','bull'];
const [op,...rest]=process.argv.slice(2);eq(rest,[]);assert(['gpu','control'].includes(op));
const gpu=op==='gpu',w='out/work/daybreak509-',cloud=w+'cloud/';
const receipt=gpu?JSON.parse(read(cloud+'receipt.json')):null;
if(gpu)eq([receipt.ok,receipt.errors],[true,[]]);
function load(m,card=gpu){
  const file=m+'/visit.json.gz',b=read(card?cloud+file:w+'control/'+m+'-visit.json.gz');
  if(card)eq(receipt.entries[file],[b.length,sha(b)]);
  const v=JSON.parse(gunzipSync(b));
  eq([v.mode,v.first.seed,v.first.night,v.log[1211].game.steps,v.log.at(-1).seed],[m,1180,1,41149,1181]);
  return v;
}
const closest=a=>a.reduce((p,b)=>!p||p[1]>b[1]?b:p,null);
function events(v){
  const m=v.mode,[who,first,end]=expected[m],n=sim.openNight(rules,null,1180,{tell:true,trace:true});
  const sounds=[],sight=[],steps=[],heard=[],cues=[],nodes=[],seen=[],hits=[];
  for(const [i,b] of v.beats.entries()){
    const {step:k,input,witness:q}=b,[s,,e]=n.C,statue={...s},ear={...e};
    eq([k,s.id,e.id,n.done],[i*per,'statue','listener',false]);
    n.tick(structuredClone(input));
    eq([n.t,e.mode,e.node,e.last,e.heardAt,n.posOf(e),e.dP,plain(n.sounds)],
      [q.t,q.mode,q.node,q.last,q.heard,q.at,q.dist,q.sound],m+' tick '+k);
    if(k<=41149)continue;
    const p=n.P;
    eq([p.hidden,p.tablet,p.flash,!!n.F.mask,!!n.F.pa,b.wet,input.fix,input.sw,input.bumps,input.throws,input.lures],
      [-1,false,false,false,false,[],-1,-1,[],[],[]]);
    const straight=Math.hypot(statue.px-p.px,statue.py-p.py);
    const open=sim.los(statue.node,p.node),radius=n.playerLit()?S.seeLit:S.seeDark;
    const yes=open&&straight<=radius;
    eq(s.sees,yes,m+' sight '+k);
    const sample=[k,round(straight),radius,open,round(s.eP),round(s.dP),statue.node,p.node];
    sight.push(sample);if(yes)seen.push(sample);
    if(yes&&!s.lit&&s.eP<=rules.catchR&&s.dP<=rules.catchR+1.2)hits.push([k,'statue']);
    const d=range(ear,p);
    assert(Math.abs(range(e,p)-q.dist)<1e-7);
    nodes.push([k,round(d),round(q.dist)]);
    assert(q.sound.length<=1);
    for(const a of q.sound){
      const run=m==='run';
      eq([a.what,a.byPlayer,a.hide,a.loud,a.self,a.r],
        [run?'run':'sneak',true,-1,run,true,run?E.hearRun:E.hearSneak]);
      const row=[k,round(d),a.r,round(q.dist),a.what];
      steps.push(row);if(d<=a.r)heard.push(row);
    }
    eq(q.heard,heard.at(-1)?.[0]===k?q.t:ear.heardAt,m+' sound '+k);
    if(['hunt','search'].includes(e.mode)&&q.t-e.heardAt<=E.memory&&e.eP<=E.touch&&e.dP<=E.touch+1.2)
      hits.push([k,'listener']);
    for(const a of b.sounds){
      if(a.what==='steps')sounds.push([k,a.pace,a.wet]);
      else if(!['music','heartbeat','breath','creature'].includes(a.what))cues.push([k,a]);
    }
  }
  eq([n.done,n.result.caughtBy,n.result.win,n.result.jobsFixed,n.result.endT,v.interruption.step],
    [true,who,!who,3,end/hz,end+1]);
  eq(hits,who?[[end,who]]:[]);
  eq([seen[0]?.[0]??null,heard[0]?.[0]??null],[who==='statue'?first:null,who==='listener'?first:null]);
  eq(sounds,steps.map(a=>[a[0],a[4],false]));
  const times=what=>cues.filter(([,a])=>a.what===what);
  for(const name of ['hunt starts','sting','scream','catch hit']){
    const t=name==='scream'||name==='catch hit'?end:first;
    eq(times(name).map(([k,a])=>[k,a.who]),who?[[t,who]]:[],m+' '+name);
  }
  eq(times('dawn'),who?[]:[[end,{what:'dawn',chain:true}]]);
  assert(cues.every(([,a])=>['hunt starts','sting','scream','catch hit','dawn','hour'].includes(a.what)));
  const sample=sight.find(a=>a[0]===42840)??null;
  return {m,who,first,end,footsteps:steps.length,heard:heard.length,firstHeard:heard[0]??null,
    closestFoot:closest(steps),closestEar:closest(nodes),firstSight:seen[0]??null,sample,
    closestStatue:closest(sight),closestOpen:closest(sight.filter(a=>a[3])),last:sight.at(-1),
    observations:hash([sight,nodes,steps,cues]),cues};
}

// Compare the actual input streams, not just the guard endpoints. Apart
// from the two stick axes the guard issues no different command. Unroll
// packet boundaries introduced by optional picture samples.
function wall(near,bull){
  function unroll(v){
    const a=[];
    for(const {controls:{n,...p}} of v.log.slice(1212,v.interruption.i+1)){
      const x=p.left.axes.splice(2,2),y=p.right.axes.splice(2,2);
      const sample=[hash(p),...x,...y];
      for(let i=0;i<n;i++)a.push(sample);
    }
    eq(a.length,v.interruption.step-41149);
    return a;
  }
  const cutoff=42325;
  const prefix=v=>v.log.slice(0,1212).map(r=>r.controls);
  eq(prefix(near),prefix(bull));
  const a=unroll(near),b=unroll(bull);
  const down=[0,Math.fround(-.55),0,0],turn=[0,0,1,0],rest=[0,0,0,0];
  for(const [i,[key,...l]] of a.entries()){
    const [other,...r]=b[i],k=41150+i;
    eq(key,other);
    if(k<=cutoff){eq(l,r);continue;}
    eq(l,k<=cutoff+60?turn:rest);
    eq(r,k<=cutoff+144?down:k<=cutoff+204?turn:rest);
  }
  const prefixBeats=v=>v.beats.filter(b=>b.step<cutoff);
  eq(prefixBeats(near),prefixBeats(bull));
  const at=(v,k)=>v.log.find(q=>q.game.steps===k);
  const finish=(v,k)=>{
    const {game:g}=at(v,k);eq([g.phase,g.torch,g.tablet],['free',false,false]);
    return [g.x,g.z,g.yaw].map(round);
  };
  const early=finish(near,42385),late=finish(bull,42529);
  eq([early,late],[[46.6,28.4,-360],[44.2,28.4,-360]]);
  eq(round(early[0]-late[0]),144/hz*rules.player.sneak);
  const common=near.shots.filter(s=>s.step>=41073&&s.step<=cutoff);
  const same=common.map(s=>{
    const q=bull.shots.find(t=>t.step===s.step);
    eq(s.frames[0].gl,q.frames[0].gl);
    return [s.step,s.frames[0].gl];
  });
  return {cutoff,early,late,extra:round(early[0]-late[0]),pairs:same.length,common:hash(same),
    controls:hash(a.slice(0,cutoff-41149)),ticks:hash(prefixBeats(near))};
}
const result=(gpu?Object.keys(expected):control).map(m=>{
  const v=load(m),q=events(v);
  if(gpu&&control.includes(m)){
    const old=load(m,false);pair(m,old.beats,v.beats);eq(events(old),q);
  }
  console.log('Encounter',JSON.stringify(q));return q;
});
const comparison=wall(load('near'),load('bull'));
console.log('Wall',JSON.stringify(comparison));
for(const [m,k,name] of [['run',41310,'sting'],['near',42960,'scream'],['bull',43185,'dawn']]){
  const v=load(m),b=v.beats.find(b=>b.step===k);
  b.sounds=b.sounds.filter(a=>a.what!==name);
  assert.throws(()=>events(v),assert.AssertionError);
}
const v=load('bull');v.log.find(r=>r.game.steps===42385).controls.left.axes[2]=.1;
assert.throws(()=>wall(load('near'),v),assert.AssertionError);
console.log('Verified encounters',result.length,hash([result,comparison]),'rejected',4);
