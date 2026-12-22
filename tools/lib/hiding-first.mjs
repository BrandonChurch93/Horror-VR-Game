// R594. Re-read the *first* settled view, not a view picked on a later
// turn. Kept apart: room contrast, a depth-tested diagnostic, the edges
// of the text panel and (in locker-layers) the pixels of the text itself.
// node tools/lib/hiding-first.mjs [--all] MATRIX_DIR ...
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {pages,scope} from './cover-live.mjs';
import {plan,opposite} from './cover-plan.mjs';
import {load} from './cover-audit.mjs';
import {program,meter} from './cover-sample.mjs';
import {play} from './cover-page.mjs';
import {installView,restoreCells,readCells} from './cover-view.mjs';
import {isFree} from '../play-lib.mjs';
import {hash,sha} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {gl} from './xr-edge-pair.mjs';
import {prior,card} from './locker-gap-live.mjs';

const eq=assert.deepEqual;
export const near=(a,b)=>assert(Math.abs(a-b)<2e-5,a+' vs '+b);
export const angle=(a,b)=>near(((a-b)%360+540)%360-180,0);
export function same(a,b){eq(a.length,b.length);a.forEach((v,i)=>near(v,b[i]));}
export function common(v,config,summary){
  const {seed,eye,hand,rows}=config;
  eq(v.config,JSON.parse(JSON.stringify(config)));
  eq([v.summary,v.script,v.scope,v.version,v.iwer,v.card],[summary,summary.js,scope,'159.0.8154.6',driver,card]);
  eq([v.stop,v.errors,v.failed,v.blocked,v.meter],[null,[],[],[],sha(meter.toString())]);
  eq([v.first.seed,v.first.player.room,v.begin.source,v.begin.light,v.begin.canvas],
    [seed,'office','VR sticks and hands',opposite(hand),{width:eye*2,height:eye}]);
  eq(v.visits.map(a=>a.id),rows.map(r=>r.id));eq(v.shots.map(s=>s.label),config.photos);
  for(const a of v.requests)eq([a.rejected,a.method,a.status],[null,'GET',200]);
  for(const [key,h] of [['index.html',summary.html],[summary.asset,summary.js]])
    eq(v.requests.filter(r=>r.key===key).map(r=>r.hash),[h]);
  eq([v.final.phase,v.final.player.hidden,v.final.over],['night',null,false]);
}
export function rules(v,t,step,requests,events){
  eq([v.events.length,v.final.t],[Math.ceil(step/t.period),v.events.at(-1).t]);
  for(const [i,q] of v.events.entries()){
    eq([q.step,q.rule,q.t],[i*t.period,i+1,i*t.period/t.hz]);assert(q.t<t.wake);
    const a=q.input;
    eq([a.fix,a.sw,a.tablet,a.bumps,a.throws,a.lures],[-1,-1,false,[],[],[]]);
  }
  eq(v.events.filter(q=>q.input.hide>=0||q.input.leave).map(q=>[q.step,q.input.hide,q.input.leave]),requests);
  eq(v.events.flatMap(q=>q.ev.map(e=>[q.step,e])),events);
}
export function transition({mode,r,by,t,trial,sent,requests,events,matrix=false}){
  const enter=mode==='in',at=k=>by[mode+'-'+k],ready=at('ready');
  const travel=enter?r.need:r.push,base=trial.base;
  same(ready.hand,enter?r.rest:r.inner);eq([ready.edge.held,ready.edge.need,ready.edge.mode],[false,travel,mode]);
  eq([sent.squeeze,sent.use,sent.edge.spent,sent.pulses],[1,true,true,base+1]);near(sent.edge.d,travel);
  eq(sent.last,{code:r.code,mode,kind:ready.edge.kind,open:true,step:sent.step-1});
  const start=1+Math.ceil(sent.step/t.period)*t.period,end=start+t[mode];
  eq([trial.request,trial.acceptance,trial.finish],[sent.last,start,end]);
  const a=at('accepted'),b=at('last'),arrive=at('arrive'),next=at('next'),clear=at('clear');
  eq([a.step,b.step,arrive.step,next.step,clear.step],[start,end-1,end,end+1,end+t.fade+(matrix&&enter?-1:1)]);
  for(const q of enter?[a,at('steering'),b]:[a,b]){
    eq([q.phase,q.shell,q.cut,q.torch],[enter?'entering':'exiting',false,1,enter]);
    angle(q.look,enter?r.look:r.out);
  }
  for(const q of [arrive,next,clear]){
    eq([q.phase,q.shell,q.hidden,q.spot,q.pulses],[enter?'hidden':'free',enter,enter?r.i:-1,enter?r.code:null,base+1]);
    angle(q.look,r.out);same([q.x,q.z],enter?r.spot:r.exit);
  }
  eq([arrive.torch,next.torch,clear.torch,clear.lit,clear.cut],[enter,false,false,false,0]);
  if(enter){
    near(clear.eye,r.eye);assert(clear.prompt.includes('get out'));
    if(matrix){
      const fading=at('fading');
      eq([fading.step,fading.phase,fading.spot],[clear.step-1,'hidden',r.code]);
      near(fading.cut,1/t.fade);assert(fading.cut>0);
    }
  }
  requests.push([start-1,enter?r.i:-1,!enter]);
  events.push([end-1,enter?{type:'hide',hide:r.code,forced:false}:{type:'unhide'}]);
}

