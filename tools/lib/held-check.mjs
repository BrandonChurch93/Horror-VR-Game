// R473. Specify intended actions in terms of a person's pulls, not the
// game's edge detector. The old failure signatures are opt-in witnesses.
import assert from 'node:assert/strict';
import {samples,changes} from './held-read.mjs';
import {titleCases,tabletCases,other} from './held-controls.mjs';
const eq=assert.deepEqual;
const label='The right stick turns the view';
const say=t=>t==='snap'?'in steps':'smoothly';
const flip=t=>t==='snap'?'smooth':'snap';
const near=(a,b,e=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<e,a+' vs '+b);

// These are deliberately independent switches. A partial fix may not
// claim a different regression is solved by matching the old release.
export const prior={selection:true,tablet:true,start:true};
export const corrected={selection:false,tablet:false,start:false};

function board(f,inks,hand,open,mode,writes,paint){
  const {settings:s,tag}=f;
  const kept=writes?{turn:mode}:{};
  eq([s.open,s.shown,s.mesh,s.sel,s.row],[open,open,open,0,
    open?{key:'turn',kind:'pick',label,value:say(mode),unsaved:false}:null],tag+' row');
  eq([s.light,s.active,s.reads,s.changes,s.writes,s.kept,s.unsaved,s.refused,s.save],
    [hand,mode,1,writes,writes,kept,{},0,'kept'],tag+' active and kept');
  eq([s.keys,s.stored],[+!!writes,writes?JSON.stringify(kept):null],tag+' browser');
  eq(s.now,{turn:mode,snap:30,smooth:90,edge:false,buzz:true,light:hand,seat:'standing'},tag+' settings');
  eq(s.paint,paint,tag+' redraw count');
  if(!open)return;
  const rows=inks[paint-1];
  assert(rows&&rows.every(([t,x,y])=>typeof t==='string'&&Number.isFinite(x)&&Number.isFinite(y)));
  eq(rows.slice(0,3).map(r=>r[0]),['Settings',label,say(mode)],tag+' painted words');
  assert(rows[2][1]>rows[1][1]&&rows[1][2]===rows[2][2]);
  eq(rows.at(-1)[0],'Kept in this browser for the next visit.');
  assert(rows.at(-2)[0].includes((hand==='right'?'Y':'B')+': put the board away.'));
}

// Follow the actual tablet spring one body step at a time. A camera can
// stop instantly while its slab is still falling through the picture.
function panel(f,hand,state){
  const {tag,game:g,tab:t}=f,{want,up,cam}=state;
  const visible=up>0;
  eq([f.wish.tablet,g.tablet,t.mesh,t.screen,t.visible],[want,want,visible,visible,visible],tag+' tablet');
  eq([g.cam,t.shown,t.tile],[cam,want?cam:-1,want?cam+1:null],tag+' selected camera');
  if(want){
    eq([t.words.camera,t.words.cameras,t.words.noPicture,t.words.jobs],[cam+1,9,null,[]],tag+' feed');
    if(cam===3)eq(t.words.name,'Sculpture court');
    assert(t.feeds>0);
  }else eq(t.words,null);
  const held=!['tab-up-gap','tab-gone-gap','tab-pose-gap'].includes(tag);
  eq([t.onHand,t.parent],[held,held?'xr tablet holder':''],tag+' tablet holder');
  eq(t.local,[0,-.02-(1-up)*.3,-.26],tag+' local height');
  near(t.tilt,-(1-up)*.9);
  assert(t.world.length===3&&t.world.every(Number.isFinite));
  if(held){
    if(up===0)state.down??=t.world;
    if(up===0)t.world.forEach((x,i)=>near(x,state.down[i]));
    if(up>0&&state.down)assert(t.world[1]>state.down[1],tag+' surface did not lift');
  }
  if(!visible)eq(t.eyes,null);
  else{
    eq(t.eyes.length,2);
    for(const eye of t.eyes){
      assert(eye.front&&Number.isFinite(eye.turned)&&Number.isFinite(eye.worst),tag+' behind eye');
      if(up>.99)assert(eye.worst<1,tag+' raised tablet clipped');
    }
    if(up>.99&&t.onHand){
      if(!state.rest)state.rest=t.world;
      t.world.forEach((x,i)=>near(x,state.rest[i],.001));
    }
  }
}

