// R640, separate observation: is the new line over the red fault lamp?
// Work on lossless T4 eye images, not the scaled JPGs. A red sample is a
// pixel test, not an object ID or a claim about what a player recognises.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {read,check} from './repair-line-live.mjs';
import {plan} from './repair-line-route.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';
import {game} from './pulse-id.mjs';
import {stock} from './pulse-build.mjs';

const [root,...extra]=process.argv.slice(2),eq=assert.deepStrictEqual;
eq(extra,[]);assert(root);
const receipt=JSON.parse(readFileSync(join(root,'receipt.json')));
eq([receipt.ok,receipt.game,receipt.errors],[true,game,[]]);
sharp.concurrency(1);sharp.cache(false);
const output=[];
for(const mode of ['left','right']){
 const a=read(join(root,'base-'+mode)),b=read(join(root,'trial-'+mode));
 for(const [side,item] of [['base',a],['trial',b]]){
   check(item.v,plan(mode));eq(item.v.eye,320);
   eq(item.v.card,receipt.test.name);assert(item.v.card.includes('Tesla T4'));
   eq(item.v.summary.game,side==='base'?stock.game:game);
   eq(item.visit,receipt.entries[side+'-'+mode+'/visit.json.gz'][1]);
 }
 const n=a.v.eye;eq(a.v.shots.length,b.v.shots.length);
 const rows=[];
 for(const [i,s] of a.v.shots.entries()){
   const t=b.v.shots[i],x=s.frames[0],y=t.frames[0],d=x.draw,h=y.draw;
   eq([s.step,!!x.image,d.drawn,!!d.board],[t.step,!!y.image,h.drawn,!!h.board]);
   if(!x.image||!d.board||!d.drawn)continue;
   eq([d.ink,d.paint,d.eyes],[h.ink,h.paint,h.eyes]);
   const buf=readFileSync(join(b.dir,h.ink+'.png'));eq(sha(buf),h.ink);
   const {data:tex,info}=await sharp(buf).raw().toBuffer({resolveWithObject:true});
   const [w,z]=h.paint.size;eq([w,z,4],[info.width,info.height,info.channels]);
   const before=await sharp(a.frame(s)).removeAlpha().raw().toBuffer();
   const after=await sharp(b.frame(t)).removeAlpha().raw().toBuffer();
   eq([sha(before),sha(after),before.length,after.length],[x.rgb,y.rgb,6*n*n,6*n*n]);
   for(const eye of [0,1]){
     const board=plane(h.eyes[eye],h.board,n);
     let red=0,changed=0,ink=0,action=0,seconds=0,minX=n,minY=n,maxX=-1,maxY=-1;
     for(let k=0;k<n*n;k++){
       const X=k%n,Y=Math.floor(k/n),at=3*(Y*2*n+eye*n+X);
       const R=before[at],G=before[at+1],B=before[at+2];
       if(R<128||R<2*G||R<2*B)continue;
       red++;minX=Math.min(minX,X);maxX=Math.max(maxX,X);minY=Math.min(minY,Y);maxY=Math.max(maxY,Y);
       if(R===after[at]&&G===after[at+1]&&B===after[at+2])continue;
       changed++;
       const uv=board.inside(X,Y);if(!uv)continue;
       const u=Math.min(w-1,Math.floor(uv[0]*w)),v=Math.min(z-1,Math.floor(uv[1]*z));
       if(tex[4*(v*w+u)+3]<128)continue;
       const q=h.paint.parts.filter(({box:[l,a,r,b]})=>u>=l&&v>=a&&u<r&&v<b);
       eq(q.length,1);ink++;
       if(q[0].key==='seconds')seconds++;else{eq(q[0].key,'action');action++;}
     }
     eq(ink,action+seconds);assert(ink<=changed&&changed<=red);
     rows.push({step:s.step,eye,red,box:red?[minX,minY,maxX,maxY]:null,changed,ink,action,seconds});
   }
 }
 eq(rows.length,10);const hero=rows.filter(r=>r.step===242);eq(hero.length,2);
 output.push({mode,rows});console.log('Signal',mode,JSON.stringify(rows));
}
console.log('Signal sample',hash(output));
