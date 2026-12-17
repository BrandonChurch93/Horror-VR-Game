// R429. Record the compiled flat game with the browser's real keys. No use of
// the list to choose a repair. The recorder takes both versions; a separate
// reader, not the recorder's exit code, decides what the player actually got.
// node tools/lib/tablet-rows-live.mjs ROOT TAG pa|office|down|haze quest|desktop list|mend|card|panel|practice
// Only 'practice' uses the reduced scene. It exercises the keyboard; not for illustration.
import assert from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';
import {framesCtx,framesOf} from '../play-lib.mjs';

const [root,tag,place,tier,mode]=process.argv.slice(2);
assert.equal(process.argv.length,7);
assert(['quest','desktop'].includes(tier)&&['list','mend','card','panel','practice'].includes(mode));
const practice=mode==='practice',repair=practice||mode==='mend';
const {open,report:r,json,photo,save,close}=await fixture(root,tag,'jobs');
const rules=json('config/rules.json'),map=json('data/map.json');
const {x,y}=map.start;
const cases={
  pa:[36,[31.8,35.85,31.8,32.85]],office:[1,[x,y,x,y-3]],
  down:[5,[30,11.5,33,11.5]],haze:[8,[32.4,35.85,32.4,32.85]]
};
assert(Object.hasOwn(cases,place));
const [seed,stand]=cases[place],size=practice?[640,360]:[1280,720];
const settings=[...rules.wakes.map((_,i)=>['wakes.'+i,1e6]),['jobs.first',2],['jobs.tail',rules.night-8],['jobs.jitter',0]];
assert.equal(rules.dt,0.25);assert.equal(rules.jobs.count,3);
Object.assign(r,{test:'repair-rows',mode,tier,seed,stand,size,place,settings,rows:[],lowered:[],work:[],keys:[]});

// Observe only this tablet's real texture, including resets. A call from a
// previous paint must not become a row of the next one.
function watch(settings){
  const g=window.__game,f=window.__frames;f.inc=0;g.holdAt(0);
  const groups=f.scenes.flatMap(s=>s.children.filter(o=>o.isCamera))
    .flatMap(o=>o.children.filter(t=>t.name==='tablet'));
  if(groups.length!==1)throw Error('ambiguous tablet');
  const group=groups[0],camera=group.parent,{at,size}=g.screen().tabletFace.strip;
  const strips=group.children.filter(m=>m.position.x===at[0]&&m.position.y===at[1]&&
    m.geometry.parameters.width===size[0]&&m.geometry.parameters.height===size[1]&&m.material.map?.isCanvasTexture);
  if(strips.length!==1)throw Error('ambiguous strip');
  const bar=strips[0],c=bar.material.map.image,ctx=c.getContext('2d');
  const v=window.__rowsTest={bar,c,camera,keys:[],calls:[],paints:0};
  const rect=ctx.fillRect,draw=ctx.fillText;
  ctx.fillRect=function(...a){
    const z=rect.apply(this,a);
    v.calls=[];v.clear=[a,this.fillStyle,this.getTransform().isIdentity];v.paints++;
    return z;
  };
  ctx.fillText=function(...a){
    const z=draw.apply(this,a);
    v.calls.push({a,font:this.font,color:this.fillStyle,baseline:this.textBaseline,align:this.textAlign,
      dir:this.direction,plain:this.getTransform().isIdentity});return z;
  };
  for(const type of ['keydown','keyup'])addEventListener(type,e=>v.keys.push([e.code,type,e.isTrusted,e.repeat,g.night().step??null]),true);
  return [g.screen().title,g.screen().tabletWords,settings.every(([k,x])=>g.set(k,x)),c.width,c.height];
}

