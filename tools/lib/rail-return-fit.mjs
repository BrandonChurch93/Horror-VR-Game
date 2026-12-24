// R647. Exercise the actual board's lifetime without drawing, then check
// what was submitted to both eyes. The stub never supplies a single pixel.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4,Scene} from 'three';
import {schedule,plans} from './valve-glance-live.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';
import {identity} from './rail-return-run.mjs';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
export const warning='Cloakroom rail: rail empty.',place=warning.slice(0,-1);
const near=(a,b,label,tol=1e-5)=>assert(Number.isFinite(a)&&Math.abs(a-b)<tol,label+': '+a+' vs '+b);
const size=[.9,.225],lo=-.38,hi=.2,depth=1.2;
const report=x=>+x.toFixed(5);
const get=(v,k)=>{const r=v.log.filter(q=>q.game.steps===k);eq(r.length,1,'packet '+k);return r[0];};

async function boardCases(w){
  const from=f=>import(pathToFileURL(resolve(w,'trial494/src/xr',f+'.js')).href);
  const {makeWords}=await from('words'),{XR:{words:n}}=await from('numbers');
  eq([n.prompt.width,n.prompt.height,n.prompt.up,n.prompt.far,n.prompt.turnAway,n.lifted],
    [...size,lo,depth,35,hi]);
  const noop=()=>{},pen={clearRect:noop,fillText:noop,strokeText:noop,measureText:()=>({width:1})};
  assert(!('document' in globalThis));let board;
  globalThis.document={createElement:k=>{eq(k,'canvas');return {getContext:()=>pen};}};
  try{board=makeWords({scene:new Scene()});}finally{delete globalThis.document;}
  const seen=[],head=[2,1.62,3];
  function frame(label,key,drawn,up,{yaw=0,pitch=0,joined=false,about=null}={}){
    const lines=(joined?[place,warning]:[warning]).map(text=>({text,size:.28}));
    board.liftAt(key,drawn);
    board.frame({screen:null,prompt:up===null?null:{lines},head,yaw:yaw*rad,about,
      lens:Math.tan((45+pitch)*rad)});
    const a=board.where().prompt;
    if(up===null){eq(a,null);eq(board.state.prompt,null);}
    else{
      eq([a.wide,a.high,a.fits,a.small,a.wall],[...size,true,1,null],label);
      eq(board.state.promptLines,lines.map(t=>t.text),label);
      near(a.y-head[1],up,label);
      near(Math.hypot(a.x-head[0],a.z-head[2]),depth,label);
    }
    seen.push([label,a&&report(a.y-head[1]),a&&report(a.yaw/rad)]);
    return a;
  }
  frame('ordinary',null,false,lo);
  frame('suppressed',null,true,null);
  const first=frame('return',591,true,hi);
  eq(frame('last drawn',591,true,hi),first);
  eq(frame('gone',591,false,hi),first);
  eq(frame('expiry minus one',591,false,hi),first);
  frame('expiry',null,false,null);
  frame('fresh without tablet',745,false,lo);
  frame('tablet cannot acquire mid-line',745,true,lo);
  frame('joined',null,true,lo,{joined:true});
  frame('lift again',820,true,hi);
  frame('new end while visible',821,true,lo);
  frame('same second end',821,true,lo);
  frame('ordinary after second end',null,false,lo);
  frame('third return',900,true,hi);
  frame('joined after return',null,false,lo,{joined:true});
  frame('alone again after company',900,false,lo);
  frame('off',null,true,null);
  frame('at level',955,true,hi);
  frame('nod 27',955,true,hi,{pitch:-27});
  const low=depth*Math.tan(5*rad)-size[1]/2;
  frame('clamp 40',955,true,low,{pitch:-40});
  eq(frame('level again',955,false,hi),first);
  near(frame('short turn',955,false,hi,{yaw:33}).yaw,0,'still in place');
  near(frame('over threshold',955,false,hi,{yaw:36}).yaw,36*rad,'follows yaw');
  frame('breaker unchanged',null,false,n.over.J1,{about:'J1'});
  frame('next plain line',null,false,lo);
  console.log('Board transitions',seen.length,hash(seen),JSON.stringify(seen));
  const p=schedule('return'),old=schedule('rail');
  eq(p.marks.at(-1),722);eq(p.timeline.at(-1).k,722);
  eq(p.rows.slice(0,42),old.rows.slice(0,42));
  eq(p.rows.flatMap((q,i)=>i>=5&&q[p.hand].buttons[0]?[p.timeline[i].k]:[]),[441,572]);
  eq(sha(JSON.stringify(plans())+'\n'),'50330132639d94719577b486dbb32e57a1f043104151c45ba0cf366e9259e9c6');
  console.log('Repeat route',p.rows.length,p.commands,p.program,p.marks.join(','));
}

