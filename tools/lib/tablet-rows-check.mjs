// R429. Run on the saved games. Pass tags, not the recorder's printed judgement.
// node tools/lib/tablet-rows-check.mjs OLD_ROOT NEW_ROOT OLD_PANEL NEW_PANEL MEND OFFICE DOWN HAZE OLD_PRACTICE OLD_WARNING NEW_WARNING
import a from 'node:assert/strict';
import {execFileSync as exec} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {oracle,checkText} from './tablet-rows-oracle.mjs';
import {digest,raster,texture,displayed} from './tablet-rows-pixels.mjs';

const [before,after,...tags]=process.argv.slice(2),eq=a.deepEqual;
eq(tags.length,9);eq(new Set(tags).size,tags.length);
const git=(cwd,...args)=>exec('git',args,{cwd,encoding:'utf8'}).trim();
const json=path=>JSON.parse(read(path));
const oldSHA=git(before,'rev-parse','HEAD'),newSHA=git(after,'rev-parse','HEAD');
a.notEqual(oldSHA,newSHA);
for(const file of ['config/rules.json','data/map.json','data/nav.json','src/game/tablet.js']){
  for(const root of [before,after])eq(git(root,'hash-object',file),git(root,'rev-parse','HEAD:'+file));
  eq(read(join(before,file)).equals(read(join(after,file))),file!=='src/game/tablet.js');
}
const map=json(join(before,'data/map.json')),rule=json(join(before,'config/rules.json')),expect=oracle(map);
const job=c=>map.jobs.find(v=>v.code===c);
const clock=t=>{
  const h=t/rule.night*6,m=Math.floor((h-Math.floor(h))*60);
  return (Math.floor(h)||12)+':'+String(m).padStart(2,'0')+' AM';
};
const {x,y}=map.start;
// Each line is a controlled seed, not a claim about which order is most likely.
const cases={
  pa:[36,['J9','J5','J8'],[31.8,35.85,31.8,32.85]],
  office:[1,['J4','J7','J6'],[x,y,x,y-3]],
  down:[5,['J11','J1','J6'],[30,11.5,33,11.5]],
  haze:[8,['J3','J9','J7'],[32.4,35.85,32.4,32.85]]
};
function load(tag,old){
  a(/^[a-z0-9-]+$/i.test(tag));
  const folder='out/work/tablet-warning-'+tag,root=old?before:after;
  const bytes=read(join(folder,'report.json')),r=JSON.parse(bytes);
  eq([r.rev,r.tree,r.complete,r.errors,r.network,r.kind],[old?oldSHA:newSHA,git(root,'rev-parse','HEAD^{tree}'),true,[],[],'jobs']);
  a(/^assets\/index-[\w-]+\.js$/.test(r.script));
  a(read(join(root,'dist/index.html'),'utf8').includes('src="./'+r.script+'"'));
  const code=read(join(root,'dist',r.script));eq(r.bundle,digest(code));
  eq(code.toString().split(git(root,'rev-parse','--short','HEAD')).length,2);
  const entries=Object.entries(r.payload);a(entries.length>0);
  for(const [f,sum] of entries){
    a(!f.startsWith('/')&&!f.split('/').includes('..'));
    eq(sum,digest(read(join(root,'public',f))));
  }
  console.log(tag,r.rev.slice(0,8),r.mode,r.tier,entries.length,'local inputs',digest(bytes));
  return {folder,r};
}
function checkKeys(r,codes){
  const list=[['Enter'],['Tab',2]];
  if(r.mode!=='card'){
    for(const [i,cam] of (r.place==='office'?[8,5,3]:[4,9,6]).entries())list.push(['Digit'+cam,[6,13,25][i]]);
    if(r.mode!=='panel'){
      list.push(['Digit7',37],['Tab',41],['Tab',45]);
      let step=49;
      for(const [i,w] of r.work.entries()){
        const code=codes[[1,0,2][i]],j=job(code);
        list.push(['Tab',step]);step+=6;
        const release=step+2+Math.ceil(j.secs/rule.dt);
        list.push(['KeyE',step,release],['Tab',release]);
        eq([w.code,w.before.step,w.during.step,w.after.step],[code,step,step+2,release]);
        for(const s of [w.before,w.during,w.after]){
          eq(s.here,w.point.slice(0,2));eq(s.t,(s.step-1)*rule.dt);
          eq([s.target.code,s.target.room,s.target.secs],[code,j.room,j.secs]);
        }
        a(w.before.prompt.includes(j.fix)&&w.during.prompt.includes(j.fix));
        eq([w.before.fixing,w.during.fixing,w.after.fixing],[null,code,null]);
        eq([w.before.target.worked,w.during.target.worked],[0,2*rule.dt]);
        eq([w.before.target.fixedAt,w.during.target.fixedAt],[-1,-1]);
        a(w.after.target.fixedAt>w.during.t&&w.after.target.fixedAt<=w.after.t);
        const rosters=[codes,[codes[0],codes[2]],[codes[2]],[]];
        eq(w.before.remaining,rosters[i]);eq(w.during.remaining,rosters[i]);eq(w.after.remaining,rosters[i+1]);
        step=release+5;eq(r.rows[6+i].step,step);
      }
    }
  }
  eq(r.keys.map(k=>k.slice(0,4)),list.flatMap(([c])=>['keydown','keyup'].map(e=>[c,e,true,false])),'trusted key order');
  for(let i=1;i<list.length;i++){
    const [,down,up=down]=list[i];eq(r.keys.slice(i*2,i*2+2).map(k=>k[4]),[down,up],'key time');
  }
}
function common(z){
  eq(z.t,(z.step-1)*rule.dt);eq(z.clock,clock(z.t));
  eq([z.cam,z.tiles,z.player.tablet,z.awake,z.black],[z.player.cam+1,[z.cam],true,false,0]);
  eq(z.card,Number(!!z.words.noPicture));eq(z.notice,'');
}
function words(z,old){
  common(z);checkText(expect(z),z.words,z.calls,old);
}
function test(rec,old,place,mode,tier){
  const {r,folder}=rec,[seed,codes,stand]=cases[place];
  const practice=mode==='practice',mend=practice||mode==='mend',list=mend||mode==='list';
  eq([r.test,r.mode,r.tier,r.seed,r.place,r.stand,r.size],['repair-rows',mode,tier,seed,place,stand,practice?[640,360]:[1280,720]]);
  if(practice){
    eq(r.practiceOptions,{tier,props:0,air:0,mirror:0});
    for(const j of map.rooms)a(r.payload['rooms/'+j.id+'.glb'],'room not loaded: '+j.id);
    a(!Object.keys(r.payload).some(k=>k.startsWith('props/')||k.startsWith('statues/')));
  }
  eq(r.settings,[...rule.wakes.map((_,i)=>['wakes.'+i,1e6]),['jobs.first',2],['jobs.tail',rule.night-8],['jobs.jitter',0]]);
  const cams=place==='office'?[8,5,3]:[4,9,6];
  const sequence=list?[['empty',6,1,0],['open1',13,cams[0],1],['open2',25,cams[1],2],['open3',37,cams[2],3],
    ['changed',41,7,3],['back',49,7,3]]:mode==='panel'?[['open3',37,cams[2],3]]:[['card',37,1,3]];
  eq(r.work.length,mend?3:0);
  if(mend)for(const [i,id] of ['middle','first','last'].entries())sequence.push([id,r.work[i].after.step+5,7,3]);
  const closed=list?[45]:[];
  for(const w of r.work)closed.push(w.before.step-2);
  eq(r.lowered,closed.map(n=>[n,false,false,null]),'lowering the tablet');
  eq(r.rows.length,sequence.length);checkKeys(r,codes);
  const output=[],used=new Set();
  for(const [i,z] of r.rows.entries()){
    const [id,step,cam,n]=sequence[i];
    eq([z.id,z.step,z.cam,z.view,z.player.x,z.player.z],[id,step,cam,r.size,stand[0],stand[1]]);
    eq(z.faults.map(f=>f.code),codes.slice(0,n));
    for(const [k,f] of z.faults.entries()){
      const j=job(f.code),done=i>=6?r.work.slice(0,i-5).find(w=>w.code===f.code):null;
      eq([f.secs,f.loud,f.brokeAt,f.fixedAt],[j.secs,j.loud,[2,5,8][k],done?done.after.target.fixedAt:-1]);
    }
    eq(z.face,r.rows[0].face);eq(z.face.strip.size,[.24,.03]);
    words(z,old);
    const bytes=raster(folder,id+'-strip',z.strip,z.size);
    const ink=texture(z,bytes,old);
    const pictured=['card','open3','middle','first','last'].includes(id)||id==='changed'&&mode==='mend';
    eq(!!z.picture,pictured);
    if(pictured){
      const screen=raster(folder,id,z.picture,z.view);
      if(!practice)displayed(z,bytes,screen,old);
      used.add(id);
    }
    if(!old)eq(z.rows.reduce((n,l)=>n+l.outside,0),0);
    output.push([id,n,z.rows.length,ink.reduce((s,k)=>s+k.count,0),z.rows.reduce((s,l)=>s+l.outside,0)]);
  }
  if(list){
    for(const z of r.rows.slice(4,6)){
      eq(z.words.lines.slice(1),r.rows[3].words.lines.slice(1));
      eq(z.rows.slice(1),r.rows[3].rows.slice(1));
    }
  }
  if(mend){
    eq(r.work.map(w=>w.code),[codes[1],codes[0],codes[2]]);
    eq(r.rows.at(-1).words.sheet,'Nothing broken right now.');
  }
  console.log('Rows: [case, faults, lines, inside ink, lost ink]',JSON.stringify(output),practice?'reduced only':used.size+' full pictures');
}

