// Re-read the controls, the real store and the rendered motion separately.
// In particular, settings.kept is NOT a storage read. It can contain pending
// changes. A failed attempt must never stand in for a successful write.
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {identity,corrected,inspectBuild} from './comfort-release.mjs';
import {compare,gl,pose} from './xr-edge-pair.mjs';
import {BODY_HZ as hz} from '../../src/core/time.js';
import {XR} from '../../src/xr/numbers.js';
import {SETTINGS_KEY} from '../../src/game/settings.js';

const eq=assert.deepEqual;
const near=(got,want,tol=.00001)=>assert(Number.isFinite(got)&&Math.abs(got-want)<tol,got+' vs '+want);
const rules=JSON.parse(read('config/rules.json'));
const list=['save','full','return','retry','last'];
const defaults={turn:XR.turn.mode,snap:XR.turn.snap,smooth:XR.turn.smooth,
  edge:XR.edge.on,buzz:XR.buzz.on,light:XR.hands.light,seat:XR.seat.mode};
const by=(r,k)=>{const a=r.marks.filter(m=>m.tag===k);eq(a.length,1,k);return a[0];};
const xy=(a,b)=>Math.hypot(a.game.x-b.game.x,a.game.z-b.game.z);

function storage(r,base,after){
  eq(r.records.map(v=>v.which),list);
  const [save,full,back,retry,last]=r.records;
  const key=r.id==='flat'?SETTINGS_KEY:XR.settings.key;
  for(const [i,v] of r.records.entries()){
    eq([v.id,v.key,v.nav],[r.id,key,i?'reload':'navigate']);
    eq(v.before,i?r.records[i-1].final:null);
    if(v!==full)eq(v.quota,null);
  }
  eq(JSON.parse(save.final),base);eq([full.final,back.final],[save.final,save.final]);
  const {yes,no,start,refusal,tries}=full.quota;
  assert(Number.isInteger(yes)&&yes>0&&Number.isInteger(tries)&&tries>1);
  eq([no,start,refusal],[yes+1,save.final,'QuotaExceededError']);
  eq(JSON.parse(retry.final),after);eq(last.final,retry.final);
  return {key,yes,no,refusal,had:JSON.parse(full.before),returned:JSON.parse(back.before),final:JSON.parse(last.final)};
}

function flat(r){
  const T=rules.stage.settings,first={mouse:T.mouse.first,swap:false,loud:T.loud.first};
  const base={mouse:first.mouse+T.mouse.step,swap:true,loud:first.loud-T.loud.step};
  const temp={...base,swap:false},later={...temp,mouse:temp.mouse+2*T.mouse.step};
  const quota=storage(r,base,later),moves=[];
  const words=({mouse,swap,loud})=>['Mouse speed: '+Math.round(mouse/T.mouse.step)+' of '+Math.round(T.mouse.most/T.mouse.step),
    'Look up and down: '+(swap?'swapped':'as usual'),'Loudness: '+Math.round(loud/T.loud.step)+' of '+Math.round(1/T.loud.step)];
  for(const [i,v] of r.records.entries()){
    const x=[base,temp,base,later,later][i];
    eq(v.initial.words,words(i?JSON.parse(v.before):first));eq(v.initial.stored,v.before);
    eq(v.board.words,words(x));eq(v.board.stored,v.final);
    for(const b of [v.initial,v.board]){
      eq([b.phase,b.settings.open,b.controls.map(c=>c.label),b.controls.every(c=>c.hit)],
        ['title',true,['slower','faster','swap','quieter','louder'],true]);
      eq(b.words,b.settings.rows.map(a=>a.words));
    }
    eq(v.count,1);assert(v.events.every(e=>e.trusted));
    const menu=['settings-line',null,null];
    const buttons=[[['','mouse','1'],['','swap','1'],['','loud','-1']],[['','swap','1']],[],
      [['','swap','1'],['','mouse','1'],['','mouse','1']],[]][i];
    eq(v.events.filter(e=>e.type==='click').map(e=>e.value),[menu,...buttons,menu]);
    eq(v.events.filter(e=>e.type==='mousemove').map(e=>[e.step,e.locked,e.value]),
      [[1,true,[v.dx,0]],[2,true,[0,v.dy]]]);
    for(const [j,f] of [v.straight,v.across,v.down].entries())eq([f.step,f.active,f.phase],[j+1,true,'night']);
    const a=v.straight.look,b=v.across.look,c=v.down.look;
    near(a.pitch,b.pitch);near(b.yaw,c.yaw);assert(b.yaw<a.yaw);
    const yaw=(b.yaw-a.yaw)/v.dx,pitch=(c.pitch-b.pitch)/v.dy;
    near(pitch,yaw*(x.swap?-1:1),1e-9);
    moves.push({name:v.which,words:v.board.words,yaw,pitch,speed:x.mouse,stored:v.final});
  }
  for(const v of moves)near(v.yaw/v.speed,moves[0].yaw/moves[0].speed,1e-9);
  return {quota,moves};
}