export function sequence(a,hand,mode,old=corrected){
  samples(a,hand,mode);
  const play=mode==='play',start=play?'start':old.start?'return':'pull';
  const {frames,history:{screen,inks}}=a;
  eq(screen,['title','night']);
  const tab={want:false,cam:0,up:0},writesAt=[],tabletAt=[];
  let open=false,turn='smooth',paint=0,night=false,steps=0;
  for(const [i,f] of frames.entries()){
    const {n,tag,side,gap,button,stick}=a.actions[i];
    const prev=open,previous=turn;
    if(tag===start)night=true;
    if(gap==='menu'||night)open=false;
    else if(button==='upper')open=!open;
    if(open&&stick)turn=stick===1?'snap':'smooth';
    else if(open&&(tag==='select'||tag.endsWith('-first')||tag.endsWith('-fresh')||
      (old.selection&&tag.endsWith('-gone-back')))){
      eq(button,'trigger');turn=flip(turn);
    }
    if(turn!==previous)writesAt.push(tag);
    if(open&&(!prev||turn!==previous))paint++;
    board(f,inks,hand,open,turn,writesAt.length,paint);
    const phase=night?'night':'title';
    eq([f.screen,f.phase,f.night],[phase,phase,+night],tag+' night state');
    near(f.head.y,1.62,1e-6);near(f.head.eyesApart,.063,1e-6);
    for(const v of [f.head,f.rig]){
      near(v.x,23);near(v.z,37.4);near(v.yaw,night?frames[0].game.yaw:180);
    }
    if(!night){
      eq([f.title,f.reads,f.game.steps,f.wish.tablet,f.game.tablet,f.tab.visible],
        [f.k,0,0,false,false,false],tag+' title');
      continue;
    }
    steps+=n;
    eq([f.seed,f.reads,f.game.steps,f.t],[83,steps,steps,steps?Math.floor((steps-1)/15)/4:0],tag+' clock');
    if(steps)eq(f.title,0);
    eq([f.game.x,f.game.z,f.game.speed,f.game.hidden,f.game.holding,f.game.crouch],
      [23,37.4,0,-1,-1,false],tag+' stationary');
    eq([f.game.phase,f.game.eye],['free',1.62],tag+' office');
    if(play){
      eq([f.light,f.game.torch],[true,true],tag+' flashlight at hand');
      if(steps)eq(f.ruleLight,true,tag+' rules flashlight');
    }
    if(!steps)continue;
    if(tag==='raise'||tag==='put'||tag.endsWith('-first')||tag.endsWith('-fresh')||(old.tablet&&tag==='tab-gone-back')){
      eq([button,side],['lower',other(hand)]);tab.want=!tab.want;tabletAt.push(tag);
    }
    if(/^cam[234]$/.test(tag)){assert(tab.want);eq(button,'upper');tab.cam++;}
    for(let j=0;j<n;j++){
      tab.up+=(Number(tab.want)-tab.up)/4;
      if(!tab.want&&tab.up<.01)tab.up=0;
    }
    panel(f,hand,tab);
  }
  eq(inks.length,paint);
  eq([steps,writesAt.length,tabletAt.length],play?[475,old.selection?26:22,old.tablet?13:12]:[old.start?120:60,3,0]);
  const by=t=>frames.find(f=>f.tag===t);
  const selections=[],tablets=[];
  if(play){
    for(const trigger of [other(hand),hand])for(const gap of titleCases){
      const st=which=>by(trigger+'-'+gap+'-'+which).settings;
      const r=[st('first'),st('back'),st('fresh')];
      selections.push({trigger,gap,values:r.map(t=>t.active),writes:r.map(t=>t.writes),board:r.map(t=>t.mesh)});
    }
    for(const gap of tabletCases){
      const at=tag=>by('tab-'+gap+'-'+tag);
      const r=[at('first'),at('back'),at(gap==='up'?'back':'wait'),at('fresh'),at('end')];
      tablets.push({gap,wish:r.map(f=>+f.wish.tablet),body:r.map(f=>+f.game.tablet),
        visible:r.map(f=>+f.tab.visible),tile:r.map(f=>f.tab.tile),height:r.map(f=>f.tab.world[1]),
        steps:r.map(f=>f.game.steps),feedDraws:r.map(f=>f.tab.feeds),
        eyes:r.map(f=>f.tab.eyes?.map(e=>e.worst)??null)});
    }
  }
  return {start,steps,writesAt,tabletAt,paint,selections,tablets,down:tab.down,raised:tab.rest};
}

// A held trigger can move a glove. Compare with a second draw with the
// same trigger down. In the title the head stays fixed, not on a sway.
export function checkPictures(visit,old=corrected){
  const {frames:f,rgb,meta:{mode,hand}}=visit;
  if(mode!=='play'){
    const report=changes(rgb('select'),rgb('held'));
    assert(report.every(c=>c.pixels>0));
    return {beforeAndHeld:report};
  }
  const result={};
  for(const trigger of [other(hand),hand]){
    const tag=(gap,key)=>trigger+'-'+gap+'-'+key;
    const snap=tag('plain','first'),smooth=tag('plain','fresh');
    const text=changes(rgb(snap),rgb(smooth));
    assert(text.every(c=>c.pixels>0));
    for(const gap of titleCases)for(const key of ['first','back','fresh']){
      const k=tag(gap,key),x=f[k];
      if(key==='back'&&gap==='menu'){assert(!x.settings.mesh);continue;}
      const expected=key==='back'&&gap==='up'?'left-up-back':x.settings.active==='snap'?snap:smooth;
      eq(x.raw,f[expected].raw,k+' rendered setting');
    }
    const actual=changes(rgb(tag('gone','first')),rgb(tag('gone','back')));
    eq(actual,old.selection?text:[{pixels:0,bounds:null},{pixels:0,bounds:null}]);
    result[trigger]={text,actual};
  }
  const photos=['first','gap','back','wait','end'].map(k=>'tab-gone-'+k);
  const pairs=photos.slice(1).map((k,i)=>({a:photos[i],b:k,difference:changes(rgb(photos[i]),rgb(k))}));
  for(const row of pairs)assert(row.difference.every(eye=>eye.pixels>0),row.a+' stale picture');
  return {...result,tablet:pairs};
}