// A still of the first lowered step cannot establish the warning's time.
// Look at every available presentation packet, including the unpictured ones.
export function lifetime(v){
  const back=v.mode==='return',up=v.mode!=='closed',last=back?722:591;
  const rows=v.log.filter(r=>r.game.steps>=440);
  eq(rows.at(-1).game.steps,last);eq(rows[0].game.steps,440);
  eq(rows.filter(r=>r.controls.left.buttons[0]).map(r=>r.game.steps),back?[441,572]:[441]);
  const high=[],seen=[];
  for(const r of rows){
    const g=r.game,k=g.steps,until=back&&k>=572?722:591;
    const raised=up&&k>=443&&k<=534,drawn=up&&k>=443&&k<=550;
    eq([r.phase,g.phase,g.hidden,r.hide.on,r.hide.i,g.cam,g.tablet,r.tablet],
      ['night','free',-1,false,-1,0,raised,drawn],'state '+k);
    eq(r.message,k<441?['','',-1]:[warning,'shut spot',until],'timer '+k);
    if(k<=442||back&&k>=563&&k<=579)eq(g.focus,{kind:'hide',i:20});
    if(k>=524&&(!back||k<563||k>579))eq(g.focus,null,'away '+k);
    const name=g.focus?place:'',said=!raised&&!name&&k<until?warning:'';
    const text=raised?null:name||said||null;
    eq([g.prompt,r.said,r.prompt,r.lines,!!r.board],[name,said,text,text?[text]:[],!!text],'line '+k);
    if(!text)continue;
    const lifted=up&&k>=535&&(!back||k<563)&&!!said;
    const b=r.board;
    eq([b.wide,b.high,b.small,b.fits,b.wall],[...size,1,true,null],'unchanged board '+k);
    const pitch=r.head.pitch;
    const h=lifted?Math.min(hi,depth*Math.tan((45+pitch)*rad)-size[1]/2):lo;
    near(b.y-r.head.y,h,'offset '+k);
    if(lifted)high.push(r);
    seen.push([k,text,until,report(b.y),report(b.yaw)]);
  }
  if(back){
    eq(high.map(r=>r.game.steps),[535,539,543,547,551,557]);
    for(const [k,d] of [[535,0],[539,-27],[543,-40],[547,-27],[551,0]])near(get(v,k).head.pitch,d,'nod '+k,.0001);
    eq(get(v,535).board,get(v,551).board,'no drop on disappearance');
    for(const k of [557,563])near(get(v,k).board.yaw/rad,get(v,k).head.yaw,'recentre '+k,.0001);
    eq([get(v,572).prompt,get(v,591).prompt,get(v,721).prompt,get(v,722).prompt],[place,warning,warning,null]);
  }else if(up){
    eq(high.map(r=>r.game.steps),[...Array.from({length:31},(_,i)=>535+i),590]);
    eq(new Set(high.map(r=>hash([r.board,r.inside]))).size,1,'board jumped');
  }else eq(high,[]);
  return {mode:v.mode,rows:rows.length,high:high.length,seen:seen.length,seal:hash(seen)};
}

