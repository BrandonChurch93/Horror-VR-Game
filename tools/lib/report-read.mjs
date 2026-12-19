// Lead 945. Compare actual report, stored history, stepped catch and
// independently counted museum minutes. See FLOWS for creation / replay.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,digest} from './locker-night.mjs';
import {inspect} from './static-night-package.mjs';
import {books,boundaries} from './report-books.mjs';
import {page,native,flat,digits} from './report-evidence.mjs';
import {fit} from './report-layout.mjs';
import {helmet,cut} from './report-helmet.mjs';

const eq=assert.deepEqual;
const desktop=['early','edge','late'];
const keys=[...desktop,'fit','xr'];
function rejected(original,edits,check){
  const names=[];
  for(const [name,edit] of Object.entries(edits)){
    const clone=structuredClone(original);
    edit(clone);
    assert.throws(()=>check(clone),{code:'ERR_ASSERTION'},'accepted altered '+name);
    names.push(name);
  }
  return names;
}
function corrupt(pkg,saved,set){
  // In-memory controls, separated from the original receipts and the
  // negative timing result. A broken check must not count as an R450 fail.
  const controls={};
  for(const k of desktop){
    const {r,pictures}=set[k],first=q=>q.marks[0],last=q=>q.marks.at(-2);
    controls[k]=rejected(r,{
      trust:q=>{q.events[0].trusted=false;},
      switch:q=>{q.events.find(e=>e.value==='KeyF').steps++;},
      release:q=>{q.events.filter(e=>/^(keyup|mouseup)$/.test(e.type)).at(-2).steps++;},
      return:q=>{q.changes[3][1]++;},
      flash:q=>{q.rows.at(-1)[6]=true;},
      actor:q=>{last(q).result.caughtBy='lamp';},
      time:q=>{last(q).result.endT+=.25;},
      last:q=>{last(q).last+=' ';},
      ink:q=>{last(q).layout.parts[1].text='';},
      history:q=>{last(q).history[0].night++;},
      old:q=>{first(q).history=last(q).history;},
      restart:q=>{q.marks.at(-1).night=1;},
      local:q=>{q.requests.at(-1).hash='';},
      game:q=>{q.identity.served='';}
    },q=>{page(q,k,pkg);flat(q,pictures);});
  }
  const long=q=>q.layouts.find(v=>v.id==='loss'&&v.top.w===390);
  controls.fit=rejected(set.fit.r,{
    absent:q=>{q.layouts.pop();},
    invented:q=>{long(q).top.line='Game over';},
    over:q=>{long(q).top.parts[1].front[0]=false;},
    side:q=>{long(q).top.parts[1].lines[0][0]=-1;},
    scroll:q=>{long(q).top.scroll=1;},
    settings:q=>{long(q).top.parts[4].rect[1]=0;},
    history:q=>{long(q).top.history.push({});}
  },q=>fit(q,set.fit.pictures,saved));
  const at=(q,name)=>q.marks.find(v=>v.tag===name);
  controls.xr=rejected(set.xr.r,{
    axis:q=>{q.feed.find(v=>v.axes[0]===1).axes[0]=0;},
    hold:q=>{at(q,'guard').down=false;},
    second:q=>{at(q,'next').page.night=1;},
    title:q=>{at(q,'ready').phase='night';},
    cut:q=>{at(q,'lastDark').page.black=0;},
    event:q=>{q.rows.at(-1)[11]=[];},
    time:q=>{at(q,'report').t+=.25;},
    history:q=>{at(q,'report').history[0].line='';},
    missing:q=>{q.boards.at(-1).splice(1,1);},
    clipped:q=>{q.boards.at(-1)[1].ink[2]=1030;},
    oneEye:q=>{q.views.at(-1).gl.pop();},
    wrongFrame:q=>{q.views[0].steps++;},
    emulator:q=>{q.iwer='';}
  },q=>helmet(q,set.xr.pictures));
  controls.cut=rejected(set.cut.r,{
    route:q=>{q.feed.find(v=>v.axes[0]===1).axes[0]=0;},
    hit:q=>{q.rows.at(-1)[11]=[];},
    split:q=>{q.feed.at(-4).n++;},
    boundary:q=>{at(q,'black').page.black=1;},
    after:q=>{at(q,'after').veil.dark=0;},
    final:q=>{at(q,'lastDark').counts.caughtSteps--;},
    oneEye:q=>{q.views[1].gl.pop();},
    title:q=>{at(q,'back').page.last='';}
  },q=>cut(q,set.cut.pictures,set.xr));
  return controls;
}

