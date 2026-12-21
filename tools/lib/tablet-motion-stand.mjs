// R506. Two controls, not playthroughs. One stand per new page. J4 has
// an accelerated first job and delayed wakes, as in valve-free-live. H21
// is the first refusal from shut-spot-live, including the same head nod.
// node tools/lib/tablet-motion-stand.mjs left|right|rail FRESH_DIRECTORY
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {installHand} from '../xrfixdo.mjs';
import {map,rules,hz,per,hash} from './listener-walk.mjs';
import {probeCode} from './tablet-motion-observer.mjs';
import {record} from './tablet-motion-live.mjs';

const eq=assert.deepEqual,json=f=>JSON.parse(read(f));
export function setup(mode){
  assert(['left','right','rail'].includes(mode));
  const rail=mode==='rail',hand=rail?'left':mode,light=hand==='left'?'right':'left';
  const eye=rules.hand.eye,base={mode,hand,light,eye,hz,per};
  eq([hz,per,eye],[60,15,json('config/measure.json').probe.eye]);
  if(rail){
    const h=map.hides.find(h=>h.code==='H21'),dx=h.x-h.ex,dz=h.y-h.ey,l=Math.hypot(dx,dz);
    eq([h.name,h.blocked],['Cloakroom rail','rail empty']);
    return {...base,pose:[h.ex-.4*dx/l,h.ey-.4*dz/l,Math.atan2(-dx,-dz)*180/Math.PI,0],
      centre:[h.ex+.51*dx,1.05,h.ey+.51*dz]};
  }
  const j=map.jobs.find(j=>j.code==='J4'),wheel=json('data/props.json').valve_wheel;
  const {x,y,z}=wheel.place.find(b=>b.code===j.code);
  const part=json('data/rooms.json').storage.own_things.find(b=>b.code===j.code).move[0];
  const radius=Math.hypot(...part.grip),travel=part.from-part.to;
  eq([j.x,j.y,j.secs,j.loud,part.body,part.axis,radius,travel,x,y,z],
    [16.4,.9,6,true,'valve_wheel','z',.146,120,16.4,1.25,.39]);
  assert(Math.hypot(j.wx-j.x,j.wy-j.y)<=rules.hand.use);
  const pitch=Math.atan2(y-eye,Math.hypot(x-j.x,z-j.y))*180/Math.PI;
  return {...base,pose:[j.x,j.y,0,pitch],centre:[x,y,z],radius,travel,first:2,
    wakes:rules.wakes.map(()=>rules.night+1),wheel:wheel.sha256};
}

// The warning has no timer glyphs. Use the same upload check to omit
// only this warning, on the inspection redraw, not the moving image.
function noticeCode(){
  let js=probeCode();
  const a=js.indexOf('function separate('),b=js.indexOf('const cams=',a);
  assert(a>0&&b>a);
  js=js.slice(0,a)+function separate(renderer,mode){
    const {width:w,height:h}=source;
    const bytes=source.getContext('2d').getImageData(0,0,w,h).data;
    let n=0,l=w,t=h,r=0,b=0;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(bytes[4*(y*w+x)+3]){
      l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x+1);b=Math.max(b,y+1);n++;
    }
    const text=q.ink.join(' ');
    check(n&&/^Cloakroom rail: rail empty\.?$/.test(text)&&mode==='notice','wrong refusal');
    const parts=[{key:mode,text,n,box:[l,t,r,b]}];omit(renderer,parts,w,h);
    return {size:[w,h],parts};
  }.toString()+'\n'+js.slice(b);
  const once=(from,to)=>{
    eq(js.split(from).length,2);js=js.replace(from,to);
  };
  once("want==='action'||want==='seconds'","want==='notice'");
  once(String.raw`/\(\d+\.\d s\)$/.test(t.words.prompt??'')`,"!!t.words.prompt");
  once("['action','seconds','restored']","['notice','restored']");
  return js;
}

