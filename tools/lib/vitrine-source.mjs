// R678: replayable source fixtures, not a patch to the installed game.
// Reconstruct the isolated test from the public parent even if its
// unpublished local test commit is absent. Never edit the checkout.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync as exec} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {delivery} from './vitrine-id.mjs';

const eq=assert.deepStrictEqual;
const blob=b=>createHash('sha1').update('blob '+Buffer.byteLength(b)+'\0').update(b).digest('hex');
const pin=p=>exec('git',['show',delivery.records+':'+p],{encoding:'utf8'});
export function fixture(){
  const result={};
  const text=read(new URL('vitrine-R678.patch',import.meta.url),'utf8');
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

// B is separate from A. Select the default dock first and leave it
// untouched when successful. Otherwise accept the current case line
// only below both the moving and fully raised slab in BOTH projections.
export function alternate(){
  const f=fixture();
  function replace(name,from,to){
    eq(f[name].split(from).length,2,from);
    f[name]=f[name].replace(from,()=>to);
  }
  replace('xr/index','words.dockAt(XR.words.dock && (faultLine || aboutNow === \'H17\') ? tabletDock() : null);',
    "const dock = XR.words.dock && (faultLine || aboutNow === 'H17') ? tabletDock() : null;\n      words.dockAt(dock);");
  replace('xr/index',`// Only this open case's own line. Never compete with a tablet, even on its last frame down.
      const caseView = ownLine && faultLine && aboutNow === 'J7' && !G.tablet.group.visible
        ? promptEyes(renderer.xr.getCamera().cameras) : null;`,
    `// Only the open case's own line. Reuse both eye transforms when a tablet is visible.
      const caseView = ownLine && faultLine && aboutNow === 'J7'
        ? G.tablet.group.visible ? dock : promptEyes(renderer.xr.getCamera().cameras) : null;`);
  replace('xr/numbers','down: 28, back: 22, inside: 0.99, floor: 0.3,',
    'down: 28, back: 22, inside: 0.99, floor: 0.3, slabGap: 0.04, // gap in half-eye heights');
  replace('xr/words','  function caseShelf(view, pitch, yaw) {',`  // R678B: a positive gap between complete projected bounds, not
  // just the two centres. Refuse any corner behind either eye.
  function belowTablet(slot, d) {
    if (d.see.length !== 2) return false;
    for (const eye of d.see) {
      const m = eye.m.elements;
      let bottom = Infinity, top = -Infinity;
      for (const row of [d.slab, d.moving, slot.corners]) for (const [x, y, z] of row) {
        const depth = m[3] * x + m[7] * y + m[11] * z + m[15];
        if (!(depth > 0)) return false;
        const yView = (m[1] * x + m[5] * y + m[9] * z + m[13]) / depth;
        if (row === slot.corners) top = Math.max(top, yView);
        else bottom = Math.min(bottom, yView);
      }
      if (!(bottom - top >= W.caseLine.slabGap)) return false;
    }
    return true;
  }
  function caseShelf(view, pitch, yaw) {`);
  replace('xr/words','shelf = !shell && !dockIs && small.mesh.visible && caseView',
    'shelf = !shell && small.mesh.visible && caseView');
  replace('xr/words','      else { small.mesh.position.copy(shelf.p); small.mesh.quaternion.copy(shelf.q); }',
    `      if (shelf && !small.docked && (!dockIs || belowTablet(shelf, dockIs))) {
        small.mesh.position.copy(shelf.p); small.mesh.quaternion.copy(shelf.q);
      } else shelf = null;`);
  return f;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);
  for(const [k,v] of Object.entries({A:fixture(),B:alternate()})){
    for(const [path,data] of Object.entries(v)){
      exec(process.execPath,['--input-type=module','--check'],{input:data});
      console.log(k,path,blob(data),Buffer.byteLength(data));
    }
  }
}
