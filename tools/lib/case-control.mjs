// node tools/lib/case-control.mjs OLD OUT. Exit 2 is the original failure.
// The original QA 7 view. No changes to the game, night, or player poses.
import {strict as q} from 'node:assert';
import fs from 'node:fs';
import {launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {misty} from './comfort-release.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {museum,size} from './shelter-route.mjs';
import {run,visits} from './fault-route.mjs';
import {sha,digest} from './locker-night.mjs';
import sharp from 'sharp';
import {sampleCase,cast} from './case-rays.mjs';
import {dirname,resolve} from 'node:path';
const [game,out,...extra]=process.argv.slice(2),eq=q.deepEqual;
q(!extra.length&&game&&out&&!fs.existsSync(out));
for(const path of [game,out])eq(dirname(resolve(path)),resolve('out/work'));
const m=await museum(game,misty);
m.xr=(await m.pkg.site.load('src/xr/numbers.js')).XR;
const {commands,row}=run(m,visits.find(v=>v.code==='J7'));
// The earlier QA 7 record, including the alarm and repair steps.
eq(digest(row),'20b83dfa981a05d402c36a3b2373b87cf5846c56933dd7684d9b55fb394c9552');
eq(row.trace,'e775e9e3f6e3d2afd278936802c145b27268a7e64adcccb4351213327daee331');
console.log('Route',row.seed,row.shots,row.trace,digest(commands));
const browser=await launch(),srv=await serve(m.pkg.files,'/'),errors=[],seen=[];
try{
 const ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
 await ctx.route('**/*',a=>{const r=a.request(),why=admit(r.url(),srv.origin,'/',r.method());
   if(why){errors.push(why);return a.abort();}return a.continue();});
 await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
 const p=await ctx.newPage();await p.addInitScript(observePage);
 p.on('pageerror',e=>errors.push(String(e)));p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
 const req=p.waitForResponse(srv.url+misty.asset);
 await p.goto(srv.url+'?mode=live&tier=quest&seed=97&sound=0');
 eq(sha(await(await req).body()),misty.js);
 await p.waitForFunction(()=>!!window.__game);await p.evaluate(()=>window.__game.ready);
 eq(await p.evaluate(title),[true,'statue',true,0]);
 await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
 await p.evaluate('window.__sampleCase=('+sampleCase+');void 0');
 await p.evaluate(({commands,hz})=>{
   const d=window.__court,g=window.__game;let i=0;
   g.onSounds((a,b,s)=>d.session=s);
   if(!g.source({words:'keys',read(b,s){
     if(s!==d.session||b.steps!==i||!commands[i])throw Error('step '+i);
     return commands[i++];
   }}))throw Error('source');
   d.take=k=>{
     function to(j){d.loops[0](d.now=1000+(j+.5)*1000/hz);
       if(g.clock().steps!==j||j!==i)throw Error('clock');}
     const advance=end=>{while(end-i>58)to(i+58);to(end);};
     if(k-i>120){g.setFormat({width:320,height:180});advance(k-30);g.setFormat({width:640,height:360});}
     advance(k);
     const n=g.night(),b=d.session.body.state;
     const camera=d.scene.children.find(c=>c.isCamera&&c.getObjectByName('tablet'));
     return {k,t:n.t,piece:window.__sampleCase(k===commands.length),projection:camera.projectionMatrix.toArray(),job:n.faults,room:n.player.room,eye:camera.matrixWorld.toArray(),
       pose:[b.x,b.z,b.yaw,b.pitch,b.eye],torch:b.torch,tablet:b.tablet};
   };
 },{commands:commands.slice(0,row.shots.ready),hz:m.hz});
 for(const name of ['red','dim','ready']){
   const state=await p.evaluate(k=>window.__court.take(k),row.shots[name]);
   const bytes=await p.screenshot({type:'png'}),rgb=await sharp(bytes).removeAlpha().raw().toBuffer();
   eq([state.room,state.torch,state.tablet,rgb.length],['antiq',true,false,640*360*3]);
   const hash=sha(bytes);let changed=0;
   if(seen.length){eq(state.eye,seen[0].state.eye);eq(state.pose,seen[0].state.pose);
     for(let i=0;i<rgb.length;i+=3)if(rgb.readUIntBE(i,3)!==seen[0].rgb.readUIntBE(i,3))changed++;}
   seen.push({name,state,hash,bytes,rgb,changed});
   console.log(name,state.t,state.piece.colour,hash,changed,'of',rgb.length/3);
 }
 eq(errors,[]);eq(seen.map(r=>[r.state.t,r.state.piece.colour]),[[42.5,'#ff2a1a'],[42.75,'#400000'],[43,'#ff2a1a']]);
 await ctx.close();
}finally{await browser.close();await srv.close();}
m.pkg.site.clean();eq(errors,[]);
for(const {state} of seen){
 state.rays=cast({...size,world:state.eye,projection:state.projection},state.piece,seen.at(-1).state.piece.wood).report;
 eq([state.rays.sampled,state.rays.clear],[561,0]);
 eq(state.piece.grips.find(q=>q.body==='case_door@J7').value,-50);
 console.log(state.t,state.pose,state.rays);
}
const drive=fs.statfsSync('.');
q(drive.bavail*drive.bsize>2101248*1024+seen.reduce((s,r)=>s+r.bytes.length,1048576));
fs.mkdirSync(out);
for(const r of seen)fs.writeFileSync(out+'/'+r.name+'.png',r.bytes,{flag:'wx'});
fs.writeFileSync(out+'/visit.json',JSON.stringify({release:misty,row,inputs:digest(commands),
 requests:srv.requests,records:seen.map(({bytes,rgb,...a})=>a)}),{flag:'wx'});
eq(seen.map(s=>s.changed),[0,0,0]);
console.log('R453: open case hides the warning on f645196.');
process.exitCode=2;
