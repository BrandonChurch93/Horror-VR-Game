// QA 5: exports of the actual first draws, after checking the whole comparison.
// node tools/lib/replay-stills.mjs GAME NATIVE_RUN STATUS_DIR [--verify]
// No montage, change of scale, relighting, sharpening, labels or retouching.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {context,verifyFilm,unpack} from './film-repeat.mjs';

const [game,run,dir,flag]=process.argv.slice(2),eq=assert.deepEqual;
eq(dirname(resolve(dir)),resolve('out/work'));assert(!flag||flag==='--verify');
const ctx=context(game,'native'),check=await verifyFilm(ctx,run);
const {project,status,film}=JSON.parse(ctx.site.read('config/showcase.json'));
const {w,h,samples,hashes}=check,quality=status.jpgQuality;
eq([w,h,samples,film.fps,quality],[1280,720,16,60,88]);
const shots=[
  ['court-sweep',45,'Flashlight on a plaster cast in the Sculpture court'],
  ['court-sweep',240,'Approaching the Statue stand-in under the skylight'],
  ['court-wide',45,'Sculpture court from above at 0.75 seconds'],
  ['court-wide',240,'Sculpture court from above at 4 seconds']
];
eq(shots.map(([t,n])=>t+'-'+n).sort(),Object.keys(hashes).sort());
assert(w>=status.pictureWidth[0]&&w<=status.pictureWidth[1]&&h<=status.pictureMaxHeight);
assert(shots.length>=status.attachments[0]&&shots.length<=status.attachments[1]);
const put=(name,b)=>writeFileSync(join(dir,name),b,{flag:'wx'});
if(!flag)mkdirSync(dir);
const pictures=[];
for(const [i,[take,frame,what]] of shots.entries()){
  const n=702+i,id=take+'-'+frame,photo=readFileSync(join(run,id+'.webp'));
  const name=[project.name,n,what,w+'x'+h+'.jpg'].join(' - ');
  const rgba=sha(await unpack(photo,w,h));eq(rgba,hashes[id]);
  const jpg=await sharp(photo).removeAlpha().jpeg({quality}).toBuffer();
  if(!flag)put(name,jpg);
  const saved=readFileSync(join(dir,name));
  assert(saved.equals(jpg),name);
  const {format,width,height,channels}=await sharp(saved).metadata();
  eq([format,width,height,channels],['jpeg',w,h,3]);
  const rgb=sha(await sharp(saved,{failOn:'warning'}).raw().toBuffer());
  pictures.push({n,name,id,time:frame/film.fps,rgba,lossless:sha(photo),rgb,sha:sha(saved),bytes:saved.length});
  console.log(id,frame/film.fps,sha(saved),saved.length,name);
}
eq(new Set(pictures.map(p=>p.rgb)).size,shots.length);
const report={game:ctx.pin.game,manifest:ctx.pin.manifest,run:check.run,proof:digest(check),quality,pictures};
const bytes=Buffer.from(JSON.stringify(report,null,1)+'\n');
if(!flag)put('record.json',bytes);
assert(readFileSync(join(dir,'record.json')).equals(bytes));
eq(readdirSync(dir).sort(),['record.json',...pictures.map(q=>q.name)].sort());
ctx.site.clean();
console.log('STILLS PASS',sha(bytes));
