// R811. Compare the same inputs with two draw schedules, not two
// walks. Replay each original and its observation marks separately.
// node --max-old-space-size=3900 tools/daybreak-check.mjs [full late]
// node --max-old-space-size=3900 --import ./tools/daybreak-trial.mjs tools/daybreak-check.mjs trial
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {fixtures,seal} from './afterlight-room.mjs';
import {play,mark} from './crossfire-run.mjs';
import {take,cases,compareTapes} from './daybreak-tape.mjs';
import {replay} from './lib/chiller-sight.mjs';
import {hash,per,dt,hz} from './lib/listener-walk.mjs';
export {fixtures,take};
const eq=assert.deepStrictEqual;
const names=['1','5','9','enter'].map(k=>'reset_key_'+k+'@J6');
const times=(a,n)=>Array.from({length:n},(_,i)=>a+per*i);
const at=357.75;
eq([per,hz,dt],[15,60,.25]);
const reset=[
  '1966492baddad9a92b3495d1af00f96510e47b7d9819214ef47131a7c882a0b8',
  '23a9713b498a3ec60533dedc106a76e4fe6cecbcd0b2618cb301747ff6dcd089'
];
const original=[
  '8ec099882da31e40728aebe54a3039881cef5d2dbf7c419e22e998cbfc498cb5',
  '9132212576cd203c636777d0b23add9fa011d82c3069f278ce5bd753125be8f7'
];
const corrected=[
  '23490d5c87e1377e433222c120c80b90050ec215aa0049401fb275e7fc5bacfb',
  'f2b4d53e3e3e3c4756150f4738e8de0f7c5c8889ea57a836eaa4179fef869775'
];
const failure='Night 1: The Lamplighter caught you at 4:17 AM, with 1 of 3 faults fixed.';
const locked='Night 1: 6 AM came with 2 of 3 faults fixed. Still broken: the cameras drop out. The doors stayed chained.';
const success='Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.';

// Independent tick ledger. The button credited at step k is the one
// sampled before the callback at k/60; its effect first shows at k+1.
// In the single long gap there is a fifth tick on 1 AND a lost tick
// on 5. Just comparing progress after 5 would hide the error.
function work(p,run){
  const {options:o,extra,hit,win}=p,{ref:r,links}=run;
  const counts=[4+Number(extra),o.one?0:extra&&o.gap?3:4,o.one?0:4,
    o.shallow||o.one?0:extra||o.release?3:4];
  const keys=[25140,25245,25350,25440].flatMap((k,i)=>times(k,counts[i]));
  const restart=hit?[]:o.back?[...times(32025,16),...times(32325,16)]:times(32025,win?32:31);
  const credits=r.beats.filter(q=>q.t>=at&&q.input.fix>=0);
  const paid=[...keys.map(k=>[k,0]),...restart.map(k=>[k,2])];
  eq(credits.map(q=>[q.step,q.input.fix]),paid,p.key+' payments');
  for(const q of credits){
    eq(q.input.pace,'still');eq(r.steps[q.step-1][9],true);
  }
  const sensor=keys.length===16?keys.at(-1)/hz:-1;
  const recorder=restart.length===32?restart.at(-1)/hz:-1;
  eq([sensor,recorder],[hit?-1:extra?424.5:424.75,win?o.back?542.5:541.5:-1]);
  eq(links.length,r.beats.length-at/dt);
  let a=0,b=0;
  for(const [i,q] of links.entries()){
    const t=at+i*dt,k=t*hz;
    if(k===keys[a])a++;
    if(k===restart[b])b++;
    const active=sensor<0||t<sensor,down=t>=510.5&&(recorder<0||t<recorder);
    eq([q.t,q.strobe,q.lure,q.down,q.dark],[t,active,active?[6,5]:null,down,false]);
    eq(q.jobs,[['J6',a*dt,active?-1:sensor],['J1',3,352.75],
      ...(t>=510.5?[['J11',b*dt,down?-1:recorder]]:[])]);
    const beat=r.beats[t/dt];
    eq(beat.sounds.filter(s=>s.what==='fault').map(s=>s.job),
      [...(active?['J6']:[]),...(down?['J11']:[])]);
    eq(beat.sounds.filter(s=>s.what==='fault fixed').map(s=>s.job),
      t===sensor?['J6']:t===recorder?['J11']:[]);
  }
  eq([a,b],[keys.length,restart.length]);
  const changes=r.events.filter(e=>e.job).map(e=>[e.t,e.type,e.job]);
  eq(changes,[[26.25,'break','J6'],[282.5,'break','J1'],[352.75,'fixed','J1'],
    ...(hit?[]:[[sensor,'fixed','J6']]),[510.5,'break','J11'],...(win?[[recorder,'fixed','J11']]:[])]);
  return {counts:[...counts,b],sensor,recorder,paid:hash(paid),effects:hash(links)};
}

