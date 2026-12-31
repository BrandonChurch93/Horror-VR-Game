// East diorama. A keeper can get in behind the glass at the right.
// Keep all the rocks, paws and brush tails on the solid part of the deck.
import * as T from 'three';
import { clearIsland, form } from './pressed-metal.js';
import { sweep } from './hall-cases.js';
import { lining, oval, paint } from './hall-diorama.js';

const sides = [-1,1], dark = 0x202127, black = 0x100f13, white = 0xe3d6bb;
const clamp = x => Math.min(1,Math.max(0,x));
const pack = [
  // Mount, centre X/Z in millimetres, bearing, scale, guard hairs, undercoat,
  // head hinge, pitch and turn relative to the shoulders.
  ['howling',33556,13830,7,1.04,0x343744,0x9b9384,495,1060,1.02,.03],
  ['stalking',35215,14115,18,.95,0x463c37,0xb09272,673,550,-.32,.18],
  ['watching',36860,13795,153,1.03,0x212931,0x808488,531,899,-.11,-1.06],
];

// Broken planes of colour follow the section of the pelt. A black
// saddle rides above lighter flanks and a pale bib under the chin.
function fur(rows, n, coat, guard, edge, light) {
  const base=new T.Color(coat), top=new T.Color(guard), under=new T.Color(white);
  return paint(sweep(rows,n),(i,x,y) => {
    const v=Math.cos(i*2*Math.PI/n)+.07*Math.sin(i*37);
    const saddle=clamp((v-edge)/.55), throat=clamp((-v-.29)/.62);
    return base.clone().lerp(top,saddle).lerp(under,light*throat)
      .multiplyScalar(.92+.09*Math.sin(x*.3+y*.14));
  });
}

function face(head, pose, guard, coat) {
  const howl=pose==='howling', stalk=pose==='stalking';
  const skull=sweep([[-147,0,51,64],[-105,0,112,110],[-54,0,132,137],[5,4,124,129],
    [46,6,111,108],[73,3,98,92],[92,-2,86,78],[114,-15,65,65],[146,-23,54,55],
    [187,-28,47,51],[233,-30,44,45],[260,-28,32,38]],20);
  // The dark bridge forks over each eye. The glass eyes sit at the
  // narrow end of the mask, not back on the widest part of the head.
  head(paint(skull,(_,x,y,z) => {
    const h=y+.26*Math.max(0,x-34), side=Math.abs(z);
    const stripe=clamp((h+19-.62*side)/30), bib=clamp((-h+side*.13+8)/48);
    const orbit=clamp(1-Math.hypot((x-80)/57,(y-18)/42,(side-78)/55));
    return new T.Color(coat).lerp(new T.Color(guard),stripe)
      .lerp(new T.Color(white),bib).lerp(new T.Color(black),orbit);
  }),0xffffff,'head');
  head(sweep([[216,-13,16,39],[248,-15,28,46],[269,-16,26,39],[279,-15,14,27]],12),dark,'nose');
  const open=howl ? -.36 : stalk ? -.075 : -.018;
  const jaw=(g,c,name) => head(g.translate(-67,66,0).rotateZ(open).translate(67,-66,0),c,name);
  jaw(sweep([[15,-76,29,65],[81,-85,32,71],[142,-90,23,54],
    [210,-89,18,42],[246,-84,12,33],[254,-81,5,17]],12),white,'lower jaw');
  jaw(sweep([[58,-63,18,70],[128,-69,12,56],[205,-74,8,48],[252,-72,6,31]],10),0x291d20,'lip');
  if (howl) {
    head(sweep([[56,-63,39,56],[94,-73,36,60],[137,-84,27,42],[165,-88,9,23]],10),0x41252a,'mouth');
    jaw(sweep([[90,-67,18,44],[134,-62,15,42],[205,-64,9,26],[222,-67,3,14]],8),0x975456,'tongue');
  }
  for (const s of sides) {
    const ear=stalk ? -84 : howl ? -58 : -24;
    head(sweep([[-47,58,39,46,75*s],[-54,111,36,53,85*s],
      [ear-7,171,22,35,103*s],[ear,224,4,5,116*s]],9),guard,'ear');
    head(sweep([[-16,93,7,27,85*s],[-18,117,9,34,90*s],
      [ear+14,168,6,20,102*s],[ear+5,201,2,3,110*s]],7),0x9c7769,'inner ear');
    head(sweep([[110,22,4,8,62*s],[81,43,15,21,77*s],
      [52,55,20,24,93*s],[10,63,9,11,110*s]],8),guard,'brow');
    // Dropping the inner corner keeps the eyes a slit in silhouette.
    const lens=(x,y,z,w,h,d,tint,piece) => head(oval(0,0,0,d,h,w,-.13)
      .rotateY(-s*.68).translate(x,y,s*z),tint,piece);
    lens(82,18,83,31,15,11,black,'eye socket');
    lens(90,18,89,12,9,6,0xb27b38,'eye');
    lens(95,18,92,5,7,4,black,'pupil');
    lens(98,22,94,2,2,2,0xeddbb5,'catchlight');
    head(oval(263,-11,39*s,12,7,6,.24),black,'nostril');
    head(sweep([[68,-44,6,6,76*s],[102,-58,8,8,58*s],
      [161,-68,5,9,45*s],[221,-70,4,7,38*s],[254,-57,3,4,34*s]],6),0x271e20,'mouth line');
    if (howl) head(sweep([[214,-60,10,9,32*s],[218,-78,8,6,34*s],[211,-101,1,2,35*s]],6),white,'canine');
    // The cheek ruff sweeps back under the ear. Separate tufts break
    // the outline from the side as well as from the front.
    for (let j=0;j<3;j++) {
      const y=38-47*j;
      head(sweep([[30,y,25,17,91*s],[-26,y-8,42,34,110*s],
        [-91,y-25,33,25,126*s],[-152+22*j,y-61-14*j,3,3,(162-13*j)*s]],7),
      [coat,0xc8baa3,white][j],'cheek ruff');
    }
  }
}

