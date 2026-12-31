// Standing harnesses in the oak niches. Local +Z faces out, Y=0 is
// the top of the wooden foot, and the front edge is at Z=270 mm.
import * as T from 'three';
import { clearIsland, form } from './pressed-metal.js';

const sides = [-1, 1];
const shadow = 0x10171e, mail = 0x394454, steel = 0x859cae, bright = 0xc1d1d9;
const bronze = 0x936034, brass = 0xe8ae61, gilt = 0xffdb8c, leather = 0x552a21;
const liveries = [0x94232c, 0x23555b, 0x77322a];

// The run out of the sentry box looks at the backs of the north rank.
// Turn clipped oak panels around the centre of the original 700 mm
// cabinet, not the harness (80 mm nearer the front). Reuse its instances.
function panelling({add,bar}, type) {
  const wood = [0x764231,0x633928,0x804c36][type], lip = 0xa96a3d;
  function panel(yaw,y,h) {
    function corners(inset,depth) {
      const w = 283-inset, r = h-inset, c = 54-inset*.56;
      return [[-w+c,-r],[w-c,-r],[w,-r+c],[w,r-c],[w-c,r],[-w+c,r],[-w,r-c],[-w,-r+c]]
        .map(([x,v])=>[x,y+v,350+depth]);
    }
    const put = (pos,ix,tint,name) => {
      const g = new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));
      g.setIndex(ix);
      g.computeVertexNormals();
      add(g.rotateY(yaw).translate(0,0,-80),tint,name);
    };
    let outer = corners(0,2);
    for (const [inset,depth,tint] of [[17,11,lip],[25,11,bronze],[45,4,leather]]) {
      const inner = corners(inset,depth), ix = [];
      for (let a=0; a<8; a++) {
        const b = (a+1)%8;
        ix.push(a,b,a+8,a+8,b,b+8);
      }
      put([...outer,...inner],ix,tint,'panel bevel');
      outer = inner;
    }
    const ix = [];
    for (let i=1; i<7; i++) ix.push(0,i,i+1);
    put(outer,ix,wood,'oak panel');
  }
  // Leave the +X side free for the brass sun and Great Hall sign on
  // the first west cabinet. The front already has a frame and velvet.
  for (const yaw of [Math.PI,-Math.PI/2]) {
    panel(yaw,245,206);
    panel(yaw,1153,629);
  }
  for (const s of sides) {
    bar('rear stile',bronze,s*320,925,-433,38,1868,10);
    bar('rear bead',brass,s*320,925,-440,9,1868,6);
    bar('side stile',bronze,-353,925,-80+s*320,10,1868,38);
    bar('side bead',brass,-360,925,-80+s*320,6,1868,9);
  }
  for (const y of [-34,488,1880]) {
    bar('rear rail',bronze,0,y,-434,700,29,11);
    bar('rear inlay',brass,0,y+8,-441,698,7,6);
  }
  bar('side inlay',brass,-355,496,-80,12,7,599);
  // Echo the diamond on the sword-case apron, not a pickup light.
  bar('rear lozenge',lip,0,1153,-437,156,156,8,0,Math.PI/4);
  bar('rear enamel',liveries[type],0,1153,-442,123,123,5,0,Math.PI/4);
}

