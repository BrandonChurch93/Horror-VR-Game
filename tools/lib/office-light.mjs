// R596. Compare identical short walks and matched office poses on the same
// renderer. A flat Quest probe estimates a stereo budget, not headset speed.
// node tools/lib/office-light.mjs GAME TREE quest|desktop NEW_DIR
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {launch,openGame} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {compile,original,newFolder} from './office-crockery.mjs';
import {sha,hash} from './listener-walk.mjs';
import {card} from './locker-gap-live.mjs';
import {space} from './van-xr-live.mjs';

const [game,tree,tier,out,...more]=process.argv.slice(2),eq=assert.deepEqual;
eq(more,[]);assert(['quest','desktop'].includes(tier));newFolder(out);
const {files,site,summary}=await compile(game,tree),previous=game===original;
const {budget}=JSON.parse(read('config/showcase.json')).tiers[tier];
const {eyes}=budget,old=previous?'shatter':'mugs';
const width=1280,height=720,view={width:480,height:270};
// The Quest comparison includes the full warm-up and a 60-position lap.
// On desktop compare the three matched shelf views and their post-process
// path separately; this deliberately makes no warm-up performance claim.
const quest=tier==='quest';
const query={mode:'probe',tier,warm:quest?1:0,frames:quest?60:5,seed:1,sound:0};
const points=[];
function point(id,pos,aim,lamp,fov,raised=false,on=true){
  const [x,y,z]=aim.map((a,i)=>a-pos[i]);
  points.push({id,raised,v:{pos,yaw:Math.atan2(-x,-z),pitch:Math.atan2(y,Math.hypot(x,z)),
    fov,t:0,torch:{pos:lamp,aim,on}}});
}
const shelf=[25.1,1.05,39.5],lamp=[24.10,1.74,38.38],raised=[24.35,1.55,38.70];
point('shelf',[24.52,1.34,38.86],shelf,lamp,34);
point('top',[25.01,1.79,39.46],shelf,[24.66,2.6,39.13],27);
point('unlit',[24.52,1.34,38.86],shelf,lamp,34,false,false);
// The table blocks a view through the base. Move a copy up in the test
// scene only. These are fixture views, not the player's hand or a throw.
point('under',[24.51,.81,38.65],raised,[24.05,.34,38.22],30,true);
point('handle',[24.95,1.57,38.23],raised,[25.15,2.14,37.64],37,true);
point('back',[23.70,1.68,39.16],raised,[23.18,2.01,39.51],37,true);
if(!quest)points.length=3;
const save=(name,bytes)=>{space(bytes.length);write(join(out,name),bytes,{flag:'wx'});return sha(bytes);};
const srv=await serve(files,'/'),browser=await launch(),failed=[],blocked=[],shots=[];
const bag={summary,width,height,view,query,points,shots,version:browser.version(),failed,blocked};
const inventory=page=>page.evaluate(()=>{
  const r=window.__officeRenderers[0],s=window.__play.built();
  return {built:s,programs:r.info.programs.map(p=>[p.name,p.cacheKey]).sort()};
});
try{
  eq(browser.version(),'159.0.8154.6');
  const ctx={newPage:async opts=>{
    const page=await browser.newPage({...opts,serviceWorkers:'block'});
    await page.addInitScript(()=>{
      const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),list=window.__officeRenderers=[];
      hub.addEventListener('observe',({detail:r})=>{if(r.isWebGLRenderer&&!list.includes(r))list.push(r);});
    });
    page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
    await page.route('**/*',r=>{
      const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
      if(!why)return r.continue();
      blocked.push([q.url(),why]);return r.abort();
    });
    await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
    return page;
  }};
  const {page,info,errors}=await openGame(ctx,srv.url,query,view);
  eq([info.commit,info.tier,info.mode,info.gl.card],[game.slice(0,7),tier,'probe',card]);
  console.log('Loaded',JSON.stringify(summary));
  await page.waitForFunction(()=>window.__play.probe()?.done,null,{timeout:300000});
  const start=await page.evaluate(()=>{
    const c=window.__play.copies;
    return {renderers:window.__officeRenderers.length,probe:window.__play.probe(),
      n31:c.at('N31'),pieces:c.at('N31/broken'),kinds:c.kinds()};
  });
  const {probe}=start;
  console.log('WALK',JSON.stringify(start.n31),probe.drew,probe.programs,probe.budget);
  eq([start.renderers,probe.done,probe.loaded?.ran,probe.budget.overCalls,probe.budget.overTriangles],
    [1,true,quest?true:undefined,false,false]);
  eq([start.n31.kind,start.n31.at,start.pieces.kind],[old,[25.1,.9,39.5],'shatter_broken']);
  if(tier==='quest')assert(probe.budget.calls<195);
  bag.start=start;bag.warm=await inventory(page);
  console.log('Warm keys',hash(bag.warm.programs),bag.warm.built);
  await page.setViewportSize({width,height});
  await page.waitForFunction(w=>document.getElementById('view').width===w,width);
  for(const pt of points){
    const result=await page.evaluate(({pt,eyes,old})=>{
      const p=window.__play,c=p.copies,r=window.__officeRenderers[0],gl=r.getContext();
      c.all(true);c.show('N31/broken',false);c.home('N31');
      if(pt.raised)c.pose('N31',24.35,1.40,38.70,17);
      const mesh=c.group.children.filter(m=>m.userData.prop===old);
      if(mesh.length!==1)throw Error('one ceramic mesh');
      const m=mesh[0],slot=m.count-1;
      const at=(v,n)=>Array.from(v.array.slice(n*v.itemSize,(n+1)*v.itemSize));
      const read=shown=>{
        c.show('N31',shown);p.probeDraw(pt.v,17);
        const stats=p.probeDraw(pt.v,17),{calls,triangles,shadowCalls,shadowTriangles}=stats;
        if(gl.isContextLost()||gl.getError())throw Error('lost graphics');
        const url=r.domElement.toDataURL('image/png');
        return {shown,stats,frameCalls:eyes*(calls-shadowCalls)+shadowCalls,
          frameTriangles:eyes*(triangles-shadowTriangles)+shadowTriangles,programs:p.built().programs,
          copy:c.at('N31'),count:m.count,cast:m.castShadow,receive:m.receiveShadow,
          matrix:at(m.instanceMatrix,slot),air:['Xp','Xn','Yp','Yn','Zp','Zn'].map(f=>at(m.geometry.getAttribute('copyAir'+f),slot)),url};
      };
      return [read(true),read(false),read(true)];
    },{pt,eyes,old});
    const images=[];
    for(const row of result){
      const {url}=row;delete row.url;
      assert(url.startsWith('data:image/png;base64,'));
      const raw=await sharp(Buffer.from(url.slice(22),'base64')).removeAlpha().raw().toBuffer();
      eq(raw.length,width*height*3);row.rgb=sha(raw);images.push(raw);
      eq([row.cast,row.receive,row.shown,row.copy.kind,row.count],[true,true,row.copy.shown,old,previous?9:1]);
      if(row.shown)row.copy.at.forEach((v,i)=>eq(Math.fround(v),row.matrix[12+i]));
      assert(row.frameCalls<(tier==='quest'?195:budget.calls)&&row.frameTriangles<=budget.triangles);
    }
    const [on,off,again]=result;
    eq(on.rgb,again.rgb,pt.id+' restore');
    eq(on.matrix,again.matrix);eq(on.air,again.air);
    let pixels=0,strong=0,minX=width,minY=height,maxX=-1,maxY=-1;
    for(let i=0;i<images[0].length;i+=3){
      const d=[0,1,2].reduce((s,k)=>s+Math.abs(images[0][i+k]-images[1][i+k]),0);
      if(!d)continue;
      pixels++;if(d<12)continue;strong++;
      const x=i/3%width,y=Math.floor(i/3/width);
      minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);
    }
    const rec={id:pt.id,result,pixels,strong,box:[minX,minY,maxX,maxY]};
    if(tier==='quest'||pt.id==='shelf'){
      const b=await sharp(images[0],{raw:{width,height,channels:3}}).webp({lossless:true,effort:4}).toBuffer();
      eq(sha(await sharp(b).removeAlpha().raw().toBuffer()),on.rgb);
      rec.webp=save(pt.id+'.webp',b);
    }
    shots.push(rec);
    console.log(pt.id,pixels,strong,rec.box,on.stats,on.frameCalls,on.frameTriangles,on.programs,on.rgb);
  }
  bag.after=await inventory(page);
  await page.close();
  eq([failed,errors,blocked],[[],[],[]]);
  bag.requests=srv.requests;bag.errors=errors;
  for(const a of srv.requests)eq([a.status,a.method,a.hash],[200,'GET',files.get(a.key).hash]);
  for(const key of ['index.html',site.asset,...(previous?[]:['props/mugs.glb'])])
    eq(srv.requests.filter(r=>r.key===key).length,1);
  site.clean();
  console.log('Final keys',hash(bag.after.programs),bag.after.built);
  console.log('Light record',save('report.json.gz',gzipSync(JSON.stringify(bag)+'\n',{level:9})));
}finally{await browser.close();await srv.close();}
process.exit(0);
