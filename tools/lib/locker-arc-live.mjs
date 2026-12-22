// R595. Same office run, start, grip, clock, head and cover, two
// different swings of the controller. No scripted inputs to the enemy.
// node tools/lib/locker-arc-live.mjs plan|high|low DEST REV TREE
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {design,script as base} from './locker-carry-live.mjs';
import {observe,record,start} from './locker-gap-live.mjs';
import {plan} from './cover-plan.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepEqual;
export function challenge(p,arc){
  const c=design(p,'left','toss');
  assert(['low','high'].includes(arc));
  eq([c.times.hz,c.times.period,c.seed,c.rows[0].code],[60,15,1,'H22']);
  // Four steps in the swing. Match the projected landing point by
  // allowing for the number of steps in the air. The game itself owns
  // the sampling, speed, gravity, collision detection and the landing.
  const high=arc==='high',swing=high?[2.7/86,.096,-2.376/86]:[.05,.045,-.044];
  const frames=['in-clear','slat','contact',...(high?['lane','search','gone']:['lunge','reach'])];
  return {...c,name:arc,arc,swing,delay:60*c.times.hz,photos:frames.map(k=>'toss-'+k)};
}
// Past the first view from cover, take no more actions. No reading of
// whether we got the expected result until the run is over. On a catch
// the body stops but the game continues to animate the lunge.
async function watch(X,G,H,draw,moveFrom,attempt,photos,shots,t){
  const samples=[];
  let elapsed=moveFrom;
  async function take(key,to){
    const label=attempt.id+'-'+key,n=to-elapsed,picture=photos.includes(label);
    if(!(n>0&&n<=t.hz))throw Error('watch interval '+key+' '+n);
    draw.begin(!picture);X.hold(true,n);
    const [s,pic,probe]=await Promise.all([X.after(n),picture&&X.picture('image/png'),picture&&X.probe()]);
    elapsed+=n;
    const r=G.night(),e=r.creatures.find(c=>c.id==='listener');
    const frame=s.counts.pictures;
    const row={key,n,elapsed,frame,draws:draw.read(),player:r.player,phase:s.phase,pose:s.head,rig:s.rig,
      actor:e,caught:r.caught,catchView:s.catch,game:s.game,time:r.t,over:r.over,spot:r.player.hidden,shell:s.hide.on,cut:s.veil.cut,
      views:s.views,session:s.presenting,pulses:s.way.pulses,asked:s.asked,source:s.source,words:s.words.promptLines};
    samples.push(structuredClone(row));
    if(picture){
      for(const a of [pic.state,probe.state])if(a.counts.pictures!==frame||a.views!==2||
        a.game.steps!==s.game.steps||a.phase!==s.phase)throw Error('picture mismatch '+key);
      shots.push({label,step:elapsed,frames:[{frame,rig:s.rig,gl:probe.eyes,url:pic.url}]});
    }
    return s.phase;
  }
  // Look down through the slat, then wait. Both pages receive the same
  // pose. Do not move the eyes to the monster or change game settings.
  const a=-28*Math.PI/360,b=-15*Math.PI/360;
  H.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
  await take('slat',70.5*t.hz);
  const phase=await take('contact',70.5*t.hz+1);
  if(phase==='caught'){
    await take('lunge',elapsed+12);
    await take('reach',elapsed+22);
  }else{
    await take('lane',71.25*t.hz+1);
    await take('search',72*t.hz+1);
    for(let i=73;i<=81;i++)await take('stay-'+i,i*t.hz+1);
    await take('gone',82*t.hz+1);
  }
  return samples;
}
export function arcScript(){
  let code=base();
  eq(sha(code),'feb5de77da3d0123509788a47836600615e45f08c033612eead3ab8b0fe4152f');
  const replace=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  replace('photos,item,shelf,goal,suite','photos,item,shelf,goal,suite,swing,delay');
  replace('d=[.05,.045,-.044]','d=swing');
  replace('if(!i)await cross();',"if(!i){await chunks('wait',delay);await cross();}");
  replace('!R.over&&!R.creatures.some(c=>c.awake)&&!R.faults.length','!R.over');
  replace('input:s.inputs.at(-1),ev,sounds,noise:n.sounds,item:state(s)',
    'input:s.inputs.at(-1),ev,sounds,noise:n.sounds,item:state(s),ear:[n.C[2].mode,n.C[2].last,n.C[2].heardHide,n.C[2].heardAt]');
  replace("if(suite!=='outside'){await door(r,false);await door(r,true);}",
    "await door(r,false);attempt.watch=await ("+watch.toString()+")(X,G,H,draw,q.game.steps,attempt,photos,shots,t);");
  replace("if(suite!=='carry'){", "if(suite==='outside'){");
  return code;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [which,out,game,tree,...extra]=process.argv.slice(2);
  eq(extra,[]);
  const p=await plan(),code=arcScript();
  for(const arc of which==='plan'?['high','low']:[which]){
    const c=challenge(p,arc);
    console.log('Controller arc',arc,hash(c),sha(code),c.swing,c.photos);
    if(which!=='plan')await start(out,{game,tree},async(browser,b)=>{
      await record(c,code,observe,out,browser,b);
    });
  }
  process.exit(0);
}
