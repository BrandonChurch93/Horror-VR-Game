// R626. Fresh title to the next title, without stepping the playhead
// during image reads. The 1029th planned packet is unused. The ten
// frames at the end belong to the presentation clock, not the night.
// node tools/lib/after-cover-daycheck.mjs MORNING HELD OUT.json [subset]
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,readdirSync,writeFileSync,statfsSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,hash,hz,per,dt,rules,map} from './listener-walk.mjs';
import {card} from './locker-gap-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {mount} from './tree-xr-armour.mjs';
import {runBetween} from './trolley-pass-play.mjs';
import {follow,tracking,replay,signals,bearings,screenAt} from './between-audit.mjs';
import {build,load,game,manifest} from './after-cover-live.mjs';
import {installed,readMorning,end} from './after-cover-morning.mjs';
import {dawn} from './after-cover-dawn.mjs';
import {names,faces} from './trolley-keys.mjs';
import {button} from './trolley-return.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {WORDS} from '../../src/game/input.js';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const pick=(v,p,key)=>v.log[p.timeline.find(q=>q.label===key).i];
const checked=['step-25140','step-25437','step-32018','step-32558','end-120','end-390','end-450'];
const broken=[['J6','armour',26.25,424.5,4],['J1','plant',282.5,352.75,3],['J11','office',510.5,541.5,8]];

// The delayed sprint was played separately, not a save file loaded by
// this visit. The two runs sampled different images. Only the common
// controller, player, simulation and rig fields should be identical.
function start(item,other){
  const {v,p}=item,{v:b}=other;
  eq([v.summary,v.query,v.first,v.before,v.card,v.version,v.device],
    [b.summary,b.query,b.first,{phase:'title',night:0},card,'159.0.8154.6','Meta Quest 3']);
  eq([v.first.seed,v.first.night,v.first.player.room,v.first.brain,v.first.t,v.first.faults,v.first.result],
    [425,1,'office',null,0,[],null]);
  const common=['i','controls','nightSteps','phase','t','rule','player','actors','game','head','rig',
    'raw','cur','pulses','torch','lines','tabletState','boardState','prompt','inside','reports'];
  const callbacks=['step','rule','phase','input','sounds','events','witness','jobs','holding','track','h9','caught',
    'bucket','open','direct','guardNode','alarms','awake'];
  function same(a,b,keys){
    const rows=(a,n)=>a.slice(0,n).map(o=>keys.map(k=>{
      if(o.phase==='title'&&['t','rule','player','actors'].includes(k)){
        assert(!(k in o),k);return null;
      }
      assert(k in o,k);return o[k];
    }));
    const x=rows(a,b.length),y=rows(b,b.length);eq(hash(x),hash(y));return hash(x);
  }
  eq([b.log.length,b.beats.length,b.log.at(-1).game.steps],[537,1432,21477]);
  eq(p.rows.slice(0,b.log.length),b.log.map(o=>o.controls));
  return {visit:other.visit,packets:b.log.length,rules:b.beats.length,
    body:same(v.log,b.log,common),callbacks:same(v.beats,b.beats,callbacks)};
}

