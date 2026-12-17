// R421, second title. A real browser key held through a catch is not a new start.
// This uses the existing catchlook setup: stand the guard, advance the first wake
// and hold the clock for stills. Never write a phase, night, title or input.
import q from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
const {BODY_PER_RULE}=await import(resolve('src/core/time.js'));
const {openPage,openSite,framesCtx,framesOf,setSetting,isFree,clearWalk,rules,stepsFor}=
  await import(resolve('tools/play-lib.mjs'));
import sharp from 'sharp';
// The result line moves "Click to start" directly over the centre in a
// 1280 by 720 window. Its letters can be brighter than the actual dot.
// Compare the second office to a positive control in this same run instead.
async function compareOffice(dir,tag,{width,height}){
  const read=async name=>{
    const {data,info}=await sharp(dir+'/'+name+'.png').removeAlpha().raw().toBuffer({resolveWithObject:true});
    q.deepEqual([info.width,info.height,info.channels],[width,height,3]);
    return data;
  };
  const [first,title,office]=await Promise.all(['office','returned',tag].map(read));
  const floor=[216,210,196].map(v=>Math.floor(.55*v)-1);
  let toOffice=0,toTitle=0;const across=new Set(),dot=[];
  for(let y=0,i=0;y<height;y++)for(let x=0;x<width;x++,i+=3){
    const d=Math.max(Math.abs(x+.5-width/2),Math.abs(y+.5-height/2));
    if(d<1){
      for(let k=0;k<3;k++){
        q(first[i+k]>=floor[k]&&office[i+k]>=floor[k],'aiming dot missing');
        dot.push(office[i+k]);
      }
    }
    if(d<=4)continue;
    if(y===height/2)across.add(office.readUIntBE(i,3));
    for(let k=0;k<3;k++){
      toOffice+=Math.abs(office[i+k]-first[i+k]);
      toTitle+=Math.abs(office[i+k]-title[i+k]);
    }
  }
  q.equal(dot.length,12);q(across.size>1,'flat field outside the aiming dot');
  q(toOffice<toTitle,'picture not closer to the starting office than the title');
  return {dot,rowColours:across.size,toOffice,toTitle};
}
const {positionals,values:{before,dist,tier}}=parseArgs({
  allowPositionals:true,options:{before:{type:'boolean',default:false},dist:{type:'boolean',default:false},
    tier:{type:'string',default:'quest'}}
});
const [tag,rev,key]=positionals;
q.equal(positionals.length,3);
q(/^[a-zA-Z0-9-]+$/.test(tag)&&/^[a-f0-9]{7,40}$/.test(rev));
q(['Enter','Space'].includes(key));q(['desktop','quest'].includes(tier));
const [id,seed]=key==='Enter'?['lamp',2]:['listener',1];
const dir=resolve('out/work/title-return-'+tag);
mkdirSync(dir);
const r={rev,key,tier,dist,seed,id,before,images:{},states:{},places:[],errors:[],pass:false,reproduced:false};
const save=()=>writeFileSync(dir+'/report.json',JSON.stringify(r,null,2)+'\n');
setSetting(tier);
const ctx=await openSite({dist});
try {
  const P=await openPage(framesCtx(ctx),seed,'sheet',{tune:'hidden'}),F=framesOf(P);
  const {page,G,info}=P;
  r.errors=P.errors;r.commit=info.commit;q.equal(info.commit,rev);q.equal(info.tier,tier);
  console.log('Opened',info.commit,id,tier,'at',P.size);
  await G(key=>{
    window.__repeatLog=[];
    for(const type of ['keydown','keyup'])addEventListener(type,e=>{
      if(e.code!==key)return;
      const g=window.__game,s=g.screen(),n=g.night();
      window.__repeatLog.push({type,code:e.code,repeat:e.repeat,trusted:e.isTrusted,focused:document.hasFocus(),
        phase:s.phase,title:s.title,night:n.night,step:n.step,pictures:g.clock().pictures});
    },true);
  },key);
  const state=async label=>{
    const s=await G(()=>{
      const g=window.__game,v=g.screen(),n=g.night();
      // A remembered line off-screen or underneath a cover is not a visible result.
      const line=v.title&&v.last&&[...document.querySelectorAll('div')].find(e=>e.childElementCount===0&&e.textContent===v.last);
      const box=line&&line.getBoundingClientRect();
      const resultVisible=!!(box&&box.width>0&&box.height>0&&box.left>=0&&box.top>=0&&box.right<=innerWidth&&box.bottom<=innerHeight&&
        line.checkVisibility({opacityProperty:true,visibilityProperty:true})&&document.elementFromPoint(box.x+box.width/2,box.y+box.height/2)===line);
      return {phase:v.phase,title:v.title,line:v.last,black:v.black,settings:v.settings?.open,resultVisible,
        instant:window.__frames.v,rate:window.__frames.inc,starts:v.starts,
        number:n.night,step:n.step,room:n.player?.room,catch:n.caught,body:g.clock().steps,pictures:g.clock().pictures,
        focused:document.hasFocus(),hidden:document.hidden};
    });
    r.states[label]=s;r.events=await G(()=>window.__repeatLog);save();
    console.log(label,s.phase,s.number,s.step,s.catch?.since??'',s.line??'');
    q(s.focused&&!s.hidden);return s;
  };
  const picture=async label=>{
    await F.wait(3);
    const s=await state(label);
    const buf=await page.screenshot({path:dir+'/'+label+'.png',timeout:90000});
    r.images[label]=createHash('sha256').update(buf).digest('hex');
    const v=await G(()=>({phase:window.__game.screen().phase,body:window.__game.clock().steps,
      step:window.__game.night().step,instant:window.__frames.v,rate:window.__frames.inc}));
    q.equal(s.rate,0);q.equal(v.rate,0);q.equal(v.instant,s.instant);q.equal(v.step,s.step);
    q.equal(v.body,s.body);q.equal(v.phase,s.phase);save();return s;
  };
  // Start with a genuine click. Use the measured rule step, not a wall timer, to locate the first chase.
  await F.wait(3);q((await P.screen()).title);
  q(await P.start(),'start from a visible title');
  await F.pace(0);
  const office=await picture('office');
  q(office.room==='office'&&office.phase==='night'&&office.number===1);
  await P.put(59.05,2.75,59.05,1.75);
  await G(()=>window.__game.set('wakes.0',1));
  await page.setViewportSize({width:320,height:180});
  await F.pace(rules.dt);
  const wake=await P.until((s,id)=>s.creatures.some(c=>c.id===id&&c.awake),id,stepsFor(rules.wakeWait+12),0);
  q(wake,'first creature did not wake');r.wakeAt=wake.step;
  await P.steps(stepsFor(3));
  await F.pace(0);await F.holdAt('caught');
  const at=async distance=>{
    const a=await P.record((await P.stepNow())-2);
    const me=n=>n.creatures.find(c=>c.id===id),p=me(a[0]),b=me(a.at(-1));
    const dx=b.x-p.x,dz=b.z-p.z;
    for(let k=0;k<24;k++){
      const angle=(Math.hypot(dx,dz)>.05?Math.atan2(dz,dx):0)+(k%2?-1:1)*Math.ceil(k/2)*Math.PI/12;
      const x=b.x+Math.cos(angle)*distance,z=b.z+Math.sin(angle)*distance;
      if(isFree(x,z)&&clearWalk(b.x,b.z,x,z,.05))return [x,z,b.x,b.z];
    }
  };
  for(const distance of [2.5,1.5,.8]){
    const pos=await at(distance);if(!pos)continue;
    await P.put(...pos);r.places.push({distance,pos});save();
    if(id==='listener')await page.keyboard.down('KeyW');
    const go=await F.go(80,.1);
    if(id==='listener')await page.keyboard.up('KeyW');
    if(go.held)break;
  }
  q(await F.held(),'no catch in fixture');
  await page.setViewportSize(P.size);
  const caught=await picture('caught');
  q(caught.phase==='caught'&&caught.number===1&&caught.catch?.who===id);
  const c=rules.stage.catch;
  const target=c.turn+c.face*(1+c.gutter)/2;
  for(let i=0;i<6;i++){
    const f=(await P.night()).caught;q(f&&!f.black);
    if(f.since>=target-.02)break;
    await F.on(Math.min(.25,target-f.since));
  }
  const face=await picture('close');
  q(face.catch.k===1&&face.catch.beam&&!face.catch.black);
  await page.keyboard.down(key);
  q.equal((await state('down')).phase,'caught');
  await F.holdAt('title');q((await F.go(Math.ceil((c.turn+c.face+c.black)/.2)+3,.2)).held);
  const title=await picture('returned');
  q(title.title&&title.phase==='title'&&title.number===1&&title.line.startsWith('Night 1:')&&title.line.includes('caught'));
  q.equal(r.events.length,1);
  // Disarm the automatic hold. Otherwise F.go returns immediately with
  // its increment still live; a screenshot may straddle multiple ticks.
  await F.holdAt(null);
  const advance=async count=>{
    const result=await F.go(count,rules.dt);
    q(!result.held&&result.pictures===count);
    q.equal(await G(()=>window.__frames.inc),0);
  };
  await page.keyboard.down(key); // same physical key, deliberately no intervening up
  // The camera pans behind the result with body time. Compare each key edge
  // at exactly the same game instant, then advance time separately.
  const repeat=await picture('repeat');
  const [initial,held]=r.events;q.equal(r.events.length,2);
  q(initial.trusted&&initial.focused&&initial.type==='keydown'&&!initial.repeat&&initial.phase==='caught');
  q(held.trusted&&held.focused&&held.type==='keydown'&&held.repeat&&held.title&&held.phase==='title');
  q.equal(repeat.phase,before?'night':'title');
  await advance(3);
  const after=await picture('held');
  await page.keyboard.up(key);
  const up=await picture('up');
  await advance(2);
  const released=await state('released');
  q.equal(r.events.length,3);q(r.events[2].trusted&&r.events[2].type==='keyup');
  if(before){
    q(after.phase==='night'&&after.room==='office'&&after.number===2&&after.step>0);
    q(released.number===2&&released.step>after.step);
  }else{
    for(const s of [title,repeat,after,up,released]){
      q(s.title&&s.phase==='title'&&s.line===title.line&&s.number===1&&s.step===title.step);
      q(s.resultVisible&&s.starts?.key&&s.starts?.click&&!s.settings&&s.black===0);
    }
    for(const [a,b] of [['returned','repeat'],['held','up']]){
      q.equal(r.states[a].instant,r.states[b].instant);
      q.equal(r.states[a].body,r.states[b].body);
      q.equal(r.images[a],r.images[b],'result changed under '+b+' with time stopped');
    }
    q.equal(after.body-repeat.body,3*BODY_PER_RULE);
    q.equal(released.body-up.body,2*BODY_PER_RULE);
    for(const e of r.events.slice(1))q(e.focused&&e.title&&e.night===1&&e.step===title.step);
    console.log('Same instant, matching pictures on repeat and release. Result held for five clock advances.');
    await page.keyboard.press(key);await advance(3);
    const fresh=await picture('new');
    q(fresh.phase==='night'&&fresh.room==='office'&&fresh.number===2&&fresh.step>0);
    q.equal(r.events.length,5);
    const [down,release]=r.events.slice(3);
    q(down.trusted&&down.focused&&!down.repeat&&down.type==='keydown'&&down.title&&down.night===1&&down.step===title.step);
    q(release.trusted&&release.focused&&!release.repeat&&release.type==='keyup'&&release.night===2&&release.phase==='night');
    await advance(2);
    const settled=await state('settled');
    q(settled.phase==='night'&&!settled.title&&settled.number===2&&settled.step>fresh.step&&settled.room==='office');
    q.equal(r.events.length,5);
  }
  r.pixels=await compareOffice(dir,before?'held':'new',P.size);
  q.deepEqual(P.errors,[]);
  r.reproduced=before;r.pass=!before;save();
  console.log(before?'REPRODUCED: a repeat started a new night':'PASS: release and fresh press required',key);
} finally {save();await ctx.close();}
