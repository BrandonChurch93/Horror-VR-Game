// R769. A plan of the actual walk, not a camera or a route in the game.
// North is to the right. One uniform scale for movement and the building.
// The route is read from the guard's post-collision body each step.
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {hash,map,hz,rules} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const blue='#7dd5eb',gold='#ffcb70',red='#ff8c79',green='#8be6b3',paper='#f0f3f1';
export const maps=[
  ['plan-arch','Sprint at the Lobby arch','Elapsed   ·   1:36.25',true],
  ['plan-three','Sprint 3 m before the turn','Elapsed   ·   2:07.25',true],
  ['plan-dash','Sprint at the Workshop turn','Elapsed   ·   2:14.00',false]
];
const test={
  arch:[30,30.65,5775,0,'Caught in the Great Hall'],
  three:[33,11.65,7635,1,'Caught after 1 s on Reset'],
  dash:[36,11.65,8040,5,'Alarm cleared']
};
const scale=27,X=z=>+(1180-z*scale).toFixed(4),Y=x=>+(98+(x-26)*scale).toFixed(4);
const point=([x,z])=>X(z)+','+Y(x);
const rect=([x0,z0,x1,z1],fill,stroke,sw=1)=>'<rect x="'+X(z1)+'" y="'+Y(x0)+'" width="'+(z1-z0)*scale+
  '" height="'+(x1-x0)*scale+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
function label(x,y,size,text,c=paper,align='middle',w=500){
  return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+w+'" text-anchor="'+align+
    '" fill="'+c+'" font-family="DejaVu Sans">'+text+'</text>';
}
const stroke=(s,c,w,extra='')=>'<path stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="none" d="'+s+'" '+extra+'/>';
const disk=(u,v,r,fill,outline=fill,width=0)=>'<circle cx="'+u+'" cy="'+v+'" r="'+r+'" fill="'+fill+'" stroke="'+outline+'" stroke-width="'+width+'"/>';
const wing=new Set(['workshop','corridor','hall','lobby']);
function drawing(){
  const floor='#213749',border='#527083',grey='#344d60';
  const parts=['<rect width="1280" height="640" fill="#0e1a26"/>',
    '<defs><clipPath id="sheet"><rect x="48" y="79" width="1184" height="464" rx="5"/></clipPath></defs>',
    '<g clip-path="url(#sheet)">'];
  for(const r of map.rooms)for(const box of r.rects)parts.push(rect(box,wing.has(r.id)?floor:'#132432',border,3));
  // Join the two rectangles of the Lobby, leaving the office and toilets walled.
  eq(map.rooms.find(r=>r.id==='lobby').rects,[[20,30,40,35],[26,35,34,40]]);
  parts.push(stroke('M'+X(35)+' '+(Y(26)+3)+'V'+(Y(34)-3),floor,4));
  for(const d of map.doors){
    if(!wing.has(d.a)||!wing.has(d.b))continue;
    eq(d.wall,'h');parts.push(stroke('M'+X(d.y)+' '+Y(d.x-d.w/2)+'V'+Y(d.x+d.w/2),floor,5));
  }
  for(const f of map.furn){
    if(!wing.has(f.room))continue;
    if(f.shape==='rect')parts.push(rect([f.x0,f.y0,f.x1,f.y1],grey,'#446075',1.5));
    else{
      eq(f.shape,'circle');parts.push(disk(X(f.cy),Y(f.cx),f.r*scale,grey,'#446075',2));
    }
  }
  parts.push('</g>');
  for(const [z,text] of [[35,'Lobby'],[21.5,'Great Hall'],[11.5,'Corridor'],[4.7,'Workshop']])
    parts.push(label(X(z),54,27,text,'#c4dae4','middle',700));
  parts.push(label(1157,54,22,'N',blue),stroke('M1178 46H1221M1209 35L1221 46L1209 57',blue,3));
  return parts;
}
// Compress collinear samples only. Retain the exact last point, including
// the brief return to a sneak to line up the finger in front of the panel.
function strokes(track){
  const groups=[];
  for(let j=1;j<track.length;j++){
    const [x,z,speed]=track[j],[a,b]=track[j-1];
    const d=Math.hypot(x-a,z-b);
    if(speed==='still'){assert(!d);continue;}
    assert(Math.abs(d-rules.player[speed]/hz)<.000002&&(!Math.abs(x-a)||!Math.abs(z-b)));
    const dir=[Math.sign(x-a),Math.sign(z-b)].join(',');
    if(groups.at(-1)?.speed!==speed)groups.push({speed,start:j,points:[[a,b]]});
    const g=groups.at(-1);
    if(dir===g.dir)g.points.pop();
    g.points.push([x,z]);g.dir=dir;
  }
  return groups;
}
export async function diagram(r,feet){
  const {hand,key,path,free,caught,fixed,done,sprint}=r;
  const [x,z,last,progress,outcome]=test[key];
  const t=maps.find(row=>row[0]==='plan-'+key),seconds=last/hz;
  eq(t[2],'Elapsed   ·   '+Math.floor(seconds/60)+':'+(seconds%60).toFixed(2).padStart(5,'0'));
  eq([caught??fixed,done,t[3],scale],[last,progress,!!caught,27]);
  eq([feet.length,hash(feet)],[r.steps-free+1,path]);
  const track=feet.slice(0,last-free+1),groups=strokes(track),start=track[0].slice(0,2);
  const finish=track.at(-1).slice(0,2),go=groups[1].points[0];
  eq(start,[map.hides[20].ex,map.hides[20].ey]);eq(go,[x,z]);
  eq(sprint,[groups[1].start+free,...go]);
  eq(groups.map(s=>s.speed),key==='arch'?['sneak','run']:['sneak','run','sneak']);
  if(key!=='arch')eq(finish,[40.2,1]);
  const parts=drawing(),paths=groups.map(g=>'M'+g.points.map(point).join('L'));
  for(const d of paths)parts.push(stroke(d,'#102333',17));
  for(const [i,d] of paths.entries()){
    const sneak=groups[i].speed==='sneak';
    parts.push(stroke(d,sneak?blue:gold,8,sneak?'stroke-dasharray="6 13"':''));
  }
  parts.push(disk(X(start[1]),Y(start[0]),10,blue,'#0d2030',4),
    disk(X(z),Y(x),13,'#112331',gold,6));
  const colour=caught?red:green;
  parts.push('<g transform="translate('+point(finish)+')">',disk(0,0,20,'#0c1925',colour,3),
    stroke(caught?'M-8 -8L8 8M-8 8L8 -8':'M-10 0L-3 7L10 -8',colour,5),'</g>');
  parts.push(stroke('M52 593H107',blue,7,'stroke-dasharray="5 12"'),label(125,602,25,'Sneak',blue,'start'),
    disk(272,593,10,'#112331',gold,4),label(298,602,25,'Start sprint',gold,'start'),
    stroke('M494 593H547',gold,7),label(566,602,25,'Sprint',gold,'start'),
    label(1225,603,29,outcome,colour,'end',700));
  const svg='<svg width="1280" height="640" xmlns="http://www.w3.org/2000/svg">'+parts.join('')+'</svg>';
  const pixels=await sharp(Buffer.from(svg),{density:144}).resize(1280,640).removeAlpha().raw().toBuffer();
  eq(pixels.length,1280*640*3);
  const notes={source:'route plan',key,hand,scale,path,free,start,groups,sprint,finish,last,caught,fixed,done,svg:hash(svg),map:hash(map)};
  console.log('Plan',key,JSON.stringify([start,sprint,finish,last,done,path]));
  return {pixels,notes};
}
