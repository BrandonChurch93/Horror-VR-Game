// R429. Compiled game in an emulated headset, no desktop keyboard or fake
// repair progress. node tools/lib/tablet-hand-live.mjs BUILT_ROOT NEW_TAG pa|office|down|haze
import a from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';
import {store} from './tablet-hand-store.mjs';

const [root,tag,place,option]=process.argv.slice(2);
// "pa feed" is a separate control: same input through Camera 3, without
// swapping any texture. Record the camera's own update count at each draw.
const steady=option==='feed';
a(process.argv.length===5||(process.argv.length===6&&steady&&place==='pa'));
const {report:r,load,json,read,open,save,photo,close}=await fixture(root,tag,'xr');
const {installHand}=await load('tools/xrfixdo.mjs'),{BODY_HZ:hz}=await load('src/core/time.js');
const map=json('data/map.json'),rules=json('config/rules.json');
const sites={
  pa:[36,[31.8,35.85,0,0]],office:[1,[map.start.x,map.start.y,0,0]],
  down:[5,[30,11.5,-90,0]],haze:[8,[32.4,35.85,0,0]]
};
a(Object.hasOwn(sites,place));
const [seed,stand]=sites[place],head=json('config/measure.json').probe.eye;
const tune={wakes:rules.wakes.map(()=>1e6),first:2,tail:rules.night-8,jitter:0};
Object.assign(r,{test:steady?'unmodified feeds':'carried list',seed,place,stand,hz,head,tune,size:[1600,800],tier:'quest',
  iwer:json('node_modules/iwer/package.json').version,rows:[],inputs:[],work:[]});

function install(){
  const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});
  h.installRuntime({forceInstall:true});window.__headset=h;
  const q=window.__handRows={scenes:[]},t=window.__THREE_DEVTOOLS__=new EventTarget();
  t.addEventListener('observe',e=>{if(e.detail?.isScene)q.scenes.push(e.detail);});
  const get=XRFrame.prototype.getViewerPose;
  XRFrame.prototype.getViewerPose=function(space){
    const v=get.call(this,space);
    if(v)q.views=v.views.map(e=>({eye:e.eye,at:[...e.transform.matrix],proj:[...e.projectionMatrix]}));
    return v;
  };
}
function stereo({browser}){
  return {browser:{newPage:async opts=>{
    const p=await browser.newPage(opts);
    await p.addInitScript({content:read('node_modules/iwer/build/iwer.min.js').toString()+'\n;('+install.toString()+')();'});
    return p;
  }}};
}