const [left,right,live,office,down,haze,reduced,oldWarn,newWarn]=tags.map((tag,i)=>load(tag,[0,6,7].includes(i)));
test(left,true,'pa','panel','desktop');test(right,false,'pa','panel','desktop');
test(live,false,'pa','mend','quest');test(office,false,'office','list','quest');
test(down,false,'down','card','quest');test(haze,false,'haze','card','quest');test(reduced,true,'pa','practice','desktop');
for(const rec of [left,right,live,office,down,haze,reduced])eq(rec.r.rows[0].face,left.r.rows[0].face);
const l=left.r.rows[0],r=right.r.rows[0];
for(const key of ['keys','payload','settings','seed','stand'])eq(left.r[key],right.r[key]);
for(const key of ['step','cam','player','faults','view','face','corners'])eq(l[key],r[key]);
eq(l.words.sheet,r.words.sheet);a(l.words.lines[1]!==l.words.sheet&&l.rows[1].outside>0);
// Reading every repaint can cause Chrome to switch from its default canvas
// to software rasterization. Require identical bytes within each backend,
// and an exact independent replay of every individual texture either way.
for(const [single,many] of [[l,reduced.r.rows[3]],[r,live.r.rows[3]]]){
  for(const key of ['calls','words','size','clear'])eq(single[key],many[key]);
  if(single.software===many.software)eq(single.strip.digest,many.strip.digest);
  console.log('Single and repeated reads: software replay',single.software,many.software,
    'identical strip PNG',single.strip.digest===many.strip.digest);
}
eq(live.r.work,reduced.r.work);eq(live.r.keys,reduced.r.keys);
for(const [i,z] of live.r.rows.entries())eq(z.faults,reduced.r.rows[i].faults);
console.log('CONTROL: matched desktop Camera 6; omitted sentence tail and',l.rows[1].outside,'clipped pixels vs',r.rows.slice(1).map(z=>z.outside));

