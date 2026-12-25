// R696. Non-rendering controls. Take the same actual steps from the
// title. Change only the stick, the last 2 mm, or the grip button.
// node tools/lib/recess-controls.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,per,hz,rules} from './listener-walk.mjs';
import {approach,split,count,prefix,dawn} from './recess-route.mjs';
import {continueNight} from './transom-gallery.mjs';
import {point,close} from './crossing-play.mjs';
const eq=assert.deepStrictEqual;
function release(p){
  const rows=structuredClone(p.rows),{takeCloth,slideCloth}=p.labels;
  let changed=0;
  for(const {i,k} of p.timeline)if(k>=takeCloth&&k<=slideCloth){
    eq([rows[i].n,rows[i].left.buttons[1]],[1,1]);
    rows[i].left.buttons[1]=0;changed++;
  }
  eq(changed,12);
  return {...p,rows,commands:hash(rows)};
}
export async function controls(log=false){
  const {api}=await engine(),base=approach('run'),short=approach('run',{mm:199});
  const cases={run:base,short,open:release(base),walk:approach('walk'),sneak:approach('sneak')};
  const all={};let reference;
  const frame=(v,k)=>{const f=v.frames.find(f=>f.k===k);assert(f);return f;};
  for(const [name,p] of Object.entries(cases)){
    const {pace,slide,enter,hidden}=p.opts,fast=pace==='run',request=name!=='short'&&name!=='open';
    eq([hash(p.rows.slice(0,count)),hash(p.rows)],[prefix,p.commands]);
    const v=await continueNight(api,p),{steps,beats,summary:s}=v,r=s.result;
    if(!reference)reference=v;
    eq([hash(steps.slice(0,split)),hash(beats.filter(b=>b.step<split))],
       [hash(reference.steps.slice(0,split)),hash(reference.beats.filter(b=>b.step<split))]);
    eq([s.tape,s.steps,s.calls,r.jobsFixed,r.faultsAtEnd,r.win,r.caughtBy,r.catchWhile],
      [p.commands,fast?32056:dawn,Math.ceil(s.steps/per),3,[],!fast,fast?'listener':null,
        fast?request?'getting in':'idle':null]);
    const movement=steps.slice(split).filter(r=>r[4]!=='still');
    const total=169*rules.player.run/rules.player[pace];
    eq([movement.length,movement.every(r=>r[4]===pace)],[total,true]);
    const at=frame(v,slide),before=frame(v,slide-1);
    eq([at.phase,at.cur.code,at.cur.open,at.cur.held,before.pulses,before.cur.spent,at.pulses,at.cur.spent],
      ['free','H19',true,name!=='open',6,false,request?7:6,request]);
    close(point([at.x,at.z],[47.6,p.opts.z]),0,'same stance',1e-7);
    close(before.cur.d,name==='open'?0:.199,'before last sample',1e-7);
    close(at.cur.d,request?.2:name==='short'?.199:0,'travel at release point',1e-7);
    eq(s.uses.filter(([k])=>k>split),request?[[slide,'free']]:[]);
    eq(beats.filter(b=>b.step>split&&b.input.hide!==-1).map(b=>[b.step,b.input.hide]),
       request?[[enter-1,18]]:[]);
    eq(s.changes.filter(([k])=>k>split),!request?[]:
      [[enter,(enter-1)/hz,'entering'],...fast?[]:[[hidden,(hidden-1)/hz,'hidden']]]);
    let pressure=null;
    if(fast){
      // The input just before entering cover still sees the same hunt.
      // An idle loss must not be counted as a failed hide animation.
      eq(steps.slice(0,slide-1),reference.steps.slice(0,slide-1));
      eq(beats.filter(b=>b.step<slide),reference.beats.filter(b=>b.step<slide));
    }else{
      // finishEnter records proximity before the post-move sync. It
      // does not inject an order: count those at the input above.
      const prev=beats.find(b=>b.step===hidden-1-per);
      const awake=prev.actors.filter(c=>c.awake);
      eq(awake.length,3);
      const forced=awake.some(c=>c.path<=20);
      eq(forced,name==='walk');
      pressure={t:prev.t,paths:awake.map(c=>[c.id,c.path]),forced};
      eq(v.events.filter(e=>e.type==='hide'&&e.step>split),
         [{step:hidden-1,t:(hidden-1)/hz,type:'hide',hide:'H19',forced}]);
      assert(steps.slice(hidden-1).every(q=>q[5]==='hidden'&&q[6]===18));
    }
    const out={name,pace,moving:total,slide,mm:+(1000*at.cur.d).toFixed(4),request,
      entered:request?(enter-1)/hz:null,hidden:r.win?(hidden-1)/hz:null,
      seconds:s.t,fixed:r.jobsFixed,when:r.catchWhile,by:r.caughtBy,win:r.win,
      pressure,body:s.body,rules:s.rules,tape:s.tape};
    all[name]=out;
    if(log)console.log('Control',JSON.stringify(out));
  }
  eq([all.short.rules,all.short.body],[all.open.rules,all.open.body]);
  assert.notEqual(all.short.tape,all.open.tape);
  return all;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  console.log('Controls',hash(await controls(true)));
