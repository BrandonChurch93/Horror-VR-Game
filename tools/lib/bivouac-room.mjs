// R761. Play the same unassisted night with the game's actual XR loop.
// Run stock and trial in separate processes. No GL or hosted revision.
// node tools/lib/bivouac-room.mjs booth
// node tools/lib/bivouac-room.mjs stock both face read halt back
// node tools/lib/bivouac-room.mjs trial both face back
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {metaQuestTouchPlus} from 'iwer/lib/device/configs/controller/meta.js';
import {Clock} from '../../src/core/time.js';
import {nav,map,hz,per,hash,sha,rules} from './listener-walk.mjs';
import {setup,museum,base,free} from './crosshand-game.mjs';
import {mount} from './tree-xr-armour.mjs';
import {stage} from './tambour-visit.mjs';
import {swap} from './tins-route.mjs';
import {tape} from './tins-input.mjs';
import {endAge} from './daybreak-live.mjs';
import {plan,changes,tag,foot,warning} from './bivouac-route.mjs';

const eq=assert.deepStrictEqual,round=n=>+n.toFixed(6);
const file=new URL('../../src/xr/way.js',import.meta.url);
export const pin='417b16a44536211a57c03baea7fced065932ba934da1793d31a2bab8506db349';
export const refusal='ed583d',success='58c070';
export function source(mode){
  const stock=read(file,'utf8');eq(sha(stock),pin);
  if(mode==='stock')return stock;
  eq(mode,'trial');
  const at='color = c.spent ? GREEN : c.held';
  eq(stock.split(at).length,2);
  return stock.replace(at,'color = c.spent ? (c.open ? GREEN : 0x'+refusal+') : c.held');
}
// Intercept this exact module only, before the fixture's dynamic import.
// Requiring both colour channels at the real glove prevents a false pass
// if the original module was cached first or the controller missed.
export async function prepare(mode){
  const code=source(mode);
  if(mode==='trial'){
    const hook='let d;export function initialize(x){d=x}export function load(u,c,n){return u===d.url?{format:"module",shortCircuit:true,source:d.code}:n(u,c)}';
    register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:file.href,code}});
  }
  return {...await stage(),mode,code:sha(code)};
}
function report({outcome:r,caught}){
  const minutes=Math.floor(r.endT*360/rules.night);
  const clock=caught?Math.floor(minutes/60)+':'+String(minutes%60).padStart(2,'0')+' AM':'6:00 AM';
  const line=caught?'The Statue caught you at '+clock+', with '+r.jobsFixed+' of 3 faults fixed.':
    r.win?'you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.':
    '6 AM came with 2 of 3 faults fixed. Still broken: the motion sensor keeps tripping. The doors stayed chained.';
  return {night:1,seed:1,win:r.win,reason:r.reason,caughtBy:r.caughtBy,endT:r.endT,clock,
    jobs:r.jobs,jobsFixed:r.jobsFixed,order:['listener','statue','lamp'],shut:['H1','H4','H12','H14','H18','H19','H21'],
    line:'Night 1: '+line};
}
function ending(game,s,age,p,last){
  const title=age>=(p.caught?endAge.caught:endAge.dawn),scr=game.screen();
  const link=game.things.group.getObjectByName('front door chain');
  const y=round(link.position.y),rx=round(link.rotation.x);
  if(title){
    eq([game.phase,s.words.screen,scr.title,scr.last,s.words.screenLines[1],y,rx],
      ['title','title',true,last.line,last.line,1.15,0]);
  }else if(p.caught){
    const c=game.caught();
    eq([game.phase,s.catch.steps,c.who,c.black,s.hide.on],['caught',age,'statue',age>=85,false]);
    if(c.black)eq([s.veil.dark,s.catch.aim],[1,null]);
  }else{
    const sec=age/hz,t=rules.stage.dawn.doors;
    const fall=last.win?Math.min(1,Math.max(0,(sec-.3*t)/(.4*t))):0;
    const words=sec<=t*.35?'':last.win?'6 AM. The chain drops from the front doors.':
      '6 AM. The doors stay chained: something is still broken.';
    eq([game.phase,scr.words,s.words.screen,s.words.screenLines,s.hide.on,y,rx],
      ['dawn',words,words?'words':null,words?[words]:[],false,round(1.15-1.1*fall**2),round(1.3*fall**2)]);
  }
  return [age,game.phase,y,rx,round(s.veil.dark),s.words.screen,scr.words];
}
// The double-precision route reader applies one common offset. The
// controller driver instead multiplies each hand's own Touch Plus matrix.
// Check an older sideways slide, including a control which keeps the
// requested grip position constant rather than the ray origin. Never
// apply this translation to a full night or to the installed game.
const offset=side=>metaQuestTouchPlus.layout[side].gripOffsetMatrix.slice(12,15);
const mirrored=offset('right')[0]-tape.offset[0];
function alignBooth(rows){
  let k=0;
  return rows.map((row,i)=>{
    if(i>=3)k+=row.n;
    if(k<4292||k>4577)return row;
    const r=structuredClone(row),pad=r.right;
    const d=new T.Vector3(...tape.offset).sub(new T.Vector3(...offset('right')));
    d.applyQuaternion(new T.Quaternion(...pad.rot));
    pad.pos=new T.Vector3(...pad.pos).add(d).toArray();
    return r;
  });
}
export async function play({lib,device,mode},hand,key,probe=null){
  const p=plan(hand,key),m=p.marks,last=report(p),query={mode:'live',tier:'quest',seed:1,
    sound:0,xrlight:hand==='left'?'right':'left'};
  const raw=hand==='right'?p.rows.map(swap):p.rows,align=probe==='align';
  if(align)eq([mode,hand,key],['stock','right','face']);
  const rows=align?alignBooth(raw):raw,recording=hash(rows),booth=[];
  const early=hand==='right'&&!align;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,.05,140);
  const {d,navigator,sample}=device(camera),clock=new Clock();
  scene.add(camera,await mount(lib.api,['window_leaf','window_latch','clatter','torch','leaf','gauntlet']));
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null}}});
  let ctrl,vr,serial=0;
  try{
    const game=await museum(lib.makeGame,scene,camera,d,1),b=game.body.state;
    const screens=[],starts=[],states=[],moves=[],beats=[],events=[],calls=[],grips=[],ink=[],log=[],close=[];
    let old=b.phase,count=0,pulses=0,next=0;
    const observed=Object.create(game,{step:{value(){
      const phase=game.phase;game.step();
      if(phase!=='night'||serial!==1)return;
      states.push(foot(b));
      if(b.phase!==old){moves.push([b.steps,b.phase]);old=b.phase;}
    }}});
    game.onScreen(ph=>{
      screens.push([ph,b.steps]);
      if(ph==='night'){serial++;starts.push([game.session.seed,b.steps,b.x,b.z]);}
    });
    game.onSounds((sounds,ev)=>{
      if(serial!==1){next++;return;}
      beats.push([b.steps,sounds,ev]);
      if(b.steps>=32175)for(const e of ev)if(e.type!=='aware')events.push(tag(b.steps,e));
    });
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,applyView(){}});
    ctrl=window.__gameXR;assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    async function packet(row){
      const {n}=row;assert(Number.isInteger(n)&&n>=0&&n<=hz);
      sample(row);ctrl.hold(true,n||1);
      const ready=ctrl.after(n);assert(vr.frame(n/hz));const s=await ready;
      count+=n;
      eq([s.step,s.counts.steps,s.source,s.settings.light,s.presenting,s.views,s.phase],
        [count,count,'VR sticks and hands',query.xrlight,true,2,game.phase]);
      const w=s.way;
      log.push([b.steps,serial,s.phase,b.phase,b.hidden,b.x,b.z,s.veil.dark,w.pulses,s.words.prompt,s.tablet.on]);
      return s;
    }
    let k=0,short=0,tail=null;
    for(const [i,r] of rows.entries()){
      // Never let an idle packet play through the contact itself.
      const n=i<3?r.n:Math.min(r.n,p.end-k);
      if(i>=3)k+=n;
      const s=await packet(n===r.n?r:{...r,n});
      eq(b.steps,k);
      const w=s.way,c=w.cur;
      if(pulses!==w.pulses){
        eq(w.pulses,++pulses);
        calls.push([k,w.last.code,w.last.mode,w.last.open]);
      }
      if(k>=4572&&k<=4575){
        eq([c.code,c.mode,c.held,c.need],['H5','out',true,.15]);
        const mm=1000*c.way.reduce((d,v,i)=>d+v*(b.hand[i]-c.rest[i]),0);
        const t=(k-4565)/10,nominal=149*t*t*(3-2*t);
        const expected=nominal+(early?1000*mirrored:0);
        assert(Math.abs(mm-expected)<.001,JSON.stringify([k,mm,expected]));
        eq(c.spent,mm>=150);
        booth.push([k,round(nominal),round(mm),round(c.d*1000),c.spent]);
      }
      if(k===4636){
        eq(booth.length,4);
        // The preceding entry uses the untouched recording. Its two
        // grip pulses are a step apart, within the same rules interval.
        eq(calls[0],[hand==='right'?4205:4206,'H5','in',true]);
        eq(calls[1],[early?4574:4576,'H5','out',true]);
        eq(moves.slice(2),[[early?4576:4591,'exiting'],[early?4621:4636,'free']]);
        if(probe){
          const measured={hand,probe,offset:offset(hand),booth,calls,moves,at:[b.x,b.z],recording};
          eq(hash(raw),hand==='right'?hash(p.rows.map(swap)):p.commands);
          if(align)assert.notEqual(recording,hash(raw));
          assert(await ctrl.leave());return measured;
        }
      }
      if(k>=m.contact&&k<=m.release||m.recontact&&k>=m.recontact&&k<=m.rerelease){
        const mat=scene.getObjectByName('way edge').material;
        const colour=mat.color.getHexString(),glow=mat.emissive.getHexString();
        eq(colour,glow);
        const cloth=p.tent&&k<=m.release;
        eq([c.code,c.open,c.given],[cloth?'H12':'H11',!cloth,true]);
        if(cloth)eq([b.phase,b.prompt,c.d],['free',warning,0]);
        if(c.spent){
          eq(colour,cloth&&mode==='trial'?refusal:success);
          if(cloth)eq([b.said,b.saidUntil],[warning+'.',m.close+150]);
        }else assert(![refusal,success].includes(colour));
        grips.push([k,c,w.bar,b.hand.slice(),b.prompt,b.said,mat.emissiveIntensity]);
        ink.push([k,c.code,c.spent,colour]);
      }
      if(k===p.end){
        short=r.n-n;tail=structuredClone(r);
        eq([game.phase,states.length,beats.length],[p.caught?'caught':'dawn',p.end,Math.ceil(p.end/per)]);
        eq(game.session.state().result,p.outcome);eq(game.nights,[last]);eq(events,p.events);
        close.push(ending(game,s,0,p,last));break;
      }
    }
    const path=changes(p);
    if(early)path.splice(2,2,[4576,'exiting'],[4621,'free']);
    assert(tail);eq(moves,path);
    eq(calls.filter(a=>a[0]>=33445).map(a=>a[0]),p.uses);
    eq(ink.filter(a=>a[2]&&a[1]==='H12').length,p.tent?m.release-m.close:0);
    eq(ink.filter(a=>a[2]&&a[1]==='H11').length,p.hide?1:0);
    const result=hash(game.session.state());
    for(const h of [tail.left,tail.right]){h.axes.fill(0);h.buttons.fill(0);}
    const limit=p.caught?endAge.caught:endAge.dawn;
    eq([endAge.caught,endAge.dawn,per,hz],[180,390,15,60]);
    let prior=0;
    const ages=p.caught?[1,6,18,42,84,85,86,145,179,180,240]:[60,90,120,180,210,240,300,360,389,390,450];
    for(const a of ages){
      tail.n=a-prior;prior=a;
      close.push(ending(game,await packet(tail),a,p,last));
      eq([b.steps,serial],[p.end,1]);
    }
    eq(prior,limit+hz);
    tail.n=0;tail[hand].buttons[0]=1;await packet(tail);
    eq([game.phase,b.steps,serial],['night',0,2]);
    tail.n=per;tail[hand].buttons[0]=0;await packet(tail);
    eq(starts,[1,2].map(n=>[n,0,map.start.x,map.start.y]));
    eq(screens,[['title',0],['night',0],[p.caught?'caught':'dawn',p.end],['title',p.end],['night',0]]);
    eq([b.steps,b.phase,b.hidden,game.phase,game.session.seed,next,game.nights],[per,'free',-1,'night',2,1,[last]]);
    const second=hash(game.session.state());
    assert(await ctrl.leave());assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state())],
      ['keyboard and mouse',true,false,second]);
    eq([hash(rows),hash(p.rows)],[recording,p.commands]);
    return {hand,key,recording,steps:k,short,frames:log.length,body:hash(states),moves,calls,events,
      beats:hash(beats),log:hash(log),grips:hash(grips),ink,result,last,close,screens,starts,second};
  }finally{try{if(vr?.session.presenting)await ctrl.leave();}finally{host.restore();}}
}
async function run(){
  const [mode='stock',which='both',...keys]=process.argv.slice(2);
  if(mode==='booth'){
    const fixture=await prepare('stock'),controls=[];
    for(const [hand,test] of [['left','ray'],['right','ray'],['right','align']]){
      const v=await play(fixture,hand,'face',test);controls.push(v);
      console.log('Booth',hand,test,hash(v),JSON.stringify(v));
    }
    const [a,b,c]=controls;
    eq(a.moves,c.moves);assert.notDeepEqual(b.moves,c.moves);
    eq(a.calls[1],c.calls[1]);eq(b.calls[0],c.calls[0]);
    eq(a.moves.slice(0,2),b.moves.slice(0,2));
    eq(a.at,c.at);eq(b.at,c.at);
    console.log('Controls',hash(controls));return;
  }
  const fixture=await prepare(mode),all=[];
  for(const hand of which==='both'?['left','right']:[which]){
    for(const key of keys.length?keys:['read','halt','face','back']){
      const v=await play(fixture,hand,key);
      console.log('Session',hand,key,hash(v),JSON.stringify(v));all.push(v);
    }
  }
  eq(sha(read(file)),pin);console.log('Sessions',mode,fixture.code,hash(all));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await run();
