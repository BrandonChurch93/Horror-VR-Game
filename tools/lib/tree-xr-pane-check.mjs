// R569. Both nights, exactly the old controller histories. The only extra
// pictures are drawn between inputs. Read the lossless originals, not JPEGs.
// Run from the isolated game root; see FLOWS for the five visit directories.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {candidate,load} from './tree-xr-pane-live.mjs';
import {inputs} from './tree-xr-bay-poses.mjs';
import {measure,retained,groups,pair} from './tree-xr-bay-check.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {sensitivity,contrast} from './xr-booth-meter.mjs';

const eq=assert.deepEqual,n=640;
const at=(v,label)=>{const shots=v.shots.filter(s=>s.label===label);eq(shots.length,1,label);return shots[0];};
const digest='6afbbfc068426f0e433cc0d1177b38e9102b64e382915291e2c9a996fc29bbfe';
const names=['center','fixed'];

// The warm-up and readback schedule is deliberately shorter than R566.
// Verify it separately. Do not omit poses, hands, feed, text or results.
const same=({label,count,draws,clock,...s},origin)=>({...s,elapsed:clock-origin});
// Glove models load asynchronously. Only the unsampled title picture
// before input 1 can show either of the two ORIGINAL title meshes. Match
// its full renderer fields to that reference and keep the actual controls,
// fit, pose and game state. From input 1, compare every field as usual.
function opening(b,first){
  const [blank,ready]=b.log;
  eq([blank.phase,ready.phase,blank.game.steps,ready.game.steps,first.label],
    ['title','title',0,0,'']);
  eq([blank.glove,blank.gloves,ready.glove,ready.gloves],['asked','blocks','on','gloves']);
  const sample=first.glove==='on'?ready:blank;
  const {glove,gloves,drawn,fit:{lowest,curls}}=sample;
  return {...blank,glove,gloves,drawn,fit:{...blank.fit,lowest,curls}};
}
function frame(f,r,count,mask,dim,extra){
  const id='frame '+count+' '+r.label;
  eq([f.frame,f.mask,f.refresh,f.glError,f.draws.omit,f.draws.skipped,f.draws.canvas>0],
    [count,mask,false,0,false,0,true],id+' draw');
  eq([f.head,f.rig,f.veil,f.catch,f.hide,f.edge,f.words,f.feed],
    [r.head,r.rig,r.veil,r.catch,r.hide,r.edge,r.lines,r.feed],id+' pose');
  eq(f.torch,dim?{...r.torch,on:false}:r.torch,id+' beam');
  eq(f.omit,extra?{words:false,hands:false,dim,parts:mask?11:0,n:0,prior:null}:undefined,id+' mask');
}
export function continuity({v,plan:p},base){
  const {v:b}=base,q=p.payload,win=v.mode==='center';
  for(const f of ['mode','commands','device','card','version','iwer','eye','query','before','first','final'])eq(v[f],b[f],f);
  eq(p.rows,base.plan.rows,'controller program');
  eq([v.log.length,v.beats.length],[b.log.length,b.beats.length]);
  eq(v.interruption.i,win?1109:1011);
  const origin=v.log[2].clock,prior=b.log[2].clock;
  eq({...v.interruption,clock:v.interruption.clock-origin},{...b.interruption,clock:b.interruption.clock-prior});
  const grips=rawGrips(v,p);
  let next=0,count=v.log[0].count,drawn=0;
  for(const [i,r] of v.log.entries()){
    eq(same(r,origin),same(i?b.log[i]:opening(b,r),prior),'packet '+i);
    const tail=i>v.interruption.i,omit=!tail&&!q.allow.includes(i);
    const label=tail?q.tail[i-v.interruption.i-1][1]:q.photos[i]??'';
    eq([r.i,r.label,r.count,r.draws.omit,r.draws.canvas>0,r.draws.skipped>0],
      [tail?null:i,label,count,omit,!omit,omit],'draw schedule '+i);
    if(!omit)drawn++;
    if(!label){count++;continue;}
    const labels=win&&i===880?[label,'dark-lobby','relit-lobby']:[label];
    for(const [j,id] of labels.entries()){
      const s=v.shots[next++],dim=id==='dark-lobby',actor=q.compare.includes(id);
      eq([s.label,s.index,s.clock,s.step,s.frames.length],[id,i,r.clock,r.game.steps,actor||dim?3:1],id);
      if(actor){
        eq([s.parts,s.head.length,r.actors[0].id],[11,2,'statue'],id+' parts');
        if(i!==878)eq(s.head,at(b,id).head,id+' head');
      }else eq([s.parts,s.head],[undefined,undefined],id+' extra');
      for(const [k,f] of s.frames.entries())frame(f,r,count++,k===1,dim,j>0);
    }
  }
  eq(next,v.shots.length);
  for(const [i,t] of v.beats.entries())eq(t,b.beats[i],'rule '+i);
  const back=v.log[1004];
  eq([back.out,back.game.tablet,back.tabletWords.camera,back.tabletWords.name,back.tabletWords.jobs,back.feed.drawn],
    [false,true,1,'Lobby',[],6],'restored feed');
  eq([v.final.phase,v.final.result.win,v.final.result.jobsFixed,v.final.result.hides],['title',win,3,1]);
  return {grips,packets:v.log.length,beats:v.beats.length,history:hash(v.beats),drawn,shots:next,
    controls:hash(v.log.map(r=>r.controls)),commands:v.commands,program:v.program,
    titleMeshes:[b.log[0].gloves,v.log[0].gloves],result:v.final.result,title:v.log.at(-1).summaryLine,camera:back.feed};
}