function threat(p,r){
  // replay() observes perception BEFORE movement, then checks each
  // completed rule against the controller run, including all actors.
  const rays=replay(r),found=rays.filter(q=>q.t>=at&&q.sees);
  eq(found.map(q=>[q.t,q.range,q.old,q.exact,q.graph.hits,q.moving.solid,q.after.caught]),
    p.hit?[4.229476921142923,2.3604142226065536,1.5908389851118632].map((d,i)=>
      [515+i*dt,d,['lamp'],['lamp'],0,0,i===2]):[]);
  eq(r.events.filter(e=>e.t>=at&&!e.job&&e.type!=='aware').map(e=>[e.t,e.type,e.who]),
    p.hit?[[515,'hunt','lamp'],[515.5,'caught','lamp']]:[[530,'wake','statue']]);
  return hash(rays);
}

function buttons(c,rows){
  const {p,phase,k,game,state:s,vr}=c,L=p.labels;
  if(phase!=='night'||!p.marks.includes(k)||k<L.keyNear0)return;
  const rack=k>=L.facedRecorder,code=rack?'J11':'J6',v=s.fix.pieces[code];
  const n=game.session.night,j=n.jobs[rack?2:0],active=j.fixedAt<0;
  const light=game.things.tellLight().tells.find(t=>t.code===code);
  eq([j.code,v.real,v.told,v.adopted,v.drawn,v.broken,v.target,light.set],
     [code,true,true,false,false,active,j.prog/j.secs,light.colour]);
  assert(active?['#400000','#ff2a1a'].includes(light.set):light.set==='#30d060');
  eq(v.parts.map(x=>x.body),rack?['recorder_restart@J11']:names);
  eq(v.turn,active?rack?0:Math.floor(j.prog):-1);
  eq(v.parts.map(x=>x.ring),v.parts.map((_,i)=>i===v.turn));
  eq(game.session.state().effects.camerasOut,n.F.nocam);
  if(k===25200)eq([v.turn,v.pressed,v.target,v.use,vr.source.last.use,s.words.prompt],
    [1,0,.25,p.extra,p.extra,'Hold the ringed key: 2 of 4 (3.0 s)']);
  const i=[L.keyIn0,L.keyIn1,L.keyIn2,L.keyIn3,L.buttonIn0].indexOf(k);
  if(i>=0){
    const index=rack||p.options.one?0:i,t=v.parts[index];
    const shallow=i===3&&!!p.options.shallow;
    eq([t.measured,Math.round(t.fromRest*1000),v.pressed],[true,shallow?5:12,shallow?-1:index]);
  }
  rows.push([mark(c),code,v.turn,v.pressed,v.target,v.use,light.set,s.words.prompt]);
}