function harness(parts, type) {
  const { add, bar, pin } = parts;
  panelling(parts,type);
  const paint = liveries[type], enamel = [0x4b647a, 0x384856, 0x786350][type];
  // Sweep elliptical sections from hem to crown. A separate peak and
  // drop at the front put a crease in the breast and a lip on the visor.
  function plate(id, tint, rows, n = 8) {
    const pos = [], ix = [];
    for (const [i, [y, w, d, x=0, z=0, peak=0, drop=0]] of rows.entries()) {
      for (let j=0; j<n; j++) {
        const a = 2*Math.PI*j/n, k = i*n+j, next = i*n+(j+1)%n;
        pos.push(x + w*Math.sin(a), y - (j ? 0 : drop), z + d*Math.cos(a) + (j ? 0 : peak));
        if (i) ix.push(k-n,next-n,k, k,next-n,next);
      }
    }
    // Duplicate the two rim rings so lighting on the caps does not
    // round off the silhouette of the adjoining steel.
    const bottom = rows.length*n, top = bottom+n;
    pos.push(...pos.slice(0,3*n), ...pos.slice(-3*n));
    for (let j=1; j<n-1; j++) ix.push(bottom,bottom+j+1,bottom+j, top,top+j,top+j+1);
    const g = new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setIndex(ix);
    g.computeVertexNormals();
    add(g,tint,id);
  }
  // The original oak silhouette stays solid from floor to cornice.
  // Return the brass bands around the corners visible on the run.
  bar('velvet', paint, 0, 929, -384, 614, 1850, 8);
  for (const s of sides) {
    bar('reveal', bronze, s*326, 930, 271, 26, 1862, 6);
    bar('bead', brass, s*320, 930, 275, 6, 1852, 5);
    for (const y of [-34, 1880]) {
      bar('return', bronze, s*350, y, -80, 6, 27, 696);
      bar('edge', brass, s*350, y+8, -80, 8, 5, 694);
      bar('corner', brass, s*327, y < 0 ? 19 : 1830, 272, 37, 103, 11);
    }
    bar('arch', bronze, s*226, 1765, 236, 245, 28, 25, 0, -s*.79);
    bar('arch bead', brass, s*226, 1765, 249, 241, 6, 5, 0, -s*.79);
  }
  for (const y of [-34,1880]) bar('rail', bronze, 0, y, 272, 695, 29, 7);
  bar('cartouche', brass, 0, -48, 277, 181, 58, 5);
  bar('cartouche field', shadow, 0, -48, 280, 170, 47, 3);
  for (let j=0; j<=type; j++) bar('numeral', gilt, (j-type/2)*17, -48, 283, 6, 31, 4);

  for (const s of sides) {
    const x = s*104, step = s*(type-1)*29;
    plate('sabatons',steel,[[0,65,134,x,44+step],[46,65,129,x,43+step],[99,48,66,x,step]]);
    plate('greaves',enamel,[[66,53,68,x,step,7],[166,46,56,x,step,7],
      [343,62,79,x,step-12,9],[478,59,64,x,step,9]]);
    pin('shin rib',bright,[x,108,step+63],[x,465,step+78],6,5);
    plate('cuisses',steel,[[497,54,64,x,step],[727,78,92,s*91],[904,83,89,s*90]]);
    plate('poleyn',bright,[[428,43,50,x,step+18,10],[503,77,83,x,step+13,23],
      [550,66,72,x,step+6,14],[578,56,53,x,step+4]]);
    plate('knee strap',bronze,[[557,69,78,x,step+4],[575,67,76,x,step+4]]);
    // The hanging plates overlap each other, clear of the legs.
    for (let j=0; j<3; j++) {
      const y = 752+j*64, z = 92+j*6;
      plate('tasset',j===1 ? steel : enamel,[[y,80,44,x,z,4,20],[y+70,75,39,x,z+3,6,16]]);
    }
  }
  plate('fauld',mail,[[890,187,139],[985,170,126],[1090,142,105]],12);
  plate('belt',leather,[[979,176,134],[1034,160,125]],12);
  plate('waist roll',brass,[[1025,164,126],[1042,163,126]],12);
  plate('cuirass',steel,[[1041,150,112,0,0,18],[1162,166,132,0,0,32],
    [1321,205,147,0,0,18],[1416,189,111,0,0,8],[1451,116,90]],12);
  pin('keel',bright,[0,1050,132],[0,1160,166],6,5);
  pin('keel',bright,[0,1160,166],[0,1324,168],6,5);
  for (const s of sides) {
    pin('flute',enamel,[s*33,1077,122],[s*98,1319,130],6,5);
    pin('flute',bright,[s*42,1090,120],[s*125,1325,111],5,5);
    pin('collar braid',brass,[0,1348,155],[s*139,1410,79],9,6);
    const arm = s*221;
    plate('upper arm',mail,[[1042,47,53,arm,16],[1301,59,65,arm],[1390,56,67,s*192]]);
    for (let j=0; j<2; j++) {
      const y = 1233+j*71, x = s*(222-j*8);
      plate('pauldron',j ? steel : enamel,[[y,80,91,x],[y+62,72,88,x],[y+88,64,69,x]]);
      plate('rolled edge',brass,[[y,82,94,x],[y+12,82,94,x]]);
    }
    plate('shoulder',bright,[[1380,97,115,s*199],[1439,82,100,s*197],[1480,35,50,s*182]]);
    pin('rosette',bronze,[s*189,1386,80],[s*189,1386,118],47,10);
    pin('boss',gilt,[s*189,1386,116],[s*189,1386,129],24,8);
    const y = 952 + s*(type===1 ? -40 : 40);
    plate('elbow',enamel,[[1007,42,52,arm,50],[1072,71,78,arm,26],[1138,51,57,arm,19]]);
    pin('vambrace',steel,[arm,1064,50],[s*56,y,169],53,8);
    pin('cuff',bronze,[s*88,y+17,150],[s*63,y,175],60,8);
    plate('gauntlet',bright,[[y-41,43,36,s*23,197],[y+5,63,50,s*23,193],[y+42,46,38,s*23,191]]);
    for (const dy of [-19,0,19]) bar('knuckle',enamel,s*21,y+dy,240,62,5,5);
  }
  // The point rests on the oak, not on the floor of the aisle.
  plate('blade',bright,[[0,1,1,0,195],[117,18,7,0,195],[849,32,12,0,195]],4);
  pin('grip',leather,[0,843,195],[0,1064,195],20,8);
  for (const s of sides) {
    bar('guard',brass,s*73,849,195,154,22,33,0,-s*.16);
    pin('finial',gilt,[s*146,834,180],[s*146,834,210],17,6);
  }
  pin('pommel',brass,[0,1062,171],[0,1062,223],36,10);
  pin('stone',paint,[0,1062,220],[0,1062,232],20,8);

  plate('gorget',enamel,[[1405,155,124,0,0,13,43],[1474,128,111],[1510,95,90]],12);
  plate('neck rim',brass,[[1486,121,107],[1502,119,105]],12);
  plate('eye slit',0x06090e,[[1540,100,116],[1660,106,123]],12);
  const nose = [22,50,31][type];
  plate('bevor',steel,[[1493,88,88,0,0,17],[1561,119,129,0,0,nose],
    [1602,117,133,0,0,nose,9]],12);
  plate('brow',brass,[[1636,124,147,0,0,nose*.49,16],[1649,123,145,0,0,nose*.49,16]],12);
  plate('helm',bright,[[1647,119,145,0,0,nose*.49,18],[1686,111,132],
    [1741,74,94,0,-16],[1768,23,49,0,-32]],12);
  pin('nasal',enamel,[0,1591,130+nose],[0,1649,142+nose*.49],8,5);
  for (const s of sides) {
    pin('visor hinge',brass,[s*98,1621,0],[s*127,1621,0],29,8);
    for (let j=0; j<3; j++) {
      const x = 19+15*j, slope = (nose+18)/59, z = 132+nose-x*slope;
      add(new T.BoxGeometry(8,28,6).rotateZ(-s*.12).rotateY(s*Math.atan(slope))
        .translate(s*x,1575,z),shadow,'vent');
    }
  }
  // A low comb, a turned-back crest and a double crest.
  for (const dx of type===2 ? [-26,26] : [0]) {
    plate('comb', type===0 ? brass : paint,[[1681,14,137,dx,-5],[1762,17,127,dx,-21],
      [1812+type*13,9,81,dx,-57-type*49]],8);
  }
}

