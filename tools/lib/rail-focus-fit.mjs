// R648. Compare matching visits. Head, body, stick, scene, tablet,
// expiry and every other word must agree even on a re-anchored frame.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {Scene} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {sides,earlier,schedule} from './valve-glance-live.mjs';
import {warning,place} from './rail-return-fit.mjs';
import {software} from './rail-focus-run.mjs';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
const near=(a,b,k)=>assert(Number.isFinite(a)&&Math.abs(a-b)<.0001,k+' '+a+' / '+b);
const get=(v,k)=>{const a=v.log.filter(r=>r.game.steps===k);eq(a.length,1);return a[0];};
const omit=(x,...keys)=>Object.fromEntries(Object.entries(x).filter(([k])=>!keys.includes(k)));
const same=(a,b,k)=>eq(hash(a),hash(b),k);
const apart=(a,b,k,...keys)=>same(omit(a,...keys),omit(b,...keys),k);
const turns=[500,503,506,509],size=[.9,.225];
export function expected(m){
  if(m==='closed')return turns;
  if(!sides.includes(m))return [];
  return [...(m.startsWith('dry')?turns:[]),579];
}

// Use the actual two selected lines from each pinned checkout, plus the
// unmodified board implementation, without invoking a renderer. This is
// an eligibility and placement test, not a substitute for the eye images.
export async function boardProof(w){
  const map=JSON.parse(read('data/map.json'));
  const rail=map.hides[20];
  eq([map.hides.length,rail.code,rail.name+': '+rail.blocked],[23,'H21',place]);
  const getFile=(dir,f)=>resolve(w,dir,'src/xr',f+'.js');
  const file=(dir,f)=>read(getFile(dir,f),'utf8');
  const open=(dir,f)=>import(pathToFileURL(getFile(dir,f)).href);
  const routes=['trial494','trial495'];
  eq(file(routes[0],'words'),file(routes[1],'words'));
  const builds=[];
  for(const dir of routes){
    const {XR:{words:n}}=await open(dir,'numbers');
    const {makeWords}=await open(dir,'words');
    eq([n.prompt.width,n.prompt.height,n.prompt.up,n.prompt.far,n.prompt.turnAway,n.lifted],
      [.9,.225,-.38,1.2,35,.2]);
    const parts=file(dir,'index').split('\n').filter(s=>/^ +const (fNow|aboutNow) = /.test(s));
    eq(parts.length,2);
    const choose=new Function('gb','wish','w',parts.join('\n')+'\nreturn aboutNow;');
    function inspect(focus,{phase='free',holding=-1,on=false,said='',prompt=place}={}){
      const key=choose({state:{focus,phase,holding,prompt:place}},{panel:{on}},{said,prompt});
      return [key,n.sooner[key]??n.prompt.turnAway,n.over[key]??n.prompt.up];
    }
    builds.push({n,makeWords,inspect,code:hash(parts)});
  }
  const [old,now]=builds;
  eq(now.n,{...old.n,sooner:{...old.n.sooner,'H21 shut':22}});
  const states=[],changes=[];
  for(const o of map.hides)for(const isOpen of [true,false])
  for(const phase of ['free','hidden'])for(const holding of [-1,0])
  for(const on of [true,false])for(const said of ['',warning])for(const prompt of [place,'','other']){
    const focus={kind:'hide',o,open:isOpen},options={phase,holding,on,said,prompt};
    const a=old.inspect(focus,options),b=now.inspect(focus,options);
    const own=phase==='free'&&holding===-1&&!on&&!said&&prompt===place;
    eq(a[0],own&&isOpen?o.code:null);
    eq(b[0],own?o.code+(isOpen?'':' shut'):null);
    const changed=own&&!isOpen&&o.code==='H21';
    if(changed){eq([a[1],b[1]],[35,22]);changes.push([o.code,isOpen,options]);}
    else eq(a.slice(1),b.slice(1));
    states.push([o.code,isOpen,options,a,b]);
  }
  eq(changes.length,1);
  const checks=[
    [{kind:'job',o:map.jobs[10]},22],[{kind:'switch',o:{...map.switches[6],i:6}},22],
    [{kind:'hide',open:true,o:map.hides[21]},22],[{kind:'hide',open:false,o:map.hides[21]},35],
    [{kind:'hide',open:true,o:rail},35],[{kind:'hide',open:false,o:map.hides[0]},35],[null,35]
  ];
  const shut={kind:'hide',open:false,o:rail};
  const turns=[],steps=[],head=[2,1.62,3];
  const noop=()=>{},pen={clearRect:noop,fillText:noop,strokeText:noop,measureText:()=>({width:1})};
  assert(!('document' in globalThis));
  function make(b){
    globalThis.document={createElement:k=>{eq(k,'canvas');return {getContext:()=>pen};}};
    let board;try{board=b.makeWords({scene:new Scene()});}finally{delete globalThis.document;}
    return (yaw,about)=>{
      board.frame({head,yaw:yaw*rad,screen:null,about,prompt:{lines:[{text:place,size:.28}]}});
      const p=board.where().prompt;eq([p.wide,p.high,p.small,p.wall,p.fits],[...size,1,null,true]);
      eq(board.state.promptLines,[place]);near(p.y-head[1],-.38,'height');
      near(Math.hypot(p.z-head[2],p.x-head[0]),1.2,'depth');
      return p;
    };
  }
  for(const b of builds)for(const [focus,lim] of [...checks,[shut,b===old?35:22]]){
    const [key,cut]=b.inspect(focus);eq(cut,lim);
    for(const sign of [-1,1])for(const start of [-90,sign*170]){
      const at=make(b),apply=d=>at(((start+sign*d+540)%360)-180,key);
      const anchor=apply(0);
      eq(apply(lim-.01),anchor,'not a head lock');
      const next=apply(lim+.01);assert.notDeepEqual(next,anchor);
      near(Math.cos(next.yaw),Math.cos((start+sign*(lim+.01))*rad),'new yaw cosine');
      near(Math.sin(next.yaw),Math.sin((start+sign*(lim+.01))*rad),'new yaw sine');
      eq(apply(lim+1),next,'no further drift');
      turns.push([b.code,key,cut,start,sign,anchor.yaw,next.yaw]);
    }
  }
  for(const b of builds)for(const sign of [-1,1]){
    const at=make(b),key=b.inspect(shut)[0],first=-90+sign*12;
    const samples=Array.from({length:31},(_,i)=>at(first+sign*i,key));
    const resets=samples.flatMap((v,i)=>i&&v.yaw!==samples[i-1].yaw?[i]:[]);
    eq(resets,b===old?[]:[23]);
    steps.push({sign,first,resets,last:samples.at(-1).yaw/rad});
  }
  const report={states:states.length,changes,turns:turns.length,steps,scope:hash(states),placement:hash(turns)};
  console.log('Board PASS',JSON.stringify(report));return report;
}
export function lifetime(v){
  const m=v.mode,raised=/edge/i.test(m),r=v.log.filter(t=>t.game.steps>=440);
  const at=j=>r.filter(t=>t.controls.left.buttons[j]).map(t=>t.game.steps);
  eq([v.log.length,v.beats.length,r.at(-1).game.steps,at(0),at(4)],
    [59,49,722,[441,572],raised?[443,535]:[]],m+' buttons');
  let focused=0,whole=0;
  for(const t of r){
    const b=t.board,g=t.game,k=g.steps,end=k>=572?722:591;
    const tab=raised&&k>=443&&k<=534,drawn=raised&&k>=443&&k<=550;
    eq([t.phase,g.phase,g.hidden,t.hide.on,t.hide.i,g.cam,g.tablet,t.tablet],
      ['night','free',-1,false,-1,0,tab,drawn],m+' still out '+k);
    eq(t.message,k<441?['','',-1]:[warning,'shut spot',end],m+' timer '+k);
    if(k<=442||k>=563&&k<=579)eq(g.focus,{kind:'hide',i:20});
    if(k>=524&&(k<563||k>579))eq(g.focus,null);
    if(g.focus)eq(g.focus,{kind:'hide',i:20});
    const name=g.focus?place:'',said=!tab&&!name&&k<end?warning:'',line=tab?null:name||said||null;
    eq([g.prompt,t.said,t.prompt,t.lines,!!b],[name,said,line,line?[line]:[],!!line],m+' text '+k);
    if(!line)continue;
    eq([b.wide,b.high,b.small,b.fits,b.wall],[...size,1,true,null],m+' size '+k);
    const high=raised&&k>=535&&k<563&&!!said;
    near(b.y-t.head.y,high?Math.min(.2,1.2*Math.tan((45+t.head.pitch)*rad)-size[1]/2):-.38,m+' height '+k);
    if(line===place){focused++;if(t.inside.every(z=>z.whole))whole++;}
  }
  const edge=get(v,579);
  near(edge.head.yaw,m.endsWith('Right')?-48:-132,m+' head');
  eq([get(v,563).prompt,get(v,572).prompt,edge.prompt,get(v,585).prompt,
      get(v,591).prompt,get(v,721).prompt,get(v,722).prompt],
     [place,place,place,warning,warning,warning,null]);
  return {focused,whole};
}
export function compareLog(a,b){
  const m=b.mode,turns=expected(m),signed=m.endsWith('Left')?-1:1;
  for(const k of ['commands','program','query','eye','iwer','device','version','card',
     'first','before','beats','final','cameras','stop','interruption','errors','failed','blocked']){
    assert(Object.hasOwn(a,k)&&Object.hasOwn(b,k),k);same(a[k],b[k],m+' '+k);
  }
  if(b.assets){
    const files=v=>v.assets.map(k=>k===v.summary.asset?'ENTRY':k).sort();
    eq(files(a),files(b));eq(a.init,b.init);
    eq(a.mode,sides.includes(m)?earlier(m):m);
  }else eq(a.mode,m);
  eq(a.log.length,b.log.length);eq(a.shots.length,b.shots.length);
  const actual=[];
  for(const [i,p] of a.log.entries()){
    const q=b.log[i],k=p.game.steps,label=m+' packet '+i+' at '+k;
    if(!turns.includes(k)){same(p,q,label);continue;}
    actual.push(k);
    apart(p,q,label,'board','inside');
    eq([q.game.focus,q.prompt,q.lines,q.said,q.game.hidden,q.tablet],
      [{kind:'hide',i:20},place,[place],'',-1,false],label+' focus');
    apart(p.board,q.board,label+' board','x','z','yaw');
    eq([q.board.y,q.board.wide,q.board.high,q.board.small,q.board.fits,q.board.wall],
      [p.board.y,...size,1,true,null]);
    const [was,now]=({500:[0,24],503:[36,24],506:[36,48],509:[36,48],579:[12,42]})[k];
    for(const [r,d] of [[p,was],[q,now]]){
      const yaw=(-90+signed*d)*rad;
      near(r.board.yaw,yaw,label+' yaw');
      near(r.board.x,r.head.x-1.2*Math.sin(yaw),label+' x');
      near(r.board.z,r.head.z-1.2*Math.cos(yaw),label+' z');
      near(r.board.y,r.head.y-.38,label+' y');
    }
    eq(q.inside.map(e=>e.whole),[true,true],label+' crop');
    if(k===579)eq(p.inside.map(e=>e.whole),[false,false],label+' old failure');
    for(const actor of q.actors)eq(actor.mode,'dormant',label+' awake');
  }
  eq(actual,turns,m+' moved');
  return actual;
}
export function compareShots(a,b){
  const track=expected(b.mode),moves=[];
  let frames=0,identical=0,bare=0;
  for(const [i,s] of a.shots.entries()){
    const t=b.shots[i],k=s.step,label=b.mode+' pose '+k,moved=track.includes(k);
    apart(s,t,label,'draw','frames');
    apart(s.draw,t.draw,label+' drawing','board');
    eq(s.frames.map(f=>f.mode),t.frames.map(f=>f.mode));
    if(!moved)eq(s.draw.board,t.draw.board,label+' placement');
    else{
      eq(t.draw.prompt.join(' '),place);eq(t.draw.board.size,size);eq(s.draw.board.size,size);
      eq(t.draw.calls.filter(([x])=>x==='board'),[['board',0],['board',1]]);
      eq([s.hands,t.hands,t.rigs.length],[2,2,3]);
      const r=b.log[t.index],T=t.draw.board.world;
      for(const [j,f] of ['x','y','z'].entries())near(T[12+j],r.board[f],label+' '+f);
      near(T[8],Math.sin(r.board.yaw),label+' board normal x');
      near(T[10],Math.cos(r.board.yaw),label+' board normal z');
      const box=p=>p.draw.eyes.map(lens=>plane(lens,p.draw.board,b.eye).box.map(x=>+x.toFixed(4)));
      const boxes=box(t);
      for(const [x,y,u,v] of boxes)assert(x>=0&&y>=0&&u<=b.eye&&v<=b.eye,label+' edge');
      moves.push({k,old:box(s),now:boxes});
    }
    for(const [j,f] of s.frames.entries()){
      const z=t.frames[j],name=f.mode,key=label+' '+name,noText=/^(bare|clear)/.test(name);
      eq([f.frame,f.copy,f.draws],[z.frame,z.copy,z.draws],key);
      if(noText)bare++;
      const differs=moved&&!noText;
      frames++;
      if(!differs){
        // The cloud stores a held image relative to its own live image.
        // A changed live base must produce a different residual even
        // when the unlettered RGB has not moved by a single bit.
        if(moved&&noText&&f.image){
          eq([f.image.delta,z.image.delta],[true,true]);
          eq(f.image.file,z.image.file);eq(f.rgb,z.rgb,key+' decoded RGB');
          apart(f,z,key+' preserved except for the delta encoding','image');
        }else same(f,z,key+' preserved');
        identical++;
      }
      else{
        for(const e of [0,1])assert.notDeepEqual(f.gl[e],z.gl[e],key+' eye '+e);
        if(f.copy===null)assert.notEqual(f.rgb??f.png,z.rgb??z.png,key+' RGB');
      }
    }
  }
  return {moves,frames,identical,bare};
}
export function testSoftware(w){
  const checks=sides.map(m=>{
    const a=software(w,'base',m),b=software(w,'live',m);
    const before=lifetime(a),after=lifetime(b);
    eq(after.whole,after.focused,m+' whole in both eyes');assert(before.whole<after.whole);
    const changed=compareLog(a,b),s=compareShots(a,b);
    const keys=m.startsWith('dry')?[500,509,572,579,721,722]:[543,572,579,721,722];
    eq(b.shots.map(p=>p.step),keys);
    eq(s.moves.map(p=>p.k),keys.filter(k=>changed.includes(k)));
    const matched=[];
    for(const k of keys){
      const png=which=>read(join(w,'focus495-'+which,m+'-'+k+'.png'));
      const old=png('base'),now=png('live');
      eq(old.equals(now),!changed.includes(k),m+' image '+k);
      if(!changed.includes(k))matched.push(k);
      if(m==='edgeRight'&&k!==543)eq(sha(old),sha(read(join(w,'focus495-original','return-'+k+'.png'))));
    }
    const p=schedule(m);
    eq(p.commands,b.commands);
    return {m,before,after,changed,matched,...s};
  });
  for(const row of checks)console.log('Software pair',JSON.stringify(row));
  console.log('Software seal',hash(checks));return checks;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(process.argv[3]==='--board')await boardProof(process.argv[2]);
  else testSoftware(process.argv[2]);
}
