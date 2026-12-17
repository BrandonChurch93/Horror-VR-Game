// A state change and a different screenshot hash are both possible while the
// browser is still showing the title. This is a rejection test for the
// specific false positives seen at startup, not a substitute for looking.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';

export async function presented(frame,page) {
  const ticks = (context,n) => context.evaluate(n=>new Promise(done=>{
    const tick=()=>--n===0 ? done() : requestAnimationFrame(tick);
    requestAnimationFrame(tick);
  }),n);
  await ticks(frame,4);
  await ticks(page,2);
}

export function officePixels(title,office,{width,height}) {
  assert(width%2===0 && height%2===0);
  // screens.js: the central 2x2 pixels of the 4px dot are opaque to its
  // specified alpha. On black, rgba(216,210,196,.55) sets the lower bound
  // (allow one code value for byte rounding). A lost canvas can show the
  // dot by itself on either black or white, sometimes with a small browser
  // icon at the top left. A non-black background alone proves nothing.
  const base=[216,210,196].map(v=>Math.floor(.55*v)-1);
  const read=path=>{
    const rgb=execFileSync('magick',[path,'-alpha','off','-depth','8','rgb:-'],
      {maxBuffer:4*width*height});
    assert.equal(rgb.length,3*width*height);
    const centre=[],across=new Set();let litOutside=0;
    for(let y=0,i=0;y<height;y++)for(let x=0;x<width;x++,i+=3){
      const d=Math.max(Math.abs(x+.5-width/2),Math.abs(y+.5-height/2));
      if(d<1)centre.push(rgb[i],rgb[i+1],rgb[i+2]);
      if(d>2 && (rgb[i] || rgb[i+1] || rgb[i+2]))litOutside++;
      // A line through the initial doorway crosses different surfaces.
      // Leave a whole dot diameter clear on each side of the centre to
      // exclude its softened edge, including a one-pixel rounding shift.
      if(y===height/2 && d>4)across.add(rgb.readUIntBE(i,3));
    }
    assert.equal(centre.length,12);
    return {centre,litOutside,rowColours:across.size};
  };
  const a=read(title),b=read(office);
  assert(b.centre.every((v,i)=>v>=base[i%3]),'the office aiming dot has not appeared');
  assert(b.litOutside>0,'only the aiming dot is visible');
  assert(b.rowColours>1,'flat field behind the aiming dot');
  assert(b.centre.every((v,i)=>v>a.centre[i]),'the office centre still looks like the title');
  return {title:a.centre,office:b.centre,litOutside:b.litOutside,rowColours:b.rowColours};
}