function readRow(){
  const g=window.__game,n=g.night(),s=g.screen(),v=window.__rowsTest;
  const {calls,bar,c,camera}=v,W=c.width,H=c.height;
  if(!s.tablet||!s.tabletWords||!bar.parent.visible||!bar.visible||bar.material.map.image!==c)throw Error('not up');
  const ctx=c.getContext('2d'),original=ctx.getImageData(0,0,W,H).data;
  // Extend all four edges, not just the right edge. Exact comparison inside
  // the original rectangle is required before counting any missing ink.
  function replay(software){
    const b=document.createElement('canvas'),pad=32;b.width=W*3+2*pad;b.height=H+2*pad;
    const x=b.getContext('2d',software?{willReadFrequently:true}:{});
    x.fillStyle=v.clear[1];x.fillRect(0,0,b.width,b.height);
    const rows=calls.map(({a:[text,i,j],font,color,baseline,align,dir})=>{
      Object.assign(x,{font,textBaseline:baseline,textAlign:align,direction:dir,fillStyle:color});
      x.fillText(text,i+pad,j+pad);
      const m=x.measureText(text);
      return {text,top:j-m.actualBoundingBoxAscent,bottom:j+m.actualBoundingBoxDescent,
        left:i-m.actualBoundingBoxLeft,right:i+m.actualBoundingBoxRight,ink:0,outside:0,
        minX:b.width,maxX:-1,minY:b.height,maxY:-1};
    });
    const d=x.getImageData(0,0,b.width,b.height).data;
    let mismatch=0,unsorted=0;
    for(let y=0;y<b.height;y++)for(let i=0;i<b.width;i++){
      const a=i-pad,h=y-pad,k=4*(y*b.width+i),p=4*(h*W+a);
      const inside=a>=0&&a<W&&h>=0&&h<H;
      if(inside&&(d[k]!==original[p]||d[k+1]!==original[p+1]||d[k+2]!==original[p+2]||d[k+3]!==original[p+3]))mismatch++;
      if(d[k]===d[0]&&d[k+1]===d[1]&&d[k+2]===d[2]&&d[k+3]===d[3])continue;
      const found=rows.filter(z=>h>=Math.floor(z.top)&&h<Math.ceil(z.bottom));
      if(found.length!==1){unsorted++;continue;}
      const z=found[0];z.ink++;if(!inside)z.outside++;
      z.minX=Math.min(z.minX,a);z.maxX=Math.max(z.maxX,a);z.minY=Math.min(z.minY,h);z.maxY=Math.max(z.maxY,h);
    }
    return {software,mismatch,unsorted,rows};
  }
  const one=replay(false),copy=one.mismatch?replay(true):one;
  const {width,height}=bar.geometry.parameters;
  // The camera's current matrices are used, not an assumed tablet size.
  const corners=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>{
    const p=bar.position.clone().set(width*x/2,height*y/2,0).applyMatrix4(bar.matrixWorld).project(camera);
    return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2,p.z];
  });
  const card=bar.parent.children.filter(m=>m.visible&&m.material.map?.isCanvasTexture&&m!==bar&&m.name!=='camera tiles');
  return {step:n.step,t:n.t,clock:n.clock,player:n.player,faults:n.faults,awake:n.creatures.some(o=>o.awake),
    cam:n.player.cam+1,words:s.tabletWords,face:s.tabletFace,tiles:s.tabletTiles.filter(t=>t.shown).map(t=>t.number),
    card:card.length,prompt:s.prompt,notice:s.said,black:s.black,view:[innerWidth,innerHeight],corners,
    size:[W,H],calls,clear:v.clear,paints:v.paints,firstMismatch:one.mismatch,...copy,image:c.toDataURL()};
}

