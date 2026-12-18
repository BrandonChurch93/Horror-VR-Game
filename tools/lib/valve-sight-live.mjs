// R436. Used exclusively by the optional 'valve <control>' runs in
// shut-spot-live. One compiled game, one control and one fresh page per run.
// Never alter the input, clock, layout, text, lens or the original canvas.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {hash} from './tablet-warning-fixture.mjs';

export async function pack(tag,id,png,width,height,reuse){
  assert(/^[a-z0-9-]+$/i.test(tag)&&/^[a-z]+$/.test(id));
  assert.deepEqual([png.toString('hex',0,8),png.readUInt32BE(16),png.readUInt32BE(20)],
    ['89504e470d0a1a0a',width,height]);
  const name=id+'.webp',where=path.join('out/work/tablet-warning-'+tag,name);
  const decode=b=>sharp(b).removeAlpha().toColourspace('srgb').raw().toBuffer();
  const encoded=await sharp(png).removeAlpha().webp({lossless:true,effort:3}).toBuffer();
  const raw=await decode(png);
  assert.equal(raw.length,3*width*height);
  if(reuse){
    assert(/^[a-z0-9-]+$/i.test(reuse)&&reuse!==tag);
    const other=path.join('out/work/tablet-warning-'+reuse,name);
    const original=fs.readFileSync(other);
    // Record a by-hash reference only for a byte-identical, already archived
    // lossless image. Never replace, edit or link to writable evidence.
    if(original.equals(encoded)){
      assert(raw.equals(await decode(original)));
      return {name,width,height,png:hash(png),digest:hash(encoded),rgb:hash(raw),reuse};
    }
  }
  fs.writeFileSync(where,encoded,{flag:'wx'});
  assert(raw.equals(await decode(fs.readFileSync(where))));
  return {name,width,height,png:hash(png),digest:hash(encoded),rgb:hash(raw)};
}