async function atStand(opts,start){
  const {mode,hand,light,eye,hz,per,pose,centre,first,wakes,radius,travel}=opts;
  const rail=mode==='rail',X=window.__gameXR,G=window.__game,F=window.__fx,H=window.__headset;
  const C=H.controllers[hand],B=H.controllers[light],shots=[],log=[],events=[];
  const check=(ok,s)=>{if(!ok)throw Error('R506 '+s);};
  const set=(c,key,v)=>c.setButtonValueImmediate(key,v),tab=hand==='left'?'x-button':'a-button';
  const buttons=c=>c.inputSource.gamepad.buttons.map(b=>b.value);
  const aim=(yaw=0,pitch=0)=>{
    const y=yaw*Math.PI/360,p=pitch*Math.PI/360;
    H.quaternion.set(Math.cos(y)*Math.sin(p),Math.sin(y)*Math.cos(p),-Math.sin(y)*Math.sin(p),Math.cos(y)*Math.cos(p));
  };
  let session=null;
  X.hold(true,per);
  if(!rail){X.rules.wakes=wakes;Object.assign(X.rules.jobs,{first,jitter:0});}
  H.position.set(0,eye,0);aim();
  for(const [side,c] of Object.entries(H.controllers)){
    c.position.set(side==='left'?-.24:.24,eye-.42,-.24);c.quaternion.set(0,0,0,1);
  }
  G.onSounds((sounds,told,s)=>{
    session=s;
    const f=s.night.jobs.find(j=>j.code==='J4');
    events.push(structuredClone({step:s.body.state.steps,t:s.night.t,work:f?.prog,fixedAt:f?.fixedAt,
      buttons:buttons(C),other:buttons(B),events:told.filter(e=>e.job==='J4'),
      audio:sounds.filter(o=>o.job==='J4').map(o=>o.what)}));
  });
  const title=await X.after(Math.ceil(hz*X.numbers.words.startAfter)+per);
  check(title.presenting&&title.phase==='title'&&title.views===2,'title');
  set(B,'trigger',1);await X.after(1);set(B,'trigger',0);const entry=await X.after(1);
  check(entry.phase==='night'&&entry.settings.light===light&&entry.game.torch,'assignment');
  const opening=G.night(),motion=start();
  let body=null,calls=null,point=null,sweep=null,wanted=null;
  if(rail)check(opening.hides.shut.includes('H21'),'rail open');
  else{
    X.hold(true,hz);await X.after(first*hz);
    check(F.fault('J4')?.fixedAt<0&&G.night().faults.length===1,'not the burst pipe');
    const matches=[...window.__motionScenes].map(s=>s.getObjectByName('valve_wheel@J4')).filter(Boolean);
    check(matches.length===1,'wheel count');body=matches[0];
    const mesh=body.children[0],after=mesh.onAfterRender;
    check(body.children.length===1&&mesh.geometry.index.count===780,'wheel shape');
    mesh.onAfterRender=function(renderer,s,camera){
      if(calls&&renderer.xr.enabled)calls.push(renderer.xr.getCamera().cameras.indexOf(camera));
      after.apply(this,arguments);
    };
  }
  X.hold(true,1);check(await F.stand(...pose),'stand');F.light(...centre);
  if(rail)await F.hand('grip',...centre);
  else{
    const p=F.piece('J4');
    check(p.real&&!p.drawn&&p.parts[0].kind==='wheel'&&p.parts.length===1,'not real wheel');
    check(Math.abs(p.r-radius)<1e-6&&Math.hypot(...p.centre.map((x,i)=>x-centre[i]))<1e-6,'wheel changed');
    point=a=>F.rim(p,p,(hand==='left'?-90:90)+a);
    wanted=point(0);sweep=0;await F.hand('grip',...wanted);
  }
  async function take(label,n=1,save=true){
    const prev=X.hold(true,n);
    if(save)motion.arm('moving');
    if(body)calls=[];
    const [s,img,gl]=await Promise.all([X.after(n),save?X.picture('image/png'):null,save?X.probe():null]);
    const draw=save?motion.take(s):null,submitted=calls;calls=null;
    const a=G.night(),sc=G.screen(),b=session.body.state,i=log.length;
    check(s.presenting&&s.views===2&&s.phase==='night'&&!sc.black&&s.game.steps===b.steps&&
      s.game.steps===prev.game.steps+n&&s.step===prev.step+n,'draw '+label);
    const job=body?F.piece('J4',s):null;
    const wheel=body?{sweep,wanted,job,mesh:body.rotation.z*180/Math.PI,submitted,
      grips:G.things().grips.filter(g=>g.code==='J4'),fault:F.fault('J4')}:null;
    const r=structuredClone({i,label,n,game:s.game,clock:s.step,count:s.counts.pictures,rule:a.step,t:a.t,
      room:a.player.room,focus:b.focus?.o.code??null,open:b.focus?.open??null,raw:b.prompt,
      text:b.said,about:b.saidAbout,until:b.saidUntil,screen:sc.prompt,said:sc.said,
      switched:s.wish.tablet,buttons:buttons(C),other:buttons(B),wish:s.wish,use:!!s.intent?.use,
      light:s.settings.light,hand:s.fix.hand?.grip,lamp:s.fix.right?.grip,pose:s.rig,
      lines:s.words.promptLines,prompt:s.words.prompt,board:s.words.at.prompt,
      inside:s.words.prompt?X.promptIn():null,tablet:sc.tablet,words:sc.tabletWords,eyes:s.tablet.eyes,
      onHand:s.hands.tabletOnHand,tiles:sc.tabletTiles,edge:s.way.cur?.code??null,wheel});
    log.push(r);
    if(save){
      for(const v of [img.state,gl.state])check(v.step===s.step&&v.counts.pictures===r.count&&v.game.steps===b.steps,'shift '+label);
      const live={frame:r.count,gl:gl.eyes,url:img.url,draw};
      const frames=[live,...await motion.compare(s)];
      shots.push({index:i,label,clock:r.clock,step:r.game.steps,frames});
      console.log('R506',mode,label,b.steps,r.game.tablet,r.tablet,r.prompt);
    }
  }
  const toggle=async label=>{set(C,tab,1);await take(label);set(C,tab,0);};
  if(rail){
    await take('before',2);
    set(C,'trigger',1);await take('press');set(C,'trigger',0);await take('refusal');
    await toggle('lift');
    for(let n=4;n<=44;n+=4)await take('rise-'+n,4,[4,12,24,44].includes(n));
    await take('held');aim(0,-27);await take('nod',3);aim();await take('return',3);
    await toggle('lower');await take('down',20);
    await toggle('again');await take('up',40);aim(120);await take('away',10);
    await toggle('lower-away');await take('clear-away',20);
    await take('last',3);await take('expiry');
    await toggle('late');aim();await take('back',3);await take('spent-facing',41);
    await toggle('lower-spent');await take('clear-facing',20);
    await toggle('late-again');aim(120);await take('spent-away',44);
    await toggle('lower-empty');await take('empty',20);aim();await take('look-back',3);
  }else{
    // A real squeeze and 24 steps around the rim. No replacement hoop,
    // second squeeze, repayment, synthetic fix or adjustment of the timer.
    await take('ready',2*per);await toggle('lift');
    for(const [i,n] of [3,4,4,4,4,12].entries())await take('rise-'+i,n);
    set(C,'squeeze',1);await take('grip');
    const turn=async j=>{
      sweep=j*travel/24;wanted=point(sweep);F.put('grip',...wanted);
      await take('turn-'+j,12,j===1||j===2||j===12||j===24);
    };
    await turn(1);
    // Capture a rule boundary, not an assumption about the emulated
    // frame rate. Keep every actual count if the grip does not pay here.
    for(let j=0;j<10&&F.fault('J4').worked<.5;j++)await take('wait-'+j,3,false);
    await take('inspect');await toggle('lower');
    for(const [i,n] of [1,2,3,3,3,3,1,4].entries())await take('fall-'+i,n);
    for(let j=2;j<=24;j++)await turn(j);
    for(let j=0;j<35&&F.fault('J4').worked<6;j++)await take('last-'+j,3,false);
    await take('finish',3);set(C,'squeeze',0);await take('released',2*per);
    await toggle('relift');await take('checked',45);
  }
  return {device:H.name,log,shots,opening,events,stop:null,cams:await motion.finish(),final:G.night()};
}
export function control(mode){
  const opt=setup(mode),rail=mode==='rail';
  const query={mode:'live',tier:'quest',seed:1,xrlight:opt.light,sound:0};
  const code='('+atStand.toString()+')('+JSON.stringify(opt)+',()=>'+(rail?noticeCode():probeCode())+')';
  return {mode,query,eye:320,code,commands:hash(opt),slot:'xr'+mode[0].toUpperCase()+mode.slice(1),
    prepare:async page=>{
      await installHand(page,opt.eye,opt.light==='left');
      await page.click('#enter-vr');
      await page.waitForFunction(()=>window.__gameXR.state().presenting,null,{timeout:120000});
    }};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);assert(out&&!extra.length);
  const v=await record({...control(mode),out});
  console.log('Counts',JSON.stringify(v.log.map(r=>[r.label,r.game.steps,r.wheel?.fault.worked,r.until])));
}
