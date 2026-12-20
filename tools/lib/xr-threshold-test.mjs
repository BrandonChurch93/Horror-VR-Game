// R492: artificial controls are not evidence of play. --archives reads the
// old failure only; pass three paths after it to compare closed PNGs too.
// node tools/lib/xr-threshold-test.mjs [--archives [CHECKOUT SHOTS PRIOR]]
import assert from 'node:assert/strict';
import {older} from './xr-cover-read.mjs';
import {doors,tags,selected,turning,audit,positions,inspect} from './xr-threshold-read.mjs';

const [mode,root,shots,prior,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,errors=[];
eq(extra,[]);assert(!mode||mode==='--archives');eq(!!root,!!shots);eq(!!shots,!!prior);
const fail=(label,fn)=>{
  assert.throws(fn,e=>e.code==='ERR_ASSERTION',label);
  errors.push(label);
};
eq(doors.map(q=>[...q.ends,q.cam,q.feed]),[
  ['dock','corridor',3,'Armour hall'],['dock','storage',4,'Sculpture court'],['corridor','hall',5,'Antiquities']
]);
eq(tags.length,13);
const blank=Buffer.alloc(640*320*3),one=Buffer.from(blank);
one[(160*640+160)*3]=8;
one[(160*640+320+159)*3+1]=9;
one[2]=1;
for(const i of [0,1]){
  const t=turning(one,blank,i);
  eq(t.centre.map(a=>[a.count,a.changed,a.peak]),[[9856,1,8+i],[24344,1,8+i]]);
  eq([t.oldBlack,t.newBlack,t.opened,t.above8],[102400,102398+i,2-i,i]);
  const back=turning(blank,one,i);
  eq([back.oldBlack,back.newBlack,back.opened,back.above8],[102398+i,102400,0,0]);
  fail('empty tile '+i,()=>selected(blank,i));
}
fail('missing eye',()=>turning(one,blank));
fail('short input',()=>turning(one.subarray(1),blank,0));
fail('invalid index',()=>selected(one,2));
const tiles=(buf,i,n,w=9)=>{
  const x=(i?74:100)+Math.round((n-.5)*98/9-w/2);
  for(let j=0;j<w;j++)for(let y=168;y<=174;y++)buf[3*(640*y+320*i+x+j)+1]=200;
};
for(let n=1;n<=9;n++){
  const img=Buffer.from(blank);tiles(img,0,n);tiles(img,1,10-n);
  eq([selected(img,0).number,selected(img,1).number],[n,10-n]);
  tiles(img,0,n===9?1:n+1);
  fail('two lit tiles '+n,()=>selected(img,0));
}
const short=Buffer.from(blank);tiles(short,0,2,4);tiles(short,0,8,4);
fail('split signature',()=>selected(short,0));
const stub={doorways:{doors:['D1 (corridor to dock)','D6 (dock to storage)','D11 (hall to corridor)'],
  spots:doors.flatMap((d,i)=>[-.5,-.1,.1,.5].map((off,j)=>{
    const z=+(off>0)+ +(off===.5);
    return {door:d.code,cam:d.cam-1,off,put:true,tablet:true,leftOut:1,
      cell:[[12,19+z],[23+z,9],[60,25+z]][i],
      all:[{share:0,max:0},{share:0,max:8}],again:[{share:0,max:0},{share:0,max:1}]};
  }))}};
const spot=stub.doorways.spots[0];
for(const n of [0,1,50,51,52,102400]){
  spot.all[0]={share:n/102400,max:n?9:8};
  const p=positions(stub);
  eq([p.excess,p.allowance,p.excess<=p.allowance],[n,51,n<=51]);
}
// The noise in a repeat is local to the corresponding view, never a
// global allowance that another doorway could use.
spot.all[0]={share:52/102400,max:255};
stub.doorways.spots[1].again[0]={share:52/102400,max:9};
eq(positions(stub).excess,52);
spot.again[0]={share:1/102400,max:9};eq(positions(stub).excess,51);
let historical=null,images=null;
if(mode){
  const priorRun=older(),folder='out/work/302first';
  const q=audit(priorRun,folder);
  eq([q.doorways.positions,q.doorways.omitted,q.doorways.excess],[12,[48,69],0]);
  eq(priorRun.verdict,'FAIL');
  const mutations={
    'wrong part':r=>r.part.part=2,'wrong width':r=>r.window.width=800,
    'lost tag':r=>r.pictures.splice(-2,1),'duplicate tag':r=>r.pictures.push(r.pictures.at(-1)),
    'false movement':r=>r.pictures.find(p=>p.tag==='door-D1-past').step++,
    'reversed doorways':r=>r.doorways.doors.reverse(),
    'incomplete set':r=>r.doorways.spots.pop(),'swapped views':r=>r.doorways.spots.reverse(),
    'bad cell':r=>r.doorways.spots[0].cell[0]+=1,'bad camera':r=>r.doorways.spots[9].cam=7,
    'missing tablet':r=>r.doorways.spots[5].tablet=false,
    'failed placement':r=>r.doorways.spots[2].put=false,'false offset':r=>r.doorways.spots[5].off=-.2,
    'missing right eye':r=>r.doorways.spots[8].again.pop(),'zero omissions':r=>r.doorways.spots[11].leftOut=0,
    'out of range':r=>r.doorways.spots[1].all[0].max=256,
    'fractional pixel':r=>r.doorways.spots[1].all[0].share=.5/102400,
    'wrong cutoff':r=>r.doorways.spots[1].all[0].max=9,
    'bad snap':r=>r.comfort.snap=30,'bad smooth speed':r=>r.comfort.smooth=90,
    'wrong edge':r=>r.comfort.edge=0,'hidden setting':r=>r.tuning.labels.pop(),
    'double haptic':r=>r.buzz.a2.asked++,'missing delivery':r=>r.buzz.a1.given--,
    'false toggle':r=>r.buzz.r1.value=true,'held hand left':r=>r.buzz.a2.near=null,
    'lit step':r=>r.statue.on[0].x+=.01,'false distance':r=>r.statue.offLast.far+=.1,
    'moved in beam':r=>r.statue.turned[2].moved++,'head follows':r=>r.statue.last.head++,
    'post-stop creep':r=>r.statue.last.x+=.01,'wrong actor':r=>r.catch.by='listener',
    'dark face':r=>r.catch.faces[1].dark=1,'outside view':r=>r.catch.faces[0].off=13,
    'repeated pose':r=>r.catch.faces[1].steps=r.catch.faces[0].steps,
    'missing black':r=>r.checks.find(o=>o.check.startsWith('after the catch:')).measured='',
    'not the short night':r=>r.checks.find(o=>o.check.startsWith('a night to 6 AM:')).measured=''
  };
  for(const [label,change] of Object.entries(mutations)){
    const r=structuredClone(priorRun);change(r);
    fail(label,()=>audit(r,folder));
  }
  historical={commit:priorRun.commit,verdict:priorRun.verdict,mutations:Object.keys(mutations).length};
  if(root){
    const {summary:s,rgb}=await inspect(root,shots,prior);
    const t=s.frames['edge-on'].turn;
    eq(t.map(q=>[q.oldBlack,q.newBlack,q.opened,q.above8,q.centre[0].changed]),
      [[58483,0,58483,58418,0],[58474,0,58474,58449,0]]);
    eq(t.map(q=>[q.centre[1].changed,q.centre[1].peak]),[[0,0],[3463,99]]);
    const checks=[];
    for(const tag of tags.slice(0,6)){
      const a=s.frames[tag],b=rgb[tag];eq(a.tiles.length,2);
      checks.push(a.tiles.map(x=>x.number));
      for(let i=0;i<2;i++){
        const empty=Buffer.from(b);
        for(let j=165;j<178;j++)empty.fill(0,(640*j+320*i)*3,(640*j+320*(i+1))*3);
        fail('lost '+tag+' eye '+i,()=>selected(empty,i));
        eq(selected(empty,1-i),a.tiles[1-i]);
      }
    }
    images={cameras:checks,files:Object.keys(s.frames).length};
  }
}
eq(new Set(errors).size,errors.length);
console.log('Refused',errors.length,'bad inputs. No browser or live verdict.');
console.log(JSON.stringify({selections:18,errors,historical,images}));
