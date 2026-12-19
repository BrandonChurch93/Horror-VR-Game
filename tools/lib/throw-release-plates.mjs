// Lead 951. Match a desktop click with a quiet hold and the very same
// click in a second build. Use the source exposure, lens and pixel scale.
// The full route, native sound buffer and signal checks are in the page
// reader. The cross-build comparisons and the crops are checked here.
import assert from 'node:assert/strict';
import {existsSync,readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {packed,carried} from './comfort-release.mjs';
import {album} from './throw-sheet.mjs';
import {distance,near} from './xr-shelter-stick.mjs';

const [w,out,mode,count,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,n=Number(count),json=file=>JSON.parse(read(file));
assert(w&&out&&!extra.length&&[2,3,4].includes(n)&&['--make','--read'].includes(mode));
eq(existsSync(out),mode==='--read');
const config=json('config/showcase.json'),pages={};
const book={version:3,quality:config.status.jpgQuality,parents:{},pictures:[]};
const frame=(v,tag)=>v.frames.find(f=>f.label===tag);
const get=(v,tag)=>frame(v,tag).state;
const camera=({k,face,projection,camera,viewport,torch})=>[k,face,projection,camera,viewport,torch];
const pin=['c3a57af6d2a8e416733736d8637b9663463b17cfd148c628e025a701a1a78c8d',
  'af7dee8c56098495c26e2d360efa64e7c8c5ee810e84a71aec12e189ee6dc7ec'];
const releases=['base','trial'].map((k,i)=>{
  const bytes=read(join(w,'launch333-'+k+'.json'));
  eq(sha(bytes),pin[i]);return JSON.parse(bytes);
});
const {sheet,save}=album(config,pages,book,745,true);
async function pair(code,side){
  const trial=side==='new',idx=+trial,revision=trial?carried:packed,key=code+'-'+side;
  const base=join(w,'visit333-'+side),edge=code==='N31edge',id=edge?'N31':code;
  const signals=Number(!edge||!trial);
  function open(arm){
    const name=code+'-'+arm,tape=read(join(base,name+'.json.gz')),v=JSON.parse(gunzipSync(tape));
    const {header:h,trace:t}=v;
    eq([h.id,h.revision,h.receipt,v.info,v.script],[name,revision,pin[idx],
      {...h.query,commit:revision.game.slice(0,7)},revision.js]);
    eq([v.failed,v.errors,v.end,v.title,v.facts.context],[[],[],null,[true,'statue',true,0],'running']);
    eq(t.events.length,arm==='on'?4:2);
    for(const [i,[type,button,trusted,step]] of t.events.entries()){
      eq([type,button,trusted,step],[i%2?'mouseup':'mousedown',0,true,i<2?h.base:h.held]);
    }
    eq(t.signal.length,arm==='on'?signals:0);
    eq(v.facts.played['land.'+id]??0,t.signal.length);
    for(const r of t.signal){
      eq([r.events.length,r.events[0].what,r.events[0].byPlayer],[1,'thrown',false]);
    }
    eq(h.held+1,h.release);
    const at=get(v,'first');eq([at.k,at.item.code,at.item.air],[h.release,id,arm==='on']);
    eq(at.camera,get(v,'held').camera);eq(at.projection,get(v,'held').projection);
    eq(at.viewport,[1280,720,1280,720]);eq(at.torch,true);
    return {v,tape:sha(tape)};
  }
  const {v,tape}=open('on'),q=open('off'),{header:h}=v;
  const held=get(v,'held'),first=get(v,'first'),still=get(q.v,'first');
  eq(held.item.drawn,'in the hand');eq(first.hand,null);
  eq([camera(first),held.pose,held.item],[camera(still),still.pose,still.item]);
  eq(q.v.trace.events,v.trace.events.slice(0,2));
  const off=frame(q.v,'first'),hold=read(join(base,off.path));
  eq(off.hash,sha(hold));eq(off.hash,frame(v,'held').hash);
  const s={views:[]},pixels=new Map();
  for(const f of v.frames.filter(x=>x.path)){
    const {label,state:t}=f;
    eq(f.path,code+'-on-'+label+'.jpg');
    const b=read(join(base,f.path));eq(sha(b),f.hash);
    const {data,info}=await sharp(b,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[1280,720,3]);
    s.views.push({label,step:t.k,rgb:sha(data),stored:f.hash,camera:t.camera,projection:t.projection});
    pixels.set(label,data);
  }
  const nearPoint=(v,p)=>near(distance(v.slice(0,3),p),0,1e-8);
  const late=get(v,edge?'late':'step32');
  eq([late.pose[3],late.pose[4],late.pose[1]],[false,code!=='N29',0]);
  if(edge){
    const r=json(join(w,'walk333.json')).rows.find(x=>x.i===915)[trial?'trial':'base'].on;
    eq([h.held,h.release,h.landing,h.body,h.rule],[r.marks.held,r.marks.release,r.marks.landing,r.thrown,r.heard]);
    nearPoint(first.pose,r.first);nearPoint(late.pose,r.endPoint);
    eq(h.sounds,!!signals);
  }else{
    const kind=code==='N29'?'wall':'open';
    const row=releases[idx].rows.find(r=>r.id===id+'-mouse-'+kind);
    nearPoint(held.pose,row.w.held);nearPoint(first.pose,row.w.first);nearPoint(late.pose,row.last);
    eq(h.landing-h.held,row.air);
    eq(row.stop===1,trial&&kind==='wall');
    if(code==='N31'){
      const proof=json(join(w,'cuts333.json'))[trial?'change':'base'];
      eq(proof.receipt,h.receipt);eq(proof.flight,row.flight);
      if(trial){
        const hit=get(v,'contact');
        eq(hit.k-h.release,proof.first.step-proof.mark);
        nearPoint(hit.pose,proof.states.find(r=>r[0]===proof.first.step)[1]);
        assert(proof.sampledCuts>0&&proof.movementCuts>0);
      }else eq([proof.sampledCuts,proof.movementCuts],[0,0]);
    }
  }
  book.parents[key]={game:revision.game,tape,control:q.tape,launch:h.receipt,
    first:first.pose,held:held.pose,late:late.pose,release:h.release,landing:h.landing,
    signals,clicks:v.trace.events,cameras:digest(s.views.map(v=>[v.step,v.camera,v.projection]))};
  pages[key]={s,pixels};
  return {v,key};
}

for(const code of ['N10','N29','N31','N31edge'].slice(0,n)){
  const {v:a,key:left}=await pair(code,'old'),{v:b,key:right}=await pair(code,'new');
  eq(a.trace.events,b.trace.events);
  for(const label of ['held','first','third','flight']){
    eq(camera(get(a,label)),camera(get(b,label)));
  }
  eq(get(a,'held').pose,get(b,'held').pose);
  eq(frame(a,'held').hash,frame(b,'held').hash);
  assert(frame(a,'first').hash!==frame(b,'first').hash);
  const p=sheet(),title={N10:'Staff room jar',N29:'Lobby tray',N31:'Office jar at the wall',N31edge:'At the edge of the office'}[code];
  p.header(title,'Mouse   /   Quest graphics');p.columns();
  const show=(tag,top,h,title,x=90)=>p.pair(left,right,tag,x,top,h,title);
  if(code==='N10'||code==='N29'){
    const jar=code==='N10';
    show('held',320,400,'One step before the click');
    show('first',0,720,'First step after the click');
    show('step32',jar?102:240,480,jar?'The pieces beyond the doorway':'Looking down at the corner');
    p.note(jar?'The jar jumps up on the left. On the right it leaves from the carried position.':
      'On the right the wall stops the tray at once. Both landings give one cue.');
    await p.finish(jar?'Staff room jar before and after the click in the original and trial':
      'Lobby tray at the wall before the click, on release and at the floor',
      jar?'The same camera shows the jar that stands in for the mugs. In the original it jumps up in front of the door. The rejected trial starts at the carried position and breaks nearer the player.':
      'The donation box coins use a tray stand-in. The first step in the rejected trial has no forward movement. Both landings triggered the sound once in the browser.');
  }else if(code==='N31'){
    show('flight',120,520,'In flight');
    show('contact',120,540,'The trial jar enters the plaster');
    show('step32',110,540,'After both breaks');
    p.note('The same aim cleared the wall on the left. The trial still played a break sound.');
    await p.finish('Security office jar in flight at the wall and after the break',
      'The camera and throw are matched. In the rejected trial only, a measured part of the jar crosses the plaster before it breaks. The pictures show the player’s view, not the hidden intersection.');
  }else{
    show('held',320,400,'Holding the jar');
    show('first',0,720,'First step after the click');
    show('late',240,480,'Looking down after both landings');
    p.note('The trial jar breaks outside the map. No landing cue reaches the Listener.');
    await p.finish('Throwing the jar from the edge of the Security office',
      'The guard walks from the desk, takes the jar and clicks again by the wall. The original triggers a landing cue. The rejected trial drops the jar beyond the map and the game sends no cue.');
  }
}
save(out,mode,n);