let ok=false;
try{
  // Keep the room files in the small keyboard control. With rooms=0 the
  // browser can make no public asset requests and never prove its inputs.
  const params=practice?{tier,props:0,air:0,mirror:0}:{tier};
  if(practice)r.practiceOptions=params;
  const page=await open(params,{width:size[0],height:size[1]},framesCtx),keys=page.keyboard;
  const G=(f,p)=>page.evaluate(f,p),F=framesOf({G});
  const key=k=>keys.press(k),put=p=>G(p=>window.__game.put(...p),p);
  await F.wait(2);assert.deepEqual(await G(watch,settings),[true,null,true,1024,128]);
  await key('Enter');
  assert.deepEqual(await G(()=>[window.__game.night().phase,window.__game.night().seed]),['night',seed]);
  assert(await put(stand));
  const to=step=>G(step=>new Promise((resolve,reject)=>{
    const f=window.__frames,g=window.__game;g.holdAt(step);f.inc=.8;let count=0;
    function check(){
      const n=g.night();
      if(n.step===step){f.inc=0;resolve(n.step);return;}
      if(++count>40||n.phase!=='night'||n.step>step){f.inc=0;reject(Error('cannot advance '+n.step+' to '+step));return;}
      requestAnimationFrame(check);
    }
    requestAnimationFrame(check);
  }),step);
  async function snap(id,step,view){
    await to(step);await F.wait(1);
    const z=await G(readRow);z.id=id;
    const png=Buffer.from(z.image.split(',')[1],'base64');delete z.image;
    z.strip=photo(id+'-strip',png,1024,128);
    r.rows.push(z);r.keys=await G(()=>window.__rowsTest.keys);save();
    assert.equal(z.step,step);assert.equal(z.mismatch,0,'different texture');assert.equal(z.unsorted,0,'unassigned ink');
    assert(!z.awake&&z.player.tablet&&z.black===0);
    if(view){
      z.picture=photo(id,await page.screenshot({type:'png',timeout:60000}),...z.view);
      const held=await G(()=>[window.__game.night().step,window.__game.screen().tabletWords,window.__rowsTest.paints]);
      assert.deepEqual(held,[step,z.words,z.paints],'drawing changed during capture');
    }
    console.log(id,step,z.faults.filter(f=>f.fixedAt<0).map(f=>f.code),z.cam,z.rows.map(l=>[l.minY,l.maxY,l.maxX,l.outside]),z.words.noPicture);
    save();return z;
  }
  async function lower(step){
    await key('Tab');await to(step);
    const z=await G(()=>{const n=window.__game.night(),s=window.__game.screen();
      return [n.step,n.player.tablet,s.tablet,s.tabletWords];});
    r.lowered.push(z);save();assert.deepEqual(z,[step,false,false,null]);
  }
  await to(2);await key('Tab');
  if(mode==='panel'){
    // The same switches, times and last picture as the longer route. Leave
    // intermediate drawings in the browser and take just one full-size view.
    await to(6);
    for(const [k,cam] of (place==='office'?[8,5,3]:[4,9,6]).entries()){
      await key('Digit'+cam);
      if(k===2)await snap('open3',37,true);
      else await to(13+k*12);
    }
  }else if(mode!=='card'){
    await snap('empty',6,false);
    for(const [k,cam] of (place==='office'?[8,5,3]:[4,9,6]).entries()){
      await key('Digit'+cam);await snap('open'+(k+1),13+k*12,k===2);
    }
    await key('Digit7');await snap('changed',41,mode==='mend');
    await lower(45);await key('Tab');await snap('back',49,false);
  }else await snap('card',37,true);
  if(repair){
    const three=await G(()=>window.__game.night().faults.map(f=>f.code));
    assert.equal(three.length,3);
    let t=49;
    for(const [i,id] of [[1,'middle'],[0,'first'],[2,'last']]){
      await lower(t+=4);
      const code=three[i],thing=await G(c=>window.__game.things().faults.find(z=>z.code===c),code);
      const job=map.jobs.find(j=>j.code===code);
      assert.equal(thing.fix,job.fix);
      const point=[...thing.node,thing.x,thing.z];assert(await put(point));await to(t+=2);
      const get=()=>G(c=>{const g=window.__game,n=g.night();
        return {step:n.step,t:n.t,here:[n.player.x,n.player.z],prompt:g.screen().prompt,fixing:n.player.fixing,
          target:n.faults.find(z=>z.code===c),remaining:n.faults.filter(z=>z.fixedAt<0).map(z=>z.code)};},code);
      const w={code,point,before:await get()};r.work.push(w);save();
      console.log('at',code,w.before.prompt,w.before.here);
      assert(w.before.prompt.includes(job.fix));assert.equal(w.before.target.fixedAt,-1);
      await keys.down('KeyE');await to(t+=2);w.during=await get();save();
      assert.equal(w.during.fixing,code);assert(w.during.target.worked>0);
      const spend=Math.ceil(w.before.target.secs/rules.dt);await to(t+=spend);
      await keys.up('KeyE');w.after=await get();save();assert(w.after.target.fixedAt>=0);
      assert(await put(stand));await key('Tab');await snap(id,t+=5,true);
    }
  }
  r.keys=await G(()=>window.__rowsTest.keys);
  assert(r.keys.every(k=>k[2]&&!k[3]));ok=true;
}finally{await close(ok);}
console.log('RECORDED ROWS',place,tier,mode,r.rows.length,r.work.map(w=>w.code));
