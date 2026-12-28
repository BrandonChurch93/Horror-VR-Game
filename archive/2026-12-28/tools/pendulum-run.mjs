// R812. A real Clock and the installed XR loop, driven by a synthetic
// timeline and two Touch Plus input sources. No test hold, after(),
// runTo(), place(), stand(), save state, GL, or hardware timing claim.
// node --max-old-space-size=3900 tools/pendulum-run.mjs left full
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {PerspectiveCamera,Scene} from 'three';
import {Clock,BODY_DT} from '../src/core/time.js';
import {hash,hz,per,nav,map,rules} from './lib/listener-walk.mjs';
import {base,setup,free,museum} from './lib/crosshand-game.mjs';
import {borrow} from './lib/knuckle-front.mjs';
import {replay} from './lib/chiller-sight.mjs';
import {fixtures,seal} from './afterlight-room.mjs';
import {series,parts,units,unit,panel} from './pendulum-tape.mjs';
export {fixtures,series};
const {beat,step,tail,metal}=await borrow('../crossfire-run',
  'a6b42d6fb20fb876f8dba2fc660c244d933a92120260343533cfb9884a7398ba','beat,step,tail,metal');
const eq=assert.deepStrictEqual,clean=v=>JSON.parse(JSON.stringify(v));
const round=x=>+x.toFixed(10),near=(x,y)=>assert(Math.abs(x-y)<1e-9,x+' != '+y);
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const keys=['1','5','9','enter'].map(k=>'reset_key_'+k+'@J6');
const rack=['recorder_restart@J11'];
function buttons(c,index){
  const {k,state:s,game,scene}=c,code=index?'J11':'J6',v=s.fix.pieces[code];
  const n=game.session.night,j=n.jobs[index?2:0],on=j.fixedAt<0;
  const tell=game.things.tellLight().tells.find(t=>t.code===code);
  const ring=scene.getObjectByName('ring '+code);
  eq([j.code,v.real,v.told,v.drawn,v.broken,v.target,tell.colour,ring.visible],
    [code,true,true,false,on,j.prog/j.secs,tell.set,on]);
  eq(v.parts.map(x=>x.body),index?rack:keys);
  eq(v.turn,on?index?0:Math.floor(j.prog):-1);
  eq(v.parts.map(t=>t.ring),v.parts.map((_,i)=>v.turn===i));
  if(on)assert(distance(ring.position.toArray(),v.parts[v.turn].face)<1e-5);
  assert(on?['#400000','#ff2a1a'].includes(tell.set):tell.set==='#30d060');
  eq(game.session.state().effects.camerasOut,n.F.nocam);
  return [k,code,v.turn,v.pressed,v.target,v.use,tell.set,s.words.prompt];
}
function histogram(){
  return {draws:0,actual:{},stalls:[],carry:[],missing:0,lostSteps:0};
}
export async function play(f,p,trial=false,watch,restart=null){
  const {stock:{lib,device,pool}}=f,{room,props}=pool,{seed,hand,L}=p;
  eq([hash(pool.assets),seed,hz,per,rules.dt],[seal,425,60,15,.25]);
  const altered=lib.api.makeFix.toString().includes('const count = j.prog / j.secs;');
  eq(altered,trial,'Use --import ./tools/daybreak-trial.mjs only for the trial');
  if(altered)(await import('./daybreak-trial.mjs')).checked(f);
  const scene=new Scene(),camera=new PerspectiveCamera(90,1,.05,140),clock=new Clock();
  const {d,navigator,cameras,sample}=device(camera),frame=d.xr.getFrame();
  scene.add(camera,room.group,props.group,props.copies);
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(p.query)},
    window:{__headset:true,localStorage:{getItem:()=>null,setItem:()=>assert.fail('settings changed')}}});
  let game,vr,ctrl,torch,current,missing=null;
  const starts=[],screens=[],calls=[],clocks=[],steps=[],beats=[],jobs=[],next=[],after=[],inputs=[];
  const stats=[histogram(),histogram()],hands=[],touches=[],lights=[],again=[];
  const getPose=frame.getPose;
  frame.getPose=(q,...a)=>missing&&q===missing?null:getPose(q,...a);
  try{
    game=await museum(lib.makeGame,scene,camera,d,seed);
    const b=game.body.state,h=game.body.hides[8];
    eq([h.code,h.i,h.x,h.z],['H9',8,32.3,10.55]);
    const observed=Object.create(game,{step:{value(){
      const before=game.phase;
      game.step();
      if(before!=='night')return;
      const use=vr.source.last.use;
      if(starts.length>1){
        next.push(step(b,use));
        restart?.step({game,b,vr,ctrl,use,row:current.pose});
        return;
      }
      const k=b.steps,index=panel(k);
      eq(k,steps.length+1);eq(current.fingerprint,p.body[k-1],'wrong input at '+k);
      steps.push(step(b,use));inputs.push(current.fingerprint);
      if(index<0)return;
      const a=vr.input.wish.hands.left;
      eq([a.gripLost,a.turn],[current.loss,[0,0,0,1]]);
      const tip=a.gripLost?null:a.grip.map((v,i)=>v+vr.hands.tip()[i]);
      // Read back the input the game actually received, even on the
      // intermediate steps of a stall, before the next call to fix.frame.
      const j=game.session.night.jobs[index?2:0],fix=ctrl.state().fix;
      const v=fix.pieces[j.code],world=fix.hand?.tip??null;
      eq(!!world,!a.gripLost);
      if(world){
        const {yaw,rx,ry,rz}=vr.body.state,c=Math.cos(yaw),s=Math.sin(yaw);
        assert(distance([rx+c*tip[0]+s*tip[2],ry+tip[1],rz-s*tip[0]+c*tip[2]],world)<1e-7);
      }else eq([v.pressed,v.use,use],[-1,false,false]);
      hands.push([k,tip,world]);
      touches.push([k,use,j.prog,j.fixedAt,v.turn,v.pressed,v.target,v.use]);
    }}});
    game.onScreen(phase=>{
      screens.push([phase,b.steps]);
      if(phase==='night')starts.push([game.session.seed,b.steps,b.x,b.z]);
    });
    game.onSounds((sounds,told,s)=>{
      if(starts.length!==1)return;
      const q=beat(b,h,sounds,told,s);beats.push(q);
      const n=s.night;
      if(q.t>=357.75)jobs.push([q.step,n.jobs.map(j=>[j.code,j.prog,j.fixedAt]),
        n.F.strobe,n.F.lure[1]??null,n.F.nocam,n.F.dark]);
    });
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>p.query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;
    assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    let ticks=0,session,last,stop;
    function draw(q,age=0){
      const {pose:row,dt,loss}=current=q;
      sample(row);
      const pad=vr.session.session.inputSources.find(x=>x.handedness===hand);
      missing=loss?pad.gripSpace:null;
      assert(pad.targetRaySpace&&pad.gripSpace&&pad.gamepad);
      const was=clock.step;
      assert(vr.frame(dt));
      const n=clock.step-was,s=ctrl.state(),k=b.steps,phase=game.phase,w=s.way;
      // Compute expected time in integers, independently of feed().
      // Never change a future interval or pose based on this reading.
      ticks+=Math.round(dt*units);
      const spent=Math.floor(ticks/unit),carry=ticks%unit;
      eq([s.hold,s.step,s.counts.steps,s.phase,s.views,s.source,s.presenting,s.settings.light],
        [0,spent,spent,phase,2,'VR sticks and hands',true,p.query.xrlight]);
      near(clock.carry,carry/units);near(clock.alpha,carry/unit);near(clock.carry,clock.alpha*BODY_DT);
      clocks.push([ticks,n,clock.step,round(clock.carry),round(clock.alpha)]);
      if(starts.length===0)return;
      if(restart&&q.mark)restart.frame({p,k,phase,scene,cameras,game,b,row,vr,state:s,torch,pool,
        n,alpha:clock.alpha,mark:q.mark,offset:q.offset});
      if(starts.length===2){
        eq([game.session.seed,k,next.length,w.pulses,s.tablet.shown,s.fix.pieces.J6.turn,
          s.fix.pieces.J11.turn,game.session.state().faults],[426,k,k,2,-1,-1,-1,[]]);
        again.push([age,k,n,row.left.buttons[0],s.fix.hand?.tip??null]);
        return;
      }
      session??=game.session;assert(session===game.session);
      if(q.at!==undefined)eq(k,q.at,p.key+' at clock '+clock.step);
      if(w.pulses!==calls.length){
        eq(w.pulses,calls.length+1);calls.push([k,w.last.code,w.last.mode]);
      }
      const ctx={p,k,phase,age,scene,cameras,game,b,row,vr,state:s,torch,pool,n,alpha:clock.alpha};
      if(phase==='night'){
        if(k>=L.go)eq(b.tablet,k>=L.firstUp&&k<L.firstDown||k>=L.secondUp&&k<L.secondDown);
        const index=q.window;
        if(index>=0){
          const r=stats[index];
          r.draws++;r.actual[n]=(r.actual[n]??0)+1;
          if(!r.carry.includes(round(clock.carry)))r.carry.push(round(clock.carry));
          if(n>1)r.stalls.push([k-n,k,n,dt,round(clock.carry),round(clock.alpha)]);
          const a=vr.input.wish.hands.left;
          eq(a.gripLost,loss);
          if(loss){
            r.missing++;r.lostSteps+=n;
            eq(a.pos,row[hand].pos);
          }
          if(n){
            const [,tip,world]=hands.at(-1);
            eq(s.fix.hand?.tip??null,world);
            if(tip)assert(distance(tip.map((v,i)=>v-a.grip[i]),vr.hands.tip())<1e-7);
          }
          const sign=buttons(ctx,index);
          lights.push([q.t,n,...sign,s.fix.hand?.tip??null]);
        }
      }else if(phase==='caught'){
        const c=game.caught();
        eq([s.catch.steps,c.who,c.black,s.hide.on],[age,'lamp',age>=85,false]);
        if(c.black)eq([s.veil.dark,s.catch.aim],[1,null]);
        after.push([age,s.veil.dark,s.veil.cut,c.beam]);
      }else if(phase==='dawn'){
        // Text interpolates. The chain's drop is set only on step().
        const win=game.nights[0].win,span=rules.stage.dawn.doors*hz;
        const words=age+clock.alpha<=span*.35?'':win?'6 AM. The chain drops from the front doors.':
          '6 AM. The doors stay chained: something is still broken.';
        eq([game.screens.text().words,s.words.screenLines,s.hide.on,game.caught()],
          [words,words?[words]:[],false,null]);
        after.push(metal(scene,age,win));
      }else{
        eq(phase,'title');const line=game.nights[0].line;
        eq([game.screens.text().last,s.words.screenLines[1]],[line,line]);
      }
      if(k>=L.go)watch?.(ctx);
    }
    for(const q of p.intro)draw(q);
    eq([game.phase,b.steps,starts.length],['night',0,1]);
    for(const q of p.draws){
      draw(q);
      if(game.phase!=='night'){last=q;stop=game.phase;break;}
    }
    const k=b.steps;
    assert(last&&['caught','dawn'].includes(stop));
    eq([k,steps.length,beats.length,calls],[stop==='caught'?30931:43186,k,Math.ceil(k/per),
      [[L.take,'H9','in'],[L.takeOut,'H9','out']]]);
    const report=clean(game.nights[0]),result=clean(session.night.result);
    const ref={plan:p,beats,steps,summary:{result}};
    const rays=replay(ref);
    const end=tail(last.pose,stop);
    let age=0;
    // R813 can replace just the neutral second at the title, the new
    // trigger and the release with a separate elapsed-time recording.
    // The report and every draw up to its appearance stay unmodified.
    const rows=restart?end.rows.slice(0,-3):end.rows;
    for(const {n,...pose} of rows)for(const m of parts(n)){
      age+=m;draw({pose,dt:m/hz,loss:false},age);
    }
    if(restart){
      eq(end.rows.slice(-3).map(r=>r.n),[hz,0,per]);
      eq([game.phase,starts.length],['title',1]);
      for(const q of restart.tape){age+=q.dt*hz;draw(q,age);}
    }
    eq(screens,[['title',0],['night',0],[stop,k],['title',k],['night',0]]);
    eq(starts,[seed,seed+1].map(n=>[n,0,map.start.x,map.start.y]));
    eq([game.phase,game.nights.length,next.length,b.phase,b.hidden],['night',1,restart?.count??per,'free',-1]);
    metal(scene,0,false);
    const state=hash(game.session.state());
    assert(await ctrl.leave());assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state())],
      ['keyboard and mouse',true,false,state]);
    const proof={key:p.key,hand,trial,controls:p.controls,plan:p.plan,fed:hash(inputs),clocks:hash(clocks),
      draws:clocks.length,clock:clock.step,stats,steps:k,rules:beats.length,body:hash(steps),beats:hash(beats),
      calls,screens,starts,eyes:hash(rays),hands:hash(hands),touches:hash(touches),lights:hash(lights),
      effects:hash(jobs),after:hash(after),next:hash(next),state,again,report};
    return {proof,steps,beats,jobs,hands,touches,lights,after,result,rays};
  }finally{
    frame.getPose=getPose;
    try{if(vr?.session.presenting)await ctrl.leave();game?.things.leaveTo(null);}
    finally{scene.remove(room.group,props.group,props.copies);host.restore();}
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...keys]=process.argv.slice(2),f=await fixtures();assert(keys.length);
  for(const key of keys){
    const r=await play(f,series(key,hand)),a=r.proof;
    console.log(key,hand,hash(a),a.report.line);
    console.log('Steps',a.steps,a.rules,a.body,a.beats);
    console.log('Clocks',JSON.stringify(a.stats));
    console.log('Input ticks',r.beats.filter(b=>b.step>25000&&b.input.fix===0).map(b=>b.step).join(' '));
    console.log('Paid',JSON.stringify(r.jobs.at(-1)),a.next,a.state);
  }
}