// Separately report all changed RGB positions in the two full browser
// pictures. The strip's bounds come from the held camera, not a hand crop.
function changed(old,now,z){
  const [w,h]=z.view,xs=z.corners.map(p=>p[0]),ys=z.corners.map(p=>p[1]);
  const x0=Math.floor(Math.min(...xs)),x1=Math.ceil(Math.max(...xs));
  const y0=Math.floor(Math.min(...ys)),y1=Math.ceil(Math.max(...ys));
  let inside=0,outside=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const k=3*(y*w+x);
    if(old[k]===now[k]&&old[k+1]===now[k+1]&&old[k+2]===now[k+2])continue;
    if(x>=x0&&x<x1&&y>=y0&&y<y1)inside++;else outside++;
  }
  a(inside>0,'unchanged game image');
  console.log('Full desktop picture, changed RGB positions',{inside,outside,bounds:[x0,y0,x1,y1]});
}
changed(raster(left.folder,l.id,l.picture,l.view),raster(right.folder,r.id,r.picture,r.view),r);

function warning(old,now){
  const a1=old.r,a2=now.r,hide=map.hides.find(h=>h.code==='H21');
  const msg=hide.name+': '+hide.blocked+'.';
  eq([a1.seed,a1.mode,a1.tier,a1.hz,a1.base],[1,'samples','quest',60,162]);
  for(const key of ['keys','sounds','payload','seed','settings','tier','rail','hz','mode','base','resizes'])eq(a1[key],a2[key]);
  eq(a2.rows.map(z=>z.step),[163,165,166,172,173,176,206,245,246,266,267,315,316]);
  eq(a1.rows.length,a2.rows.length);
  const margins=[];
  for(const [i,{words:b,...b0}] of a2.rows.entries()){
    const {words:c,...c0}=a1.rows[i];eq(b0,c0,'warning regression');
    if(!c){eq(b,c);continue;}
    const codes=cases.office[1].slice(0,b0.step<206?2:3);
    const faults=codes.map(code=>({code,room:job(code).room,fixedAt:-1}));
    const goal=expect({faults,cam:1,clock:c.clock});
    eq(c.sheet,goal.sheet);eq(b,goal);
    eq([b0.focus,b0.until,b0.said],['H21',316,b0.step<316?msg:'']);
    if(!b0.said){eq(b0.box,null);continue;}
    const margin=b0.faces.slab[1]-b0.box[3];
    a(margin>0&&b0.box[1]>=0&&b0.box[0]>=0&&b0.box[2]<=b0.size[0],'contact');
    margins.push(margin);
  }
  eq(margins.length,6);
  for(const {r,folder} of [old,now]){
    eq(r.shots.raised.step,206);raster(folder,'raised',r.shots.raised,[1280,720]);
  }
  console.log('Warning: six simultaneous samples, minimum clearance',Math.min(...margins),'CSS pixels, gone at 316');
}
warning(oldWarn,newWarn);

