// R434. Read the original recordings; no game hooks, rendering or frame interpolation.
// node tools/lib/xr-prompt-overlap.mjs VR234_DIR VR236_DIR VR237_UNPACKED_DIR
// A clipped board and clipped letters are not synonymous. Likewise a text overlay
// changing a pixel is not the same as the figure disappearing behind the letters.
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import check from 'node:assert/strict';
import sharp from 'sharp';

const [first,second,images]=process.argv.slice(2);
check(first&&second&&images);
const sha=a=>createHash('sha256').update(a).digest('hex');
const loads={};
for(const name of ['b640','a640','n640x','b1280','a1280','n1280','k640','m640','m640d','n640r','n640d']){
  const earlier=/^[ab]/.test(name),width=name.includes('1280')?1280:640;
  const raw=gunzipSync(read(join(earlier?first:second,(earlier?'xrprompt-':'')+name+'.json.gz')),{maxOutputLength:1000000});
  const a=JSON.parse(raw);
  check.equal(a.setting,'quest');check.equal(a.emulator,'iwer 2.9.2, Meta Quest 3');
  check.deepEqual(a.errors,[]);check.deepEqual(a.window,{width,height:width/2});
  if(!earlier){
    check.equal(a.source['src/xr/words.js'].slice(0,12),{k:'8664f2ab7c56',m:'50a2b3bb6721',n:'d82530b38e27'}[name[0]]);
    check.equal(a.source['src/xr/index.js'].slice(0,12),name[0]==='k'?'8444c7dc0793':'ab7e9f301132');
  }
  console.log(name,a.commit,sha(raw));loads[name]=a.runs;
}
const board=p=>[p.at,p.pin,p.lines,p.black];
function measure(trace){
  const frames=trace.pictures;
  const moved=frames.filter((p,i)=>i&&p.at&&frames[i-1].at&&
    ['x','y','z','yaw'].some(key=>Math.abs(p.at[key]-frames[i-1].at[key])>1e-9));
  const drops=moved.map(p=>+(100*(p.at.y-frames[p.i-1].at.y)).toFixed(2));
  const indices=moved.map(p=>p.i);
  check.deepEqual(indices,frames.filter(p=>p.move).map(p=>p.i));
  const clipped=frames.filter(p=>p.at&&!p.pin.every(eye=>eye.ahead&&eye.whole)).length;
  check.equal(clipped,frames.filter(p=>p.at&&!p.whole).length);
  return {start:frames[0].step,total:frames.length,clipped,indices,drops,
    holds:frames.filter(p=>p.tag.startsWith('held')).length,
    movedHeld:moved.filter(p=>p.tag.startsWith('held')).length};
}
function compare(label,sets){
  const frames=sets.map(k=>loads[k][label].pictures);
  const keys=a=>a.map(p=>[p.i,p.tag,p.step-a[0].step]);
  check.deepEqual(keys(frames[0]),keys(frames[1]));check.deepEqual(keys(frames[1]),keys(frames[2]));
  const summary=sets.map(k=>measure(loads[k][label]));
  console.log(label,JSON.stringify(summary));
  return {summary,frames};
}
for(const sign of ['+25','-25','+12','+40']){
  const group='roll'+sign+', double nod';
  const {summary}=compare(group,['k640','m640','n640r']);
  for(const s of summary){check(s.holds>0);check.equal(s.movedHeld,0);check.equal(s.total,132);}
  if(sign.endsWith('25')){
    check.deepEqual(summary.map(t=>t.clipped),[22,0,0]);
    check.deepEqual(summary.map(t=>t.indices.length),[0,7,2]);
    check.deepEqual(summary[2].indices,[31,53]);check.equal(summary[2].drops[1].toFixed(1),'-26.3');
  }
}
for(const roll of [25,0]){
  const group='descent, roll '+roll,sets=['k640','m640d','n640d'];
  compare(group,sets);
  for(const name of sets){
    const t=loads[name][group];
    check.equal(t.shots.length,26);
    const hits=[];
    for(const shot of t.shots){
      const frame=t.pictures[shot.i],angle=Number(frame.tag.split(' ').at(-1));
      check.equal(frame.tag,'down to '+angle);
      check.equal(shot.skipped,2);check.equal(shot.eyes.length,2);
      const middle=shot.eyes.map(e=>e.middle);
      if(middle.some(Boolean))hits.push([angle,...middle]);
    }
    console.log(name,group,'recorded centre ink [angle,L,R]',JSON.stringify(hits));
    check.deepEqual(hits,name==='k640'?[]:roll===0?[[11,11,18]]:name==='n640d'?[[9,3,0]]:[]);
  }
}
for(const size of [640,1280]){
  const names=['b'+size,'a'+size,'n'+size+(size===640?'x':'')];
  for(const label of Object.keys(loads[names[0]])){
    const {summary,frames}=compare(label,names);
    const diff=frames[2].filter((p,i)=>JSON.stringify(board(p))!==JSON.stringify(board(frames[1][i]))).length;
    check.equal(diff,label==='roll 25, nod'?55:0,label);
    if(['hidden','down'].includes(label)){
      check.deepEqual(frames[0].map(board),frames[2].map(board));
      check.equal(summary[2].clipped,label==='hidden'?2:14);
    }
    if(label==='seconds')check.equal(summary[2].indices.length,0);
  }
}

