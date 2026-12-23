// R614. Use the saved live framebuffer, the separately restored layers
// and the exact texture. The transparent rectangle is not the lettering.
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {unpack} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {measure} from './glance-ink.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export async function letters(v,get){
  const textures=new Map(),rows=[];
  for(const r of v.log)if(r.ink){
    const k=r.game.steps,u=r.ink,png=get('texture-'+k+'.png');
    eq(sha(png),u.digest);assert(!textures.has(k));
    const im=sharp(png,{failOn:'warning'});
    const {data,info}=await im.ensureAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[1024,256,4]);
    textures.set(k,{data,prompt:r.prompt,lines:r.lines,digest:u.digest});
  }
  for(const r of v.log){
    const u=r.material??r.ink;
    if(!u)continue;
    const b=r.board,k=r.game.steps,f=textures.get(u.step??k);assert(f);
    eq([r.prompt,r.lines],[f.prompt,f.lines]);
    eq([b.wall,b.fits,u.at,u.yaw,u.width,u.height,u.scale],
      [null,true,[b.x,b.y,b.z],b.yaw,1024,256,[1,1,1]]);
    const eyes=[0,1].map(e=>measure({...r,ink:u},e,f.data));
    rows.push({k,prompt:r.prompt,texture:f.digest,whole:r.inside.map(e=>e.whole),
      yaw:b.yaw,heading:r.head.yaw,eyes});
  }
  return rows;
}

export async function exposures(v,get,dense){
  const photos=[];
  for(const s of v.shots){
    const r=v.log[s.index];
    eq([s.clock,s.step,s.label,s.display.frame,s.display.identical,r.draws.omit,r.views],
      [r.clock,r.game.steps,'step-'+s.step,r.count,true,false,2]);
    eq(s.frames.map(f=>f.mask),dense?['live','actors','hands']:[false,true,false]);
    const frames=dense?[...s.frames,s.back]:s.frames;
    for(const f of frames){
      eq([f.words,f.head,f.rig,f.torch,f.veil,f.hide,f.catch,f.edge],
        [r.lines,r.head,r.rig,r.torch,r.veil,r.hide,r.catch,r.edge]);
    }
    for(const [i,f] of frames.entries())eq(f.frame,r.count+i+(dense?0:1));
    const [live,other,third]=await unpack(s,get,v.eye);
    eq([0,1].map(e=>gl(live,v.eye,e)),s.display.gl);
    if(dense){
      eq(s.back.mask,'restored');eq(s.back.gl,s.display.gl);
      assert(s.actors.length===3&&s.actors.every(n=>n>0));
      assert(s.hands.length===1&&s.hands[0]>0);
    }else assert(third.equals(live));
    photos.push({k:s.step,rgb:sha(live),r,live,other,third});
  }
  return photos;
}

// Equality of changed-pixel counts alone could miss a word hiding one
// finger and revealing another. Compare the signed layer contributions
// of all three RGB channels, independently per pixel and eye.
function delta(a,b,n,eye,dense){
  const stats={changed:0,beyond:0,index:0,touched:0,actor:0,hand:0};
  const inside=(r,x,y)=>{
    const view=r.inside?.[eye];if(!view)return false;
    const {across:[x0,x1],down:[y0,y1]}=view;
    return x>=n*x0-1&&x<=n*x1+1&&y>=n*y0-1&&y<=n*y1+1;
  };
  for(let y=0;y<n;y++)for(let x=0,i=(y*2*n+eye*n)*3;x<n;x++,i+=3){
    let changed=false,actor=false,hand=false,unequal=false;
    for(let j=i;j<i+3;j++){
      const p=a.live[j],q=b.live[j];
      if(p!==q)changed=true;
      if(p!==a.other[j]||q!==b.other[j])actor=true;
      if(dense&&(p!==a.third[j]||q!==b.third[j]))hand=true;
      if(p-a.other[j]!==q-b.other[j]||dense&&p-a.third[j]!==q-b.third[j])unequal=true;
    }
    if(changed){
      stats.changed++;
      if(!inside(a.r,x+.5,y+.5)&&!inside(b.r,x+.5,y+.5))stats.beyond++;
      if(actor||hand)stats.touched++;
    }
    if(unequal)stats.index++;
    if(actor)stats.actor++;
    if(hand)stats.hand++;
  }
  return stats;
}
export function comparePhotos(one,two,n,dense){
  eq(one.map(s=>s.k),two.map(s=>s.k));
  return one.map((a,i)=>{
    const b=two[i],eyes=[0,1].map(e=>delta(a,b,n,e,dense)),k=a.k;
    const moved=a.r.board?.yaw!==b.r.board?.yaw;
    const row={k,moved,before:a.rgb,after:b.rgb,eyes};
    console.log('Exposure',JSON.stringify(row));
    for(const e of eyes){
      eq([e.beyond,e.index,e.touched],[0,0,0],'changed outside text or over a layer at '+k);
      eq(e.changed>0,moved,'image change at '+k);
    }
    if(!moved)assert(a.live.equals(b.live));
    return row;
  });
}
export function summarize(rows,n){
  const out=rows.map(r=>({...r,eyes:r.eyes.map(e=>({...e,margin:e.margin*n,inkMargin:e.inkMargin*n}))}));
  const where=f=>out.filter(f).map(r=>r.k);
  const count=(name,e)=>out.reduce((s,r)=>s+r.eyes[e][name],0);
  const least=(name,e)=>Math.min(...out.map(r=>r.eyes[e][name]));
  return {samples:out.length,hash:hash(rows),outside:where(r=>!r.whole.every(Boolean)),
    cuts:where(r=>r.eyes.some(e=>e.cut)),ink:where(r=>r.eyes.some(e=>e.inkOutside)),
    eyes:[0,1].map(e=>({lost:count('cut',e),outlineAndFill:count('inkOutside',e),
      margin:least('margin',e),inkMargin:least('inkMargin',e)}))};
}
