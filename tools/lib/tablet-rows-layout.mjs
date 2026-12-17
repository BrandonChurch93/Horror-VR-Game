// R429 component coverage. No frame or gameplay claim. Use the unmodified
// browser module in two separate checkouts; do not alter the original regression.
// node tools/lib/tablet-rows-layout.mjs OLD_ROOT NEW_ROOT UNIQUE_TAG
import a from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {launch} from './harness.mjs';
import {oracle,checkText} from './tablet-rows-oracle.mjs';

const [oldRoot,newRoot,tag]=process.argv.slice(2);
a.equal(process.argv.length,5);a(/^[a-z0-9-]+$/i.test(tag));
const output=path.resolve('out/work/rows-layout-'+tag+'.json');
a(!fs.existsSync(output));fs.mkdirSync(path.dirname(output),{recursive:true});
const hash=b=>createHash('sha256').update(b).digest('hex');
function input(folder){
  const root=fs.realpathSync(folder),git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
  const files=['src/game/tablet.js','data/map.json','data/nav.json','config/rules.json','package-lock.json'];
  const bytes=Object.fromEntries([...files,'node_modules/three/build/three.module.js','node_modules/three/build/three.core.js']
    .map(f=>[f,fs.readFileSync(path.join(root,f))]));
  for(const f of files)a.equal(git('rev-parse','HEAD:'+f),git('hash-object',f),f);
  return {bytes,rev:git('rev-parse','HEAD'),tree:git('rev-parse','HEAD^{tree}'),
    sources:Object.fromEntries(Object.entries(bytes).map(([f,b])=>[f,hash(b)]))};
}
const before=input(oldRoot),after=input(newRoot);
for(const key in before.sources){
  if(key==='src/game/tablet.js')a.notEqual(before.sources[key],after.sources[key]);
  else a.equal(before.sources[key],after.sources[key],key);
}
const map=JSON.parse(after.bytes['data/map.json']),nav=JSON.parse(after.bytes['data/nav.json']);
const rules=JSON.parse(after.bytes['config/rules.json']),expected=oracle(map);
a.equal(rules.jobs.count,3);
const mapping=list=>list.map(j=>[j.code,j.room,j.wing,j.what]).sort();
a.deepEqual(mapping(nav.jobs),mapping(map.jobs));
const cases=[];
const state=(codes,cam,fixed=[])=>{
  const faults=codes.map(code=>({code,room:map.jobs.find(j=>j.code===code).room,fixedAt:fixed.includes(code)?1:-1}));
  cases.push({faults,cam,clock:'12:00 AM'});
};
for(let i=1;i<=map.cams.length;i++)state([],i);
// Include every permutation with disjoint wings, not just the orders that
// particular seeds can select. No assumption about paths or likelihood.
function extend(order){
  for(const job of map.jobs){
    if(order.some(j=>j.wing===job.wing))continue;
    const next=[...order,job];
    state(next.map(j=>j.code),1+cases.length%map.cams.length);
    if(next.length<rules.jobs.count)extend(next);
  }
}
extend([]);
const count=cases.length;
for(const fixed of [[],['J11'],['J11','J3'],['J11','J3','J8']])state(['J3','J11','J8'],9,fixed);
const first=cases.slice(0,count);
const chunks=[0,1,2,3].map(n=>first.filter(c=>c.faults.length===n));
a.deepEqual(chunks.map(x=>x.length),[9,12,102,552]);
for(const n of [1,2,3])for(let i=0;i<n;i++)a.equal(new Set(chunks[n].map(c=>c.faults[i].code)).size,map.jobs.length);

