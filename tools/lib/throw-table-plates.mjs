// The drinks table: stereo views of the release and the actual landing.
// Only compare equal body steps as equal times. No retiming the hand,
// the lamp or the camera to line up two different breaks.
import assert from 'node:assert/strict';
import {readFileSync as read,existsSync} from 'node:fs';
import {join} from 'node:path';
import {sha} from './locker-night.mjs';
import {packed,solidGame,pins} from './comfort-release.mjs';
import {releaseLab} from './throw-contact.mjs';
import {inspectVisit} from './throw-sight.mjs';
import {album} from './throw-sheet.mjs';

const [w,out,mode,trial,second,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,parse=file=>JSON.parse(read(file));
assert(w&&out&&['--make','--read'].includes(mode)&&(!trial||trial==='compare')&&
  (!second||trial==='compare'&&second==='lobby')&&!extra.length);
eq(existsSync(out),mode==='--read');
const config=parse('config/showcase.json'),pages={},room='paintings';
const book={version:2,quality:config.status.jpgQuality,parents:{},pictures:[]};
const frame=(k,t)=>pages[k].s.views.find(v=>v.label===t);
const pose=(k,t)=>pages[k].s.trace.find(v=>v.label===t);
const cases=[
  ['old','trial330','contact331-old.json','ce4971c256f21dda1eabb5eb616f0ea081f6356c40d2e1b84abcb690baf608e0'],
  ['a','trial331','contact331-new.json','8335755df647a167c996b9e0d67073597d480931e0b53266e343f0946742ca01']
];
if(trial)cases.push(['new','trial332','contact332-new.json']);
for(const [name,dir,input,pin] of cases){
  const key=room+'-'+name,file=join(w,input),base=join(w,'visit332-'+name);
  const report=join(w,room+'332-'+name+'.json'),feet=join(w,'foot332-'+name+'.json');
  const lab=await releaseLab(join(w,dir));
  try{
    const foot=parse(feet),contact=parse(file),p=pages[key]=await inspectVisit(lab,file,base,room);
    const {s,verified}=p,{result:r,sight}=verified;
    eq(verified.game,lab.identity.game);eq(foot.identity,lab.identity);
    eq(JSON.parse(JSON.stringify(verified)),parse(report));
    eq(foot.fixed,sha(read(file)));if(pin)eq(sha(read(feet)),pin);
    eq(foot.floors,'e6e03826d04d0be5d3887768bb0e308d10d57635c259e078e95cf8c57b1429c0');
    const check=p.base=foot.rows.find(f=>f.name==='N26-left-wall');
    const row=p.row=contact.rows.find(f=>f.id===check.name);
    eq([r.id,r.code,r.mark,r.method,r.kind,r.hz,r.breaks],[room,'N26',487,'left','wall',60,true]);
    eq([check.base.length,check.hits,check.y,check.air],[10,row.skin.hits,row.last[1],row.air]);
    eq([s.events.length,s.events[0].step,r.floor,r.due],[1,row.due,row.floor,row.due]);
    eq([pose(key,'ready').offer,pose(key,'held').holding],[true,row.event.object.thing==='N26'?25:-1]);
    assert(pose(key,'held').prompt.includes('throw glasses'));
    eq(row.skin.forms.map(t=>t.id),['shatter','shatter_broken']);
    assert(pose(key,'before').air&&pose(key,'floor').pieces);
    eq([sight[0].step,sight[0].free,sight.at(-1).step],[487,[706,706],r.floor]);
    book.parents[key]={game:lab.identity.game,report:sha(read(report)),tape:r.receipt,surfaces:foot.fixed,
      footing:sha(read(feet)),base:check};
    if(name==='old'){
      eq(lab.identity.game,packed.game);
      eq([row.skin.witnesses[0].step,row.stop,r.floor,r.due],[503,507,525,526]);
      eq(sight.find(f=>f.label==='edge').free,[187,187]);eq(sight.at(-1).free,[0,0]);
    }else{
      const old=pages['paintings-old'];
      eq([row.start,row.gap,row.skin.forms],[old.row.start,old.row.gap,old.row.skin.forms]);
      for(const label of ['ready','held','release','early','edge']){
        const a=frame('paintings-old',label),b=frame(key,label);
        eq([a.step,a.head,a.rig],[b.step,b.head,b.rig]);
        if(label==='ready'&&name==='new'){
          // Record the sole discrepancy before pickup. No threshold, no
          // retouching: check each original byte in the two captures.
          eq(a.step,458);eq(pose(key,label),pose('paintings-old',label));
          const left=old.pixels.get(label),right=p.pixels.get(label),diff=[];
          eq([sha(left),sha(right)],[a.rgb,b.rgb]);
          eq([left.length,right.length],[1280*640*3,1280*640*3]);
          for(let j=0;j<left.length;j++)if(left[j]!==right[j])diff.push([j,left[j],right[j]]);
          const i=3*(258*1280+774);
          eq(diff,[[i,43,44],[i+1,42,43],[i+2,47,48]]);
        }else if(label!=='edge')eq(a.rgb,b.rgb);
      }
      if(name==='a'){
        eq(lab.identity.game,solidGame.game);
        eq(sight.at(-1).free,[432,432]);
        eq([row.stop,r.floor,r.due,row.skin.stages],[500,511,526,['fall','pieces']]);
        eq([check.y,check.base.slice(1).filter(x=>x===null).length,Math.round(check.gap*100)],[.9,6,90]);
      }else{
        assert(pins(lab.identity.game).solid.file.endsWith('.bin'));
        eq(sight.at(-1).free,[434,434]);
        eq([row.stop,r.floor,r.due,row.skin.stages],[494,511,526,[]]);
        eq([check.bad,check.base.filter(Boolean).length,Math.round(check.y*100)],[false,10,90]);
      }
    }
  }finally{await lab.close();}
}

const {sheet,save,gold,muted}=album(config,pages,book,741);
const k='paintings-old',a='paintings-a',b='paintings-new';
{
  const p=sheet();
  p.header('Paintings gallery','Left hand   /   Emulated VR');
  p.sample(k,'ready',86,'At the drinks table');
  p.sample(k,'held',201,'The left glove lifts the jar');
  p.sample(k,'release',171,'The grip opens');
  p.sample(k,'early',145,'Four steps into the throw');
  p.note('The prompt says “glasses”. The game still shows one jar.');
  await p.finish('Picking up and throwing the gallery jar with the left glove',
    'Both eyes of the emulator, from the pickup prompt to the first part of the throw in the original game. The single jar is a stand-in for the glasses.');
}
{
  const p=sheet();
  p.header('The table edge','Same throw   /   Emulated VR');
  p.sample(k,'edge',104,'Original   /   The jar cuts through plaster',muted);
  p.sample(a,'edge',104,'Trial A   /   Above the table');
  p.sample(k,'floor',68,'Original   /   The pieces are out of sight',muted);
  p.sample(a,'floor',68,'Trial A   /   The jar breaks at table height',gold);
  p.note('Trial A: 6 of 9 pieces lack support at their lowest points.');
  await p.finish('Gallery jar at the wall and at the break in the original and trial A',
    'The first two views show step 506. Each of the last two views shows its own break. Trial A leaves three pieces with 90 cm to fall and six without a level surface at their lowest points.');
}
if(trial){
  const p=sheet(),r=pages[b],n=r.base.base.slice(1).filter(Boolean).length;
  const cm=Math.round(100*r.base.y);
  p.header('Gallery landing','Trial B   /   Emulated VR');
  p.sample(b,'early',145,'After release');
  p.sample(b,'edge',104,'At the original wall check');
  p.sample(b,'before',68,'One step before the break');
  p.sample(b,'floor',68,'At the break',r.base.bad?gold:undefined);
  p.note('Break height: '+cm+' cm. A level surface under '+n+' of 9 pieces.');
  await p.finish('Gallery throw and the landing of the nine pieces in trial B',
    'A third run from the office with the same release. The jar breaks at step '+r.row.floor+', '+cm+' cm above floor level. The surface check finds support under '+n+' of 9 pieces.');
}
if(second){
  // The mouse starts from a different point. This is only the N29
  // right-hand control. Do not use its successful landing to clear N29.
  for(const [name,dir,input,pin] of cases.filter(([k])=>k!=='a')){
    const key=second+'-'+name,file=join(w,input),base=join(w,'visit332-'+name);
    const report=join(w,second+'332-'+name+'.json'),feet=join(w,'foot332-'+name+'.json');
    const lab=await releaseLab(join(w,dir));
    try{
      const foot=parse(feet),contact=parse(file),p=pages[key]=await inspectVisit(lab,file,base,second);
      const {s,verified}=p,{result:r,sight}=verified;
      eq(verified.game,lab.identity.game);eq(foot.identity,lab.identity);
      eq(JSON.parse(JSON.stringify(verified)),parse(report));
      eq(foot.fixed,sha(read(file)));if(pin)eq(sha(read(feet)),pin);
      const check=p.base=foot.rows.find(q=>q.name==='N29-right-wall');
      const row=p.row=contact.rows.find(q=>q.id===check.name);
      eq([r.id,r.code,r.method,r.kind,r.hz,r.mark,r.floor,r.due,r.breaks],
        [second,'N29','right','wall',60,302,340,346,false]);
      eq([check.base.length,check.hits,check.y,check.air],[2,row.skin.hits,row.last[1],39]);
      eq([r.floor,r.due,s.events.length,s.events[0].step],[row.floor,row.due,1,346]);
      eq([pose(key,'ready').offer,pose(key,'held').holding],[true,28]);
      assert(pose(key,'held').prompt.includes('throw coins'));
      eq([sight[0].step,sight[0].free,sight.at(-1).step],[302,[308,308],340]);
      book.parents[key]={game:lab.identity.game,report:sha(read(report)),tape:r.receipt,surfaces:foot.fixed,
        footing:sha(read(feet)),base:check};
      if(name==='old'){
        eq([row.skin.witnesses[0].step,row.stop,sight.at(-1).free],[305,312,[16,16]]);
      }else{
        const old=pages['lobby-old'];
        eq([row.start,row.gap,row.skin.forms],[old.row.start,old.row.gap,old.row.skin.forms]);
        eq([row.stop,row.skin.stages,check.bad,check.y],[303,[],false,0]);
        eq(sight.at(-1).free,[308,308]);
        assert(check.base.every(n=>n.startsWith('lobby_floor#')));
        eq(foot.rows.filter(q=>q.bad).map(q=>q.name),['N29-mouse-wall','N29-mouse-wall:-1','N29-mouse-wall:1']);
        for(const tag of ['ready','held','release','edge','floor']){
          const u=frame('lobby-old',tag),v=frame(key,tag);
          eq([u.step,u.head,u.rig],[v.step,v.head,v.rig]);
          if(u.step<=302)eq(u.rgb,v.rgb);
        }
      }
    }finally{await lab.close();}
  }
  const p=sheet();
  p.header('Lobby throw','Right hand   /   Emulated VR');
  p.sample('lobby-old','edge',112,'Original   /   The tray crosses the wall',muted);
  p.sample('lobby-new','edge',112,'Trial B   /   The tray stops short');
  p.sample('lobby-old','floor',112,'Original   /   Almost hidden by plaster',muted);
  p.sample('lobby-new','floor',112,'Trial B   /   On the Lobby floor');
  p.note('Same right-hand throw. Three mouse throws still fail here.');
  await p.finish('Lobby tray thrown with the right glove in the original and trial B',
    'The same right-hand release in both emulated eyes, compared at steps 311 and 340. Trial B stops the tray before the wall. The separate mouse releases still fail the landing check.');
}
save(out,mode,cases.length+Number(!!second));