export function clocks(v,p){
  const {log,interruption:c}=v,{timeline,after,marks,omit,rows}=p;
  const issued=c.i+1,origin=log[2].clock,off=new Set(omit),live=[],skipped=[];
  eq([v.stop,hz,per,dt,p.seed,c.phase,c.t,c.catch,c.step,c.clock,c.result.win],
    [null,60,15,.25,425,'dawn',rules.night-dt,null,end,origin+end,true]);
  eq([rows.length,issued,timeline.at(-1).k,rows.at(-1).n,after.length,log.length],[1029,1028,43214,28,10,1038]);
  eq([end,timeline[c.i].k,log[c.i].controls.n],[rules.night*hz-per+1,end,32]);
  eq([rows[2].right.buttons[0],rows[3].right.buttons[0],rows[4].right.buttons[0]],[1,0,1]);
  let k=-hz,j=0;
  for(const [i,r] of log.entries()){
    const tail=i>=issued,u=i-issued,ending=i>=c.i,id='packet '+i;
    const packet=tail?{...rows[c.i],n:after[u]-(after[u-1]??0)}:rows[i];
    eq(r.controls,packet,id+' controls');
    assert(Number.isSafeInteger(packet.n)&&packet.n<=(hz)&&packet.n>=(i<3?0:1));k+=packet.n;
    const step=ending?end:Math.max(k,0),age=ending?k-end:0;
    if(!tail)eq([timeline[i].i,timeline[i].k],[i,step],id+' timeline');
    const phase=i<2||age>=hz*(rules.stage.dawn.doors+rules.stage.dawn.words)?'title':ending?'dawn':'night';
    eq([r.clock,r.i,r.count,r.phase,r.asked,r.game.steps,r.nightSteps],[origin+k,tail?null:i,log[0].count+i,
      phase,step,step,step],id+' clocks');
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light,r.catch],
      ['VR sticks and hands','visible',true,2,2,'quest','right',null],id+' headset');
    if(i>=2){
      const n=Math.ceil(step/per),{press,up,visible}=screenAt(p,step);
      eq([r.rule,r.t,r.controls.left.buttons[4],r.game.tablet,r.tabletState,r.result],
        [n-Number(ending),Math.max(0,n-1)*dt,Number(press),up,visible,ending?c.result:null],id+' state');
      if(!ending&&step>=2)eq([r.game.torch,r.torch.on],[false,false],id+' flashlight');
    }
    if(!ending)eq(r.reports,[]);
    const hidden=!tail&&off.has(i),d=r.draws;
    eq([d.omit,d.canvas>0,d.skipped>0,d.error],[hidden,!hidden,hidden,0],id+' draw');
    if(hidden)skipped.push(i);
    if(!ending&&!marks.includes(step))continue;
    const label=tail?'end-'+age:ending?'interrupted':'step-'+step;
    const s=v.shots[j++],f=s.frames[0];
    eq([hidden,s.index,s.step,s.clock,s.label,s.display.frame,s.display.identical,s.frames.length],
      [false,i,step,r.clock,label,r.count,null,1],id+' photograph');
    eq([f.frame,f.gl,f.mask,f.draws,f.head,f.rig,f.torch,f.veil,f.hide,f.edge,f.words],
      [r.count,s.display.gl,0,d,r.head,r.rig,r.torch,r.veil,r.hide,r.edge,r.lines],label);
    live.push(label);
  }
  eq(skipped,omit.filter(i=>i<issued));
  eq([j,v.shots.length],[40,marks.length+after.length]);
  return {origin,last:log.at(-1).clock,planned:rows.length,issued,unused:rows.length-issued,
    tail:after.length,skipped:skipped.length,pictured:live.length,controls:hash(log.map(r=>r.controls))};
}

// Install the collision faces from the checked-in room props; the
// abstract fallback key targets produce a different night entirely.
async function independent(api,plan,trace){
  const group=await mount(api,['breaker_lever','recorder_restart']),actions=[];
  const ref=trace({...api,makeFix(options){
    options.scene.add(group);
    const fix=api.makeFix(options);
    return {...fix,step(body,hand,info){
      const use=fix.step(body,hand,info);
      if(use)actions.push({k:body.steps+1,code:body.focus.o.code,use:true});
      return use;
    }};
  }},plan);
  return {...ref,actions};
}

function alarms(v){
  const work=[],credit=[0,0,0],events=[];
  for(const [idx,b] of v.beats.entries()){
    const t=idx*dt,k=b.input.fix;
    if(k!==-1){
      assert(broken[k]&&t>=broken[k][2]&&t<=broken[k][3]);
      credit[k]+=dt;work.push([t,broken[k][0],credit[k]]);
    }
    const live=broken.filter(([,room,at])=>at<=t).map(([key,room,at,fixed],i)=>
      [key,at,t<fixed?-1:fixed,credit[i]]);
    eq(b.alarms,live,'alarm progress '+t);
    eq(b.jobs,live.map(([code,,at])=>[code,at]));
    eq([b.power,b.sensor],[t>=282.5&&t<352.75,t>=26.25&&t<424.5],'effects '+t);
    for(const e of b.events)if(['break','fixed'].includes(e.type))events.push([t,e.type,e.job]);
  }
  eq(events,broken.flatMap(([code,,at,fixed])=>[[at,'break',code],[fixed,'fixed',code]]).sort(([x],[y])=>x-y));
  eq(credit,broken.map(a=>a[4]));eq(work.length,60);
  for(const r of v.log.slice(2)){
    const active=v.beats[r.t/dt].alarms.map(([code,brokeAt,fixedAt,worked],i)=>
      ({code,room:broken[i][1],brokeAt,fixedAt,worked,secs:broken[i][4],loud:false}));
    eq([r.faults,r.alerts,r.strobe,r.out],[active,active,r.t>=26.25&&r.t<424.5,r.t>=510.5&&r.t<541.5],
      'fault state '+r.game.steps);
  }
  return {events,credit,paid:work.length,hash:hash(work)};
}

