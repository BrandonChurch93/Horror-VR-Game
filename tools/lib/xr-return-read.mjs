// R439. Examine the click trace and original pixels, not only the reporter verdict.
// node tools/lib/xr-return-read.mjs CHECKOUT TAG [CHECKOUT TAG]
// Exit 2 = the first click in the night was lost. Even a successful recovery
// does not turn this into a pass. No physical keyboard or headset is tested.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import sharp from 'sharp';
import {hash} from './tablet-warning-fixture.mjs';
const eq=assert.deepStrictEqual;
const args=process.argv.slice(2);
assert([2,4].includes(args.length));
const reports=[];
async function examine(path,tag){
 const root=resolve(path);
 const git=(...a)=>execFileSync('git',['-C',root,...a],{encoding:'utf8'}).trim();
 assert(/^[a-zA-Z0-9-]+$/.test(tag));
 const dir='out/work/tablet-warning-'+tag+'/',source=read(dir+'report.json'),r=JSON.parse(source);
 eq([r.complete,r.test,r.kind,r.rev,r.tree,r.seed,r.errors,r.network],
  [true,'enter by click','xr',git('rev-parse','HEAD'),git('rev-parse','HEAD^{tree}'),1,[],[]]);
 eq(git('status','--porcelain','--','src','data','config','public','tools','index.html'),'');
 const script=read(root+'/dist/index.html','utf8').match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
 eq([r.script,r.bundle],[script,hash(read(root+'/dist/'+script))]);
 assert(Object.keys(r.payload).length);
 for(const [p,digest] of Object.entries(r.payload)){
  assert(!p.includes('..')&&!p.startsWith('/'));eq(hash(read(root+'/public/'+p)),digest);
 }
 const {rows,actions,events}=r,by=Object.fromEntries(rows.map(s=>[s.id,s]));
 eq(rows.length,Object.keys(by).length);
 eq(rows.at(-1).events,events.length);
 eq(r.ends,[['exitTitle','initial'],['exitNight','office']].map(([id,from])=>({id,from,how:'session.end',coveredBy:by[from].hit})));
 for(const e of r.ends){
  const x=by[e.from],y=by[e.id];
  eq([x.xr,y.xr,x.phase,x.step,x.pos],[true,false,y.phase,y.step,y.pos]);
  eq(rows.indexOf(y),rows.indexOf(x)+1);
  eq(events.slice(x.events,y.events).filter(t=>['mousedown','mouseup','click'].includes(t.type)),[]);
 }
 const triplets=[];
 for(const [j,s] of rows.entries()){
  eq(s.visible,'visible');
  eq(s.mouse.locked,!!s.lock);
  eq(s.label,s.xr?'Leave VR':'Enter VR');
  const [x,y,w,h]=s.box;
  assert(w>0&&h>0&&s.xy.every((n,i)=>n>=0&&n<r.size[i]));
  eq(s.xy,[Math.floor(x+w/2),Math.floor(y+h/2)]);
  assert(!j||rows[j-1].events<=s.events);
  if(s.phase==='night'){
   const o=by.office;eq([s.room,s.pos,s.seed],['office',o.pos,r.seed]);
   eq(s.source,s.xr?'VR sticks and hands':'keyboard and mouse');
   if(s.id==='back')assert(s.step>o.step&&s.t>o.t);
   else eq([s.step,s.t],[o.step,o.t]);
  }
 }
 eq(events.filter(e=>e.type==='click').length,actions.length);
 for(const a of actions){
  const first=by[a.from],next=by[a.id];
  assert(first&&!first.xr&&next&&rows.indexOf(first)+1===rows.indexOf(next));
  const mouse=events.slice(first.events,next.events).filter(e=>['mousedown','mouseup','click'].includes(e.type));
  eq(mouse.map(e=>e.type),['mousedown','mouseup','click']);
  for(const e of mouse){assert(e.trusted);eq(e.label,a.id);}
  const hit=mouse.at(-1),button=hit.where==='enter-vr';
  eq([hit.point,hit.where,hit.lock],[a.point,a.target,a.lock]);
  eq(a.requested,first.xy);eq(a.activated,button);eq(a.changed,button);eq(first.xr!==next.xr,button);
  if(button)eq(hit.point,first.xy);
  triplets.push([a.id,hit.where,hit.lock,next.xr]);
 }
 const order=['title','initial','exitTitle','reopenTitle','office','exitNight','ordinary'];
 eq(rows.slice(0,7).map(s=>s.id),order);
 eq(rows.slice(0,7).map(s=>s.phase),['title','title','title','title','night','night','night']);
 eq(rows.slice(0,6).map(s=>s.xr),[false,true,false,true,true,false]);
 eq(actions.slice(0,3).map(a=>a.id),['initial','reopenTitle','ordinary']);
 eq(by.title.hit,'enter-vr');eq(by.exitTitle.lock,null);
 const first=by.ordinary.xr,esc=!!by.escape,api=!!by.release,back=!!by.back;
 eq(esc,!first);eq(!!by.afterEsc,esc);eq(!!by.free,api);
 if(esc){
  const keys=events.slice(by.ordinary.events,by.escape.events).filter(e=>e.code==='Escape');
  eq(keys.map(e=>[e.label,e.type,e.trusted]),[['escape','keydown',true],['escape','keyup',true]]);
  order.push('escape','afterEsc');
 }
 if(api){
  assert(by.afterEsc.lock&&!by.afterEsc.xr);
  eq([by.release.hit,by.release.lock],['enter-vr',null]);order.push('release','free');
 }
 eq(back,actions.at(-1).activated);
 if(back)order.push('back');
 eq(rows.map(s=>s.id),order);
 const expected=['title','office','flat',...first?[]:['miss'],...back?['back']:[]];
 eq(Object.keys(r.shots),expected);
 const rgb={};
 for(const id of expected){
  const s=r.shots[id];eq(s.name,id+'.webp');
  const b=read(dir+s.name);eq(hash(b),s.digest);
  const {info,data}=await sharp(b).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height],[s.width,s.height]);eq([s.width,s.height],r.size);
  eq(info.channels,3);eq(hash(data),s.rgb);rgb[id]=s.rgb;
 }
 eq(readdirSync(dir).sort(),['report.json',...expected.map(id=>id+'.webp')].sort());
 assert(rgb.office!==rgb.flat&&rgb.title!==rgb.flat);
 const result={title:true,nightFirstClick:first,lock:by.exitNight.lock,afterEscLock:by.escape?.lock??null,
  api,recovery:first?'not needed':!back?'not recovered':api?'explicit API release':'browser key',
  returned:back,anchor:by.office.step,target:actions[2].target};
 eq(r.result,result);
 console.log('Reconstructed',tag,r.rev,hash(source),JSON.stringify({result,triplets,shots:expected}));
 return {result,triplets,rev:r.rev,rgb,rows:rows.map(s=>[s.id,s.phase,s.step,s.seed,s.pos,s.xy,s.hit,s.lock])};
}
while(args.length)reports.push(await examine(...args.splice(0,2)));
if(reports.length===2){
 const [a,b]=reports;
 assert.notEqual(a.rev,b.rev);
 for(const k of ['result','triplets','rows'])eq(a[k],b[k],k+' mismatch');
 const matches=Object.keys(a.rgb).filter(k=>a.rgb[k]===b.rgb[k]);
 console.log('Identical recorded routes. Matching decoded pictures:',JSON.stringify(matches));
}
if(reports.some(t=>!t.result.nightFirstClick)){
 console.log('FIRST NIGHT CLICK MISSED');process.exitCode=2;
}else console.log('RETURN BY CLICK PASS');