export function clearance(v){
  const eyes=[],faces=['slab','picture','strip','tiles'];
  for(const s of v.shots){
    const {draw:d,step:k}=s,r=v.log[s.index];
    if(k<535||k>=591||!d.board||v.mode==='closed')continue;
    // At 563 focus returns. From there the ordinary prompt and the fresh
    // refusal are checked, including all their edge pixels, in pairedTurn.
    if(v.mode==='return'&&k>=563)continue;
    eq([d.board.size,d.prompt,d.drawn],[size,[r.prompt],r.tablet]);
    for(const [e,lens] of d.eyes.entries()){
      const shape=plane(lens,d.board,v.eye),[left,top,right,bottom]=shape.box;
      assert(shape.worst<=1+1e-6,'clipped board '+k+' '+e+' '+JSON.stringify(shape.box));
      const gap=d.drawn?Math.min(...faces.map(key=>plane(lens,d.faces[key],v.eye).box[1]))-bottom:null;
      if(gap!==null)assert(gap>0,'tablet overlap '+k+' '+e+': '+gap);
      if(v.mode==='rail'){
        near(top,118+1/3,'top',.001);near(bottom,148+1/3,'bottom',.001);
        near(right-left,120,'projection width',.001);
        assert(bottom<v.eye/2);
      }
      eyes.push([k,e,report(top),report(bottom),gap===null?null:report(gap)]);
    }
  }
  const gaps=eyes.filter(a=>a[4]!==null).map(a=>a[4]);
  assert(gaps.length>=2);
  const min=Math.min(...gaps);
  if(v.mode==='rail')near(min,18.47,'smallest gap',.01);
  return {mode:v.mode,eyes:eyes.length,withTablet:gaps.length,min,seal:hash(eyes),eyesAt:eyes.filter(a=>a[1]===0)};
}
// Secondary playthrough. Unlike the managed sweep the software smoke
// recording has no prompt texture: use both actual framebuffers and pose
// matrices, not a guess about the number of clipped glyphs.
export function pairedTurn(w,b){
  const before=join(w,'rail494-stock'),after=join(w,'rail494-return');
  const a=JSON.parse(gunzipSync(read(join(before,'return-visit.json.gz'))));
  eq(a.summary,JSON.parse(read(join(w,'trial491.package'))));
  for(const key of ['device','eye','program','commands','query','card','version','final','stop',
    'errors','blocked','failed','beats','cameras','first','before','iwer','mode'])
    eq(hash(a[key]),hash(b[key]),key);
  eq(a.program,schedule('return').program);
  eq([a.shots.length,b.shots.length,a.log.length,b.log.length],[15,15,59,59]);
  const moved=[],clips=[],same=[];
  for(const [i,x] of a.log.entries()){
    const y=b.log[i],k=x.game.steps;
    if(k<535||k>=563){eq(hash(x),hash(y),'unmodified packet '+k);continue;}
    const {board,inside,...old}=x,{board:now,inside:frustum,...replay}=y;
    eq(hash(old),hash(replay),'unrelated changes at '+k);
    eq(now,{...board,y:now.y});near(board.y-x.head.y,lo,'original position');
    eq(frustum.map(e=>e.whole),[true,true]);moved.push(k);
  }
  eq(moved,[535,539,543,547,551,557]);
  for(const [i,s] of a.shots.entries()){
    const t=b.shots[i],k=s.step,r=b.log[t.index];
    eq([t.step,s.frames[0].mode,t.frames[0].mode],[k,'live','live']);
    const files=[before,after].map(dir=>sha(read(join(dir,'return-'+k+'.png'))));
    eq(files,[s.frames[0].png,t.frames[0].png]);
    if(moved.includes(k)){
      assert(r.said&&files[0]!==files[1]);eq(s.draw.eyes,t.draw.eyes);
      continue;
    }
    eq(hash(s),hash(t),'ordinary pose and framebuffers '+k);
    eq(files[0],files[1]);same.push(k);
    if(!r.board)continue;
    for(const [e,lens] of t.draw.eyes.entries()){
      const box=plane(lens,t.draw.board,b.eye);
      if(box.worst>1+1e-6){
        eq([r.said,r.prompt,r.game.focus],['',place,{kind:'hide',i:20}]);
        clips.push([k,e,report(box.box[2]),files[0]]);
      }
    }
  }
  eq(same,[563,569,571,572,573,579,591,721,722]);
  eq(clips.map(([k,e])=>[k,e]),[[579,0],[579,1]]);
  return {moved,same,clips,first:441,again:572,newEnd:722};
}