async function decode(item,base){
  const {v,dir}=item,expected=new Set(['visit.json.gz','observations.json.gz']),images=new Map();
  const readHere=f=>{
    assert(!expected.has(f));expected.add(f);
    const file=join(dir,f);eq(realpathSync(file),resolve(file));return read(file);
  };
  const control={};
  for(const s of v.shots){
    const rgb=await unpack(s,readHere,n);
    assert(!images.has(s.label));images.set(s.label,rgb);
    eq(rgb[0].every(x=>x===0),s.label==='black',s.label+' black');
    if(['restored','black','report','dawn-words'].includes(s.label)){
      const other=at(base.v,s.label),original=await unpack(other,f=>read(join(base.dir,f)),n);
      eq(original.map(sha),rgb.map(sha),s.label+' control RGB');
      control[s.label]=sha(rgb[0]);
    }
  }
  eq([...expected].sort(),readdirSync(dir).sort());
  if(v.mode==='center'){
    const a=images.get('beam-on'),d=images.get('dark-lobby');
    assert(a[0].equals(images.get('relit-lobby')[0]),'flashlight not restored');
    assert(!a[0].equals(d[0])&&!a[1].equals(d[1]),'beam not removed');
  }
  return {control,images};
}

function change(a,b,e,model){
  const {draw:{front,names},g:{state}}=model;
  let pixels=0,largest=0,background=0,blocked=0;
  const skin={};
  for(let j=0;j<n*n;j++){
    const i=3*(j+(Math.floor(j/n)+e)*n);
    const d=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
    if(!d)continue;
    pixels++;largest=Math.max(largest,d);
    if(!state[j])background++;
    else if(state[j]===2)blocked++;
    else{
      const part=names[front[j]].split(' ')[0];
      skin[part]=(skin[part]??0)+1;
    }
  }
  return {pixels,largest,background,blocked,skin};
}