export function fingers(v,p){
  const measures=[];
  for(const [i,name] of [...names,'recorder_restart'].entries()){
    const panel=i<4,part=panel?'sensor':'recorder',index=panel?i:0,tag=panel?'key':'button';
    const out=panel?[1,0,0]:button.out,face=panel?faces[i]:button.face,id=name+(panel?'@J6':'@J11');
    for(const pre of [true,false]){
      const label=tag+(pre?'Near':'In')+index,r=pick(v,p,label),s=r.switches[part];
      const b=s.buttons.find(a=>a.body===id),{tip}=r.switches.hand;
      eq([r.player.room,r.controls.left.buttons,s.kind,s.real,s.broken,s.use,b.role],
        [panel?'armour':'office',Array(7).fill(0),'buttons',true,true,!pre,'now'],label);
      assert(Math.abs(b.side)<1e-6);
      const depth=pre?-.03:.012;
      eq(round(b.depth),depth,label+' press depth');
      eq(b.face.map(round),face.map(round),label+' asset');
      assert(tip.every((x,c)=>Math.abs(x-face[c]+depth*out[c])<1e-6),label+' tip');
      const title=panel?'Hold the ringed key: '+(i+1)+' of 4':'Hold the recorder button until the timer ends';
      const alarm=r.faults.find(a=>a.code===(panel?'J6':'J11'));
      eq(r.prompt,title+' ('+(alarm.secs-alarm.worked).toFixed(1)+' s)',label+' instruction');
      eq(r.inside.map(o=>o.whole),[true,true],label+' fits');
      measures.push([r.game.steps,id,r.t,b.depth,b.side,r.prompt]);
    }
  }
  for(const [label,part] of [['keyHeld3','sensor'],['buttonHeld0','recorder']]){
    const r=pick(v,p,label),s=r.switches[part];
    eq([s.broken,s.share,s.use,r.strobe,r.out,r.prompt],[false,1,false,false,false,null]);
  }
  return measures;
}

export function report(v,p){
  const {final:f,interruption:c}=v,clock=clockText(rules.night,rules.night),d=rules.stage.dawn;
  const limit=(d.doors+d.words)*hz,t=rules.night-dt;
  eq([f.phase,f.over,f.step,f.t,f.seed,f.caught,f.brain,f.clock,f.player.room,f.player.hidden],
    ['title',true,rules.night/dt-1,t,425,null,null,'6:00 AM','office',null]);
  const {win,reason,caughtBy,jobs,jobsFixed,hides,bumps,faultsAtEnd}=f.result;
  eq([win,reason,caughtBy,jobs,jobsFixed,hides,bumps,faultsAtEnd],[true,'dawn',null,['J6','J1','J11'],3,1,0,[]]);
  const line='Night 1: you made it to 6 AM with all '+rules.jobs.count+' faults fixed. The chain dropped from the front doors.';
  const words='6 AM. The chain drops from the front doors.';
  const receipt={night:1,seed:425,win,reason,caughtBy,endT:t,clock,jobs,jobsFixed,order:v.first.order,shut:v.first.hides.shut,line};
  const help=['Horror VR Game',line,WORDS.headset.start,
    'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.',
    ...WORDS.headset.help,'Grey-box stand-ins: nothing here is final.'];
  eq(v.beats.flatMap(b=>b.sounds.filter(s=>['dawn','doors unchain','scream','catch hit'].includes(s.what))
    .map(s=>[b.witness.t,s])),[[t,{what:'dawn',chain:true}]]);
  const lobby=map.rooms.find(r=>r.id==='lobby').rects.reduce((a,b)=>a[3]>b[3]?a:b),out=[];
  for(const [j,r] of v.log.slice(c.i).entries()){
    const age=j?p.after[j-1]:0,title=age>=limit,wordsOn=!title&&age/hz>d.doors*.35;
    const pos=title?[map.start.x,map.start.y]:[(lobby[0]+lobby[2])/2,lobby[3]-map.wall-.06-4.2];
    const cut=age===0||age===limit?Math.max(0,1-r.controls.n/(hz*XR.dark.cut)):0;
    const dark=title?0:.85*Math.min(1,Math.max(0,(age/hz-d.doors)/.6));
    eq([r.rig.x,r.rig.z,r.rig.yaw,r.veil.cut,r.veil.dark].map(round),[...pos,180,cut,Math.max(cut,dark)].map(round));
    eq([r.player,r.actors,r.reports,r.isTitle,r.game,r.clockText,r.result,r.prompt,r.pulses],
      [f.player,f.creatures,[receipt],title,v.log[c.i].game,clock,f.result,null,2],'report '+age);
    eq([r.summaryLine,r.screen,r.closing,r.display],[title?line:'',title?'title':wordsOn?'words':null,
      wordsOn?words:'',title?help:wordsOn?[words]:[]]);
    out.push([age,r.phase,r.screen,r.veil.dark]);
  }
  eq(out.at(-1),[450,'title','title',0]);
  return {receipt,out};
}