function headset(r){
  const left=r.id==='left',id=r.id;
  const base=left?{turn:'snap',snap:defaults.snap+XR.settings.snap.step,
    smooth:defaults.smooth+XR.settings.smooth.step,edge:true,buzz:false,light:'left',seat:'seated'}:
    {edge:true,buzz:false};
  const after={...base,edge:false},quota=storage(r,base,after),messages=[],runs=[];
  for(const [i,v] of r.records.entries()){
    const initial={...defaults,...JSON.parse(v.before)},used={...defaults,...([0,2].includes(i)?base:after)};
    eq(v.flatReads,0);
    eq(v.iwer,sha(read('node_modules/iwer/build/iwer.min.js')));
    let steps=0,prev=0;
    for(const line of v.feed){
      assert(Number.isInteger(line.n)&&line.n>=0&&line.n<=hz);
      steps+=line.n;eq(line.step,steps);
      assert(line.picture>prev);prev=line.picture;
    }
    for(const m of v.marks){
      const f=v.feed[m.index];
      eq([f.phase,f.step,f.body,f.picture,f.open],[m.phase,m.counts.steps,m.steps,m.counts.pictures,
        ['open','board'].includes(m.tag)]);
    }
    const a=by(v,'title'),o=by(v,'open'),b=by(v,'board'),c=by(v,'closed');
    for(const m of [a,o]){eq(m.now,initial);eq(m.stored,v.before);}
    for(const m of [a,o,b,c]){
      eq([m.phase,m.steps,m.read,m.counts.started,m.counts.seatsSeen],['title',0,1,0,0]);
    }
    const writes=[Object.keys(base).length,0,0,1,0][i];
    for(const m of [b,c]){
      eq(m.stored,v.final);eq(m.now,used);
      eq([m.refused,m.write],[+(i===1),writes]);
    }
    eq([b.selected,b.shown,b.veil.dark],['edge',true,0]);
    const words=[left?'in steps':'smoothly',String(used.snap),String(used.smooth),
      used.edge?'on':'off','off','the '+id+' hand',used.seat,''];
    eq(b.rows.map(n=>n.value),words);
    const revised=r.identity.game===corrected?.game;
    const failed=revised&&i===1;
    const flag=failed?'* not saved: for this visit only':'';
    if(revised){
      eq([b.kept,b.save,b.unread,b.unsaved,b.flag],
        [JSON.parse(v.final),failed?'unsaved':'kept',false,failed?{edge:false}:{},flag]);
      eq(b.rows.map(n=>n.unsaved),b.rows.map(n=>failed&&n.key==='edge'));
      if(!left)eq(b.notes[1],failed?'Not saved: this browser refused. The rows marked * hold for this visit only.':
        'Kept in this browser for the next visit.');
    }
    const entries=b.rows.flatMap(n=>n.key?[...(failed&&n.key==='edge'?['*']:[]),n.label,n.value]:[n.label]);
    eq(b.ink.map(y=>y.text),['Settings',...(flag?[flag]:[]),...entries,...b.notes]);
    for(const {box:[x,y,u,z]} of b.ink)
      assert(x>=0&&x<u&&u<=b.dims[0]&&y>=0&&y<z&&z<=b.dims[1],'text outside canvas');
    for(const [j,{box:[x,y,u,z]}] of b.ink.entries())
      for(const {box:[a,c,d,e]} of b.ink.slice(j+1))
        assert(x>=d||u<=a||y>=e||z<=c,'overlapping board ink');
    assert(b.notes[0].includes((left?'B':'Y')+':'));
    if(left){
      near(b.seat.head,v.height);near(b.seat.by,rules.hand.eye-v.height);
      assert(b.notes[1].startsWith('Seated: your head was '+v.height.toFixed(2)+' m over the floor, and the view is raised by '+
        (rules.hand.eye-v.height).toFixed(2)+' m.'));
    }else eq([b.seat.head,b.seat.by],[null,0]);
    const note=[...(flag?[flag]:[]),...b.notes.slice(1)].join(' ');
    messages.push({visit:v.which,active:b.now.edge,stored:JSON.parse(b.stored).edge,
      refused:b.refused,writes:b.write,words:note});
    if(![1,2,4].includes(i)){eq(v.marks.length,4);continue;}
    const [start,walk,turn,held,back,off,on,lower,rise,tab,down]=
      ['start','walk','turn','held','back','off','on','lower','rise','tablet','down'].map(t=>by(v,t));
    eq([walk,turn,held,back].map(m=>v.feed[m.index]).map(f=>[f.n,...f.left[0],...f.right[0]]),
      [[12,0,-1,0,0],[12,0,0,1,0],[12,0,0,1,0],[left?1:24,0,0,-1,0]]);
    for(const m of v.marks.slice(4)){
      eq([m.read,m.write,m.refused,m.phase,m.counts.started,m.stored],[1,writes,+(i===1),'night',1,v.final]);
      eq(m.now,used);
    }
    near(start.body.eye,rules.hand.eye);near(xy(start,walk),rules.player.walk*12/hz);
    eq([walk.steps-start.steps,walk.veil.edge,walk.game.pace],[12,+used.edge,'walk']);
    near(xy(walk,held),0);
    const yaw=[turn,held,back].map(q=>q.body.turned-start.body.turned);
    near(yaw[0],-(left?used.snap:12*used.smooth/hz));near(yaw[1],-(left?used.snap:24*used.smooth/hz));
    near(yaw[2],0);
    eq([start.game.torch,off.game.torch,on.game.torch,lower.body.crouched,rise.body.crouched],
      [true,false,true,true,false]);
    near(lower.body.eye,rules.hand.crouch,.01);near(rise.body.eye,rules.hand.eye,.01);
    eq([tab.game.tablet,tab.drawn,tab.attached,down.game.tablet],[true,true,true,false]);
    if(!left&&i!==4){
      const rim=by(v,'rim'),front=by(v,'front');
      near(rim.head.x,pose.x);near(rim.head.z,pose.z);near(rim.head.y,pose.eye);
      near(rim.head.yaw,pose.degrees);near(front.head.yaw,0);
      eq([rim.steps-front.steps,rim.veil.dark,rim.veil.edge,front.veil.edge],[pose.step,0,+used.edge,0]);
    }
    runs.push({visit:v.which,yaw,eye:rise.body.eye,crouch:lower.body.eye,advance:xy(start,walk),
      walkEdge:walk.veil.edge,turnEdge:held.veil.edge});
  }
  return {quota,messages,runs};
}