async function run({bytes,rev,tree,sources},old){
  const origin='https://rows.invalid/';
  const modules={'tablet.js':bytes['src/game/tablet.js'],'three.module.js':bytes['node_modules/three/build/three.module.js'],
    'three.core.js':bytes['node_modules/three/build/three.core.js']};
  const page=await browser.newPage(),seen=[],errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  try{
    await page.route('**/*',route=>{
      const url=route.request().url(),p=url.slice(origin.length);
      if(url===origin)return route.fulfill({contentType:'text/html',body:
        '<!doctype html><meta charset="utf-8"><script type="importmap">{"imports":{"three":"./three.module.js"}}</script>'});
      if(!url.startsWith(origin)||!Object.hasOwn(modules,p)){errors.push(url);return route.abort();}
      seen.push(p);return route.fulfill({contentType:'text/javascript',body:modules[p]});
    });
    await page.goto(origin);
    const result=await page.evaluate(async({cases,map,rules})=>{
      const {buildTablet}=await import('./tablet.js');
      const t=buildTablet({map,rules,renderer:{},camera:{add(){}}}),face=t.face(),s=face.strip;
      const bars=t.group.children.filter(m=>m.material.map?.isCanvasTexture&&m.position.y===s.at[1]&&
        m.position.x===s.at[0]&&m.geometry.parameters.width===s.size[0]&&m.geometry.parameters.height===s.size[1]);
      if(bars.length!==1)throw Error('wrong bar');
      const c=bars[0].material.map.image,g=c.getContext('2d'),draw=g.fillText,rect=g.fillRect;
      let calls=[],paints=0;
      g.fillRect=function(...args){
        if(args.join()!=='0,0,1024,128')throw Error('unrecognized clear');
        calls=[];paints++;return rect.apply(this,args);
      };
      g.fillText=function(...args){
        const v=draw.apply(this,args),[text,x,y]=args,m=this.measureText(text);
        calls.push({a:args,font:this.font,color:this.fillStyle,align:this.textAlign,baseline:this.textBaseline,
          dir:this.direction,plain:this.getTransform().isIdentity,left:x-m.actualBoundingBoxLeft,right:x+m.actualBoundingBoxRight,
          top:y-m.actualBoundingBoxAscent,bottom:y+m.actualBoundingBoxDescent});
        return v;
      };
      const body={jobs:map.jobs},roomName=j=>map.rooms.find(r=>r.id===j.room).name;
      const all=cases.map(({faults,cam,clock})=>{
        const pending=faults.filter(f=>f.fixedAt<0).map(f=>f.code),before=paints;
        const night={jobs:faults,F:{nocam:pending.includes('J11'),haze:pending.includes('J3')}};
        const req={on:true,cam:cam-1,session:{body,night,clock,roomName}};
        t.step(req);const words=t.words(),current=calls;
        if(!t.group.visible||!words||paints!==before+1)throw Error('stale image');
        t.step(req);
        if(calls!==current||paints!==before+1||JSON.stringify(words)!==JSON.stringify(t.words()))throw Error('repeat step');
        return {words,calls:current};
      });
      t.step({on:false});if(t.words()!==null)throw Error('words remain');
      return {face,size:[c.width,c.height],paints,all};
    },{cases,map,rules});
    a.deepEqual(seen.sort(),Object.keys(modules).sort());a.deepEqual(errors,[]);
    a.deepEqual(result.size,[1024,128]);a.equal(result.all.length,cases.length);a.equal(result.paints,cases.length);
    const groups=chunks.map((v,n)=>({pending:n,layouts:0,cut:0,beyond:0,lost:0}));
    let far=0,gap=Infinity,front=null;
    result.all.forEach(({words,calls},i)=>{
      const c=cases[i],goal=expected(c);checkText(goal,words,calls,old);
      const overflow=x=>x.left<0||x.right>result.size[0]||x.top<0||x.bottom>result.size[1];
      a(!overflow(calls[0]));
      const beyond=calls.slice(1).some(overflow),cut=old&&words.lines[1]!==goal.sheet;
      if(!old)a(!beyond);
      if(i<count){
        const group=groups[c.faults.length];
        group.layouts++;group.cut+=Number(cut);group.beyond+=Number(beyond);group.lost+=Number(beyond||cut);
      }
      for(let j=1;j<calls.length;j++){
        const l=calls[j];a(l.right>l.left&&l.bottom>l.top);
        gap=Math.min(gap,l.top-calls[j-1].bottom);
        if(l.right>far){far=l.right;front=l.a[0];}
      }
    });
    a(gap>0);
    const cards=result.all.slice(count).map(r=>r.words.noPicture?.[1]??null);
    a.deepEqual(cards,['The camera server is down.','The cameras see only haze.',null,null]);
    return {rev,tree,sources,groups,far,front,gap,cards,face:result.face,size:result.size,paints:result.paints,
      traceHash:hash(JSON.stringify(result))};
  }finally{await page.close();}
}
const browser=await launch();
try{
  const left=await run(before,true),right=await run(after,false);
  a.deepEqual(left.face,right.face);a.deepEqual(left.size,right.size);
  a(left.groups[1].beyond>0&&left.groups[3].lost===552);
  a(right.groups.every(s=>!s.lost));a.deepEqual(right.groups.map(s=>s.layouts),[9,12,102,552]);
  const record={scope:'Module measurements, not frames or nights. Each distinct-wing order once, rotating cameras.',
    engine:browser.version(),inputHash:hash(JSON.stringify(cases)),left,right};
  fs.writeFileSync(output,JSON.stringify(record,null,2)+'\n',{flag:'wx'});
  for(const r of [left,right])console.log(r.rev,JSON.stringify(r.groups),'right edge',r.far,r.front,'gap',r.gap);
  console.log('ROW LAYOUT VERIFIED',hash(fs.readFileSync(output)));
}finally{await browser.close();}