// Challenge the reader, including a consistent lie in the two reported
// fields, the canvas calls and even the replay summaries at once.
const original=live.r.rows[3],failed=[];
function reject(name,run){
  a.throws(run,{name:'AssertionError'},name);failed.push(name);
}
const corrupt=(name,edit)=>reject(name,()=>{const z=structuredClone(original);edit(z);words(z,false);});
corrupt('wrong room everywhere',z=>{
  const text='Roller door (Lobby)',line='        '+text;
  z.words.jobs[1].words=text;z.words.lines[2]=line;z.calls[2].a[0]=line;z.rows[2].text=line;
  z.words.sheet=z.words.sheet.replace('(Loading dock)','(Lobby)');
});
corrupt('false source room',z=>z.faults[0].room='office');
corrupt('wrong job order',z=>z.words.jobs.reverse());
corrupt('wrong code only',z=>z.words.jobs[1].code='J1');
corrupt('same line twice',z=>z.calls[3].a[0]=z.calls[2].a[0]);
corrupt('lost printed row',z=>z.calls.pop());
corrupt('false server outage',z=>z.words.noPicture=['No picture.','The camera server is down.']);
corrupt('wrong selection',z=>z.tiles=[4]);
corrupt('repaired row persists',z=>z.faults[1].fixedAt=z.t);
corrupt('overlapping lines',z=>z.calls[2].a[2]=z.calls[1].a[2]);
corrupt('smaller type',z=>z.calls[3].font='12px monospace');
const buf=raster(live.folder,'open3-strip',original.strip,original.size);
reject('stale pixels',()=>texture(original,Buffer.alloc(buf.length),false));
reject('unmatched replay',()=>texture({...original,mismatch:1},buf,false));
reject('wrong screenshot',()=>displayed(original,buf,Buffer.alloc(3*1280*720),false));
reject('missing key release',()=>checkKeys({...live.r,keys:live.r.keys.slice(0,-1)},cases.pa[1]));
reject('warning on tablet',()=>{
  const t=structuredClone(newWarn);t.r.rows[6].box[3]=t.r.rows[6].faces.slab[1];warning(oldWarn,t);
});
console.log('Rejected',failed.length,failed.join('; '));
console.log('REPAIR ROWS VERIFIED');