// In seated mode the lower line is calibration, not a spare place to
// explain storage. Compare the failed and successful OFF boards with
// exactly the same rows selected. Every changed pixel has to belong to
// either the warning at the top or the star beside the selected row.
function seatedWarning(r,photos){
  const [refused,retry,kept]=[1,3,4].map(i=>by(r.records[i],'board'));
  const first=photos['full-canvas'],last=photos['last-canvas'];
  eq([refused.dims,refused.now,refused.notes,refused.selected],
    [kept.dims,kept.now,kept.notes,kept.selected]);
  eq(retry.ink,kept.ink);assert(last.rgb.equals(photos['retry-canvas'].rgb));
  const added=refused.ink.filter(x=>x.text===refused.flag||x.text==='*');
  eq(added.map(x=>x.text),['* not saved: for this visit only','*']);
  eq(refused.ink.filter(v=>!added.includes(v)),kept.ink);
  const counts=[0,0],{width,height}=first;
  for(let j=0;j<width*height;j++){
    const i=3*j;
    if(first.rgb[i]===last.rgb[i]&&first.rgb[i+1]===last.rgb[i+1]&&first.rgb[i+2]===last.rgb[i+2])continue;
    const x=j%width,y=Math.floor(j/width);
    const k=added.findIndex(({box:[l,t,u,z]})=>x>=Math.floor(l)&&x<Math.ceil(u)&&y>=Math.floor(t)&&y<Math.ceil(z));
    assert(k>=0,'unexpected seated board difference at '+[x,y]);
    counts[k]++;
  }
  assert(counts.every(v=>v>0));
  const help=3*width*Math.floor(kept.ink.at(-2).box[1]);
  assert(first.rgb.subarray(help).equals(last.rgb.subarray(help)));
  // The texture is not a headset image. With the title held at step
  // zero and the 320-per-eye setup, check the two projected regions as
  // well. Do not apply pixel windows to other poses or resolutions.
  if(r.size.height===320&&r.records.every(v=>v.titleMode==='aligned')){
    assert(r.records.every(v=>v.titleSteps===0));eq(r.size.width,640);
    const a=photos['full-board'].rgb,b=photos['last-board'].rgb;
    assert(photos['retry-board'].rgb.equals(b));
    for(const eye of [0,1]){
      const pixels=[0,0];
      for(let y=0;y<320;y++)for(let x=0;x<320;x++){
        const j=3*(640*y+eye*320+x);
        if(a[j]===b[j]&&a[j+1]===b[j+1]&&a[j+2]===b[j+2])continue;
        if(175<=x&&x<240&&125<=y&&y<149)pixels[0]++;
        else if(80<=x&&x<120&&155<=y&&y<180)pixels[1]++;
        else assert.fail('unexpected change in submitted eye '+[eye,x,y]);
      }
      assert(pixels.every(n=>n>0),'missing projected warning in eye '+eye);
    }
  }
  return {flagPixels:counts[0],starPixels:counts[1],helpRGB:sha(first.rgb.subarray(help))};
}