function outcome(p,run,starts){
  const {proof,result,after}=run,r=proof.report;
  eq([r.night,r.seed,r.jobs,r.win,r.caughtBy,r.reason,r.jobsFixed,r.endT,r.clock,r.line],
     [1,425,['J6','J1','J11'],p.win,p.who,p.hit?'caught':p.win?'dawn':'jobs left broken',
      p.hit?1:p.win?3:2,p.hit?515.5:719.75,p.hit?'4:17 AM':'6:00 AM',p.hit?failure:p.win?success:locked]);
  eq(result.faultsAtEnd,p.hit?['J6','J11']:p.win?[]:['J11']);
  if(p.hit)eq([result.catchWhile,after.at(-1).slice(0,2)],['travel',[179,1]]);
  else{
    eq(after[0].at(-1),.85);
    eq([after.at(-1)[0],after.at(-1).at(-1)],[389,p.win?-.03025:.85]);
  }
  const when=(p.hit?180:390)+hz;
  eq(starts.map(([k,n,age,trigger])=>[k,n,age,trigger]),[[0,0,when,1],[per,per,when+per,0]]);
  eq([proof.next,proof.end],reset);
}
export async function verify(f,p,watch){
  const L=p.labels,buttonsSeen=[],starts=[];
  const actual=f.stock.lib.api.makeFix.toString().includes('const count = j.prog / j.secs;');
  eq(actual,p.trial,'supply --import ./tools/daybreak-trial.mjs AND trial for the trial');
  if(actual)(await import('./daybreak-trial.mjs')).checked(f);
  const route={seal,from:at,calls:[[L.take,'H9','in'],[L.takeOut,'H9','out']],
    tablet:k=>k>=L.firstUp&&k<L.firstDown||k>=L.secondUp&&k<L.secondDown,
    compare:(a,b)=>{
      for(const k of ['steps','calls','body','rules','changes','result'])eq(a.summary[k],b.summary[k],p.key+' '+k);
    },
    observe:n=>({jobs:n.jobs.map(j=>[j.code,j.prog,j.fixedAt]),strobe:n.F.strobe,
      lure:n.F.lure[1],down:n.F.nocam,dark:n.F.dark}),
    restart:({k,row,age,state:s,game,next})=>{
      eq([game.session.seed,k,next.length,s.way.pulses,s.tablet.shown,s.fix.pieces.J6.turn,
        s.fix.pieces.J11.turn,game.session.state().faults],[426,k,k,2,-1,-1,-1,[]]);
      starts.push([k,row.n,age,row.left.buttons[0],s.fix.hand.tip.slice()]);
    }};
  const run=await play(f,p,c=>{buttons(c,buttonsSeen);watch?.({...c,pool:f.stock.pool});},route);
  const {proof}=run;
  if(p.key==='full')eq([proof.body,proof.rules],p.trial?corrected:original);
  const credit=work(p,run),sight=threat(p,run.ref);
  outcome(p,run,starts);
  const record={key:p.key,trial:p.trial,tape:p.tape,changes:p.changes,...credit,sight,
    buttons:hash(buttonsSeen),starts,outcome:proof.report.reason};
  return {proof,record,stamp:hash([proof,record])};
}
function pairs(rows,trial){
  const get=key=>rows.find(r=>r.record.key===key);
  const unique=(ks,read)=>new Set(ks.map(k=>read(get(k)))).size;
  const whole=['full','before','after','dense'],short=['short','early','late','last','fine','gap15','gap14'];
  for(const group of [whole,short]){
    eq(unique(group,r=>r.record.tape),1);
    eq(unique(group,r=>r.proof.rules),trial?1:group===whole?2:3);
    eq(unique(group,r=>r.proof.report.reason),trial||group===whole?1:2);
    if(trial)eq(unique(group,r=>r.proof.body),1);
  }
  eq(get('short').proof.first,get(trial?'fine':'full').proof.first);
  eq(unique(cases,r=>r.proof.controls),cases.length);
  // Do NOT report a clean hand reset at the start edge. At zero steps
  // the cached tip still depends on the previous ending.
  eq(unique(cases,r=>hash(r.record.starts[0][4])),2);
  eq(unique(cases,r=>hash(r.record.starts[1][4])),1);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),trial=args[0]==='trial',rows=[];
  if(trial)args.shift();
  compareTapes();
  const f=await fixtures();
  for(const key of args.length?args:cases){
    const r=await verify(f,take(key,trial)),{record:m,proof:b}=r;
    rows.push(r);
    console.log('Route',key,r.stamp,JSON.stringify([m.counts,m.sensor,m.recorder,m.outcome,
      b.body.slice(0,12),b.rules.slice(0,12)]));
  }
  if(!args.length){
    pairs(rows,trial);
    const total=k=>rows.reduce((a,b)=>a+b.proof[k],0);
    console.log('Daybreak',trial?'trial':'game',rows.length,total('steps'),total('beats'),
      ...['dawn','caught','jobs left broken'].map(s=>rows.filter(r=>r.record.outcome===s).length),
      hash(rows.map(r=>r.stamp)),hash(rows.map(r=>r.proof.controls)));
  }
}