function legs(put, pose, scale, coat, guard) {
  const stalk=pose==='stalking';
  for (const s of sides) for (const front of [true,false]) {
    const side=s*(front ? 106 : 103);
    const step=s*(front ? 1 : -1)*(stalk ? 151 : 69);
    const foot=(front ? 318 : -367)+step, lift=stalk && front && s<0 ? 75 : 0;
    const limb=front ?
      [[238,stalk ? 659 : 739,72,69],[263,stalk ? 556 : 617,106,78],
        [236+step*.19,stalk ? 410 : 475,85,62],[221+step*.37,354,55,45],
        [236+step*.67,247,37,33],[foot-26,122+lift,29,27]] :
      [[-300,705,99,65],[-299,589,148,88],[-251,475,121,76],
        [-202+step*.35,389,86,60],[-278+step*.59,310,56,40],
        [-390+step*.79,216,47,35],[foot-38,131,29,26]];
    limb.push([foot-21,81+lift,34,31],[foot+4,38+lift,39,37]);
    const near=s===(pose==='watching' ? -1 : 1);
    put(paint(sweep(limb.map(([x,y,a,b])=>[x,y,a,b,side]),10),(_,x,y) =>
      new T.Color(0xd5c4a8).lerp(new T.Color(coat),clamp((y-87)/348))
        .lerp(new T.Color(guard),clamp((y-528)/234)*.63)
        .multiplyScalar(near ? .91 : .54)),0xffffff,'leg');
    const paw=near ? 0xc8b69e : 0x958878;
    put(oval(foot+11,36+lift,side,62,41,49,-.12),paw,'paw');
    for (const toe of [-1,0,1])
      put(oval(foot+61-10*Math.abs(toe),22+lift,side+toe*26,35,26,21,-.16),paw,'toe');
    if (!lift) put(oval(foot+19,-2/scale,side,114,7,74),0x495563,'foot shadow');
  }
}

// Three snow shelves, all falling away to the same narrow lip just
// inside the glass. The paws and the drift use the same heights.
function shelf(x) {
  return 960+169*clamp((34540-x)/430)+128*clamp((x-35800)/390);
}

