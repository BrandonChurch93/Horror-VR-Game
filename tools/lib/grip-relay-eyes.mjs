// Read the three uninterrupted control walks, two actual held-button
// walks and the matching short source probes. No game or browser runs.
// Prefix arguments name the control walks, held walks and source tests.
// Optional final prefix: archived relay-hide walks (lead 958).
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {sha,digest} from './locker-night.mjs';
import {stickReturn,relayed} from './comfort-release.mjs';
import {checkHide} from './relay-hide.mjs';
import {local,receipt,hands} from './inset-saved.mjs';
import {gl} from './xr-edge-pair.mjs';
import {decode} from './mist-save.mjs';
import {BODY_PER_RULE as period,RULES_DT} from '../../src/core/time.js';

const [edge,held,bench,mode,out,previous,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);local(edge,held,bench,out);if(previous)local(previous);
const open=path=>{
  const b=read(path);
  return {hash:sha(b),data:JSON.parse(gunzipSync(b,{maxOutputLength:10e6}))};
};
const iwer=sha(read('node_modules/iwer/build/iwer.min.js'));
const route='f0e95dee8a04a98e3fa5318c7df15ba444b1975584f198f7c405530f7e5d717b';
const first=1291,eye=640,query={mode:'live',tier:'quest',seed:83,sound:0};
eq([period,RULES_DT],[15,.25]);
const controls=[],visits=[],rejected=[],variants=['keys','enter','bounce'];
const keys='keyboard and mouse',vr='VR sticks and hands';
const software={};let baseline,enter;
function identity(v,release){
  eq([v.iwer,v.route,v.release,v.served,v.errors],[iwer,route,release,release.js,[]]);
  if(!software.card)Object.assign(software,{card:v.card,version:v.version});
  eq([v.card,v.version],[software.card,software.version]);
  for(const r of v.requests)eq([r.rejected,r.method,r.status],[null,'GET',200]);
  for(const [key,hash] of [['index.html',release.html],[release.asset,release.js]])
    eq(v.requests.filter(r=>r.key===key).map(r=>r.hash),[hash]);
}
for(const name of variants){
  const {hash,data:v}=open(edge+'-'+name+'.json.gz');
  identity(v,stickReturn);
  const a=checkHide(v,stickReturn,name);
  baseline??=v.steps;eq(v.steps,baseline);
  if(name==='enter')enter=v.rows;
  let archive=null;
  if(previous){
    const {hash:old,data:u}=open(previous+'-'+name+'.json.gz');
    identity(u,relayed);eq(a,checkHide(u,relayed,name));eq(v.steps,u.steps);
    archive=old;
  }
  controls.push({name,hash,archive,requests:v.requests.length,rows:digest(v.rows),history:a.history});
  console.log('control',name,'rule updates',v.steps.length,a.history,archive?'matched archive':'');
}
eq(digest(baseline),'3a05d3226eb283db6330947f1a1e41d5e4586014f77e111846cbe08a57e1191e');
const source=open(bench+'-current-light.json.gz');
const side=h=>h==='left'?'right':'left';
// The short test names the working grip. The display test names the
// light, on the other hand. Align equivalent actions, not absolute time.
function againstBench(hand,frames){
  const list=source.data.cases.hide.filter(c=>c.hand===side(hand)&&c.origin==='keys'&&
    c.path==='switch'&&c.auto&&!c.dark);
  eq(list.length,1);
  const {rows}=list[0],at=rows.find(r=>r.tag==='enter').at;
  const pairs=[['read','first',1],['rule','settle',period],['held','settle',period*2],
    ['up','up between steps'],['pull','pull']];
  for(const [tag,kind,delta] of pairs){
    const f=frames.find(r=>r.tag===tag),m=rows.filter(r=>r.tag===kind&&(delta===undefined||r.at===at+delta));
    eq(m.length,1);
    const r=m[0],e=f.eyes;
    eq([r.phase,r.hidden,r.trigger,r.torch,r.rule,r.wish],
      [f.state.phase,f.state.hidden,!!new Map(e.down).get(hand),e.torch,e.rules,e.wish]);
  }
  return digest(list[0]);
}
const schedule=[
  // tag, steps, physically down, beam, rules, cut
  ['joined',0,1,true,true,1],['read',1,1,false,true,1],['rule',period-1,1,false,false,4/18],
  ['held',period,1,false,false,0],['up',0,0,false,false,0],
  ['pull',1,1,true,false,0],['on',period-1,1,true,true,0]
];
function check(v,hand){
  const {history:h,frames,back}=v;
  eq([v.hand,v.size,v.query,v.title],[hand,{width:eye*2,height:eye},
    {...query,...(hand==='left'?{xrlight:hand}:{})},[true,'statue',true,0]]);
  eq(v.entry,{k:first,source:keys,device:'Meta Quest 3',frame:0});
  eq([h.phases,h.moves,h.poses],[['night'],first-1,[]]);
  eq(h.steps.slice(0,baseline.length),baseline);
  eq(h.steps.slice(baseline.length).map(r=>[r[0],r[1],r[5]]),
    [[1335,22.25,true],[1350,22.5,true],[1365,22.75,false],[1380,23,true]]);
  eq(h.inputs,[[hand,1,first,0],[hand,0,1321,4],[hand,1,1321,5]]);
  eq(h.keys,[1351,1366].flatMap(k=>['keydown','keyup'].map(t=>[t,'KeyF',true,k])));
  const body=(s,k,light)=>{
    const t=Math.floor((k-1)/period)*RULES_DT;
    eq([s.k,s.phase,s.hidden,s.t,s.room,s.rule],[k,k<first?'entering':'hidden',19,t,'paintings',1+t/RULES_DT]);
    eq([s.torch,s.beam,s.light,s.fx.haze,s.spot,s.panel.slice(0,2),s.awake],
      [light,light,[],false,null,[false,false],[false,false,false]]);
    eq(s.pose.slice(0,2),enter[1].pose.slice(0,2));
    if(k>first)eq(s.pose,enter.at(-1).pose);
  };
  for(const [i,a] of [v.approach,v.inside].entries()){
    eq([a.tag,a.source,a.rules,a.state.pose],[enter[i].tag,keys,true,enter[i].pose]);body(a.state,first-1+i,true);
  }
  let k=first;
  eq(frames.length,schedule.length);
  for(const [i,[tag,n,down,light,rules,cut]] of schedule.entries()){
    const f=frames[i],{state:s,eyes:e}=f;
    k+=n;body(s,k,light);
    eq([f.tag,f.n,e.frame,e.views,e.source,e.light],[tag,n,i+1,2,vr,hand]);
    eq(e.down,hands.map(x=>[x,x===hand?down:0]));
    eq([e.wish,e.torch,e.beam,e.rules,e.grab,e.use],[light,light,light,rules,false,false]);
    eq(e.veil,{dark:cut,edge:0,cut});
    if(i)eq(s.message,(hand==='left'?'Right':'Left')+' grip on the edge, pushed open: get out');
    if(i>=3)eq([e.head,e.rig,s.camera,s.actors],[frames[3].eyes.head,frames[3].eyes.rig,frames[3].state.camera,frames[3].state.actors]);
    const photo=['held','up','on'].includes(tag);
    eq([!!f.raw,!!f.png,!!f.gl],[photo,photo,photo]);
    if(photo)eq([f.width,f.height,cut],[eye*2,eye,0]);
  }
  eq(back.length,3);
  for(const [j,f] of back.entries()){
    const light=j!==1;
    eq([f.tag,f.source,f.rules,f.state.message],[['return','off','lit'][j],keys,light,'E: get out']);
    body(f.state,k+=period,light);
  }
  return againstBench(hand,frames);
}
function changes(a,b,i){
  const z={eye:hands[i],changed:0,lighter:0,darker:0,tied:0};
  for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
    const p=3*((2*y+i)*eye+x);
    if(a[p]===b[p]&&a[p+1]===b[p+1]&&a[p+2]===b[p+2])continue;
    const n=b[p]+b[p+1]+b[p+2]-a[p]-a[p+1]-a[p+2];
    z.changed++;z[n>0?'lighter':n<0?'darker':'tied']++;
  }
  assert(z.changed>0&&z.lighter>0);eq(z.changed,z.lighter+z.darker+z.tied);return z;
}
let other;
for(const hand of hands){
  const dir=held+'-'+hand,{hash,data:v}=open(join(dir,'session.json.gz'));
  identity(v,stickReturn);const probe=check(v,hand);
  if(other)eq(v.history.steps,other.history.steps);
  other=v;
  const pictures={},pixels={},cache=new Map();
  for(const f of v.frames.filter(r=>r.raw)){
    const rgb=await decode(dir,v.files,f.raw,cache);eq(sha(rgb),f.raw);
    eq(f.gl,[gl(rgb,eye,0),gl(rgb,eye,1)]);
    pixels[f.tag]=rgb;
    pictures[f.tag]={k:f.state.k,frame:f.eyes.frame,png:f.png,raw:f.raw,views:f.gl};
  }
  eq(readdirSync(dir).sort(),['session.json.gz',...Object.values(v.files).map(f=>f.path)].sort());
  assert(pixels.held.equals(pixels.up));eq(pictures.held.png,pictures.up.png);
  const delta=[0,1].map(i=>changes(pixels.held,pixels.on,i));
  const visit={hand,hash,probe,updates:v.history.steps.length,history:digest(v.history.steps),
    requests:v.requests.length,pictures,delta};
  visits.push(visit);
  console.log('hand',hand,hash,visit.history,'identical on release; after next pull',JSON.stringify(delta));
  // The same predicates must reject these altered copies one by one.
  for(const [issue,alter] of [
    ['late hold',q=>q.history.inputs[0][3]++],
    ['premature darkness',q=>q.frames[0].state.beam=false],
    ['no auto-off',q=>q.frames[1].eyes.beam=true],
    ['early rule',q=>q.frames[1].eyes.rules=false],
    ['cut not clear',q=>q.frames[3].eyes.veil.dark=.1],
    ['unseen release',q=>q.frames[4].eyes.down.find(r=>r[0]===hand)[1]=1],
    ['timed release',q=>q.frames[4].n=1],
    ['lost pull',q=>q.frames[5].state.torch=false],
    ['wrong F',q=>q.back[1].state.torch=true],
    ['lost keyboard',q=>q.back[2].source=vr]
  ]){
    const q=structuredClone(v);alter(q);
    assert.throws(()=>check(q,hand),{code:'ERR_ASSERTION'},issue);rejected.push([hand,issue]);
  }
}
eq(rejected.length,20);
receipt(mode,out,{release:stickReturn,software,route,iwer,source:source.hash,controls,visits,rejected},
  'H20 first VR read and fresh pull');
