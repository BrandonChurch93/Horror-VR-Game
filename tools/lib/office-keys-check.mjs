// Independent office readback. No game import or replay; compare measured
// body displacement and rule observations, not just the declared binding.
// node tools/lib/office-keys-check.mjs OLD NEW OLD_LOCK NEW_LOCK OLD_DRAG NEW_DRAG [ALIGNED_NEW_DRAG]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {hash} from './tablet-warning-fixture.mjs';

const [old,game,...tags]=process.argv.slice(2),eq=assert.deepEqual;
const aligned=tags.length===5?tags.pop():null;
eq(tags.length,4);eq(new Set(tags).size,4);
if(aligned!==null)assert(/^[a-z0-9-]+$/i.test(aligned)&&!tags.includes(aligned));
const git=(root,...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const file=(root,path)=>read(join(root,path)),json=(root,path)=>JSON.parse(file(root,path));
const map=json(old,'data/map.json'),rules=json(old,'config/rules.json');
const near=(a,b,t=1e-9)=>assert(Number.isFinite(a)&&Math.abs(a-b)<t,a+' != '+b);
eq(git(old,'rev-parse','HEAD'),'e3b5d9af6204a77e497ccde9e2446c23684a304b');
eq(git(game,'diff','--name-only',git(old,'rev-parse','HEAD'),'HEAD','--','src','config','data','public'),
   'src/game/input.js');
const rows=[],summary=[];
function layouts(r,z,drag){
  eq(r.original.length,4);
  assert(r.original[1].startsWith(drag?'Drag with the left mouse button: look.':'Mouse: look.'));
  assert(r.original[1].includes(z?'Z: sneak.':'Ctrl: sneak.'));
  assert(!r.original.join(' ').includes(z?'Ctrl':'Z: sneak.'));
  eq(r.layouts.length,4);
  for(const [i,m] of r.layouts.entries()){
    const [w,h]=m.size;
    eq([w,h,m.open,m.font,m.visible],i<2?[1280,720,!!(i%2),14,true]:[375,520,!!(i%2),14,true]);
    eq(m.help,r.original);eq(m.text,m.help.join('\n'));
    assert(m.line.startsWith('Night 12: 6 AM')&&m.line.endsWith('The doors stayed chained.'));
    assert(m.words.length>=4);
    for(const [l,t,a,b] of m.words){
      assert(l>=7.95&&a<=w-7.95&&b>t&&t>=0&&b<=h);
      assert(t>=m.start[3]-.5&&b<=m.foot[1]+.5);
      if(m.open)assert(b<=m.list[1]+.5);
    }
    assert(m.end.foot[1]>=0&&m.end.foot[3]<=h+.5);
    if(m.open)assert(m.end.list[3]<=m.end.foot[1]+.5);
  }
}
function readback(r,z,drag){
  eq([r.complete,r.network,r.errors,r.path,r.seed,r.kind],[true,[],[],drag?'drag':'lock',1,'walk']);
  eq([r.hz,r.beat,r.dt,r.player],[60,15,1/60,rules.player]);
  const h=r.home;
  eq([h.night,h.phase,h.step,h.bot,h.seed,h.mouse.free,h.mouse.locked,h.mouse.can],[1,'night',0,null,1,drag,!drag,!drag]);
  eq([h.player.x,h.player.z,h.player.room,h.player.crouch],[map.start.x,map.start.y,'office',false]);
  eq(r.title.slice(0,3),['title',true,'']);
  layouts(r,z,drag);
  const down=new Set(),first=[];
  let repeats=0,blurs=0,entered=false;
  for(const [type,key,repeat,trusted,total] of r.events){
    if(type==='blur'){eq(trusted,false);blurs++;continue;}
    assert(trusted&&['keydown','keyup'].includes(type));assert(total>=r.title[3]);
    if(type==='keydown'){
      eq(down.has(key),repeat);
      if(repeat){eq(key,'KeyZ');repeats++;}
      if(!entered)first.push(key);
      if(key==='Enter')entered=true;
      down.add(key);
      assert(!(down.has('KeyW')&&(down.has('ControlLeft')||down.has('ControlRight'))));
    }else assert(down.delete(key));
  }
  eq([repeats,blurs,down.size,first],[1,1,0,drag?['Enter']:['KeyZ','KeyW','Enter']]);
  // Pin both sides of each transition independently of the producer. Two
  // pages that omit the same key would otherwise agree with one another.
  const wanted=[
    [0,drag?'+Enter -Enter +KeyW':'+KeyZ +KeyW +Enter -Enter'],
    ...drag?[]:[[60,'-KeyZ']],
    [75,'-KeyW +KeyS'],[135,'-KeyS +KeyW'],[150,'+KeyZ'],[165,'=KeyZ'],
    [180,'-KeyW +KeyS'],[195,'+ShiftLeft'],[210,'-ShiftLeft -KeyZ +KeyC -KeyC'],
    [225,'+KeyC -KeyC'],[240,'-KeyS +ControlLeft +ArrowUp'],[255,'+ControlRight -ControlLeft'],
    [270,'+KeyZ -ControlRight'],[285,'-KeyZ'],[300,'-ArrowUp +KeyD +KeyZ'],[315,'-KeyD +KeyA'],
    [330,'-KeyA +ArrowRight'],[345,'-ArrowRight +ArrowLeft'],[360,'-ArrowLeft -KeyZ +ArrowDown'],
    [375,'-ArrowDown +KeyW +KeyZ -KeyZ'],[390,'+KeyZ'],[405,'blur'],[420,'-KeyZ -KeyW +KeyW'],[435,'-KeyW']
  ].flatMap(([step,keys])=>keys.split(' ').map(k=>[step,k]));
  const actual=r.events.map(([op,key,rep,,n])=>[n-h.steps,op==='blur'?'blur':(op==='keyup'?'-':rep?'=':'+')+key]);
  eq(actual,wanted);
  const expected=[
    ['first',drag?'walk':'z',1,0,r.hz],['release','walk'],['reverse','walk',-1,0,r.hz],
    ['walk','walk'],['after','z'],['repeat','z'],['back','z',-1],['run','run',-1],
    ['crouch','sneak',-1],['stand','walk',-1],['left','sneak'],['right','sneak'],
    ['overlap','z'],['up','walk'],['d','z',0,1],['a','z',0,-1],['right-arrow','z',0,1],
    ['left-arrow','z',0,-1],['down','walk',-1],['tap','z',1,0,1],['untap','walk',1,0,r.beat-1],
    ['held','z'],['blur','still',0],['restart','walk'],['stop','still',0]
  ];
  eq(r.samples.length,expected.length);
  const yaw=r.beats[0]&&r.samples[0].yaw;
  const door=map.doors.filter(d=>[d.a,d.b].includes(map.start.room))
    .sort((a,b)=>Math.hypot(a.x-map.start.x,a.y-map.start.y)-Math.hypot(b.x-map.start.x,b.y-map.start.y))[0];
  near(yaw,Math.atan2(map.start.x-door.x,map.start.y-door.y));
  const sin=Math.sin(yaw),cos=Math.cos(yaw);
  const history=[{x:map.start.x,z:map.start.y,pace:'still'}],dist={};
  let k=0;
  for(const [j,[id,binding,f=1,right=0,n=r.beat]] of expected.entries()){
    const s=r.samples[j],pace=binding==='z'?(z?'sneak':'walk'):binding;
    const v=pace==='still'?0:rules.player[pace],begin=history[k];
    for(let i=0;i<n;i++){
      const a=history[k++];
      history.push({x:a.x+v*(-f*sin+right*cos)/r.hz,z:a.z+v*(-f*cos-right*sin)/r.hz,pace});
    }
    eq([s.id,s.step,s.total-h.steps,s.phase,s.crouch,s.pace],[id,k,k,'night',id==='crouch',pace]);
    // The readable night snapshot reports the most recent rules callback;
    // the body can already have changed pace since then.
    const count=Math.ceil(k/r.beat);
    eq([s.n,s.rule,s.player.pace],[n,count,history[(count-1)*r.beat].pace]);
    near(s.x,history[k].x);near(s.z,history[k].z);near(s.yaw,yaw);
    near(s.player.x,s.x,.000501);near(s.player.z,s.z,.000501);
    eq([s.player.crouch,s.player.tablet,s.player.holding,s.player.hidden],[s.crouch,false,null,null]);
    const d=Math.hypot(s.x-begin.x,s.z-begin.z);near(d,n*v/r.hz);
    dist[id]=+d.toFixed(6);
  }
  eq(r.beats.length,k/r.beat);
  for(const [i,[j,x,y,pace,mode,time]] of r.beats.entries()){
    eq(j,i*r.beat);near(x,history[j].x);near(y,history[j].z);eq(pace,history[j].pace);
    eq(mode,pace);near(time,i*rules.dt);
  }
  return {steps:k,events:r.events.length,beats:r.beats.length,dist};
}
// Match both W-only images. Do not call an unmatched grain seed an
// identical picture and do not swap out a full movement trace for a retry.
async function control(ref,r){
  const local=s=>({...s,total:s.step}),origin=h=>({...h,steps:0});
  eq(origin(ref.home),origin(r.home));
  eq(ref.samples.slice(0,4).map(local),r.samples.slice(0,4).map(local));
  eq(ref.beats.slice(0,11),r.beats.slice(0,11));
  let pair=r;
  if(aligned!==null){
    const folder='out/work/tablet-warning-'+aligned,b=file(folder,'report.json'),t=JSON.parse(b);
    for(const k of ['rev','tree','script','bundle','kind','path','seed','network','errors','complete','payload',
      'player','browser','hz','dt','beat','original'])eq(t[k],r[k],k);
    eq(t.title,ref.title);eq(t.home,ref.home);
    eq(t.aligned.to,ref.home.steps);
    assert(Number.isSafeInteger(t.aligned.from)&&t.aligned.from>=0&&t.aligned.from<=t.aligned.to);
    eq(t.layouts,[]);eq(t.samples,ref.samples.slice(0,2));eq(t.beats,ref.beats.slice(0,5));
    eq(t.events,ref.events.slice(0,4));
    eq(Object.keys(t.shots),['first','release']);
    for(const [id,s] of Object.entries(t.shots)){
      eq(s,ref.shots[id]);
      const png=file(folder,s.name),meta=await sharp(png).metadata();
      eq([hash(png),meta.width,meta.height],[s.digest,640,360]);
    }
    pair=t;
    console.log('R438 aligned W control',aligned,hash(b),'page starts',ref.home.steps,r.home.steps,t.home.steps);
  }
  eq(pair.home.steps,ref.home.steps);
  for(const id of ['first','release']){
    if(r.home.steps===ref.home.steps)eq(r.shots[id],ref.shots[id]);
    eq(pair.shots[id],ref.shots[id]);
    console.log('R438 W only',id,'original pair same image',ref.shots[id].digest===r.shots[id].digest,
      'at equal clock',pair.shots[id].digest);
  }
}
for(const [i,tag] of tags.entries()){
  assert(/^[a-z0-9-]+$/i.test(tag));
  const z=!!(i%2),drag=i>1,root=z?game:old,folder='out/work/tablet-warning-'+tag;
  const bytes=file(folder,'report.json'),r=JSON.parse(bytes);
  eq([r.rev,r.tree],[git(root,'rev-parse','HEAD'),git(root,'rev-parse','HEAD^{tree}')]);
  eq(hash(file(root,'dist/'+r.script)),r.bundle);
  assert(file(root,'dist/index.html').includes('./'+r.script));
  for(const [p,digest] of Object.entries(r.payload))eq(hash(file(root,'public/'+p)),digest);
  assert(Object.keys(r.payload).length>0);
  eq(Object.keys(r.shots),['wide-closed','wide-open','short-closed','short-open','first','release','restart']);
  for(const [id,pic] of Object.entries(r.shots)){
    eq(pic.name,id+'.png');
    const b=file(folder,pic.name),m=await sharp(b).metadata();
    eq([hash(b),m.width,m.height],[pic.digest,pic.width,pic.height]);
    eq([m.width,m.height],id.startsWith('wide')?[1280,720]:id.startsWith('short')?[375,520]:[640,360]);
  }
  const result=readback(r,z,drag);
  rows.push(r);
  if(z){
    const ref=rows[i-1],events=t=>t.events.map(([a,b,c,d,n])=>[a,b,c,d,Math.max(0,n-t.home.steps)]);
    eq(events(r),events(ref));eq(r.payload,ref.payload);eq(r.browser,ref.browser);
    eq(r.original,ref.original.map(s=>s.replace('Ctrl: sneak.','Z: sneak.')));
    if(drag)await control(ref,r);
    else assert.notEqual(r.shots.first.digest,ref.shots.first.digest);
  }
  summary.push({tag,sha:hash(bytes),...result});
  console.log(tag,r.rev,r.path,result.steps,result.beats,result.events,JSON.stringify(result.dist));
}
const bad=[
  r=>r.samples[0].x+=.1,r=>r.samples[4].pace='walk',r=>r.samples[6].n++,
  r=>r.samples[7].pace='sneak',r=>r.samples[8].crouch=false,r=>r.samples[10].pace='walk',
  r=>r.samples[11].pace='walk',r=>r.samples[19].pace='walk',r=>r.samples[22].pace='walk',
  r=>r.events[0][3]=false,r=>r.beats[2][1]+=.001,r=>r.layouts[0].words[0][0]=-1,
  r=>r.layouts[3].end.foot[3]+=100,r=>r.original[1]=r.original[1].replace('Z:','Ctrl:'),
  r=>r.beats[1][4]='walk',r=>r.beats[2][5]+=.25,r=>r.events[4][4]++,
  r=>r.samples[0].player.pace='walk',r=>r.samples[1].rule++
];
for(const edit of bad){
  const r=structuredClone(rows[1]);edit(r);
  assert.throws(()=>readback(r,true,false),{code:'ERR_ASSERTION'});
}
console.log('R438 matched',JSON.stringify(summary.map(x=>[x.tag,x.sha])),bad.length,'negative controls rejected');
console.log('R438 OFFICE PASS');