// An independent second grid: work directly from each sparse record.
// An absent cell was identical in all three images; no assumption about
// its brightness is necessary. A diagnostic is never used to pass a miss.
function sparseGrid(bytes,n,full){
  const rows=[0,1].map(()=>({count:0,sum:0,mask:0,maskSum:0,edge:0}));
  for(let k=0;k<bytes.length;k+=148){
    const offset=bytes.readUInt32LE(k),x=offset/3%(2*n),y=Math.floor(offset/(6*n));
    assert(x%4===0&&y%4===0&&y<=n-4);
    const row=rows[Number(x>=n)],start=k+4;
    const a=bytes.subarray(start,start+48),b=bytes.subarray(start+48,start+96),c=bytes.subarray(start+96,start+144);
    assert(!a.equals(b)||!b.equals(c));
    if(full)for(let i=0;i<4;i++){
      const j=offset+i*6*n;assert(a.subarray(12*i,12*i+12).equals(full.subarray(j,j+12)));
    }
    const luma=p=>{
      let l=0;
      for(let i=0;i<48;i+=3)l+=.2126*p[i]+.7152*p[i+1]+.0722*p[i+2];
      return l/16;
    };
    const delta=Math.abs(luma(a)-luma(b)),mask=Math.abs(luma(c)-luma(b));
    if(delta>12){row.count++;row.sum+=delta;}
    if(mask>12){row.mask++;row.maskSum+=mask;}
    if(delta>12&&[0,n-4].includes(x%n))row.edge++;
  }
  const mean=(s,n)=>n?+(s/n).toFixed(1):0;
  return rows.map(r=>[r.count,mean(r.sum,r.count),r.mask,mean(r.maskSum,r.mask),r.edge]);
}
async function inspect(s,r,q,part,n){
  eq([s.label,s.step,s.clock,s.bounds,s.hide.i,s.hide.on,s.at],[r.id+'-view',q.step,q.t,q.bounds,r.i,true,r.view.place]);
  eq([s.subject.shown,s.subject.name],[true,'statue']);assert(isFree(...s.at)&&Math.abs(r.view.degrees)<=45);
  assert(Math.abs(Math.hypot(...s.at.map((a,i)=>a-r.spot[i]))-r.view.metres)<.01);
  assert(Math.hypot(s.subject.at[0]-s.at[0],s.subject.at[2]-s.at[1])<.05);
  eq(s.frames.map(f=>f.look),['game','omitted','depth','restored']);
  const first=s.frames[0];assert(s.parts>0);
  for(const [i,f] of s.frames.entries()){
    eq([f.frame,f.rig,f.words,f.head,f.flash,f.dark],[q.frame+i+1,q.rig,q.words,first.head,false,0]);
    eq([f.draws.omit,f.draws.error,f.draws.skipped],[false,0,0]);assert(f.draws.canvas>0);
    for(const h of [f.image.rgb,f.image.raw])assert(/^[0-9a-f]{64}$/.test(h));
    eq(f.gl.map(g=>[g.width,g.height,g.x,g.y]),[[n,n,0,0],[n,n,n,0]]);
  }
  angle(first.head.yaw,r.out);same([first.head.x,first.head.y,first.head.z],[q.x,q.eye,q.z]);
  eq([first.image.rgb,first.gl],[s.frames[3].image.rgb,s.frames[3].gl]);
  const saved=part(s.label+'.cells.gz');eq(sha(saved),s.packed);
  const bytes=gunzipSync(saved,{maxOutputLength:148*n*n/8});eq([sha(bytes),bytes.length],[s.cells,s.ncells*148]);
  const images=restoreCells(bytes,n);
  eq(s.eyes,readCells(images,n,s.head));
  const keep=s.eyes.some(e=>!e.grid.clears)||['H16','H22'].includes(r.code);
  eq(!!s.webp,keep);let full;
  if(keep){
    const b=part(s.label+'.webp');eq(sha(b),s.webp);
    const {data,info}=await sharp(b,{failOn:'warning',limitInputPixels:2*n*n}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[2*n,n,3,first.image.rgb]);
    eq(first.gl,[gl(data,n,0),gl(data,n,1)]);full=data;
  }
  const direct=sparseGrid(bytes,n,full);
  const eyes=s.eyes.map(({grid:g,depth:d,depthSignal,headStrong,depthHead},i)=>{
    eq(direct[i].slice(0,4),[g.changed,g.meanDifference,d.changed,d.meanDifference]);
    eq(g.clears,g.changed>=12&&g.meanDifference>=16);
    const status=g.clears?'contrast':!depthSignal?'no depth signal':d.clears?'weak contrast':'small depth signal';
    return {eye:g.eye,status,count:g.changed,mean:g.meanDifference,depth:d.changed,depthSignal,
      headStrong,depthHead,edge:direct[i][4],bounds:g.bounds,panel:s.bounds[i].whole};
  });
  return {hand:r.hand,code:r.code,name:r.name,metres:r.view.metres,angle:r.view.degrees,eyes,
    step:s.step,clock:s.clock,seed:r.seed,cells:s.ncells,webp:s.webp??null,rgb:first.image.rgb};
}
export async function page(c,config){
  const {v,part}=c,{hand,times:t,rows,eye:n}=config;
  common(v,config,prior);
  eq([config.suite,n,v.original,v.program,v.view],['matrix',800,sha(play.toString()),sha(program(config)),sha(installView.toString())]);
  eq(v.views.map(s=>s.label),rows.filter(r=>r.open).map(r=>r.id+'-view'));
  const requests=[],events=[],report=[],closed=[],clipped=[];
  let step=0,frame=v.begin.frame,pulses=0,checks=0;
  for(const [i,r] of rows.entries()){
    const a=v.visits[i],log=a.log,by=Object.fromEntries(log.map(f=>[f.key,f]));
    eq(log.length,Object.keys(by).length);
    eq([a.code,a.hand,a.open,a.absent,a.auto,v.first.hides.open.includes(r.code)],[r.code,hand,r.open,r.absent,true,r.open]);
    angle(a.aim.look,r.out);assert(isFree(...r.stand));same([by.offer.x,by.offer.z],r.stand);
    eq(by.offer.focus,{kind:'hide',i:r.i});
    for(const f of log){
      assert(Number.isInteger(f.n)&&f.n>0&&f.n<=60&&f.t<t.wake);step+=f.n;
      eq([f.step,f.asked,f.frame,f.steer,f.missing,f.trigger],[step,step,++frame,0,null,Number(f.key==='in-warning')]);
      eq([f.draws.omit,f.draws.canvas,f.draws.error,f.draws.skipped>0],[true,0,0,true]);
      eq([f.hands,f.trace.grip.length,f.trace.ray.length],[2,1,1]);
      same(f.trace.ray[0],f.pos);same(f.trace.grip[0],f.pos.map((x,k)=>x+v.begin.offset[k]));
      if(f.key==='in-clear')frame+=4;
      if(['in-ready','in-clear','out-clear','in-denied'].includes(f.key)){
        for(let e=0;e<2;e++){
          checks++;if(!f.bounds?.[e]?.whole)clipped.push([r.code,f.key,e,f.words,f.bounds?.[e]??null]);
        }
      }
    }
    if(!r.open){
      const f=by['in-denied'];eq([a.entry,a.exit],[undefined,undefined]);
      assert(log.every(f=>f.phase==='free'&&!f.shell&&f.spot===null&&!f.in&&!f.out));
      eq(log.filter(f=>f.use).map(f=>f.key),[r.absent?'in-warning':'in-shut']);
      eq([f.pulses,f.said],[pulses+=Number(!r.absent),r.name+': '+r.warning+'.']);
      assert(f.words.some(w=>w.includes(r.warning))&&f.step<f.until);
      closed.push({code:r.code,hand,absent:r.absent,words:f.words});continue;
    }
    for(const mode of ['in','out']){
      const enter=mode==='in',trial=enter?a.entry:a.exit,d=enter?r.need:r.push,at=k=>by[mode+'-'+k];
      eq([trial.kind,trial.falsePress,trial.base],['release',false,pulses]);
      const cancel=at('cancel');
      eq([cancel.n,cancel.squeeze,cancel.edge.held,cancel.pulses],[t.period,0,false,pulses]);near(cancel.edge.d,0);
      if(d){
        eq([at('begin').edge.held,at('half').edge.held,at('half').pulses],[true,true,pulses]);near(at('half').edge.d,d/2);
      }else{
        for(const q of [at('miss'),at('late')])eq([q.squeeze,q.edge.held,q.pulses],[1,false,pulses]);
      }
      eq([at('fresh').edge.held,at('fresh').squeeze],[true,1]);
      const sent=at(d?'finish':'fresh');
      eq(log.filter(f=>f.key.startsWith(mode+'-')&&f.use).map(f=>f.key),[sent.key]);
      transition({mode,r,by,t,trial,sent,requests,events,matrix:true});pulses++;
    }
    report.push(await inspect(v.views[report.length],r,by['in-clear'],part,n));
  }
  rules(v,t,step,requests,events);c.complete();
  return {page:config.name,visit:c.visit,step,frames:frame-v.begin.frame,checks,clipped,report,closed,
    rules:v.events.length,requests:v.requests.length,draws:4*report.length};
}
export async function survey(dirs,all=false){
  const expected=pages(await plan()).filter(c=>c.suite==='matrix'),records=[];
  for(const d of dirs){
    const capture=load(d),config=expected.find(c=>c.name===capture.v.config.name);
    assert(config&&!records.some(a=>a.page===config.name),d);
    const item=await page(capture,config);records.push(item);
    console.log(item.page,item.visit,item.report.length,item.closed.length,item.step,item.clipped.length);
  }
  if(all)eq(records.map(s=>s.page).sort(),expected.map(s=>s.name).sort());
  records.sort((a,b)=>a.page.localeCompare(b.page,'en'));
  const views=records.flatMap(a=>a.report),eyes=views.flatMap(a=>a.eyes),closed=records.flatMap(a=>a.closed);
  if(all){
    eq([views.length,eyes.length,closed.length],[46,92,30]);
    for(const items of [views,closed])for(const q of items.filter(s=>s.hand==='left')){
      const b=items.filter(s=>s.hand==='right'&&s.code===q.code);eq(b.length,1);
      if(q.eyes)eq([q.step,q.seed,q.metres,q.angle],[b[0].step,b[0].seed,b[0].metres,b[0].angle]);
    }
  }
  const tally=f=>eyes.filter(f).length,sum=k=>records.reduce((n,a)=>n+a[k],0);
  const totals={pages:records.length,views:views.length,eyes:eyes.length,closed:closed.length,
    withoutHandle:closed.filter(c=>c.absent).length,checks:sum('checks'),clipped:records.flatMap(a=>a.clipped),
    steps:sum('step'),rules:sum('rules'),frames:sum('frames'),draws:sum('draws'),requests:sum('requests'),
    clears:tally(e=>e.status==='contrast'),noDepth:tally(e=>!e.depthSignal),noHead:tally(e=>!e.headStrong),
    edge:tally(e=>!!e.edge),noPanel:tally(e=>!e.panel),full:views.filter(s=>s.webp).length,
    cells:views.reduce((n,a)=>n+a.cells,0)};
  return {records,totals,hash:hash(records)};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2),all=args[0]==='--all';if(all)args.shift();assert(args.length);
  const result=await survey(args,all);
  for(const item of result.records)for(const row of item.report)console.log('Room',JSON.stringify(row));
  console.log('First-view totals',JSON.stringify(result.totals));console.log('Survey',result.hash);
  process.exit(0);
}