async function exercise({place,stand,hz,head,tune,seed,test}){
  const X=window.__gameXR,H=window.__headset,G=window.__game,Q=window.__handRows,F=window.__fx;
  if(test!=='unmodified feeds'&&test!=='carried list')throw Error('R429: missing comparison mode');
  const ordinary=test==='unmodified feeds';
  const L=H.controllers.left,R=H.controllers.right;
  const need=(v,msg)=>{if(!v)throw Error('R429: '+msg);};
  const clone=o=>JSON.parse(JSON.stringify(o)),now=()=>X.state().game.steps;
  const shot=window.__saveHandRows,rad=180/Math.PI;
  const inputs=[],work=[];
  const low=()=>L.position.set(-.24,head-.42,-.24);
  const front=()=>L.position.set(0,head-X.numbers.tablet.up,-X.numbers.tablet.near);
  X.hold(true,15);
  const {wakes,...jobs}=tune;
  X.rules.wakes=wakes;Object.assign(X.rules.jobs,jobs);
  H.position.set(0,head,0);H.quaternion.set(0,0,0,1);
  low();R.position.set(.24,head-.42,-.24);
  for(const c of [L,R])c.quaternion.set(0,0,0,1);
  const t=await X.after(Math.ceil(hz*X.numbers.words.startAfter)+15);
  need(t.presenting&&t.phase==='title','title');
  X.hold(true,1);
  R.setButtonValueImmediate('trigger',1);await X.after(1);
  R.setButtonValueImmediate('trigger',0);await X.after(1);
  need(G.night().seed===seed&&G.night().phase==='night','wrong night '+G.night().seed);
  need(await F.stand(...stand),'stand');
  const one=(l,k)=>{need(l.length===1,k+' count '+l.length);return l[0];};
  const holder=one(Q.scenes.map(s=>s.getObjectByName('xr tablet holder')).filter(Boolean),'holder');
  const tablet=holder.getObjectByName('tablet'),rig=holder.parent;
  need(tablet&&tablet.parent===holder,'not carried');
  const strip=one(tablet.children.filter(m=>m.material.map?.image?.width===1024&&m.material.map.image.height===128),'strip');
  const card=one(tablet.children.filter(m=>m!==strip&&m.material.map?.isCanvasTexture&&m.name!=='camera tiles'),'missing-picture card');
  const feed=one(tablet.children.filter(m=>m.material.map?.isRenderTargetTexture),'feed');
  let draws=null;
  // Observe the two actual draw calls. The camera used to draw the tablet
  // is not the camera whose feed is shown on it.
  function track(m,name){
    const tex=m.material.map,src=tex.image,ctx=src.getContext('2d');
    const d={name,tex,src,ctx,m,paints:0,calls:[]};
    const fill=ctx.fillText,rect=ctx.fillRect,old=m.onBeforeRender;
    ctx.fillRect=function(...a){
      const result=rect.apply(this,a);
      d.clear=[a,this.fillStyle,this.getTransform().isIdentity];d.paints++;d.calls=[];return result;
    };
    ctx.fillText=function(...a){
      const result=fill.apply(this,a);
      d.calls.push({a,font:this.font,color:this.fillStyle,baseline:this.textBaseline,align:this.textAlign,
        dir:this.direction,plain:this.getTransform().isIdentity,advance:this.measureText('M').width,
        width:this.measureText(a[0]).width});return result;
    };
    m.onBeforeRender=function(renderer,scene,camera){
      old.apply(this,arguments);
      if(!draws)return;
      const inv=rig.matrixWorld.clone().invert(),p=m.geometry.parameters;
      draws[name].push({v:camera.viewport?.toArray(),at:inv.clone().multiply(camera.matrixWorld).toArray(),
        proj:camera.projectionMatrix.toArray(),world:inv.multiply(m.matrixWorld).toArray(),
        size:[p.width,p.height],original:m.material.map===tex});
    };
    // A dark unlettered copy for a second draw of the SAME moment. Never
    // edit or erase the original. The third draw restores the original.
    const pad=document.createElement('canvas');pad.width=src.width;pad.height=src.height;
    const c=pad.getContext('2d');c.fillStyle='#020403';c.fillRect(0,0,pad.width,pad.height);
    const tmp=d.blank=new tex.constructor(pad,tex.mapping,tex.wrapS,tex.wrapT,
      tex.magFilter,tex.minFilter,tex.format,tex.type,tex.anisotropy);
    tmp.colorSpace=tex.colorSpace;
    need(tex.source!==tmp.source&&tmp.flipY===tex.flipY&&tex.generateMipmaps===tmp.generateMipmaps,'copy');
    return d;
  }
  const bar=track(strip,'bar'),notice=track(card,'card');
  const exposures=[];
  function count(s){
    if(ordinary)exposures.push({step:s.game.steps,frame:s.counts.pictures,camera:s.game.cam+1,...G.screen().feed});
  }
  const sample=d=>({size:[d.src.width,d.src.height],calls:d.calls,clear:d.clear,paints:d.paints,url:d.src.toDataURL()});
  const state=s=>{
    const n=G.night(),g=G.screen();
    return clone({step:s.game.steps,rule:n.step,t:n.t,clock:n.clock,seed:n.seed,phase:s.phase,
      player:n.player,cam:n.player.cam+1,awake:n.creatures.some(c=>c.awake),faults:n.faults,
      grip:s.hands.left,inRig:s.hands.inRig.left,head:s.head,rig:s.rig,onHand:s.hands.tabletOnHand,
      shown:s.hands.tabletShown,inward:s.hands.tabletDrawnIn,at:s.hands.tabletAt,eyes:s.tablet.eyes,
      // The lowered tablet has no row, not a row with zero selections.
      face:g.tabletFace,words:g.tabletWords,tiles:g.tabletTiles===null?null:g.tabletTiles.filter(t=>t.shown).map(t=>t.number),
      feed:feed.visible,card:card.visible,black:g.black,veil:s.veil,lines:s.words.promptLines,
      buttons:[0,1,4,5].map(k=>L.inputSource.gamepad.buttons[k].pressed),views:Q.views});
  };
  async function advance(n){
    need(Number.isInteger(n)&&n>=0&&n<=hz,'advance '+n);
    const first=now();X.hold(true,n||1);const s=await X.after(n);
    need(s.game.steps===first+n&&s.phase==='night','clock at '+first);
    count(s);
    return s;
  }
  async function until(to){
    need(to>=now(),'target passed');
    while(now()<to)await advance(Math.min(hz,to-now()));
  }
  async function key(k){
    for(const v of [1,0]){
      L.setButtonValueImmediate(k,v);
      const s=await advance(1),g=G.night();
      inputs.push([s.game.steps,k,v,...[4,5].map(j=>L.inputSource.gamepad.buttons[j].pressed),
        g.player.tablet,g.player.cam+1]);
    }
  }
  async function image(){
    draws={bar:[],card:[]};
    const pic=X.picture('image/png'),[s,p]=await Promise.all([X.after(0),pic]);
    need(p.state.counts.pictures===s.counts.pictures&&s.views===2&&s.presenting&&s.phase==='night','wrong picture');
    count(p.state);
    const result={row:state(p.state),url:p.url,draws};draws=null;return result;
  }
  async function save(id,paired=true){
    const {row,url,draws:live}=await image(),frames={live:url},observed={live};
    const same=JSON.stringify(row),textures={};
    if(paired){
      need(row.shown&&row.onHand&&row.words&&strip.visible&&bar.paints,'missing list: '+id);
      const seen=card.visible?[bar,notice]:[bar];
      for(const d of seen)textures[d.name]=sample(d);
      if(ordinary){
        for(const k of ['second','third']){
          const b=await image();frames[k]=b.url;observed[k]=b.draws;
          need(JSON.stringify(b.row)===same,'changed on ordinary draw '+id);
          need(JSON.stringify(b.draws)===JSON.stringify(live),'different mesh on ordinary draw '+id);
        }
      }else{
        for(const d of seen)d.m.material.map=d.blank;
        try{
          const b=await image();frames.blank=b.url;observed.blank=b.draws;
          need(JSON.stringify(b.row)===same,'changed on omitted draw '+id);
        }finally{for(const d of seen)d.m.material.map=d.tex;}
        const c=await image();frames.again=c.url;observed.again=c.draws;
        need(JSON.stringify(c.row)===same,'changed on restored draw '+id);
      }
      for(const d of seen)need(JSON.stringify(textures[d.name])===JSON.stringify(sample(d)),'texture changed');
    }
    await shot({id,row,frames,observed,textures,inputs,work,...(ordinary?{exposures:exposures.splice(0)}:{})});
    need(now()===row.step,'clock ran during save');
  }
  // Same early faults as on the keyboard. X toggles the tablet. Every
  // camera change requires a real Y edge; no direct camera selection.
  front();await key('x-button');
  if(place==='pa'){
    await until(75);await save('empty');
    await key('y-button');await until(195);await save('one');
    await key('y-button');await until(375);await save('two');
    if(ordinary)return;
    for(let k=0;k<3;k++)await key('y-button');
  }
  await until(555);await save('three');
  low();await advance(2);await save('low');
  if(place!=='pa')return;
  front();await key('y-button');await advance(2);await save('changed');
  await key('x-button');await advance(32);
  const n=G.night(),j=G.things().faults.find(z=>z.code==='J5');
  need(n.faults[1]?.code==='J5'&&!n.player.tablet&&!G.screen().tabletWords&&!tablet.visible,'wrong middle job or tablet up');
  // Stage the body at the mapped stand and use only a fingertip for J5.
  // No synthetic repair credit. Record the actual press at each rule tick.
  const pose=[...j.node,rad*Math.atan2(j.node[0]-j.x,j.node[1]-j.z),0];
  low();X.hold(true,1);need(await F.stand(...pose),'J5 stand');
  F.light(...F.lit('J5',X.state()).face);await advance(24);
  function trace(id,s=X.state()){
    const night=G.night(),p=F.piece('J5',s),t=p.parts[0];
    work.push(clone({id,pose,step:s.game.steps,t:night.t,player:night.player,faults:night.faults,
      focus:s.game.focus?.o?.code,pressed:p.pressed,real:p.real,face:t.face,tip:s.fix.hand?.tip,side:t.side,
      depth:t.depth,push:t.push,use:!!s.intent?.use,lines:s.words.promptLines,
      keys:[0,1,4,5].map(k=>L.inputSource.gamepad.buttons[k].pressed)}));
  }
  trace('before');X.hold(true,1);await F.touch('J5');trace('first');
  const tick=hz*X.rules.dt,deadline=now()+hz*(F.fault('J5').secs+2);
  let mid=false;
  while(F.fault('J5').fixedAt<0&&now()<deadline){
    const p=F.piece('J5');
    F.put('tip',...F.inFrom(p,p.parts[0],.01));
    const s=await advance(tick);trace('step',s);
    if(!mid&&F.fault('J5').worked>=F.fault('J5').secs/2){
      await save('button',false);mid=true;
    }
  }
  if(!mid||F.fault('J5').fixedAt<0){await save('miss',false);throw Error('J5 not completed');}
  X.hold(true,1);await F.release('J5','button');trace('released');
  front();need(await F.stand(...stand),'return');
  await advance(24);await key('x-button');await advance(42);await save('mended');
  await key('y-button');await advance(2);await save('next');
}

