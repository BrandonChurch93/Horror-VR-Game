// R653. Check an interrupted slide on the two clocks separately. The
// rules and body stop at contact; the headset keeps drawing the catch.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {XR} from '../../src/xr/numbers.js';
import {hz,hash,rules} from './listener-walk.mjs';
import {game} from './impact-id.mjs';
import {game as sheets} from './shroud-id.mjs';
import {game as stock} from './drape-id.mjs';
import {game as grip} from './coat-id.mjs';
import {base,schedule} from './impact-live.mjs';
import {same,omit,frames} from './rail-stride-fit.mjs';
import {trace,software as validate} from './coat-check.mjs';
import {returnPath} from './drape-check.mjs';
import {simulate,distance,drawn} from './drape-replay.mjs';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(8);
const near=(a,b,name,tol=1e-10)=>assert(Number.isFinite(a)&&Math.abs(a-b)<tol,name+' '+a+' vs '+b);
const span=hz*XR.dark.cut,lastFace=Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
eq([hz,span,lastFace],[60,18,84]);
export const cloth=q=>drawn(q.absent,distance(q.edge,q.bar,q.game.phase));
const advancing=q=>q.phase==='night'&&q.game.phase==='entering';
const caught=q=>q.phase==='caught'&&q.game.phase==='entering'&&q.game.hidden===20;
const after=q=>q.catch?.steps??null;
export const address=(m,s)=>base(m)+':'+s.step+':'+(s.age??0);
function timing(v,p,trial){
  const m=base(p.mode),entry=v.log.filter(advancing),first=entry[0],end=entry.at(-1);
  const inCoat=['flight','again','lunge','patrol'].includes(m);
  eq(!!first,inCoat,p.mode+' approach');
  const catches=v.log.filter(q=>q.phase==='caught');
  const idx=p.rows.length-1;
  eq(catches.map(after),p.caught?[p.catchDelay,...p.ages??[]]:[],p.mode+' ages');
  if(first){
    // The tiny measured lift belongs to the height protection too.
    // Never round it to zero and drop the four remaining steps on retry.
    const prior=v.log[first.i-1],at=m==='again'?2702:2686;
    eq([first.game.steps,prior.game.phase,prior.fit.body.lift,prior.veil.cut],
      [at,'free',0,0],p.mode+' first observed change');
    assert(first.fit.body.lift!==0&&Math.abs(first.fit.body.lift)<1e-7);
    eq(end.game.steps,p.caught?2715:2760);
    for(const q of entry){
      eq([q.game.hidden,q.hide.on,q.veil.dark,q.veil.cut,q.rig.y,q.fit.body.lift,q.rig.yaw],
        [20,false,1,1,first.rig.y,first.fit.body.lift,prior.rig.yaw],p.mode+' entering '+q.game.steps);
    }
    if(!p.caught){
      const inside=v.log.slice(end.i+1),cover=inside[0],a=inside.find(q=>q.game.steps===2910);
      eq([m,cover.game.steps,cover.game.torch,cover.torch.on,cover.veil.cut,end.game.torch],
        ['patrol',2761,true,true,17/18,true]);
      near(Math.abs(cover.rig.yaw-end.rig.yaw),180,p.mode+' actual cover turn',.00001);
      eq([a.veil.dark,a.game.torch,a.torch.on,a.hide.on,inside.at(-1).game.steps],[0,false,false,true,3540]);
      for(const q of inside){
        eq([q.phase,q.game.phase,q.hide.i,q.hide.on],['night','hidden',20,true]);
        near(q.veil.cut,Math.max(0,1-(q.game.steps-end.game.steps)/span),p.mode+' normal fade');
      }
    }
  }
  const path=[];
  for(const q of catches){
    const k=q.catch.steps,id=p.mode+' +'+k,hit=v.log[idx],black=k>lastFace;
    const old=first?Math.max(0,1-(q.clock-end.clock)/span):0;
    const safety=first?Math.max(0,1-(q.clock-first.clock)/span):0;
    const cut=trial&&first?Math.min(old,safety):old;
    eq(caught(q),!!first,id+' location');
    // The rig stays mounted after the cut to black. The catch aim
    // stops, and the image test separately requires two black eyes.
    eq([q.caught.black,q.catch.shown,!!q.catch.aim,q.hide.on,q.fit.body.dark,q.veil.edge],
      [black,true,!black,false,0,0],id+' safety and end');
    near(q.veil.cut,cut,id+' cut');near(q.veil.dark,black?1:cut,id+' coverage');
    if(first){
      eq([q.rig.y,q.rig.yaw,q.fit.body.lift,q.controls.head,q.game.torch],
         [end.rig.y,end.rig.yaw,end.fit.body.lift,end.controls.head,end.game.torch],id+' player turn or height');
      near(q.head.yaw,m==='again'?-90:20,id+' view',1e-5);
    }
    for(const field of ['result','reports','actors','player','game','rule','nightSteps','t','coats'])
      eq(q[field],hit[field],id+' frozen '+field);
    // At age zero the drawing presents the previous step of the
    // slide. At age one it reaches the already-stopped body. This
    // moves the hand in world space but not inside the headset rig.
    if(p.ages){
      const endAt=k?hit.game:v.log[idx-1].game;
      for(const axis of ['x','z']){
        near(q.rig[axis],endAt[axis],id+' rig '+axis);
        near(q.head[axis],endAt[axis],id+' eye '+axis);
        near(q.fit.body['h'+axis],hit.game[axis],id+' body '+axis);
        const j=axis==='x'?0:2;
        near(q.fit.rightAt[j]-q.rig[axis],hit.fit.rightAt[j]-hit.rig[axis],id+' hand '+axis);
      }
      eq(omit(q.rig,'x','z'),omit(hit.rig,'x','z'),id+' rig');
      eq(omit(q.head,'x','z','behind'),omit(hit.head,'x','z','behind'),id+' head');
      near(q.head.behind,hit.head.behind,id+' eye baseline');
      eq(omit(q.fit,'rightAt'),omit(hit.fit,'rightAt'),id+' fit');
      eq(q.fit.rightAt[1],hit.fit.rightAt[1],id+' hand height');
    }
    path.push([k,round(q.veil.cut),round(q.veil.dark),q.catch.shown]);
  }
  return {start:first?.game.steps??null,covered:entry.length,path};
}
export async function replay(v,p,e,expected){
  const trial=expected.game===game||expected.game===sheets;
  assert(trial||expected.game===stock);
  // Same R652 drawing and R651 reach mechanics on both installations.
  for(const name of ['src/game/things.js','src/xr/way.js','src/xr/numbers.js'])
    assert(read(join('out/work/trial499',name)).equals(read(join('out/work/trial500',name))),name);
  const ref=await simulate(e,p,stock),stats=trace(v,p,expected,ref,grip),samples=[];
  for(const [j,a] of ref.frames.entries()){
    const q=v.log[a.i],b=ref.samples[j],k=q.game.steps,id=p.mode+' '+k;
    eq([k,q.coats],[b.k,b.coats],id+' room');
    const d=distance(q.edge,q.bar,q.game.phase);
    near(d,b.target,id+' slide',1e-6);eq(q.coats.drawn,drawn(q.absent,d),id);
    samples.push({k,target:d,d,coats:q.coats});
  }
  const reset=p.attempt==='short'?returnPath(samples,p,true):null;
  return {...stats,reset,moving:samples.filter(q=>q.d>0).length,...timing(v,p,trial)};
}

