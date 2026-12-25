// R704: replayable source fixtures, not a patch to the installed game.
// Reconstruct the isolated test from the public parent even if its
// unpublished local test commit is absent. Never edit the checkout.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync as exec} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {delivery} from './faceout-build.mjs';

const eq=assert.deepStrictEqual;
export const blob=b=>createHash('sha1').update('blob '+Buffer.byteLength(b)+'\0').update(b).digest('hex');
const pin=p=>exec('git',['show',delivery.records+':'+p],{encoding:'utf8'});
export function fixture(){
  const result={};
  const text=read(new URL('faceout-R704.patch',import.meta.url),'utf8');
  const [empty,...chunks]=text.trimEnd().split(/^diff --git /m);eq(empty,'');
  eq(chunks.length,delivery.paths.length);
  for(const [i,chunk] of chunks.entries()){
    const path=delivery.paths[i],lines=chunk.trimEnd().split('\n');
    eq(lines.shift(),'a/'+path+' b/'+path);
    const base=pin(path),file=base.split('\n');
    eq(lines.shift(),'index '+blob(base)+'..'+delivery.blobs[i]+' 100644');
    eq(lines.splice(0,2),['--- a/'+path,'+++ b/'+path]);
    let shift=0;
    while(lines.length){
      const [,start,len='1',to,n='1']=lines.shift().match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
      const position=+start-(+len?1:0)+shift;
      eq(position,+to-(+n?1:0));
      const take=sign=>line=>{eq(line[0],sign);return line.slice(1);};
      const out=lines.splice(0,+len).map(take('-')),add=lines.splice(0,+n).map(take('+'));
      eq(file.splice(position,+len,...add),out);shift+=+n- +len;
    }
    const data=file.join('\n');eq(blob(data),delivery.blobs[i]);
    result[path.slice(4,-3)]=data;
  }
  return result;
}