const decode=url=>{a(url.startsWith('data:image/png;base64,'));return Buffer.from(url.split(',')[1],'base64');};
let complete=false;
try{
  const page=await open({tier:r.tier,xrlight:'right'},{width:r.size[0],height:r.size[1]},stereo);
  await installHand(page,head);
  let stop;
  const broken=new Promise((_,reject)=>{stop=reject;});
  const crash=()=>stop(Error('XR page crashed'));
  const issue=m=>{if(m.type()==='error')stop(Error(m.text()));};
  page.once('pageerror',stop);page.once('crash',crash);page.on('console',issue);
  await page.exposeFunction('__saveHandRows',async({id,row,frames,observed,textures,inputs,work,exposures})=>{
    a.equal(Array.isArray(exposures),steady,'wrong capture mode');
    if(steady)a.deepEqual(Object.keys(frames),['live','second','third']);
    r.inputs=inputs;r.work=work;
    for(const [k,d] of Object.entries(textures)){
      d.file=photo(id+'-'+k,decode(d.url),...d.size);delete d.url;
    }
    const pics=Object.fromEntries(Object.entries(frames).map(([k,url])=>[k,decode(url)]));
    const picture=await store(tag,id,pics,...r.size);
    r.rows.push({id,...row,picture,observed,textures,...(exposures?{exposures}:{})});save();
    console.log(id,row.step,row.cam,row.words?.lines,row.words?.noPicture,'eye draws',observed.live.bar.length,'press observations',work.length);
  });
  try{
    await page.click('#enter-vr');
    await page.waitForFunction(()=>window.__gameXR.state().presenting,null,{timeout:120000});
    await Promise.race([page.evaluate(exercise,{place,stand,hz,head,tune,seed,test:r.test}),broken]);
    if(steady)a.deepEqual(r.rows.map(z=>z.id),['empty','one','two']);
    complete=true;
  }finally{
    page.off('pageerror',stop);page.off('crash',crash);page.off('console',issue);
  }
}finally{await close(complete);}
console.log('RECORDED',place,r.rows.length,'stereo observations, not a readability pass');