export function observe(mode){
  const q=window.__refusals,{board,faces,holder}=q.targets,scene=board.parent;
  const X=window.__gameXR,H=window.__headset,texture=board.material.map,source=texture.image;
  const check=(v,msg)=>{if(!v)throw Error('R436 '+msg);};
  const hash=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),
    x=>x.toString(16).padStart(2,'0')).join('');
  check(scene.isScene&&faces.picture.material.map.isRenderTargetTexture,'missing targets');
  const cams=[],digests=[],picked=new Set(['lift','rise','valve','grasp','turn','lower','both','last','expired']);
  let want=null,active=null,record=null;

  // A second 2D canvas can round the colour of a surviving antialiased
  // letter. Copy the uploaded bytes instead. Read *only* level zero of
  // the prompt, never the XR framebuffer. The original texture stays
  // intact. Verify the replacement before the eye cameras can sample it.
  function omit(renderer,hide,w,h){
    const gl=renderer.getContext(),target=gl.TEXTURE_2D;
    check(texture.isCanvasTexture&&texture.generateMipmaps&&texture.flipY,'prompt upload format');
    const tmp=new texture.constructor(source,texture.mapping,texture.wrapS,texture.wrapT,
      texture.magFilter,texture.minFilter,texture.format,texture.type,texture.anisotropy);
    tmp.colorSpace=texture.colorSpace;
    renderer.initTexture(texture);renderer.initTexture(tmp);
    const tex=t=>renderer.properties.get(t).__webglTexture;
    check(tex(tmp)&&tex(texture)&&tex(texture)!==tex(tmp)&&tmp.source!==texture.source,'shared copy');
    const old=gl.getParameter(gl.READ_FRAMEBUFFER_BINDING),fb=gl.createFramebuffer();
    const bound=gl.getParameter(gl.TEXTURE_BINDING_2D);
    const flip=gl.getParameter(gl.UNPACK_FLIP_Y_WEBGL),pm=gl.getParameter(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL);
    const read=t=>{
      gl.framebufferTexture2D(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,target,tex(t),0);
      check(gl.checkFramebufferStatus(gl.READ_FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE,'read prompt');
      const bytes=new Uint8Array(4*w*h);
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
      check(gl.getError()===gl.NO_ERROR,'prompt bytes');return bytes;
    };
    try{
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fb);
      const original=read(texture),bytes=original.slice();
      for(const {box:[l,t,r,b],n} of hide){
        let count=0;
        for(let y=t;y<b;y++)for(let x=l;x<r;x++){
          const k=4*((h-1-y)*w+x);
          if(bytes[k+3])count++;
          bytes.fill(0,k,k+4);
        }
        check(count===n,'GPU glyph coverage '+count+' vs '+n);
      }
      gl.bindTexture(target,tex(tmp));gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      gl.texSubImage2D(target,0,0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
      gl.generateMipmap(target);
      check(read(tmp).every((v,i)=>v===bytes[i]),'copy mismatch');
      check(read(texture).every((v,i)=>v===original[i]),'modified original');
    }finally{
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER,old);gl.deleteFramebuffer(fb);
      gl.bindTexture(target,bound);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,flip);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pm);
    }
    board.material.map=tmp;
  }

  // The board is a transparent texture. Use the actual ink and empty gutters,
  // not a guessed division of the board, and keep the game's original wrap,
  // spacing, stroke, antialiasing and centring. No new text is drawn.
  function separate(renderer){
    const ctx=source.getContext('2d'),{width:w,height:h}=source;
    const px=ctx.getImageData(0,0,w,h).data,rows=[],parts=[];
    const alpha=(x,y)=>px[4*(w*y+x)+3];
    for(let y=0;y<h;y++){
      let x=0;while(x<w&&!alpha(x,y))x++;
      if(x===w)continue;
      if(!rows.length||rows.at(-1)[1]!==y)rows.push([y,y]);
      rows.at(-1)[1]++;
    }
    check(rows.length===q.ink.length&&[2,3].includes(rows.length),'glyph rows: '+JSON.stringify([q.ink,rows]));
    const last=q.ink.at(-1),sp=last.lastIndexOf(' (');
    check(sp>0&&/^\(\d+\.\d s\)$/.test(last.slice(sp+1))&&ctx.textAlign==='center','timer');
    const width=t=>ctx.measureText(t).width;
    const origin=(w-width(last))/2;
    const from=Math.ceil(origin+width(last.slice(0,sp))),to=Math.floor(origin+width(last.slice(0,sp+1)));
    const [top,end]=rows.at(-1);
    let lo=to+1,hi=from-1;
    for(let x=from;x<=to;x++){
      let y=top;while(y<end&&!alpha(x,y))y++;
      if(y===end){lo=Math.min(lo,x);hi=Math.max(hi,x);}
    }
    check(lo<=hi,'no transparent column between action and seconds');
    const split=Math.floor((lo+hi)/2);
    for(let y=top;y<end;y++)check(!alpha(split,y),'stroke crosses gutter');
    const part=(key,text,i,x0,x1)=>{
      const [t,b]=rows[i];let l=w,r=0,n=0;
      for(let y=t;y<b;y++)for(let x=x0;x<x1;x++)if(alpha(x,y)){l=Math.min(l,x);r=Math.max(r,x+1);n++;}
      check(n>0,'empty '+key);parts.push({key,text,box:[l,t,r,b],n});
    };
    const n=rows.length;
    if(n===3)part('notice',q.ink[0],0,0,w);
    part('action',q.ink[n-2],n-2,0,w);
    part('action',last.slice(0,sp),n-1,0,split);
    part('seconds',last.slice(sp+1),n-1,split,w);
    const hide=parts.filter(p=>p.key===mode);
    if(hide.length)omit(renderer,hide,w,h);
    return {size:[w,h],gap:[lo,hi],split,parts};
  }
  // Record the real drawing order. The security camera is rendered *before*
  // the current stereo board is updated; its words need not be this draw's.
  const before=scene.onBeforeRender,after=scene.onAfterRender;
  scene.onBeforeRender=function(renderer,s,camera,target){
    before.apply(this,arguments);
    const feed=target?.texture===faces.picture.material.map;
    if(!feed&&!want)return;
    check(!active&&board.material.map===texture&&texture.image===source&&renderer.getRenderTarget()===target,'nested or stale render');
    const step=q.session.body.state.steps;
    active={step,feed,visible:board.visible,printed:board.visible?[...q.ink]:[],calls:[]};
    if(feed){
      check(!renderer.xr.enabled&&camera.isPerspectiveCamera,'not the CCTV lens');
      Object.assign(active,{size:[target.width,target.height],proj:camera.projectionMatrix.toArray(),
        at:camera.matrixWorld.toArray(),world:board.matrixWorld.toArray()});
      if(mode==='camera')board.visible=false;
    }else{
      check(!record&&camera.isArrayCamera&&renderer.xr.enabled&&camera.cameras.length===2,'not both eyes');
      const inverse=holder.parent.matrixWorld.clone().invert();
      active.id=want;active.camera=cams.length-1;
      active.eyes=camera.cameras.map(c=>({viewport:c.viewport.toArray(),proj:c.projectionMatrix.toArray(),
        at:inverse.clone().multiply(c.matrixWorld).toArray()}));
      if(board.visible)active.paint=separate(renderer);
      if(mode==='direct')board.visible=false;
    }
    active.hidden=active.visible&&!board.visible;
    active.swapped=board.material.map!==texture;
  };
  for(const [name,obj] of Object.entries({board,...faces})){
    const done=obj.onAfterRender;
    obj.onAfterRender=function(renderer,s,camera){
      if(active)active.calls.push([name,active.feed?-1:renderer.xr.getCamera().cameras.indexOf(camera)]);
      done.apply(this,arguments);
    };
  }
  scene.onAfterRender=function(renderer){
    if(active){
      if(active.feed){
        const target=renderer.getRenderTarget(),gl=renderer.getContext(),[w,h]=active.size;
        check(target?.texture===faces.picture.material.map&&!renderer.xr.enabled,'feed left too early');
        // Read the actual floating-point picture. Comparing only the final
        // eyes would miss a photographed prompt concealed by the direct one.
        const data=new Float32Array(w*h*4);
        check(gl.getError()===gl.NO_ERROR,'error before feed read');
        gl.readPixels(0,0,w,h,gl.RGBA,gl.FLOAT,data);
        check(gl.getError()===gl.NO_ERROR&&data.every(Number.isFinite),'feed read');
        let lit=0;
        for(let k=0;k<data.length;k+=4)if(data[k]||data[k+1]||data[k+2])lit++;
        check(lit>0,'black feed');active.lit=lit;
        q.lensSample?.(renderer,active.step,data);
        digests.push(hash(data));cams.push(active);
      }else record=active;
      if(active.hidden)board.visible=active.visible;
      if(active.swapped){const copy=board.material.map;board.material.map=texture;copy.dispose();}
      active.restored=board.visible===active.visible&&board.material.map===texture&&texture.image===source;
      check(active.restored,'board not restored');active=null;
    }
    after.apply(this,arguments);
  };
  const take=q.take;
  q.take=async(id,n,pic)=>{
    check(!pic||picked.has(id),'missing R426 control');
    record=null;want=picked.has(id)?id:null;
    const captured=await take(id,n,!!want),{row}=captured,s=X.state();
    check(row.step===s.game.steps&&!active,'draw lost');
    row.grips=['left','right'].map((side,i)=>{
      const pad=H.controllers[side].inputSource.gamepad;
      return {down:pad.buttons[1].pressed,value:pad.buttons[1].value,
        at:[...(i?s.fix.right:s.fix.hand).grip],glove:[...s.hands.inRig[side]],shown:s.hands[side+'Shown']};
    });
    if(want){
      check(record&&record.id===id&&record.step===row.step,'wrong eye draw '+id);
      row.draw=record;want=null;
    }
    return captured;
  };
  q.sight=async()=>{
    check(!want&&!active&&cams.length>0,'missing security camera');
    const hashes=await Promise.all(digests);
    return cams.map((v,i)=>({...v,hash:hashes[i]}));
  };
}
