// R675. Independent file and pixel reader. No game, route generator,
// intent evaluator or shared eye meter. A presentation sample is not
// a gameplay step. The short control left six catch displays out.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {evidence,eye} from './shrine-guards.mjs';
import {count} from './lattice-guards.mjs';
import {grid} from './spill-guards.mjs';
import {halves,match,pixels} from './relay-split.mjs';

const eq=assert.deepStrictEqual,rev='33f1b91360ae041a4860302f910ad46532788985';
const modes=['probe','dash','veil'];
const sha=b=>createHash('sha256').update(b).digest('hex'),hash=x=>sha(JSON.stringify(x));
const sizes={dash:[1246,2428,36406,606.75],veil:[1547,2880,43186,719.75]};
const tapes={dash:'bc5d6c14c3a9fceea39002548462df29e24fdb79e57cc7320729acd2c4bb178d',
  veil:'75cda25649cd40123c34cd3bff5a20bfe0c6a039b474bd9eca68b2a311acbfcf'};
const first=v=>v.log.slice(0,v.interruption.i+1);
const second=v=>v.log.slice(v.interruption.i+1);
const get=(v,k)=>{const r=v.log.find(r=>r.game.steps===k);assert(r,v.mode+' '+k);return r;};
const round=x=>+x.toFixed(6);
const pose=r=>[r.game,r.head,r.hand,r.cur,r.intent,r.player,r.actors,r.alerts,r.grasp,r.pulses,r.tabletWords];
const result=r=>[r.phase,r.game,r.t,r.result,r.night,r.seed,r.screen,r.caught?.black,r.nightClock,r.reports,r.summaryLine];
// Keep the unphotographed turn in the regression, too. These are
// projected corners fitted to the two lenses, NOT a count of lost
// letters. The first eye at 37781 rounds to 0 even though it fails.
function edges(a){
  const shown=a.slice(1241).filter(r=>r.prompt);
  eq([shown.length,shown[0].game.steps,shown.at(-1).game.steps],[135,37740,43185]);
  const outside=[];
  for(const r of shown){
    eq(r.inside.length,2);
    if(r.inside.every(e=>e.whole))continue;
    eq([r.game.phase,r.game.focus,r.controls.left.buttons[1],r.prompt],
      ['free',{kind:'hide',i:16},0,'Left grip on the edge, pulled open: hide in here (Upright sarcophagus)']);
    assert(r.inside.every(e=>e.ahead&&e.across[1]<1&&e.down[0]>0&&e.down[1]<1));
    outside.push([r.game.steps,...r.inside.map(e=>[e.across[0],e.whole])]);
  }
  eq(outside,[[37781,[0,false],[-.029,false]],[37801,[.009,true],[-.026,false]],
    [37806,[-.161,false],[-.201,false]]]);
  return shown.map(r=>[r.game.steps,r.prompt,r.inside]);
}
function controls(v){
  const m=v.mode,run=m==='dash',hit=v.interruption;
  const buffer=read('out/work/effigy522-control/'+m+'-visit.json.gz');
  assert(read('out/work/checks522-xrGlanceControls.out','utf8').includes(sha(buffer)));
  const small=JSON.parse(gunzipSync(buffer));
  eq([small.card,small.version,small.eye,small.summary,small.device,small.first],
    [v.card,v.version,144,v.summary,v.device,v.first]);
  for(const u of [small,v]){
    const a=first(u),h=u.interruption;
    eq([a.length,u.beats.length,h.step,h.t],sizes[m]);
    eq([a[0].phase,a[2].phase,a[2].seed,a[2].night],['title','night',12,1]);
    eq(hash(u.log.map(r=>r.controls)),u.commands);
    eq(hash(a.map(r=>r.controls)),tapes[m]);
    eq(hash(a.slice(0,1229).map(r=>r.controls)),'9d04de0a30ee9696ef2da4aed756682f0c81ce80b983b6bf02c89e72d9d90a43');
    eq([a[1228].game.steps,a[1240].game.steps],[36259,36379]);
    eq(a.slice(1229,1241).map(r=>[r.controls.n,r.controls.right.axes[2]]),Array(12).fill([10,1]));
    const dt=a[2].clock;
    for(const [i,r] of a.entries()){
      if(i<2)continue;
      eq(r.clock-dt,r.game.steps);eq(r.clock-a[i-1].clock,r.controls.n);
    }
    const trigger=(side,b)=>a.slice(1229).filter(r=>r.controls[side].buttons[b]).map(r=>r.game.steps);
    eq(trigger('right',0),run?[]:[36380,37951]);eq(trigger('left',3),run?[36380]:[]);
    eq(trigger('left',1),run?[]:[37852,37858,37864,37870,37876,37877,37879]);
    eq(a.slice(1229).filter(r=>r.intent.use).map(r=>r.game.steps),run?[]:[37877]);
    eq(u.beats.filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide]),
      [[4440,19],[7290,6],[21390,21],...run?[]:[[37890,16]]]);
    eq([h.result.caughtBy,h.result.win,h.result.jobsFixed,h.result.hides,h.result.faultsAtEnd],
      [run?'statue':null,!run,3,run?3:4,[]]);
    const rest=second(u),end=run?180:390;
    const ages=rest.map(r=>r.clock-h.clock);
    eq(ages,run?[...u.eye===144?[22,72,85,145,179,180]:[1,6,12,22,27,42,72,84,85,145,179,180],240,240,255]:
      [60,90,120,180,210,240,300,360,389,390,450,450,465]);
    for(const [i,r] of rest.entries()){
      const row=structuredClone(a.at(-1).controls);
      row.n=ages[i]-(ages[i-1]??0);
      for(const side of ['left','right']){
        row[side].buttons.fill(0);row[side].axes.splice(2,2,0,0);
      }
      if(i===rest.length-2)row.left.buttons[0]=1;
      eq(r.controls,row,m+' ending controls '+i);
    }
    eq(rest.slice(-4).map(r=>[r.clock-h.clock,r.phase,r.night,r.seed,r.game.steps]),
      [[end,'title',1,12,h.step],[end+60,'title',1,12,h.step],[end+60,'night',2,13,0],[end+75,'night',2,13,15]]);
    const next=rest.at(-1);
    eq([next.player.room,next.game.x,next.game.z,next.alerts,next.result,next.reports],
      ['office',23,37.4,[],null,rest.at(-3).reports]);
  }
  const body=hash(first(v).map(pose));
  eq(hash(first(small).map(pose)),body,m+' guard');
  eq(hash(small.beats),hash(v.beats),m+' night rules');eq(small.nextBeats,v.nextBeats);
  const tag=(u,r)=>[r.clock-u.interruption.clock,r.phase,r.game.steps].join(':');
  const displays=new Map(second(v).map(r=>[tag(v,r),r]));
  eq(displays.size,second(v).length);
  for(const r of second(small)){
    const pair=displays.get(tag(small,r));assert(pair);eq(result(pair),result(r));
  }
  const tail=first(v).slice(1241),stop=run?hit.step:37760,start=run?36379:36994;
  const moving=tail.filter(r=>r.game.steps>start&&r.game.steps<=stop);
  let distance=0,steps=0;
  for(const r of moving){
    const previous=v.log[r.i-1].game,n=r.controls.n;
    const length=Math.hypot(r.game.x-previous.x,r.game.z-previous.z);
    eq([r.game.pace,r.player.room],[run?'run':'sneak','antiq']);
    assert(Math.abs(length-(run?4:1)*n/60)<1e-10,m+' travel '+r.game.steps);
    distance+=length;steps+=n;
  }
  eq(steps,run?27:766);
  const grip=[];
  if(!run){
    const boards=edges(first(v));
    eq(boards,edges(first(small)));
    console.log('Prompt geometry',boards.length,hash(boards));
    const origin=get(v,37852).grasp.grip;
    for(const [k,mm] of [[37852,0],[37858,50],[37864,100],[37870,150],[37876,199],[37877,201],[37879,201]]){
      const r=get(v,k),d=1000*(origin[2]-r.grasp.grip[2]),a=r.cur;
      assert(Math.abs(d-mm)<.001);
      eq([a.code,a.mode,a.held,a.need,a.spent,r.intent.use,r.pulses],
        ['H17','in',true,.2,mm>200,k===37877,mm>200?7:6]);
      eq(a.d===.2,mm>200);grip.push([k,round(d),round(a.d*1000),r.pulses]);
    }
    eq([get(v,37880).cur.held,get(v,37891).game.phase,get(v,37951).game.torch,
      get(v,37966).game.phase,get(v,43185).player.hidden],[false,'entering',false,'hidden','H17']);
    const held=v.beats.filter(r=>r.step>=36390&&r.step<=37950).map(r=>r.witness.cast[0]);
    eq(held.length,105);assert(held.every(a=>a.mode==='chase'&&hash(a.at)===hash(held[0].at)));
    const end=v.beats.filter(r=>r.step>=37965);
    assert(end.every(r=>r.witness.hidden===16&&r.witness.cast.every(c=>c.knows!==16)));
    eq(end.filter((b,i)=>!i||b.witness.cast[0].mode!==end[i-1].witness.cast[0].mode)
      .map(b=>[b.step,b.witness.cast[0].mode]).slice(0,3),[[37965,'goto'],[38115,'search'],[38835,'patrol']]);
  }
  const summary=[m,steps,round(distance),second(small).length,second(v).length,grip,body,hash(v.beats),hash(v.nextBeats)];
  console.log('Control',JSON.stringify(summary));return summary;
}
function bearing(row){
  const [x,,z]=row.figures[0].at,dx=x-row.head.x,dz=z-row.head.z;
  const h=row.head.yaw*Math.PI/180,co=Math.cos(h),sn=Math.sin(h);
  const forward=-dx*sn-dz*co,left=dz*sn-dx*co;
  return {degrees:round(Math.atan2(left,forward)*180/Math.PI),metres:round(Math.sqrt(left*left+forward*forward))};
}
export async function check(){
  sharp.cache(false);sharp.concurrency(1);
  const {visit,decode,book,finish}=evidence(522,'effigy',rev,modes,null,'software');
  const seen=[],control=[],visits={},dark=[];
  let frames=0,figures=0,letters=0,example;
  for(const [i,m] of modes.entries()){
    const v=visits[m]=visit(i);eq([v.first.seed,v.first.night],[12,1]);
    if(i)control.push(controls(v));
    for(const s of v.shots){
      const q=book.views[seen.length],r=v.log[s.index],k=s.step,id=[m,k,s.age??0];
      eq([q.m,q.k,q.age,q.t,q.phase,q.live,q.cover,q.room,q.lens],
        [...id,r.t,r.phase,s.frames[0].rgb,r.game.phase,r.player.room,hash(s.draw.eyes)]);
      const images=await decode(m,s);frames+=images.size;
      if(!i){seen.push([id,...[0,1].map(e=>count(images,e,s,q,false))]);continue;}
      const visible=r.night===1&&(r.phase==='night'||r.phase==='caught'&&!r.caught.black);
      eq([s.actor,q.actor,q.action,q.seed,q.night,q.grip,q.hide,q.dark,q.prompt,q.tablet,q.torch],
        [0,'statue',r.actors[0].mode,r.seed,r.night,r.controls.left.buttons[1],r.player.hidden,
          round(r.veil.dark),r.prompt,false,r.game.torch]);
      eq([images.has('pursuer'),images.has('bare'),q.direction],[visible,!!r.prompt,visible?bearing(r):null]);
      if(!visible)eq([...images.keys()],['live']);
      const live=images.get('live'),eyes=halves(live);
      match(q,live,eyes,true);
      if(!live.some(Boolean))dark.push(id);
      const off=visible?halves(images.get('pursuer')):null;
      if(visible)figures++;
      if(r.prompt)letters++;
      const data=[id,q.direction];
      for(const e of [0,1]){
        const fields=eye(images,s,e,q),part=[sha(eyes[e]),fields];
        if(visible){
          const d=q.eyes[e],body=pixels(eyes[e],off[e],s.head[e]);
          for(const key in body)eq(body[key],d.body[key],id.join(':')+' eye '+e+' '+key);
          part.push(grid(eyes[e],off[e],d.grid));
        }
        data.push(part);
      }
      if(m==='veil'&&k===37200)example={q,live,eyes,s,images};
      seen.push(data);
    }
  }
  const files=finish(frames),common=v=>first(v).slice(0,1241).map(r=>[r.controls,pose(r)]);
  eq(hash(common(visits.dash)),hash(common(visits.veil)));
  eq(visits.dash.nextBeats,visits.veil.nextBeats);
  eq([seen.length,book.views.length,book.totals.drift],[58,58,0]);
  const {q,live,eyes,s,images}=example;
  assert.throws(()=>match(q,live,[eyes[1],eyes[0]],true),assert.AssertionError);
  const bad=structuredClone(q);bad.eyes[0].body.changed++;
  assert.throws(()=>eye(images,s,0,bad),assert.AssertionError);
  console.log('Guards',seen.length,frames,files,figures,letters,JSON.stringify(dark),hash({seen,control}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await check();