export async function pictures(item,subset){
  const {v,dir}=item,rows=[],kept=[];
  for(const s of v.shots){
    const f=s.frames[0],h=f.image;
    for(const k of ['rgb','raw','webp'])assert(/^[0-9a-f]{64}$/.test(h[k]));
    rows.push([s.index,s.label,h.webp,h.rgb]);
    if(subset&&!checked.includes(s.label))continue;
    const [data]=await unpack(s,n=>{
      const f=join(dir,n);eq(realpathSync(f),resolve(f));return read(f);
    },v.eye);
    assert(data.some(x=>x!==0),s.label);
    kept.push(s.label);
  }
  eq(readdirSync(dir).sort(),['visit.json.gz',...kept.map(k=>k+'.webp')].sort());
  eq(kept,subset?checked:v.shots.map(s=>s.label));
  return {digest:hash(rows),count:rows.length,local:kept};
}

export async function verify(dir,base,subset){
  const item=readMorning(dir),{p,v,visit,observations}=item,first=start(item,load(base,'held'));
  const timing=clocks(v,p),grip=rawGrips(v,p),head=tracking(v,p);
  const faults=alarms(v),work=fingers(v,p),ending=report(v,p),eyes=await pictures(item,subset);
  const b=await build();
  try{
    const net=network(v,b);eq(net,{requests:123,distinct:122});
    const {api}=await engine(),ref=await independent(api,p.source,follow);
    const plain=await independent(api,installed(),runBetween);
    for(const k of ['steps','events','beats','actions'])eq(hash(ref[k]),hash(plain[k]),'uncut '+k);
    eq(ref.summary,{...plain.summary,tape:p.commands});
    // Counterexample: the old target planes do not reach any actual
    // J6 key. On this installed-mesh replay only J1 gets repaired.
    const wrong=await independent(api,dawn(),runBetween);
    const control=[wrong.summary.steps,wrong.summary.result.caughtBy,wrong.summary.result.tCatch,
      wrong.events.filter(e=>e.type==='fixed').map(e=>e.job)];
    eq(control,[30931,'lamp',515.5,['J1']]);
    eq(wrong.actions,ref.actions.filter(u=>u.code==='J1'));
    const actions=broken.map(([code])=>{
      const a=ref.actions.filter(x=>x.code===code);return [code,a[0].k,a.at(-1).k,a.length];
    });
    eq(actions,[['J6',25138,25471,226],['J1',20948,21166,179],['J11',32016,32491,476]]);
    const path=replay(v,p,ref),roots=bearings(v,p,ref),sound=signals(v);
    eq([path.steps,path.rules,sound.hash],[end,rules.night/dt,hash(plain.beats.flatMap(q=>q.sounds))]);
    const change=(i,edit)=>({...v,log:v.log.map((r,j)=>j===i?edit(r):r)});
    const at=label=>p.timeline.find(q=>q.label===label).i;
    assert.throws(()=>clocks(change(at('leftLever'),r=>({...r,clock:r.clock+1})),p),/clocks/);
    assert.throws(()=>fingers(change(at('keyIn1'),r=>({...r,switches:{...r.switches,
      sensor:{...r.switches.sensor,use:false}}})),p),/keyIn1/);
    assert.throws(()=>alarms(change(at('buttonIn0'),r=>({...r,out:false}))),/fault state/);
    assert.throws(()=>report(change(v.log.length-1,r=>({...r,reports:[]})),p),/report 450/);
    return {game,manifest,hz,visit,observations,program:v.program,commands:v.commands,original:p.original,control,
      net,first,timing,grip,head,actions,path,roots:roots.hash,sound,faults,work,ending,eyes,
      rejected:['clock drift','missing key','false camera recovery','missing night report']};
  }finally{b.site.clean();}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,base,out,mode,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(out&&(!mode||mode==='subset'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const result=await verify(dir,base,mode==='subset'),buf=Buffer.from(JSON.stringify(result)+'\n');
  const space=statfsSync('.');assert(space.bavail*space.bsize>2101248*1024+buf.length+1048576);
  writeFileSync(out,buf,{flag:'wx',flush:true});assert(read(out).equals(buf));
  console.log('Verified morning',sha(buf),result.timing,result.actions,result.faults,result.eyes,result.ending.receipt.line);
}
