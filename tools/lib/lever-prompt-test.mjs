// R483. Change copies in memory. A refusal must come from the relevant
// reader, not from the file hash, a thrown TypeError or a previous mutation.
// node tools/lib/lever-prompt-test.mjs ORIGINAL GAME REPORT CONTROL RIGHT LEFT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {receipt} from './inset-saved.mjs';
import {digest} from './locker-night.mjs';
import {walk} from './plant-xr-steps.mjs';
import {checks} from './plant-xr-check.mjs';
import {pairs,verifyShot,replay} from './plant-xr-replay.mjs';
import {inspect,load,menu,timeline,lever,cover,compare} from './lever-prompt-check.mjs';
const [original,game,report,control,right,left,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,refused=[];
eq(extra,[]);
const audit=await inspect(original,game,control,right,left);
receipt('read',report,audit,'Lever prompt');
const old=load(original,control).v,proof=digest(old),plan=walk();
const row=(v,k)=>{const found=v.rows.filter(r=>r.label===k);eq(found.length,1);return found[0];};
for(const [light,other,dir,opposite] of [['right','left',right,left],['left','right',left,right]]){
  const v=load(game,dir,light).v,start=digest(v),seen=audit[light];
  const at=k=>row(v,k),shot=k=>v.shots.find(s=>s.label===k),beat=k=>v.beats[at(k).rule-1];
  const path=()=>timeline(v,old,light),fix=()=>lever(v,old,light),board=()=>menu(v,light);
  const tablet=()=>checks.tablet(v,plan),hide=()=>cover(v,light),night=()=>replay(v);
  const same=async()=>{
    eq([digest(v),digest(old)],[start,proof]);eq(night(),seen.night);
    eq(await pairs(v,dir),seen.photos);
    const checked=compare(v,old,light);
    for(const [k,x] of Object.entries(checked))eq(x,seen[k],k);
  };
  async function check(name,test){
    const id=light+': '+name;
    assert(!refused.includes(id));
    await assert.rejects(async()=>test(),{code:'ERR_ASSERTION'},id);
    refused.push(id);
  }
  async function bad(name,test,obj,k,value){
    assert(Object.hasOwn(obj,k),name);
    const saved=obj[k];assert.notDeepEqual(saved,value,name);
    try{obj[k]=value;await check(name,test);}finally{obj[k]=saved;}
  }
  // A perfectly consistent lie in all four reports must still fail.
  async function words(name,k,line){
    const r=at(k),i=v.rows.indexOf(r);
    await bad(name,path,v.rows,i,{...r,prompt:line,game:{...r.game,prompt:line},
      lines:[line],words:[line]});
  }
  await same();
  await bad('different incoming setting',board,v.query,'xrlight','left');
  await bad('wrong lamp at start',board,at('start'),'light',other);
  await bad('no start trigger',board,at('start').right.buttons,0,0);
  if(light==='left'){
    const change=k=>v.menu.find(r=>r.label===k);
    await bad('menu skipped',board,v,'menu',[]);
    await bad('missing navigation',board,change('down-4').left.axes,3,0);
    await bad('wrong setting changed',board,change('swap').board.row,'key','turn');
    await bad('no trigger to change hands',board,change('swap').right.buttons,0,0);
    await bad('setting changed twice',board,change('swap-up').board,'changes',2);
    await bad('no B to close',board,change('close').right.buttons,5,0);
    await bad('still in settings',board,change('close-up').board,'open',true);
  }
  await words('old panel instruction','warning',row(old,'warning').prompt);
  await words('names the lamp hand','warning',at('warning').prompt.replace(other,light));
  await words('spurious button','take','Press A: '+at('take').prompt);
  await words('missing clock','rest',at('rest').prompt.split(' (')[0]);
  await words('reset on release','let-go',at('warning').prompt);
  await words('countdown runs while stalled','still',at('lift').prompt);
  await words('old text at retake','retake',row(old,'retake').prompt);
  await words('instruction after repair','green',at('lift').prompt);
  await words('wrong hiding grip','inside',at('inside').prompt.replace(/^\w+/,light));
  await bad('second line',path,at('lift'),'lines',[at('lift').prompt,at('lift').prompt]);
  await bad('left eye lost words',path,at('warning').inside[0],'whole',false);
  await bad('right edge clipped',path,at('lift').inside[1].across,1,1.01);
  await bad('board failed fit',path,at('take').boardAt,'fits',false);
  await bad('wrong glove mirrored',path,at('still').mirrored,0,-at('still').mirrored[0]);
  await bad('gripped with light',path,at('take')[light].buttons,1,1);
  await bad('missed working grip',path,at('take')[other].buttons,1,0);
  await bad('no tablet button',path,at('check-list')[other].buttons,4,0);
  await bad('skipped turn',path,at('cabinet').right.axes,2,0);
  await bad('different route',path,at('hall').game,'x',at('hall').game.x+1);
  await bad('duplicate lever',fix,at('rest').piece,'drawn',true);
  await bad('lift without grip',fix,at('lift').piece.part,'held',false);
  await bad('stationary hand moved',fix,at('still')[other].pos,1,at('still')[other].pos[1]+.02);
  await bad('extra progress while still',fix,at('still').fault,'worked',.5);
  await bad('ignored release',fix,at('let-go').piece.part,'held',true);
  await bad('no retake',fix,at('retake').piece.part,'takes',1);
  await bad('unaligned flashlight',fix,at('lift').intent.beam.dir,1,-1);
  await bad('green without lift',fix,at('green').piece.part.handle,1,at('rest').piece.part.handle[1]);
  await bad('stale tablet',tablet,at('cleared').tabletWords.lines,1,at('alert').tabletWords.lines[1]);
  await bad('tablet missing in one eye',tablet,at('cleared').tabletEyes[1],'front',false);
  await bad('false pursuit',night,beat('still').awake[0],'mode','hunt');
  await bad('missing repair event',night,v.beats.find(b=>b.events.some(e=>e.type==='fixed')),'events',[]);
  await bad('early slide',hide,at('short'),'pulses',1);
  await bad('feet moved the grip',hide,at('slide-160').game,'x',at('slide-160').game.x-.16);
  await bad('hidden before request',hide,at('request').player,'hidden','H7');
  await bad('lamp still on in cover',hide,at('inside').player,'flashlight',true);
  const first=shot('warning');
  await bad('duplicate eye',()=>verifyShot(dir,first),first.gl,1,first.gl[0]);
  await check('other hand photograph',()=>verifyShot(dir,first,read(join(opposite,'warning.webp'))));
  await same();
}
console.log('R483 refusals',refused.length,digest(refused),JSON.stringify(refused));
