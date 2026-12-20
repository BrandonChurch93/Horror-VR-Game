// R490. One alteration at a time, in memory, never a new visit.
// node tools/lib/dock-throw-test.mjs GAME VISITS REPORT
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFileSync as read} from 'node:fs';
import {digest} from './locker-night.mjs';
import {receipt} from './inset-saved.mjs';
import {open,plan,modes} from './dock-throw-route.mjs';
import {load,walk,release,together,inspect} from './dock-throw-check.mjs';
import {eyes,contact} from './dock-throw-pixels.mjs';
import {onFloor,passes} from './dock-throw-flight.mjs';
import {decode,encode} from './dock-throw-replay.mjs';

const [game,dir,report,...rest]=process.argv.slice(2),eq=assert.deepEqual;eq(rest,[]);
const audit=await inspect(game,dir);
receipt('read',report,audit,'Dock throw audit');
const all=Object.fromEntries(modes.map(k=>[k,load(dir,k).v]));
const a=all.swing,h=all.hold,d=all.drop,l=all.late;
const frame=(v,k)=>v.rows.find(r=>r.label===k),at=k=>frame(a,k),tick=(v,n)=>v.beats.find(t=>t.step===n);
const lab=await open(game),names=[],before=digest(all);
const fail=async(label,check,obj,key,bad)=>{
  assert(!names.includes(label)&&Object.hasOwn(obj,key),label);
  const good=obj[key];assert.notDeepEqual(good,bad,label);
  try{
    obj[key]=bad;
    await assert.rejects(async()=>check(),{code:'ERR_ASSERTION'},label);
    names.push(label);
  }finally{obj[key]=good;}
};
try{
  const plans=Object.fromEntries(modes.map(k=>[k,plan(lab,k)]));
  const route=()=>walk(lab,a,plans.swing),arc=()=>release(lab,a,h);
  const late=()=>release(lab,l,h),held=()=>release(lab,h,h),drop=()=>release(lab,d,h);
  const matched=()=>together(all),image=()=>eyes(a,join(dir,'swing'));
  const impact=()=>contact(dir,a,41);
  eq(route(),audit.swing.route);eq(arc(),audit.swing.result);
  eq(late(),audit.late.result);eq(held(),audit.hold.result);eq(drop(),audit.drop.result);
  eq(matched(),audit.common);eq(await image(),audit.swing.pixels);eq(await impact(),audit.impact.swing);
  const script=a.requests.find(r=>r.hash===a.served);
  await fail('other script',route,script,'hash','f'.repeat(64));
  await fail('extra request',route,a,'requests',[...a.requests,script]);
  await fail('no title',route,a.initial,'phase','night');
  await fail('automatic player',route,a.first,'brain','bot');
  await fail('early start',route,a.menu[1].controls.right.buttons,0,1);
  await fail('wrong light hand',route,at('offer'),'light','left');
  await fail('missing movement',route,at('travel').controls.left,'axes',[null,null,0,0]);
  await fail('skipped stride',route,at('travel').game,'steps',68);
  await fail('sprint on wrong step',route,at('travel').wish,'pace','run');
  await fail('placement instead of walk',route,at('approach').game,'x',11.3);
  await fail('hand grip not squeezed',route,at('taken').controls.left.buttons,1,0);
  await fail('out of reach accepted',route,at('far'),'canTake',true);
  await fail('different offer',route,at('offer'),'prompt',['Paint tins']);
  await fail('other object',route,at('taken').item,'code','N7');
  await fail('centre used as base',route,at('taken').item,'y',at('taken').carrier.at[1]);
  await fail('glove overstates height',route,at('aim-3').heldAt,1,2);
  await fail('lost one eye',route,at('at-41'),'views',1);
  await fail('wrong head turn',route,at('turned').head,'yaw',0);
  await fail('clock skipped',route,at('at-12'),'clock',at('at-12').clock+1);
  await fail('another object bumped',route,tick(a,900).input,'bumps',[0]);
  await fail('another approach',matched,frame(h,'far').game,'z',0);
  await fail('grip camera differs',matched,frame(h,'at-12').head,'x',-5);
  const t=at('at-3').thrown;
  await fail('origin is palm',arc,t,'foot',t.from);
  await fail('stale hand',arc,t,'from',at('aim-3').left);
  await fail('wrong body step',arc,tick(a,1110).item,1,t.foot[1]);
  const {x,y,z}=at('at-3').item;
  await fail('first drawing is first step',arc,tick(a,1110),'item',[x,y,z]);
  await fail('held thing jumps',arc,frame(h,'at-3').item,'y',t.from[1]);
  await fail('held grip releases later',held,tick(h,1140),'holding',-1);
  await fail('shorter arc',arc,t,'speed',4);
  await fail('different direction',arc,t,'dir',[5,1,0]);
  await fail('cut off in air',arc,at('at-40').item,'air',false);
  await fail('wrong landing',arc,at('at-41').item,'x',audit.swing.result.hand.prediction[0]);
  await fail('contact without pieces',arc,at('at-41').item,'pieces',null);
  await fail('moved shards',arc,at('at-45').item.pieces.at,0,0);
  await fail('pickup after breaking',arc,at('settled'),'canTake',true);
  const event=tick(a,1155),cue=event.sounds.find(e=>e.what==='landed');
  await fail('impact cue missing',arc,event,'sounds',[]);
  await fail('impact twice',arc,event,'sounds',[...event.sounds,cue]);
  await fail('early sound',arc,tick(a,1140),'sounds',[cue]);
  await fail('wrong noise radius',arc,event.loud[0],'r',24);
  await fail('another noise event',arc,event.events[0],'what','N7');
  await fail('throw absent from rules',arc,event.input,'throws',[]);
  await fail('noise on closed grip',held,tick(h,1155),'sounds',[cue]);
  await fail('fall called stopped in air',drop,frame(d,'at-25').item,'air',false);
  await fail('no drop contact',drop,frame(d,'at-29').item,'y',.01);
  await fail('late pose gives speed',late,frame(l,'at-12').thrown,'speed',t.speed);
  await fail('stale history not cleared',late,frame(l,'at-12').thrown,'over',.1);
  const f=a.views.find(r=>r.label==='at-41');
  await fail('eyes reversed',image,f,'gl',[...f.gl].reverse());
  await fail('one eye over both',image,f,'gl',[f.gl[0],f.gl[0]]);
  await fail('wrong step on picture',image,f,'step',1149);
  await fail('other pixels',image,f.image,'rgb',a.views[0].image.rgb);
  await fail('motion during impact',impact,at('at-41').rig,'z',9);
  const tape=JSON.parse(read('tools/lib/dock-throw-inputs.json'));
  eq(tape,encode(all));for(const mode of modes)decode(tape,mode);
  await fail('different control stream',()=>decode(tape,'swing'),tape.tails,'swing',
    {...tape.tails.swing,rows:tape.tails.hold.rows});
  eq([passes(-1),passes(.15),passes(.15-Number.EPSILON),passes(NaN),passes(Infinity)],
    [false,false,true,false,false]);
  eq([onFloor({air:true,y:0}),onFloor({air:false,y:.01}),onFloor({air:false,y:0})],[false,false,true]);
  eq(digest(all),before);eq(arc(),audit.swing.result);
  console.log('R490 refusals',names.length,digest(names),JSON.stringify(names));
}finally{await lab.close();}
