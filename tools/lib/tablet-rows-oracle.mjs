// R429. Neither words.jobs nor the old two-line sheet is the source of the list.
// Use only the night, the checked-in map, and an independent list of the agreed short names.
import a from 'node:assert/strict';

const names=Object.freeze({
  J1:'Breaker',J2:'Phone',J3:'Climate alarm',J4:'Burst pipe',J5:'Roller door',J6:'Motion sensor',
  J7:'Open case',J8:'Window',J9:'PA',J10:'Fire panel',J11:'Cameras',J12:'Tap'
});
export function oracle(map){
  const jobs=new Map(map.jobs.map(x=>[x.code,x])),rooms=new Map(map.rooms.map(x=>[x.id,x.name]));
  a.deepEqual([...jobs.keys()].sort(),Object.keys(names).sort());
  a.equal(jobs.size,map.jobs.length);a.equal(map.cams.length,9);a.equal(map.rooms.length,rooms.size);
  for(const j of jobs.values())a(j.what&&rooms.get(j.room));
  return ({faults,clock,cam})=>{
    a(Number.isInteger(cam)&&cam>=1&&cam<=map.cams.length);
    a.equal(new Set(faults.map(f=>f.code)).size,faults.length);
    for(const f of faults){
      a(jobs.has(f.code)&&Number.isFinite(f.fixedAt));
      a.equal(f.room,jobs.get(f.code).room,'fault room');
    }
    const codes=faults.filter(f=>f.fixedAt<0).map(f=>f.code);
    a(codes.length<=3,'not an ordinary night');
    const label=(code,short)=>[short?names[code]:jobs.get(code).what,' (',rooms.get(jobs.get(code).room),')'].join('');
    const sheet=codes.length?'Broken: '+codes.map(c=>label(c,false)).join('; '):
      faults.length?'Nothing broken right now.':'Nothing broken yet.';
    const camera=map.cams[cam-1].name,header=clock+'    Camera '+cam+' of '+map.cams.length+': '+camera;
    const noPicture=codes.includes('J11')?['No picture.','The camera server is down.']:
      codes.includes('J3')?['No picture.','The cameras see only haze.']:null;
    const rows=codes.map((code,i)=>({code,words:label(code,true),row:i+2}));
    const lines=[header,...(rows.length?rows.map(({words},i)=>(i?'        ':'Broken: ')+words):[sheet])];
    return {clock,camera:cam,cameras:map.cams.length,name:camera,sheet,lines,noPicture,jobs:rows};
  };
}

export function checkText(expected,actual,calls,old=false){
  const {jobs,...w}=expected;
  // Freeze the exact old behaviour too. "..." is *not* a successful layout.
  if(old)w.lines=[w.lines[0],w.sheet.length>84?w.sheet.slice(0,82)+'...':w.sheet];
  a.deepEqual(actual,old?w:expected,'night / printed words');
  a.equal(calls.length,w.lines.length,'extra or lost paint calls');
  calls.forEach(({a:args,font,color,baseline,align,dir,plain},i)=>{
    a.deepEqual(args,[w.lines[i],18,(old?64:32)*(i+.5)],'strip call');
    a.equal(color,'#bfe8c8');a.equal(baseline,'middle');a(['left','start'].includes(align));
    a(dir!=='rtl'&&plain);a(/^30px /.test(font)&&font.includes('monospace'));
  });
}
