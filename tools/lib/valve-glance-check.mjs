// R645. Independently replay the controls with the same installed rules
// and props. Check both a CPU regression set and the managed captures.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {driver,schedule} from './valve-glance-live.mjs';
import {sha,hash,per,hz,rules,map} from './listener-walk.mjs';
import {apparatus} from './tree-xr-pipe.mjs';
import {engine} from './dock-throw-replay.mjs';
import {gl} from './xr-edge-pair.mjs';
import {manifest} from './valve-glance-stage.mjs';
import {game} from './topple-id.mjs';
const eq=assert.deepStrictEqual,clean=x=>JSON.parse(JSON.stringify(x)),deg=180/Math.PI;
const job=map.jobs.find(j=>j.code==='J4');
eq([job.secs,job.loud,hz,per,rules.dt],[6,true,60,15,.25]);
const near=(a,b,bound,label)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=bound,label+': '+a+' / '+b);
const start={phase:'title',night:0};

export function observe(v,p,expected={game,manifest}){
  const {log,interruption:hit,first:f,shots}=v;
  eq([v.stop,v.device,v.before,v.errors,v.failed,v.blocked],[null,'Meta Quest 3',start,[],[],[]]);
  eq([v.mode,v.eye,v.iwer,v.commands,v.query,v.program,v.summary.game,v.summary.manifest,v.script],
     [p.mode,p.eye,driver,hash(p.rows),p.query,p.program,expected.game,expected.manifest,v.summary.js]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,p.watchRail?p.query.seed:666,0,0,null,'office',[],null]);
  const ages=p.ages??[],active=p.rows.length;
  eq(!!hit,p.caught);eq(log.length,active+ages.length);
  if(ages.length)assert(hit&&hit.i===active-1&&p.catchDelay===0&&p.watchRail);
  eq(shots.map(s=>s.step),p.marks);
  const seen=new Map(shots.map(s=>[s.index,s]));eq(seen.size,shots.length);
  let k=-hz,count=log[0].count;
  const origin=log[2].clock;
  assert(origin>=hz&&count>0);
  for(const [i,r] of log.entries()){
    const tail=i-active,age=ages[tail],s=seen.get(i),at=p.mode+' packet '+i;
    const row=tail<0?p.rows[i]:{...p.rows.at(-1),n:age-(ages[tail-1]??0)};
    eq(r.controls,clean(row),at+' inputs');k+=row.n;
    if(tail<0)eq([i,Math.max(0,k)],[p.timeline[i].i,p.timeline[i].k],at);
    else eq([k,s.age],[p.last+age,age],at);
    if(tail<0)eq(s?.age,undefined,at);
    const caught=p.caught&&i>=active-1,step=caught?(p.watchRail?p.last:p.chase?2761:7291):Math.max(0,k);
    eq([r.i,r.clock,r.count,r.game.steps,r.asked,r.nightSteps,r.phase],
       [i,origin+k,count,step,step,step,i<2?'title':caught?'caught':'night'],at);
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
       ['VR sticks and hands','visible',true,2,2,'quest',p.query.xrlight],at);
    if(i>=2){
      const ticks=Math.ceil(step/per);
      eq([r.rule,r.t,r.result],[ticks-Number(caught),Math.max(0,ticks-1)*rules.dt,caught?hit.result:null],at);
      eq(r.actors.map(c=>c.id),['statue','lamp','listener']);
    }
    if(caught){
      const delay=age??(p.chase||p.watchRail?p.catchDelay:2);
      const statue=p.glass&&p.mode==='short'||p.portico&&p.enemy===0||p.diorama;
      const lamp=p.lattice||p.bellwire&&(p.mode==='now'||p.compareLCD);
      const id=lamp?1:statue?0:2,who=['statue','lamp','listener'][id];
      eq([r.catch.steps,r.catch.who,r.caught.who,r.result.caughtBy,k-step],[delay,id,who,who,delay],at+' contact');
      if(tail<0)eq(hit,{i,clock:r.clock,step,phase:r.phase,t:r.t,result:r.result,catch:r.catch},at+' report');
      else eq([r.clock,r.caught.black,r.caught.since],[hit.clock+age,age/hz>rules.stage.catch.turn+rules.stage.catch.face,+(age/hz).toFixed(3)],at+' lunge');
    }else{eq(r.catch,null);eq(r.reports,[]);}
    if(!s){count++;continue;}
    eq([s.step,s.clock,s.label,s.draw.step,s.draw.mode,s.draw.eyes.length],
       [step,r.clock,'step-'+step,step,'moving',2],at);
    const want=['live'];
    if(p.chase){
      eq([s.draw.drawn,s.rig.length,s.head.length,s.parts],[false,9,2,19],at);
      want.push('held','enemy');
      if(s.draw.board)want.push('bare','bareEnemy');
      const first=s.draw.board?3:1;
      if(r.phase==='night'&&r.game.phase==='free'&&s.head.some((runs,e)=>runs.length&&
         s.frames[first].gl[e].hash===s.frames[first+1].gl[e].hash))want.push('open','openEnemy');
      if(p.watchRail&&r.edge?.code===(p.watchSheets?'H4':'H21')&&r.edge.mode==='in'&&r.bar&&r.game.phase==='free'){
        want.push('grip');
        if(s.draw.board)want.push('bareGrip');
      }
      if(ages.length&&p.measure&&caught&&r.catch.steps<17)want.push('unveiled','unveiledEnemy');
      if(p.study?.points.includes(step)){
        eq([r.phase,r.game.phase,r.hide.i,r.veil.cut,r.veil.dark],['night','hidden',p.watchSheets?3:20,0,0],at);
        want.push(...p.study.extra);
      }
      want.push('again');
    }else if(p.lockerTests&&!caught){
      // R694 retains the moving exposure and its two identical-pose
      // controls on approach. Only the catch needs new omission tests.
      want.push('held','again');
    }else if(!caught||p.glass||p.portico||p.lattice||p.diorama){
      want.push('held');
      if(!p.rail)want.push('enemy','rim');
      if(s.draw.board){
        want.push('bare');
        if(!p.rail)want.push('bareEnemy','bareRim');
        if(p.paired&&r.prompt==='Cloakroom rail: rail empty'){
          want.push('bareHands','bareCast');
          eq(s.hands,2);eq(s.rigs.length,3);assert(s.rigs.every(x=>x>0));
        }
      }
      if(s.draw.drawn){
        want.push('clear');
        if(!p.rail)want.push('clearEnemy','clearRim');
        else if(s.draw.board)want.push('noTablet');
      }
      if(p.glass){
        if(r.game.phase==='hidden'&&r.game.hidden===3&&s.draw.drawn)want.push('noHandle','emptyHandle');
        if(step>21722&&!s.draw.drawn){eq(s.head.length,2);want.push('statue');}
        else eq(s.head,null);
      }
      if(p.portico){
        const [,cut,first,last]=p.hasp??[31021,32282,40766,41057];
        eq(s.actor,step<=cut?(p.hasp?2:0):p.enemy,at);
        if(!s.draw.drawn){eq(s.head.length,2);want.push('pursuer');}
        else eq(s.head,null);
        if(step>=first&&step<=last){
          if(p.hasp)assert(p.caseAt&&step>=p.caseAt.ready-64&&step<=p.caseAt.stop+31,at);
          else eq(p.mode,'secure',at);
          want.push('door','key');
          if(s.draw.board)want.push('bareDoor','bareKey');
          if(p.vitrine?.includes(step)){
            eq([s.hands,s.actor,!!s.draw.board,s.draw.drawn],[2,0,true,false],at);
            want.push('hands','bareHands','barePursuer');
          }
        }
      }
      if(p.diorama){
        eq([s.actor,s.head.length,s.draw.drawn,p.enemy],[0,2,p.crossing?r.tablet:false,0],at);
        assert(s.parts>0,at);
        want.push('pursuer');
        if(s.draw.board)want.push('barePursuer');
        if(p.slots.includes(step))want.push('slot','slotPursuer');
        if(p.parting){
          if(p.parting.includes(step)){
            eq([r.hide.i,r.edge.code,r.edge.mode,s.hands],[18,'H19','out',2],at);
            want.push('noInner','noGloves');
            if(s.draw.board)want.push('bareInner','bareGloves');
          }
          if(r.veil.dark>.001&&!r.caught?.black)want.push('unveiled','unveiledPursuer');
        }
        if(p.crossing){
          if(s.draw.drawn)want.push('clearPursuer');
          if(p.caps.includes(step))want.push('noKeys','noGloves');
          if(p.flap?.includes(step))want.push('noFlap','noGloves');
          if(p.bellwire){
            if(p.receiver.includes(step))want.push('noPhone','noGloves');
            if(p.lantern!==null&&step>=p.lantern){
              if(p.galleryMasks?.includes(step)){
                eq([p.mode,r.player.room,r.windowPart.real,s.noLeaf.length,s.noLatch.length,s.hands],
                  ['run','paintings',true,16,16,2],at);
                want.push('noLeaf','noLatch','noGloves');
              }
              want.push('noLamp');
              if(caught&&p.lockerTests?.includes(r.catch.steps)){
                eq([r.catch.who,r.game.phase,r.game.hidden],[1,'entering',5],at);
                for(const key of p.lockerMasks)want.push(key,key+'Lamp');
              }
              if(p.hinges?.includes(step))want.push('noEdge','noDoor','noHands');
              if(p.openings?.includes(step))want.push('through','throughLamp');
              if(s.draw.board)want.push('bareLamp');
              if(p.compareLCD&&s.draw.drawn)want.push('clearLamp');
            }
          }
        }
      }
      if(p.lattice){
        eq([s.actor,s.head.length,s.source.bulb],[1,2,s.source.light],at);
        assert(s.parts>0&&s.source.bulb.length===3&&s.source.bulb.every(Number.isFinite),at);
        want.push('pursuer','bulb');
        if(s.draw.drawn)want.push('clearPursuer');
        if(p.slots.includes(step))want.push('slot','slotPursuer','slotBulb');
        if(p.spot?.includes(step))want.push('noSpot');
        if(p.staffEdges?.includes(step)){
          eq([r.cur.code,r.game.phase,s.noEdge.length,s.noDoor.length,s.hands],['H6','free',16,16,2],at);
          want.push('noEdge','noDoor','noHands');
        }
      }
      want.push('again');
    }
    eq(s.frames.map(f=>f.mode),want,at);
    eq(s.frames[0].draws,r.draws);
    const originals=new Map();
    for(const f of s.frames){
      eq([f.frame,f.draws.error,f.draws.omit,f.draws.skipped],[count++,0,false,0],at);
      assert(f.draws.canvas>0&&f.gl.length===2);
      if(f.copy!==null){
        const a=originals.get(f.copy);assert(a&&a.copy===null);
        eq(f.gl,a.gl,at);
      }
      originals.set(f.mode,f);
    }
    if(!caught||p.chase||p.glass||p.portico||p.lattice||p.diorama){
      eq(s.frames[1].gl,s.frames.at(-1).gl,at);
      eq(s.frames.at(-1).copy,s.frames[1].copy??'held',at);
    }
  }
  const last=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [last.phase,last.rule,last.t,last.result,last.player,last.actors]);
  return {start:origin,packets:log.length,steps:last.game.steps,shots:shots.length,
    frames:shots.reduce((a,s)=>a+s.frames.length,0),end:last.phase};
}