export function buildStandingGuard(group, metal, material, room, furniture) {
  const sets = [[], [], []];
  for (const f of furniture) {
    if (f.room !== room.id || !/^w?suit\d+$/.test(f.id)) continue;
    // If the exported mesh changes, do not fit new steel over old steel.
    if (!clearIsland(metal,f,0,278)) continue;
    const west = f.id.startsWith('w'), i = Number(f.id.slice(-1));
    const yaw = west ? Math.PI/2 : i < 3 ? 0 : Math.PI;
    const matrix = new T.Matrix4().makeRotationY(yaw);
    matrix.setPosition((f.x0+f.x1)/2+.08*Math.sin(yaw), .10, (f.y0+f.y1)/2+.08*Math.cos(yaw));
    sets[(i+(west ? 1 : i >= 3 ? 2 : 0))%3].push(matrix);
  }
  for (const [type, poses] of sets.entries()) {
    if (!poses.length) continue;
    const model = form('Standing guard',material,[0,0,0],p => harness(p,type));
    const row = new T.InstancedMesh(model.geometry,material,poses.length);
    row.name = model.name + ' ' + (type+1);
    row.userData.room = room.id;
    row.userData.parts = model.userData.parts;
    row.receiveShadow = row.castShadow = true;
    poses.forEach((pose,i) => row.setMatrixAt(i,pose));
    group.add(row);
  }
}
