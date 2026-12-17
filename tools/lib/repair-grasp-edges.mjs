// R434. Does the latch prompt reach the actual bottom edge? Measure original
// stereo screenshots, not the exported comparison. This is a marker of bright
// strokes, not OCR. Always inspect the rows and the matching no-prompt view.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
const [receipt,right,left,output]=process.argv.slice(2);
const hash=b=>createHash('sha256').update(b).digest('hex');
const read=f=>readFileSync(f);
const result=JSON.parse(read(receipt)),rows=[];
const threshold=180;
for(const [i,dir] of [right,left].entries()){
  const bytes=read(join(dir,'report.json')),data=JSON.parse(bytes);
  const cert=result.reports[i];assert.equal(cert.sha256,hash(bytes));assert.equal(cert.hand,data.hand);
  assert.equal(data.hand,i?'left':'right');assert.equal(data.width,data.height*2);
  for(const [code,job] of Object.entries(data.jobs)){
    for(const {row,jpg} of job.frames){
      const item=result.scans.find(x=>x.code===code&&x.hand===data.hand&&x.serial===row.serial);
      assert.deepEqual(item.jpg,jpg);assert.equal(item.step,row.step);
      const b=read(join(dir,jpg.name));assert.equal(hash(b),jpg.hash);
      const last=execFileSync('magick',['jpeg:-','-alpha','off','-gravity','South',
        '-crop',data.width+'x1+0+0','+repage','-depth','8','rgb:-'],
        {input:b,env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
      assert.equal(last.length,data.width*3);
      const eyes=[0,1].map(i=>{
        const xs=[];
        for(let x=0;x<data.height;x++){
          const k=(x+i*data.height)*3;
          if(Math.min(last[k],last[k+1],last[k+2])>=threshold)xs.push(x);
        }
        return {count:xs.length,from:xs.at(0)??null,to:xs.at(-1)??null};
      });
      rows.push({hand:data.hand,code,serial:row.serial,step:row.step,place:row.place,key:row.key,
        file:jpg.name,prompt:row.prompt,lastRow:data.height-1,eyes});
    }
  }
}
assert.equal(rows.length,result.scans.length);
for(const code of ['J7','J8'])for(const on of [true,false]){
  const group=rows.filter(r=>r.code===code&&!!r.prompt===on);assert(group.length);
  const e=group.flatMap(g=>g.eyes),lit=e.filter(x=>x.count);
  console.log(code,'prompt',on,group.length,'frames,',lit.length,'of',e.length,
    'eyes have bright strokes on the last row',lit.length?{
      min:Math.min(...lit.map(v=>v.count)),max:Math.max(...lit.map(v=>v.count)),
      first:Math.min(...lit.map(v=>v.from)),last:Math.max(...lit.map(v=>v.to))}:'');
}
console.log('A bright pixel here has each RGB channel at least',threshold,'of 255; not a legibility test.');
if(output)writeFileSync(output,JSON.stringify({receipt:hash(read(receipt)),threshold,rows})+'\n',{flag:'wx'});
