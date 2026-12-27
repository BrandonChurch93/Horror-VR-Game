// R777. Observe the installed game. The rules run at the beginning of
// the next body step. A stack can already be on the floor by the time
// a catch is drawn, without the night ever receiving the impact.
import assert from 'node:assert/strict';
import {hash,hz,per,rules,world,nav} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),centi=x=>+x.toFixed(2);
const {listener:L,noise:N}=rules;
eq([hz,per,L.hearRun,L.hearSneak,L.memory,L.touch,N.room,N.hideEntry,L.search],
  [60,15,20,2.5,2.5,.8,12,12,10]);
const range=1.2; // hidden catch distance, src/sim/night.js
const signal=new Set(['hunt starts','landed','in hiding','hunt ends','scream','catch hit','dawn']);
export function hearing(p){
  const {marks:m,spec}=p,active=spec.pace==='run',log=[],inputs=[],notes=[];
  let prev,impact,entry,hideReach,search,contact;
  function watch({k,game,elapsed,phase}){
    if(elapsed||k<m.go||k>m.outlook&&k%per!==1||!['night','caught','dawn'].includes(phase))return;
    const s=game.session,n=s.night,c=n.C[2];
    if(k===m.go){prev=c.node;return;}
    if(k%per!==1)return;
    const t=k-1;
    eq([n.t,s.inputs.length,n.F.mask||false,n.F.pa||false],[t/hz,1+t/per,false,false]);
    const h=s.inputs.at(-1),th=h.throws;
    if(th.length)inputs.push([t,...th.map(o=>[o.i,round(o.x),round(o.y)])]);
    const a=[t,c.node,c.last,c.mode,c.heardAt,c.heardHide,round(c.dP),round(c.eP),n.P.hidden];
    if(t===m.go)eq([c.mode,n.P.hidden],['patrol',-1]);
    if(t===m.go+per){
      const foot=n.sounds.find(e=>e.self);
      eq([foot.what,foot.byPlayer,foot.loud,foot.r],[spec.pace,true,active,active?L.hearRun:L.hearSneak]);
      if(active)eq([c.mode,c.last,c.heardAt,c.heardHide],['hunt',foot.node,n.t,-1]);
      else eq(c.mode,'patrol');
    }
    for(const e of n.sounds){
      if(e.self)continue;
      // For a non-footstep the code uses the Listener's graph node
      // BEFORE advance(), not its drawn position or final dP.
      const dist=round(world.paths.row(prev)[e.node]*.01);
      const note={k:t,node:e.node,prior:prev,path:dist,radius:e.r,heard:dist<=e.r,
        target:c.last,player:c.heardAt,hide:c.heardHide,after:a[6]};
      if(e.what==='thrown'){
        eq([impact,th.length,e.loud,e.byPlayer,e.hide,e.r],[undefined,1,true,false,-1,N.room]);
        eq([note.heard,c.last,c.heardAt,c.heardHide],[true,e.node,(m.go+per)/hz,-1]);
        assert(Math.hypot(nav.x[e.node]-th[0].x,nav.y[e.node]-th[0].y)<.3);
        impact=note;
      }else{
        eq([entry,e.what,e.hide,e.loud,e.byPlayer,e.r,n.P.hidden,t],
          [undefined,undefined,21,false,true,N.hideEntry,21,m.hidden-1]);
        eq([c.heardHide,c.heardAt===n.t],[note.heard?21:-1,note.heard]);
        if(note.heard)eq([c.last,c.mode],[e.node,'hunt']);
        entry=note;
      }
    }
    if(entry?.heard){
      eq([c.heardAt,c.heardHide],[entry.k/hz,21]);
      if(c.dP<=range&&!hideReach){
        const age=n.t-c.heardAt;
        hideReach={k:t,path:a[6],age,fresh:age<=L.memory};
        eq(phase==='caught',hideReach.fresh);
      }
      if(c.mode==='search')search??=t;
    }
    if(phase==='caught'){
      eq([n.result.caughtBy,n.t-c.heardAt<=L.memory],['listener',true]);
      contact={k:t,path:a[6],direct:a[7],age:n.t-c.heardAt,hidden:n.P.hidden};
      if(n.P.hidden===21)eq([hideReach.k,n.result.catchWhile],[t,'hidden']);
      else assert(c.eP<=L.touch&&c.dP<=L.touch+range);
    }
    log.push(a);prev=c.node;
  }
  function finish(flight,beats,r){
    // Check the complete rule stream, including the portions replayed
    // in chunks after the first clear view from the locker.
    const tail=beats.filter(([t])=>t>=m.go);
    eq([tail[0][0],tail.at(-1)[0]],[m.go,r.stop-1]);
    for(const [i,[k,t,,,entering,,C,,,sounds]] of tail.entries()){
      eq([k,t],[m.go+i*per,k/hz]);
      for(const e of sounds)if(signal.has(e.what))notes.push([k,e]);
      const b=log.find(a=>a[0]===k),c=C[2];
      if(b)eq([b[1],b[3],b[4],b[6]],[c[1],c[0],c[2],round(c[4])]);
      if(k===m.enter-1&&spec.pull)assert(entering>0);
    }
    const cue=what=>notes.filter(([,e])=>e.what===what).map(([k])=>k);
    eq(cue('hunt starts'),active?[m.go+per]:[]);
    eq(cue('hunt ends'),r.events.filter(e=>e[0]>=m.go&&e[1]==='giveup').map(e=>e[0]));
    eq(cue('scream'),contact?[contact.k]:[]);eq(cue('catch hit'),cue('scream'));
    eq(cue('in hiding'),entry?[entry.k]:[]);eq(cue('dawn'),contact?[]:[r.stop-1]);
    for(const [,e] of notes){
      if(e.who)eq(e.who,'listener');
      if(e.what==='dawn')eq(e.chain,true);
      if(e.what==='in hiding')eq([e.spot,e.noisy],['H22',true]);
    }
    const floor=flight.floor,at=floor?Math.ceil(floor[0]/per)*per:null;
    const queued=at!==null&&at<r.stop;
    eq(cue('landed'),queued?[at]:[]);
    eq(inputs,queued?[[at,[30,floor[1],floor[3]]]]:[]);
    eq(!!impact,queued);
    if(queued){
      const e=notes.find(([,e])=>e.what==='landed')[1];
      eq([impact.k,e.thing,e.kind,e.x,e.z],[at,'N31','shatter',centi(floor[1]),centi(floor[3])]);
    }
    eq(!!entry,r.calls.length===7);
    if(entry&&active)assert(entry.heard&&hideReach);
    return {impact:impact??null,entry:entry??null,reach:hideReach??null,search:search??null,
      contact:contact??null,end:cue('hunt ends')[0]??null,seen:log.length,trace:hash(log),
      cues:hash(notes),events:notes.map(([k,e])=>[k,e.what])};
  }
  return {watch,finish};
}