// Return success for a correctly conducted comparison, NOT for a material.
// An unchanged one-eye miss is a veto. Neither flicker nor a sideways
// wrist may be quietly replaced by a lit frame.
export function verdict(rows){
  const required=['press approach','center beam-on','center dark-lobby','center last-safe','center stopped',
    'center at-target','center straight','fixed last-safe','fixed caught','fixed lunge','fixed impact'];
  eq(rows.map(r=>r.tag),required,'sample list');
  const veto=[],regressions=[],unmatched=[];
  for(const r of rows){
    eq(r.backdrop,r.rgb[1]===r.original.empty,'removed-actor control');
    eq(r.backdrop,r.empty.every(q=>q.pixels===0&&q.largest===0),'removed-actor pixels');
    // A mismatch, however small, rules out the material. Keep measuring
    // other instants and label this one unmatched rather than attributing
    // the change between two nonidentical backgrounds to the material.
    if(!r.backdrop)unmatched.push(r.tag);
    // Check order before looking up the projection that belongs to each
    // eye, so swapping a complete pair is diagnosed as an eye swap.
    const clears=pair(r.view);
    eq(r.view.map(q=>q.masks),r.original.masks,'same projection');
    if(!clears){veto.push(r.tag);if(r.original.ok)regressions.push(r.tag);}
  }
  const [approach,lit,dark,turn,,,,side,,,hit]=rows;
  eq([approach.index,approach.light,lit.index,lit.light,dark.index,dark.light,turn.index,side.index,hit.index,hit.age,hit.light],
    [878,false,880,true,880,false,1010,1010,1014,18,false],'matched samples');
  eq(lit.head,dark.head,'same light control');
  eq(turn.head,side.head,'same doorway pose');
  return {veto,regressions,unmatched,stereo:veto.length===0&&unmatched.length===0};
}
export async function compare(dirs,show){
  eq(dirs.length,5);
  const old=inputs(...dirs.slice(0,3)),samples={},visits={},rows=[];
  const build=await candidate();
  try{
    for(const [i,key] of names.entries()){
      const dir=dirs[3+i],item={dir,...load(dir,key)},base=old[key];
      const net=network(item.v,build),details=continuity(item,base);
      const {images,control}=await decode(item,base);
      samples[key]={...item,images};
      visits[key]={visit:item.visit,observations:item.observations,net,...details,control};
    }
  }finally{build.site.clean();}
  const baseline=await measure(dirs.slice(0,3),async original=>{
    const {tag,a:before,b:without,view:prior,eyeModels,row}=original;
    const [which,label]=tag.split(' '),{v,images}=samples[which==='fixed'?'fixed':'center'];
    const s=at(v,label),h=label==='dark-lobby'?at(v,'beam-on'):s,t=v.log[s.index];
    eq([t.head,t.figures,t.game,t.catch,t.player],[row.head,row.figures,row.game,row.catch,row.player],tag+' geometry');
    eq(h.head,at(old[which].v,h.label).head,tag+' head');
    const [a,b,c]=images.get(label);
    const empty=eyeModels.map((model,e)=>change(b,without,e,model));
    const results=score(a,b,c,n,h.head),grid=results.map(r=>r.grid);
    const origins=sensitivity(a,b,n,grid),material=contrast(a,before,n);
    const view=results.map(({strong,headStrong,changed,inside},e)=>{
      const model=eyeModels[e],parts=groups(model.draw,model.g,e,a,b,grid[e]);
      return {grid:grid[e],origins:origins[e],strong,headStrong,changed,inside,...parts,
        delta:{...change(a,before,e,model),contrast:material[e]}};
    });
    const result={tag,index:s.index,step:s.step,age:t.catch?.steps??null,light:s.frames[0].torch.on,head:h.head.map(hash),
      original:{ok:pair(prior),grid:prior.map(q=>q.grid),masks:prior.map(q=>q.masks),rgb:sha(before),empty:sha(without)},
      rgb:[a,b,c].map(sha),backdrop:b.equals(without),empty,view};
    rows.push(result);
    if(show)await show({original,result,a,b,row:t,eyeModels});
  });
  retained(baseline);eq(hash(baseline),digest);
  return {digest,build:build.summary,visits,rows,verdict:verdict(rows)};
}
export function safeguards(rows){
  const bad=[];
  function reject(name,edit,pattern){
    const detached=structuredClone(rows);edit(detached);
    assert.throws(()=>verdict(detached),pattern);bad.push(name);
  }
  reject('either eye',x=>x[0].view.reverse(),/eye order/);
  reject('altered stage',x=>{x[0].backdrop=false;},/removed-actor/);
  reject('lost empty frame',x=>{x[0].original.empty='changed';},/removed-actor/);
  reject('altered empty RGB',x=>{x[0].empty[1].pixels++;},/removed-actor/);
  reject('moved actor',x=>{x[2].head[0]='different';},/same light/);
  reject('wrist pose',x=>{x[7].head[1]='different';},/same doorway/);
  reject('late catch',x=>{x.at(-1).age=36;},/matched samples/);
  reject('substitute light',x=>{x[2].light=true;},/matched samples/);
  reject('bad mask',x=>{x[4].view[0].masks.state='replaced';},/same projection/);
  reject('missing miss',x=>x.pop(),/sample list/);
  reject('wrong pass',x=>{const g=x[2].view[0].grid;g.clears=!g.clears;},/grid verdict/);
  return bad;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const out=await compare(process.argv.slice(2),({result:r})=>{
    if(!r.backdrop)console.log('Unmatched backdrop',r.tag,r.original.empty,r.rgb[1],JSON.stringify(r.empty));
    console.log('Pane cells',r.tag,JSON.stringify(r.view.map(({grid:g,origins:o,delta:d,cellKinds:c})=>
      [g.changed,g.meanDifference,g.clears,o.originsClearing,d.pixels,d.largest,d.background,d.blocked,d.skin,d.contrast.changed,c])));
  });
  console.log('Nights',JSON.stringify(out.visits));
  console.log('Cells',JSON.stringify(out.rows.map(r=>[r.tag,r.backdrop,r.original.grid.map(g=>g.changed),
    r.view.map(q=>q.grid.changed),r.empty.map(q=>[q.pixels,q.largest])])));
  console.log('Verdict',JSON.stringify(out.verdict),'Rejected',JSON.stringify(safeguards(out.rows)));
  console.log('Complete comparison',hash(out));
}