// C is the creature alone, W the words alone, N neither, B both. Compare
// |C-N| and |B-W| to ask how much of the creature's signal remains. Use the
// recording's >8/255 in any RGB channel rule, not brightness or a text box.
const map=read(join(images,'MAP.md'),'utf8').split('\n');
const coveredByPose=[];
const buffers=new Map();
for(const [name,angle] of [['k640',25],['m640',25],['n640r',25],['n640r',0]]){
  const sample=loads[name].threat.samples.find(x=>x.tag.startsWith('behind,')&&x.tip===angle);
  check(sample.stood&&sample.drawn.shown);check.equal(sample.fromFault,.3);
  check.deepEqual([sample.yaw,sample.far,sample.size],[180,2.5,[640,320]]);
  check.equal(sample.lines.length,1);check.equal(sample.files.length,4);
  const [B,C,N,W]=await Promise.all(sample.files.map(async (file,i)=>{
    check(/^[0-9a-z-]+\.png$/.test(file));
    check(file.endsWith('-'+['creature-words','creature','neither','words'][i]+'.png'));
    const bytes=read(join(images,name,file)),entry=map.find(s=>s.includes('`'+name+'/'+file+'`'));
    check(entry&&entry.endsWith(sha(bytes)+' |'));
    const {data,info}=await sharp(bytes).removeAlpha().raw().toBuffer({resolveWithObject:true});
    check.deepEqual([info.width,info.height,info.channels],[640,320,3]);return data;
  }));
  buffers.set(name+'-'+angle,{B,C,N,W,sample});
  const eyes=[];
  for(const eye of [0,1]){
    const rows=[],wordRows=[],delta=(a,b,k)=>Math.max(...[0,1,2].map(i=>Math.abs(a[k+i]-b[k+i])));
    let words=0,alone=0,changed=0,below=0,equal=0,edge=0;
    for(let y=0;y<320;y++)for(let x=0;x<320;x++){
      const k=(y*640+x+320*eye)*3;
      const marked=delta(B,C,k)>0;
      words+=+marked;alone+=+(delta(W,N,k)>0);
      if(marked&&(y===0||y===319||x===0||x===319))edge++;
      if(delta(C,N,k)<=8)continue;
      rows.push(y);
      if(!marked)continue;
      changed++;wordRows.push(y);
      const remaining=delta(B,W,k);
      if(remaining<=8)below++;
      if(!remaining)equal++;
    }
    const top=rows[0],end=top+Math.floor((rows.at(-1)+1-top)/5);
    const faceBand=rows.filter(y=>y<end).length,changedTop=wordRows.filter(y=>y<end).length;
    const record=sample.eyes[eye];
    check.deepEqual([rows.length,words,alone,changed,faceBand,changedTop],
      [record.creature,record.words,record.wordsAlone,record.covered,record.fifths[0].creature,record.fifths[0].covered]);
    check.equal(changedTop,0);
    eyes.push({creature:rows.length,changed,below,equal,faceBand,changedTop,edge});
  }
  coveredByPose.push(eyes.map(e=>e.changed));
  console.log('Four-picture measurement',name,angle,JSON.stringify(eyes));
}
const [base,trial,newer]=['k640','m640','n640r'].map(n=>buffers.get(n+'-25'));
for(const key of ['B','C','N','W'])check(trial[key].equals(newer[key]),key);
for(const key of ['C','N'])check(base[key].equals(newer[key]),key);
for(const key of ['place','yaw','tip','far','off','drawn','creatureAt','head','look','lines']){
  check.deepEqual(base.sample[key],newer.sample[key]);check.deepEqual(base.sample[key],trial.sample[key]);
}
check.deepEqual(coveredByPose,[[135,116],[457,479],[457,479],[68,57]]);
console.log('R434 EVIDENCE VERIFIED — neither trial accepted');