function mount(add,[pose,x,z,angle,size,guard,coat,hx,hy,pitch,turn]) {
  const stalk=pose==='stalking', howl=pose==='howling';
  const put=(g,c,piece) => add(g.scale(size,size,size).rotateY(-angle*Math.PI/180)
    .translate(x,shelf(x)+3,z),c,pose+' '+piece);
  const head=(g,c,piece) => put(g.rotateZ(pitch).rotateY(-turn).translate(hx,hy,0),c,piece);
  const body=[[-473,629,65,68],[-421,635,139,126],[-319,641,173,156],
    [-192,639,158,132],[-78,621,164,134],[33,608,185,152],[167,619,213,180],
    [270,636,216,181],[346,641,187,152],[411,656,139,124],[455,674,64,73]];
  if (stalk) for (const ring of body) ring[1]-=clamp((ring[0]+286)/597)*97;
  put(fur(body,16,coat,guard,-.21,.61),0xffffff,'body');
  const neck=howl ?
    [[213,655,178,163],[317,741,198,181],[385,852,177,162],[443,984,142,136],[hx,hy,112,106]] :
    stalk ? [[218,592,153,145],[339,607,180,168],[472,604,164,152],[565,579,140,134],[hx,hy,106,103]] :
    [[184,646,164,151],[270,717,191,187],[360,792,185,176],[455,874,148,142],[hx,hy,109,118]];
  put(fur(neck,16,coat,guard,-.09,.96),0xffffff,'scruff');
  for (const s of sides) {
    for (let j=0;j<4;j++) {
      const u=stalk ? 434 : 353, v=(stalk ? 691 : howl ? 882 : 841)-64*j;
      put(sweep([[u,v,30,23,98*s],[u-61,v-14,54,29,143*s],
        [u-132,v-46,35,22,165*s],[u-191-11*(j%2),v-96,2,3,166*s]],7),
      [guard,coat,coat,0xbeb09d][j],'mantle');
    }
  }
  const brush=stalk ?
    [[-345,708,79,69],[-502,691,82,73],[-664,654,95,81],[-815,590,78,70],[-974,564,23,28],[-1025,570,4,5]] :
    [[-372,683,67,64],[-483,628,80,72],[-568,511,97,83],[-627,357,105,91],
      [-698,245,84,73],[-784,196,44,39],[-827,182,5,4]];
  // Start the tail at its tip so its dark side faces up like the barrel.
  put(fur(brush.reverse(),12,coat,guard,-.24,.32),0xffffff,'brush');
  legs(put,pose,size,coat,guard);
  face(head,pose,guard,coat);
}

