// R506. Browser test only. Collect the real tablet draws, not the value
// of the X button. No hook on the simulation, the word layout or a lens.
import assert from 'node:assert/strict';
import {observe} from './valve-sight-live.mjs';

export function install(){
  const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});
  h.installRuntime({forceInstall:true});window.__headset=h;
  const dev=window.__THREE_DEVTOOLS__=new EventTarget(),scenes=window.__motionScenes=new Set();
  dev.addEventListener('observe',e=>{if(e.detail?.isScene)scenes.add(e.detail);});
}

function observer(){
  const X=globalThis.__gameXR,G=globalThis.__game;
  const check=(ok,why)=>{if(!ok)throw Error('R506 '+why);};
  const find=name=>{
    const list=[...globalThis.__motionScenes].map(s=>s.getObjectByName(name)).filter(Boolean);
    check(list.length===1,'expected one '+name+': '+list.length);return list[0];
  };
  const board=find('xr words prompt'),scene=board.parent,holder=find('xr tablet holder');
  const tablet=holder.getObjectByName('tablet'),texture=board.material.map,source=texture.image;
  check(scene.isScene&&tablet?.isGroup,'not on the glove');
  const entries=o=>Object.entries(o),map=(o,f)=>Object.fromEntries(entries(o).map(([k,v])=>[k,f(v)]));
  const faces=map(G.screen().tabletFace,({at,size})=>{
    const ms=tablet.children.filter(m=>m.visible&&m.position.x===at[0]&&m.position.y===at[1]&&
      m.geometry.parameters.width===size[0]&&m.geometry.parameters.height===size[1]);
    check(ms.length===1,'face count');return ms[0];
  });
  check(faces.picture.material.map.isRenderTargetTexture&&faces.tiles.name==='camera tiles','wrong faces');
  // Read what was actually written to each of the three canvases. A null
  // live list does not erase the pixels that were uploaded a frame ago.
  function ink(canvas,reset){
    const ctx=canvas.getContext('2d'),lines=[],empty=ctx[reset],draw=ctx.fillText;
    ctx[reset]=function(...args){
      if(reset==='clearRect'||args[0]===0&&args[1]===0&&args[2]===canvas.width&&args[3]===canvas.height)lines.length=0;
      return empty.apply(this,args);
    };
    ctx.fillText=function(...args){lines.push(args[0]);return draw.apply(this,args);};
    return lines;
  }
  const q={ink:ink(source,'clearRect')},strip=ink(faces.strip.material.map.image,'fillRect'),
    tiles=ink(faces.tiles.material.map.image,'fillRect');
  // Inject the original tested GPU upload and read-back code from R436.
  function omit(){}

  function separate(renderer,mode){
    const ctx=source.getContext('2d'),{width:w,height:h}=source,px=ctx.getImageData(0,0,w,h).data;
    const alpha=(x,y)=>px[4*(y*w+x)+3],runs=[];
    for(let y=0;y<h;y++){
      let x=0;while(x<w&&!alpha(x,y))x++;
      if(x===w)continue;
      if(runs.at(-1)?.[1]!==y)runs.push([y,y]);
      runs.at(-1)[1]=y+1;
    }
    const last=q.ink.at(-1),m=last?.match(/\(\d+\.\d s\)$/);
    check(m&&runs.length===q.ink.length&&ctx.textAlign==='center','unexpected glyphs '+JSON.stringify([q.ink,runs]));
    // Never infer timer position by cutting the texture in half. The
    // stopwatch may occupy a whole line, or share one with the action.
    let gap=null,split=0;
    if(m.index>0){
      const [top,end]=runs.at(-1),width=s=>ctx.measureText(s).width,origin=(w-width(last))/2;
      const left=Math.ceil(origin+width(last.slice(0,m.index).trimEnd()));
      const right=Math.floor(origin+width(last.slice(0,m.index)));
      const open=[];
      for(let x=left;x<=right;x++){
        let y=top;while(y<end&&!alpha(x,y))y++;if(y===end)open.push(x);
      }
      check(open.length,'no transparent gutter before timer');
      split=open[Math.floor(open.length/2)];gap=[open[0],open.at(-1)];
    }
    const parts=[];
    function part(key,text,[top,end],x0,x1){
      let l=w,r=0,n=0;
      for(let y=top;y<end;y++)for(let x=x0;x<x1;x++)if(alpha(x,y)){l=Math.min(l,x);r=Math.max(r,x+1);n++;}
      check(n&&text,'empty '+key);parts.push({key,text,box:[l,top,r,end],n});
    }
    const lines=X.state().words.promptLines,action=lines.at(-1);
    let first=q.ink.length-1;
    while(first>0&&q.ink.slice(first).join(' ')!==action)first--;
    check(q.ink.slice(first).join(' ')===action,'wrong prompt row '+JSON.stringify([lines,q.ink]));
    for(let i=0;i<runs.length-1;i++)part(i<first?'notice':'action',q.ink[i],runs[i],0,w);
    if(split)part('action',last.slice(0,m.index).trimEnd(),runs.at(-1),0,split);
    part('seconds',m[0],runs.at(-1),split,w);
    const hide=parts.filter(p=>p.key===mode);
    check(hide.length,'nothing to omit');omit(renderer,hide,w,h);
    return {size:[w,h],gap,split,parts};
  }
  const cams=[],hashes=[],before=scene.onBeforeRender,after=scene.onAfterRender;
  const hash=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),
    x=>x.toString(16).padStart(2,'0')).join('');
  let want=null,active=null,record=null;
  const mesh=m=>({size:[m.geometry.parameters.width,m.geometry.parameters.height],world:m.matrixWorld.toArray()});
  scene.onBeforeRender=function(renderer,s,camera,target){
    before.apply(this,arguments);
    const feed=target?.texture===faces.picture.material.map;
    if(!feed&&(!want||!camera.isArrayCamera))return;
    check(!active&&board.material.map===texture&&renderer.getRenderTarget()===target,'nested render');
    const step=X.state().game.steps;
    active={step,feed,calls:[],prompt:board.visible?[...q.ink]:[]};
    if(feed){
      check(!renderer.xr.enabled&&camera.isPerspectiveCamera,'security camera');
      Object.assign(active,{size:[target.width,target.height],view:camera.matrixWorld.toArray(),proj:camera.projectionMatrix.toArray()});
      return;
    }
    check(!record&&renderer.xr.enabled&&camera.cameras.length===2,'stereo');
    Object.assign(active,{mode:want,camera:cams.length-1,drawn:tablet.visible,board:board.visible?mesh(board):null,
      faces:tablet.visible?map(faces,mesh):null,strip:tablet.visible?[...strip]:[],tiles:tablet.visible?[...tiles]:[],
      eyes:camera.cameras.map(c=>({vp:c.viewport.toArray(),proj:c.projectionMatrix.toArray(),view:c.matrixWorld.toArray()}))});
    if(want==='action'||want==='seconds'){
      check(board.visible,'no action on this draw');active.paint=separate(renderer,want);
      check(texture!==board.material.map,'no substitution');
    }
  };
  for(const [name,obj] of entries({board,...faces})){
    const done=obj.onAfterRender;
    obj.onAfterRender=function(renderer,s,camera){
      if(active)active.calls.push([name,active.feed?-1:renderer.xr.getCamera().cameras.indexOf(camera)]);
      done.apply(this,arguments);
    };
  }
  scene.onAfterRender=function(renderer){
    if(active){
      if(active.feed){
        const [w,h]=active.size,gl=renderer.getContext(),data=new Float32Array(w*h*4);
        check(renderer.getRenderTarget()?.texture===faces.picture.material.map&&gl.getError()===gl.NO_ERROR,'before feed');
        gl.readPixels(0,0,w,h,gl.RGBA,gl.FLOAT,data);
        check(gl.getError()===gl.NO_ERROR&&data.every(Number.isFinite),'unreadable camera');
        let lit=0;for(let i=0;i<data.length;i+=4)if(data[i]||data[i+1]||data[i+2])lit++;
        active.lit=lit;hashes.push(hash(data));cams.push(active);
      }else{
        record=active;
        if(board.material.map!==texture){
          const tmp=board.material.map;board.material.map=texture;tmp.dispose();
        }
        check(board.material.map===texture&&texture.image===source,'failed restore');
      }
      active=null;
    }
    after.apply(this,arguments);
  };
  function arm(mode){check(!active&&!want,'already armed');record=null;want=mode;}
  function take(t){
    check(record&&record.mode===want&&!active&&record.step===t.game.steps,'wrong step '+JSON.stringify([want,t.game.steps,record?.step]));
    want=null;return record;
  }
  async function held(t,mode){
    arm(mode);
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    const a=f.state;
    for(const s of [a,p.state])check(s.counts.pictures===a.counts.pictures&&s.step===t.step&&
      s.game.steps===t.game.steps&&s.phase===t.phase&&s.views===2&&s.words.prompt===t.words.prompt,'time drift');
    return {frame:a.counts.pictures,gl:p.eyes,url:f.url,draw:take(a)};
  }
  async function compare(t){
    const night=JSON.stringify(G.night()),list=[await held(t,'held')];
    if(/\(\d+\.\d s\)$/.test(t.words.prompt??'')){
      for(const mode of ['action','seconds','restored'])list.push(await held(t,mode));
    }
    check(JSON.stringify(G.night())===night,'night changed');return list;
  }
  return {arm,take,compare,async finish(){
    check(!want&&!active,'incomplete draw');const result=await Promise.all(hashes);
    return cams.map((v,i)=>({...v,hash:result[i]}));
  }};
}

export function probeCode(){
  const body=observe.toString(),a=body.indexOf('function omit('),b=body.indexOf('// The board is a transparent',a);
  assert(a>0&&b>a&&body.slice(a,b).includes('GPU glyph coverage'));
  const code=observer.toString();assert.equal(code.split('function omit(){}').length,2);
  return '('+code.replace('function omit(){}',()=>body.slice(a,b))+')()';
}