export async function replay(dir,base,loss,win,catches){
  const pkg=inspect(dir),saved=books(loss,win,catches),time=boundaries();
  const set={},runs={};
  for(const k of keys){
    const visit=set[k]=await native(base,k);
    const {r,pictures,receipt}=visit;
    page(r,k,pkg);
    const view=k==='fit'?fit(r,pictures,saved):k==='xr'?helmet(r,pictures):flat(r,pictures);
    runs[k]={receipt,pictures:r.photos.map(p=>[p.name,p.stored,p.rgb]),local:r.requests.length,
      browser:r.identity.version,card:r.identity.card,view};
  }
  const visit=set.cut=await native(base,'cut');
  page(visit.r,'cut',pkg);
  eq(visit.r.identity,set.xr.r.identity);
  const span={receipt:visit.receipt,local:visit.r.requests.length,
    pictures:visit.r.photos.map(p=>[p.name,p.stored,p.rgb]),view:cut(visit.r,visit.pictures,set.xr)};
  eq(span.view.trace,runs.xr.view.trace);
  const ink=digits(set),a=runs.edge.view,b=runs.xr.view;
  eq(a.book,b.book);
  eq(desktop.map(k=>runs[k].view.book.endT),[61.75,62,62.25]);
  eq(desktop.map(k=>runs[k].view.correct.clock),['12:30 AM','12:31 AM','12:31 AM']);
  const wrong=[...desktop,'xr'].filter(k=>runs[k].view.wrong);
  for(const k of [...desktop,'xr']){
    const {book,correct,wrong}=runs[k].view;
    eq(time.slips.some(s=>s[0]===book.endT&&s[1]===book.clock&&s[2]===correct.clock),wrong);
  }
  const controls=corrupt(pkg,saved,set);
  pkg.site.clean();
  return {set,report:{version:1,game:pkg.summary.game,bundle:set.edge.r.identity.served,
    manifest:pkg.summary.manifest,saved,runs,span,ink,time,wrong,controls}};
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [dir,base,loss,win,catches,out,mode,...remaining]=process.argv.slice(2);
  assert(!remaining.length&&out&&['--make','--read','--strict'].includes(mode));
  const {report}=await replay(dir,base,loss,win,catches);
  const bin=Buffer.from(JSON.stringify(report,null,2)+'\n');
  if(mode==='--make')write(out,bin,{flag:'wx'});
  assert(bin.equals(read(out)),'receipt or saved evidence changed');
  console.log('Saved reports',Object.keys(report.saved.outcomes).length,report.saved.previous.length);
  for(const [k,{receipt,local,view:v}] of Object.entries(report.runs)){
    console.log(k,receipt,local,'local replies');
    if(k==='fit'){
      console.log('Layout controls',v.result.length,'scrolls',v.result.filter(t=>t.scroll>0).length,
        'side margin',Math.min(...v.result.map(t=>t.minMargin)),'gap',Math.min(...v.result.map(t=>t.gap)));
      console.log('Portrait report ink',v.prints);
    }else console.log(v.book.endT,v.book.clock,'due',v.correct.clock,'after',v.readAfter,'s',v.print);
    console.log('Rejected',k,report.controls[k].join(', '));
  }
  console.log('Report bands, inclusive pixel bounds',report.runs.xr.view.bands);
  console.log('Stereo boundary',report.span.receipt,report.span.local,'local replies');
  console.log('Catch steps',report.span.view.offsets,'RGB means',report.span.view.eyes.map(v=>v.means));
  console.log('Rejected cut',report.controls.cut.join(', '));
  console.log('Flat report ink',report.ink);
  console.log('Clock',report.time.slips.length,'of',report.time.changes,'minute changes late in',report.time.ticks,'ticks');
  console.log('Evidence SHA-256',sha(bin));
  console.log('Reports digest',digest(report.runs));
  if(report.wrong.length||report.time.slips.length){
    console.log('R450 FAIL: incorrect time saved and drawn in',report.wrong.join(', '));
    if(mode==='--strict')process.exitCode=2;
  }else console.log('R450 PASS');
}