// A black sphere is drawn once per eye only when its opacity exceeds
// the cutoff in veil.js. All other draw counters and game fields match.
function counts(a,b,old,now,label){
  eq(omit(a,'canvas'),omit(b,'canvas'),label);
  eq(a.canvas-b.canvas,2*(Number(old>.001)-Number(now>.001)),label+' draw calls');
}
export function compare(a,b,m){
  eq([a.summary.game,b.summary.game],[stock,game]);
  return compareEntry(a,b,m,caught,17);
}
// Compare every input, simulation callback, camera, avatar and draw.
// The threshold is elapsed catch time, not a frame number in the night.
export function compareEntry(a,b,m,caught,threshold){
  const name=m+' ';
  for(const k of ['query','iwer','device','eye','card','version','commands','program','first','before',
    'beats','final','cameras','interruption','errors','failed','blocked','stop']){
    assert(k in a&&k in b,k);same(a[k],b[k],name+k);
  }
  eq(a.log.length,b.log.length);
  const altered=[],identical=[],title=[];
  for(const [i,q] of b.log.entries()){
    const r=a.log[i],label=name+'packet '+i;
    if(i<2&&r.gloves!==q.gloves){
      // The glove asset can finish loading at the title. Do not permit
      // any difference at or after the first draw of the playable night.
      eq([i,r.phase,q.phase,r.game.steps,q.game.steps,a.log[2].gloves,b.log[2].gloves],
        [1,'title','title',0,0,'gloves','gloves'],label);
      eq([r.gloves,q.gloves].sort(),['blocks','gloves']);
      for(const x of [r,q])eq(x.draws.canvas,x.gloves==='blocks'?62:60);
      eq(omit(r,'draws','gloves'),omit(q,'draws','gloves'),label);
      eq(omit(r.draws,'canvas'),omit(q.draws,'canvas'));
      title.push([i,r.gloves,q.gloves,hash(r),hash(q)]);continue;
    }
    if(q.veil.cut===r.veil.cut){same(q,r,label);continue;}
    assert(caught(q)&&caught(r)&&q.veil.cut<r.veil.cut,label);
    eq(omit(q,'veil','draws'),omit(r,'veil','draws'),label);
    eq(omit(q.veil,'cut','dark'),omit(r.veil,'cut','dark'));
    counts(r.draws,q.draws,r.veil.dark,q.veil.dark,label);
  }
  eq(a.shots.length,b.shots.length);
  for(const [i,s] of b.shots.entries()){
    const t=a.shots[i],label=address(m,s),r=a.log[t.index],q=b.log[s.index];
    same(omit(s,'frames'),omit(t,'frames'),label+' view');
    const before=frames(t),now=frames(s);
    eq(Object.keys(before),Object.keys(now),label+' channels');
    if(!caught(q)||q.veil.dark===r.veil.dark){
      eq(now,before,label+' all pictures');identical.push([s.step,after(q)]);
    }else{
      assert(q.veil.dark<r.veil.dark&&after(q)<threshold,label);
      eq([now.unveiled,now.unveiledEnemy],[before.unveiled,before.unveiledEnemy],label+' behind black');
      assert(now.unveiled&&now.unveiledEnemy,label+' diagnostic');
      if(q.veil.dark<=.001)eq([now.live,now.enemy],[now.unveiled,now.unveiledEnemy],label+' raw');
      assert.notEqual(now.live,before.live,label+' live');
      altered.push([s.step,after(q),round(r.veil.dark),round(q.veil.dark)]);
    }
    for(const [j,f] of s.frames.entries()){
      const old=t.frames[j],test=f.mode.startsWith('unveiled');
      eq([f.mode,f.frame],[old.mode,old.frame],label);
      counts(old.draws,f.draws,test?0:r.veil.dark,test?0:q.veil.dark,label+' '+f.mode);
    }
  }
  const wanted=b.shots.map(s=>b.log[s.index]).filter(q=>caught(q)&&after(q)<threshold);
  eq(altered.map(a=>a[1]),wanted.map(after),name+' only early contact');
  return {m,packets:b.log.length,altered,identical,title};
}
export async function software(roots,cases){
  await validate(roots,cases,schedule,replay);
  const pairs=cases.map(job=>{
    const m=job.split(':')[0];
    const [a,b]=roots.map(([dir])=>JSON.parse(gunzipSync(read(join(dir,m+'-visit.json.gz')))));
    const state=compare(a,b,m);
    eq(state.altered.map(x=>x[1]),[0,1,6]);
    console.log('Paired software',JSON.stringify(state));return state;
  });
  console.log('Software pairs',pairs.length,hash(pairs));
}
