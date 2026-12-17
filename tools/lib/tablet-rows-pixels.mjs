// Inspect saved RGB, not the game's labels or a resized status picture.
// ImageMagick 7. No perceptual score; these are checks of the source texture
// and of where it appears after WebGL draws it in a flat browser window.
import a from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';

export const digest=data=>createHash('sha256').update(data).digest('hex');
export function raster(folder,id,file,[w,h]){
  const name=id+'.png';
  a(/^[a-z0-9-]+$/i.test(id));
  a.deepEqual([file.name,file.width,file.height],[name,w,h]);
  const bytes=readFileSync(join(folder,name));
  a.equal(digest(bytes),file.digest,'wrong image');
  a.equal(bytes.toString('hex',0,8),'89504e470d0a1a0a');
  a.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],[w,h]);
  const rgb=execFileSync('magick',['png:-','-alpha','off','-depth','8','RGB:-'],{
    input:bytes,env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:w*h*4});
  a.equal(rgb.length,w*h*3);
  return rgb;
}

export function texture(z,rgb,old){
  a.deepEqual(z.size,[1024,128]);
  a.deepEqual(z.clear,[[0,0,1024,128],'#020403',true]);
  a.deepEqual([z.mismatch,z.unsorted],[0,0],'nonidentical replay');
  a.equal(z.software,z.firstMismatch>0);
  a.equal(z.calls.length,z.rows.length);
  const [W,H]=z.size,dy=old?64:32;
  const seen=z.rows.map(()=>({count:0,x0:W,x1:-1,y0:H,y1:-1}));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=(y*W+x)*3;
    if(rgb[i]===2&&rgb[i+1]===4&&rgb[i+2]===3)continue;
    const line=seen[Math.floor(y/dy)];a(line,'stale ink');
    line.count++;line.x0=Math.min(line.x0,x);line.x1=Math.max(line.x1,x);
    line.y0=Math.min(line.y0,y);line.y1=Math.max(line.y1,y);
  }
  z.rows.forEach((r,i)=>{
    const ink=seen[i],call=z.calls[i].a;
    a.equal(r.text,call[0]);a(ink.count>0&&Number.isInteger(r.outside)&&r.outside>=0);
    a.deepEqual([ink.count,ink.x0,ink.y0,ink.y1],[r.ink-r.outside,r.minX,r.minY,r.maxY],'texture pixels');
    if(i)a(r.minY>z.rows[i-1].maxY+1,'lines touch');
    a(r.minX>=0&&r.minY>=dy*i&&r.maxY<dy*(i+1));
    if(old&&i===1&&r.maxX>=W){a(r.outside>0&&r.right>W);return;}
    a.equal(r.outside,0);a.equal(ink.x1,r.maxX);
    a(r.maxX<W&&r.left>=0&&r.right<=W&&r.top>=0&&r.bottom<=H);
  });
  return seen;
}

// Each screen pixel centre covering the projected strip is paired with its
// source texel. Compare the green values with the correct line, and then
// with the same line reflected horizontally. No OCR or headset inference.
export function displayed(z,strip,screen,old){
  const [W,H]=z.size,[w,h]=z.view,dy=old?64:32;
  const [[x0,y0],[x1,yT],[xR,y1],[xL,yB]]=z.corners;
  for(const [x,y,d] of z.corners)a(x>=0&&x<w&&y>=0&&y<h&&d>0&&d<1);
  // The tablet has been held for several seconds, looking straight ahead.
  a(x1>x0&&y1>y0);
  for(const v of [x0-xL,x1-xR,y0-yT,y1-yB])a(Math.abs(v)<1,'unsettled tablet');
  const scores=z.rows.map(()=>[0,0,0]);
  for(let y=Math.ceil(y0-.5);y+.5<y1;y++){
    const v=Math.floor((y+.5-y0)*H/(y1-y0)),line=scores[Math.floor(v/dy)];
    if(!line)continue;
    for(let x=Math.ceil(x0-.5);x+.5<x1;x++){
      const u=Math.floor((x+.5-x0)*W/(x1-x0)),k=3*(y*w+x),g=screen[k+1];
      const src=s=>strip[3*(v*W+s)+1]-4;
      line[0]+=src(u)*g;line[1]+=src(W-1-u)*g;
      if(src(u)>0&&g>screen[k]&&g>screen[k+2])line[2]++;
    }
  }
  for(const [normal,reversed,green] of scores)a(normal>reversed&&green>0,'screen does not follow texture');
  return scores;
}