export async function raw(base,id){
  const dir=join(base,id),data=read(join(dir,'visits.json.gz')),r=JSON.parse(gunzipSync(data));
  const k=r.identity;identity(k);
  eq([r.id,r.bad,r.errors,k.files,r.query],[id,[],[],130,{mode:'live',tier:id==='flat'?'desktop':'quest',seed:1,sound:0}]);
  eq(r.requests.filter(q=>q.key===k.asset).map(q=>q.hash),list.map(()=>k.js));
  assert(r.requests.every(q=>!q.rejected&&q.status===200&&q.method==='GET'));
  for(const entry of r.records)eq(entry,JSON.parse(gunzipSync(read(join(dir,entry.which+'.json.gz')))));
  const photos={};
  for(const p of r.photos){
    assert(!Object.hasOwn(photos,p.tag)&&/^[a-z]+-[a-z]+$/.test(p.tag));
    const b=read(join(dir,p.tag+'.webp'));eq([sha(b),b.length],[p.stored,p.bytes]);
    const {data:rgb,info:a}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([sha(rgb),a.width,a.height,a.channels],[p.rgb,...p.dims,3]);
    if(p.eyes)eq([0,1].map(i=>gl(rgb,r.size.height,i)),p.eyes);
    photos[p.tag]={rgb,width:a.width,height:a.height,p};
  }
  return {log:r,photos,hash:sha(data)};
}

export async function inspectCase(base,id,build){
  const {log:r,photos,hash}=await raw(base,id);
  if(build){
    const pkg=inspectBuild(build);
    eq(r.identity.game,pkg.summary.game);
    eq(r.requests.filter(q=>q.key==='index.html').length,list.length);
    for(const {key,url,n,hash,type} of r.requests){
      const f=pkg.files.get(key);assert(f,key);
      eq([n,hash,type],[f.b.length,f.hash,f.type]);
      eq(url,key==='index.html'?'/?'+new URLSearchParams(r.query):'/'+key);
    }
    pkg.site.clean();
  }
  const check=id==='flat'?flat:headset,test=check(r);
  const edits=[a=>a.records[2].before=null,a=>a.records[1].quota.no++,a=>a.records[4].final=null];
  if(id==='flat'){
    edits.push(a=>a.records[1].down.look.pitch*=-1,a=>a.records[3].events[0].trusted=false);
  }else{
    for(const v of r.records){
      const {which}=v,b=by(v,'board'),p=photos[which+'-canvas'];
      eq(p.p.dims,b.dims);assert(photos[which+'-board'].p.eyes.length===2);
    }
    edits.push(a=>by(a.records[1],'board').refused=0,a=>by(a.records[1],'board').ink.pop(),
      a=>by(a.records[1],'walk').veil.edge=1,a=>by(a.records[2],'held').body.turned=0,
      a=>by(a.records[4],'tablet').drawn=false);
    if(r.identity.game===corrected?.game)edits.push(
      a=>by(a.records[1],'board').flag='',
      a=>by(a.records[1],'board').kept.edge=false,
      a=>by(a.records[1],'board').unsaved={},
      a=>by(a.records[1],'board').ink.find(v=>v.text==='*').text='',
      a=>by(a.records[1],'board').ink[1].box[0]=0,
      a=>by(a.records[4],'board').save='unsaved');
  }
  for(const change of edits){const copy=structuredClone(r);change(copy);assert.throws(()=>check(copy));}
  const report={identity:r.identity,id,hash,photos:digest(r.photos),negativeControls:edits.length,...test};
  if(id==='left'&&r.identity.game===corrected.game)report.warning=seatedWarning(r,photos);
  if(id==='right'){
    const pair=s=>['rim','empty','restore'].map(t=>photos[s+'-'+t].rgb);
    report.eyes=compare(pair('full'),pair('return'),r.size.height);
  }
  return report;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [base,id,file,mode,build,...rest]=process.argv.slice(2);
  assert(!rest.length&&['--make','--read','--strict'].includes(mode)&&['flat','right','left'].includes(id));
  const v=await inspectCase(base,id,build);
  const b=Buffer.from(JSON.stringify(v,null,2)+'\n');
  if(mode==='--make')write(file,b,{flag:'wx'});else assert(read(file).equals(b));
  console.log(b.toString().trim());
  console.log('Comfort evidence SHA-256',sha(b));
  if(mode==='--strict'&&v.messages&&!/this visit|not saved|not kept|could not|can.t save/i.test(v.messages[1].words)){
    console.log('R445 FAIL: no indication that the changed choice was temporary');
    process.exitCode=2;
  }
}