// Painted moon and knife-edge peaks on the backboard. Light falls on
// the left side of each peak; the nearer ridges fade into blue spruce.
function mountains(add) {
  const left=32644, right=40496;
  const sky = new T.PlaneGeometry(right-left,1858,24,8).translate((right+left)/2,1835,13196);
  add(paint(sky,(_,x,y) => {
    const glow=clamp(1-Math.hypot(x-34585,y-2250)/1110);
    return new T.Color(0xd5bb9d).lerp(new T.Color(0x29455d),clamp((y-1740)/960))
      .lerp(new T.Color(0xffdc9f),glow*.35);
  }),0xffffff,'winter sky');
  add(new T.CircleGeometry(153,36).translate(34585,2260,13200),0xffecbc,'moon');
  const pos=[],rgb=[],idx=[];
  function stroke(c,z,...points) {
    const start=pos.length/3, colour=new T.Color(c);
    for (const [x,y] of points) {pos.push(x,y,z);rgb.push(colour.r,colour.g,colour.b);}
    for (let j=2;j<points.length;j++) idx.push(start,start+j-1,start+j);
  }
  const peaks=[[left,2012],[32965,1846],[33234,1975],[33837,1640],[34395,1874],
    [34720,1730],[35081,2097],[35128,2051],[35413,2310],[35650,2047],[35739,2077],
    [36190,1718],[36555,1958],[36952,1875],[37504,2304],[37595,2255],[37789,2445],
    [38276,2051],[38381,2101],[38952,1640],[39630,2172],[39815,2035],[40083,2236],[right,1953]];
  for (let i=1;i<peaks.length;i++) {
    const [x,y]=peaks[i-1],[u,v]=peaks[i];
    stroke(v>y ? 0x879ca8 : 0x617993,13206,[x,910],[u,910],[u,v],[x,y]);
    if (v>y && v>2040) {
      const h=(v-y)*.58, w=(u-x)*.58, b=u-w;
      stroke(0xdbe1d8,13211,[u,v],[b,v-h],[b+w*.4,v-h*.8]);
      stroke(0xdbe1d8,13211,[u,v],[b+w*.4,v-h*.8],[u-w*.25,v-h*1.35]);
      stroke(0x9eafbb,13211,[u,v],[u-w*.25,v-h*1.35],[u,v-h*.65]);
      stroke(0xaebcc1,13212,[u,v],[u,v-h*.45],[u+w*.48,v-h*.71]);
    }
  }
  for (let layer=0;layer<2;layer++) {
    const z=13218+layer*32, n=84, colour=layer ? 0x263c4b : 0x435d73;
    const ridge=x=>1487-254*layer+129*Math.sin(x*.0028+layer)+47*Math.sin(x*.0081)
      +233*clamp((x-37400)/1840);
    for (let i=0;i<n;i++) {
      const x=left+(right-left)*i/n, u=left+(right-left)*(i+1)/n;
      stroke(colour,z,[x,908],[u,908],[u,ridge(u)],[x,ridge(x)]);
    }
    for (let i=1;i<n;i++) {
      const x=left+(right-left)*i/n+23*Math.sin(19*i+layer), base=ridge(x)-64;
      const h=125+(1+Math.cos(154*i+layer))*(x>37700 ? 221 : 111);
      for (let j=0;j<4;j++) {
        const w=Math.min(59,h*(.16-j*.027)), y=base+j*.19*h;
        stroke(layer ? 0x1b303d : 0x3d576a,z+j+2,[x-w,y],[x+w,y+3],[x-4,y+h*.44]);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setIndex(idx);g.computeVertexNormals();add(g,0xffffff,'snow peaks and spruce');
}

function ridge(add) {
  const snow=new T.PlaneGeometry(5420,1530,54,18).rotateX(-Math.PI/2).translate(35360,0,13973);
  const p=snow.attributes.position;
  paint(snow,(i,x,y,z) => {
    const lip=clamp((z-14439)/267), end=clamp((x-37506)/540), edge=Math.max(lip,end);
    const rock=edge>.48+.15*Math.cos(x*.012);
    const ripple=(6*Math.sin(x*.013+z*.006)+11*Math.sin(i*33))*clamp(Math.abs(z-13900)/596);
    p.setY(i,T.MathUtils.lerp(shelf(x)+ripple,905,edge));
    const shade=pack.reduce((k,[,u,v])=>Math.min(k,Math.hypot((x-u)/855,(z-v)/404)),1);
    return new T.Color(rock ? 0x54616b : 0xc1d4d9).multiplyScalar((.29+.68*shade)*(.94+.09*Math.cos(i*3)));
  });
  snow.computeVertexNormals();
  add(snow,0xffffff,'snow shelf');
  for (const [x,z,w,h,d] of [[32820,13510,134,288,152],[33215,14429,296,179,231],
    [33403,14508,176,134,146],[34220,14400,242,198,194],[34475,14147,170,142,160],
    [36189,13483,254,296,168],[36560,14530,217,112,159],[36955,14430,240,155,225],
    [37350,13677,288,318,318],[37666,13823,255,208,247],[37532,14236,190,172,234]]) {
    const outcrop=new T.SphereGeometry(1,7,4,0,Math.PI*2,0,Math.PI/2)
      .scale(w,h,d).rotateY(.33).translate(x,902,z);
    add(paint(outcrop,(i,u,y)=>new T.Color((y-902)/h>.66+.18*Math.cos(i) ? 0xcfdee0 : 0x535b5f)
      .multiplyScalar(.86+.19*Math.cos(u))),0xffffff,'slate');
  }
}

export function wolfCase(furniture,plaster,material) {
  const f=furniture.find(q=>q.room==='hall' && q.id==='diorama_e');
  if (!f) return null;
  const inside={x0:f.x0+.04,x1:f.x1-.04,y0:f.y0+.04,y1:f.y1-.04,h:f.h-.03};
  if (!clearIsland(plaster,inside,.852,476)) return null;
  return form('Great Hall · wolf diorama',material,[0,0,0],parts => {
    lining(parts,32640,40500);
    mountains(parts.add);
    ridge(parts.add);
    for (const pose of pack) mount(parts.add,pose);
  });
}