// R648 diagnostic only. The normal H21 prompt is still cut on the next
// turn in both builds. Measure the whole board, not the bright fill or a
// guessed font width. Keep the same viewing matrices, origin and depth.
// These projections are not a play test and never replace a saved pose.
export function edgeStudy(w){
  const v=JSON.parse(gunzipSync(read(join(w,'rail494-return','return-visit.json.gz'))));
  eq(v.summary,identity(w));
  const turn=pairedTurn(w,v),s=v.shots.find(z=>z.step===579),r=v.log[s.index];
  eq([v.eye,r.said,r.prompt,r.tablet,r.game.hidden,r.hide.on,r.head.pitch,r.head.roll],
    [320,'',place,false,-1,false,0,0]);
  eq(r.actors.map(a=>a.mode),['dormant','dormant','dormant']);
  const {board,eyes}=s.draw,{head:h}=r;eq(board.size,size);eq(eyes.length,2);
  const difference=h.yaw-r.board.yaw/rad;
  near(difference,30,'actual gap');
  const placeAt=d=>{
    const yaw=(h.yaw-d)*rad;
    const world=new Matrix4().makeRotationY(yaw)
      .setPosition(h.x-depth*Math.sin(yaw),h.y+lo,h.z-depth*Math.cos(yaw)).toArray();
    return {world,size:board.size};
  };
  for(const [j,x] of placeAt(difference).world.entries())near(x,board.world[j],'reconstruct '+j);
  const project=d=>eyes.map(e=>plane(e,placeAt(d),v.eye).box);
  eq(project(difference).map(b=>report(b[2])),turn.clips.map(x=>x[2]));
  const margin=d=>Math.min(...project(d).flatMap(([l,t,r,b])=>[l,t,v.eye-r,v.eye-b]));
  const rows=Array.from({length:36},(_,deg)=>[deg,report(margin(-deg)),report(margin(deg))]);
  const at=rows.findIndex(([,a,b])=>Math.min(a,b)<0);
  assert(at>0&&at<30);
  for(const [d,a,b] of rows){
    near(a,b,'mirrored eyes',.0001);
    eq(a>=0,d<at);eq(b>=0,d<at);
  }
  const fit={step:s.step,recorded:turn.clips.map(c=>c[2]),lastWhole:at-1,firstMiss:at,rows};
  console.log('H21 board limits',hash(fit),JSON.stringify(fit));
  return fit;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w]=process.argv.slice(2);
  if(op==='unit')await boardCases(w);
  else if(op==='edge')edgeStudy(w);
  else{
    eq(op,'software');
    for(const m of ['rail','closed','return']){
      const file=join(w,m==='return'?'rail494-return':'rail494-a',m+'-visit.json.gz');
      const v=JSON.parse(gunzipSync(read(file)));eq(v.mode,m);eq(v.summary,identity(w));
      assert(v.card.includes('SwiftShader'));console.log('Lifetime',JSON.stringify(lifetime(v)));
      if(m!=='closed')console.log('Clearance',JSON.stringify(clearance(v)));
      if(m==='return')console.log('Matched turns',JSON.stringify(pairedTurn(w,v)));
    }
  }
}