export async function replay(v,p,e,expected){
  const stats=observe(v,p,expected),ref=(await apparatus(e))(p),last=v.log.at(-1);
  const brokeAt=p.watchRail&&p.query.seed===1180?51.75:26;
  eq([ref.publicResult,ref.summary.t,ref.summary.steps,ref.frames.length],
    [last.result,last.t,last.game.steps,v.log.length-2-(p.ages?.length??0)]);
  eq(v.beats.length,ref.beats.length);eq(v.beats.length,Math.ceil(last.game.steps/per));
  let earned=0,fixed=-1,held=0,maxDegrees=0,maxDrift=0;
  for(const [i,b] of v.beats.entries()){
    const {t,mode,at,guard,hidden,entering,dist,heard}=b.witness;
    const {step,rule,phase,input,sounds,events,jobs}=b;
    const key=p.mode+' callback '+i;
    eq([step,t],[i*per,i*rules.dt],key);
    const a=clean({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,events,sounds,input,jobs});
    const target=ref.beats[i];
    for(const k of ['fx','fy','fup']){
      if(Object.is(a.input[k],target.input[k]))continue;
      near(a.input[k],target.input[k],3e-11,key+' '+k);a.input[k]=target.input[k];
    }
    // R657: counter-steering on the sprint accumulates a few low bits
    // across JS engines. Apply the existing tree-xr-split-check bounds
    // only to this leg's north coordinate and dependent path distance.
    // Verify both engines independently passed their exact guard position.
    if(p.watchSheets&&p.mode==='sprint'&&step>=7860){
      for(const q of [a,target])eq([q.input.x,q.input.y],q.guard,key+' guard');
      near(a.guard[1],target.guard[1],2**-46,key+' north');
      near(a.dist,target.dist,2**-45,key+' path');
      a.guard[1]=a.input.y=target.guard[1];a.dist=target.dist;
    }
    eq(a,target,key);
    for(const ev of sounds.filter(s=>s.what==='fixing')){
      eq([ev.job,fixed],['J4',-1]);earned+=rules.dt;
    }
    if(earned===job.secs&&fixed<0)fixed=t;
    const begun=t>=brokeAt;
    eq([jobs,b.progress,b.wet],[begun?[['J4',fixed]]:[],begun?[['J4',earned]]:[],begun&&fixed<0?[1,5]:[]],key);
  }
  const lookup=new Map(ref.log.map(a=>[a.k,a]));
  for(const a of ref.frames){
    const r=v.log[a.i],g=r.game,id=p.mode+' pose '+a.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],id);
    // The emulated headset decomposes Float32 matrices. Only pose readback
    // gets this tolerance. Never apply it to the callback or its events.
    for(const k of ['yaw','pitch']){
      near(g[k],a[k]*deg,3e-5,id+' '+k);
      maxDegrees=Math.max(maxDegrees,Math.abs(g[k]-a[k]*deg));
    }
    for(const k of ['x','z']){
      near(g[k],a[k],1e-7,id+' '+k);
      maxDrift=Math.max(maxDrift,Math.abs(g[k]-a[k]));
    }
    if(a.k<3860)continue;
    const b=lookup.get(a.k),m=r.wheel;
    eq([r.t,r.water,r.alerts],[b.t,b.wet.map(n=>map.rooms[n].id),[{code:'J4',room:job.room,
      brokeAt,fixedAt:b.job,worked:b.worked,secs:job.secs,loud:job.loud}]],id);
    if(r.phase!=='night')continue;
    eq([m.real,m.adopted,m.drawn,m.body,m.sweep,m.work,m.broken,m.use,m.right.held],
       [true,true,false,'valve_wheel@J4',120,b.worked,b.job<0,b.request,false],id);
    eq([m.left.held,m.left.takes,m.left.lets,m.tookAt,m.letAt],
       [b.free.held,b.free.takes,b.free.lets,b.at,b.let],id);
    eq([r.rim.length,r.rim[0].body,r.rim[0].value],[1,m.body,m.value],id);
    near(m.angle+m.value,0,1e-6,id+' draw angle');
    near(m.angle+m.sweep,b.angle,1e-6,id+' replay angle');
    if(m.left.held){
      near(m.left.travel,b.free.travel,1e-6,id+' travel');
      near(m.lag,b.lag,1e-6,id+' lag');held++;
    }
  }
  return {...stats,callbacks:v.beats.length,earned,fixed,held,maxDegrees,maxDrift,
    path:ref.summary.body,events:hash(ref.events),rules:ref.summary.rules};
}

// Compare selected moving samples on the existing software control against
// their own GL buffers. Do not compare GPU colours to SwiftShader colours.
export async function control(roots,expected,plan=schedule){
  const e=await engine(),samples=[];
  for(const [dir,modes] of roots)for(const mode of modes){
    const get=name=>read(join(dir,mode+'-'+name));
    const zip=get('visit.json.gz'),v=JSON.parse(gunzipSync(zip));
    assert(v.card.includes('SwiftShader'));
    if(expected)eq(v.summary,expected);
    const p=plan(mode,{marks:v.shots.map(s=>s.step)}),summary=await replay(v,p,e,expected);
    for(const s of v.shots){
      const png=get(s.step+'.png'),f=s.frames[0],n=p.eye;
      eq(sha(png),f.png);
      const {data:b,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[2*n,n,3]);
      eq(f.gl,[0,1].map(j=>gl(b,n,j)));
    }
    const item={mode,zip:sha(zip),...summary};samples.push(item);
    console.log('Verified',JSON.stringify(item));
  }
  console.log('Software checks',samples.length,hash(samples));return samples;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const inputs=process.argv.slice(2);assert(inputs.length);
  await control(inputs.map(x=>{const [dir,...modes]=x.split(':');assert(modes.length);return [dir,modes];}));
}
